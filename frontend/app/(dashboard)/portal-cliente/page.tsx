'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useAuth } from '@/lib/auth';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

const fDate = (d: string | null) => d ? new Date(d).toLocaleDateString('es-CO') : '-';

interface Cliente { id: string; nombre: string; nit: string }
interface Activo { id: string; nombre: string; modelo: string; serial: string; estado: string; ubicacion: string }
interface OT { id: string; consecutivo: string; tipo: string; estado: string; descripcion: string; fecha_programada: string; costo_mano_obra: number; costo_repuestos: number }
interface OS { id: string; consecutivo: string; tipo_servicio: string; estado: string; descripcion: string; fecha_inicio: string; costo_total: number }
interface Cotizacion { id: string; consecutivo: string; fecha: string; vigencia: string; subtotal: number; iva: number; total: number; estado: string }
interface Factura { id: string; consecutivo: string; fecha: string; fecha_vencimiento: string; subtotal: number; total: number; saldo: number; estado: string }
interface Remision { id: string; consecutivo: string; fecha: string; fecha_entrega: string; guia_transporte: string; observaciones: string }
interface Inspeccion { id: string; consecutivo: string; fecha_inspeccion: string; tipo_inspeccion: string; calificacion_global: number; estado: string }

type Tab = 'equipos' | 'ot' | 'os' | 'cotizaciones' | 'facturas' | 'remisiones' | 'inspecciones';
const TABS: { key: Tab; label: string }[] = [
  { key: 'equipos', label: 'Equipos' },
  { key: 'ot', label: 'Ordenes de Trabajo' },
  { key: 'os', label: 'Ordenes de Servicio' },
  { key: 'cotizaciones', label: 'Cotizaciones' },
  { key: 'facturas', label: 'Facturas' },
  { key: 'remisiones', label: 'Remisiones' },
  { key: 'inspecciones', label: 'Inspecciones' },
];

export default function PortalClientePage() {
  const { fmt: COP } = useCurrency();
  const { user } = useAuth();
  const isCliente = !!user?.cliente_id;

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [selCliente, setSelCliente] = useState<string>('');
  const [tab, setTab] = useState<Tab>('equipos');
  const [activos, setActivos] = useState<Activo[]>([]);
  const [ots, setOts] = useState<OT[]>([]);
  const [oss, setOss] = useState<OS[]>([]);
  const [cotizaciones, setCotizaciones] = useState<Cotizacion[]>([]);
  const [facturas, setFacturas] = useState<Factura[]>([]);
  const [remisiones, setRemisiones] = useState<Remision[]>([]);
  const [inspecciones, setInspecciones] = useState<Inspeccion[]>([]);

  useEffect(() => {
    if (isCliente) {
      setSelCliente(user!.cliente_id!);
    } else {
      api.get('/clientes').then(r => setClientes(r.data)).catch(() => {});
    }
  }, [isCliente, user]);

  const { t } = useTranslation();

  const loadData = useCallback(async (clienteId: string) => {
    const filter = isCliente ? '' : `?cliente_id=${clienteId}`;
    try {
      const [aRes, otRes, osRes, cotRes, facRes, remRes, inspRes] = await Promise.all([
        api.get(`/activos`),
        api.get(`/ordenes-trabajo${filter}`),
        api.get(`/ordenes-servicio`),
        api.get(`/cotizaciones`),
        api.get(`/facturacion/facturas`),
        api.get(`/remisiones`),
        api.get(`/inspecciones`),
      ]);
      const cid = clienteId;
      setActivos(isCliente ? aRes.data : (aRes.data || []).filter((a: any) => a.cliente_id === cid));
      setOts(isCliente ? otRes.data : (otRes.data || []).filter((o: any) => o.cliente_id === cid));
      setOss(isCliente ? osRes.data : (osRes.data || []).filter((o: any) => o.cliente_id === cid));
      setCotizaciones(isCliente ? cotRes.data : (cotRes.data || []).filter((c: any) => c.cliente_id === cid));
      setFacturas(isCliente ? facRes.data : (facRes.data || []).filter((f: any) => f.cliente_id === cid));
      setRemisiones(isCliente ? remRes.data : (remRes.data || []).filter((r: any) => r.cliente_id === cid));
      setInspecciones(isCliente ? inspRes.data : (inspRes.data || []).filter((i: any) => i.cliente_id === cid));
    } catch { /* ignore */ }
  }, [isCliente]);

  useEffect(() => {
    if (selCliente) loadData(selCliente);
  }, [selCliente, loadData]);

  const cliente = isCliente ? { nombre: user?.nombre || '', nit: '' } : clientes.find(c => c.id === selCliente);

  const colorEstado = (e: string) => {
    const c: Record<string, string> = { abierta: 'bg-blue-100 text-blue-700', en_proceso: 'bg-amber-100 text-amber-700', cerrada: 'bg-green-100 text-green-700', cancelada: 'bg-red-100 text-red-700', programada: 'bg-blue-100 text-blue-700', en_ejecucion: 'bg-amber-100 text-amber-700', completada: 'bg-green-100 text-green-700', facturada: 'bg-purple-100 text-purple-700', operativo: 'bg-green-100 text-green-700', en_mantenimiento: 'bg-amber-100 text-amber-700', fuera_servicio: 'bg-red-100 text-red-700', borrador: 'bg-slate-100 text-slate-700', enviada: 'bg-blue-100 text-blue-700', aprobada: 'bg-green-100 text-green-700', rechazada: 'bg-red-100 text-red-700', pendiente: 'bg-amber-100 text-amber-700', pagada: 'bg-green-100 text-green-700', vencida: 'bg-red-100 text-red-700' };
    return c[e] || 'bg-slate-100 text-slate-700';
  };

  return (
    <PermisoGate permiso="portal-cliente:ver">
    <div>
      <h1 className="mb-4 text-xl sm:text-2xl font-bold text-slate-900">
        {isCliente ? 'Mi Portal' : 'Portal del Cliente'}
      </h1>

      {!isCliente && (
        <div className="mb-6">
          <label className="mb-1 block text-xs font-medium text-slate-600">Seleccionar Cliente</label>
          <select value={selCliente} onChange={e => setSelCliente(e.target.value)} className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm">
            <option value="">-- Seleccione un cliente --</option>
            {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre} {c.nit ? `(${c.nit})` : ''}</option>)}
          </select>
        </div>
      )}

      {selCliente && cliente && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-4 lg:grid-cols-7">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">Equipos</div>
              <div className="mt-1 text-2xl font-bold text-slate-800">{activos.length}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">OTs</div>
              <div className="mt-1 text-2xl font-bold text-blue-700">{ots.length}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">OS</div>
              <div className="mt-1 text-2xl font-bold text-amber-700">{oss.length}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">Cotizaciones</div>
              <div className="mt-1 text-2xl font-bold text-purple-700">{cotizaciones.length}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">Facturas</div>
              <div className="mt-1 text-2xl font-bold text-green-700">{facturas.length}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">Remisiones</div>
              <div className="mt-1 text-2xl font-bold text-cyan-700">{remisiones.length}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">Inspecciones</div>
              <div className="mt-1 text-2xl font-bold text-rose-700">{inspecciones.length}</div>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {TABS.map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === t.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
          {tab === 'equipos' && (
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">Equipo</th><th className="px-4 py-3">Modelo</th><th className="px-4 py-3">Serial</th><th className="px-4 py-3">Ubicacion</th><th className="px-4 py-3">{t('common.status', t('common.status', 'Estado'))}</th></tr>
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
          )}

          {tab === 'ot' && (
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">Consec.</th><th className="px-4 py-3">{t('common.type', t('common.type', 'Tipo'))}</th><th className="px-4 py-3">Descripcion</th><th className="px-4 py-3">{t('common.date', t('common.date', 'Fecha'))}</th><th className="px-4 py-3 text-right">Costo Rep.</th><th className="px-4 py-3">{t('common.status', 'Estado')}</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ots.map(o => (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-medium">{o.consecutivo}</td>
                    <td className="px-4 py-3 capitalize">{o.tipo}</td>
                    <td className="px-4 py-3 max-w-xs truncate">{o.descripcion}</td>
                    <td className="px-4 py-3">{fDate(o.fecha_programada)}</td>
                    <td className="px-4 py-3 text-right">{COP(Number(o.costo_repuestos || 0))}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colorEstado(o.estado)}`}>{o.estado}</span></td>
                  </tr>
                ))}
                {ots.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">No hay ordenes de trabajo</td></tr>}
              </tbody>
            </table>
          )}

          {tab === 'os' && (
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">Consec.</th><th className="px-4 py-3">{t('common.type', 'Tipo')}</th><th className="px-4 py-3">Descripcion</th><th className="px-4 py-3">{t('common.date', 'Fecha')}</th><th className="px-4 py-3 text-right">Costo Total</th><th className="px-4 py-3">{t('common.status', 'Estado')}</th></tr>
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
          )}

          {tab === 'cotizaciones' && (
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">Consec.</th><th className="px-4 py-3">{t('common.date', 'Fecha')}</th><th className="px-4 py-3">Vigencia</th><th className="px-4 py-3 text-right">Subtotal</th><th className="px-4 py-3 text-right">IVA</th><th className="px-4 py-3 text-right">{t('common.total', t('common.total', 'Total'))}</th><th className="px-4 py-3">{t('common.status', 'Estado')}</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cotizaciones.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-medium">{c.consecutivo}</td>
                    <td className="px-4 py-3">{fDate(c.fecha)}</td>
                    <td className="px-4 py-3">{fDate(c.vigencia)}</td>
                    <td className="px-4 py-3 text-right">{COP(Number(c.subtotal || 0))}</td>
                    <td className="px-4 py-3 text-right">{COP(Number(c.iva || 0))}</td>
                    <td className="px-4 py-3 text-right font-bold">{COP(Number(c.total || 0))}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colorEstado(c.estado)}`}>{c.estado}</span></td>
                  </tr>
                ))}
                {cotizaciones.length === 0 && <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">No hay cotizaciones</td></tr>}
              </tbody>
            </table>
          )}

          {tab === 'facturas' && (
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">No. Factura</th><th className="px-4 py-3">{t('common.date', 'Fecha')}</th><th className="px-4 py-3">Vencimiento</th><th className="px-4 py-3 text-right">Subtotal</th><th className="px-4 py-3 text-right">{t('common.total', 'Total')}</th><th className="px-4 py-3 text-right">Saldo</th><th className="px-4 py-3">{t('common.status', 'Estado')}</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {facturas.map(f => (
                  <tr key={f.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-medium">{f.consecutivo}</td>
                    <td className="px-4 py-3">{fDate(f.fecha)}</td>
                    <td className="px-4 py-3">{fDate(f.fecha_vencimiento)}</td>
                    <td className="px-4 py-3 text-right">{COP(Number(f.subtotal || 0))}</td>
                    <td className="px-4 py-3 text-right font-bold">{COP(Number(f.total || 0))}</td>
                    <td className="px-4 py-3 text-right text-red-600">{COP(Number(f.saldo || 0))}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colorEstado(f.estado)}`}>{f.estado}</span></td>
                  </tr>
                ))}
                {facturas.length === 0 && <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">No hay facturas</td></tr>}
              </tbody>
            </table>
          )}

          {tab === 'remisiones' && (
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">Consec.</th><th className="px-4 py-3">{t('common.date', 'Fecha')}</th><th className="px-4 py-3">Entrega</th><th className="px-4 py-3">Guia Transporte</th><th className="px-4 py-3">{t('common.notes', t('common.notes', 'Observaciones'))}</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {remisiones.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-medium">{r.consecutivo}</td>
                    <td className="px-4 py-3">{fDate(r.fecha)}</td>
                    <td className="px-4 py-3">{fDate(r.fecha_entrega)}</td>
                    <td className="px-4 py-3">{r.guia_transporte || '-'}</td>
                    <td className="px-4 py-3 max-w-xs truncate">{r.observaciones || '-'}</td>
                  </tr>
                ))}
                {remisiones.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No hay remisiones</td></tr>}
              </tbody>
            </table>
          )}

          {tab === 'inspecciones' && (
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">Consec.</th><th className="px-4 py-3">{t('common.date', 'Fecha')}</th><th className="px-4 py-3">{t('common.type', 'Tipo')}</th><th className="px-4 py-3">Calificacion</th><th className="px-4 py-3">{t('common.status', 'Estado')}</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inspecciones.map(i => (
                  <tr key={i.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-medium">{i.consecutivo}</td>
                    <td className="px-4 py-3">{fDate(i.fecha_inspeccion)}</td>
                    <td className="px-4 py-3 capitalize">{i.tipo_inspeccion || '-'}</td>
                    <td className="px-4 py-3">{i.calificacion_global ? `${i.calificacion_global}%` : '-'}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colorEstado(i.estado)}`}>{i.estado}</span></td>
                  </tr>
                ))}
                {inspecciones.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No hay inspecciones</td></tr>}
              </tbody>
            </table>
          )}
          </div>
        </>
      )}

      {!selCliente && !isCliente && (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <div className="text-4xl text-slate-300 mb-3">&#128100;</div>
          <div className="text-slate-500">Seleccione un cliente para ver sus equipos, documentos y servicios</div>
        </div>
      )}
    </div>
    </PermisoGate>
  );
}
