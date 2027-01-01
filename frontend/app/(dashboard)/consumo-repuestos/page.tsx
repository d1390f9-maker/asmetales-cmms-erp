'use client';

import { useEffect, useState } from 'react';
import { History, Package, Search, FileDown } from 'lucide-react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

interface Activo { id: string; nombre: string; codigo?: string; }
interface Cliente { id: string; nombre: string; }
interface Repuesto {
  id: string;
  descripcion: string;
  cantidad: number;
  costo_unitario: number;
  subtotal: number;
  os_consecutivo?: string;
  ot_consecutivo?: string;
  os_fecha?: string;
  ot_fecha?: string;
  os_tipo?: string;
  equipo?: string;
  todo_costo?: boolean;
}

export default function ConsumoRepuestosPage() {
  const { fmt } = useCurrency();
  const [modo, setModo] = useState<'equipo' | 'cliente'>('equipo');
  const [activos, setActivos] = useState<Activo[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [repuestos, setRepuestos] = useState<Repuesto[]>([]);
  const [totalConsumo, setTotalConsumo] = useState(0);
  const [loading, setLoading] = useState(false);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/activos').then(r => setActivos(r.data)).catch(() => {});
    api.get('/clientes').then(r => setClientes(r.data)).catch(() => {});
  }, []);

  const buscar = async () => {
    if (!selectedId) return;
    setLoading(true);
    try {
      if (modo === 'equipo') {
        const [osRes, otRes] = await Promise.all([
          api.get(`/ordenes-servicio/equipo/${selectedId}/consumo-repuestos`).catch(() => ({ data: { repuestos: [], total_consumo: 0 } })),
          api.get(`/ordenes-trabajo/historico/equipo/${selectedId}`).catch(() => ({ data: [] })),
        ]);
        const osReps = (osRes.data.repuestos || []).map((r: Repuesto) => ({ ...r, fuente: 'OS' }));
        const otReps = (otRes.data || []).map((r: Repuesto) => ({ ...r, fuente: 'OT' }));
        const all = [...osReps, ...otReps];
        setRepuestos(all);
        setTotalConsumo(all.reduce((s: number, r: Repuesto) => s + Number(r.subtotal || (r.cantidad * r.costo_unitario) || 0), 0));
      } else {
        const [osRes, otRes] = await Promise.all([
          api.get(`/ordenes-servicio/cliente/${selectedId}/consumo-repuestos`).catch(() => ({ data: { repuestos: [], total_consumo: 0 } })),
          api.get(`/ordenes-trabajo/historico/cliente/${selectedId}`).catch(() => ({ data: [] })),
        ]);
        const osReps = (osRes.data.repuestos || []).map((r: Repuesto) => ({ ...r, fuente: 'OS' }));
        const otReps = (otRes.data || []).map((r: Repuesto) => ({ ...r, fuente: 'OT' }));
        const all = [...osReps, ...otReps];
        setRepuestos(all);
        setTotalConsumo(all.reduce((s: number, r: Repuesto) => s + Number(r.subtotal || (r.cantidad * r.costo_unitario) || 0), 0));
      }
    } catch {}
    setLoading(false);
  };

  const exportCsv = () => {
    const header = 'Referencia,Fecha,Descripción,Cantidad,Costo Unitario,Subtotal,Todo Costo\n';
    const rows = repuestos.map(r =>
      `"${r.os_consecutivo || r.ot_consecutivo || '-'}","${(r.os_fecha || r.ot_fecha || '').slice(0, 10)}","${(r.descripcion || '').replace(/"/g, '""')}",${r.cantidad},${Number(r.costo_unitario)},${Number(r.subtotal || r.cantidad * r.costo_unitario)},${r.todo_costo ? t('common.yes', 'Sí') : t('common.no', 'No')}`
    ).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `consumo-repuestos-${modo}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <PermisoGate permiso="consumo-repuestos:ver">
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Consumo Histórico de Repuestos</h1>
        <p className="text-sm text-slate-500">Consulta consolidada de OTs y Órdenes de Servicio</p>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Consultar por</label>
            <div className="flex gap-2">
              <button onClick={() => { setModo('equipo'); setSelectedId(''); setRepuestos([]); }} className={`rounded-lg px-4 py-2 text-sm font-medium ${modo === 'equipo' ? 'bg-blue-600 text-white' : 'border bg-white text-slate-600'}`}>Equipo</button>
              <button onClick={() => { setModo('cliente'); setSelectedId(''); setRepuestos([]); }} className={`rounded-lg px-4 py-2 text-sm font-medium ${modo === 'cliente' ? 'bg-blue-600 text-white' : 'border bg-white text-slate-600'}`}>Cliente</button>
            </div>
          </div>
          <div className="flex-1">
            <label className="mb-1 block text-sm font-medium text-slate-700">{modo === 'equipo' ? 'Equipo' : 'Cliente'}</label>
            <select value={selectedId} onChange={e => setSelectedId(e.target.value)} className="w-full rounded-lg border px-3 py-2 text-sm">
              <option value="">Seleccionar...</option>
              {modo === 'equipo'
                ? activos.map(a => <option key={a.id} value={a.id}>{a.codigo ? `${a.codigo} - ` : ''}{a.nombre}</option>)
                : clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)
              }
            </select>
          </div>
          <button onClick={buscar} disabled={!selectedId || loading} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
            <Search size={16} /> Consultar
          </button>
          {repuestos.length > 0 && (
            <button onClick={exportCsv} className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
              <FileDown size={16} /> Exportar CSV
            </button>
          )}
        </div>
      </div>

      {loading && <div className="flex h-32 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>}

      {!loading && repuestos.length > 0 && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-50 p-2"><Package size={20} className="text-blue-600" /></div>
                <div>
                  <p className="text-xs text-slate-500">Total Consumo</p>
                  <p className="text-xl font-bold text-slate-900">{fmt(totalConsumo)}</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-green-50 p-2"><History size={20} className="text-green-600" /></div>
                <div>
                  <p className="text-xs text-slate-500">Items Registrados</p>
                  <p className="text-xl font-bold text-slate-900">{repuestos.length}</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-purple-50 p-2"><Package size={20} className="text-purple-600" /></div>
                <div>
                  <p className="text-xs text-slate-500">Costo Promedio/Item</p>
                  <p className="text-xl font-bold text-purple-700">{repuestos.length > 0 ? fmt(totalConsumo / repuestos.length) : '-'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border bg-white shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead className="sticky top-0 z-10 border-b bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">Referencia</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">{t('common.description', t('common.description', 'Descripción'))}</th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">{t('common.quantity', t('common.quantity', 'Cantidad'))}</th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">Costo Unit.</th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">Subtotal</th>
                  <th className="px-4 py-3 text-center font-medium text-slate-600">Todo Costo</th>
                </tr>
              </thead>
              <tbody>
                {repuestos.map((r, i) => (
                  <tr key={i} className="border-b last:border-0 hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <span className="font-mono text-blue-600">{r.os_consecutivo || r.ot_consecutivo || '-'}</span>
                      <div className="text-xs text-slate-400">{r.os_fecha || r.ot_fecha || ''}</div>
                    </td>
                    <td className="px-4 py-3">{r.descripcion}</td>
                    <td className="px-4 py-3 text-right">{r.cantidad}</td>
                    <td className="px-4 py-3 text-right">{fmt(Number(r.costo_unitario))}</td>
                    <td className="px-4 py-3 text-right font-medium">{fmt(Number(r.subtotal || r.cantidad * r.costo_unitario))}</td>
                    <td className="px-4 py-3 text-center">{r.todo_costo ? <span className="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-700">{t('common.yes', 'Sí')}</span> : '—'}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-50">
                <tr><td colSpan={4} className="px-4 py-3 text-right font-semibold">Total:</td><td className="px-4 py-3 text-right font-bold text-blue-600">{fmt(totalConsumo)}</td><td /></tr>
              </tfoot>
            </table>
          </div>
        </>
      )}

      {!loading && repuestos.length === 0 && selectedId && <p className="text-center text-slate-400">No se encontraron registros de consumo</p>}
    </div>
    </PermisoGate>
  );
}
