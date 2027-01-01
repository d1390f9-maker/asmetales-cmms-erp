'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { FileText, Plus, X, Eye, Send, Pencil, Trash2, Search, ChevronDown, Package, Download, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

interface Cotizacion {
  id: string;
  consecutivo: string;
  cliente_id: string;
  proveedor_id?: string;
  tipo_documento: string;
  cliente?: { id: string; nombre: string; nit: string };
  proveedor?: { id: string; nombre: string; nit: string };
  fecha: string;
  vigencia: string;
  estado: string;
  subtotal: number;
  iva: number;
  total: number;
  condiciones: string | null;
  observaciones: string | null;
  vendedor: string | null;
}

interface Proveedor { id: string; nombre: string; nit: string }

interface DetalleLine {
  id?: string;
  descripcion: string;
  cantidad: number;
  precio_unitario: number;
  iva_pct: number;
  producto_id?: string;
}

interface Cliente { id: string; nombre: string; nit: string }
interface Producto { id: string; nombre: string; precio_venta: number }

const estadoColor: Record<string, string> = {
  borrador: 'bg-slate-100 text-slate-700',
  enviada: 'bg-blue-100 text-blue-700',
  en_revision: 'bg-yellow-100 text-yellow-700',
  aprobada: 'bg-green-100 text-green-700',
  rechazada: 'bg-red-100 text-red-700',
  cancelada: 'bg-red-100 text-red-700',
  vencida: 'bg-orange-100 text-orange-700',
};


export default function CotizacionesPage() {
  const { fmt: formatCOP } = useCurrency();
  const [cotizaciones, setCotizaciones] = useState<Cotizacion[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [tabTipo, setTabTipo] = useState<string>('');
  const [showModal, setShowModal] = useState(false);
  const [showDetalle, setShowDetalle] = useState<string | null>(null);
  const [detalleLineas, setDetalleLineas] = useState<DetalleLine[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const { t } = useTranslation();
  const [form, setForm] = useState({
    cliente_id: '', proveedor_id: '', tipo_documento: 'venta', fecha: '', vigencia: '', condiciones: '', observaciones: '', vendedor: '',
  });
  const [lineas, setLineas] = useState<DetalleLine[]>([
    { descripcion: '', cantidad: 1, precio_unitario: 0, iva_pct: 19 },
  ]);

  const load = useCallback(async () => {
    try {
      const params = tabTipo ? `?tipo_documento=${tabTipo}` : '';
      const [cRes, clRes, provRes, pRes] = await Promise.all([
        api.get(`/cotizaciones${params}`),
        api.get('/clientes'),
        api.get('/proveedores').catch(() => ({ data: [] })),
        api.get('/productos').catch(() => ({ data: [] })),
      ]);
      setCotizaciones(cRes.data);
      setClientes(clRes.data);
      setProveedores(provRes.data);
      setProductos(pRes.data);
    } catch { /* ignore */ }
    setLoading(false);
  }, [tabTipo]);

  useEffect(() => { setLoading(true); load(); }, [load]);

  const today = () => new Date().toISOString().slice(0, 10);
  const addDays = (d: string, n: number) => {
    const dt = new Date(d); dt.setDate(dt.getDate() + n);
    return dt.toISOString().slice(0, 10);
  };

  const openCreate = () => {
    const f = today();
    setForm({ cliente_id: '', proveedor_id: '', tipo_documento: 'venta', fecha: f, vigencia: addDays(f, 30), condiciones: 'Precios en COP, incluyen IVA. Vigencia 30 días calendario.', observaciones: '', vendedor: '' });
    setLineas([{ descripcion: '', cantidad: 1, precio_unitario: 0, iva_pct: 19 }]);
    setError('');
    setShowModal(true);
  };

  const addLinea = () => setLineas([...lineas, { descripcion: '', cantidad: 1, precio_unitario: 0, iva_pct: 19 }]);
  const removeLinea = (i: number) => setLineas(lineas.filter((_, idx) => idx !== i));
  const updateLinea = (i: number, field: keyof DetalleLine, value: any) => {
    const next = [...lineas];
    (next[i] as any)[field] = value;
    setLineas(next);
  };

  const selectProducto = (i: number, prodId: string) => {
    const p = productos.find(x => x.id === prodId);
    if (p) {
      const next = [...lineas];
      next[i] = { ...next[i], producto_id: p.id, descripcion: p.nombre, precio_unitario: Number(p.precio_venta) };
      setLineas(next);
    }
  };

  const subtotalLineas = lineas.reduce((s, l) => s + l.cantidad * l.precio_unitario, 0);
  const ivaLineas = lineas.reduce((s, l) => s + l.cantidad * l.precio_unitario * (l.iva_pct / 100), 0);
  const totalLineas = subtotalLineas + ivaLineas;

  const handleSubmit = async () => {
    const hasContraparte = form.tipo_documento === 'compra' ? !!form.proveedor_id : !!form.cliente_id;
    if (!hasContraparte || lineas.every(l => !l.descripcion)) return;
    setSaving(true); setError('');
    try {
      const payload: any = {
        ...form,
        detalle: lineas.filter(l => l.descripcion).map(l => ({
          descripcion: l.descripcion,
          cantidad: l.cantidad,
          precio_unitario: l.precio_unitario,
          iva_pct: l.iva_pct,
          producto_id: l.producto_id || undefined,
        })),
      };
      if (form.tipo_documento === 'compra') { payload.cliente_id = undefined; }
      else { payload.proveedor_id = undefined; }
      await api.post('/cotizaciones', payload);
      setShowModal(false);
      await load();
    } catch (err: any) { setError(err?.response?.data?.message || 'Error al crear'); }
    setSaving(false);
  };

  const cambiarEstado = async (id: string, estado: string) => {
    try {
      await api.put(`/cotizaciones/${id}`, { estado });
      await load();
    } catch (err: any) { alert(err?.response?.data?.message || 'Error'); }
  };

  const verDetalle = async (id: string) => {
    try {
      const res = await api.get(`/cotizaciones/${id}/detalle`);
      setDetalleLineas(res.data);
      setShowDetalle(id);
    } catch { /* ignore */ }
  };

  const filtered = cotizaciones.filter(c => {
    const q = search.toLowerCase();
    return !q || c.consecutivo?.toLowerCase().includes(q) ||
      c.cliente?.nombre?.toLowerCase().includes(q) ||
      c.proveedor?.nombre?.toLowerCase().includes(q) ||
      c.vendedor?.toLowerCase().includes(q);
  });

  const totalCotizado = cotizaciones.reduce((s, c) => s + Number(c.total), 0);
  const aprobadas = cotizaciones.filter(c => c.estado === 'aprobada');
  const totalAprobado = aprobadas.reduce((s, c) => s + Number(c.total), 0);

  const exportPdf = async (c: Cotizacion) => {
    let det: DetalleLine[] = [];
    try { const r = await api.get(`/cotizaciones/${c.id}/detalle`); det = r.data; } catch {}
    const { default: jsPDF } = await import('jspdf');
    const { default: autoTable } = await import('jspdf-autotable');
    const doc = new jsPDF('p', 'mm', 'letter');
    const pw = doc.internal.pageSize.getWidth(); const m = 15;
    doc.setFillColor(15, 23, 42); doc.rect(0, 0, pw, 32, 'F');
    doc.setTextColor(255); doc.setFontSize(18); doc.setFont('helvetica', 'bold');
    doc.text('COTIZACIÓN', m, 15);
    doc.setFontSize(11); doc.setFont('helvetica', 'normal');
    doc.text('Apeiron Suite', m, 23);
    doc.setFontSize(14); doc.setFont('helvetica', 'bold');
    doc.text(c.consecutivo, pw - m, 15, { align: 'right' });
    doc.setFontSize(9); doc.setFont('helvetica', 'normal');
    doc.text(`Estado: ${c.estado.toUpperCase()}`, pw - m, 23, { align: 'right' });
    let y = 40; doc.setTextColor(0);
    autoTable(doc, { startY: y, margin: { left: m, right: m },
      body: [['Consecutivo', c.consecutivo], ['Tipo', c.tipo_documento === 'compra' ? 'Compra (Proveedor)' : 'Venta (Cliente)'], [c.tipo_documento === 'compra' ? 'Proveedor' : 'Cliente', c.tipo_documento === 'compra' ? c.proveedor?.nombre || '-' : c.cliente?.nombre || '-'],
        ['Fecha', new Date(c.fecha).toLocaleDateString('es-CO')], ['Vigencia', c.vigencia ? new Date(c.vigencia).toLocaleDateString('es-CO') : '-'],
        ['Vendedor', c.vendedor || '-'], ['Subtotal', formatCOP(Number(c.subtotal))], ['IVA', formatCOP(Number(c.iva))], ['Total', formatCOP(Number(c.total))],
        ['Condiciones', c.condiciones || '-'], ['Observaciones', c.observaciones || '-']],
      theme: 'plain', styles: { fontSize: 9, cellPadding: 2 },
      columnStyles: { 0: { fontStyle: 'bold', cellWidth: 42, textColor: [100, 116, 139] }, 1: { textColor: [15, 23, 42] } },
    });
    y = (doc as any).lastAutoTable.finalY + 8;
    if (det.length) {
      autoTable(doc, { startY: y, margin: { left: m, right: m },
        head: [['#', 'Descripción', 'Cant.', 'P. Unit.', 'IVA %', 'Subtotal']],
        body: det.map((d, i) => [(i+1).toString(), d.descripcion, Number(d.cantidad).toString(), formatCOP(Number(d.precio_unitario)), `${d.iva_pct}%`, formatCOP(Number(d.cantidad)*Number(d.precio_unitario))]),
        theme: 'striped', styles: { fontSize: 8, cellPadding: 2 },
        headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255] },
        columnStyles: { 0: { cellWidth: 10, halign: 'center' as const }, 4: { halign: 'center' as const }, 5: { halign: 'right' as const } },
      });
    }
    doc.setFontSize(7); doc.setTextColor(148, 163, 184);
    doc.text(`Generado por Apeiron Suite  |  ${new Date().toLocaleDateString('es-CO')}`, m, doc.internal.pageSize.getHeight() - 10);
    doc.save(`COT_${c.consecutivo}.pdf`);
  };

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Cotizaciones</h1>
          <p className="text-sm text-slate-500">Gestión de propuestas comerciales y cotizaciones</p>
        </div>
        <div className="flex items-center gap-2">
          {cotizaciones.length > 0 && (
            <button onClick={() => {
              const header = 'Consecutivo,Tipo,Cliente/Proveedor,Fecha,Vigencia,Subtotal,IVA,Total,Estado,Vendedor\n';
              const rows = cotizaciones.map(c => `"${c.consecutivo}","${c.tipo_documento}","${c.cliente?.nombre || c.proveedor?.nombre || ''}","${new Date(c.fecha).toLocaleDateString('es-CO')}","${new Date(c.vigencia).toLocaleDateString('es-CO')}",${Number(c.subtotal)},${Number(c.iva)},${Number(c.total)},"${c.estado}","${c.vendedor || ''}"`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `cotizaciones-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2.5 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          <PermisoGate permiso="cotizaciones:crear">
            <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors">
              <Plus size={16} /> Nueva Cotización
            </button>
          </PermisoGate>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: 'Total Cotizaciones', value: cotizaciones.length.toString(), color: 'text-blue-600' },
          { label: 'Valor Cotizado', value: formatCOP(totalCotizado), color: 'text-slate-700' },
          { label: 'Aprobadas', value: aprobadas.length.toString(), color: 'text-green-600' },
          { label: 'Valor Aprobado', value: formatCOP(totalAprobado), color: 'text-green-600' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {cotizaciones.length > 0 && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {(() => {
            const statusData = Object.entries(cotizaciones.reduce((acc, c) => { acc[c.estado] = (acc[c.estado] || 0) + 1; return acc; }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
            const COLORS: Record<string, string> = { borrador: '#94a3b8', enviada: '#3b82f6', en_revision: '#f59e0b', aprobada: '#10b981', rechazada: '#ef4444', cancelada: '#dc2626', vencida: '#f97316' };
            return (
              <div className="rounded-xl border bg-white p-4 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-slate-700">Estado de Cotizaciones</h3>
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
            <h3 className="mb-2 text-sm font-semibold text-slate-700">Tasa de Conversión</h3>
            <div className="flex h-[140px] items-center justify-center">
              <div className="text-center">
                <p className="text-4xl font-bold text-green-600">{cotizaciones.length > 0 ? ((aprobadas.length / cotizaciones.length) * 100).toFixed(0) : 0}%</p>
                <p className="text-xs text-slate-500 mt-1">{aprobadas.length} aprobadas de {cotizaciones.length} total</p>
                <p className="text-xs text-slate-400 mt-0.5">Valor aprobado: {formatCOP(totalAprobado)}</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-2 text-sm font-semibold text-slate-700">Top Clientes por Valor</h3>
            <div className="max-h-[160px] space-y-1.5 overflow-y-auto">
              {(() => {
                const byClient = cotizaciones.filter(c => c.cliente).reduce((acc, c) => {
                  const name = c.cliente!.nombre;
                  if (!acc[name]) acc[name] = { total: 0, count: 0 };
                  acc[name].total += Number(c.total);
                  acc[name].count++;
                  return acc;
                }, {} as Record<string, { total: number; count: number }>);
                return Object.entries(byClient).sort(([, a], [, b]) => b.total - a.total).slice(0, 6).map(([name, d]) => (
                  <div key={name} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                    <span className="truncate pr-2 font-medium">{name} <span className="text-slate-400">({d.count})</span></span>
                    <span className="whitespace-nowrap font-mono text-slate-600">{formatCOP(d.total)}</span>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      )}

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4">
          <div className="flex items-center gap-3">
            <h2 className="font-semibold text-slate-900">Listado de Cotizaciones</h2>
            <div className="flex rounded-lg border border-slate-200 overflow-hidden text-xs">
              {[{ label: 'Todos', value: '' }, { label: 'Clientes', value: 'venta' }, { label: 'Proveedores', value: 'compra' }].map(t => (
                <button key={t.value} onClick={() => setTabTipo(t.value)} className={`px-3 py-1.5 font-medium transition-colors ${tabTipo === t.value ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..." className="rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 w-64" />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-8 text-center">
            <FileText size={48} className="mx-auto text-slate-300" />
            <p className="mt-2 text-slate-500">No hay cotizaciones</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">No.</th>
                  <th className="px-6 py-3">{t('common.type', 'Tipo')}</th>
                  <th className="px-6 py-3">Cliente / Proveedor</th>
                  <th className="px-6 py-3">{t('common.date', 'Fecha')}</th>
                  <th className="px-6 py-3">Vigencia</th>
                  <th className="px-6 py-3 text-right">Subtotal</th>
                  <th className="px-6 py-3 text-right">IVA</th>
                  <th className="px-6 py-3 text-right">{t('common.total', 'Total')}</th>
                  <th className="px-6 py-3">{t('common.status', 'Estado')}</th>
                  <th className="px-6 py-3">Vendedor</th>
                  <th className="px-6 py-3">{t('common.actions', 'Acciones')}</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3 font-mono text-xs font-medium">{c.consecutivo}</td>
                    <td className="px-6 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${c.tipo_documento === 'compra' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {c.tipo_documento === 'compra' ? 'Compra' : 'Venta'}
                      </span>
                    </td>
                    <td className="px-6 py-3">{c.tipo_documento === 'compra' ? c.proveedor?.nombre || '-' : c.cliente?.nombre || '-'}</td>
                    <td className="px-6 py-3">{new Date(c.fecha).toLocaleDateString('es-CO')}</td>
                    <td className="px-6 py-3">{c.vigencia ? new Date(c.vigencia).toLocaleDateString('es-CO') : '-'}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(Number(c.subtotal))}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(Number(c.iva))}</td>
                    <td className="px-6 py-3 text-right font-mono font-medium">{formatCOP(Number(c.total))}</td>
                    <td className="px-6 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${estadoColor[c.estado] || 'bg-slate-100'}`}>{c.estado}</span>
                    </td>
                    <td className="px-6 py-3 text-xs text-slate-500">{c.vendedor || '-'}</td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => verDetalle(c.id)} className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-blue-600" title="Ver detalle">
                          <Eye size={14} />
                        </button>
                        <PermisoGate permiso="cotizaciones:ver">
                          <button onClick={() => exportPdf(c)} className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-green-600" title="Exportar PDF">
                            <Download size={14} />
                          </button>
                        </PermisoGate>
                        <PermisoGate permiso="cotizaciones:editar">
                          {c.estado === 'borrador' && (
                            <button onClick={() => cambiarEstado(c.id, 'enviada')} className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-blue-600" title="Enviar">
                              <Send size={14} />
                            </button>
                          )}
                          {c.estado === 'enviada' && (
                            <>
                              <button onClick={() => cambiarEstado(c.id, 'aprobada')} className="rounded px-1.5 py-0.5 text-[10px] font-medium text-green-700 bg-green-50 hover:bg-green-100">Aprobar</button>
                              <button onClick={() => cambiarEstado(c.id, 'rechazada')} className="rounded px-1.5 py-0.5 text-[10px] font-medium text-red-700 bg-red-50 hover:bg-red-100">Rechazar</button>
                            </>
                          )}
                          {(c.estado === 'aprobada' || c.estado === 'borrador') && (
                            <button onClick={async () => {
                              if (!confirm(`¿Generar factura desde ${c.consecutivo}?`)) return;
                              try {
                                const res = await api.post(`/cotizaciones/${c.id}/convertir-factura`);
                                alert(`Factura ${res.data.consecutivo} creada por ${formatCOP(res.data.total)}`);
                                load();
                              } catch (err: any) { alert(err?.response?.data?.message || 'Error al facturar'); }
                            }} className="rounded px-1.5 py-0.5 text-[10px] font-medium text-blue-700 bg-blue-50 hover:bg-blue-100" title="Generar factura">Facturar</button>
                          )}
                          {['aprobada', 'borrador'].includes(c.estado) && (
                            <button onClick={async () => {
                              if (!confirm(`¿Generar Orden de Servicio desde ${c.consecutivo}?`)) return;
                              try {
                                const res = await api.post(`/cotizaciones/${c.id}/generar-os`);
                                alert(`OS ${res.data.consecutivo} creada`);
                                load();
                              } catch (err: any) { alert(err?.response?.data?.message || 'Error al generar OS'); }
                            }} className="rounded px-1.5 py-0.5 text-[10px] font-medium text-green-700 bg-green-50 hover:bg-green-100" title="Generar OS">→ OS</button>
                          )}
                        </PermisoGate>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal crear cotización */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="w-full max-w-4xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">Nueva Cotización</h2>
              <button onClick={() => setShowModal(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X size={20} /></button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto p-6">
              {error && <p className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600">{error}</p>}

              <div className="mb-5">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Tipo de Documento</label>
                <div className="flex rounded-lg border border-slate-200 overflow-hidden text-sm w-fit">
                  <button type="button" onClick={() => setForm({...form, tipo_documento: 'venta', proveedor_id: ''})} className={`px-4 py-2 font-medium transition-colors ${form.tipo_documento === 'venta' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>Venta (Cliente)</button>
                  <button type="button" onClick={() => setForm({...form, tipo_documento: 'compra', cliente_id: ''})} className={`px-4 py-2 font-medium transition-colors ${form.tipo_documento === 'compra' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>Compra (Proveedor)</button>
                </div>
              </div>
              <div className="mb-5 grid grid-cols-2 gap-4">
                <div>
                  {form.tipo_documento === 'venta' ? (
                    <>
                      <label className="mb-1.5 block text-xs font-medium text-slate-700">Cliente *</label>
                      <select value={form.cliente_id} onChange={e => setForm({...form, cliente_id: e.target.value})}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                        <option value="">Seleccionar...</option>
                        {clientes.map(cl => <option key={cl.id} value={cl.id}>{cl.nombre} — {cl.nit}</option>)}
                      </select>
                    </>
                  ) : (
                    <>
                      <label className="mb-1.5 block text-xs font-medium text-slate-700">Proveedor *</label>
                      <select value={form.proveedor_id} onChange={e => setForm({...form, proveedor_id: e.target.value})}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                        <option value="">Seleccionar...</option>
                        {proveedores.map(p => <option key={p.id} value={p.id}>{p.nombre} — {p.nit}</option>)}
                      </select>
                    </>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Vendedor</label>
                  <input value={form.vendedor} onChange={e => setForm({...form, vendedor: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" placeholder="Nombre del vendedor" />
                </div>
              </div>
              <div className="mb-5 grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.date', 'Fecha')}</label>
                  <input type="date" value={form.fecha} onChange={e => setForm({...form, fecha: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Vigencia</label>
                  <input type="date" value={form.vigencia} onChange={e => setForm({...form, vigencia: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">Ítems de la Cotización</label>
                  <button type="button" onClick={addLinea} className="flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <Plus size={12} /> Agregar ítem
                  </button>
                </div>
                <div className="rounded-lg border border-slate-200 overflow-hidden">
                  <table className="w-full text-xs">
                    <thead className="bg-slate-50 text-[10px] uppercase text-slate-500">
                      <tr>
                        <th className="px-3 py-2 text-left w-16">Producto</th>
                        <th className="px-3 py-2 text-left">{t('common.description', 'Descripción')}</th>
                        <th className="px-3 py-2 text-center w-20">Cant.</th>
                        <th className="px-3 py-2 text-right w-28">Precio Unit.</th>
                        <th className="px-3 py-2 text-center w-16">IVA %</th>
                        <th className="px-3 py-2 text-right w-28">Subtotal</th>
                        <th className="px-3 py-2 w-10"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {lineas.map((l, i) => (
                        <tr key={i}>
                          <td className="px-2 py-1.5">
                            {productos.length > 0 ? (
                              <select onChange={e => selectProducto(i, e.target.value)}
                                className="w-full rounded border px-1 py-1 text-xs outline-none">
                                <option value="">--</option>
                                {productos.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                              </select>
                            ) : <span className="text-slate-400">-</span>}
                          </td>
                          <td className="px-2 py-1.5">
                            <input value={l.descripcion} onChange={e => updateLinea(i, 'descripcion', e.target.value)}
                              className="w-full rounded border px-2 py-1 text-xs outline-none focus:border-blue-400" placeholder="Descripción del ítem" />
                          </td>
                          <td className="px-2 py-1.5">
                            <input type="number" min={1} value={l.cantidad} onChange={e => updateLinea(i, 'cantidad', Number(e.target.value))}
                              className="w-full rounded border px-2 py-1 text-xs text-center outline-none focus:border-blue-400" />
                          </td>
                          <td className="px-2 py-1.5">
                            <input type="number" min={0} value={l.precio_unitario || ''} onChange={e => updateLinea(i, 'precio_unitario', Number(e.target.value))}
                              className="w-full rounded border px-2 py-1 text-xs text-right outline-none focus:border-blue-400" placeholder="0" />
                          </td>
                          <td className="px-2 py-1.5">
                            <input type="number" min={0} max={19} value={l.iva_pct} onChange={e => updateLinea(i, 'iva_pct', Number(e.target.value))}
                              className="w-full rounded border px-2 py-1 text-xs text-center outline-none focus:border-blue-400" />
                          </td>
                          <td className="px-2 py-1.5 text-right font-mono">{formatCOP(l.cantidad * l.precio_unitario)}</td>
                          <td className="px-2 py-1.5">
                            {lineas.length > 1 && (
                              <button onClick={() => removeLinea(i)} className="rounded p-0.5 text-slate-400 hover:text-red-500"><Trash2 size={12} /></button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-3 flex justify-end">
                  <div className="w-64 rounded-lg bg-slate-50 p-3 text-sm">
                    <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span className="font-mono">{formatCOP(subtotalLineas)}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">IVA</span><span className="font-mono">+ {formatCOP(ivaLineas)}</span></div>
                    <div className="mt-1 flex justify-between border-t pt-1 font-bold"><span>{t('common.total', 'Total')}</span><span className="font-mono">{formatCOP(totalLineas)}</span></div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Condiciones comerciales</label>
                <textarea value={form.condiciones} onChange={e => setForm({...form, condiciones: e.target.value})} rows={2}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.notes', 'Observaciones')}</label>
                <textarea value={form.observaciones} onChange={e => setForm({...form, observaciones: e.target.value})} rows={2}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
              </div>
            </div>
            <div className="flex justify-end gap-3 border-t px-6 py-4">
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
              <button onClick={handleSubmit} disabled={saving || (form.tipo_documento === 'compra' ? !form.proveedor_id : !form.cliente_id)}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors">
                {saving ? 'Guardando...' : 'Crear Cotización'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal detalle */}
      {showDetalle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-2xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">Detalle de Cotización</h2>
              <button onClick={() => setShowDetalle(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X size={20} /></button>
            </div>
            <div className="p-6">
              {detalleLineas.length === 0 ? (
                <p className="text-center text-sm text-slate-500">No hay líneas de detalle</p>
              ) : (
                <table className="w-full text-sm min-w-[640px]">
                  <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-2 text-left">{t('common.description', 'Descripción')}</th>
                      <th className="px-4 py-2 text-center">Cant.</th>
                      <th className="px-4 py-2 text-right">Precio Unit.</th>
                      <th className="px-4 py-2 text-center">IVA %</th>
                      <th className="px-4 py-2 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {detalleLineas.map((l, i) => (
                      <tr key={i}>
                        <td className="px-4 py-2">{l.descripcion}</td>
                        <td className="px-4 py-2 text-center">{l.cantidad}</td>
                        <td className="px-4 py-2 text-right font-mono">{formatCOP(Number(l.precio_unitario))}</td>
                        <td className="px-4 py-2 text-center">{l.iva_pct}%</td>
                        <td className="px-4 py-2 text-right font-mono font-medium">{formatCOP(Number(l.cantidad) * Number(l.precio_unitario))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div className="flex justify-end border-t px-6 py-4">
              <button onClick={() => setShowDetalle(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">{t('common.close', 'Cerrar')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
