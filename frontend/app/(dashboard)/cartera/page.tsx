'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { Wallet, Plus, AlertTriangle, X, FileDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import PermisoGate from '@/components/permiso-gate';
import Pagination from '@/components/ui/pagination';
import { useTranslation } from '@/lib/i18n-context';

interface EdadCartera {
  cliente: string;
  consecutivo: string;
  factura_id: string;
  fecha: string;
  fecha_vencimiento: string;
  total: number;
  saldo: number;
  rango_vencimiento: string;
}

const rangoColor: Record<string, string> = {
  vigente: 'bg-green-100 text-green-800',
  '1-30 días': 'bg-yellow-100 text-yellow-800',
  '31-60 días': 'bg-orange-100 text-orange-800',
  '61-90 días': 'bg-red-100 text-red-800',
  'más de 90 días': 'bg-red-200 text-red-900',
};

export default function CarteraPage() {
  const { fmt: formatCOP } = useCurrency();
  const { t } = useTranslation();
  const [cartera, setCartera] = useState<EdadCartera[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    fecha: '', factura_id: '', cliente_id: '',
    valor: 0, medio_pago: 'transferencia', referencia_pago: '',
  });

  const today = () => new Date().toISOString().slice(0, 10);
  const PAGE_SIZE = 25;
  const [currentPage, setCurrentPage] = useState(1);
  const [filterRango, setFilterRango] = useState('');
  const [filterSearch, setFilterSearch] = useState('');
  const filtered = useMemo(() => {
    let list = cartera;
    if (filterRango) list = list.filter(c => c.rango_vencimiento === filterRango);
    if (filterSearch) {
      const q = filterSearch.toLowerCase();
      list = list.filter(c => c.cliente?.toLowerCase().includes(q) || c.consecutivo?.toLowerCase().includes(q));
    }
    return list;
  }, [cartera, filterRango, filterSearch]);
  const paged = useMemo(() => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE), [filtered, currentPage]);
  useEffect(() => { setCurrentPage(1); }, [filtered.length]);

  useEffect(() => { setForm(f => ({ ...f, fecha: today() })); }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const r = await api.get('/cartera/edad');
      setCartera(Array.isArray(r.data) ? r.data : []);
    } catch { setCartera([]); }
    setLoading(false);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const totalSaldo = cartera.reduce((s, c) => s + Number(c.saldo), 0);
  const vencido = cartera.filter(c => c.rango_vencimiento !== 'vigente');
  const totalVencido = vencido.reduce((s, c) => s + Number(c.saldo), 0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const body = {
        ...form,
        numero: `RC-${Date.now().toString().slice(-6)}`,
      };
      await api.post('/cartera/recaudos', body);
      setShowModal(false);
      setForm({ fecha: today(), factura_id: '', cliente_id: '', valor: 0, medio_pago: 'transferencia', referencia_pago: '' });
      loadData();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error al crear');
    } finally {
      setSaving(false);
    }
  }

  function selectFactura(item: EdadCartera) {
    setForm({ ...form, factura_id: item.factura_id || '', cliente_id: '', valor: Number(item.saldo) });
    setShowModal(true);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('portfolio.title', 'Cartera')}</h1>
          <p className="text-sm text-slate-500">{t('portfolio.subtitle', 'Cuentas por cobrar, recaudos y edad de cartera')}</p>
        </div>
        <div className="flex items-center gap-2">
          {cartera.length > 0 && (
            <button onClick={() => {
              const header = 'Cliente,Factura,Fecha,Vencimiento,Total,Saldo,Rango\n';
              const rows = cartera.map(c => `"${c.cliente}","${c.consecutivo}","${new Date(c.fecha).toLocaleDateString('es-CO')}","${new Date(c.fecha_vencimiento).toLocaleDateString('es-CO')}",${Number(c.total)},${Number(c.saldo)},"${c.rango_vencimiento}"`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `cartera-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          <PermisoGate permiso="cartera:crear">
            <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              <Plus size={16} />
              {t('portfolio.register_collection', 'Registrar Recaudo')}
            </button>
          </PermisoGate>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: t('portfolio.total_receivable', 'Total por Cobrar'), value: formatCOP(totalSaldo), color: 'text-blue-600' },
          { label: t('portfolio.overdue', 'Cartera Vencida'), value: formatCOP(totalVencido), color: 'text-red-600' },
          { label: t('portfolio.pending_invoices', 'Facturas Pendientes'), value: cartera.length.toString(), color: 'text-purple-600' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {cartera.length > 0 && (() => {
        const byRange = Object.entries(cartera.reduce((acc, c) => {
          acc[c.rango_vencimiento] = (acc[c.rango_vencimiento] || 0) + Number(c.saldo);
          return acc;
        }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
        const RANGE_COLORS: Record<string, string> = { vigente: '#10b981', '1-30': '#f59e0b', '31-60': '#f97316', '61-90': '#ef4444', '90+': '#dc2626' };
        return (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('portfolio.balance_by_range', 'Saldo por Rango de Vencimiento')}</h3>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={byRange}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `$${(Number(v) / 1e6).toFixed(0)}M`} />
                  <Tooltip formatter={(v) => [formatCOP(Number(v)), 'Saldo']} />
                  <Bar dataKey="value" name="Saldo" radius={[4, 4, 0, 0]}>
                    {byRange.map((d, i) => <Cell key={i} fill={RANGE_COLORS[d.name] || '#6b7280'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('portfolio.top_clients', 'Top Clientes con Mayor Saldo')}</h3>
              <div className="max-h-[160px] space-y-1.5 overflow-y-auto">
                {Object.entries(cartera.reduce((acc, c) => {
                  acc[c.cliente] = (acc[c.cliente] || 0) + Number(c.saldo);
                  return acc;
                }, {} as Record<string, number>)).sort(([, a], [, b]) => b - a).slice(0, 6).map(([name, saldo]) => (
                  <div key={name} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                    <span className="truncate pr-2 font-medium">{name}</span>
                    <span className="whitespace-nowrap font-mono text-slate-600">{formatCOP(saldo)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-semibold text-slate-900">{t('portfolio.aging', 'Edad de Cartera')}</h2>
            <input placeholder={t('portfolio.search_placeholder', 'Buscar cliente o factura...')} value={filterSearch} onChange={e => setFilterSearch(e.target.value)} className="rounded border px-2 py-1 text-xs" />
            <select value={filterRango} onChange={e => setFilterRango(e.target.value)} className="rounded border px-2 py-1 text-xs">
              <option value="">{t('portfolio.all_ranges', 'Todos los rangos')}</option>
              <option value="vigente">{t('portfolio.current', 'Vigente')}</option>
              <option value="1-30">{t('portfolio.days_1_30', '1-30 días')}</option>
              <option value="31-60">{t('portfolio.days_31_60', '31-60 días')}</option>
              <option value="61-90">{t('portfolio.days_61_90', '61-90 días')}</option>
              <option value="90+">{t('portfolio.days_90_plus', '90+ días')}</option>
            </select>
            {(filterRango || filterSearch) && <button onClick={() => { setFilterRango(''); setFilterSearch(''); }} className="text-xs text-blue-600 hover:underline">{t('common.clear', 'Limpiar')}</button>}
            <span className="ml-auto text-xs text-slate-400">{filtered.length} registro{filtered.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
        {loading ? (
          <div className="p-8 text-center text-slate-500">{t('portfolio.loading', 'Cargando cartera...')}</div>
        ) : cartera.length === 0 ? (
          <div className="p-8 text-center">
            <Wallet size={48} className="mx-auto text-slate-300" />
            <p className="mt-2 text-slate-500">{t('portfolio.no_data', 'No hay cartera pendiente')}</p>
            <p className="text-xs text-slate-400">{t('portfolio.no_data_hint', 'Las facturas con saldo pendiente apareceran aqui')}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">{t('portfolio.client', 'Cliente')}</th>
                  <th className="px-6 py-3">{t('portfolio.invoice', 'Factura')}</th>
                  <th className="px-6 py-3">{t('common.date', 'Fecha')}</th>
                  <th className="px-6 py-3">{t('portfolio.due_date', 'Vencimiento')}</th>
                  <th className="px-6 py-3 text-right">{t('common.total', 'Total')}</th>
                  <th className="px-6 py-3 text-right">{t('portfolio.balance', 'Saldo')}</th>
                  <th className="px-6 py-3">{t('portfolio.aging_range', 'Vencimiento')}</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {paged.map((c, i) => (
                  <tr key={i} className="cursor-pointer hover:bg-slate-50" onClick={() => selectFactura(c)}>
                    <td className="px-6 py-3 font-medium">{c.cliente}</td>
                    <td className="px-6 py-3 font-mono text-xs">{c.consecutivo}</td>
                    <td className="px-6 py-3">{new Date(c.fecha).toLocaleDateString('es-CO')}</td>
                    <td className="px-6 py-3">{new Date(c.fecha_vencimiento).toLocaleDateString('es-CO')}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(Number(c.total))}</td>
                    <td className="px-6 py-3 text-right font-mono font-medium">{formatCOP(Number(c.saldo))}</td>
                    <td className="px-6 py-3">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${rangoColor[c.rango_vencimiento] || 'bg-slate-100'}`}>
                        {c.rango_vencimiento !== 'vigente' && <AlertTriangle size={12} />}
                        {c.rango_vencimiento}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination currentPage={currentPage} totalItems={cartera.length} pageSize={PAGE_SIZE} onPageChange={setCurrentPage} />
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-lg font-semibold text-slate-900">{t('portfolio.register_collection', 'Registrar Recaudo')}</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('portfolio.invoice', 'Factura')}</label>
                <select required value={form.factura_id} onChange={e => setForm({...form, factura_id: e.target.value})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                  <option value="">{t('portfolio.select_pending_invoice', 'Seleccionar factura pendiente...')}</option>
                  {paged.map((c, i) => (
                    <option key={i} value={c.factura_id || ''}>{c.consecutivo} — {c.cliente} — Saldo: {formatCOP(Number(c.saldo))}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('portfolio.collection_date', 'Fecha del recaudo')}</label>
                  <input type="date" required value={form.fecha} onChange={e => setForm({...form, fecha: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('portfolio.payment_method', 'Medio de pago')}</label>
                  <select value={form.medio_pago} onChange={e => setForm({...form, medio_pago: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                    <option value="transferencia">{t('portfolio.bank_transfer', 'Transferencia bancaria')}</option>
                    <option value="cheque">{t('portfolio.check', 'Cheque')}</option>
                    <option value="efectivo">{t('portfolio.cash', 'Efectivo')}</option>
                    <option value="tarjeta">{t('portfolio.card', 'Tarjeta')}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('portfolio.collection_amount', 'Valor del recaudo')}</label>
                <input type="number" min={1} step={1000} required value={form.valor || ''} onChange={e => setForm({...form, valor: Number(e.target.value)})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="0" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('portfolio.payment_reference', 'Referencia de pago')}</label>
                <input value={form.referencia_pago} onChange={e => setForm({...form, referencia_pago: e.target.value})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="No. transferencia, cheque, etc." />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
                <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                  {saving ? t('common.saving', 'Guardando...') : t('portfolio.register_collection', 'Registrar Recaudo')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
