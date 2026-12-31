'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Plus, X, CheckCircle, AlertTriangle, Globe, Users } from 'lucide-react';
import api from '@/lib/api';

interface Tenant {
  id: string;
  razon_social: string;
  nombre_comercial: string;
  slug: string;
  pais_principal: string;
  moneda_reporte: string;
  idioma_default: string;
  estado_licencia: string;
  estado_onboarding: string;
  activa: boolean;
  licencia_vence: string;
  created_at: string;
  plan_nombre: string;
  plan_clave: string;
  tamano_clave: string;
  suscripcion_estado: string;
  usuarios_count: number;
}

const PLANES = [
  { clave: 'cmms_starter', nombre: 'CMMS Starter', modulos: '14 (9+5)', color: 'bg-blue-100 text-blue-800' },
  { clave: 'erp_core', nombre: 'ERP Core', modulos: '16 (11+5)', color: 'bg-green-100 text-green-800' },
  { clave: 'industrial_pro', nombre: 'Industrial Pro', modulos: '35 (9+11+10+5)', color: 'bg-indigo-100 text-indigo-800' },
  { clave: 'enterprise_ia', nombre: 'Enterprise + IA', modulos: '42 (todos)', color: 'bg-purple-100 text-purple-800' },
];

const TAMANOS = [
  { clave: 'micro', nombre: 'Micro', desc: 'Hasta 10 empleados', factor: '×0.65' },
  { clave: 'pyme', nombre: 'PYME', desc: '11–50 empleados', factor: '×1.00' },
  { clave: 'mediana', nombre: 'Mediana', desc: '51–200 empleados', factor: '×1.55' },
  { clave: 'grande', nombre: 'Grande', desc: '200+ empleados', factor: '×2.20' },
];

const PAISES = [
  { code: 'CO', name: 'Colombia', locale: 'es-CO', moneda: 'COP' },
  { code: 'MX', name: 'México', locale: 'es-MX', moneda: 'MXN' },
  { code: 'EC', name: 'Ecuador', locale: 'es-EC', moneda: 'USD' },
  { code: 'PE', name: 'Perú', locale: 'es-PE', moneda: 'PEN' },
  { code: 'CL', name: 'Chile', locale: 'es-CL', moneda: 'CLP' },
  { code: 'AR', name: 'Argentina', locale: 'es-AR', moneda: 'ARS' },
  { code: 'UY', name: 'Uruguay', locale: 'es-UY', moneda: 'UYU' },
  { code: 'PA', name: 'Panamá', locale: 'es-PA', moneda: 'USD' },
  { code: 'CR', name: 'Costa Rica', locale: 'es-CR', moneda: 'CRC' },
  { code: 'GT', name: 'Guatemala', locale: 'es-GT', moneda: 'GTQ' },
  { code: 'DO', name: 'Rep. Dominicana', locale: 'es-DO', moneda: 'DOP' },
  { code: 'BO', name: 'Bolivia', locale: 'es-BO', moneda: 'BOB' },
  { code: 'BR', name: 'Brasil', locale: 'pt-BR', moneda: 'BRL' },
  { code: 'HT', name: 'Haití', locale: 'fr-HT', moneda: 'HTG' },
  { code: 'SR', name: 'Surinam', locale: 'nl-SR', moneda: 'SRD' },
  { code: 'JM', name: 'Jamaica', locale: 'en-JM', moneda: 'JMD' },
  { code: 'TT', name: 'Trinidad y Tobago', locale: 'en-TT', moneda: 'TTD' },
  { code: 'PY', name: 'Paraguay', locale: 'es-PY', moneda: 'PYG' },
];

const initialForm = {
  razon_social: '',
  nombre_comercial: '',
  nit: '',
  pais_principal: 'CO',
  idioma_default: 'es-CO',
  moneda_reporte: 'COP',
  plan_clave: 'cmms_starter',
  tamano_clave: 'pyme',
  admin_email: '',
  admin_nombre: '',
  admin_password: '',
  ciudad: '',
  telefono: '',
};

export default function TenantsPage() {
  const router = useRouter();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWizard, setShowWizard] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [loadError, setLoadError] = useState('');

  const loadTenants = async () => {
    try {
      setLoadError('');
      const { data } = await api.get('/empresas/tenants');
      setTenants(data);
    } catch (e: any) {
      const msg = e.response?.data?.message || e.message || 'Error al cargar tenants';
      const status = e.response?.status;
      setLoadError(status === 403 ? 'No tienes permisos de super administrador' : `Error ${status || ''}: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadTenants(); }, []);

  const handlePaisChange = (code: string) => {
    const pais = PAISES.find(p => p.code === code);
    if (pais) {
      setForm(f => ({ ...f, pais_principal: code, idioma_default: pais.locale, moneda_reporte: pais.moneda }));
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      await api.post('/empresas/onboarding', form);
      setSuccess('Tenant creado exitosamente');
      setShowWizard(false);
      setForm(initialForm);
      setStep(0);
      loadTenants();
    } catch (e: any) {
      setError(e.response?.data?.message || 'Error al crear tenant');
    } finally {
      setSubmitting(false);
    }
  };

  const estadoBadge = (estado: string) => {
    const map: Record<string, string> = {
      trial: 'bg-amber-100 text-amber-800',
      activa: 'bg-green-100 text-green-800',
      suspendida: 'bg-red-100 text-red-800',
      completado: 'bg-blue-100 text-blue-800',
      wizard: 'bg-purple-100 text-purple-800',
    };
    return map[estado] || 'bg-gray-100 text-gray-800';
  };

  const steps = ['Empresa', 'Plan y Tamaño', 'Administrador', 'Confirmar'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Building2 className="text-indigo-600" /> Gestión de Tenants
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Crear y administrar empresas en la plataforma Apeiron Suite
          </p>
        </div>
        <button
          onClick={() => { setShowWizard(true); setStep(0); setError(''); setSuccess(''); }}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition"
        >
          <Plus size={16} /> Nuevo Tenant
        </button>
      </div>

      {/* Stats */}
      {!loading && tenants.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border p-4 text-center">
            <div className="text-2xl font-bold text-indigo-600">{tenants.length}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">Tenants</div>
          </div>
          <div className="bg-white rounded-xl border p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{tenants.filter(t => t.activa).length}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">Activos</div>
          </div>
          <div className="bg-white rounded-xl border p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{tenants.reduce((s, t) => s + t.usuarios_count, 0)}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">Usuarios Total</div>
          </div>
          <div className="bg-white rounded-xl border p-4 text-center">
            <div className="text-2xl font-bold text-amber-600">{new Set(tenants.map(t => t.pais_principal)).size}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">Países</div>
          </div>
        </div>
      )}

      {loadError && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800">
          <AlertTriangle size={16} /> {loadError}
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-800">
          <CheckCircle size={16} /> {success}
        </div>
      )}

      {/* Tenant list */}
      <div className="bg-white rounded-xl shadow-sm border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50/80">
                <th className="sticky top-0 bg-gray-50 px-4 py-3 text-left font-semibold text-gray-700">Empresa</th>
                <th className="sticky top-0 bg-gray-50 px-4 py-3 text-center font-semibold text-gray-700">País</th>
                <th className="sticky top-0 bg-gray-50 px-4 py-3 text-center font-semibold text-gray-700">Plan</th>
                <th className="sticky top-0 bg-gray-50 px-4 py-3 text-center font-semibold text-gray-700">Tamaño</th>
                <th className="sticky top-0 bg-gray-50 px-4 py-3 text-center font-semibold text-gray-700">Usuarios</th>
                <th className="sticky top-0 bg-gray-50 px-4 py-3 text-center font-semibold text-gray-700">Licencia</th>
                <th className="sticky top-0 bg-gray-50 px-4 py-3 text-center font-semibold text-gray-700">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">Cargando...</td></tr>
              ) : tenants.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">No hay tenants registrados</td></tr>
              ) : tenants.map(t => (
                <tr key={t.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => router.push(`/admin/tenants/${t.id}`)}>
                  <td className="px-4 py-3">
                    <div className="font-medium">{t.razon_social}</div>
                    <div className="text-xs text-gray-400 font-mono">{t.slug}</div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-flex items-center gap-1 text-xs"><Globe size={12} /> {t.pais_principal}</span>
                    <div className="text-[10px] text-gray-400">{t.moneda_reporte}</div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {t.plan_nombre ? (
                      <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                        PLANES.find(p => p.clave === t.plan_clave)?.color || 'bg-gray-100 text-gray-800'
                      }`}>
                        {t.plan_nombre}
                      </span>
                    ) : <span className="text-xs text-gray-400">—</span>}
                  </td>
                  <td className="px-4 py-3 text-center text-xs capitalize">{t.tamano_clave || '—'}</td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-flex items-center gap-1 text-xs"><Users size={12} /> {t.usuarios_count}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${estadoBadge(t.estado_licencia)}`}>
                      {t.estado_licencia}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {t.activa
                      ? <span className="text-green-600 text-xs font-medium">Activa</span>
                      : <span className="text-red-600 text-xs font-medium">Inactiva</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Wizard Modal */}
      {showWizard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Building2 size={20} className="text-indigo-600" /> Nuevo Tenant
              </h2>
              <button onClick={() => setShowWizard(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>

            {/* Steps indicator */}
            <div className="flex items-center justify-center gap-2 py-4 px-6">
              {steps.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                    i < step ? 'bg-green-100 text-green-700' :
                    i === step ? 'bg-indigo-600 text-white' :
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {i < step ? <CheckCircle size={14} /> : i + 1}
                  </div>
                  <span className={`text-xs ${i === step ? 'font-semibold text-gray-900' : 'text-gray-400'} hidden sm:inline`}>{s}</span>
                  {i < steps.length - 1 && <div className="w-6 h-px bg-gray-300" />}
                </div>
              ))}
            </div>

            <div className="p-6 space-y-4">
              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800">
                  <AlertTriangle size={16} /> {error}
                </div>
              )}

              {/* Step 0: Empresa */}
              {step === 0 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Razón Social *</label>
                    <input
                      value={form.razon_social}
                      onChange={e => setForm(f => ({ ...f, razon_social: e.target.value }))}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Empresa Demo S.A.S."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Comercial</label>
                      <input
                        value={form.nombre_comercial}
                        onChange={e => setForm(f => ({ ...f, nombre_comercial: e.target.value }))}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">NIT / ID Fiscal</label>
                      <input
                        value={form.nit}
                        onChange={e => setForm(f => ({ ...f, nit: e.target.value }))}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="900123456-1"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">País</label>
                      <select
                        value={form.pais_principal}
                        onChange={e => handlePaisChange(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      >
                        {PAISES.map(p => <option key={p.code} value={p.code}>{p.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad</label>
                      <input
                        value={form.ciudad}
                        onChange={e => setForm(f => ({ ...f, ciudad: e.target.value }))}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                    <input
                      value={form.telefono}
                      onChange={e => setForm(f => ({ ...f, telefono: e.target.value }))}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
              )}

              {/* Step 1: Plan y Tamaño */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Plan Comercial *</label>
                    <div className="grid grid-cols-2 gap-3">
                      {PLANES.map(p => (
                        <button
                          key={p.clave}
                          type="button"
                          onClick={() => setForm(f => ({ ...f, plan_clave: p.clave }))}
                          className={`text-left rounded-xl border-2 p-4 transition ${
                            form.plan_clave === p.clave
                              ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="font-semibold text-sm">{p.nombre}</div>
                          <div className="text-xs text-gray-500 mt-1">{p.modulos} módulos</div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Tamaño de Empresa *</label>
                    <div className="grid grid-cols-2 gap-3">
                      {TAMANOS.map(t => (
                        <button
                          key={t.clave}
                          type="button"
                          onClick={() => setForm(f => ({ ...f, tamano_clave: t.clave }))}
                          className={`text-left rounded-xl border-2 p-4 transition ${
                            form.tamano_clave === t.clave
                              ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="font-semibold text-sm">{t.nombre} <span className="text-xs text-indigo-600">{t.factor}</span></div>
                          <div className="text-xs text-gray-500 mt-1">{t.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Administrador */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-800 flex items-center gap-2">
                    <Users size={16} /> Se creará el usuario administrador para esta empresa
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo *</label>
                    <input
                      value={form.admin_nombre}
                      onChange={e => setForm(f => ({ ...f, admin_nombre: e.target.value }))}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Juan Administrador"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      value={form.admin_email}
                      onChange={e => setForm(f => ({ ...f, admin_email: e.target.value }))}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="admin@empresa.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña Temporal *</label>
                    <input
                      type="password"
                      value={form.admin_password}
                      onChange={e => setForm(f => ({ ...f, admin_password: e.target.value }))}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Mínimo 8 caracteres"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Confirm */}
              {step === 3 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Resumen del Tenant</h3>
                  <div className="rounded-lg border border-gray-200 divide-y text-sm">
                    <div className="flex justify-between px-4 py-2">
                      <span className="text-gray-500">Empresa</span>
                      <span className="font-medium">{form.razon_social}</span>
                    </div>
                    <div className="flex justify-between px-4 py-2">
                      <span className="text-gray-500">NIT</span>
                      <span className="font-medium">{form.nit || '(pendiente)'}</span>
                    </div>
                    <div className="flex justify-between px-4 py-2">
                      <span className="text-gray-500">País</span>
                      <span className="font-medium">{PAISES.find(p => p.code === form.pais_principal)?.name} ({form.moneda_reporte})</span>
                    </div>
                    <div className="flex justify-between px-4 py-2">
                      <span className="text-gray-500">Plan</span>
                      <span className="font-medium">{PLANES.find(p => p.clave === form.plan_clave)?.nombre}</span>
                    </div>
                    <div className="flex justify-between px-4 py-2">
                      <span className="text-gray-500">Tamaño</span>
                      <span className="font-medium">{TAMANOS.find(t => t.clave === form.tamano_clave)?.nombre} ({TAMANOS.find(t => t.clave === form.tamano_clave)?.factor})</span>
                    </div>
                    <div className="flex justify-between px-4 py-2">
                      <span className="text-gray-500">Admin</span>
                      <span className="font-medium">{form.admin_nombre} ({form.admin_email})</span>
                    </div>
                  </div>
                  <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800 flex items-center gap-2">
                    <AlertTriangle size={16} /> Se creará: empresa, 2 roles predefinidos, usuario admin y suscripción trial (30 días).
                  </div>
                </div>
              )}
            </div>

            {/* Footer buttons */}
            <div className="flex items-center justify-between border-t p-4">
              <button
                onClick={() => step > 0 ? setStep(step - 1) : setShowWizard(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
              >
                {step > 0 ? 'Anterior' : 'Cancelar'}
              </button>
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={
                    (step === 0 && !form.razon_social) ||
                    (step === 2 && (!form.admin_email || !form.admin_nombre || form.admin_password.length < 8))
                  }
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition disabled:opacity-50"
                >
                  Siguiente
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition disabled:opacity-50 flex items-center gap-2"
                >
                  {submitting ? 'Creando...' : <><CheckCircle size={16} /> Crear Tenant</>}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
