'use client';

import { useEffect, useState, useMemo } from 'react';
import { FileDown } from 'lucide-react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

const fdate = (d: string | null) => d ? new Date(d).toLocaleDateString('es-CO') : '-';

interface Remision {
  id: string; consecutivo: string; fecha: string; fecha_entrega: string | null;
  tipo_documento: string;
  cliente?: { id: string; nombre: string }; proveedor?: { id: string; nombre: string };
  observaciones: string | null;
  guia_transporte: string | null; proveedor_transporte: string | null;
}

export default function RemisionesPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<Remision[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [tabTipo, setTabTipo] = useState<string>('');
  const [filters, setFilters] = useState({ consecutivo: '', cliente: '', guia: '', desde: '', hasta: '' });

  const { t } = useTranslation();
  useEffect(() => {
    setLoading(true);
    const params = tabTipo ? `?tipo_documento=${tabTipo}` : '';
    api.get(`/remisiones${params}`).then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [tabTipo]);

  const filtered = useMemo(() => data.filter(r => {
    if (filters.consecutivo && !r.consecutivo.toLowerCase().includes(filters.consecutivo.toLowerCase())) return false;
    const contraparte = r.tipo_documento === 'compra' ? r.proveedor?.nombre : r.cliente?.nombre;
    if (filters.cliente && !(contraparte || '').toLowerCase().includes(filters.cliente.toLowerCase())) return false;
    if (filters.guia && !(r.guia_transporte || '').toLowerCase().includes(filters.guia.toLowerCase())) return false;
    if (filters.desde && r.fecha < filters.desde) return false;
    if (filters.hasta && r.fecha > filters.hasta) return false;
    return true;
  }), [data, filters]);

  const exportPdf = async (rem: Remision) => {
    const { default: jsPDF } = await import('jspdf');
    const { default: autoTable } = await import('jspdf-autotable');
    const doc = new jsPDF('p', 'mm', 'letter');
    const pw = doc.internal.pageSize.getWidth();
    const m = 15;
    doc.setFillColor(15, 23, 42); doc.rect(0, 0, pw, 32, 'F');
    doc.setTextColor(255, 255, 255); doc.setFontSize(18); doc.setFont('helvetica', 'bold');
    doc.text('REMISIÓN', m, 15);
    doc.setFontSize(11); doc.setFont('helvetica', 'normal');
    doc.text('Apeiron Suite', m, 23);
    doc.setFontSize(14); doc.setFont('helvetica', 'bold');
    doc.text(rem.consecutivo, pw - m, 15, { align: 'right' });
    let y = 40; doc.setTextColor(0, 0, 0);
    autoTable(doc, {
      startY: y, margin: { left: m, right: m },
      body: [
        ['Consecutivo', rem.consecutivo], [t('common.type', 'Tipo'), rem.tipo_documento === 'compra' ? 'Compra (Proveedor)' : 'Venta (Cliente)'], [rem.tipo_documento === 'compra' ? 'Proveedor' : 'Cliente', rem.tipo_documento === 'compra' ? rem.proveedor?.nombre || '-' : rem.cliente?.nombre || '-'],
        [t('common.date', 'Fecha'), fdate(rem.fecha)], ['Fecha Entrega', fdate(rem.fecha_entrega)],
        ['Guía Transporte', rem.guia_transporte || '-'], ['Proveedor Transporte', rem.proveedor_transporte || '-'],
        [t('common.notes', 'Observaciones'), rem.observaciones || '-'],
      ],
      theme: 'plain', styles: { fontSize: 9, cellPadding: 2 },
      columnStyles: { 0: { fontStyle: 'bold', cellWidth: 45, textColor: [100, 116, 139] }, 1: { textColor: [15, 23, 42] } },
    });
    doc.setFontSize(7); doc.setTextColor(148, 163, 184);
    doc.text(`Generado por Apeiron Suite  |  ${new Date().toLocaleDateString('es-CO')}`, m, doc.internal.pageSize.getHeight() - 10);
    doc.save(`REM_${rem.consecutivo}.pdf`);
  };

  return (
    <div>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-3">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Remisiones</h1>
          <div className="flex rounded-lg border border-slate-200 overflow-hidden text-xs">
            {[{ label: t('common.all', 'Todos'), value: '' }, { label: 'Clientes', value: 'venta' }, { label: 'Proveedores', value: 'compra' }].map(t => (
              <button key={t.value} onClick={() => setTabTipo(t.value)} className={`px-3 py-1.5 font-medium transition-colors ${tabTipo === t.value ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowFilters(!showFilters)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">
            {showFilters ? 'Ocultar filtros' : 'Filtros'}
          </button>
          {filtered.length > 0 && (
            <button onClick={() => {
              const header = 'Consecutivo,Tipo,Fecha,Entrega,Cliente/Proveedor,Guía,Transportista\n';
              const rows = filtered.map(r => `"${r.consecutivo}","${r.tipo_documento}","${fdate(r.fecha)}","${fdate(r.fecha_entrega)}","${r.cliente?.nombre || r.proveedor?.nombre || ''}","${r.guia_transporte || ''}","${r.proveedor_transporte || ''}"`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `remisiones-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-1.5 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700">{filtered.length} remisiones</span>
        </div>
      </div>

      {data.length > 0 && (
        <div className="mb-4 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Total Remisiones</p>
            <p className="text-2xl font-bold text-blue-600">{data.length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">A Clientes</p>
            <p className="text-2xl font-bold text-green-600">{data.filter(r => r.tipo_documento === 'venta').length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">De Proveedores</p>
            <p className="text-2xl font-bold text-purple-600">{data.filter(r => r.tipo_documento === 'compra').length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Con Guía Transporte</p>
            <p className="text-2xl font-bold text-amber-600">{data.filter(r => r.guia_transporte).length}</p>
          </div>
        </div>
      )}

      {showFilters && (
        <div className="mb-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          <input placeholder="Consecutivo" value={filters.consecutivo} onChange={e => setFilters({ ...filters, consecutivo: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
          <input placeholder="Cliente" value={filters.cliente} onChange={e => setFilters({ ...filters, cliente: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
          <input placeholder="Guía transporte" value={filters.guia} onChange={e => setFilters({ ...filters, guia: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
          <input type="date" value={filters.desde} onChange={e => setFilters({ ...filters, desde: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
          <input type="date" value={filters.hasta} onChange={e => setFilters({ ...filters, hasta: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-[800px] w-full text-sm">
          <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
            <tr className="text-left text-slate-500 text-xs uppercase">
              <th className="px-4 py-3">Consecutivo</th>
              <th className="px-4 py-3">{t('common.type', 'Tipo')}</th>
              <th className="px-4 py-3">Cliente / Proveedor</th>
              <th className="px-4 py-3">{t('common.date', 'Fecha')}</th>
              <th className="px-4 py-3">Fecha Entrega</th>
              <th className="px-4 py-3">Guía Transporte</th>
              <th className="px-4 py-3">{t('common.actions', t('common.actions', 'Acciones'))}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">{t('common.loading', 'Cargando...')}</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">Sin remisiones</td></tr>
            ) : filtered.map(r => (
              <tr key={r.id} className="hover:bg-slate-50">
                <td className="px-4 py-2 font-medium text-blue-700">{r.consecutivo}</td>
                <td className="px-4 py-2">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${r.tipo_documento === 'compra' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                    {r.tipo_documento === 'compra' ? 'Compra' : 'Venta'}
                  </span>
                </td>
                <td className="px-4 py-2">{r.tipo_documento === 'compra' ? r.proveedor?.nombre || '-' : r.cliente?.nombre || '-'}</td>
                <td className="px-4 py-2">{fdate(r.fecha)}</td>
                <td className="px-4 py-2">{fdate(r.fecha_entrega)}</td>
                <td className="px-4 py-2">{r.guia_transporte || '-'}</td>
                <td className="px-4 py-2">
                  <PermisoGate permiso="remisiones:ver">
                    <button onClick={() => exportPdf(r)} className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700 hover:bg-slate-200">Exportar PDF</button>
                  </PermisoGate>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
