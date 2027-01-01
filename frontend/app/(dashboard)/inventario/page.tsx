'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { Package, Plus, X, Search, ArrowUpCircle, AlertTriangle, Filter, ChevronDown, ChevronUp, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import PermisoGate from '@/components/permiso-gate';
import Pagination from '@/components/ui/pagination';
import { useTranslation } from '@/lib/i18n-context';

interface Producto { id: string; codigo: string; nombre: string; descripcion: string; categoria: string; unidad_medida: string; precio_unitario: number; precio_venta: number }
interface Item {
  id: string;
  producto_id: string;
  bodega: string;
  cantidad: number;
  stock_minimo: number;
  stock_maximo: number;
  ubicacion: string | null;
  producto?: Producto;
}
interface Valorizacion { producto_id: string; nombre: string; codigo: string; cantidad: number; costo_promedio: number; valor_total: number }

type EstadoFilter = 'todos' | 'ok' | 'bajo' | 'critico' | 'sobrestock';
type CriticidadFilter = 'todas' | 'alta' | 'media' | 'baja';


function getEstado(cant: number, min: number, max: number): 'ok' | 'bajo' | 'critico' | 'sobrestock' {
  if (min > 0 && cant === 0) return 'critico';
  if (min > 0 && cant <= min) return 'bajo';
  if (max > 0 && cant > max) return 'sobrestock';
  return 'ok';
}

function getCriticidad(item: Item): 'alta' | 'media' | 'baja' {
  const min = Number(item.stock_minimo);
  const max = Number(item.stock_maximo);
  if (min > 0 && max > 0) return 'alta';
  if (min > 0 || max > 0) return 'media';
  return 'baja';
}

const estadoBadge: Record<string, { label: string; bg: string; text: string }> = {
  ok: { label: 'OK', bg: 'bg-green-100', text: 'text-green-700' },
  bajo: { label: 'Bajo', bg: 'bg-amber-100', text: 'text-amber-700' },
  critico: { label: 'Agotado', bg: 'bg-red-100', text: 'text-red-700' },
  sobrestock: { label: 'Sobrestock', bg: 'bg-blue-100', text: 'text-blue-700' },
};

const criticidadBadge: Record<string, { label: string; bg: string; text: string }> = {
  alta: { label: 'Alta', bg: 'bg-red-50 border-red-200', text: 'text-red-600' },
  media: { label: 'Media', bg: 'bg-amber-50 border-amber-200', text: 'text-amber-600' },
  baja: { label: 'Baja', bg: 'bg-slate-50 border-slate-200', text: 'text-slate-500' },
};

export default function InventarioPage() {
  const { fmt: formatCOP } = useCurrency();
  const { t } = useTranslation();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMovimiento, setShowMovimiento] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [valorizacion, setValorizacion] = useState<{ items: Valorizacion[]; total: number } | null>(null);
  const [tab, setTab] = useState<'catalogo' | 'stock' | 'valorizacion'>('catalogo');
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    codigo: '',
    producto: '',
    descripcion: '',
    categoria: 'todas',
    bodega: 'todas',
    ubicacion: '',
    estado: 'todos' as EstadoFilter,
    criticidad: 'todas' as CriticidadFilter,
  });

  const [movForm, setMovForm] = useState({ producto_id: '', tipo: 'entrada', cantidad: 0, costo_unitario: 0, referencia: '', observaciones: '' });
  const [createForm, setCreateForm] = useState({ producto_id: '', bodega: 'Principal', stock_minimo: 0, stock_maximo: 0, ubicacion: '' });

  const load = useCallback(async () => {
    try {
      const [iRes, pRes] = await Promise.all([api.get('/inventario'), api.get('/productos').catch(() => ({ data: [] }))]);
      setItems(iRes.data);
      setProductos(pRes.data);
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const loadValorizacion = async () => {
    try {
      const res = await api.get('/inventario/valorizacion/resumen');
      setValorizacion(res.data);
    } catch { /* ignore */ }
  };

  useEffect(() => { if (tab === 'valorizacion' && !valorizacion) loadValorizacion(); }, [tab]);

  const handleMovimiento = async () => {
    setSaving(true); setError('');
    try {
      await api.post('/inventario/movimiento', movForm);
      setShowMovimiento(false);
      await load();
    } catch (err: any) { setError(err?.response?.data?.message || 'Error'); }
    setSaving(false);
  };

  const handleCreate = async () => {
    setSaving(true); setError('');
    try {
      await api.post('/inventario', createForm);
      setShowCreate(false);
      await load();
    } catch (err: any) { setError(err?.response?.data?.message || 'Error'); }
    setSaving(false);
  };

  const categorias = useMemo(() => Array.from(new Set(items.map(i => i.producto?.categoria).filter(Boolean))).sort() as string[], [items]);
  const bodegas = useMemo(() => Array.from(new Set(items.map(i => i.bodega).filter(Boolean))).sort() as string[], [items]);
  const catalogoCategorias = useMemo(() => Array.from(new Set(productos.map(p => p.categoria).filter(Boolean))).sort() as string[], [productos]);

  const [catalogoSearch, setCatalogoSearch] = useState('');
  const [catalogoCat, setCatalogoCat] = useState('todas');

  const filteredCatalogo = useMemo(() => productos.filter(p => {
    if (catalogoCat !== 'todas' && p.categoria !== catalogoCat) return false;
    if (catalogoSearch) {
      const q = catalogoSearch.toLowerCase();
      return (p.codigo?.toLowerCase().includes(q) || p.nombre?.toLowerCase().includes(q) || p.descripcion?.toLowerCase().includes(q));
    }
    return true;
  }), [productos, catalogoSearch, catalogoCat]);

  const filtered = useMemo(() => items.filter(i => {
    const cant = Number(i.cantidad);
    const min = Number(i.stock_minimo);
    const max = Number(i.stock_maximo);
    const estado = getEstado(cant, min, max);
    const criticidad = getCriticidad(i);

    if (filters.codigo && !i.producto?.codigo?.toLowerCase().includes(filters.codigo.toLowerCase())) return false;
    if (filters.producto && !i.producto?.nombre?.toLowerCase().includes(filters.producto.toLowerCase())) return false;
    if (filters.descripcion && !i.producto?.descripcion?.toLowerCase().includes(filters.descripcion.toLowerCase())) return false;
    if (filters.categoria !== 'todas' && i.producto?.categoria !== filters.categoria) return false;
    if (filters.bodega !== 'todas' && i.bodega !== filters.bodega) return false;
    if (filters.ubicacion && !(i.ubicacion || '').toLowerCase().includes(filters.ubicacion.toLowerCase())) return false;
    if (filters.estado !== 'todos' && estado !== filters.estado) return false;
    if (filters.criticidad !== 'todas' && criticidad !== filters.criticidad) return false;
    return true;
  }), [items, filters]);

  const activeFilterCount = [
    filters.codigo, filters.producto, filters.descripcion, filters.ubicacion,
    filters.categoria !== 'todas' ? filters.categoria : '',
    filters.bodega !== 'todas' ? filters.bodega : '',
    filters.estado !== 'todos' ? filters.estado : '',
    filters.criticidad !== 'todas' ? filters.criticidad : '',
  ].filter(Boolean).length;

  const PAGE_SIZE = 30;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = useMemo(() => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE), [filtered, currentPage]);
  useEffect(() => { setCurrentPage(1); }, [filtered.length]);

  const clearFilters = () => setFilters({ codigo: '', producto: '', descripcion: '', categoria: 'todas', bodega: 'todas', ubicacion: '', estado: 'todos', criticidad: 'todas' });

  const totalItems = items.length;
  const lowStock = items.filter(i => { const c = Number(i.cantidad); const m = Number(i.stock_minimo); return m > 0 && c <= m; });
  const criticalStock = items.filter(i => Number(i.stock_minimo) > 0 && Number(i.cantidad) === 0);
  const totalUnidades = items.reduce((s, i) => s + Number(i.cantidad), 0);
  const valorTotal = items.reduce((s, i) => s + Number(i.cantidad) * Number(i.producto?.precio_unitario || 0), 0);

  const exportCsv = () => {
    if (tab === 'stock') {
      const header = 'Código,Producto,Bodega,Cantidad,Stock Mín.,Stock Máx.,Ubicación,Precio Unit.\n';
      const rows = filtered.map(i => `"${i.producto?.codigo || ''}","${i.producto?.nombre || ''}","${i.bodega}",${i.cantidad},${i.stock_minimo},${i.stock_maximo},"${i.ubicacion || ''}",${i.producto?.precio_unitario || 0}`).join('\n');
      const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `inventario-stock-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    } else if (tab === 'valorizacion' && valorizacion) {
      const header = 'Código,Producto,Cantidad,Costo Promedio,Valor Total\n';
      const rows = (valorizacion.items || []).map((v: Valorizacion) => `"${v.codigo}","${v.nombre}",${v.cantidad},${v.costo_promedio},${v.valor_total}`).join('\n');
      const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `inventario-valorizacion-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    } else {
      const header = 'Código,Nombre,Descripción,Categoría,Unidad,Precio Unitario,Precio Venta\n';
      const rows = productos.map(p => `"${p.codigo}","${p.nombre}","${(p.descripcion || '').replace(/"/g, '""')}","${p.categoria}","${p.unidad_medida}",${p.precio_unitario},${p.precio_venta}`).join('\n');
      const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `inventario-catalogo-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    }
  };

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('inventory.title', 'Inventario')}</h1>
          <p className="text-sm text-slate-500">{t('inventory.subtitle', 'Control de existencias, movimientos y valorización')}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCsv} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2.5 text-sm font-medium text-green-700 hover:bg-green-100">
            <FileDown size={14} /> CSV
          </button>
          <button onClick={() => { setMovForm({ producto_id: '', tipo: 'entrada', cantidad: 0, costo_unitario: 0, referencia: '', observaciones: '' }); setError(''); setShowMovimiento(true); }}
            className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <ArrowUpCircle size={16} /> {t('inventory.movement', 'Movimiento')}
          </button>
          <PermisoGate modulo="inventario" accion="crear">
            <button onClick={() => { setCreateForm({ producto_id: '', bodega: 'Principal', stock_minimo: 0, stock_maximo: 0, ubicacion: '' }); setError(''); setShowCreate(true); }}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors">
              <Plus size={16} /> {t('inventory.new_record', 'Nuevo Registro')}
            </button>
          </PermisoGate>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: t('inventory.catalog_products', 'Productos en Catálogo'), value: productos.length.toString(), color: 'text-blue-600' },
          { label: t('inventory.in_stock', 'Con Stock'), value: totalItems.toString(), color: 'text-slate-700' },
          { label: t('inventory.valuation', 'Valorización'), value: formatCOP(valorTotal), color: 'text-emerald-600' },
          { label: t('inventory.low_stock', 'Stock Bajo'), value: lowStock.length.toString(), color: lowStock.length > 0 ? 'text-amber-600' : 'text-green-600' },
          { label: t('inventory.out_of_stock', 'Agotados'), value: criticalStock.length.toString(), color: criticalStock.length > 0 ? 'text-red-600' : 'text-green-600' },
          { label: t('inventory.warehouses', 'Bodegas'), value: new Set(items.map(i => i.bodega)).size.toString(), color: 'text-purple-600' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {items.length > 0 && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Distribution by category */}
          {(() => {
            const catData = Object.entries(items.reduce((acc, i) => {
              const cat = i.producto?.categoria || 'Sin categoría';
              acc[cat] = (acc[cat] || 0) + 1;
              return acc;
            }, {} as Record<string, number>)).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
            const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899'];
            return (
              <div className="rounded-xl border bg-white p-4 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('inventory.distribution_by_category', 'Distribución por Categoría')}</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={catData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`} labelLine={false} style={{ fontSize: '10px' }}>
                      {catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            );
          })()}
          {/* Stock status distribution */}
          {(() => {
            const ok = items.filter(i => getEstado(Number(i.cantidad), Number(i.stock_minimo), Number(i.stock_maximo)) === 'ok').length;
            const bajo = items.filter(i => getEstado(Number(i.cantidad), Number(i.stock_minimo), Number(i.stock_maximo)) === 'bajo').length;
            const critico = items.filter(i => getEstado(Number(i.cantidad), Number(i.stock_minimo), Number(i.stock_maximo)) === 'critico').length;
            const sobre = items.filter(i => getEstado(Number(i.cantidad), Number(i.stock_minimo), Number(i.stock_maximo)) === 'sobrestock').length;
            const statusData = [
              { name: 'Normal', value: ok, fill: '#10b981' },
              { name: 'Bajo', value: bajo, fill: '#f59e0b' },
              { name: 'Agotado', value: critico, fill: '#ef4444' },
              { name: 'Sobrestock', value: sobre, fill: '#3b82f6' },
            ].filter(d => d.value > 0);
            return (
              <div className="rounded-xl border bg-white p-4 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('inventory.stock_status', 'Estado del Stock')}</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={statusData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" tick={{ fontSize: 11 }} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={70} />
                    <Tooltip />
                    <Bar dataKey="value" name="Items" radius={[0, 4, 4, 0]}>
                      {statusData.map((d, i) => <Cell key={i} fill={d.fill} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            );
          })()}
          {/* Low stock alerts */}
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('inventory.stock_alerts', 'Alertas de Stock')}</h3>
            {lowStock.length === 0 ? (
              <div className="flex h-[160px] items-center justify-center text-sm text-green-600">{t('inventory.no_stock_alerts', 'Sin alertas de stock bajo')}</div>
            ) : (
              <div className="max-h-[180px] space-y-1.5 overflow-y-auto">
                {lowStock.slice(0, 10).map(i => (
                  <div key={i.id} className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs ${Number(i.cantidad) === 0 ? 'bg-red-50' : 'bg-amber-50'}`}>
                    <div className="truncate pr-2">
                      <span className="font-medium">{i.producto?.codigo}</span> {i.producto?.nombre}
                    </div>
                    <div className={`whitespace-nowrap font-bold ${Number(i.cantidad) === 0 ? 'text-red-600' : 'text-amber-600'}`}>
                      {Number(i.cantidad)} / {Number(i.stock_minimo)}
                    </div>
                  </div>
                ))}
                {lowStock.length > 10 && <p className="text-center text-[10px] text-slate-400">+{lowStock.length - 10} más</p>}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
        {([['catalogo', 'Catálogo de Productos'], ['stock', 'Existencias'], ['valorizacion', 'Valorización']] as const).map(([tb, label]) => (
          <button key={tb} onClick={() => setTab(tb as typeof tab)}
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${tab === tb ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            {t(`inventory.tab_${tb}`, label)}
          </button>
        ))}
      </div>

      {tab === 'catalogo' && (
        <div className="rounded-xl border bg-white shadow-sm">
          <div className="flex items-center justify-between border-b px-6 py-4">
            <h2 className="font-semibold text-slate-900">
              {t('inventory.product_catalog', 'Catálogo de Productos')}
              <span className="ml-2 text-xs font-normal text-slate-500">({filteredCatalogo.length} de {productos.length})</span>
            </h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={catalogoSearch} onChange={e => setCatalogoSearch(e.target.value)}
                  className="w-56 rounded-lg border border-slate-200 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-blue-500"
                  placeholder={t('inventory.search_code_name', 'Buscar código, nombre...')} />
              </div>
              <select value={catalogoCat} onChange={e => setCatalogoCat(e.target.value)}
                className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                <option value="todas">{t('inventory.all_categories', 'Todas las categorías')}</option>
                {catalogoCategorias.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          {filteredCatalogo.length === 0 ? (
            <div className="p-8 text-center">
              <Package size={48} className="mx-auto text-slate-300" />
              <p className="mt-2 text-slate-500">{t('inventory.no_matching_products', 'No hay productos que coincidan')}</p>
            </div>
          ) : (
            <div className="overflow-auto max-h-[calc(100vh-380px)]">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 bg-slate-50">{t('common.code', 'Código')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('common.name', 'Nombre')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('common.description', 'Descripción')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('inventory.category', 'Categoría')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('inventory.unit', 'Unidad')}</th>
                    <th className="px-4 py-3 bg-slate-50 text-right">{t('inventory.unit_price', 'Precio Unit.')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredCatalogo.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="px-4 py-2.5 font-mono text-xs">{p.codigo || '-'}</td>
                      <td className="px-4 py-2.5 text-xs font-medium">{p.nombre || '-'}</td>
                      <td className="px-4 py-2.5 text-xs text-slate-600 max-w-[300px] truncate" title={p.descripcion || ''}>{p.descripcion || '-'}</td>
                      <td className="px-4 py-2.5 text-xs text-slate-500">{p.categoria || '-'}</td>
                      <td className="px-4 py-2.5 text-xs text-slate-500">{p.unidad_medida || '-'}</td>
                      <td className="px-4 py-2.5 text-right font-mono text-xs">{formatCOP(Number(p.precio_unitario || 0))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'stock' && (
        <div className="rounded-xl border bg-white shadow-sm">
          <div className="flex items-center justify-between border-b px-6 py-4">
            <h2 className="font-semibold text-slate-900">
              {t('inventory.stock_by_product', 'Existencias por Producto')}
              {activeFilterCount > 0 && <span className="ml-2 text-xs font-normal text-slate-500">({filtered.length} de {totalItems})</span>}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  activeFilterCount > 0 ? 'border-blue-300 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Filter size={14} />
                {t('common.filters', 'Filtros')}
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">{activeFilterCount}</span>
                )}
                {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {activeFilterCount > 0 && (
                <button onClick={clearFilters} className="text-xs text-slate-500 hover:text-red-600 transition-colors">{t('common.clear', 'Limpiar')}</button>
              )}
            </div>
          </div>

          {showFilters && (
            <div className="border-b bg-slate-50/50 px-6 py-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('common.code', 'Código')}</label>
                  <input value={filters.codigo} onChange={e => setFilters({...filters, codigo: e.target.value})}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder="Buscar..." />
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('inventory.product', 'Producto')}</label>
                  <input value={filters.producto} onChange={e => setFilters({...filters, producto: e.target.value})}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder="Buscar..." />
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('common.description', 'Descripción')}</label>
                  <input value={filters.descripcion} onChange={e => setFilters({...filters, descripcion: e.target.value})}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder="Buscar..." />
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('inventory.category', 'Categoría')}</label>
                  <select value={filters.categoria} onChange={e => setFilters({...filters, categoria: e.target.value})}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                    <option value="todas">{t('common.all_f', 'Todas')}</option>
                    {categorias.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('inventory.warehouse', 'Bodega')}</label>
                  <select value={filters.bodega} onChange={e => setFilters({...filters, bodega: e.target.value})}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                    <option value="todas">{t('common.all_f', 'Todas')}</option>
                    {bodegas.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('inventory.location', 'Ubicación')}</label>
                  <input value={filters.ubicacion} onChange={e => setFilters({...filters, ubicacion: e.target.value})}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder="Buscar..." />
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('common.status', 'Estado')}</label>
                  <select value={filters.estado} onChange={e => setFilters({...filters, estado: e.target.value as EstadoFilter})}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                    <option value="todos">{t('common.all', 'Todos')}</option>
                    <option value="ok">OK</option>
                    <option value="bajo">Stock Bajo</option>
                    <option value="critico">Agotado</option>
                    <option value="sobrestock">Sobrestock</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('inventory.criticality', 'Criticidad')}</label>
                  <select value={filters.criticidad} onChange={e => setFilters({...filters, criticidad: e.target.value as CriticidadFilter})}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                    <option value="todas">{t('common.all_f', 'Todas')}</option>
                    <option value="alta">Alta</option>
                    <option value="media">Media</option>
                    <option value="baja">Baja</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="p-8 text-center">
              <Package size={48} className="mx-auto text-slate-300" />
              <p className="mt-2 text-slate-500">
                {activeFilterCount > 0 ? t('inventory.no_filter_match', 'No hay productos que coincidan con los filtros') : t('inventory.no_records', 'No hay registros de inventario')}
              </p>
              {activeFilterCount > 0 && (
                <button onClick={clearFilters} className="mt-2 text-sm text-blue-600 hover:underline">{t('inventory.clear_filters', 'Limpiar filtros')}</button>
              )}
            </div>
          ) : (
            <div className="overflow-auto max-h-[calc(100vh-380px)]">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 bg-slate-50">{t('common.code', 'Código')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('inventory.product', 'Producto')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('common.description', 'Descripción')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('inventory.category', 'Categoría')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('inventory.warehouse', 'Bodega')}</th>
                    <th className="px-4 py-3 bg-slate-50 text-center">{t('inventory.stock', 'Stock')}</th>
                    <th className="px-4 py-3 bg-slate-50 text-center">{t('inventory.min', 'Mín')}</th>
                    <th className="px-4 py-3 bg-slate-50 text-center">{t('inventory.max', 'Máx')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('inventory.location', 'Ubicación')}</th>
                    <th className="px-4 py-3 bg-slate-50 text-right">{t('inventory.unit_cost', 'Costo Unit.')}</th>
                    <th className="px-4 py-3 bg-slate-50 text-right">{t('inventory.total_value', 'Valor Total')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('common.status', 'Estado')}</th>
                    <th className="px-4 py-3 bg-slate-50">{t('inventory.criticality', 'Criticidad')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {paged.map(i => {
                    const cant = Number(i.cantidad);
                    const min = Number(i.stock_minimo);
                    const max = Number(i.stock_maximo);
                    const estado = getEstado(cant, min, max);
                    const criticidad = getCriticidad(i);
                    const eb = estadoBadge[estado];
                    const cb = criticidadBadge[criticidad];
                    return (
                      <tr key={i.id} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 font-mono text-xs">{i.producto?.codigo || '-'}</td>
                        <td className="px-4 py-2.5 font-medium text-xs">{i.producto?.nombre || '-'}</td>
                        <td className="px-4 py-2.5 text-xs text-slate-600 max-w-[200px] truncate" title={i.producto?.descripcion || ''}>{i.producto?.descripcion || '-'}</td>
                        <td className="px-4 py-2.5 text-xs text-slate-500">{i.producto?.categoria || '-'}</td>
                        <td className="px-4 py-2.5 text-xs">{i.bodega}</td>
                        <td className={`px-4 py-2.5 text-center font-mono text-xs font-medium ${estado === 'critico' ? 'text-red-600' : estado === 'bajo' ? 'text-amber-600' : ''}`}>
                          {cant}
                        </td>
                        <td className="px-4 py-2.5 text-center font-mono text-[11px] text-slate-400">{min}</td>
                        <td className="px-4 py-2.5 text-center font-mono text-[11px] text-slate-400">{max}</td>
                        <td className="px-4 py-2.5 text-xs text-slate-500">{i.ubicacion || '-'}</td>
                        <td className="px-4 py-2.5 text-right font-mono text-xs">{formatCOP(Number(i.producto?.precio_unitario || 0))}</td>
                        <td className="px-4 py-2.5 text-right font-mono text-xs font-medium">{formatCOP(cant * Number(i.producto?.precio_unitario || 0))}</td>
                        <td className="px-4 py-2.5">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${eb.bg} ${eb.text}`}>
                            {estado === 'critico' && <AlertTriangle size={10} />}
                            {estado === 'bajo' && <AlertTriangle size={10} />}
                            {eb.label}
                          </span>
                        </td>
                        <td className="px-4 py-2.5">
                          <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium ${cb.bg} ${cb.text}`}>
                            {cb.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          <Pagination currentPage={currentPage} totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setCurrentPage} />
        </div>
      )}

      {tab === 'valorizacion' && (
        <div className="rounded-xl border bg-white shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="font-semibold text-slate-900">{t('inventory.valuation_title', 'Valorización del Inventario')}</h2>
          </div>
          {valorizacion ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-3">{t('common.code', 'Código')}</th>
                    <th className="px-6 py-3">{t('inventory.product', 'Producto')}</th>
                    <th className="px-6 py-3 text-right">{t('inventory.quantity', 'Cantidad')}</th>
                    <th className="px-6 py-3 text-right">{t('inventory.avg_cost', 'Costo Promedio')}</th>
                    <th className="px-6 py-3 text-right">{t('inventory.total_value', 'Valor Total')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {(valorizacion.items || []).map((v, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="px-6 py-3 font-mono text-xs">{v.codigo}</td>
                      <td className="px-6 py-3">{v.nombre}</td>
                      <td className="px-6 py-3 text-right font-mono">{Number(v.cantidad)}</td>
                      <td className="px-6 py-3 text-right font-mono">{formatCOP(Number(v.costo_promedio))}</td>
                      <td className="px-6 py-3 text-right font-mono font-medium">{formatCOP(Number(v.valor_total))}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t bg-slate-50 font-bold">
                  <tr>
                    <td colSpan={4} className="px-6 py-3 text-right">{t('inventory.total_valuation', 'Total Valorización')}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(valorizacion.total || 0)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500">{t('inventory.loading_valuation', 'Cargando valorización...')}</div>
          )}
        </div>
      )}

      {/* Modal movimiento */}
      {showMovimiento && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">{t('inventory.register_movement', 'Registrar Movimiento')}</h2>
              <button onClick={() => setShowMovimiento(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              {error && <p className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600">{error}</p>}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('inventory.product', 'Producto')} *</label>
                <select value={movForm.producto_id} onChange={e => setMovForm({...movForm, producto_id: e.target.value})}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                  <option value="">{t('common.select', 'Seleccionar...')}</option>
                  {productos.map(p => <option key={p.id} value={p.id}>{p.codigo} — {p.nombre}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.type', 'Tipo')}</label>
                  <select value={movForm.tipo} onChange={e => setMovForm({...movForm, tipo: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                    <option value="entrada">{t('inventory.entry', 'Entrada')}</option>
                    <option value="salida">{t('inventory.exit', 'Salida')}</option>
                    <option value="ajuste">{t('inventory.adjustment', 'Ajuste')}</option>
                    <option value="devolucion">{t('inventory.return', 'Devolución')}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('inventory.quantity', 'Cantidad')} *</label>
                  <input type="number" min={1} value={movForm.cantidad || ''} onChange={e => setMovForm({...movForm, cantidad: Number(e.target.value)})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('inventory.unit_cost_entries', 'Costo Unitario (para entradas)')}</label>
                <input type="number" min={0} value={movForm.costo_unitario || ''} onChange={e => setMovForm({...movForm, costo_unitario: Number(e.target.value)})}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" placeholder="0" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.reference', 'Referencia')}</label>
                <input value={movForm.referencia} onChange={e => setMovForm({...movForm, referencia: e.target.value})}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" placeholder="OC-001, OT-001, etc." />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('inventory.observations', 'Observaciones')}</label>
                <textarea value={movForm.observaciones} onChange={e => setMovForm({...movForm, observaciones: e.target.value})} rows={2}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
            </div>
            <div className="flex justify-end gap-3 border-t px-6 py-4">
              <button onClick={() => setShowMovimiento(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
              <button onClick={handleMovimiento} disabled={saving || !movForm.producto_id || !movForm.cantidad}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                {saving ? t('inventory.registering', 'Registrando...') : t('inventory.register_movement', 'Registrar Movimiento')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal nuevo registro */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">{t('inventory.new_inventory_record', 'Nuevo Registro de Inventario')}</h2>
              <button onClick={() => setShowCreate(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              {error && <p className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600">{error}</p>}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('inventory.product', 'Producto')} *</label>
                <select value={createForm.producto_id} onChange={e => setCreateForm({...createForm, producto_id: e.target.value})}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                  <option value="">{t('common.select', 'Seleccionar...')}</option>
                  {productos.map(p => <option key={p.id} value={p.id}>{p.codigo} — {p.nombre}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('inventory.warehouse', 'Bodega')}</label>
                  <input value={createForm.bodega} onChange={e => setCreateForm({...createForm, bodega: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('inventory.location', 'Ubicación')}</label>
                  <input value={createForm.ubicacion} onChange={e => setCreateForm({...createForm, ubicacion: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" placeholder="Estante A-3" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('inventory.stock_min', 'Stock Mínimo')}</label>
                  <input type="number" min={0} value={createForm.stock_minimo} onChange={e => setCreateForm({...createForm, stock_minimo: Number(e.target.value)})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('inventory.stock_max', 'Stock Máximo')}</label>
                  <input type="number" min={0} value={createForm.stock_maximo} onChange={e => setCreateForm({...createForm, stock_maximo: Number(e.target.value)})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 border-t px-6 py-4">
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
              <button onClick={handleCreate} disabled={saving || !createForm.producto_id}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                {saving ? t('common.saving', 'Guardando...') : t('inventory.create_record', 'Crear Registro')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
