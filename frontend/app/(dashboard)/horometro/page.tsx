'use client';

import { useEffect, useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

interface Cliente { id: string; nombre: string }
interface Activo { id: string; codigo: string; nombre: string; horometro: number; cliente_id: string; cliente?: Cliente }
interface Lectura {
  id: string; activo_id: string; horas_actuales: number; horas_anteriores: number;
  fecha_lectura: string; fecha_anterior: string | null; promedio_diario: number | null;
  observaciones: string | null; registrado_por: string | null;
  activo?: Activo; cliente?: Cliente;
}
interface Resumen {
  activo_id: string; equipo: string; cliente: string | null;
  horas_actuales: number; ultima_lectura: string; promedio_diario: number; total_lecturas: number;
}

export default function HorometroPage() {
  const [data, setData] = useState<Lectura[]>([]);
  const [resumen, setResumen] = useState<Resumen[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'resumen' | 'lecturas'>('resumen');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ equipo: '', cliente: '' });

  const [showModal, setShowModal] = useState(false);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [activos, setActivos] = useState<Activo[]>([]);
  const [selCliente, setSelCliente] = useState('');
  const [selActivo, setSelActivo] = useState('');
  const [horas, setHoras] = useState('');
  const [fechaLectura, setFechaLectura] = useState('');
  const [obs, setObs] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [activoInfo, setActivoInfo] = useState<Activo | null>(null);

  const { t } = useTranslation();
  useEffect(() => {
    setFechaLectura(new Date().toISOString().slice(0, 16));
    Promise.all([
      api.get('/horometro').then(r => setData(r.data)),
      api.get('/horometro/resumen').then(r => setResumen(r.data)),
    ]).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const openModal = () => {
    setShowModal(true);
    setSelCliente(''); setSelActivo(''); setHoras(''); setObs(''); setError('');
    setFechaLectura(new Date().toISOString().slice(0, 16));
    setActivoInfo(null);
    if (clientes.length === 0) api.get('/clientes').then(r => setClientes(r.data)).catch(() => {});
  };

  useEffect(() => {
    if (selCliente) {
      api.get('/activos?cliente_id=' + selCliente).then(r => setActivos(r.data)).catch(() => {});
      setSelActivo(''); setActivoInfo(null);
    }
  }, [selCliente]);

  useEffect(() => {
    if (selActivo) {
      const a = activos.find(x => x.id === selActivo);
      setActivoInfo(a || null);
    }
  }, [selActivo, activos]);

  const promPreview = useMemo(() => {
    if (!activoInfo || !horas) return null;
    const h = Number(horas);
    const prev = activoInfo.horometro || 0;
    if (h < prev) return { valid: false, msg: `No puede ser menor a ${prev}h` };
    const diff = h - prev;
    const days = 1;
    const prom = diff / days;
    return { valid: prom <= 20, prom: prom.toFixed(1), diff };
  }, [horas, activoInfo]);

  const handleSave = async () => {
    if (!selActivo || !horas) { setError('Seleccione equipo e ingrese horas'); return; }
    setSaving(true); setError('');
    try {
      await api.post('/horometro', {
        activo_id: selActivo,
        cliente_id: selCliente || undefined,
        horas_actuales: Number(horas),
        fecha_lectura: new Date(fechaLectura).toISOString(),
        observaciones: obs || undefined,
      });
      setShowModal(false);
      setLoading(true);
      await Promise.all([
        api.get('/horometro').then(r => setData(r.data)),
        api.get('/horometro/resumen').then(r => setResumen(r.data)),
      ]);
    } catch (e: any) {
      setError(e.response?.data?.message || 'Error al registrar lectura');
    } finally { setSaving(false); setLoading(false); }
  };

  const filteredResumen = useMemo(() => resumen.filter(r => {
    if (filters.equipo && !r.equipo.toLowerCase().includes(filters.equipo.toLowerCase())) return false;
    if (filters.cliente && !(r.cliente || '').toLowerCase().includes(filters.cliente.toLowerCase())) return false;
    return true;
  }), [resumen, filters]);

  const filteredLecturas = useMemo(() => data.filter(r => {
    if (filters.equipo && !(r.activo?.nombre || '').toLowerCase().includes(filters.equipo.toLowerCase())) return false;
    if (filters.cliente && !(r.cliente?.nombre || '').toLowerCase().includes(filters.cliente.toLowerCase())) return false;
    return true;
  }), [data, filters]);

  const totalEquipos = resumen.length;
  const totalLecturas = data.length;
  const promFlota = resumen.length > 0 ? (resumen.reduce((s, r) => s + Number(r.promedio_diario || 0), 0) / resumen.length).toFixed(1) : '0';

  const exportCsv = () => {
    if (tab === 'resumen') {
      const header = 'Equipo,Cliente,Horas Actuales,Última Lectura,Prom. Diario,Lecturas\n';
      const rows = filteredResumen.map(r =>
        `"${r.equipo}","${r.cliente || ''}",${Number(r.horas_actuales)},"${r.ultima_lectura ? new Date(r.ultima_lectura).toLocaleDateString('es-CO') : ''}",${Number(r.promedio_diario || 0).toFixed(1)},${r.total_lecturas}`
      ).join('\n');
      const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `horometro-resumen-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
    } else {
      const header = 'Equipo,Cliente,Horas Actuales,Horas Anteriores,Fecha,Prom. Diario,Observaciones\n';
      const rows = filteredLecturas.map(r =>
        `"${r.activo?.nombre || ''}","${r.cliente?.nombre || ''}",${Number(r.horas_actuales)},${Number(r.horas_anteriores)},"${new Date(r.fecha_lectura).toLocaleDateString('es-CO')}",${Number(r.promedio_diario || 0).toFixed(1)},"${(r.observaciones || '').replace(/"/g, '""')}"`
      ).join('\n');
      const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `horometro-lecturas-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
    }
  };

  const promBadge = (v: number | null) => {
    if (v == null) return <span className="text-slate-400">-</span>;
    const n = Number(v);
    if (n > 16) return <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">{n.toFixed(1)} h/d</span>;
    if (n > 10) return <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">{n.toFixed(1)} h/d</span>;
    return <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">{n.toFixed(1)} h/d</span>;
  };

  return (
    <PermisoGate permiso="horometro:ver">
    <div>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Horómetro — Horas de Funcionamiento</h1>
        <div className="flex gap-2">
          <button onClick={exportCsv} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-1.5 text-sm font-medium text-green-700 hover:bg-green-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            CSV
          </button>
          <button onClick={() => setShowFilters(!showFilters)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">{showFilters ? 'Ocultar filtros' : 'Filtros'}</button>
          <PermisoGate permiso="horometro:crear"><button onClick={openModal} className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700">+ Registrar Lectura</button></PermisoGate>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Equipos</p><p className="text-2xl font-bold text-slate-900">{totalEquipos}</p></div>
        <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Lecturas Totales</p><p className="text-2xl font-bold text-blue-700">{totalLecturas}</p></div>
        <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Prom. Flota</p><p className="text-2xl font-bold text-amber-600">{promFlota} h/d</p></div>
        <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Máx. Permitido</p><p className="text-2xl font-bold text-red-600">20 h/d</p></div>
      </div>

      {showFilters && (
        <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input placeholder="Buscar equipo..." value={filters.equipo} onChange={e => setFilters({ ...filters, equipo: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
          <input placeholder="Buscar cliente..." value={filters.cliente} onChange={e => setFilters({ ...filters, cliente: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
        </div>
      )}

      {resumen.length > 0 && (
        <div className="mb-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Horas Actuales por Equipo</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={resumen.slice(0, 15).map(r => ({ name: r.equipo.length > 20 ? r.equipo.slice(0, 18) + '…' : r.equipo, horas: Number(r.horas_actuales) }))} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="name" type="category" width={130} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v) => [`${Number(v).toLocaleString()} h`, 'Horómetro']} />
                  <Bar dataKey="horas" radius={[0, 4, 4, 0]}>
                    {resumen.slice(0, 15).map((_, i) => (
                      <Cell key={i} fill={['#3b82f6', '#6366f1', '#8b5cf6', '#0ea5e9', '#14b8a6', '#10b981'][i % 6]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Promedio Diario por Equipo (h/d)</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={resumen.slice(0, 15).map(r => ({ name: r.equipo.length > 20 ? r.equipo.slice(0, 18) + '…' : r.equipo, prom: Number(r.promedio_diario || 0) }))} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" domain={[0, 20]} tick={{ fontSize: 11 }} />
                  <YAxis dataKey="name" type="category" width={130} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v) => [`${Number(v).toFixed(1)} h/d`, 'Promedio']} />
                  <Bar dataKey="prom" radius={[0, 4, 4, 0]}>
                    {resumen.slice(0, 15).map((r, i) => {
                      const v = Number(r.promedio_diario || 0);
                      return <Cell key={i} fill={v > 16 ? '#ef4444' : v > 10 ? '#f59e0b' : '#22c55e'} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      <div className="mb-4 flex gap-2 border-b border-slate-200">
        {(['resumen', 'lecturas'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${tab === t ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>{t === 'resumen' ? 'Resumen por Equipo' : 'Historial de Lecturas'}</button>
        ))}
      </div>

      {tab === 'resumen' && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-[800px] w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-slate-500 text-xs uppercase">
                <th className="px-4 py-3">Equipo</th><th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3 text-right">Horas Actuales</th><th className="px-4 py-3">Última Lectura</th>
                <th className="px-4 py-3 text-center">Prom. Diario</th><th className="px-4 py-3 text-right">Lecturas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">{t('common.loading', 'Cargando...')}</td></tr>
              ) : filteredResumen.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">Sin registros</td></tr>
              ) : filteredResumen.map(r => (
                <tr key={r.activo_id} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium">{r.equipo}</td>
                  <td className="px-4 py-2">{r.cliente || '-'}</td>
                  <td className="px-4 py-2 text-right font-bold text-blue-700">{Number(r.horas_actuales).toLocaleString('es-CO')}h</td>
                  <td className="px-4 py-2">{r.ultima_lectura ? new Date(r.ultima_lectura).toLocaleDateString('es-CO') : '-'}</td>
                  <td className="px-4 py-2 text-center">{promBadge(r.promedio_diario)}</td>
                  <td className="px-4 py-2 text-right">{r.total_lecturas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'lecturas' && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-[900px] w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-slate-500 text-xs uppercase">
                <th className="px-4 py-3">Equipo</th><th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3 text-right">Horas</th><th className="px-4 py-3 text-right">Anterior</th>
                <th className="px-4 py-3">{t('common.date', t('common.date', 'Fecha'))}</th><th className="px-4 py-3 text-center">Prom/día</th>
                <th className="px-4 py-3">{t('common.notes', t('common.notes', 'Observaciones'))}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">{t('common.loading', 'Cargando...')}</td></tr>
              ) : filteredLecturas.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">Sin registros</td></tr>
              ) : filteredLecturas.map(r => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium">{r.activo?.nombre || '-'}</td>
                  <td className="px-4 py-2">{r.cliente?.nombre || '-'}</td>
                  <td className="px-4 py-2 text-right font-bold text-blue-700">{Number(r.horas_actuales).toLocaleString('es-CO')}h</td>
                  <td className="px-4 py-2 text-right text-slate-500">{Number(r.horas_anteriores).toLocaleString('es-CO')}h</td>
                  <td className="px-4 py-2">{new Date(r.fecha_lectura).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' })}</td>
                  <td className="px-4 py-2 text-center">{promBadge(r.promedio_diario)}</td>
                  <td className="px-4 py-2 text-slate-500 max-w-[200px] truncate">{r.observaciones || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold mb-4">Registrar Lectura de Horómetro</h2>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">1. Seleccionar Cliente</label>
                <select value={selCliente} onChange={e => setSelCliente(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                  <option value="">— Seleccionar —</option>
                  {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">2. Seleccionar Equipo</label>
                <select value={selActivo} onChange={e => setSelActivo(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" disabled={!selCliente}>
                  <option value="">— Seleccionar —</option>
                  {activos.map(a => <option key={a.id} value={a.id}>{a.codigo} — {a.nombre} ({a.horometro || 0}h)</option>)}
                </select>
              </div>

              {activoInfo && (
                <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm">
                  <p className="font-medium text-blue-800">{activoInfo.codigo} — {activoInfo.nombre}</p>
                  <p className="text-blue-600">Horómetro actual: <strong>{activoInfo.horometro || 0}h</strong></p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">3. Horas de Funcionamiento Actuales</label>
                <input type="number" step="0.01" min={activoInfo?.horometro || 0} value={horas} onChange={e => setHoras(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder={`Mínimo: ${activoInfo?.horometro || 0}h`} />
                {promPreview && !promPreview.valid && <p className="text-red-600 text-xs mt-1">{promPreview.msg || 'Promedio supera 20h/día'}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Fecha y Hora de Lectura</label>
                <input type="datetime-local" value={fechaLectura} onChange={e => setFechaLectura(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">{t('common.notes', 'Observaciones')}</label>
                <textarea value={obs} onChange={e => setObs(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" rows={2} />
              </div>

              {error && <p className="text-red-600 text-sm">{error}</p>}
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
              <button onClick={handleSave} disabled={saving || !selActivo || !horas} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">{saving ? t('common.saving', 'Guardando...') : 'Registrar'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
    </PermisoGate>
  );
}
