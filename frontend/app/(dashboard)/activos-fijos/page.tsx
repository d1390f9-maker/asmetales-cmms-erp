'use client';

import { useEffect, useState, useMemo } from 'react';
import { Search, Download, Filter, ChevronDown, ChevronUp, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';


interface ActivoFijo {
  id: string; codigo: string; nombre: string; categoria: string; marca: string; modelo: string;
  valor_adquisicion: number; depreciacion_acumulada: number; valor_en_libros: number;
  vida_util_meses: number; estado: string; fecha_adquisicion: string;
}

interface Resumen {
  total_activos: number; activos_activos: number; activos_baja: number;
  totalAdquisicion: number; totalDepAcumulada: number; totalValorLibros: number;
  porCategoria: Record<string, { cantidad: number; valor_adquisicion: number; valor_libros: number }>;
}

interface Depreciacion { id: string; anio: number; mes: number; valor_depreciacion: number; depreciacion_acumulada: number; valor_en_libros: number }

export default function ActivosFijosPage() {
  const { fmt: COP } = useCurrency();
  const [tab, setTab] = useState<'lista' | 'resumen'>('lista');
  const [activos, setActivos] = useState<ActivoFijo[]>([]);
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [depHistorial, setDepHistorial] = useState<{ activo: ActivoFijo; items: Depreciacion[] } | null>(null);
  const [loading, setLoading] = useState(false);

  const { t } = useTranslation();
  const [form, setForm] = useState({
    codigo: '', nombre: '', categoria: 'maquinaria', marca: '', modelo: '', ubicacion: '',
    valor_adquisicion: 0, valor_residual: 0, vida_util_meses: 60, fecha_adquisicion: '',
    cuenta_activo: '1520', cuenta_depreciacion: '1592', cuenta_gasto: '5160',
  });

  const [depForm, setDepForm] = useState({ anio: 0, mes: 0 });
  const [showFilters, setShowFilters] = useState(false);
  const [catFilter, setCatFilter] = useState('todas');
  const [estadoFilter, setEstadoFilter] = useState('todos');

  const filtered = useMemo(() => activos.filter(a => {
    if (search) {
      const q = search.toLowerCase();
      if (!a.codigo.toLowerCase().includes(q) && !a.nombre.toLowerCase().includes(q) && !(a.marca || '').toLowerCase().includes(q)) return false;
    }
    if (catFilter !== 'todas' && a.categoria !== catFilter) return false;
    if (estadoFilter !== 'todos' && a.estado !== estadoFilter) return false;
    return true;
  }), [activos, search, catFilter, estadoFilter]);

  const filterCount = [search, catFilter !== 'todas' ? catFilter : '', estadoFilter !== 'todos' ? estadoFilter : ''].filter(Boolean).length;

  function exportDepHistorialPDF(activo: ActivoFijo, items: Depreciacion[]) {
    const w = window.open('', '_blank');
    if (!w) return;
    const rows = items.map(d => `<tr><td>${MESES[d.mes]} ${d.anio}</td><td class="r" style="color:#dc2626">${COP(Number(d.valor_depreciacion))}</td><td class="r">${COP(Number(d.depreciacion_acumulada))}</td><td class="r b">${COP(Number(d.valor_en_libros))}</td></tr>`).join('');
    w.document.write(`<!DOCTYPE html><html><head><title>Depreciación — ${activo.nombre}</title><style>body{font-family:Arial,sans-serif;padding:20px;font-size:12px}h1{font-size:18px}h2{font-size:14px}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{border:1px solid #ddd;padding:5px 8px;text-align:left}th{background:#f5f5f5;font-size:11px}.r{text-align:right}.b{font-weight:bold}.grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:12px 0}.grid div{padding:8px;border:1px solid #eee;border-radius:4px}.grid span{font-size:11px;color:#666}</style></head><body><h1>Apeiron — Depreciación Activo Fijo</h1><h2>${activo.codigo} — ${activo.nombre}</h2><div class="grid"><div><span>Categoría:</span> ${activo.categoria}</div><div><span>Marca:</span> ${activo.marca || '-'}</div><div><span>Estado:</span> ${activo.estado}</div><div><span>V. Adquisición:</span> <strong>${COP(Number(activo.valor_adquisicion))}</strong></div><div><span>Dep. Acumulada:</span> <strong style="color:#dc2626">${COP(Number(activo.depreciacion_acumulada))}</strong></div><div><span>V. en Libros:</span> <strong style="color:#15803d">${COP(Number(activo.valor_en_libros))}</strong></div></div><table><thead><tr><th>Período</th><th class="r">Depreciación</th><th class="r">Dep. Acumulada</th><th class="r">V. en Libros</th></tr></thead><tbody>${rows}</tbody></table></body></html>`);
    w.document.close();
    w.print();
  }

  useEffect(() => {
    const d = new Date();
    setDepForm({ anio: d.getFullYear(), mes: d.getMonth() + 1 });
    setForm(f => ({ ...f, fecha_adquisicion: d.toISOString().slice(0, 10) }));
  }, []);

  useEffect(() => { loadData(); }, [tab]);

  const loadData = () => {
    api.get('/activos-fijos').then(r => setActivos(r.data)).catch(() => {});
    api.get('/activos-fijos/resumen').then(r => setResumen(r.data)).catch(() => {});
  };

  const crearActivo = async () => {
    setLoading(true);
    try {
      await api.post('/activos-fijos', form);
      setShowForm(false);
      loadData();
    } catch { /* */ }
    setLoading(false);
  };

  const depreciar = async () => {
    setLoading(true);
    try {
      const r = await api.post('/activos-fijos/depreciar', depForm);
      alert(`${t('activos_fijos.depreciated', 'Depreciados')}: ${r.data.activos_depreciados} ${t('activos_fijos.assets', 'activos')}`);
      loadData();
    } catch { /* */ }
    setLoading(false);
  };

  const verHistorial = async (a: ActivoFijo) => {
    try {
      const r = await api.get(`/activos-fijos/${a.id}/depreciaciones`);
      setDepHistorial({ activo: a, items: r.data });
    } catch { /* */ }
  };

  const CATEGORIAS = ['maquinaria', 'vehiculo', 'equipo_computo', 'muebles', 'edificio', 'terreno'];
  const MESES = ['', 'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

  function exportActivosFijosPDF() {
    const w = window.open('', '_blank');
    if (!w) return;
    const rows = activos.map(a => `<tr><td class="mono">${a.codigo}</td><td>${a.nombre}</td><td>${(a.categoria || '').replace('_', ' ')}</td><td class="r">${COP(Number(a.valor_adquisicion))}</td><td class="r red">${COP(Number(a.depreciacion_acumulada))}</td><td class="r b">${COP(Number(a.valor_en_libros))}</td><td>${a.estado}</td></tr>`).join('');
    const totalAdq = activos.reduce((s, a) => s + Number(a.valor_adquisicion), 0);
    const totalDep = activos.reduce((s, a) => s + Number(a.depreciacion_acumulada), 0);
    const totalLib = activos.reduce((s, a) => s + Number(a.valor_en_libros), 0);
    w.document.write(`<!DOCTYPE html><html><head><title>Activos Fijos — Apeiron</title><style>body{font-family:Arial,sans-serif;padding:20px;font-size:12px}h1{font-size:18px;margin-bottom:4px}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{border:1px solid #ddd;padding:5px 8px;text-align:left}th{background:#f5f5f5;font-size:11px;text-transform:uppercase}.r{text-align:right}.b{font-weight:bold}.mono{font-family:monospace}.red{color:#dc2626}tfoot td{font-weight:bold;background:#f5f5f5}</style></head><body><h1>Apeiron — Activos Fijos (NIIF)</h1><p>Generado: ${new Date().toLocaleDateString('es-CO')} · ${activos.length} activos</p><table><thead><tr><th>{t('common.code', 'Código')}</th><th>{t('common.name', 'Nombre')}</th><th>{t('common.category', 'Categoría')}</th><th class="r">V. Adquisición</th><th class="r">Dep. Acum.</th><th class="r">V. en Libros</th><th>{t('common.status', 'Estado')}</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td colspan="3">TOTALES</td><td class="r">${COP(totalAdq)}</td><td class="r red">${COP(totalDep)}</td><td class="r b">${COP(totalLib)}</td><td></td></tr></tfoot></table></body></html>`);
    w.document.close();
    w.print();
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('activos_fijos.title', 'Activos Fijos')}</h1>
        <div className="flex items-center gap-2">
          {activos.length > 0 && (
            <>
              <button onClick={() => {
                const header = 'Código,Nombre,Categoría,Marca,Modelo,Valor Adquisición,Dep. Acumulada,Valor en Libros,Vida Útil (meses),Estado,Fecha Adquisición\n';
                const rows = filtered.map(a => `"${a.codigo}","${a.nombre}","${a.categoria}","${a.marca}","${a.modelo}",${Number(a.valor_adquisicion)},${Number(a.depreciacion_acumulada)},${Number(a.valor_en_libros)},${a.vida_util_meses},"${a.estado}","${new Date(a.fecha_adquisicion).toLocaleDateString('es-CO')}"`).join('\n');
                const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
                const a2 = document.createElement('a'); a2.href = URL.createObjectURL(blob); a2.download = `activos-fijos-${new Date().toISOString().slice(0, 10)}.csv`; a2.click();
              }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
                <FileDown size={14} /> CSV
              </button>
              <button onClick={exportActivosFijosPDF} className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100">
                <Download size={16} />{t('common.export_pdf', 'Exportar PDF')}
              </button>
            </>
          )}
        </div>
      </div>

      {activos.length > 0 && (
        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('activos_fijos.acquisition_value', 'Valor Adquisición')}</p>
            <p className="text-xl font-bold text-blue-600">{COP(activos.reduce((s, a) => s + Number(a.valor_adquisicion), 0))}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('activos_fijos.accum_depreciation', 'Dep. Acumulada')}</p>
            <p className="text-xl font-bold text-red-600">{COP(activos.reduce((s, a) => s + Number(a.depreciacion_acumulada), 0))}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('activos_fijos.book_value', 'Valor en Libros')}</p>
            <p className="text-xl font-bold text-green-600">{COP(activos.reduce((s, a) => s + Number(a.valor_en_libros), 0))}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-1 text-xs text-slate-500">{t('activos_fijos.by_category', 'Por Categoría')}</h3>
            {(() => {
              const catData = Object.entries(activos.reduce((acc, a) => { acc[a.categoria] = (acc[a.categoria] || 0) + 1; return acc; }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
              const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
              return (
                <ResponsiveContainer width="100%" height={70}>
                  <PieChart>
                    <Pie data={catData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={30} innerRadius={15}>
                      {catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => [Number(v), t('activos_fijos.assets', 'Activos')]} />
                  </PieChart>
                </ResponsiveContainer>
              );
            })()}
          </div>
        </div>
      )}

      <div className="mb-6 flex gap-2">
        <button onClick={() => { setTab('lista'); setDepHistorial(null); }} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === 'lista' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
          {t('activos_fijos.tab_list', 'Listado')}
        </button>
        <button onClick={() => { setTab('resumen'); setDepHistorial(null); }} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === 'resumen' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
          {t('activos_fijos.tab_summary', 'Resumen / Depreciación')}
        </button>
      </div>

      {tab === 'lista' && !depHistorial && (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {filterCount > 0 && <button onClick={() => { setSearch(''); setCatFilter('todas'); setEstadoFilter('todos'); }} className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">{t('common.clear', 'Limpiar')} ({filterCount})</button>}
              <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${showFilters ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                <Filter size={14} />{t('common.filters', 'Filtros')} {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              <span className="text-sm text-slate-500">{filtered.length} {t('activos_fijos.assets', 'activos')}</span>
            </div>
            <PermisoGate modulo="activos-fijos" accion="crear">
              <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                {showForm ? t('common.cancel', 'Cancelar') : t('activos_fijos.new_asset', '+ Nuevo Activo Fijo')}
              </button>
            </PermisoGate>
          </div>

          {showFilters && (
            <div className="mb-4 rounded-xl border bg-slate-50/50 p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.search', 'Buscar')}</label>
                  <div className="relative">
                    <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder={t('activos_fijos.search_placeholder', 'Código, nombre, marca...')} className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-sm outline-none focus:border-blue-500" />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.category', 'Categoría')}</label>
                  <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                    <option value="todas">{t('common.all_f', 'Todas')}</option>
                    {CATEGORIAS.map(c => <option key={c} value={c}>{c.replace('_', ' ')}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.status', 'Estado')}</label>
                  <select value={estadoFilter} onChange={e => setEstadoFilter(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                    <option value="todos">{t('common.all', 'Todos')}</option>
                    <option value="activo">{t('common.active', 'Activo')}</option>
                    <option value="baja">{t('activos_fijos.decommissioned', 'Baja')}</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {showForm && (
            <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">{t('activos_fijos.register_asset', 'Registrar Activo Fijo')}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('common.code', 'Código')}</label>
                  <input value={form.codigo} onChange={e => setForm({ ...form, codigo: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('common.name', 'Nombre')}</label>
                  <input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('common.category', 'Categoría')}</label>
                  <select value={form.categoria} onChange={e => setForm({ ...form, categoria: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                    {CATEGORIAS.map(c => <option key={c} value={c}>{c.replace('_', ' ')}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('activos_fijos.brand', 'Marca')}</label>
                  <input value={form.marca} onChange={e => setForm({ ...form, marca: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('activos_fijos.model', 'Modelo')}</label>
                  <input value={form.modelo} onChange={e => setForm({ ...form, modelo: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('common.location', 'Ubicación')}</label>
                  <input value={form.ubicacion} onChange={e => setForm({ ...form, ubicacion: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('activos_fijos.acquisition_value', 'Valor Adquisición')}</label>
                  <input type="number" value={form.valor_adquisicion} onChange={e => setForm({ ...form, valor_adquisicion: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('activos_fijos.residual_value', 'Valor Residual')}</label>
                  <input type="number" value={form.valor_residual} onChange={e => setForm({ ...form, valor_residual: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('activos_fijos.useful_life_months', 'Vida Útil (meses)')}</label>
                  <input type="number" value={form.vida_util_meses} onChange={e => setForm({ ...form, vida_util_meses: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('activos_fijos.acquisition_date', 'Fecha Adquisición')}</label>
                  <input type="date" value={form.fecha_adquisicion} onChange={e => setForm({ ...form, fecha_adquisicion: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
              </div>
              <button onClick={crearActivo} disabled={loading || !form.codigo || !form.nombre} className="mt-4 rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
                Guardar
              </button>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3">{t('common.code', 'Código')}</th>
                  <th className="px-4 py-3">{t('common.name', 'Nombre')}</th>
                  <th className="px-4 py-3">{t('common.category', 'Categoría')}</th>
                  <th className="px-4 py-3 text-right">{t('activos_fijos.acquisition_value_short', 'V. Adquisición')}</th>
                  <th className="px-4 py-3 text-right">{t('activos_fijos.accum_depreciation_short', 'Dep. Acum.')}</th>
                  <th className="px-4 py-3 text-right">{t('activos_fijos.book_value_short', 'V. en Libros')}</th>
                  <th className="px-4 py-3">{t('common.status', 'Estado')}</th>
                  <th className="px-4 py-3">{t('common.actions', 'Acciones')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs">{a.codigo}</td>
                    <td className="px-4 py-3 font-medium">{a.nombre}</td>
                    <td className="px-4 py-3 capitalize">{a.categoria?.replace('_', ' ')}</td>
                    <td className="px-4 py-3 text-right">{COP(Number(a.valor_adquisicion))}</td>
                    <td className="px-4 py-3 text-right text-red-600">{COP(Number(a.depreciacion_acumulada))}</td>
                    <td className="px-4 py-3 text-right font-bold">{COP(Number(a.valor_en_libros))}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${a.estado === 'activo' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {a.estado}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => verHistorial(a)} className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700 hover:bg-blue-200">{t('activos_fijos.history', 'Historial')}</button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-400">{t('activos_fijos.no_assets', 'No hay activos fijos registrados')}</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}

      {depHistorial && (
        <>
          <div className="mb-4 flex items-center gap-3">
            <button onClick={() => setDepHistorial(null)} className="rounded-lg bg-slate-100 px-4 py-2 text-sm text-slate-600 hover:bg-slate-200">&larr; {t('common.back', 'Volver')}</button>
            <button onClick={() => exportDepHistorialPDF(depHistorial.activo, depHistorial.items)} className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100"><Download size={16} />{t('common.export_pdf', 'Exportar PDF')}</button>
          </div>
          <h2 className="mb-4 text-lg font-semibold text-slate-900">{t('activos_fijos.depreciation', 'Depreciación')} — {depHistorial.activo.nombre}</h2>
          <div className="mb-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="text-xs text-blue-600">{t('activos_fijos.acquisition_value_short', 'V. Adquisición')}</p>
              <p className="text-xl font-bold text-blue-700">{COP(Number(depHistorial.activo.valor_adquisicion))}</p>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-xs text-red-600">{t('activos_fijos.accum_depreciation', 'Dep. Acumulada')}</p>
              <p className="text-xl font-bold text-red-700">{COP(Number(depHistorial.activo.depreciacion_acumulada))}</p>
            </div>
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="text-xs text-green-600">{t('activos_fijos.book_value_short', 'V. en Libros')}</p>
              <p className="text-xl font-bold text-green-700">{COP(Number(depHistorial.activo.valor_en_libros))}</p>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3">{t('activos_fijos.period', 'Período')}</th>
                  <th className="px-4 py-3 text-right">{t('activos_fijos.depreciation', 'Depreciación')}</th>
                  <th className="px-4 py-3 text-right">{t('activos_fijos.accum_depreciation_short', 'Dep. Acumulada')}</th>
                  <th className="px-4 py-3 text-right">{t('activos_fijos.book_value_short', 'V. en Libros')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {depHistorial.items.map(d => (
                  <tr key={d.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{MESES[d.mes]} {d.anio}</td>
                    <td className="px-4 py-3 text-right text-red-600">{COP(Number(d.valor_depreciacion))}</td>
                    <td className="px-4 py-3 text-right">{COP(Number(d.depreciacion_acumulada))}</td>
                    <td className="px-4 py-3 text-right font-bold">{COP(Number(d.valor_en_libros))}</td>
                  </tr>
                ))}
                {depHistorial.items.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-400">{t('activos_fijos.no_depreciations', 'Sin depreciaciones registradas')}</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'resumen' && (
        <>
          {resumen && (
            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <p className="text-xs text-blue-600">{t('activos_fijos.total_assets', 'Total Activos')}</p>
                <p className="text-2xl font-bold text-blue-700">{resumen.activos_activos}</p>
                <p className="text-xs text-blue-500">{resumen.activos_baja} {t('activos_fijos.decommissioned_count', 'dados de baja')}</p>
              </div>
              <div className="rounded-xl border border-purple-200 bg-purple-50 p-4">
                <p className="text-xs text-purple-600">{t('activos_fijos.acquisition_value_short', 'V. Adquisición')}</p>
                <p className="text-xl font-bold text-purple-700">{COP(resumen.totalAdquisicion)}</p>
              </div>
              <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                <p className="text-xs text-red-600">{t('activos_fijos.accum_depreciation', 'Dep. Acumulada')}</p>
                <p className="text-xl font-bold text-red-700">{COP(resumen.totalDepAcumulada)}</p>
              </div>
              <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                <p className="text-xs text-green-600">{t('activos_fijos.book_value_short', 'V. en Libros')}</p>
                <p className="text-xl font-bold text-green-700">{COP(resumen.totalValorLibros)}</p>
              </div>
            </div>
          )}

          <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">{t('activos_fijos.run_monthly_depreciation', 'Ejecutar Depreciación Mensual')}</h2>
            <div className="flex items-end gap-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">{t('activos_fijos.year', 'Año')}</label>
                <input type="number" value={depForm.anio} onChange={e => setDepForm({ ...depForm, anio: Number(e.target.value) })} className="w-24 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">{t('activos_fijos.month', 'Mes')}</label>
                <input type="number" min={1} max={12} value={depForm.mes} onChange={e => setDepForm({ ...depForm, mes: Number(e.target.value) })} className="w-20 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <PermisoGate modulo="activos-fijos" accion="editar">
                <button onClick={depreciar} disabled={loading} className="rounded-lg bg-amber-600 px-6 py-2 text-sm font-medium text-white hover:bg-amber-700 disabled:opacity-50">
                  {t('activos_fijos.depreciate', 'Depreciar')}
                </button>
              </PermisoGate>
            </div>
          </div>

          {resumen?.porCategoria && (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3">{t('common.category', 'Categoría')}</th>
                    <th className="px-4 py-3 text-center">{t('common.quantity', 'Cantidad')}</th>
                    <th className="px-4 py-3 text-right">{t('activos_fijos.acquisition_value_short', 'V. Adquisición')}</th>
                    <th className="px-4 py-3 text-right">{t('activos_fijos.book_value_short', 'V. en Libros')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {Object.entries(resumen.porCategoria).map(([cat, v]) => (
                    <tr key={cat} className="hover:bg-slate-50">
                      <td className="px-4 py-3 capitalize font-medium">{cat.replace('_', ' ')}</td>
                      <td className="px-4 py-3 text-center">{v.cantidad}</td>
                      <td className="px-4 py-3 text-right">{COP(v.valor_adquisicion)}</td>
                      <td className="px-4 py-3 text-right font-bold">{COP(v.valor_libros)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
