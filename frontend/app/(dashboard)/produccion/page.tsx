'use client';

import { useEffect, useState } from 'react';
import { Search, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';


interface BOMDetalle { id: string; producto_nombre: string; cantidad: number; unidad: string; costo_unitario: number }
interface BOM { id: string; codigo: string; nombre: string; descripcion: string; cantidad_producida: number; activo: boolean; detalles: BOMDetalle[] }
interface Orden { id: string; consecutivo: string; bom_id: string; cantidad: number; fecha: string; fecha_entrega: string; estado: string; costo_estimado: number; costo_real: number; responsable: string }

export default function ProduccionPage() {
  const { fmt: COP } = useCurrency();
  const [tab, setTab] = useState<'bom' | 'ordenes'>('bom');
  const [boms, setBoms] = useState<BOM[]>([]);
  const [ordenes, setOrdenes] = useState<Orden[]>([]);
  const [selectedBOM, setSelectedBOM] = useState<BOM | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const [bomForm, setBomForm] = useState({ codigo: '', nombre: '', descripcion: '', cantidad_producida: 1, unidad: 'unidad', detalles: [] as { producto_id: string; producto_nombre: string; cantidad: number; unidad: string; costo_unitario: number }[] });
  const [newItem, setNewItem] = useState({ producto_id: '', producto_nombre: '', cantidad: 1, unidad: 'unidad', costo_unitario: 0 });
  const [ordenForm, setOrdenForm] = useState({ bom_id: '', cantidad: 1, fecha: '', responsable: '' });

  const { t } = useTranslation();
  useEffect(() => {
    setOrdenForm(f => ({ ...f, fecha: new Date().toISOString().slice(0, 10) }));
  }, []);

  useEffect(() => { loadData(); }, [tab]);

  const loadData = () => {
    api.get('/produccion/bom').then(r => setBoms(r.data)).catch(() => {});
    api.get('/produccion/ordenes').then(r => setOrdenes(r.data)).catch(() => {});
  };

  const addItem = () => {
    if (!newItem.producto_nombre) return;
    setBomForm(f => ({ ...f, detalles: [...f.detalles, { ...newItem, producto_id: newItem.producto_id || crypto.randomUUID() }] }));
    setNewItem({ producto_id: '', producto_nombre: '', cantidad: 1, unidad: 'unidad', costo_unitario: 0 });
  };

  const removeItem = (i: number) => {
    setBomForm(f => ({ ...f, detalles: f.detalles.filter((_, idx) => idx !== i) }));
  };

  const crearBOM = async () => {
    setLoading(true);
    try {
      await api.post('/produccion/bom', bomForm);
      setShowForm(false);
      setBomForm({ codigo: '', nombre: '', descripcion: '', cantidad_producida: 1, unidad: 'unidad', detalles: [] });
      loadData();
    } catch { /* */ }
    setLoading(false);
  };

  const crearOrden = async () => {
    setLoading(true);
    try {
      await api.post('/produccion/ordenes', ordenForm);
      setShowForm(false);
      loadData();
    } catch { /* */ }
    setLoading(false);
  };

  const cambiarEstado = async (id: string, estado: string) => {
    try {
      await api.post(`/produccion/ordenes/${id}/estado`, { estado });
      loadData();
    } catch { /* */ }
  };

  const costoTotal = (detalles: { cantidad: number; costo_unitario: number }[]) =>
    detalles.reduce((s, d) => s + Number(d.cantidad) * Number(d.costo_unitario), 0);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Producción / BOM</h1>
        <button onClick={() => {
          if (tab === 'bom') {
            const header = 'Código,Nombre,Descripción,Cant. Producida,Activo\n';
            const rows = boms.map(b => `"${b.codigo}","${b.nombre}","${(b.descripcion || '').replace(/"/g, '""')}",${b.cantidad_producida},"${b.activo ? t('common.yes', 'Sí') : t('common.no', 'No')}"`).join('\n');
            const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
            const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `bom-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
          } else {
            const header = 'Consecutivo,BOM,Cantidad,Fecha,Entrega,Estado,Costo Estimado,Costo Real,Responsable\n';
            const rows = ordenes.map(o => `"${o.consecutivo}","${o.bom_id}",${o.cantidad},"${new Date(o.fecha).toLocaleDateString('es-CO')}","${new Date(o.fecha_entrega).toLocaleDateString('es-CO')}","${o.estado}",${Number(o.costo_estimado)},${Number(o.costo_real)},"${o.responsable}"`).join('\n');
            const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
            const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `ordenes-produccion-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
          }
        }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
          <FileDown size={14} /> CSV
        </button>
      </div>

      {(boms.length > 0 || ordenes.length > 0) && (
        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">BOMs Activos</p>
            <p className="text-2xl font-bold text-blue-600">{boms.filter(b => b.activo).length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Órdenes Total</p>
            <p className="text-2xl font-bold text-slate-700">{ordenes.length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Costo Estimado</p>
            <p className="text-2xl font-bold text-amber-600">{COP(ordenes.reduce((s, o) => s + Number(o.costo_estimado), 0))}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-1 text-xs text-slate-500">Estado Órdenes</h3>
            {(() => {
              const statusData = Object.entries(ordenes.reduce((acc, o) => { acc[o.estado] = (acc[o.estado] || 0) + 1; return acc; }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
              const COLORS: Record<string, string> = { pendiente: '#94a3b8', en_proceso: '#3b82f6', completada: '#10b981', cancelada: '#ef4444' };
              return statusData.length > 0 ? (
                <ResponsiveContainer width="100%" height={70}>
                  <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={30} innerRadius={15}>
                      {statusData.map((d, i) => <Cell key={i} fill={COLORS[d.name] || '#6b7280'} />)}
                    </Pie>
                    <Tooltip formatter={(v) => [Number(v), 'Órdenes']} />
                  </PieChart>
                </ResponsiveContainer>
              ) : <p className="text-xs text-slate-400 mt-2">Sin órdenes</p>;
            })()}
          </div>
        </div>
      )}

      <div className="mb-6 flex gap-2">
        <button onClick={() => { setTab('bom'); setSelectedBOM(null); }} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === 'bom' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
          Listas de Materiales
        </button>
        <button onClick={() => { setTab('ordenes'); setSelectedBOM(null); }} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === 'ordenes' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
          Órdenes de Producción
        </button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Buscar por código, nombre, estado, responsable..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full rounded-lg border pl-9 pr-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
        </div>
      </div>

      {tab === 'bom' && !selectedBOM && (
        <>
          <PermisoGate modulo="produccion" accion="crear">
            <div className="mb-4 flex justify-end">
              <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                {showForm ? t('common.cancel', 'Cancelar') : '+ Nueva BOM'}
              </button>
            </div>
          </PermisoGate>

          {showForm && (
            <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">Nueva Lista de Materiales</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('common.code', t('common.code', 'Código'))}</label>
                  <input value={bomForm.codigo} onChange={e => setBomForm({ ...bomForm, codigo: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('common.name', t('common.name', 'Nombre'))}</label>
                  <input value={bomForm.nombre} onChange={e => setBomForm({ ...bomForm, nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Cant. Producida</label>
                  <input type="number" value={bomForm.cantidad_producida} onChange={e => setBomForm({ ...bomForm, cantidad_producida: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
              </div>

              <h3 className="mb-2 mt-4 text-sm font-semibold text-slate-700">Materiales</h3>
              <div className="mb-2 flex gap-2">
                <input placeholder="Nombre material" value={newItem.producto_nombre} onChange={e => setNewItem({ ...newItem, producto_nombre: e.target.value })} className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                <input type="number" placeholder="Cant." value={newItem.cantidad} onChange={e => setNewItem({ ...newItem, cantidad: Number(e.target.value) })} className="w-20 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                <input type="number" placeholder="Costo" value={newItem.costo_unitario} onChange={e => setNewItem({ ...newItem, costo_unitario: Number(e.target.value) })} className="w-28 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                <button onClick={addItem} className="rounded-lg bg-slate-200 px-3 py-2 text-sm hover:bg-slate-300">+</button>
              </div>

              {bomForm.detalles.length > 0 && (
                <table className="mb-4 w-full text-sm">
                  <thead className="text-left text-xs text-slate-500">
                    <tr><th className="py-1">Material</th><th className="py-1 text-right">Cant.</th><th className="py-1 text-right">Costo</th><th className="py-1 text-right">Subtotal</th><th></th></tr>
                  </thead>
                  <tbody>
                    {bomForm.detalles.map((d, i) => (
                      <tr key={i}>
                        <td className="py-1">{d.producto_nombre}</td>
                        <td className="py-1 text-right">{d.cantidad}</td>
                        <td className="py-1 text-right">{COP(d.costo_unitario)}</td>
                        <td className="py-1 text-right font-medium">{COP(d.cantidad * d.costo_unitario)}</td>
                        <td className="py-1 text-right"><button onClick={() => removeItem(i)} className="text-red-500 text-xs">x</button></td>
                      </tr>
                    ))}
                    <tr className="border-t"><td colSpan={3} className="py-1 font-bold">{t('common.total', t('common.total', 'Total'))}</td><td className="py-1 text-right font-bold">{COP(costoTotal(bomForm.detalles))}</td><td></td></tr>
                  </tbody>
                </table>
              )}

              <button onClick={crearBOM} disabled={loading || !bomForm.codigo || !bomForm.nombre || !bomForm.detalles.length} className="rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
                Guardar BOM
              </button>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3">{t('common.code', 'Código')}</th>
                  <th className="px-4 py-3">{t('common.name', 'Nombre')}</th>
                  <th className="px-4 py-3 text-center">Materiales</th>
                  <th className="px-4 py-3 text-right">Costo Est.</th>
                  <th className="px-4 py-3">{t('common.actions', t('common.actions', 'Acciones'))}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {boms.filter(b => {
                  if (!search) return true;
                  const q = search.toLowerCase();
                  return b.codigo.toLowerCase().includes(q) || b.nombre.toLowerCase().includes(q);
                }).map(b => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs">{b.codigo}</td>
                    <td className="px-4 py-3 font-medium">{b.nombre}</td>
                    <td className="px-4 py-3 text-center">{b.detalles?.length || 0}</td>
                    <td className="px-4 py-3 text-right">{COP(costoTotal(b.detalles || []))}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => setSelectedBOM(b)} className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700 hover:bg-blue-200">Ver</button>
                    </td>
                  </tr>
                ))}
                {boms.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No hay listas de materiales</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}

      {selectedBOM && (
        <>
          <button onClick={() => setSelectedBOM(null)} className="mb-4 rounded-lg bg-slate-100 px-4 py-2 text-sm text-slate-600 hover:bg-slate-200">&larr; Volver</button>
          <h2 className="mb-2 text-lg font-semibold text-slate-900">{selectedBOM.codigo} — {selectedBOM.nombre}</h2>
          <p className="mb-4 text-sm text-slate-500">Produce {selectedBOM.cantidad_producida} unidades | Costo total: {COP(costoTotal(selectedBOM.detalles || []))}</p>
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3">Material</th>
                  <th className="px-4 py-3 text-right">{t('common.quantity', t('common.quantity', 'Cantidad'))}</th>
                  <th className="px-4 py-3 text-right">Costo Unit.</th>
                  <th className="px-4 py-3 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(selectedBOM.detalles || []).map(d => (
                  <tr key={d.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{d.producto_nombre}</td>
                    <td className="px-4 py-3 text-right">{d.cantidad} {d.unidad}</td>
                    <td className="px-4 py-3 text-right">{COP(Number(d.costo_unitario))}</td>
                    <td className="px-4 py-3 text-right font-medium">{COP(Number(d.cantidad) * Number(d.costo_unitario))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'ordenes' && (
        <>
          <PermisoGate modulo="produccion" accion="crear">
            <div className="mb-4 flex justify-end">
              <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                {showForm ? 'Cancelar' : '+ Nueva Orden'}
              </button>
            </div>
          </PermisoGate>

          {showForm && (
            <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">Nueva Orden de Producción</h2>
              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">BOM</label>
                  <select value={ordenForm.bom_id} onChange={e => setOrdenForm({ ...ordenForm, bom_id: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                    <option value="">Seleccionar...</option>
                    {boms.map(b => <option key={b.id} value={b.id}>{b.codigo} — {b.nombre}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('common.quantity', 'Cantidad')}</label>
                  <input type="number" value={ordenForm.cantidad} onChange={e => setOrdenForm({ ...ordenForm, cantidad: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('common.date', t('common.date', 'Fecha'))}</label>
                  <input type="date" value={ordenForm.fecha} onChange={e => setOrdenForm({ ...ordenForm, fecha: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('common.responsible', t('common.responsible', 'Responsable'))}</label>
                  <input value={ordenForm.responsable} onChange={e => setOrdenForm({ ...ordenForm, responsable: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
              </div>
              <button onClick={crearOrden} disabled={loading || !ordenForm.bom_id} className="mt-4 rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
                Crear Orden
              </button>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3">Consecutivo</th>
                  <th className="px-4 py-3">{t('common.date', 'Fecha')}</th>
                  <th className="px-4 py-3 text-right">{t('common.quantity', 'Cantidad')}</th>
                  <th className="px-4 py-3 text-right">Costo Est.</th>
                  <th className="px-4 py-3">{t('common.responsible', 'Responsable')}</th>
                  <th className="px-4 py-3">{t('common.status', t('common.status', 'Estado'))}</th>
                  <th className="px-4 py-3">{t('common.actions', 'Acciones')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ordenes.filter(o => {
                  if (!search) return true;
                  const q = search.toLowerCase();
                  return (o.consecutivo || '').toLowerCase().includes(q) || (o.responsable || '').toLowerCase().includes(q) || (o.estado || '').toLowerCase().includes(q);
                }).map(o => (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-medium">{o.consecutivo}</td>
                    <td className="px-4 py-3">{o.fecha?.slice(0, 10)}</td>
                    <td className="px-4 py-3 text-right">{o.cantidad}</td>
                    <td className="px-4 py-3 text-right">{COP(Number(o.costo_estimado))}</td>
                    <td className="px-4 py-3">{o.responsable}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        o.estado === 'completada' ? 'bg-green-100 text-green-700' :
                        o.estado === 'en_proceso' ? 'bg-blue-100 text-blue-700' :
                        o.estado === 'cancelada' ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>{o.estado?.replace('_', ' ')}</span>
                    </td>
                    <td className="px-4 py-3">
                      <PermisoGate modulo="produccion" accion="editar">
                        <div className="flex gap-1">
                          {o.estado === 'pendiente' && <button onClick={() => cambiarEstado(o.id, 'en_proceso')} className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700 hover:bg-blue-200">Iniciar</button>}
                          {o.estado === 'en_proceso' && <button onClick={() => cambiarEstado(o.id, 'completada')} className="rounded bg-green-100 px-2 py-1 text-xs text-green-700 hover:bg-green-200">Completar</button>}
                          {(o.estado === 'pendiente' || o.estado === 'en_proceso') && <button onClick={() => cambiarEstado(o.id, 'cancelada')} className="rounded bg-red-100 px-2 py-1 text-xs text-red-700 hover:bg-red-200">{t('common.cancel', 'Cancelar')}</button>}
                        </div>
                      </PermisoGate>
                    </td>
                  </tr>
                ))}
                {ordenes.length === 0 && <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">No hay órdenes de producción</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
