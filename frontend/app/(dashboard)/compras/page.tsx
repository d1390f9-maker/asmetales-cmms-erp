'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { ShoppingCart, Plus, ChevronRight, X, Search, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import PermisoGate from '@/components/permiso-gate';
import Pagination from '@/components/ui/pagination';
import { useTranslation } from '@/lib/i18n-context';

interface OrdenCompra {
  id: string;
  consecutivo: string;
  fecha: string;
  subtotal: number;
  iva: number;
  total: number;
  estado: string;
  fecha_entrega_esperada: string | null;
  forma_pago: string | null;
}

const estadoColor: Record<string, string> = {
  borrador: 'bg-slate-100 text-slate-700',
  aprobada: 'bg-blue-100 text-blue-800',
  enviada: 'bg-purple-100 text-purple-800',
  recibida_parcial: 'bg-yellow-100 text-yellow-800',
  recibida: 'bg-green-100 text-green-800',
  cancelada: 'bg-red-100 text-red-800',
};


export default function ComprasPage() {
  const { fmt: formatCOP } = useCurrency();
  const [ordenes, setOrdenes] = useState<OrdenCompra[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    fecha: '', subtotal: 0, iva_pct: 19,
    fecha_entrega_esperada: '', forma_pago: 'crédito', dias_credito: 30, estado: 'borrador',
  });

  const { t } = useTranslation();
  const today = () => new Date().toISOString().slice(0, 10);
  const filtered = useMemo(() => {
    if (!search) return ordenes;
    const q = search.toLowerCase();
    return ordenes.filter(o => (o.consecutivo || '').toLowerCase().includes(q) || (o.estado || '').toLowerCase().includes(q) || (o.forma_pago || '').toLowerCase().includes(q));
  }, [ordenes, search]);
  const PAGE_SIZE = 25;
  const [currentPage, setCurrentPage] = useState(1);
  const paged = useMemo(() => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE), [filtered, currentPage]);
  useEffect(() => { setCurrentPage(1); }, [filtered.length]);

  useEffect(() => { setForm(f => ({ ...f, fecha: today() })); }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const r = await api.get('/compras/ordenes');
      setOrdenes(Array.isArray(r.data) ? r.data : []);
    } catch { setOrdenes([]); }
    setLoading(false);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const iva = form.subtotal * (form.iva_pct / 100);
  const total = form.subtotal + iva;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const body = {
        ...form,
        iva, total,
        consecutivo: `OC-${String(ordenes.length + 1).padStart(3, '0')}`,
        fecha_entrega_esperada: form.fecha_entrega_esperada || null,
      };
      await api.post('/compras/ordenes', body);
      setShowModal(false);
      setForm({ fecha: today(), subtotal: 0, iva_pct: 19, fecha_entrega_esperada: '', forma_pago: 'crédito', dias_credito: 30, estado: 'borrador' });
      loadData();
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message);
    } finally {
      setSaving(false);
    }
  }

  const totalCompras = ordenes.reduce((s, o) => s + Number(o.total), 0);
  const recibidas = ordenes.filter(o => o.estado === 'recibida' || o.estado === 'recibida_parcial').length;

  const exportCsv = () => {
    const header = 'OC,Fecha,Subtotal,IVA,Total,Entrega Esperada,Estado,Forma de Pago\n';
    const rows = ordenes.map(o =>
      `"${o.consecutivo}","${new Date(o.fecha).toLocaleDateString('es-CO')}",${Number(o.subtotal)},${Number(o.iva)},${Number(o.total)},"${o.fecha_entrega_esperada ? new Date(o.fecha_entrega_esperada).toLocaleDateString('es-CO') : ''}","${o.estado}","${o.forma_pago || ''}"`
    ).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `compras-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('compras.title', 'Compras')}</h1>
          <p className="text-sm text-slate-500">{t('compras.subtitle', 'Ordenes de compra y recepcion de mercancia')}</p>
        </div>
        <div className="flex items-center gap-2">
          {ordenes.length > 0 && (
            <button onClick={exportCsv} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          <PermisoGate permiso="compras:crear">
            <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              <Plus size={16} />
              {t('compras.new_po', 'Nueva OC')}
            </button>
          </PermisoGate>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: t('compras.purchase_orders', 'Ordenes de Compra'), value: ordenes.length.toString(), color: 'text-blue-600' },
          { label: t('compras.total_purchases', 'Total Compras'), value: formatCOP(totalCompras), color: 'text-green-600' },
          { label: t('compras.pending_reception', 'Pendientes Recepción'), value: ordenes.filter(o => o.estado === 'enviada' || o.estado === 'aprobada').length.toString(), color: 'text-orange-600' },
          { label: t('compras.received', 'Recibidas'), value: recibidas.toString(), color: 'text-emerald-600' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {ordenes.length > 0 && (() => {
        const statusData = Object.entries(ordenes.reduce((acc, o) => { acc[o.estado] = (acc[o.estado] || 0) + 1; return acc; }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
        const COLORS: Record<string, string> = { borrador: '#94a3b8', enviada: '#3b82f6', aprobada: '#10b981', parcial: '#f59e0b', recibida: '#8b5cf6', cancelada: '#ef4444' };
        return (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('compras.order_status', 'Estado de Órdenes')}</h3>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={55} label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`} labelLine={false} style={{ fontSize: '10px' }}>
                    {statusData.map((d, i) => <Cell key={i} fill={COLORS[d.name] || '#6b7280'} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('compras.reception_rate', 'Tasa de Recepción')}</h3>
              <div className="flex h-[120px] items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl font-bold text-green-600">{ordenes.length > 0 ? ((ordenes.filter(o => o.estado === 'recibida').length / ordenes.length) * 100).toFixed(0) : 0}%</p>
                  <p className="text-xs text-slate-500 mt-1">{ordenes.filter(o => o.estado === 'recibida').length} {t('compras.received_of', 'recibidas de')} {ordenes.length} {t('common.total', 'total')}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{t('compras.total_value', 'Valor total')}: {formatCOP(totalCompras)}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder={t('compras.search_placeholder', 'Buscar por consecutivo, estado, forma de pago...')} value={search} onChange={e => setSearch(e.target.value)}
            className="w-full rounded-lg border pl-9 pr-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
        </div>
      </div>

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold text-slate-900">{t('compras.purchase_orders', 'Ordenes de Compra')}</h2>
        </div>
        {loading ? (
          <div className="p-8 text-center text-slate-500">{t('compras.loading_orders', 'Cargando ordenes...')}</div>
        ) : ordenes.length === 0 ? (
          <div className="p-8 text-center">
            <ShoppingCart size={48} className="mx-auto text-slate-300" />
            <p className="mt-2 text-slate-500">{t('compras.no_orders', 'No hay ordenes de compra')}</p>
            <p className="text-xs text-slate-400">{t('compras.no_orders_hint', 'Crea una orden de compra para gestionar las adquisiciones')}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">{t('compras.po_number', 'OC No.')}</th>
                  <th className="px-6 py-3">{t('common.date', 'Fecha')}</th>
                  <th className="px-6 py-3 text-right">{t('common.subtotal', 'Subtotal')}</th>
                  <th className="px-6 py-3 text-right">IVA</th>
                  <th className="px-6 py-3 text-right">{t('common.total', 'Total')}</th>
                  <th className="px-6 py-3">{t('compras.expected_delivery', 'Entrega Esperada')}</th>
                  <th className="px-6 py-3">{t('common.status', 'Estado')}</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {paged.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3 font-mono text-xs font-medium">{o.consecutivo}</td>
                    <td className="px-6 py-3">{new Date(o.fecha).toLocaleDateString('es-CO')}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(Number(o.subtotal))}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(Number(o.iva))}</td>
                    <td className="px-6 py-3 text-right font-mono font-medium">{formatCOP(Number(o.total))}</td>
                    <td className="px-6 py-3">{o.fecha_entrega_esperada ? new Date(o.fecha_entrega_esperada).toLocaleDateString('es-CO') : '-'}</td>
                    <td className="px-6 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${estadoColor[o.estado] || 'bg-slate-100'}`}>
                        {o.estado.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-3"><ChevronRight size={16} className="text-slate-400" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination currentPage={currentPage} totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setCurrentPage} />
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-lg font-semibold text-slate-900">{t('compras.new_purchase_order', 'Nueva Orden de Compra')}</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('common.date', 'Fecha')}</label>
                  <input type="date" required value={form.fecha} onChange={e => setForm({...form, fecha: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('compras.expected_delivery_date', 'Fecha entrega esperada')}</label>
                  <input type="date" value={form.fecha_entrega_esperada} onChange={e => setForm({...form, fecha_entrega_esperada: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('compras.payment_method', 'Forma de pago')}</label>
                  <select value={form.forma_pago} onChange={e => setForm({...form, forma_pago: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                    <option value="crédito">{t('compras.credit', 'Credito')}</option>
                    <option value="contado">{t('compras.cash', 'Contado')}</option>
                    <option value="anticipado">{t('compras.advance', 'Anticipado')}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('compras.credit_days', 'Dias credito')}</label>
                  <input type="number" min={0} value={form.dias_credito} onChange={e => setForm({...form, dias_credito: Number(e.target.value)})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('common.subtotal', 'Subtotal')} (COP)</label>
                  <input type="number" min={0} step={1000} required value={form.subtotal || ''} onChange={e => setForm({...form, subtotal: Number(e.target.value)})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="0" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">IVA %</label>
                  <input type="number" min={0} max={19} value={form.iva_pct} onChange={e => setForm({...form, iva_pct: Number(e.target.value)})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
              </div>
              {form.subtotal > 0 && (
                <div className="rounded-lg bg-slate-50 p-3 text-sm">
                  <div className="flex justify-between"><span>{t('common.subtotal', 'Subtotal')}</span><span className="font-mono">{formatCOP(form.subtotal)}</span></div>
                  <div className="flex justify-between text-slate-600"><span>IVA ({form.iva_pct}%)</span><span className="font-mono">+ {formatCOP(iva)}</span></div>
                  <div className="mt-1 flex justify-between border-t pt-1 font-bold"><span>{t('common.total', 'Total')}</span><span className="font-mono">{formatCOP(total)}</span></div>
                </div>
              )}
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
                <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                  {saving ? t('common.saving', 'Guardando...') : t('compras.create_po', 'Crear OC')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
