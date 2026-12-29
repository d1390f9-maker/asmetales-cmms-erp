'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import Badge from '@/components/ui/badge';
import {
  ArrowLeft, Wrench, Gauge, FileText, Camera, ClipboardCheck,
  Plus, Save, Trash2, Calendar, Clock, DollarSign, ChevronDown, ChevronUp, Package,
} from 'lucide-react';
import Link from 'next/link';
import PermisoGate from '@/components/permiso-gate';

interface Activo {
  id: string;
  codigo: string;
  nombre: string;
  marca: string;
  modelo: string;
  serie: string;
  tipo: string;
  categoria: string;
  estado: string;
  ubicacion: string;
  horometro: number;
  odometro: number;
  fecha_instalacion: string;
  fecha_garantia: string;
  valor_adquisicion: number;
  vida_util_horas: number;
  imagen_url: string;
  observaciones: string;
  especificaciones: Record<string, any> | null;
  cliente?: { id: string; nombre: string };
}

interface OT {
  id: string;
  consecutivo: string;
  tipo: string;
  prioridad: string;
  estado: string;
  fecha_programada: string;
  descripcion: string;
}

interface Lectura {
  id: string;
  horas_actuales: number;
  horas_anteriores: number;
  promedio_diario: number;
  fecha_lectura: string;
  observaciones: string;
}

interface PlanPM {
  id: string;
  nombre: string;
  codigo: string;
  frecuencia_horas: number;
  ultimo_horometro: number;
  proxima_ejecucion: string;
  estado: string;
}

interface Inspeccion {
  id: string;
  consecutivo: string;
  fecha_inspeccion: string;
  estado: string;
  calificacion_global: number | null;
  inspector: string;
}

interface RepuestoConsumo {
  descripcion: string;
  cantidad: number;
  costo_unitario: number;
  subtotal: number;
  os_consecutivo?: string;
  ot_consecutivo?: string;
  os_fecha?: string;
  ot_fecha?: string;
  todo_costo?: boolean;
}

type TabKey = 'info' | 'ficha' | 'ots' | 'horometro' | 'pm' | 'inspecciones' | 'repuestos';

const TABS: { key: TabKey; label: string; icon: any }[] = [
  { key: 'info', label: 'General', icon: Wrench },
  { key: 'ficha', label: 'Ficha Técnica', icon: ClipboardCheck },
  { key: 'ots', label: 'Órdenes de Trabajo', icon: FileText },
  { key: 'pm', label: 'Planes PM', icon: Calendar },
  { key: 'horometro', label: 'Horómetro', icon: Gauge },
  { key: 'inspecciones', label: 'Inspecciones', icon: Camera },
  { key: 'repuestos', label: 'Repuestos', icon: Package },
];

const TIPOS_EQUIPO: Record<string, { label: string; specs: string[] }> = {
  volteadora_compost: { label: 'Volteadora de Compost', specs: ['Capacidad (m³/h)', 'Ancho de trabajo (m)', 'Alto de pila (m)', 'Potencia motor (HP)', 'Peso operativo (kg)', 'Tipo de rotor', 'Sistema de tracción', 'Velocidad de trabajo (m/min)', 'Sistema de irrigación', 'Cabina'] },
  excavadora: { label: 'Excavadora', specs: ['Potencia (HP)', 'Peso operativo (kg)', 'Profundidad de excavación (m)', 'Alcance (m)', 'Capacidad balde (m³)', 'Sistema hidráulico (L/min)', 'Presión hidráulica (bar)', 'Tipo tren de rodaje'] },
  cargador: { label: 'Cargador Frontal', specs: ['Potencia (HP)', 'Peso operativo (kg)', 'Capacidad balde (m³)', 'Altura de descarga (m)', 'Fuerza de desprendimiento (kN)', 'Tipo tracción'] },
  retroexcavadora: { label: 'Retroexcavadora', specs: ['Potencia (HP)', 'Peso operativo (kg)', 'Profundidad excavación (m)', 'Capacidad balde frontal (m³)', 'Capacidad balde retro (m³)'] },
  compresor: { label: 'Compresor', specs: ['Presión máxima (PSI)', 'Caudal (CFM)', 'Potencia motor (HP)', 'Capacidad tanque (L)', 'Tipo'] },
  generador: { label: 'Generador Eléctrico', specs: ['Potencia nominal (kVA)', 'Voltaje (V)', 'Frecuencia (Hz)', 'Motor', 'Combustible', 'Consumo (L/h)', 'Autonomía (h)'] },
  bomba: { label: 'Bomba', specs: ['Caudal (m³/h)', 'Presión (bar)', 'Potencia (HP)', 'Diámetro succión', 'Diámetro descarga', 'Tipo (centrífuga/sumergible/etc)'] },
  soldadora: { label: 'Equipo de Soldadura', specs: ['Amperaje (A)', 'Voltaje (V)', 'Ciclo de trabajo (%)', 'Proceso (MIG/TIG/SMAW)', 'Alimentación'] },
  equipo_industrial: { label: 'Equipo Industrial', specs: ['Potencia (HP/kW)', 'Peso (kg)', 'Dimensiones', 'Voltaje', 'Presión de trabajo', 'Capacidad'] },
};

function estadoColor(estado: string): string {
  const m: Record<string, string> = { operativo: 'green', en_mantenimiento: 'yellow', fuera_de_servicio: 'red', inactivo: 'gray' };
  return m[estado] || 'gray';
}

export default function ActivoDetail({ id }: { id: string }) {
  const [activo, setActivo] = useState<Activo | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<TabKey>('info');
  const [ots, setOts] = useState<OT[]>([]);
  const [lecturas, setLecturas] = useState<Lectura[]>([]);
  const [planesPM, setPlanesPM] = useState<PlanPM[]>([]);
  const [inspecciones, setInspecciones] = useState<Inspeccion[]>([]);
  const [repuestosConsumo, setRepuestosConsumo] = useState<RepuestoConsumo[]>([]);
  const [totalConsumo, setTotalConsumo] = useState(0);
  const [specs, setSpecs] = useState<Record<string, string>>({});
  const [savingSpecs, setSavingSpecs] = useState(false);

  const fetchActivo = useCallback(async () => {
    try {
      const r = await api.get(`/activos/${id}`);
      setActivo(r.data);
      if (r.data.especificaciones) setSpecs(r.data.especificaciones);
    } catch { /* */ }
    finally { setLoading(false); }
  }, [id]);

  useEffect(() => { fetchActivo(); }, [fetchActivo]);

  useEffect(() => {
    if (!activo) return;
    if (tab === 'ots') api.get('/ordenes-trabajo', { params: { activo_id: activo.id } }).then(r => setOts(Array.isArray(r.data) ? r.data : r.data.data || [])).catch(() => {});
    if (tab === 'horometro') api.get(`/horometro/activo/${activo.id}`).then(r => setLecturas(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    if (tab === 'pm') api.get('/planes-pm', { params: { activo_id: activo.id } }).then(r => setPlanesPM(Array.isArray(r.data) ? r.data : r.data.data || [])).catch(() => {});
    if (tab === 'inspecciones') api.get('/inspecciones', { params: { activo_id: activo.id } }).then(r => setInspecciones(Array.isArray(r.data) ? r.data : r.data.data || [])).catch(() => {});
    if (tab === 'repuestos') {
      Promise.all([
        api.get(`/ordenes-servicio/equipo/${activo.id}/consumo-repuestos`).catch(() => ({ data: { repuestos: [], total_consumo: 0 } })),
        api.get(`/ordenes-trabajo/historico/equipo/${activo.id}`).catch(() => ({ data: [] })),
      ]).then(([osRes, otRes]) => {
        const osReps = (osRes.data.repuestos || []).map((r: RepuestoConsumo) => ({ ...r }));
        const otReps = (otRes.data || []).map((r: RepuestoConsumo) => ({ ...r }));
        const all = [...osReps, ...otReps];
        setRepuestosConsumo(all);
        setTotalConsumo(all.reduce((s: number, r: RepuestoConsumo) => s + Number(r.subtotal || (r.cantidad * r.costo_unitario) || 0), 0));
      });
    }
  }, [activo, tab]);

  async function saveSpecs() {
    if (!activo) return;
    setSavingSpecs(true);
    try {
      await api.put(`/activos/${activo.id}`, { especificaciones: specs });
      alert('Ficha técnica guardada');
    } catch { alert('Error al guardar'); }
    finally { setSavingSpecs(false); }
  }

  if (loading) return <div className="p-8 text-center text-gray-500">Cargando activo...</div>;
  if (!activo) return <div className="p-8 text-center text-red-500">Activo no encontrado</div>;

  const tipoConfig = TIPOS_EQUIPO[activo.tipo] || TIPOS_EQUIPO.equipo_industrial;
  const vidaRestante = activo.vida_util_horas ? Math.max(0, activo.vida_util_horas - activo.horometro) : null;
  const vidaPct = activo.vida_util_horas ? Math.min(100, Math.round((activo.horometro / activo.vida_util_horas) * 100)) : null;

  return (
    <div className="p-3 sm:p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Link href="/activos" className="p-2 hover:bg-gray-100 rounded w-fit"><ArrowLeft size={20} /></Link>
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-bold">{activo.nombre}</h1>
            <Badge color={estadoColor(activo.estado)}>{activo.estado.replace(/_/g, ' ')}</Badge>
          </div>
          <p className="text-sm text-gray-500 mt-1">{activo.codigo} · {activo.marca} {activo.modelo} · {activo.serie || 'Sin serie'}{activo.cliente ? ` · ${activo.cliente.nombre}` : ''}</p>
        </div>
        {activo.imagen_url && <img src={activo.imagen_url} alt={activo.nombre} className="w-20 h-20 rounded-lg object-cover border" />}
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
          <Gauge size={18} className="mx-auto text-blue-600 mb-1" />
          <div className="text-xl font-bold text-blue-800">{activo.horometro?.toLocaleString() || 0} h</div>
          <div className="text-xs text-blue-600">Horómetro</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
          <Clock size={18} className="mx-auto text-green-600 mb-1" />
          <div className="text-xl font-bold text-green-800">{vidaRestante !== null ? `${vidaRestante.toLocaleString()} h` : 'N/A'}</div>
          <div className="text-xs text-green-600">Vida útil restante</div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 text-center">
          <DollarSign size={18} className="mx-auto text-purple-600 mb-1" />
          <div className="text-xl font-bold text-purple-800">{activo.valor_adquisicion ? `$${Number(activo.valor_adquisicion).toLocaleString()}` : 'N/A'}</div>
          <div className="text-xs text-purple-600">Valor adquisición</div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-center">
          <Calendar size={18} className="mx-auto text-amber-600 mb-1" />
          <div className="text-xl font-bold text-amber-800">{activo.fecha_instalacion || 'N/A'}</div>
          <div className="text-xs text-amber-600">Instalación</div>
        </div>
      </div>

      {vidaPct !== null && (
        <div className="bg-white rounded-lg border p-3">
          <div className="flex justify-between text-sm mb-1">
            <span>Vida útil consumida</span>
            <span className={vidaPct > 80 ? 'text-red-600 font-bold' : vidaPct > 50 ? 'text-amber-600 font-bold' : 'text-green-600 font-bold'}>{vidaPct}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className={`h-2.5 rounded-full ${vidaPct > 80 ? 'bg-red-500' : vidaPct > 50 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${vidaPct}%` }} />
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b pb-1">
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-t whitespace-nowrap transition ${tab === t.key ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}>
            <t.icon size={15} />{t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'info' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border p-4 space-y-3">
            <h3 className="text-lg font-semibold flex items-center gap-2"><Wrench size={18} /> Datos Generales</h3>
            <InfoRow label="Código" value={activo.codigo} />
            <InfoRow label="Nombre" value={activo.nombre} />
            <InfoRow label="Marca" value={activo.marca} />
            <InfoRow label="Modelo" value={activo.modelo} />
            <InfoRow label="Serie" value={activo.serie} />
            <InfoRow label="Tipo" value={tipoConfig.label} />
            <InfoRow label="Categoría" value={activo.categoria} />
            <InfoRow label="Ubicación" value={activo.ubicacion} />
            <InfoRow label="Cliente" value={activo.cliente?.nombre} />
          </div>
          <div className="bg-white rounded-lg border p-4 space-y-3">
            <h3 className="text-lg font-semibold flex items-center gap-2"><Gauge size={18} /> Métricas</h3>
            <InfoRow label="Horómetro" value={`${activo.horometro?.toLocaleString()} h`} />
            <InfoRow label="Odómetro" value={`${activo.odometro?.toLocaleString()} km`} />
            <InfoRow label="Valor adquisición" value={activo.valor_adquisicion ? `$${Number(activo.valor_adquisicion).toLocaleString()}` : '-'} />
            <InfoRow label="Vida útil" value={activo.vida_util_horas ? `${activo.vida_util_horas.toLocaleString()} h` : '-'} />
            <InfoRow label="Instalación" value={activo.fecha_instalacion} />
            <InfoRow label="Garantía hasta" value={activo.fecha_garantia} />
          </div>
          {activo.observaciones && (
            <div className="md:col-span-2 bg-white rounded-lg border p-4">
              <h3 className="font-semibold mb-2">Observaciones</h3>
              <p className="text-sm text-gray-600 whitespace-pre-wrap">{activo.observaciones}</p>
            </div>
          )}
        </div>
      )}

      {tab === 'ficha' && (
        <div className="bg-white rounded-lg border p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Ficha Técnica — {tipoConfig.label}</h3>
            <PermisoGate permiso="activos:editar">
              <button onClick={saveSpecs} disabled={savingSpecs} className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm">
                <Save size={14} />{savingSpecs ? 'Guardando...' : 'Guardar'}
              </button>
            </PermisoGate>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tipoConfig.specs.map(spec => (
              <div key={spec}>
                <label className="text-sm text-gray-600 mb-1 block">{spec}</label>
                <input type="text" value={specs[spec] || ''} onChange={e => setSpecs(p => ({ ...p, [spec]: e.target.value }))}
                  className="w-full border rounded px-3 py-1.5 text-sm focus:ring-1 focus:ring-blue-500" placeholder={`Ingrese ${spec.toLowerCase()}`} />
              </div>
            ))}
          </div>
          {Object.keys(specs).filter(k => !tipoConfig.specs.includes(k) && specs[k]).length > 0 && (
            <>
              <h4 className="font-medium text-sm text-gray-600 mt-4">Especificaciones adicionales</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(specs).filter(([k]) => !tipoConfig.specs.includes(k)).map(([k, v]) => (
                  <div key={k} className="flex gap-2">
                    <input type="text" value={k} readOnly className="border rounded px-3 py-1.5 text-sm w-1/2 bg-gray-50" />
                    <input type="text" value={v} onChange={e => setSpecs(p => ({ ...p, [k]: e.target.value }))} className="border rounded px-3 py-1.5 text-sm w-1/2" />
                    <button onClick={() => setSpecs(p => { const c = { ...p }; delete c[k]; return c; })} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
                  </div>
                ))}
              </div>
            </>
          )}
          <div className="border-t pt-3">
            <button onClick={() => { const n = prompt('Nombre de la especificación:'); if (n) setSpecs(p => ({ ...p, [n]: '' })); }}
              className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"><Plus size={14} /> Agregar especificación personalizada</button>
          </div>
        </div>
      )}

      {tab === 'ots' && (
        <div className="bg-white rounded-lg border overflow-hidden">
          {ots.length === 0 ? (
            <div className="p-8 text-center text-gray-400"><FileText size={32} className="mx-auto mb-2" />Sin órdenes de trabajo para este equipo.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 text-left">
                  <th className="px-4 py-2 font-medium">Consecutivo</th>
                  <th className="px-4 py-2 font-medium">Tipo</th>
                  <th className="px-4 py-2 font-medium">Prioridad</th>
                  <th className="px-4 py-2 font-medium">Estado</th>
                  <th className="px-4 py-2 font-medium">Fecha prog.</th>
                  <th className="px-4 py-2 font-medium">Descripción</th>
                </tr></thead>
                <tbody className="divide-y">
                  {ots.map(ot => (
                    <tr key={ot.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2"><Link href={`/ordenes-trabajo`} className="text-blue-600 hover:underline">{ot.consecutivo}</Link></td>
                      <td className="px-4 py-2">{ot.tipo}</td>
                      <td className="px-4 py-2"><span className={`px-2 py-0.5 rounded text-xs ${ot.prioridad === 'urgente' ? 'bg-red-100 text-red-700' : ot.prioridad === 'alta' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'}`}>{ot.prioridad}</span></td>
                      <td className="px-4 py-2"><span className={`px-2 py-0.5 rounded text-xs ${ot.estado === 'cerrada' ? 'bg-green-100 text-green-700' : ot.estado === 'abierta' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>{ot.estado}</span></td>
                      <td className="px-4 py-2">{ot.fecha_programada?.slice(0, 10) || '-'}</td>
                      <td className="px-4 py-2 max-w-xs truncate">{ot.descripcion || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'pm' && (
        <div className="bg-white rounded-lg border overflow-hidden">
          {planesPM.length === 0 ? (
            <div className="p-8 text-center text-gray-400"><Calendar size={32} className="mx-auto mb-2" />Sin planes de mantenimiento para este equipo.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 text-left">
                  <th className="px-4 py-2 font-medium">Código</th>
                  <th className="px-4 py-2 font-medium">Plan</th>
                  <th className="px-4 py-2 font-medium">Frecuencia</th>
                  <th className="px-4 py-2 font-medium">Último horóm.</th>
                  <th className="px-4 py-2 font-medium">Próxima ejec.</th>
                  <th className="px-4 py-2 font-medium">Estado</th>
                </tr></thead>
                <tbody className="divide-y">
                  {planesPM.map(p => {
                    const horasRestantes = p.frecuencia_horas && p.ultimo_horometro ? (p.ultimo_horometro + p.frecuencia_horas) - activo.horometro : null;
                    return (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2 font-mono text-xs">{p.codigo || '-'}</td>
                        <td className="px-4 py-2 font-medium">{p.nombre}</td>
                        <td className="px-4 py-2">{p.frecuencia_horas ? `${p.frecuencia_horas} h` : '-'}</td>
                        <td className="px-4 py-2">{p.ultimo_horometro ? `${p.ultimo_horometro.toLocaleString()} h` : '-'}</td>
                        <td className="px-4 py-2">{p.proxima_ejecucion?.slice(0, 10) || '-'}</td>
                        <td className="px-4 py-2">
                          {horasRestantes !== null ? (
                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${horasRestantes <= 0 ? 'bg-red-100 text-red-700' : horasRestantes <= 50 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                              {horasRestantes <= 0 ? 'Vencido' : `${horasRestantes} h restantes`}
                            </span>
                          ) : <span className="text-gray-400">-</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'horometro' && (
        <div className="bg-white rounded-lg border overflow-hidden">
          {lecturas.length === 0 ? (
            <div className="p-8 text-center text-gray-400"><Gauge size={32} className="mx-auto mb-2" />Sin lecturas de horómetro.<br />
              <Link href="/horometro" className="text-blue-600 hover:underline text-sm mt-2 inline-block">Registrar lectura →</Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 text-left">
                  <th className="px-4 py-2 font-medium">Fecha</th>
                  <th className="px-4 py-2 font-medium text-right">Horas anterior</th>
                  <th className="px-4 py-2 font-medium text-right">Horas actual</th>
                  <th className="px-4 py-2 font-medium text-right">Prom. diario</th>
                  <th className="px-4 py-2 font-medium">Observaciones</th>
                </tr></thead>
                <tbody className="divide-y">
                  {lecturas.map(l => (
                    <tr key={l.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2">{l.fecha_lectura?.slice(0, 10)}</td>
                      <td className="px-4 py-2 text-right">{l.horas_anteriores?.toLocaleString()} h</td>
                      <td className="px-4 py-2 text-right font-medium">{l.horas_actuales?.toLocaleString()} h</td>
                      <td className="px-4 py-2 text-right">
                        <span className={`px-2 py-0.5 rounded text-xs ${Number(l.promedio_diario) > 16 ? 'bg-red-100 text-red-700' : Number(l.promedio_diario) > 10 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                          {Number(l.promedio_diario).toFixed(1)} h/d
                        </span>
                      </td>
                      <td className="px-4 py-2 text-gray-500 max-w-xs truncate">{l.observaciones || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'inspecciones' && (
        <div className="bg-white rounded-lg border overflow-hidden">
          {inspecciones.length === 0 ? (
            <div className="p-8 text-center text-gray-400"><Camera size={32} className="mx-auto mb-2" />Sin inspecciones para este equipo.<br />
              <Link href="/inspecciones" className="text-blue-600 hover:underline text-sm mt-2 inline-block">Crear inspección →</Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 text-left">
                  <th className="px-4 py-2 font-medium">Consecutivo</th>
                  <th className="px-4 py-2 font-medium">Fecha</th>
                  <th className="px-4 py-2 font-medium">Inspector</th>
                  <th className="px-4 py-2 font-medium">Calificación</th>
                  <th className="px-4 py-2 font-medium">Estado</th>
                </tr></thead>
                <tbody className="divide-y">
                  {inspecciones.map(i => (
                    <tr key={i.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => window.location.href = `/inspecciones/${i.id}`}>
                      <td className="px-4 py-2 text-blue-600">{i.consecutivo}</td>
                      <td className="px-4 py-2">{i.fecha_inspeccion?.slice(0, 10)}</td>
                      <td className="px-4 py-2">{i.inspector}</td>
                      <td className="px-4 py-2">
                        {i.calificacion_global !== null ? (
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${i.calificacion_global >= 80 ? 'bg-green-100 text-green-700' : i.calificacion_global >= 50 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                            {i.calificacion_global}%
                          </span>
                        ) : '-'}
                      </td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-0.5 rounded text-xs ${i.estado === 'completada' ? 'bg-green-100 text-green-700' : i.estado === 'borrador' ? 'bg-gray-100 text-gray-700' : 'bg-blue-100 text-blue-700'}`}>{i.estado}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'repuestos' && (
        <div className="space-y-4">
          {repuestosConsumo.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
                <DollarSign size={18} className="mx-auto text-blue-600 mb-1" />
                <div className="text-xl font-bold text-blue-800">${totalConsumo.toLocaleString('es-CO')}</div>
                <div className="text-xs text-blue-600">Consumo total</div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                <Package size={18} className="mx-auto text-green-600 mb-1" />
                <div className="text-xl font-bold text-green-800">{repuestosConsumo.length}</div>
                <div className="text-xs text-green-600">Items registrados</div>
              </div>
            </div>
          )}
          <div className="bg-white rounded-lg border overflow-hidden">
            {repuestosConsumo.length === 0 ? (
              <div className="p-8 text-center text-gray-400"><Package size={32} className="mx-auto mb-2" />Sin consumo de repuestos registrado.<br />
                <Link href="/consumo-repuestos" className="text-blue-600 hover:underline text-sm mt-2 inline-block">Ver histórico general →</Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="bg-gray-50 text-left">
                    <th className="px-4 py-2 font-medium">Referencia</th>
                    <th className="px-4 py-2 font-medium">Descripción</th>
                    <th className="px-4 py-2 font-medium text-right">Cantidad</th>
                    <th className="px-4 py-2 font-medium text-right">Costo Unit.</th>
                    <th className="px-4 py-2 font-medium text-right">Subtotal</th>
                    <th className="px-4 py-2 font-medium text-center">Todo Costo</th>
                  </tr></thead>
                  <tbody className="divide-y">
                    {repuestosConsumo.map((r, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-4 py-2">
                          <span className="font-mono text-blue-600 text-xs">{r.os_consecutivo || r.ot_consecutivo || '-'}</span>
                          <div className="text-[10px] text-gray-400">{r.os_fecha?.slice(0, 10) || r.ot_fecha?.slice(0, 10) || ''}</div>
                        </td>
                        <td className="px-4 py-2">{r.descripcion}</td>
                        <td className="px-4 py-2 text-right">{r.cantidad}</td>
                        <td className="px-4 py-2 text-right text-xs">${Number(r.costo_unitario).toLocaleString('es-CO')}</td>
                        <td className="px-4 py-2 text-right font-medium">${Number(r.subtotal || r.cantidad * r.costo_unitario).toLocaleString('es-CO')}</td>
                        <td className="px-4 py-2 text-center">{r.todo_costo ? <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] text-amber-700">Sí</span> : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td colSpan={4} className="px-4 py-2 text-right text-sm font-semibold">Total:</td>
                      <td className="px-4 py-2 text-right font-bold text-blue-600">${totalConsumo.toLocaleString('es-CO')}</td>
                      <td />
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex justify-between text-sm py-1 border-b border-gray-100 last:border-0">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-right">{value || '-'}</span>
    </div>
  );
}
