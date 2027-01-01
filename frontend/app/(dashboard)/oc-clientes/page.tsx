'use client';

import { useEffect, useState, useMemo } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

const fdate = (d: string | null) => d ? new Date(d).toLocaleDateString('es-CO') : '-';

interface OcCliente {
  id: string; consecutivo: string; fecha: string; fecha_asignacion: string | null;
  cliente?: { id: string; nombre: string }; moneda: string; trm: number | null;
  cotizacion_ref: string | null; subtotal: number; iva: number; total: number;
  estado: string; observaciones: string | null;
}

interface DetalleOC { id: string; descripcion: string; cantidad: number; precio_unitario: number; subtotal: number; moneda: string; tipo_orden: string | null }

const estadoColor: Record<string, string> = {
  recibida: 'bg-blue-100 text-blue-700', en_proceso: 'bg-amber-100 text-amber-700',
  completada: 'bg-green-100 text-green-700', cancelada: 'bg-red-100 text-red-700',
};

export default function OcClientesPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<OcCliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ consecutivo: '', cliente: '', estado: 'todos', desde: '', hasta: '' });
  const [selOc, setSelOc] = useState<OcCliente | null>(null);
  const [detalle, setDetalle] = useState<DetalleOC[]>([]);

  const { t } = useTranslation();
  useEffect(() => { api.get('/oc-clientes').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  const filtered = useMemo(() => data.filter(o => {
    if (filters.consecutivo && !o.consecutivo.toLowerCase().includes(filters.consecutivo.toLowerCase())) return false;
    if (filters.cliente && !o.cliente?.nombre.toLowerCase().includes(filters.cliente.toLowerCase())) return false;
    if (filters.estado !== 'todos' && o.estado !== filters.estado) return false;
    if (filters.desde && o.fecha < filters.desde) return false;
    if (filters.hasta && o.fecha > filters.hasta) return false;
    return true;
  }), [data, filters]);

  const openDetail = async (oc: OcCliente) => {
    setSelOc(oc);
    try { const r = await api.get(`/oc-clientes/${oc.id}/detalle`); setDetalle(r.data); } catch { setDetalle([]); }
  };

  const exportPdf = async (oc: OcCliente) => {
    const { default: jsPDF } = await import('jspdf');
    const { default: autoTable } = await import('jspdf-autotable');
    const doc = new jsPDF('p', 'mm', 'letter');
    const pw = doc.internal.pageSize.getWidth(); const m = 15;
    doc.setFillColor(15, 23, 42); doc.rect(0, 0, pw, 32, 'F');
    doc.setTextColor(255, 255, 255); doc.setFontSize(18); doc.setFont('helvetica', 'bold');
    doc.text('ORDEN DE COMPRA — CLIENTE', m, 15);
    doc.setFontSize(11); doc.setFont('helvetica', 'normal');
    doc.text('Apeiron Suite', m, 23);
    doc.setFontSize(14); doc.setFont('helvetica', 'bold');
    doc.text(oc.consecutivo, pw - m, 15, { align: 'right' });
    doc.setFontSize(9); doc.setFont('helvetica', 'normal');
    doc.text(`Estado: ${oc.estado.toUpperCase()}`, pw - m, 23, { align: 'right' });
    let y = 40; doc.setTextColor(0, 0, 0);
    autoTable(doc, {
      startY: y, margin: { left: m, right: m },
      body: [
        ['Consecutivo', oc.consecutivo], ['Cliente', oc.cliente?.nombre || '-'],
        [t('common.date', 'Fecha'), fdate(oc.fecha)], ['Moneda', oc.moneda],
        ['Subtotal', COP(Number(oc.subtotal))], ['IVA', COP(Number(oc.iva))], [t('common.total', 'Total'), COP(Number(oc.total))],
        ['Ref. Cotización', oc.cotizacion_ref || '-'], [t('common.notes', 'Observaciones'), oc.observaciones || '-'],
      ],
      theme: 'plain', styles: { fontSize: 9, cellPadding: 2 },
      columnStyles: { 0: { fontStyle: 'bold', cellWidth: 42, textColor: [100, 116, 139] }, 1: { textColor: [15, 23, 42] } },
    });
    y = (doc as any).lastAutoTable.finalY + 8;
    if (detalle.length) {
      autoTable(doc, {
        startY: y, margin: { left: m, right: m },
        head: [['#', t('common.description', 'Descripción'), 'Cant.', 'P. Unitario', 'Subtotal']],
        body: detalle.map((d, i) => [(i + 1).toString(), d.descripcion, Number(d.cantidad).toString(), COP(Number(d.precio_unitario)), COP(Number(d.subtotal))]),
        theme: 'striped', styles: { fontSize: 8, cellPadding: 2 },
        headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255] },
        columnStyles: { 0: { cellWidth: 10, halign: 'center' as const }, 3: { halign: 'right' as const }, 4: { halign: 'right' as const } },
      });
    }
    doc.setFontSize(7); doc.setTextColor(148, 163, 184);
    doc.text(`Generado por Apeiron Suite  |  ${new Date().toLocaleDateString('es-CO')}`, m, doc.internal.pageSize.getHeight() - 10);
    doc.save(`OC_${oc.consecutivo}.pdf`);
  };

  return (
    <div>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">OC Clientes</h1>
        <div className="flex gap-2">
          <button onClick={() => setShowFilters(!showFilters)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">
            {showFilters ? 'Ocultar filtros' : 'Filtros'}
          </button>
          <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700">{filtered.length} órdenes</span>
        </div>
      </div>

      {data.length > 0 && (
        <div className="mb-4 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Total Órdenes</p>
            <p className="text-2xl font-bold text-blue-600">{data.length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Valor Total</p>
            <p className="text-lg font-bold text-slate-900">{COP(data.reduce((s, o) => s + Number(o.total), 0))}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Completadas</p>
            <p className="text-2xl font-bold text-green-600">{data.filter(o => o.estado === 'completada').length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">En Proceso</p>
            <p className="text-2xl font-bold text-amber-600">{data.filter(o => o.estado === 'en_proceso').length}</p>
          </div>
        </div>
      )}

      {showFilters && (
        <div className="mb-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          <input placeholder="Consecutivo" value={filters.consecutivo} onChange={e => setFilters({ ...filters, consecutivo: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
          <input placeholder="Cliente" value={filters.cliente} onChange={e => setFilters({ ...filters, cliente: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
          <select value={filters.estado} onChange={e => setFilters({ ...filters, estado: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm">
            <option value="todos">Todos los estados</option>
            <option value="recibida">Recibida</option><option value="en_proceso">En proceso</option>
            <option value="completada">{t('common.completed_f', t('common.completed_f', 'Completada'))}</option><option value="cancelada">{t('common.cancelled_f', t('common.cancelled_f', 'Cancelada'))}</option>
          </select>
          <input type="date" value={filters.desde} onChange={e => setFilters({ ...filters, desde: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
          <input type="date" value={filters.hasta} onChange={e => setFilters({ ...filters, hasta: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-[900px] w-full text-sm">
          <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
            <tr className="text-left text-slate-500 text-xs uppercase">
              <th className="px-4 py-3">Consecutivo</th><th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">{t('common.date', 'Fecha')}</th><th className="px-4 py-3">Moneda</th>
              <th className="px-4 py-3 text-right">{t('common.total', 'Total')}</th><th className="px-4 py-3">{t('common.status', t('common.status', 'Estado'))}</th>
              <th className="px-4 py-3">{t('common.actions', t('common.actions', 'Acciones'))}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">{t('common.loading', 'Cargando...')}</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">Sin órdenes de compra</td></tr>
            ) : filtered.map(o => (
              <tr key={o.id} className="hover:bg-slate-50">
                <td className="px-4 py-2 font-medium text-blue-700">{o.consecutivo}</td>
                <td className="px-4 py-2">{o.cliente?.nombre || '-'}</td>
                <td className="px-4 py-2">{fdate(o.fecha)}</td>
                <td className="px-4 py-2">{o.moneda}</td>
                <td className="px-4 py-2 text-right font-medium">{COP(Number(o.total))}</td>
                <td className="px-4 py-2"><span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${estadoColor[o.estado] || 'bg-slate-100 text-slate-700'}`}>{o.estado}</span></td>
                <td className="px-4 py-2 flex gap-1">
                  <button onClick={() => openDetail(o)} className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700 hover:bg-slate-200">{t('common.detail', t('common.detail', 'Detalle'))}</button>
                  <PermisoGate permiso="oc-clientes:ver">
                    <button onClick={() => { openDetail(o).then(() => setTimeout(() => exportPdf(o), 300)); }} className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700 hover:bg-slate-200">PDF</button>
                  </PermisoGate>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selOc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setSelOc(null)}>
          <div className="mx-4 max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">{selOc.consecutivo} — {selOc.cliente?.nombre}</h2>
              <button onClick={() => setSelOc(null)} className="text-slate-400 hover:text-slate-600 text-xl">&times;</button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm mb-4">
              <div><span className="text-slate-500">Fecha:</span> {fdate(selOc.fecha)}</div>
              <div><span className="text-slate-500">Estado:</span> <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${estadoColor[selOc.estado] || 'bg-slate-100 text-slate-700'}`}>{selOc.estado}</span></div>
              <div><span className="text-slate-500">Moneda:</span> {selOc.moneda}</div>
              <div><span className="text-slate-500">Total:</span> {COP(Number(selOc.total))}</div>
            </div>
            {detalle.length > 0 && (
              <table className="w-full text-sm border-collapse">
                <thead><tr className="bg-slate-50 text-xs text-slate-500 uppercase"><th className="px-3 py-2 text-left">{t('common.description', 'Descripción')}</th><th className="px-3 py-2 text-right">Cant.</th><th className="px-3 py-2 text-right">P. Unit.</th><th className="px-3 py-2 text-right">Subtotal</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {detalle.map(d => (
                    <tr key={d.id}><td className="px-3 py-2">{d.descripcion}</td><td className="px-3 py-2 text-right">{Number(d.cantidad)}</td><td className="px-3 py-2 text-right">{COP(Number(d.precio_unitario))}</td><td className="px-3 py-2 text-right">{COP(Number(d.subtotal))}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
