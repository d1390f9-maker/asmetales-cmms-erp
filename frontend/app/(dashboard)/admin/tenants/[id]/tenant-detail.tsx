'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft, Building2, Users, Shield, Settings, Package, CheckCircle,
  AlertTriangle, Globe, CreditCard, ToggleLeft, ToggleRight,
  Plus, X, ChevronDown, ChevronUp,
} from 'lucide-react';
import api from '@/lib/api';

interface TenantDetailData {
  empresa: {
    id: string; razon_social: string; nombre_comercial: string; slug: string;
    nit: string; pais_principal: string; moneda_reporte: string; idioma_default: string;
    ciudad: string; direccion: string; email: string; telefono: string;
    estado_licencia: string; estado_onboarding: string; activa: boolean;
    licencia_vence: string; plantilla_sector: string; created_at: string;
  };
  suscripcion: {
    id: string; plan_id: string; plan_nombre: string; plan_clave: string;
    estado: string; fecha_inicio: string; fecha_fin: string; monto_mensual: number;
    tamano_clave: string; modulos_adicionales: string[]; licencia_perpetua: boolean;
  } | null;
  usuarios: { id: string; nombre: string; email: string; cargo: string; activo: boolean; created_at: string; rol: { nombre: string; color: string } }[];
  roles: { id: string; nombre: string; descripcion: string; color: string; es_predefinido: boolean; permisos: string[] }[];
  configs: { id: string; clave: string; valor: any }[];
  modulos: {
    catalogo: { clave: string; nombre: string; grupo: string; categoria: string }[];
    habilitados: string[];
  };
}

const PLANES = [
  { clave: 'cmms_starter', nombre: 'CMMS Starter', color: 'bg-blue-100 text-blue-800 border-blue-300' },
  { clave: 'erp_core', nombre: 'ERP Core', color: 'bg-green-100 text-green-800 border-green-300' },
  { clave: 'industrial_pro', nombre: 'Industrial Pro', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
  { clave: 'enterprise_ia', nombre: 'Enterprise + IA', color: 'bg-purple-100 text-purple-800 border-purple-300' },
];

const TAMANOS = [
  { clave: 'micro', nombre: 'Micro', factor: '×0.65' },
  { clave: 'pyme', nombre: 'PYME', factor: '×1.00' },
  { clave: 'mediana', nombre: 'Mediana', factor: '×1.55' },
  { clave: 'grande', nombre: 'Grande', factor: '×2.20' },
];

const ESTADOS_SUB = ['trial', 'activa', 'suspendida', 'cancelada', 'gracia'];

export default function TenantDetail({ id }: { id: string }) {
  const router = useRouter();
  const tenantId = id;

  const [data, setData] = useState<TenantDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [openSection, setOpenSection] = useState<string>('info');

  const load = async () => {
    try {
      const { data: d } = await api.get(`/empresas/tenants/${tenantId}`);
      setData(d);
    } catch {
      setMsg({ type: 'err', text: 'No se pudo cargar el tenant' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [tenantId]);

  const flash = (type: 'ok' | 'err', text: string) => {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), 4000);
  };

  const toggleActivo = async () => {
    if (!data) return;
    try {
      await api.put(`/empresas/tenants/${tenantId}/activar`, { activa: !data.empresa.activa });
      flash('ok', data.empresa.activa ? 'Tenant desactivado' : 'Tenant activado');
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const cambiarPlan = async (plan_clave: string) => {
    try {
      await api.put(`/empresas/tenants/${tenantId}/plan`, { plan_clave });
      flash('ok', `Plan cambiado a ${PLANES.find(p => p.clave === plan_clave)?.nombre}`);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const cambiarEstado = async (estado: string) => {
    try {
      await api.put(`/empresas/tenants/${tenantId}/suscripcion-estado`, { estado });
      flash('ok', `Estado cambiado a ${estado}`);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const extenderTrial = async (dias: number) => {
    try {
      await api.put(`/empresas/tenants/${tenantId}/extender-trial`, { dias });
      flash('ok', `Trial extendido ${dias} días`);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const agregarModulo = async (modulo: string) => {
    try {
      await api.post(`/empresas/tenants/${tenantId}/modulos-extras`, { modulos: [modulo] });
      flash('ok', `Módulo "${modulo}" agregado`);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const quitarModulo = async (modulo: string) => {
    try {
      await api.delete(`/empresas/tenants/${tenantId}/modulos-extras/${modulo}`);
      flash('ok', `Módulo "${modulo}" removido`);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const estadoBadge = (estado: string) => {
    const map: Record<string, string> = {
      trial: 'bg-amber-100 text-amber-800',
      activa: 'bg-green-100 text-green-800',
      suspendida: 'bg-red-100 text-red-800',
      cancelada: 'bg-gray-200 text-gray-700',
      gracia: 'bg-orange-100 text-orange-800',
    };
    return map[estado] || 'bg-gray-100 text-gray-800';
  };

  const Section = ({ sid, title, icon: Icon, children }: { sid: string; title: string; icon: any; children: React.ReactNode }) => (
    <div className="bg-white rounded-xl border shadow-sm">
      <button
        onClick={() => setOpenSection(openSection === sid ? '' : sid)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <span className="flex items-center gap-2 font-semibold text-gray-900">
          <Icon size={18} className="text-indigo-600" /> {title}
        </span>
        {openSection === sid ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
      </button>
      {openSection === sid && <div className="border-t px-5 py-4">{children}</div>}
    </div>
  );

  if (loading) return <div className="flex items-center justify-center py-20 text-gray-400">Cargando...</div>;
  if (!data) return <div className="text-center py-20 text-red-500">Tenant no encontrado</div>;

  const { empresa, suscripcion, usuarios, roles, modulos } = data;
  const planInfo = PLANES.find(p => p.clave === suscripcion?.plan_clave);
  const tamanoInfo = TAMANOS.find(t => t.clave === suscripcion?.tamano_clave);

  const grupoModulos = modulos.catalogo.reduce<Record<string, typeof modulos.catalogo>>((acc, m) => {
    const g = m.grupo || m.categoria || 'otros';
    if (!acc[g]) acc[g] = [];
    acc[g].push(m);
    return acc;
  }, {});

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/admin/tenants')} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Building2 className="text-indigo-600" size={22} /> {empresa.razon_social}
            </h1>
            <p className="text-sm text-gray-500 font-mono">{empresa.slug} · {empresa.pais_principal} · {empresa.moneda_reporte}</p>
          </div>
        </div>
        <button
          onClick={toggleActivo}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
            empresa.activa
              ? 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
              : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
          }`}
        >
          {empresa.activa ? <><ToggleRight size={16} /> Desactivar</> : <><ToggleLeft size={16} /> Activar</>}
        </button>
      </div>

      {/* Flash message */}
      {msg && (
        <div className={`flex items-center gap-2 rounded-lg p-3 text-sm border ${
          msg.type === 'ok' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
        }`}>
          {msg.type === 'ok' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />} {msg.text}
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white rounded-xl border p-4 text-center">
          <div className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${planInfo?.color || 'bg-gray-100 text-gray-800'}`}>
            {suscripcion?.plan_nombre || 'Sin plan'}
          </div>
          <div className="text-[10px] text-gray-400 mt-1 uppercase">Plan</div>
        </div>
        <div className="bg-white rounded-xl border p-4 text-center">
          <div className="text-lg font-bold text-gray-900">{tamanoInfo?.nombre || '—'} <span className="text-xs text-indigo-500">{tamanoInfo?.factor}</span></div>
          <div className="text-[10px] text-gray-400 uppercase">Tamaño</div>
        </div>
        <div className="bg-white rounded-xl border p-4 text-center">
          <div className="flex items-center justify-center gap-1 text-lg font-bold text-blue-600"><Users size={16} /> {usuarios.length}</div>
          <div className="text-[10px] text-gray-400 uppercase">Usuarios</div>
        </div>
        <div className="bg-white rounded-xl border p-4 text-center">
          <div className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${estadoBadge(empresa.estado_licencia)}`}>
            {empresa.estado_licencia}
          </div>
          <div className="text-[10px] text-gray-400 mt-1 uppercase">Licencia</div>
        </div>
      </div>

      {/* Sections */}
      <Section sid="info" title="Información General" icon={Building2}>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {([
            ['Razón Social', empresa.razon_social],
            ['Nombre Comercial', empresa.nombre_comercial],
            ['NIT', empresa.nit],
            ['País', empresa.pais_principal],
            ['Ciudad', empresa.ciudad || '—'],
            ['Moneda', empresa.moneda_reporte],
            ['Idioma', empresa.idioma_default],
            ['Sector', empresa.plantilla_sector || '—'],
            ['Email', empresa.email || '—'],
            ['Teléfono', empresa.telefono || '—'],
            ['Creado', new Date(empresa.created_at).toLocaleDateString('es')],
            ['Onboarding', empresa.estado_onboarding],
          ] as [string, string][]).map(([label, val]) => (
            <div key={label}>
              <span className="text-gray-500 text-xs block">{label}</span>
              <span className="font-medium">{val}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section sid="suscripcion" title="Suscripción y Plan" icon={CreditCard}>
        {suscripcion ? (
          <div className="space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-gray-500 text-xs block">Plan Actual</span>
                <span className={`inline-block mt-1 rounded-full px-3 py-1 text-xs font-medium ${planInfo?.color || 'bg-gray-100'}`}>
                  {suscripcion.plan_nombre}
                </span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block">Estado</span>
                <span className={`inline-block mt-1 rounded-full px-3 py-1 text-xs font-medium ${estadoBadge(suscripcion.estado)}`}>
                  {suscripcion.estado}
                </span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block">Vence</span>
                <span className="font-medium">{suscripcion.fecha_fin ? new Date(suscripcion.fecha_fin).toLocaleDateString('es') : '—'}</span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block">Monto Mensual</span>
                <span className="font-medium">${Number(suscripcion.monto_mensual).toLocaleString('es')} {empresa.moneda_reporte}</span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block">Tamaño</span>
                <span className="font-medium capitalize">{suscripcion.tamano_clave}</span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block">Perpetua</span>
                <span className="font-medium">{suscripcion.licencia_perpetua ? 'Sí' : 'No'}</span>
              </div>
            </div>

            {/* Cambiar plan */}
            <div>
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide block mb-2">Cambiar Plan</span>
              <div className="flex flex-wrap gap-2">
                {PLANES.map(p => (
                  <button
                    key={p.clave}
                    onClick={() => cambiarPlan(p.clave)}
                    disabled={p.clave === suscripcion.plan_clave}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                      p.clave === suscripcion.plan_clave
                        ? `${p.color} border-2 cursor-default`
                        : 'border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
                    }`}
                  >
                    {p.nombre}
                  </button>
                ))}
              </div>
            </div>

            {/* Estado suscripción */}
            <div>
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide block mb-2">Estado de Suscripción</span>
              <div className="flex flex-wrap gap-2">
                {ESTADOS_SUB.map(e => (
                  <button
                    key={e}
                    onClick={() => cambiarEstado(e)}
                    disabled={e === suscripcion.estado}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition ${
                      e === suscripcion.estado
                        ? `${estadoBadge(e)} border-2 cursor-default`
                        : 'border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
                    }`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>

            {/* Extender trial */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-700">Extender Trial:</span>
              {[7, 15, 30, 60, 90].map(d => (
                <button
                  key={d}
                  onClick={() => extenderTrial(d)}
                  className="rounded-lg border border-gray-200 px-3 py-1 text-xs hover:bg-amber-50 hover:border-amber-300 transition"
                >
                  +{d}d
                </button>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-sm text-gray-400">Sin suscripción activa</p>
        )}
      </Section>

      <Section sid="modulos" title="Módulos Habilitados" icon={Package}>
        <div className="space-y-4">
          {Object.entries(grupoModulos).map(([grupo, mods]) => (
            <div key={grupo}>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{grupo}</h4>
              <div className="flex flex-wrap gap-2">
                {mods.map(m => {
                  const habilitado = modulos.habilitados.includes(m.clave);
                  const esExtra = suscripcion?.modulos_adicionales?.includes(m.clave);
                  return (
                    <div
                      key={m.clave}
                      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition ${
                        habilitado
                          ? esExtra
                            ? 'bg-purple-50 border-purple-200 text-purple-800'
                            : 'bg-green-50 border-green-200 text-green-800'
                          : 'bg-gray-50 border-gray-200 text-gray-400'
                      }`}
                    >
                      <span>{m.nombre}</span>
                      {habilitado && !esExtra && <CheckCircle size={12} className="text-green-500" />}
                      {esExtra && (
                        <button onClick={() => quitarModulo(m.clave)} className="text-purple-600 hover:text-red-600">
                          <X size={12} />
                        </button>
                      )}
                      {!habilitado && (
                        <button onClick={() => agregarModulo(m.clave)} className="text-gray-400 hover:text-indigo-600">
                          <Plus size={12} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="text-[10px] text-gray-400 mt-2">
            <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-1" /> Del plan
            <span className="inline-block w-2 h-2 rounded-full bg-purple-400 ml-3 mr-1" /> Extra
            <span className="inline-block w-2 h-2 rounded-full bg-gray-300 ml-3 mr-1" /> No habilitado
          </div>
        </div>
      </Section>

      <Section sid="usuarios" title={`Usuarios (${usuarios.length})`} icon={Users}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50/80">
                <th className="px-3 py-2 text-left font-semibold text-gray-600">Nombre</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-600">Email</th>
                <th className="px-3 py-2 text-center font-semibold text-gray-600">Rol</th>
                <th className="px-3 py-2 text-center font-semibold text-gray-600">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {usuarios.map(u => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2 font-medium">{u.nombre}</td>
                  <td className="px-3 py-2 text-gray-500">{u.email}</td>
                  <td className="px-3 py-2 text-center">
                    <span
                      className="inline-block rounded-full px-2 py-0.5 text-xs font-medium text-white"
                      style={{ backgroundColor: u.rol?.color || '#94a3b8' }}
                    >
                      {u.rol?.nombre || '—'}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-center">
                    {u.activo
                      ? <span className="text-green-600 text-xs font-medium">Activo</span>
                      : <span className="text-red-600 text-xs font-medium">Inactivo</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section sid="roles" title={`Roles (${roles.length})`} icon={Shield}>
        <div className="space-y-3">
          {roles.map(r => (
            <div key={r.id} className="flex items-start gap-3 rounded-lg border p-3">
              <div className="w-3 h-3 rounded-full mt-1 shrink-0" style={{ backgroundColor: r.color }} />
              <div className="flex-1">
                <div className="font-medium text-sm flex items-center gap-2">
                  {r.nombre}
                  {r.es_predefinido && <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">Predefinido</span>}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">{r.descripcion}</div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {r.permisos.slice(0, 8).map((p: string) => (
                    <span key={p} className="text-[10px] bg-gray-50 text-gray-500 px-1.5 py-0.5 rounded border">{p}</span>
                  ))}
                  {r.permisos.length > 8 && <span className="text-[10px] text-gray-400">+{r.permisos.length - 8} más</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section sid="config" title="Configuración" icon={Settings}>
        {data.configs.length === 0 ? (
          <p className="text-sm text-gray-400">Sin configuraciones personalizadas</p>
        ) : (
          <div className="space-y-2">
            {data.configs.map(c => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm">
                <span className="font-mono text-xs text-gray-600">{c.clave}</span>
                <span className="font-medium text-sm">{typeof c.valor === 'object' ? JSON.stringify(c.valor) : String(c.valor)}</span>
              </div>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
