'use client';

import { useEffect, useState, useMemo } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import PermisoGate from '@/components/permiso-gate';
import { Search, Download, Filter, ChevronDown, ChevronUp, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useTranslation } from '@/lib/i18n-context';


interface OS { id: string; consecutivo: string; cliente_nombre: string; activo_nombre: string; tipo_servicio: string; descripcion: string; fecha_inicio: string; fecha_fin: string; estado: string; prioridad: string; horas_estimadas: number; horas_reales: number; costo_mano_obra: number; costo_repuestos: number; costo_total: number; costo_hospedaje: number; costo_transporte: number; costo_viaticos: number; responsable: string; requiere_hospedaje: boolean; dias_hospedaje: number; hotel_nombre: string; hotel_direccion: string; servicio_todo_costo: boolean; num_tecnicos: number; horas?: any[]; repuestos?: any[] }

const estados = ['programada', 'en_ejecucion', 'completada', 'facturada', 'cancelada'];
const prioridades = ['baja', 'normal', 'alta', 'urgente'];
const tipos = ['mantenimiento', 'reparacion', 'inspeccion', 'instalacion'];

export default function OrdenesServicioPage() {
  const { fmt: COP } = useCurrency();
  const [ordenes, setOrdenes] = useState<OS[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [detalle, setDetalle] = useState<OS | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ cliente_nombre: '', activo_nombre: '', tipo_servicio: 'mantenimiento', descripcion: '', fecha_inicio: '', fecha_fin: '', prioridad: 'normal', responsable: '', horas_estimadas: 0, ubicacion: '', requiere_hospedaje: false, dias_hospedaje: 0, costo_hospedaje: 0, costo_transporte: 0, hotel_nombre: '', hotel_direccion: '', servicio_todo_costo: false });
  const [horaForm, setHoraForm] = useState({ tecnico_nombre: '', fecha: '', horas: 0, tipo_hora: 'normal', valor_hora: 0, actividad: '' });
  const [repForm, setRepForm] = useState({ descripcion: '', cantidad: 1, costo_unitario: 0, producto_id: '' });
  const [productos, setProductos] = useState<any[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ search: '', tipo: 'todos', estado: 'todos', prioridad: 'todas' });

  const { t } = useTranslation();
  const filtered = useMemo(() => ordenes.filter(o => {
    if (filters.search) {
      const s = filters.search.toLowerCase();
      if (!o.consecutivo?.toLowerCase().includes(s) && !o.cliente_nombre?.toLowerCase().includes(s) && !o.activo_nombre?.toLowerCase().includes(s)) return false;
    }
    if (filters.tipo !== 'todos' && o.tipo_servicio !== filters.tipo) return false;
    if (filters.estado !== 'todos' && o.estado !== filters.estado) return false;
    if (filters.prioridad !== 'todas' && o.prioridad !== filters.prioridad) return false;
    return true;
  }), [ordenes, filters]);

  const filterCount = [filters.search, filters.tipo !== 'todos' ? filters.tipo : '', filters.estado !== 'todos' ? filters.estado : '', filters.prioridad !== 'todas' ? filters.prioridad : ''].filter(Boolean).length;

  function exportOSPdf(os: OS) {
    const w = window.open('', '_blank');
    if (!w) return;
    const horasRows = (os.horas || []).map((h: any) => `<tr><td>${h.tecnico_nombre}</td><td>${h.fecha}</td><td class="r">${h.horas}h</td><td>${h.tipo_hora}</td><td class="r">${COP(Number(h.horas) * Number(h.valor_hora))}</td></tr>`).join('');
    const repRows = (os.repuestos || []).map((r: any) => `<tr><td>${r.descripcion}</td><td class="c">${r.cantidad}</td><td class="r">${COP(Number(r.costo_unitario))}</td><td class="r">${COP(Number(r.subtotal))}</td></tr>`).join('');
    const hospedajeHtml = os.requiere_hospedaje ? `<h2>Hospedaje y Viáticos</h2><div class="grid"><div><span>Hotel:</span> ${os.hotel_nombre || '-'}</div><div><span>Dirección:</span> ${os.hotel_direccion || '-'}</div><div><span>Días:</span> ${os.dias_hospedaje || 0}</div><div><span>Hospedaje:</span> ${COP(Number(os.costo_hospedaje) || 0)}</div><div><span>Transporte:</span> ${COP(Number(os.costo_transporte) || 0)}</div><div><span>Todo Costo:</span> ${os.servicio_todo_costo ? 'Sí' : 'No'}</div></div>` : '';
    const costoMO = Number(os.costo_mano_obra) || 0;
    const costoRep = Number(os.costo_repuestos) || 0;
    const costoHosp = Number(os.costo_hospedaje) || 0;
    const costoTrans = Number(os.costo_transporte) || 0;
    const costoTotal = Number(os.costo_total) || 0;
    const costoHtml = `<h2>Resumen de Costos</h2><table><tbody><tr><td>Mano de Obra</td><td class="r">${COP(costoMO)}</td></tr><tr><td>Repuestos</td><td class="r">${COP(costoRep)}</td></tr>${costoHosp ? `<tr><td>Hospedaje</td><td class="r">${COP(costoHosp)}</td></tr>` : ''}${costoTrans ? `<tr><td>Transporte</td><td class="r">${COP(costoTrans)}</td></tr>` : ''}<tr style="font-weight:bold;border-top:2px solid #333"><td>TOTAL</td><td class="r">${COP(costoTotal)}</td></tr></tbody></table>`;
    w.document.write(`<!DOCTYPE html><html><head><title>${os.consecutivo}</title><style>body{font-family:Arial,sans-serif;padding:20px;font-size:12px}h1{font-size:18px}h2{font-size:14px;margin-top:16px}table{width:100%;border-collapse:collapse;margin-top:8px}th,td{border:1px solid #ddd;padding:5px 8px;text-align:left}th{background:#f5f5f5;font-size:11px}.r{text-align:right}.c{text-align:center}.grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:12px 0}.grid div{padding:6px;border:1px solid #eee;border-radius:4px}.grid span{font-size:11px;color:#666}@media print{body{padding:10px}}</style></head><body><h1>Apeiron Suite — Orden de Servicio ${os.consecutivo}</h1><div class="grid"><div><span>Cliente:</span> ${os.cliente_nombre}</div><div><span>Equipo:</span> ${os.activo_nombre || '-'}</div><div><span>Tipo:</span> ${os.tipo_servicio}</div><div><span>Estado:</span> ${os.estado}</div><div><span>Prioridad:</span> ${os.prioridad}</div><div><span>Responsable:</span> ${os.responsable || '-'}</div><div><span>Inicio:</span> ${os.fecha_inicio}</div><div><span>Fin:</span> ${os.fecha_fin || '-'}</div><div><span>Técnicos:</span> ${os.num_tecnicos || '-'}</div></div><p>${os.descripcion}</p>${horasRows ? `<h2>Horas Registradas</h2><table><thead><tr><th>Técnico</th><th>${t('common.date', 'Fecha')}</th><th class="r">${t('ordenes_servicio.hours', 'Horas')}</th><th>${t('common.type', 'Tipo')}</th><th class="r">${t('common.value', 'Valor')}</th></tr></thead><tbody>${horasRows}</tbody></table>` : ''}${repRows ? `<h2>${t('ordenes_servicio.spare_parts_materials', 'Repuestos / Materiales')}</h2><table><thead><tr><th>${t('common.description', 'Descripción')}</th><th class="c">Cant.</th><th class="r">C. Unit.</th><th class="r">Subtotal</th></tr></thead><tbody>${repRows}</tbody></table>` : ''}${hospedajeHtml}${costoHtml}<div style="margin-top:40px;font-size:10px;color:#999;border-top:1px solid #eee;padding-top:8px">Generado por Apeiron Suite</div></body></html>`);
    w.document.close();
    w.print();
  }

  useEffect(() => { load(); api.get('/inventario').then(r => setProductos(r.data || [])).catch(() => {}); }, []);

  const load = () => { api.get('/ordenes-servicio').then(r => setOrdenes(r.data)).catch(() => {}); };

  const crear = async () => {
    setLoading(true);
    try { await api.post('/ordenes-servicio', form); setShowForm(false); load(); } catch { /* */ }
    setLoading(false);
  };

  const verDetalle = async (id: string) => {
    const r = await api.get(`/ordenes-servicio/${id}`);
    setDetalle(r.data);
  };

  const cambiarEstado = async (id: string, estado: string) => {
    await api.post(`/ordenes-servicio/${id}/estado`, { estado });
    verDetalle(id); load();
  };

  const registrarHoras = async () => {
    if (!detalle) return;
    await api.post(`/ordenes-servicio/${detalle.id}/horas`, horaForm);
    setHoraForm({ tecnico_nombre: '', fecha: '', horas: 0, tipo_hora: 'normal', valor_hora: 0, actividad: '' });
    verDetalle(detalle.id); load();
  };

  const registrarRepuesto = async () => {
    if (!detalle) return;
    await api.post(`/ordenes-servicio/${detalle.id}/repuestos`, { ...repForm, producto_id: repForm.producto_id || undefined });
    setRepForm({ descripcion: '', cantidad: 1, costo_unitario: 0, producto_id: '' });
    verDetalle(detalle.id); load();
  };

  const colorEstado = (e: string) => {
    const c: Record<string, string> = { programada: 'bg-blue-100 text-blue-700', en_ejecucion: 'bg-amber-100 text-amber-700', completada: 'bg-green-100 text-green-700', facturada: 'bg-purple-100 text-purple-700', cancelada: 'bg-red-100 text-red-700' };
    return c[e] || 'bg-slate-100 text-slate-700';
  };

  const colorPrioridad = (p: string) => {
    const c: Record<string, string> = { baja: 'text-slate-500', normal: 'text-blue-600', alta: 'text-amber-600', urgente: 'text-red-600 font-bold' };
    return c[p] || '';
  };

  if (detalle) return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <button onClick={() => setDetalle(null)} className="text-sm text-blue-600 hover:underline">&larr; {t('common.back', 'Volver')}</button>
        <button onClick={() => exportOSPdf(detalle)} className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100"><Download size={16} />{t('ordenes_servicio.export_pdf', 'Exportar PDF')}</button>
      </div>
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900">{detalle.consecutivo}</h2>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${colorEstado(detalle.estado)}`}>{detalle.estado}</span>
        </div>
        <div className="mb-4 grid gap-3 text-sm sm:grid-cols-3">
          <div><span className="text-slate-500">{t('ordenes_servicio.client', 'Cliente')}:</span> {detalle.cliente_nombre}</div>
          <div><span className="text-slate-500">{t('ordenes_servicio.equipment', 'Equipo')}:</span> {detalle.activo_nombre || '-'}</div>
          <div><span className="text-slate-500">{t('common.type', 'Tipo')}:</span> <span className="capitalize">{detalle.tipo_servicio}</span></div>
          <div><span className="text-slate-500">{t('ordenes_servicio.start_date', 'Fecha Inicio')}:</span> {detalle.fecha_inicio}</div>
          <div><span className="text-slate-500">{t('ordenes_servicio.end_date', 'Fecha Fin')}:</span> {detalle.fecha_fin || '-'}</div>
          <div><span className="text-slate-500">{t('common.responsible', 'Responsable')}:</span> {detalle.responsable || '-'}</div>
          <div><span className="text-slate-500">{t('ordenes_servicio.estimated_hours', 'Horas Est.')}:</span> {detalle.horas_estimadas}h</div>
          <div><span className="text-slate-500">{t('ordenes_servicio.actual_hours', 'Horas Reales')}:</span> {detalle.horas_reales}h</div>
          <div><span className="text-slate-500">{t('ordenes_servicio.total_cost', 'Costo Total')}:</span> <span className="font-bold text-green-700">{COP(Number(detalle.costo_total))}</span></div>
        </div>
        <p className="text-sm text-slate-600 mb-3">{detalle.descripcion}</p>
        {Number(detalle.costo_total) > 0 && (
          <div className="rounded-lg border border-green-200 bg-green-50 p-3">
            <h4 className="text-xs font-semibold text-green-800 mb-2">{t('ordenes_servicio.cost_breakdown', 'Desglose de Costos')}</h4>
            <div className="grid gap-1 text-xs sm:grid-cols-2 lg:grid-cols-4">
              {Number((detalle as any).costo_mano_obra || 0) > 0 && <div className="flex justify-between"><span className="text-green-700">{t('ordenes_servicio.labor', 'Mano de Obra')}</span><span className="font-semibold">{COP(Number((detalle as any).costo_mano_obra))}</span></div>}
              {Number((detalle as any).costo_repuestos || 0) > 0 && <div className="flex justify-between"><span className="text-green-700">{t('ordenes_servicio.spare_parts', 'Repuestos')}</span><span className="font-semibold">{COP(Number((detalle as any).costo_repuestos))}</span></div>}
              {Number(detalle.costo_hospedaje) > 0 && <div className="flex justify-between"><span className="text-green-700">{t('ordenes_servicio.lodging', 'Hospedaje')}</span><span className="font-semibold">{COP(Number(detalle.costo_hospedaje))}</span></div>}
              {Number(detalle.costo_transporte) > 0 && <div className="flex justify-between"><span className="text-green-700">{t('ordenes_servicio.transportation', 'Transporte')}</span><span className="font-semibold">{COP(Number(detalle.costo_transporte))}</span></div>}
            </div>
          </div>
        )}
        {(detalle.requiere_hospedaje || detalle.servicio_todo_costo) && (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
            <h4 className="mb-2 text-sm font-semibold text-amber-800">{t('ordenes_servicio.per_diem_lodging', 'Viáticos y Hospedaje')}</h4>
            <div className="grid gap-2 text-sm sm:grid-cols-3">
              {detalle.requiere_hospedaje && <>
                <div><span className="text-amber-700">{t('ordenes_servicio.days', 'Días')}:</span> {detalle.dias_hospedaje}</div>
                <div><span className="text-amber-700">{t('ordenes_servicio.lodging', 'Hospedaje')}:</span> {COP(Number(detalle.costo_hospedaje))}</div>
                <div><span className="text-amber-700">{t('ordenes_servicio.transportation', 'Transporte')}:</span> {COP(Number(detalle.costo_transporte))}</div>
                {detalle.hotel_nombre && <div><span className="text-amber-700">{t('ordenes_servicio.hotel', 'Hotel')}:</span> {detalle.hotel_nombre}</div>}
                {detalle.hotel_direccion && <div className="sm:col-span-2"><span className="text-amber-700">{t('ordenes_servicio.address', 'Dirección')}:</span> {detalle.hotel_direccion}</div>}
              </>}
              {detalle.servicio_todo_costo && <div className="sm:col-span-3"><span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2 py-0.5 text-xs font-medium text-purple-700">{t('ordenes_servicio.all_inclusive', 'Servicio a Todo Costo')}</span></div>}
              {Number(detalle.costo_viaticos) > 0 && <div><span className="text-amber-700">{t('ordenes_servicio.per_diem', 'Viáticos')}:</span> {COP(Number(detalle.costo_viaticos))}</div>}
            </div>
          </div>
        )}
        <PermisoGate modulo="ordenes-servicio" accion="editar">
          <div className="mt-4 flex gap-2">
            {detalle.estado === 'programada' && <button onClick={() => cambiarEstado(detalle.id, 'en_ejecucion')} className="rounded bg-amber-600 px-3 py-1 text-xs text-white">{t('ordenes_servicio.start', 'Iniciar')}</button>}
            {detalle.estado === 'en_ejecucion' && <button onClick={() => cambiarEstado(detalle.id, 'completada')} className="rounded bg-green-600 px-3 py-1 text-xs text-white">{t('ordenes_servicio.complete', 'Completar')}</button>}
            {detalle.estado === 'completada' && <button onClick={() => { if (confirm(`${t('ordenes_servicio.confirm_invoice', '¿Generar factura por')} ${COP(Number(detalle.costo_total))}?`)) cambiarEstado(detalle.id, 'facturada'); }} className="rounded bg-purple-600 px-3 py-1 text-xs text-white">{t('ordenes_servicio.invoice', 'Facturar')}</button>}
            {['programada', 'en_ejecucion'].includes(detalle.estado) && <button onClick={() => cambiarEstado(detalle.id, 'cancelada')} className="rounded bg-red-600 px-3 py-1 text-xs text-white">{t('common.cancel', 'Cancelar')}</button>}
          </div>
        </PermisoGate>
      </div>

      {/* Horas */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-lg font-semibold text-slate-800">{t('ordenes_servicio.hours_control', 'Control de Horas')}</h3>
        <div className="mb-3 grid gap-2 sm:grid-cols-6">
          <input placeholder={t('ordenes_servicio.technician', 'Técnico')} value={horaForm.tecnico_nombre} onChange={e => setHoraForm({ ...horaForm, tecnico_nombre: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input type="date" value={horaForm.fecha} onChange={e => setHoraForm({ ...horaForm, fecha: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input type="number" placeholder={t('ordenes_servicio.hours', 'Horas')} value={horaForm.horas} onChange={e => setHoraForm({ ...horaForm, horas: Number(e.target.value) })} className="rounded border px-2 py-1 text-sm" />
          <select value={horaForm.tipo_hora} onChange={e => setHoraForm({ ...horaForm, tipo_hora: e.target.value })} className="rounded border px-2 py-1 text-sm">
            <option value="normal">{t('ordenes_servicio.normal', 'Normal')}</option><option value="extra_diurna">{t('ordenes_servicio.day_overtime', 'Extra Diurna')}</option><option value="extra_nocturna">{t('ordenes_servicio.night_overtime', 'Extra Nocturna')}</option><option value="dominical">{t('ordenes_servicio.sunday_holiday', 'Dominical')}</option>
          </select>
          <input type="number" placeholder={t('ordenes_servicio.rate_per_hour', '$/hora')} value={horaForm.valor_hora} onChange={e => setHoraForm({ ...horaForm, valor_hora: Number(e.target.value) })} className="rounded border px-2 py-1 text-sm" />
          <PermisoGate modulo="ordenes-servicio" accion="editar"><button onClick={registrarHoras} className="rounded bg-blue-600 px-3 py-1 text-sm text-white">+ {t('ordenes_servicio.register', 'Registrar')}</button></PermisoGate>
        </div>
        {detalle.horas && detalle.horas.length > 0 && (
          <table className="w-full text-sm min-w-[640px]">
            <thead className="text-left text-xs text-slate-500"><tr><th className="py-1">{t('ordenes_servicio.technician', 'Técnico')}</th><th>{t('common.date', 'Fecha')}</th><th className="text-right">{t('ordenes_servicio.hours', 'Horas')}</th><th>{t('common.type', 'Tipo')}</th><th className="text-right">{t('common.value', 'Valor')}</th><th>{t('ordenes_servicio.activity', 'Actividad')}</th></tr></thead>
            <tbody>{detalle.horas.map((h: any) => (
              <tr key={h.id}><td className="py-1">{h.tecnico_nombre}</td><td>{h.fecha}</td><td className="text-right">{h.horas}h</td><td className="capitalize">{h.tipo_hora}</td><td className="text-right">{COP(Number(h.horas) * Number(h.valor_hora))}</td><td>{h.actividad}</td></tr>
            ))}</tbody>
          </table>
        )}
      </div>

      {/* Repuestos */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-lg font-semibold text-slate-800">{t('ordenes_servicio.spare_parts_materials', 'Repuestos / Materiales')}</h3>
        <div className="mb-3 grid gap-2 sm:grid-cols-5">
          <select value={repForm.producto_id} onChange={e => {
            const prod = productos.find((p: any) => p.id === e.target.value);
            if (prod) setRepForm({ ...repForm, producto_id: prod.id, descripcion: prod.nombre || prod.descripcion || '', costo_unitario: Number(prod.precio || prod.costo || 0) });
            else setRepForm({ ...repForm, producto_id: '', descripcion: '', costo_unitario: 0 });
          }} className="rounded border px-2 py-1 text-sm">
            <option value="">{t('ordenes_servicio.product_manual', '— Producto (manual) —')}</option>
            {productos.map((p: any) => <option key={p.id} value={p.id}>{p.nombre || p.descripcion} ({p.cantidad ?? 0} disp.)</option>)}
          </select>
          <input placeholder={t('common.description', 'Descripción')} value={repForm.descripcion} onChange={e => setRepForm({ ...repForm, descripcion: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input type="number" placeholder={t('ordenes_servicio.qty_short', 'Cant.')} value={repForm.cantidad} onChange={e => setRepForm({ ...repForm, cantidad: Number(e.target.value) })} className="rounded border px-2 py-1 text-sm" />
          <input type="number" placeholder={t('ordenes_servicio.unit_cost', 'Costo unit.')} value={repForm.costo_unitario} onChange={e => setRepForm({ ...repForm, costo_unitario: Number(e.target.value) })} className="rounded border px-2 py-1 text-sm" />
          <PermisoGate modulo="ordenes-servicio" accion="editar"><button onClick={registrarRepuesto} className="rounded bg-blue-600 px-3 py-1 text-sm text-white">+ Agregar</button></PermisoGate>
        </div>
        {detalle.repuestos && detalle.repuestos.length > 0 && (
          <table className="w-full text-sm min-w-[640px]">
            <thead className="text-left text-xs text-slate-500"><tr><th className="py-1">{t('common.description', 'Descripción')}</th><th className="text-right">{t('ordenes_servicio.qty_short', 'Cant.')}</th><th className="text-right">{t('ordenes_servicio.unit_cost_short', 'C. Unit.')}</th><th className="text-right">Subtotal</th></tr></thead>
            <tbody>{detalle.repuestos.map((r: any) => (
              <tr key={r.id}><td className="py-1">{r.descripcion}</td><td className="text-right">{r.cantidad}</td><td className="text-right">{COP(Number(r.costo_unitario))}</td><td className="text-right">{COP(Number(r.subtotal))}</td></tr>
            ))}</tbody>
          </table>
        )}
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('ordenes_servicio.title', 'Órdenes de Servicio')}</h1>
          <p className="text-sm text-slate-500">{filtered.length} de {ordenes.length} órdenes</p>
        </div>
        <div className="flex items-center gap-2">
          {filterCount > 0 && <button onClick={() => setFilters({ search: '', tipo: 'todos', estado: 'todos', prioridad: 'todas' })} className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">{t('common.clear', 'Limpiar')} ({filterCount})</button>}
          <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${showFilters ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            <Filter size={14} />{t('ordenes_servicio.filters', 'Filtros')} {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          {filtered.length > 0 && (
            <button onClick={() => {
              const header = 'Consecutivo,Cliente,Equipo,Tipo,Estado,Prioridad,F.Inicio,F.Fin,Horas Est.,Horas Real.,Costo Total,Responsable\n';
              const rows = filtered.map(o => `"${o.consecutivo}","${o.cliente_nombre}","${o.activo_nombre}","${o.tipo_servicio}","${o.estado}","${o.prioridad}","${o.fecha_inicio?.slice(0, 10) || ''}","${o.fecha_fin?.slice(0, 10) || ''}",${o.horas_estimadas},${o.horas_reales},${Number(o.costo_total)},"${o.responsable}"`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `ordenes-servicio-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          <PermisoGate modulo="ordenes-servicio" accion="crear">
            <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              {showForm ? t('common.cancel', 'Cancelar') : `+ ${t('ordenes_servicio.new_order', 'Nueva Orden')}`}
            </button>
          </PermisoGate>
        </div>
      </div>

      {ordenes.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('ordenes_servicio.total_orders', 'Total Órdenes')}</p>
            <p className="text-2xl font-bold text-blue-600">{ordenes.length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('ordenes_servicio.total_cost', 'Costo Total')}</p>
            <p className="text-2xl font-bold text-slate-700">{COP(ordenes.reduce((s, o) => s + Number(o.costo_total), 0))}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('ordenes_servicio.actual_hours', 'Horas Reales')}</p>
            <p className="text-2xl font-bold text-emerald-600">{ordenes.reduce((s, o) => s + Number(o.horas_reales || 0), 0).toFixed(1)}h</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-1 text-xs text-slate-500">{t('ordenes_servicio.by_status', 'Por Estado')}</h3>
            {(() => {
              const statusData = Object.entries(ordenes.reduce((acc, o) => { acc[o.estado] = (acc[o.estado] || 0) + 1; return acc; }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
              const COLORS: Record<string, string> = { programada: '#94a3b8', en_ejecucion: '#3b82f6', completada: '#10b981', facturada: '#8b5cf6', cancelada: '#ef4444' };
              return (
                <ResponsiveContainer width="100%" height={70}>
                  <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={30} innerRadius={15}>
                      {statusData.map((d, i) => <Cell key={i} fill={COLORS[d.name] || '#6b7280'} />)}
                    </Pie>
                    <Tooltip formatter={(v) => [Number(v), t('common.quantity', 'Cantidad')]} />
                  </PieChart>
                </ResponsiveContainer>
              );
            })()}
          </div>
        </div>
      )}

      {showFilters && (
        <div className="mb-4 rounded-xl border bg-slate-50/50 p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.search', 'Buscar')}</label>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                <input value={filters.search} onChange={e => setFilters({ ...filters, search: e.target.value })} placeholder={t('ordenes_servicio.search_placeholder', 'Consec., cliente, equipo...')} className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.type', 'Tipo')}</label>
              <select value={filters.tipo} onChange={e => setFilters({ ...filters, tipo: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                <option value="todos">{t('common.all', 'Todos')}</option>
                {tipos.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.status', 'Estado')}</label>
              <select value={filters.estado} onChange={e => setFilters({ ...filters, estado: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                <option value="todos">{t('common.all', 'Todos')}</option>
                {estados.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.priority', 'Prioridad')}</label>
              <select value={filters.prioridad} onChange={e => setFilters({ ...filters, prioridad: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                <option value="todas">{t('common.all_f', 'Todas')}</option>
                {prioridades.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('ordenes_servicio.client', 'Cliente')}</label><input value={form.cliente_nombre} onChange={e => setForm({ ...form, cliente_nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('ordenes_servicio.equipment', 'Equipo')}</label><input value={form.activo_nombre} onChange={e => setForm({ ...form, activo_nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('ordenes_servicio.service_type', 'Tipo Servicio')}</label><select value={form.tipo_servicio} onChange={e => setForm({ ...form, tipo_servicio: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">{tipos.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
            <div className="sm:col-span-3"><label className="mb-1 block text-xs font-medium text-slate-600">{t('common.description', 'Descripción')}</label><textarea value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} rows={2} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('ordenes_servicio.start_date', 'Fecha Inicio')}</label><input type="date" value={form.fecha_inicio} onChange={e => setForm({ ...form, fecha_inicio: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('ordenes_servicio.estimated_end', 'Fecha Fin Estimada')}</label><input type="date" value={form.fecha_fin} onChange={e => setForm({ ...form, fecha_fin: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('common.priority', 'Prioridad')}</label><select value={form.prioridad} onChange={e => setForm({ ...form, prioridad: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">{prioridades.map(p => <option key={p} value={p}>{p}</option>)}</select></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('common.responsible', 'Responsable')}</label><input value={form.responsable} onChange={e => setForm({ ...form, responsable: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('common.location', 'Ubicación')}</label><input value={form.ubicacion} onChange={e => setForm({ ...form, ubicacion: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('ordenes_servicio.estimated_hours', 'Horas Estimadas')}</label><input type="number" value={form.horas_estimadas} onChange={e => setForm({ ...form, horas_estimadas: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.requiere_hospedaje} onChange={e => setForm({ ...form, requiere_hospedaje: e.target.checked })} className="rounded" />
              {t('ordenes_servicio.requires_lodging', 'Requiere Hospedaje')}
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.servicio_todo_costo} onChange={e => setForm({ ...form, servicio_todo_costo: e.target.checked })} className="rounded" />
              {t('ordenes_servicio.all_inclusive', 'Servicio a Todo Costo')}
            </label>
          </div>
          {form.requiere_hospedaje && (
            <div className="mt-3 grid gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 sm:grid-cols-3">
              <div><label className="mb-1 block text-xs font-medium text-amber-800">{t('ordenes_servicio.lodging_days', 'Días Hospedaje')}</label><input type="number" value={form.dias_hospedaje} onChange={e => setForm({ ...form, dias_hospedaje: Number(e.target.value) })} className="w-full rounded-lg border border-amber-300 px-3 py-2 text-sm" /></div>
              <div><label className="mb-1 block text-xs font-medium text-amber-800">{t('ordenes_servicio.lodging_cost', 'Costo Hospedaje')}</label><input type="number" value={form.costo_hospedaje} onChange={e => setForm({ ...form, costo_hospedaje: Number(e.target.value) })} className="w-full rounded-lg border border-amber-300 px-3 py-2 text-sm" /></div>
              <div><label className="mb-1 block text-xs font-medium text-amber-800">{t('ordenes_servicio.transport_cost', 'Costo Transporte')}</label><input type="number" value={form.costo_transporte} onChange={e => setForm({ ...form, costo_transporte: Number(e.target.value) })} className="w-full rounded-lg border border-amber-300 px-3 py-2 text-sm" /></div>
              <div><label className="mb-1 block text-xs font-medium text-amber-800">{t('ordenes_servicio.hotel', 'Hotel')}</label><input value={form.hotel_nombre} onChange={e => setForm({ ...form, hotel_nombre: e.target.value })} placeholder={t('ordenes_servicio.hotel_name', 'Nombre del hotel')} className="w-full rounded-lg border border-amber-300 px-3 py-2 text-sm" /></div>
              <div className="sm:col-span-2"><label className="mb-1 block text-xs font-medium text-amber-800">{t('ordenes_servicio.hotel_address', 'Dirección Hotel')}</label><input value={form.hotel_direccion} onChange={e => setForm({ ...form, hotel_direccion: e.target.value })} placeholder={t('ordenes_servicio.address', 'Dirección')} className="w-full rounded-lg border border-amber-300 px-3 py-2 text-sm" /></div>
            </div>
          )}
          <div className="mt-4 flex justify-end"><button onClick={crear} disabled={loading || !form.descripcion || !form.fecha_inicio} className="rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">{t('ordenes_servicio.create_order', 'Crear Orden')}</button></div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
            <tr><th className="px-4 py-3">{t('ordenes_servicio.consec', 'Consec.')}</th><th className="px-4 py-3">{t('ordenes_servicio.client', 'Cliente')}</th><th className="px-4 py-3">{t('common.type', 'Tipo')}</th><th className="px-4 py-3">{t('ordenes_servicio.start_short', 'Inicio')}</th><th className="px-4 py-3">{t('common.priority', 'Prioridad')}</th><th className="px-4 py-3 text-right">{t('ordenes_servicio.hours', 'Horas')}</th><th className="px-4 py-3 text-right">{t('ordenes_servicio.cost', 'Costo')}</th><th className="px-4 py-3">{t('common.status', 'Estado')}</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(o => (
              <tr key={o.id} className="cursor-pointer hover:bg-slate-50" onClick={() => verDetalle(o.id)}>
                <td className="px-4 py-3 font-mono font-medium">{o.consecutivo}</td>
                <td className="px-4 py-3">{o.cliente_nombre || '-'}</td>
                <td className="px-4 py-3 capitalize">{o.tipo_servicio}{(o as any).requiere_hospedaje && <span className="ml-1 inline-block h-2 w-2 rounded-full bg-amber-400" title={t('ordenes_servicio.with_lodging', 'Con hospedaje')} />}</td>
                <td className="px-4 py-3">{o.fecha_inicio}</td>
                <td className={`px-4 py-3 capitalize ${colorPrioridad(o.prioridad)}`}>{o.prioridad}</td>
                <td className="px-4 py-3 text-right">{o.horas_reales}/{o.horas_estimadas}h</td>
                <td className="px-4 py-3 text-right font-bold">{COP(Number(o.costo_total))}</td>
                <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colorEstado(o.estado)}`}>{o.estado}</span></td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-400">{t('ordenes_servicio.no_orders', 'No hay órdenes de servicio')}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
