'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import {
  ArrowLeft, Camera, Mic, MicOff, Save, CheckCircle,
  AlertTriangle, XCircle, MinusCircle,
  DollarSign, Wrench, ChevronDown, ChevronUp, Trash2,
} from 'lucide-react';
import PermisoGate from '@/components/permiso-gate';

interface Detalle {
  id?: string;
  categoria: string;
  punto_inspeccion: string;
  estado: string;
  observacion: string;
  foto_url: string | null;
  requiere_accion: boolean;
  accion_recomendada: string;
  orden: number;
}

interface Inspeccion {
  id: string;
  consecutivo: string;
  activo?: { id: string; nombre: string; codigo?: string };
  cliente?: { id: string; nombre: string };
  fecha_inspeccion: string;
  horas_equipo: number | null;
  inspector: string;
  estado: string;
  estado_general: string | null;
  calificacion_global: number | null;
  cotizacion_id: string | null;
  ot_id: string | null;
  detalles?: Detalle[];
}

const CATEGORIAS = [
  'Motor Diésel', 'Sistema Hidráulico', 'Orugas / Cadenas', 'Rotor / Tambor',
  'Sistema de Irrigación', 'Cabina / Controles', 'Sistema Eléctrico',
  'Sistema de Enfriamiento', 'Estructura / Chasis', 'Barredoras de Paso',
  'Lubricación General', 'Seguridad / Protecciones',
];

const ESTADOS_PUNTO = [
  { value: 'bueno', label: 'Bueno', color: 'bg-green-100 text-green-800' },
  { value: 'regular', label: 'Regular', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'malo', label: 'Malo', color: 'bg-orange-100 text-orange-800' },
  { value: 'critico', label: 'Crítico', color: 'bg-red-100 text-red-800' },
  { value: 'na', label: 'N/A', color: 'bg-gray-100 text-gray-600' },
];

const PUNTOS: Record<string, string[]> = {
  'Motor Diésel': ['Estado general del motor','Nivel de aceite','Filtros de aire','Filtros de combustible','Correas/bandas','Fugas','Humo de escape','Ruidos anormales','Temperatura','Estado del turbo'],
  'Sistema Hidráulico': ['Nivel de aceite hidráulico','Mangueras','Cilindros','Fugas en conexiones','Presión del sistema','Filtros hidráulicos','Temperatura del aceite','Bombas','Válvulas de control'],
  'Orugas / Cadenas': ['Tensión de cadenas','Desgaste de zapatas','Rodillos inferiores','Rodillos superiores','Ruedas guía','Sprockets','Alineación','Lubricación de pines'],
  'Rotor / Tambor': ['Dientes/paletas','Desgaste de dientes','Fijación de dientes','Eje del rotor','Rodamientos','Vibración','Balance','Protecciones'],
  'Sistema de Irrigación': ['Bomba de agua','Boquillas de aspersión','Mangueras y conexiones','Tanque de agua','Filtro de agua','Control de flujo','Electroválvulas'],
  'Cabina / Controles': ['Asiento','Visibilidad','Panel de instrumentos','Controles de operación','Aire acondicionado','Comunicación','Cinturón','Puertas','Iluminación interior'],
  'Sistema Eléctrico': ['Baterías','Alternador/carga','Cableado','Luces de trabajo','Luces de tránsito','Alarma de retroceso','Sensores','Sistema de arranque','Fusibles y relés'],
  'Sistema de Enfriamiento': ['Radiador','Nivel de refrigerante','Mangueras','Ventilador','Termostato','Enfriador de aceite','Limpieza panales'],
  'Estructura / Chasis': ['Estado general','Soldaduras','Guardas y protecciones','Puntos de anclaje','Pintura/corrosión','Pernos y tuercas'],
  'Barredoras de Paso': ['Cerdas/escobillas','Motor de accionamiento','Ajuste de altura','Desgaste general','Suspensión'],
  'Lubricación General': ['Puntos de engrase','Lubricación centralizada','Niveles de grasa','Estado de graseras'],
  'Seguridad / Protecciones': ['Extintor','Botiquín','Señalización','Parada de emergencia','Protecciones móviles','Kit antiderrame'],
};

export default function InspeccionDetallePage({ id }: { id: string }) {
  const router = useRouter();
  const [inspeccion, setInspeccion] = useState<Inspeccion | null>(null);
  const [detalles, setDetalles] = useState<Detalle[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [openCats, setOpenCats] = useState<Record<string, boolean>>({});
  const [activeVoiceIdx, setActiveVoiceIdx] = useState<number | null>(null);
  const recognitionRef = useRef<any>(null);

  const fetchInspeccion = useCallback(async () => {
    try {
      const res = await api.get(`/inspecciones/${id}`);
      setInspeccion(res.data);
      if (res.data.detalles?.length > 0) {
        setDetalles(res.data.detalles.sort((a: Detalle, b: Detalle) => a.orden - b.orden));
      } else {
        const tpl: Detalle[] = [];
        let ord = 0;
        for (const cat of CATEGORIAS) {
          for (const punto of (PUNTOS[cat] || [])) {
            tpl.push({ categoria: cat, punto_inspeccion: punto, estado: 'bueno', observacion: '', foto_url: null, requiere_accion: false, accion_recomendada: '', orden: ord++ });
          }
        }
        setDetalles(tpl);
        const cats: Record<string, boolean> = {};
        CATEGORIAS.forEach(c => cats[c] = true);
        setOpenCats(cats);
      }
    } catch { alert('Error al cargar la inspección'); }
    finally { setLoading(false); }
  }, [id]);

  useEffect(() => { fetchInspeccion(); }, [fetchInspeccion]);

  function updateDetalle(idx: number, field: keyof Detalle, value: any) {
    setDetalles(prev => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], [field]: value };
      if (field === 'estado' && (value === 'malo' || value === 'critico')) copy[idx].requiere_accion = true;
      return copy;
    });
  }

  function handlePhoto(idx: number, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { alert('Max 2 MB'); return; }
    const reader = new FileReader();
    reader.onload = () => updateDetalle(idx, 'foto_url', reader.result as string);
    reader.readAsDataURL(file);
  }

  function startVoice(idx: number, field: 'observacion' | 'accion_recomendada') {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) { alert('Voz no disponible'); return; }
    if (activeVoiceIdx !== null) stopVoice();
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = 'es-CO'; rec.continuous = true; rec.interimResults = true;
    let final = detalles[idx][field] || '';
    rec.onresult = (ev: any) => {
      let interim = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) final += (final ? ' ' : '') + ev.results[i][0].transcript;
        else interim += ev.results[i][0].transcript;
      }
      updateDetalle(idx, field, final + (interim ? ' ' + interim : ''));
    };
    rec.onerror = () => setActiveVoiceIdx(null);
    rec.onend = () => setActiveVoiceIdx(null);
    rec.start();
    recognitionRef.current = rec;
    setActiveVoiceIdx(idx);
  }

  function stopVoice() { recognitionRef.current?.stop(); recognitionRef.current = null; setActiveVoiceIdx(null); }

  async function saveDetalles() {
    if (!inspeccion) return;
    setSaving(true);
    try {
      for (const d of detalles) {
        if (d.id) continue;
        await api.post(`/inspecciones/${inspeccion.id}/detalle`, {
          categoria: d.categoria, punto_inspeccion: d.punto_inspeccion, estado: d.estado,
          observacion: d.observacion || null, foto_url: d.foto_url || null,
          requiere_accion: d.requiere_accion, accion_recomendada: d.accion_recomendada || null, orden: d.orden,
        });
      }
      const total = detalles.length;
      const na = detalles.filter(d => d.estado === 'na').length;
      const evaluados = total - na;
      const buenos = detalles.filter(d => d.estado === 'bueno').length;
      const regulares = detalles.filter(d => d.estado === 'regular').length;
      const malos = detalles.filter(d => d.estado === 'malo').length;
      const criticos = detalles.filter(d => d.estado === 'critico').length;
      const cal = evaluados > 0 ? Math.round(((buenos * 100 + regulares * 60 + malos * 30) / (evaluados * 100)) * 100) : null;
      let gen = 'bueno';
      if (criticos > 0) gen = 'critico'; else if (malos > 0) gen = 'malo'; else if (regulares > 2) gen = 'regular';
      await api.put(`/inspecciones/${inspeccion.id}/estado`, { estado: 'completada', estado_general: gen, calificacion_global: cal });
      alert('Inspección guardada');
      fetchInspeccion();
    } catch { alert('Error al guardar'); }
    finally { setSaving(false); }
  }

  const detallesByCat = detalles.reduce<Record<string, { items: Detalle[]; indices: number[] }>>((acc, d, i) => {
    if (!acc[d.categoria]) acc[d.categoria] = { items: [], indices: [] };
    acc[d.categoria].items.push(d);
    acc[d.categoria].indices.push(i);
    return acc;
  }, {});

  const resumen = {
    total: detalles.length, buenos: detalles.filter(d => d.estado === 'bueno').length,
    regulares: detalles.filter(d => d.estado === 'regular').length, malos: detalles.filter(d => d.estado === 'malo').length,
    criticos: detalles.filter(d => d.estado === 'critico').length, acciones: detalles.filter(d => d.requiere_accion).length,
    fotos: detalles.filter(d => d.foto_url).length,
  };

  if (loading) return <div className="p-6 text-center text-gray-500">Cargando inspección...</div>;
  if (!inspeccion) return <div className="p-6 text-center text-red-600">No encontrada</div>;
  const isEditable = inspeccion.estado === 'borrador' || inspeccion.estado === 'completada';

  return (
    <div className="p-3 sm:p-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/inspecciones')} className="p-2 hover:bg-gray-100 rounded"><ArrowLeft size={20} /></button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">{inspeccion.consecutivo}</h1>
            <p className="text-sm text-gray-500">{inspeccion.activo?.codigo} — {inspeccion.activo?.nombre}{inspeccion.cliente ? ` · ${inspeccion.cliente.nombre}` : ''}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {isEditable && <button onClick={saveDetalles} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm"><Save size={16} />{saving ? 'Guardando...' : 'Guardar'}</button>}
          <PermisoGate permiso="inspecciones:crear">
            {inspeccion.estado === 'completada' && !inspeccion.cotizacion_id && (
              <button onClick={async () => { if (confirm('¿Convertir a cotización?')) { try { await api.post(`/inspecciones/${inspeccion.id}/convertir-cotizacion`); fetchInspeccion(); } catch { alert('Error'); } }}} className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 text-sm"><DollarSign size={16} />Cotización</button>
            )}
          </PermisoGate>
          <PermisoGate permiso="ordenes-trabajo:crear">
            {(inspeccion.estado === 'cotizada' || inspeccion.estado === 'completada') && !inspeccion.ot_id && (
              <button onClick={async () => { if (confirm('¿Crear OT?')) { try { await api.post(`/inspecciones/${inspeccion.id}/convertir-ot`); fetchInspeccion(); } catch { alert('Error'); } }}} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"><Wrench size={16} />Crear OT</button>
            )}
          </PermisoGate>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
        {[
          { n: resumen.total, l: 'Puntos', c: '' },
          { n: resumen.buenos, l: 'Buenos', c: 'bg-green-50 border-green-200 text-green-700' },
          { n: resumen.regulares, l: 'Regulares', c: 'bg-yellow-50 border-yellow-200 text-yellow-700' },
          { n: resumen.malos, l: 'Malos', c: 'bg-orange-50 border-orange-200 text-orange-700' },
          { n: resumen.criticos, l: 'Críticos', c: 'bg-red-50 border-red-200 text-red-700' },
          { n: resumen.acciones, l: 'Acciones', c: 'bg-blue-50 border-blue-200 text-blue-700' },
          { n: resumen.fotos, l: 'Fotos', c: 'bg-purple-50 border-purple-200 text-purple-700' },
        ].map(s => (
          <div key={s.l} className={`p-3 rounded-lg border text-center ${s.c || 'bg-white'}`}>
            <div className="text-2xl font-bold">{s.n}</div>
            <div className="text-xs">{s.l}</div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="space-y-3">
        {Object.entries(detallesByCat).map(([cat, { items, indices }]) => {
          const catMalos = items.filter(d => d.estado === 'malo' || d.estado === 'critico').length;
          const isOpen = openCats[cat] ?? false;
          return (
            <div key={cat} className="bg-white rounded-lg border overflow-hidden">
              <button onClick={() => setOpenCats(p => ({ ...p, [cat]: !p[cat] }))} className="w-full flex items-center justify-between p-3 sm:p-4 hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <span className="font-semibold">{cat}</span>
                  <span className="text-xs text-gray-500">{items.length} pts</span>
                  {catMalos > 0 && <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs">{catMalos} atención</span>}
                </div>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {isOpen && (
                <div className="border-t divide-y">
                  {items.map((d, li) => {
                    const gi = indices[li];
                    return (
                      <div key={gi} className="p-3 sm:p-4 space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                          <span className="font-medium text-sm flex-1">{d.punto_inspeccion}</span>
                          <div className="flex gap-1 flex-wrap">
                            {ESTADOS_PUNTO.map(ep => (
                              <button key={ep.value} onClick={() => isEditable && updateDetalle(gi, 'estado', ep.value)}
                                className={`px-2 py-1 rounded text-xs font-medium transition ${d.estado === ep.value ? ep.color + ' ring-2 ring-offset-1 ring-blue-400' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'} ${!isEditable ? 'cursor-not-allowed' : ''}`}>
                                {ep.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2 items-start">
                          <textarea value={d.observacion} onChange={e => isEditable && updateDetalle(gi, 'observacion', e.target.value)} placeholder="Observación..." rows={1} disabled={!isEditable} className="flex-1 border rounded px-3 py-1.5 text-sm resize-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-50" />
                          {isEditable && (
                            <button onClick={() => activeVoiceIdx === gi ? stopVoice() : startVoice(gi, 'observacion')}
                              className={`p-2 rounded-lg ${activeVoiceIdx === gi ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                              {activeVoiceIdx === gi ? <MicOff size={16} /> : <Mic size={16} />}
                            </button>
                          )}
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                          <label className={`flex items-center gap-1 px-3 py-1.5 border rounded text-sm cursor-pointer hover:bg-gray-50 ${d.foto_url ? 'border-blue-300 bg-blue-50' : ''}`}>
                            <Camera size={14} /><span>{d.foto_url ? 'Foto OK' : 'Foto'}</span>
                            <input type="file" accept="image/*" capture="environment" onChange={e => handlePhoto(gi, e)} className="hidden" disabled={!isEditable} />
                          </label>
                          {d.foto_url && (
                            <div className="relative w-16 h-16 rounded overflow-hidden border">
                              <img src={d.foto_url} alt="" className="w-full h-full object-cover" />
                              {isEditable && <button onClick={() => updateDetalle(gi, 'foto_url', null)} className="absolute top-0 right-0 bg-red-500 text-white rounded-bl p-0.5"><Trash2 size={10} /></button>}
                            </div>
                          )}
                          <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="checkbox" checked={d.requiere_accion} onChange={e => isEditable && updateDetalle(gi, 'requiere_accion', e.target.checked)} disabled={!isEditable} className="rounded" />
                            <span className={d.requiere_accion ? 'text-red-600 font-medium' : 'text-gray-600'}>Requiere acción</span>
                          </label>
                        </div>
                        {d.requiere_accion && (
                          <div className="flex gap-2 items-start">
                            <textarea value={d.accion_recomendada} onChange={e => isEditable && updateDetalle(gi, 'accion_recomendada', e.target.value)} placeholder="Acción recomendada..." rows={1} disabled={!isEditable} className="flex-1 border border-red-200 bg-red-50 rounded px-3 py-1.5 text-sm resize-none" />
                            {isEditable && (
                              <button onClick={() => activeVoiceIdx === gi ? stopVoice() : startVoice(gi, 'accion_recomendada')}
                                className={`p-2 rounded-lg ${activeVoiceIdx === gi ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                                {activeVoiceIdx === gi ? <MicOff size={16} /> : <Mic size={16} />}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {isEditable && (
        <div className="fixed bottom-0 left-0 right-0 p-3 bg-white border-t shadow-lg sm:hidden z-50">
          <button onClick={saveDetalles} disabled={saving} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg disabled:opacity-50 font-medium">
            <Save size={18} />{saving ? 'Guardando...' : `Guardar (${resumen.total} pts)`}
          </button>
        </div>
      )}
    </div>
  );
}
