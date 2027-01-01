'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { Receipt, Plus, FileText, X, Send, Download, Hash, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import PermisoGate from '@/components/permiso-gate';
import Pagination from '@/components/ui/pagination';
import { useI18n } from '@/lib/use-i18n';
import { useTranslation } from '@/lib/i18n-context';

interface Factura {
  id: string;
  consecutivo: string;
  tipo: string;
  tipo_documento: string;
  fecha: string;
  fecha_vencimiento: string;
  subtotal: number;
  iva: number;
  retefuente: number;
  total: number;
  saldo: number;
  estado: string;
  estado_dian: string | null;
  cufe: string | null;
  descripcion?: string;
  moneda_codigo?: string;
  proveedor?: { id: string; nombre: string; nit: string };
}

interface Cliente {
  id: string;
  nombre: string;
}

interface Proveedor {
  id: string;
  nombre: string;
  nit: string;
}

const estadoColor: Record<string, string> = {
  pendiente: 'bg-yellow-100 text-yellow-800',
  pagada: 'bg-green-100 text-green-800',
  vencida: 'bg-red-100 text-red-800',
  anulada: 'bg-slate-100 text-slate-500',
  parcial: 'bg-blue-100 text-blue-800',
};

export default function FacturacionPage() {
  const { fmt: formatCOP } = useCurrency();
  const { fiscal } = useI18n();
  const { t } = useTranslation();
  const taxName = fiscal.tax_name || 'IVA';
  const taxAuth = fiscal.tax_authority || 'DIAN';
  const wIncome = fiscal.withholding_income || 'Retefuente';
  const wVat = fiscal.withholding_vat || 'ReteIVA';
  const wIca = fiscal.withholding_ica || 'ReteICA';
  const eInvoice = fiscal.electronic_invoice || 'Factura Electrónica';
  const currCode = fiscal.currency_code || 'COP';

  const [facturas, setFacturas] = useState<Factura[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [tabTipo, setTabTipo] = useState<string>('');
  const [form, setForm] = useState({
    tipo: 'venta', tipo_documento: 'venta', fecha: '', dias_credito: 30,
    cliente_id: '', proveedor_id: '', descripcion: '', subtotal: 0, iva_pct: 19, retefuente_pct: 4,
    reteiva_pct: 15, reteica_pct: 0, forma_pago: 'crédito', moneda_codigo: 'COP', tasa_cambio: 1,
  });

  const today = () => new Date().toISOString().slice(0, 10);
  const PAGE_SIZE = 25;
  const [currentPage, setCurrentPage] = useState(1);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [filterEstado, setFilterEstado] = useState('');
  const displayedFacturas = useMemo(() => {
    let list = facturas;
    if (tabTipo) list = list.filter(f => f.tipo_documento === tabTipo);
    if (filterEstado) list = list.filter(f => f.estado === filterEstado);
    if (dateFrom) list = list.filter(f => f.fecha >= dateFrom);
    if (dateTo) list = list.filter(f => f.fecha <= dateTo);
    return list;
  }, [facturas, tabTipo, filterEstado, dateFrom, dateTo]);
  const paged = useMemo(() => displayedFacturas.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE), [displayedFacturas, currentPage]);
  useEffect(() => { setCurrentPage(1); }, [displayedFacturas.length]);

  useEffect(() => { setForm(f => ({ ...f, fecha: today() })); }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const tipoParam = tabTipo ? `?tipo_documento=${tabTipo}` : '';
      const [fRes, cRes, pRes] = await Promise.all([
        api.get(`/facturacion/facturas${tipoParam}`),
        api.get('/clientes'),
        api.get('/proveedores').catch(() => ({ data: [] })),
      ]);
      setFacturas(Array.isArray(fRes.data) ? fRes.data : []);
      setClientes(Array.isArray(cRes.data) ? cRes.data : []);
      setProveedores(Array.isArray(pRes.data) ? pRes.data : []);
    } catch { /* ignore */ }
    setLoading(false);
  }, [tabTipo]);

  useEffect(() => { loadData(); }, [loadData]);

  const iva = form.subtotal * (form.iva_pct / 100);
  const retefuente = form.subtotal * (form.retefuente_pct / 100);
  const reteiva = iva * (form.reteiva_pct / 100);
  const reteica = form.subtotal * (form.reteica_pct / 100);
  const total = form.subtotal + iva;

  let fechaVencimiento = '';
  if (form.fecha) {
    const fv = new Date(form.fecha);
    fv.setDate(fv.getDate() + form.dias_credito);
    fechaVencimiento = fv.toISOString().slice(0, 10);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload: any = { ...form };
      if (form.tipo_documento === 'compra') { delete payload.cliente_id; }
      else { delete payload.proveedor_id; }
      const body = {
        ...payload,
        fecha_vencimiento: fechaVencimiento,
        iva, retefuente, reteiva, reteica, total, saldo: total,
        consecutivo: `FV-${String(facturas.length + 1).padStart(3, '0')}`,
      };
      await api.post('/facturacion/facturas', body);
      setShowModal(false);
      loadData();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error al crear');
    } finally {
      setSaving(false);
    }
  }

  const totalFacturado = displayedFacturas.reduce((s, f) => s + Number(f.total), 0);
  const totalPendiente = displayedFacturas.reduce((s, f) => s + Number(f.saldo), 0);

  const exportCsv = () => {
    const header = 'Consecutivo,Tipo,Fecha,Vencimiento,Subtotal,IVA,Retefuente,Total,Saldo,Estado,CUFE\n';
    const rows = displayedFacturas.map(f =>
      `"${f.consecutivo}","${f.tipo_documento}","${new Date(f.fecha).toLocaleDateString('es-CO')}","${new Date(f.fecha_vencimiento).toLocaleDateString('es-CO')}",${Number(f.subtotal)},${Number(f.iva)},${Number(f.retefuente)},${Number(f.total)},${Number(f.saldo)},"${f.estado}","${f.cufe || ''}"`
    ).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `facturacion-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };
  const [dianLoading, setDianLoading] = useState<string | null>(null);

  async function generarCufe(facturaId: string) {
    setDianLoading(facturaId);
    try {
      await api.post(`/facturacion/facturas/${facturaId}/cufe`);
      loadData();
    } catch {}
    finally { setDianLoading(null); }
  }

  async function enviarDian(facturaId: string) {
    setDianLoading(facturaId);
    try {
      const res = await api.post(`/facturacion/facturas/${facturaId}/enviar-dian`);
      alert(`CUFE: ${res.data.cufe?.slice(0, 20)}...\nEstado: ${res.data.estado_dian}\n${res.data.mensaje}`);
      loadData();
    } catch {}
    finally { setDianLoading(null); }
  }

  function descargarXml(facturaId: string) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';
    window.open(`${process.env.NEXT_PUBLIC_API_URL}/facturacion/facturas/${facturaId}/xml?token=${token}`, '_blank');
  }

  async function exportPdf(f: Factura) {
    const { default: jsPDF } = await import('jspdf');
    const { default: autoTable } = await import('jspdf-autotable');
    const doc = new jsPDF('p', 'mm', 'letter');
    const pw = doc.internal.pageSize.getWidth(); const m = 15;
    doc.setFillColor(15, 23, 42); doc.rect(0, 0, pw, 32, 'F');
    doc.setTextColor(255); doc.setFontSize(18); doc.setFont('helvetica', 'bold');
    doc.text('FACTURA DE VENTA', m, 15);
    doc.setFontSize(11); doc.setFont('helvetica', 'normal');
    doc.text('Apeiron Suite', m, 23);
    doc.setFontSize(14); doc.setFont('helvetica', 'bold');
    doc.text(f.consecutivo, pw - m, 15, { align: 'right' });
    doc.setFontSize(9); doc.setFont('helvetica', 'normal');
    doc.text(`Estado: ${f.estado.toUpperCase()}`, pw - m, 23, { align: 'right' });
    let y = 40; doc.setTextColor(0);
    autoTable(doc, { startY: y, margin: { left: m, right: m },
      body: [['Consecutivo', f.consecutivo], ['Tipo', f.tipo],
        ['Fecha', new Date(f.fecha).toLocaleDateString('es-CO')],
        ['Vencimiento', f.fecha_vencimiento ? new Date(f.fecha_vencimiento).toLocaleDateString('es-CO') : '-'],
        ['Subtotal', formatCOP(Number(f.subtotal))], ['IVA', formatCOP(Number(f.iva))],
        ['Retefuente', formatCOP(Number(f.retefuente))], ['Total', formatCOP(Number(f.total))],
        ['Saldo', formatCOP(Number(f.saldo))],
        ['CUFE', f.cufe || 'No generado'], ['Estado DIAN', f.estado_dian || '-']],
      theme: 'plain', styles: { fontSize: 9, cellPadding: 2 },
      columnStyles: { 0: { fontStyle: 'bold', cellWidth: 42, textColor: [100, 116, 139] }, 1: { textColor: [15, 23, 42] } },
    });
    doc.setFontSize(7); doc.setTextColor(148, 163, 184);
    doc.text(`Generado por Apeiron Suite  |  ${new Date().toLocaleDateString('es-CO')}`, m, doc.internal.pageSize.getHeight() - 10);
    doc.save(`FAC_${f.consecutivo}.pdf`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{eInvoice}</h1>
          <p className="text-sm text-slate-500">{t('invoicing.subtitle', 'Facturas de venta, notas crédito y resoluciones')} {taxAuth}</p>
        </div>
        <PermisoGate modulo="facturacion" accion="crear">
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Plus size={16} />
            {t('invoicing.new_invoice', 'Nueva Factura')}
          </button>
        </PermisoGate>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: t('invoicing.total_invoices', 'Total Facturas'), value: displayedFacturas.length.toString(), color: 'text-blue-600' },
          { label: t('invoicing.invoiced', 'Facturado'), value: formatCOP(totalFacturado), color: 'text-green-600' },
          { label: t('invoicing.pending_balance', 'Saldo Pendiente'), value: formatCOP(totalPendiente), color: 'text-red-600' },
          { label: `${t('invoicing.sent', 'Enviadas')} ${taxAuth}`, value: displayedFacturas.filter(f => f.cufe).length.toString(), color: 'text-purple-600' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {displayedFacturas.length > 0 && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {(() => {
            const statusData = Object.entries(displayedFacturas.reduce((acc, f) => { acc[f.estado] = (acc[f.estado] || 0) + 1; return acc; }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
            const COLORS: Record<string, string> = { borrador: '#94a3b8', emitida: '#3b82f6', pagada: '#10b981', parcial: '#f59e0b', anulada: '#ef4444', vencida: '#dc2626' };
            return (
              <div className="rounded-xl border bg-white p-4 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('invoicing.by_status', 'Por Estado')}</h3>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`} labelLine={false} style={{ fontSize: '10px' }}>
                      {statusData.map((d, i) => <Cell key={i} fill={COLORS[d.name] || '#6b7280'} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            );
          })()}
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('invoicing.collection_rate', 'Tasa de Recaudo')}</h3>
            <div className="flex h-[140px] items-center justify-center">
              <div className="text-center">
                <p className="text-4xl font-bold text-green-600">{totalFacturado > 0 ? (((totalFacturado - totalPendiente) / totalFacturado) * 100).toFixed(0) : 0}%</p>
                <p className="text-xs text-slate-500 mt-1">{t('invoicing.collected', 'Recaudado')}: {formatCOP(totalFacturado - totalPendiente)}</p>
                <p className="text-xs text-slate-400 mt-0.5">{t('invoicing.pending', 'Pendiente')}: {formatCOP(totalPendiente)}</p>
              </div>
            </div>
          </div>
          {(() => {
            const byType = Object.entries(displayedFacturas.reduce((acc, f) => {
              acc[f.tipo_documento] = (acc[f.tipo_documento] || 0) + Number(f.total);
              return acc;
            }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
            const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
            return (
              <div className="rounded-xl border bg-white p-4 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('invoicing.value_by_type', 'Valor por Tipo')}</h3>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={byType} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`} labelLine={false} style={{ fontSize: '10px' }}>
                      {byType.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => [formatCOP(Number(v)), 'Valor']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            );
          })()}
        </div>
      )}

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4">
          <div className="flex items-center gap-3">
            <h2 className="font-semibold text-slate-900">{t('invoicing.invoices', 'Facturas')}</h2>
            {displayedFacturas.length > 0 && (
              <button onClick={exportCsv} className="flex items-center gap-1 rounded-lg border border-green-300 bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700 hover:bg-green-100">
                <FileDown size={12} /> CSV
              </button>
            )}
            <div className="flex rounded-lg border border-slate-200 overflow-hidden text-xs">
              {[{ label: t('invoicing.all', 'Todos'), value: '' }, { label: t('invoicing.sales', 'Ventas'), value: 'venta' }, { label: t('invoicing.purchases', 'Compras'), value: 'compra' }].map(tab => (
                <button key={tab.value} onClick={() => setTabTipo(tab.value)} className={`px-3 py-1.5 font-medium transition-colors ${tabTipo === tab.value ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="rounded border px-2 py-1 text-xs" />
            <span className="text-xs text-slate-400">{t('invoicing.to', 'a')}</span>
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="rounded border px-2 py-1 text-xs" />
            <select value={filterEstado} onChange={e => setFilterEstado(e.target.value)} className="rounded border px-2 py-1 text-xs">
              <option value="">{t('invoicing.all_statuses', 'Todos los estados')}</option>
              <option value="pendiente">{t('invoicing.pending', 'Pendiente')}</option>
              <option value="pagada">{t('invoicing.paid', 'Pagada')}</option>
              <option value="vencida">{t('invoicing.overdue', 'Vencida')}</option>
              <option value="parcial">{t('invoicing.partial', 'Parcial')}</option>
              <option value="anulada">{t('invoicing.cancelled', 'Anulada')}</option>
            </select>
            {(dateFrom || dateTo || filterEstado) && (
              <button onClick={() => { setDateFrom(''); setDateTo(''); setFilterEstado(''); }} className="text-xs text-blue-600 hover:underline">{t('invoicing.clear_filters', 'Limpiar filtros')}</button>
            )}
            <span className="ml-auto text-xs text-slate-400">{displayedFacturas.length} {t('invoicing.invoices_count', 'facturas')}</span>
          </div>
        </div>
        {loading ? (
          <div className="p-8 text-center text-slate-500">{t('invoicing.loading', 'Cargando facturas...')}</div>
        ) : facturas.length === 0 ? (
          <div className="p-8 text-center">
            <Receipt size={48} className="mx-auto text-slate-300" />
            <p className="mt-2 text-slate-500">{t('invoicing.no_invoices', 'No hay facturas registradas')}</p>
            <p className="text-xs text-slate-400">{t('invoicing.setup_hint', 'Configura una resolución')} {taxAuth} {t('invoicing.setup_hint_2', 'y crea tu primera factura electrónica')}</p>
          </div>
        ) : (
          <div className="overflow-auto max-h-[calc(100vh-380px)]">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 bg-slate-50">{t('invoicing.number', 'No.')}</th>
                  <th className="px-6 py-3 bg-slate-50">{t('invoicing.direction', 'Dir.')}</th>
                  <th className="px-6 py-3 bg-slate-50">{t('invoicing.type', 'Tipo')}</th>
                  <th className="px-6 py-3 bg-slate-50">{t('invoicing.date', 'Fecha')}</th>
                  <th className="px-6 py-3 bg-slate-50">{t('invoicing.due_date', 'Vencimiento')}</th>
                  <th className="px-6 py-3 bg-slate-50 text-right">{t('invoicing.subtotal', 'Subtotal')}</th>
                  <th className="px-6 py-3 bg-slate-50 text-right">{taxName}</th>
                  <th className="px-6 py-3 bg-slate-50 text-right">{t('invoicing.total', 'Total')}</th>
                  <th className="px-6 py-3 bg-slate-50 text-right">{t('invoicing.balance', 'Saldo')}</th>
                  <th className="px-6 py-3 bg-slate-50">{t('invoicing.status', 'Estado')}</th>
                  <th className="px-6 py-3 bg-slate-50">{taxAuth}</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {paged.map((f) => (
                  <tr key={f.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3 font-mono text-xs font-medium">{f.consecutivo}</td>
                    <td className="px-6 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${f.tipo_documento === 'compra' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {f.tipo_documento === 'compra' ? t('invoicing.purchase', 'Compra') : t('invoicing.sale', 'Venta')}
                      </span>
                    </td>
                    <td className="px-6 py-3 capitalize">{f.tipo}</td>
                    <td className="px-6 py-3">{new Date(f.fecha).toLocaleDateString('es-CO')}</td>
                    <td className="px-6 py-3">{new Date(f.fecha_vencimiento).toLocaleDateString('es-CO')}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(Number(f.subtotal))}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(Number(f.iva))}</td>
                    <td className="px-6 py-3 text-right font-mono font-medium">{formatCOP(Number(f.total))}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(Number(f.saldo))}</td>
                    <td className="px-6 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${estadoColor[f.estado] || 'bg-slate-100'}`}>
                        {f.estado}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-1">
                        <PermisoGate permiso="facturacion:ver">
                          <button onClick={() => exportPdf(f)} className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-green-600" title="Exportar PDF">
                            <Download size={14} />
                          </button>
                        </PermisoGate>
                        {f.cufe ? (
                          <>
                            <span className="rounded bg-green-100 px-1.5 py-0.5 text-[10px] font-medium text-green-700" title={f.cufe}>{f.estado_dian || 'generado'}</span>
                            <button onClick={() => descargarXml(f.id)} className="rounded p-1 text-blue-600 hover:bg-blue-50" title="Descargar XML UBL 2.1">
                              <Download size={14} />
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => enviarDian(f.id)}
                            disabled={dianLoading === f.id}
                            className="flex items-center gap-1 rounded bg-purple-100 px-2 py-0.5 text-[10px] font-medium text-purple-700 hover:bg-purple-200 disabled:opacity-50"
                          >
                            <Send size={10} />
                            {dianLoading === f.id ? '...' : `Enviar ${taxAuth}`}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination currentPage={currentPage} totalItems={displayedFacturas.length} pageSize={PAGE_SIZE} onPageChange={setCurrentPage} />
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-lg font-semibold text-slate-900">{t('invoicing.new_sales_invoice', 'Nueva Factura de Venta')}</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="mb-3">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('invoicing.document_direction', 'Dirección del Documento')}</label>
                <div className="flex rounded-lg border border-slate-200 overflow-hidden text-sm w-fit">
                  <button type="button" onClick={() => setForm({...form, tipo_documento: 'venta', proveedor_id: ''})} className={`px-4 py-2 font-medium transition-colors ${form.tipo_documento === 'venta' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>{t('invoicing.sale_client', 'Venta (Cliente)')}</button>
                  <button type="button" onClick={() => setForm({...form, tipo_documento: 'compra', cliente_id: ''})} className={`px-4 py-2 font-medium transition-colors ${form.tipo_documento === 'compra' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>{t('invoicing.purchase_supplier', 'Compra (Proveedor)')}</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  {form.tipo_documento === 'venta' ? (
                    <>
                      <label className="mb-1 block text-xs font-medium text-slate-700">{t('invoicing.client', 'Cliente')}</label>
                      <select required value={form.cliente_id} onChange={e => setForm({...form, cliente_id: e.target.value})}
                        className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                        <option value="">{t('invoicing.select_client', 'Seleccionar cliente...')}</option>
                        {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                      </select>
                    </>
                  ) : (
                    <>
                      <label className="mb-1 block text-xs font-medium text-slate-700">{t('invoicing.supplier', 'Proveedor')}</label>
                      <select required value={form.proveedor_id} onChange={e => setForm({...form, proveedor_id: e.target.value})}
                        className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                        <option value="">{t('invoicing.select_supplier', 'Seleccionar proveedor...')}</option>
                        {proveedores.map(p => <option key={p.id} value={p.id}>{p.nombre} — {p.nit}</option>)}
                      </select>
                    </>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('invoicing.type', 'Tipo')}</label>
                  <select value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                    <option value="venta">{t('invoicing.sales_invoice', 'Factura de venta')}</option>
                    <option value="exportacion">{t('invoicing.export_invoice', 'Factura de exportación')}</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('invoicing.date', 'Fecha')}</label>
                  <input type="date" required value={form.fecha} onChange={e => setForm({...form, fecha: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('invoicing.credit_days', 'Días crédito')}</label>
                  <input type="number" min={0} value={form.dias_credito} onChange={e => setForm({...form, dias_credito: Number(e.target.value)})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Forma de pago</label>
                  <select value={form.forma_pago} onChange={e => setForm({...form, forma_pago: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                    <option value="crédito">Credito</option>
                    <option value="contado">Contado</option>
                    <option value="transferencia">Transferencia</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Moneda</label>
                  <select value={form.moneda_codigo} onChange={e => setForm({...form, moneda_codigo: e.target.value, tasa_cambio: e.target.value === currCode ? 1 : form.tasa_cambio})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                    <option value="COP">COP</option><option value="USD">USD</option><option value="EUR">EUR</option>
                    <option value="MXN">MXN</option><option value="BRL">BRL</option><option value="PEN">PEN</option>
                  </select>
                </div>
                {form.moneda_codigo !== currCode && (
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Tasa → {currCode}</label>
                    <input type="number" min={0} step={0.01} value={form.tasa_cambio} onChange={e => setForm({...form, tasa_cambio: Number(e.target.value)})}
                      className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                  </div>
                )}
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Descripcion</label>
                <textarea value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" rows={2} placeholder="Descripcion del servicio o productos..." />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Subtotal ({currCode})</label>
                <input type="number" min={0} step={1000} required value={form.subtotal || ''} onChange={e => setForm({...form, subtotal: Number(e.target.value)})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="0" />
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{taxName} %</label>
                  <input type="number" min={0} max={19} value={form.iva_pct} onChange={e => setForm({...form, iva_pct: Number(e.target.value)})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{wIncome} %</label>
                  <input type="number" min={0} step={0.5} value={form.retefuente_pct} onChange={e => setForm({...form, retefuente_pct: Number(e.target.value)})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{wVat} %</label>
                  <input type="number" min={0} value={form.reteiva_pct} onChange={e => setForm({...form, reteiva_pct: Number(e.target.value)})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{wIca || 'ReteICA'} %</label>
                  <input type="number" min={0} step={0.1} value={form.reteica_pct} onChange={e => setForm({...form, reteica_pct: Number(e.target.value)})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
              </div>
              {form.subtotal > 0 && (
                <div className="rounded-lg bg-slate-50 p-4 text-sm">
                  <div className="flex justify-between"><span>Subtotal</span><span className="font-mono">{formatCOP(form.subtotal)}</span></div>
                  <div className="flex justify-between text-slate-600"><span>{taxName} ({form.iva_pct}%)</span><span className="font-mono">+ {formatCOP(iva)}</span></div>
                  <div className="flex justify-between text-slate-500"><span>{wIncome} ({form.retefuente_pct}%)</span><span className="font-mono">- {formatCOP(retefuente)}</span></div>
                  <div className="flex justify-between text-slate-500"><span>{wVat} ({form.reteiva_pct}%)</span><span className="font-mono">- {formatCOP(reteiva)}</span></div>
                  {reteica > 0 && <div className="flex justify-between text-slate-500"><span>{wIca || 'ReteICA'} ({form.reteica_pct}%)</span><span className="font-mono">- {formatCOP(reteica)}</span></div>}
                  <div className="mt-2 flex justify-between border-t pt-2 font-bold"><span>{t('common.total', 'Total')}</span><span className="font-mono">{formatCOP(total)}</span></div>
                </div>
              )}
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
                <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                  {saving ? 'Guardando...' : 'Crear Factura'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
