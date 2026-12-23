'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';

const COP = (n: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);

interface Cliente { id: string; nombre: string; nit: string }
interface Activo { id: string; nombre: string; modelo: string; serial: string; estado: string; ubicacion: string }
interface OT { id: string; consecutivo: string; tipo: string; estado: string; descripcion: string; fecha_programada: string; costo_mano_obra: number; costo_repuestos: number }
interface OS { id: string; consecutivo: string; tipo_servicio: string; estado: string; descripcion: string; fecha_inicio: string; costo_total: number }

export default function PortalClientePage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [selCliente, setSelCliente] = useState<string>('');
  const [tab, setTab] = useState<'equipos' | 'ot' | 'os'>('equipos');
  const [activos, setActivos] = useState<Activo[]>([]);
  const [ots, setOts] = useState<OT[]>([]);
  const [oss, setOss] = useState<OS[]>([]);

  useEffect(() => { api.get('/clientes').then(r => setClientes(r.data)).catch(() => {}); }, []);

  useEffect(() => {
    if (!selCliente) return;
    api.get('/activos').then(r => setActivos((r.data || []).filter((a: any) => a.cliente_id === selCliente))).catch(() => {});
    api.get('/ordenes-trabajo').then(r => setOts((r.data || []).filter((o: any) => o.cliente_id === selCliente))).catch(() => {});
    api.get('/ordenes-servicio').then(r => setOss((r.data || []).filter((o: any) => o.cliente_id === selCliente))).catch(() => {});
  }, [selCliente]);

  const cliente = clientes.find(c => c.id === selCliente);

  const colorEstado = (e: string) => {
    const c: Record<string, string> = { abierta: 'bg-blue-100 text-blue-700', en_proceso: 'bg-amber-100 text-amber-700', cerrada: 'bg-green-100 text-green-700', cancelada: 'bg-red-100 text-red-700', programada: 'bg-blue-100 text-blue-700', en_ejecucion: 'bg-amber-100 text-amber-700', completada: 'bg-green-100 text-green-700', facturada: 'bg-purple-100 text-purple-700', operativo: 'bg-green-100 text-green-700', en_mantenimiento: 'bg-amber-100 text-amber-700', fuera_servicio: 'bg-red-100 text-red-700' };
    return c[e] || 'bg-slate-100 text-slate-700';
  };

  return (
    <PermisoGate permiso="portal-cliente:ver">
    <div>
      <h1 className="mb-4 text-xl sm:text-2xl font-bold text-slate-900">Portal del Cliente</h1>

      <div className="mb-6">
        <label className="mb-1 block text-xs font-medium text-slate-600">Seleccionar Cliente</label>
        <select value={selCliente} onChange={e => setSelCliente(e.target.value)} className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="">-- Seleccione un cliente --</option>
          {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre} {c.nit ? `(${c.nit})` : ''}</option>)}
        </select>
      </div>

      {selCliente && cliente && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">Equipos</div>
              <div className="mt-1 text-2xl font-bold text-slate-800">{activos.length}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">OT Abiertas</div>
              <div className="mt-1 text-2xl font-bold text-blue-700">{ots.filter(o => o.estado === 'abierta' || o.estado === 'en_proceso').length}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">OS Activas</div>
              <div className="mt-1 text-2xl font-bold text-amber-700">{oss.filter(o => o.estado === 'programada' || o.estado === 'en_ejecucion').length}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">Costo Total OS</div>
              <div className="mt-1 text-2xl font-bold text-green-700">{COP(oss.reduce((s, o) => s + Number(o.costo_total || 0), 0))}</div>
            </div>
          </div>

          <div className="mb-4 flex gap-2">
            {(['equipos', 'ot', 'os'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === t ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                {t === 'equipos' ? 'Equipos' : t === 'ot' ? 'Ordenes de Trabajo' : 'Ordenes de Servicio'}
              </button>
            ))}
          </div>

          {tab === 'equipos' && (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                  <tr><th className="px-4 py-3">Equipo</th><th className="px-4 py-3">Modelo</th><th className="px-4 py-3">Serial</th><th className="px-4 py-3">Ubicacion</th><th className="px-4 py-3">Estado</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activos.map(a => (
                    <tr key={a.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium">{a.nombre}</td>
                      <td className="px-4 py-3">{a.modelo || '-'}</td>
                      <td className="px-4 py-3 font-mono text-xs">{a.serial || '-'}</td>
                      <td className="px-4 py-3">{a.ubicacion || '-'}</td>
                      <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colorEstado(a.estado)}`}>{a.estado}</span></td>
                    </tr>
                  ))}
                  {activos.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No hay equipos registrados</td></tr>}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'ot' && (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                  <tr><th className="px-4 py-3">Consec.</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Descripcion</th><th className="px-4 py-3">Fecha</th><th className="px-4 py-3 text-right">Costo Rep.</th><th className="px-4 py-3">Estado</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ots.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-mono font-medium">{o.consecutivo}</td>
                      <td className="px-4 py-3 capitalize">{o.tipo}</td>
                      <td className="px-4 py-3 max-w-xs truncate">{o.descripcion}</td>
                      <td className="px-4 py-3">{o.fecha_programada ? new Date(o.fecha_programada).toLocaleDateString() : '-'}</td>
                      <td className="px-4 py-3 text-right">{COP(Number(o.costo_repuestos || 0))}</td>
                      <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colorEstado(o.estado)}`}>{o.estado}</span></td>
                    </tr>
                  ))}
                  {ots.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">No hay ordenes de trabajo</td></tr>}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'os' && (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                  <tr><th className="px-4 py-3">Consec.</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Descripcion</th><th className="px-4 py-3">Fecha</th><th className="px-4 py-3 text-right">Costo Total</th><th className="px-4 py-3">Estado</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {oss.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-mono font-medium">{o.consecutivo}</td>
                      <td className="px-4 py-3 capitalize">{o.tipo_servicio}</td>
                      <td className="px-4 py-3 max-w-xs truncate">{o.descripcion}</td>
                      <td className="px-4 py-3">{o.fecha_inicio}</td>
                      <td className="px-4 py-3 text-right font-bold">{COP(Number(o.costo_total || 0))}</td>
                      <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colorEstado(o.estado)}`}>{o.estado}</span></td>
                    </tr>
                  ))}
                  {oss.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">No hay ordenes de servicio</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {!selCliente && (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <div className="text-4xl text-slate-300 mb-3">👤</div>
          <div className="text-slate-500">Seleccione un cliente para ver sus equipos, ordenes de trabajo y ordenes de servicio</div>
        </div>
      )}
    </div>
    </PermisoGate>
  );
}
