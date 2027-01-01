'use client';

import { useEffect, useState, useMemo } from 'react';
import { FileDown } from 'lucide-react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

interface Cliente { id: string; nombre: string }
interface Activo { id: string; codigo: string; nombre: string; horometro: number; cliente_id: string }
interface Detalle {
  id: string; categoria: string; punto_inspeccion: string; estado: string;
  observacion: string | null; foto_url: string | null; requiere_accion: boolean;
  accion_recomendada: string | null; orden: number;
}
interface Inspeccion {
  id: string; consecutivo: string; activo_id: string; fecha_inspeccion: string;
  horas_equipo: number; inspector: string; estado: string; estado_general: string | null;
  calificacion_global: number | null; observaciones_generales: string | null;
  activo?: Activo; cliente?: Cliente; detalles?: Detalle[];
}
interface Resumen { total: number; completadas: number; en_proceso: number; borradores: number }

const CATEGORIAS_INSPECCION = [
  { categoria: 'Motor', puntos: ['Nivel de aceite', 'Estado de filtros', 'Correas', 'Mangueras', 'Radiador y refrigerante', 'Sistema de escape', 'Soportes de motor'] },
  { categoria: 'Sistema Hidráulico', puntos: ['Nivel de aceite hidráulico', 'Mangueras y conexiones', 'Cilindros hidráulicos', 'Bomba hidráulica', 'Válvulas de control', 'Filtros hidráulicos'] },
  { categoria: 'Sistema Eléctrico', puntos: ['Batería', 'Alternador', 'Cableado general', 'Luces y señalización', 'Panel de instrumentos', 'Sensores'] },
  { categoria: 'Tren de Rodaje / Rodamiento', puntos: ['Cadenas/Llantas', 'Rodillos superiores e inferiores', 'Rueda guía', 'Sprocket', 'Tensión de cadenas', 'Zapatas/Neumáticos'] },
  { categoria: 'Estructura y Carrocería', puntos: ['Cabina', 'Vidrios y espejos', 'Puertas y cerraduras', 'Plataforma', 'Bastidor/Chasis', 'Protecciones y guardas'] },
  { categoria: 'Sistema de Frenos', puntos: ['Freno de servicio', 'Freno de estacionamiento', 'Nivel de líquido', 'Pastillas/Zapatas', 'Discos/Tambores'] },
  { categoria: 'Implementos / Herramientas', puntos: ['Balde/Cuchara', 'Dientes y cuchillas', 'Brazos y articulaciones', 'Pines y bujes', 'Sistema de enganche rápido'] },
  { categoria: 'Seguridad', puntos: ['Cinturón de seguridad', 'Extintor', 'Alarma de reversa', 'Señalización', 'Kit de emergencia', 'Protección ROPS/FOPS'] },
];

const ESTADOS_PUNTO = [
  { value: 'bueno', label: 'Bueno', color: 'bg-green-100 text-green-700' },
  { value: 'regular', label: 'Regular', color: 'bg-amber-100 text-amber-700' },
  { value: 'malo', label: 'Malo', color: 'bg-red-100 text-red-700' },
  { value: 'na', label: 'N/A', color: 'bg-slate-100 text-slate-500' },
];

export default function InspeccionesPage() {
  const [data, setData] = useState<Inspeccion[]>([]);
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ buscar: '', estado: '' });
  const [view, setView] = useState<'list' | 'detail' | 'create'>('list');
  const [selected, setSelected] = useState<Inspeccion | null>(null);

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [activos, setActivos] = useState<Activo[]>([]);
  const [selCliente, setSelCliente] = useState('');
  const [selActivo, setSelActivo] = useState('');
  const [horasEquipo, setHorasEquipo] = useState('');
  const [inspector, setInspector] = useState('');
  const [obsGral, setObsGral] = useState('');
  const [detalles, setDetalles] = useState<{ categoria: string; punto_inspeccion: string; estado: string; observacion: string; requiere_accion: boolean; accion_recomendada: string }[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const { t } = useTranslation();
  useEffect(() => {
    Promise.all([
      api.get('/inspecciones').then(r => setData(r.data)),
      api.get('/inspecciones/resumen').then(r => setResumen(r.data)),
    ]).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const startCreate = () => {
    setView('create'); setSelCliente(''); setSelActivo(''); setHorasEquipo(''); setInspector(''); setObsGral(''); setError('');
    const pts: typeof detalles = [];
    CATEGORIAS_INSPECCION.forEach(cat => {
      cat.puntos.forEach(p => {
        pts.push({ categoria: cat.categoria, punto_inspeccion: p, estado: 'na', observacion: '', requiere_accion: false, accion_recomendada: '' });
      });
    });
    setDetalles(pts);
    if (clientes.length === 0) api.get('/clientes').then(r => setClientes(r.data)).catch(() => {});
  };

  useEffect(() => {
    if (selCliente) {
      api.get('/activos?cliente_id=' + selCliente).then(r => setActivos(r.data)).catch(() => {});
      setSelActivo('');
    }
  }, [selCliente]);

  useEffect(() => {
    if (selActivo) {
      const a = activos.find(x => x.id === selActivo);
      if (a) setHorasEquipo(String(a.horometro || 0));
    }
  }, [selActivo, activos]);

  const updateDetalle = (idx: number, field: string, value: any) => {
    setDetalles(prev => prev.map((d, i) => i === idx ? { ...d, [field]: value } : d));
  };

  const handleSave = async () => {
    if (!selActivo) { setError('Seleccione un equipo'); return; }
    setSaving(true); setError('');
    try {
      await api.post('/inspecciones', {
        activo_id: selActivo,
        cliente_id: selCliente || undefined,
        horas_equipo: Number(horasEquipo) || 0,
        inspector: inspector || undefined,
        observaciones_generales: obsGral || undefined,
        detalles: detalles.map((d, i) => ({ ...d, orden: i })),
      });
      setView('list'); setLoading(true);
      await Promise.all([
        api.get('/inspecciones').then(r => setData(r.data)),
        api.get('/inspecciones/resumen').then(r => setResumen(r.data)),
      ]);
    } catch (e: any) {
      setError(e.response?.data?.message || 'Error al crear inspección');
    } finally { setSaving(false); setLoading(false); }
  };

  const openDetail = async (insp: Inspeccion) => {
    try {
      const res = await api.get('/inspecciones/' + insp.id);
      setSelected(res.data);
      setView('detail');
    } catch { setSelected(insp); setView('detail'); }
  };

  const changeEstado = async (id: string, estado: string) => {
    try {
      await api.put('/inspecciones/' + id + '/estado', { estado });
      const res = await api.get('/inspecciones/' + id);
      setSelected(res.data);
      setData(prev => prev.map(x => x.id === id ? { ...x, estado, estado_general: res.data.estado_general, calificacion_global: res.data.calificacion_global } : x));
    } catch {}
  };

  const filtered = useMemo(() => data.filter(r => {
    if (filters.buscar) {
      const q = filters.buscar.toLowerCase();
      if (!r.consecutivo.toLowerCase().includes(q) && !(r.activo?.nombre || '').toLowerCase().includes(q) && !(r.inspector || '').toLowerCase().includes(q)) return false;
    }
    if (filters.estado && r.estado !== filters.estado) return false;
    return true;
  }), [data, filters]);

  const estadoBadge = (e: string) => {
    const map: Record<string, string> = { borrador: 'bg-slate-100 text-slate-600', en_proceso: 'bg-blue-100 text-blue-700', completada: 'bg-green-100 text-green-700' };
    return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${map[e] || 'bg-slate-100 text-slate-600'}`}>{e.replace('_', ' ')}</span>;
  };

  const estadoGralBadge = (e: string | null) => {
    if (!e) return '-';
    const map: Record<string, string> = { 'Óptimo': 'bg-green-100 text-green-700', 'Atención': 'bg-amber-100 text-amber-700', 'Crítico': 'bg-red-100 text-red-700' };
    return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${map[e] || 'bg-slate-100 text-slate-600'}`}>{e}</span>;
  };

  const exportInspeccionPdf = async (insp: Inspeccion) => {
    const { default: jsPDF } = await import('jspdf');
    const { default: autoTable } = await import('jspdf-autotable');
    const doc = new jsPDF('p', 'mm', 'letter');
    const pw = doc.internal.pageSize.getWidth();
    const m = 15;
    doc.setFillColor(15, 23, 42); doc.rect(0, 0, pw, 36, 'F');
    doc.setTextColor(255); doc.setFontSize(18); doc.setFont('helvetica', 'bold');
    doc.text('INSPECCIÓN 360°', m, 16);
    doc.setFontSize(11); doc.setFont('helvetica', 'normal');
    doc.text('Apeiron Suite', m, 24);
    doc.setFontSize(14); doc.setFont('helvetica', 'bold');
    doc.text(insp.consecutivo, pw - m, 16, { align: 'right' });
    doc.setFontSize(10); doc.setFont('helvetica', 'normal');
    doc.text(new Date(insp.fecha_inspeccion).toLocaleDateString('es-CO'), pw - m, 24, { align: 'right' });
    if (insp.estado_general) {
      doc.setFontSize(12); doc.setFont('helvetica', 'bold');
      doc.text(`Estado: ${insp.estado_general}`, pw - m, 32, { align: 'right' });
    }
    let y = 44; doc.setTextColor(0);
    autoTable(doc, {
      startY: y, margin: { left: m, right: m },
      body: [
        ['Equipo', insp.activo?.nombre || '-'],
        ['Cliente', insp.cliente?.nombre || '-'],
        ['Inspector', insp.inspector || '-'],
        ['Horas Equipo', `${Number(insp.horas_equipo).toLocaleString()} h`],
        ['Calificación', insp.calificacion_global != null ? `${insp.calificacion_global}/10` : '-'],
        [t('common.notes', 'Observaciones'), insp.observaciones_generales || '-'],
      ],
      theme: 'plain', styles: { fontSize: 9, cellPadding: 2 },
      columnStyles: { 0: { fontStyle: 'bold', cellWidth: 40, textColor: [100, 116, 139] }, 1: { textColor: [15, 23, 42] } },
    });
    y = (doc as any).lastAutoTable.finalY + 8;
    const detalles = insp.detalles || [];
    const categorias = [...new Set(detalles.map(d => d.categoria))];
    for (const cat of categorias) {
      const items = detalles.filter(d => d.categoria === cat);
      doc.setFontSize(10); doc.setFont('helvetica', 'bold'); doc.setTextColor(15, 23, 42);
      doc.text(cat.toUpperCase(), m, y); y += 2;
      autoTable(doc, {
        startY: y, margin: { left: m, right: m },
        head: [['Punto', t('common.status', 'Estado'), 'Observación', 'Acción']],
        body: items.map(d => [d.punto_inspeccion, ESTADOS_PUNTO.find(e => e.value === d.estado)?.label || d.estado, d.observacion || '-', d.requiere_accion ? 'REQUIERE' : '-']),
        theme: 'striped', styles: { fontSize: 8, cellPadding: 2 },
        headStyles: { fillColor: [30, 64, 175], textColor: 255, fontSize: 7 },
        columnStyles: { 0: { cellWidth: 50 }, 1: { cellWidth: 20, halign: 'center' }, 3: { cellWidth: 22, halign: 'center' } },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 1) {
            const val = items[data.row.index]?.estado;
            if (val === 'malo') data.cell.styles.textColor = [220, 38, 38];
            else if (val === 'regular') data.cell.styles.textColor = [217, 119, 6];
            else if (val === 'bueno') data.cell.styles.textColor = [22, 163, 74];
          }
          if (data.section === 'body' && data.column.index === 3 && data.cell.text[0] === 'REQUIERE') {
            data.cell.styles.textColor = [220, 38, 38]; data.cell.styles.fontStyle = 'bold';
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 6;
      if (y > doc.internal.pageSize.getHeight() - 30) { doc.addPage(); y = 20; }
    }
    doc.setFontSize(7); doc.setTextColor(148, 163, 184);
    doc.text(`Generado por Apeiron Suite  |  ${new Date().toLocaleDateString('es-CO')}`, m, doc.internal.pageSize.getHeight() - 10);
    doc.save(`INSP_${insp.consecutivo}.pdf`);
  };

  if (view === 'detail' && selected) {
    return (
      <PermisoGate permiso="inspecciones:ver">
      <div>
        <button onClick={() => { setView('list'); setSelected(null); }} className="mb-4 text-sm text-blue-600 hover:underline">&larr; Volver a inspecciones</button>
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{selected.consecutivo}</h1>
            <p className="text-sm text-slate-500">{selected.activo?.nombre} — {new Date(selected.fecha_inspeccion).toLocaleDateString('es-CO')}</p>
          </div>
          <div className="flex gap-2 items-center">
            <button onClick={() => exportInspeccionPdf(selected)} className="flex items-center gap-1 rounded-lg bg-slate-700 px-3 py-1.5 text-sm text-white hover:bg-slate-800"><FileDown size={14} /> PDF</button>
            {estadoBadge(selected.estado)} {estadoGralBadge(selected.estado_general)}
            {selected.calificacion_global != null && <span className="text-sm font-bold text-blue-700">{selected.calificacion_global}/10</span>}
          </div>
        </div>
        <div className="mb-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Inspector</p><p className="font-medium">{selected.inspector || '-'}</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Horas Equipo</p><p className="font-medium text-blue-700">{Number(selected.horas_equipo).toLocaleString()}h</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Puntos</p><p className="font-medium">{selected.detalles?.length || 0}</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Acciones Req.</p><p className="font-medium text-red-600">{selected.detalles?.filter(d => d.requiere_accion).length || 0}</p></div>
        </div>

        {selected.estado === 'borrador' && (
          <PermisoGate permiso="inspecciones:editar">
            <div className="mb-4 flex gap-2">
              <button onClick={() => changeEstado(selected.id, 'en_proceso')} className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700">Iniciar Inspección</button>
            </div>
          </PermisoGate>
        )}
        {selected.estado === 'en_proceso' && (
          <PermisoGate permiso="inspecciones:editar">
            <div className="mb-4 flex gap-2">
              <button onClick={() => changeEstado(selected.id, 'completada')} className="rounded-lg bg-green-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-green-700">Completar Inspección</button>
            </div>
          </PermisoGate>
        )}

        {selected.observaciones_generales && <div className="mb-4 rounded-lg bg-slate-50 border border-slate-200 p-3 text-sm">{selected.observaciones_generales}</div>}

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-[700px] w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-slate-500 text-xs uppercase">
                <th className="px-4 py-3">{t('common.category', t('common.category', 'Categoría'))}</th><th className="px-4 py-3">Punto de Inspección</th>
                <th className="px-4 py-3 text-center">{t('common.status', 'Estado')}</th><th className="px-4 py-3">Observación</th>
                <th className="px-4 py-3 text-center">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(selected.detalles || []).map((d, i) => (
                <tr key={d.id || i} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium">{d.categoria}</td>
                  <td className="px-4 py-2">{d.punto_inspeccion}</td>
                  <td className="px-4 py-2 text-center">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${ESTADOS_PUNTO.find(e => e.value === d.estado)?.color || ''}`}>
                      {ESTADOS_PUNTO.find(e => e.value === d.estado)?.label || d.estado}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-slate-500 max-w-[200px] truncate">{d.observacion || '-'}</td>
                  <td className="px-4 py-2 text-center">{d.requiere_accion ? <span className="text-red-600 font-medium text-xs">Requiere</span> : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </PermisoGate>
    );
  }

  if (view === 'create') {
    const categorias = [...new Set(detalles.map(d => d.categoria))];
    return (
      <PermisoGate permiso="inspecciones:crear">
      <div>
        <button onClick={() => setView('list')} className="mb-4 text-sm text-blue-600 hover:underline">&larr; Cancelar</button>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">Nueva Inspección 360°</h1>

        <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Cliente</label>
            <select value={selCliente} onChange={e => setSelCliente(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
              <option value="">— Seleccionar —</option>
              {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Equipo</label>
            <select value={selActivo} onChange={e => setSelActivo(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" disabled={!selCliente}>
              <option value="">— Seleccionar —</option>
              {activos.map(a => <option key={a.id} value={a.id}>{a.codigo} — {a.nombre}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Horas Equipo</label>
            <input type="number" value={horasEquipo} onChange={e => setHorasEquipo(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Inspector</label>
            <input value={inspector} onChange={e => setInspector(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Nombre del inspector" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Observaciones Generales</label>
            <textarea value={obsGral} onChange={e => setObsGral(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" rows={2} />
          </div>
        </div>

        {categorias.map(cat => (
          <div key={cat} className="mb-4">
            <h3 className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wide">{cat}</h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
              <table className="min-w-[600px] w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr className="text-left text-slate-500 text-xs uppercase">
                    <th className="px-3 py-2">Punto</th><th className="px-3 py-2 text-center w-[180px]">{t('common.status', 'Estado')}</th>
                    <th className="px-3 py-2">Observación</th><th className="px-3 py-2 text-center w-[60px]">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {detalles.map((d, i) => d.categoria === cat && (
                    <tr key={i}>
                      <td className="px-3 py-1.5 font-medium">{d.punto_inspeccion}</td>
                      <td className="px-3 py-1.5 text-center">
                        <div className="flex gap-1 justify-center">
                          {ESTADOS_PUNTO.map(e => (
                            <button key={e.value} onClick={() => updateDetalle(i, 'estado', e.value)} className={`rounded px-2 py-0.5 text-xs font-medium ${d.estado === e.value ? e.color + ' ring-2 ring-offset-1 ring-blue-400' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>{e.label}</button>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-1.5"><input value={d.observacion} onChange={e => updateDetalle(i, 'observacion', e.target.value)} className="w-full rounded border border-slate-200 px-2 py-1 text-xs" placeholder="Observación..." /></td>
                      <td className="px-3 py-1.5 text-center">
                        <input type="checkbox" checked={d.requiere_accion} onChange={e => updateDetalle(i, 'requiere_accion', e.target.checked)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
        <div className="flex gap-2">
          <button onClick={() => setView('list')} className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
          <button onClick={handleSave} disabled={saving || !selActivo} className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">{saving ? t('common.saving', 'Guardando...') : 'Crear Inspección'}</button>
        </div>
      </div>
      </PermisoGate>
    );
  }

  return (
    <PermisoGate permiso="inspecciones:ver">
    <div>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Inspecciones 360°</h1>
        <div className="flex gap-2">
          <button onClick={() => setShowFilters(!showFilters)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">{showFilters ? 'Ocultar filtros' : 'Filtros'}</button>
          <PermisoGate permiso="inspecciones:crear"><button onClick={startCreate} className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700">+ Nueva Inspección</button></PermisoGate>
        </div>
      </div>

      {resumen && (
        <div className="mb-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">{t('common.total', t('common.total', 'Total'))}</p><p className="text-2xl font-bold text-slate-900">{resumen.total}</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Completadas</p><p className="text-2xl font-bold text-green-700">{resumen.completadas}</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">En Proceso</p><p className="text-2xl font-bold text-blue-700">{resumen.en_proceso}</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Borradores</p><p className="text-2xl font-bold text-amber-600">{resumen.borradores}</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <p className="text-xs text-slate-500 uppercase">Calificación Prom.</p>
            <p className="text-2xl font-bold text-purple-600">
              {data.length > 0 ? (data.filter(i => i.calificacion_global).reduce((s, i) => s + (i.calificacion_global || 0), 0) / (data.filter(i => i.calificacion_global).length || 1)).toFixed(1) : '-'}
            </p>
            <p className="text-[10px] text-slate-400">de 10.0</p>
          </div>
        </div>
      )}

      {showFilters && (
        <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input placeholder="Buscar por consecutivo, equipo, inspector..." value={filters.buscar} onChange={e => setFilters({ ...filters, buscar: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
          <select value={filters.estado} onChange={e => setFilters({ ...filters, estado: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm">
            <option value="">Todos los estados</option>
            <option value="borrador">{t('common.draft', t('common.draft', 'Borrador'))}</option>
            <option value="en_proceso">En Proceso</option>
            <option value="completada">{t('common.completed_f', t('common.completed_f', 'Completada'))}</option>
          </select>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-[800px] w-full text-sm">
          <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
            <tr className="text-left text-slate-500 text-xs uppercase">
              <th className="px-4 py-3">Consecutivo</th><th className="px-4 py-3">Equipo</th>
              <th className="px-4 py-3">Cliente</th><th className="px-4 py-3">{t('common.date', t('common.date', 'Fecha'))}</th>
              <th className="px-4 py-3 text-right">Horas</th><th className="px-4 py-3 text-center">{t('common.status', 'Estado')}</th>
              <th className="px-4 py-3 text-center">Condición</th><th className="px-4 py-3 text-center">Calif.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-400">{t('common.loading', 'Cargando...')}</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-400">Sin inspecciones</td></tr>
            ) : filtered.map(r => (
              <tr key={r.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => openDetail(r)}>
                <td className="px-4 py-2 font-medium text-blue-600">{r.consecutivo}</td>
                <td className="px-4 py-2">{r.activo?.nombre || '-'}</td>
                <td className="px-4 py-2">{r.cliente?.nombre || '-'}</td>
                <td className="px-4 py-2">{new Date(r.fecha_inspeccion).toLocaleDateString('es-CO')}</td>
                <td className="px-4 py-2 text-right font-medium">{Number(r.horas_equipo).toLocaleString()}h</td>
                <td className="px-4 py-2 text-center">{estadoBadge(r.estado)}</td>
                <td className="px-4 py-2 text-center">{estadoGralBadge(r.estado_general)}</td>
                <td className="px-4 py-2 text-center font-bold">{r.calificacion_global != null ? `${r.calificacion_global}/10` : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </PermisoGate>
  );
}
