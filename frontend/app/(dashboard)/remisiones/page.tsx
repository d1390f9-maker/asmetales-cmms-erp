'use client';

import { useEffect, useState, useMemo } from 'react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';

const COP = (n: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);
const fdate = (d: string | null) => d ? new Date(d).toLocaleDateString('es-CO') : '-';

interface Remision {
  id: string; consecutivo: string; fecha: string; fecha_entrega: string | null;
  cliente?: { id: string; nombre: string }; observaciones: string | null;
  guia_transporte: string | null; proveedor_transporte: string | null;
}

export default function RemisionesPage() {
  const [data, setData] = useState<Remision[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ consecutivo: '', cliente: '', guia: '', desde: '', hasta: '' });

  useEffect(() => { api.get('/remisiones').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  const filtered = useMemo(() => data.filter(r => {
    if (filters.consecutivo && !r.consecutivo.toLowerCase().includes(filters.consecutivo.toLowerCase())) return false;
    if (filters.cliente && !r.cliente?.nombre.toLowerCase().includes(filters.cliente.toLowerCase())) return false;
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
    doc.text('ASM·360° Suite  |  Asmetales Ingeniería S.A.S.', m, 23);
    doc.setFontSize(14); doc.setFont('helvetica', 'bold');
    doc.text(rem.consecutivo, pw - m, 15, { align: 'right' });
    let y = 40; doc.setTextColor(0, 0, 0);
    autoTable(doc, {
      startY: y, margin: { left: m, right: m },
      body: [
        ['Consecutivo', rem.consecutivo], ['Cliente', rem.cliente?.nombre || '-'],
        ['Fecha', fdate(rem.fecha)], ['Fecha Entrega', fdate(rem.fecha_entrega)],
        ['Guía Transporte', rem.guia_transporte || '-'], ['Proveedor Transporte', rem.proveedor_transporte || '-'],
        ['Observaciones', rem.observaciones || '-'],
      ],
      theme: 'plain', styles: { fontSize: 9, cellPadding: 2 },
      columnStyles: { 0: { fontStyle: 'bold', cellWidth: 45, textColor: [100, 116, 139] }, 1: { textColor: [15, 23, 42] } },
    });
    doc.setFontSize(7); doc.setTextColor(148, 163, 184);
    doc.text(`Generado por ASM·360° Suite  |  ${new Date().toLocaleDateString('es-CO')}`, m, doc.internal.pageSize.getHeight() - 10);
    doc.save(`REM_${rem.consecutivo}.pdf`);
  };

  return (
    <div>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Remisiones</h1>
        <div className="flex gap-2">
          <button onClick={() => setShowFilters(!showFilters)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">
            {showFilters ? 'Ocultar filtros' : 'Filtros'}
          </button>
          <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700">{filtered.length} remisiones</span>
        </div>
      </div>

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
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3">Fecha Entrega</th>
              <th className="px-4 py-3">Guía Transporte</th>
              <th className="px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">Cargando...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">Sin remisiones</td></tr>
            ) : filtered.map(r => (
              <tr key={r.id} className="hover:bg-slate-50">
                <td className="px-4 py-2 font-medium text-blue-700">{r.consecutivo}</td>
                <td className="px-4 py-2">{r.cliente?.nombre || '-'}</td>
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
