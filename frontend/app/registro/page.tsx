'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ClipboardList, Building2, User, Mail, Lock, Globe, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import api from '@/lib/api';
import Input from '@/components/ui/input';
import Button from '@/components/ui/button';

interface Plan { id: string; clave: string; nombre: string; descripcion: string; precio_suscripcion_mensual: number; modulos_incluidos: string[] }

const PAIS_OPTIONS = [
  { code: 'CO', name: 'Colombia', flag: '\uD83C\uDDE8\uD83C\uDDF4' },
  { code: 'MX', name: 'México', flag: '\uD83C\uDDF2\uD83C\uDDFD' },
  { code: 'BR', name: 'Brasil', flag: '\uD83C\uDDE7\uD83C\uDDF7' },
  { code: 'CL', name: 'Chile', flag: '\uD83C\uDDE8\uD83C\uDDF1' },
  { code: 'PE', name: 'Perú', flag: '\uD83C\uDDF5\uD83C\uDDEA' },
  { code: 'AR', name: 'Argentina', flag: '\uD83C\uDDE6\uD83C\uDDF7' },
  { code: 'EC', name: 'Ecuador', flag: '\uD83C\uDDEA\uD83C\uDDE8' },
  { code: 'UY', name: 'Uruguay', flag: '\uD83C\uDDFA\uD83C\uDDFE' },
  { code: 'CR', name: 'Costa Rica', flag: '\uD83C\uDDE8\uD83C\uDDF7' },
  { code: 'GT', name: 'Guatemala', flag: '\uD83C\uDDEC\uD83C\uDDF9' },
  { code: 'BO', name: 'Bolivia', flag: '\uD83C\uDDE7\uD83C\uDDF4' },
  { code: 'PY', name: 'Paraguay', flag: '\uD83C\uDDF5\uD83C\uDDFE' },
  { code: 'DO', name: 'Rep. Dominicana', flag: '\uD83C\uDDE9\uD83C\uDDF4' },
  { code: 'PA', name: 'Panamá', flag: '\uD83C\uDDF5\uD83C\uDDE6' },
  { code: 'JM', name: 'Jamaica', flag: '\uD83C\uDDEF\uD83C\uDDF2' },
  { code: 'TT', name: 'Trinidad y Tobago', flag: '\uD83C\uDDF9\uD83C\uDDF9' },
  { code: 'HT', name: 'Haití', flag: '\uD83C\uDDED\uD83C\uDDF9' },
  { code: 'SR', name: 'Surinam', flag: '\uD83C\uDDF8\uD83C\uDDF7' },
];

const TAMANO_OPTIONS = [
  { key: 'micro', label: 'Micro', desc: '1-10 empleados' },
  { key: 'pyme', label: 'PYME', desc: '11-50 empleados' },
  { key: 'mediana', label: 'Mediana', desc: '51-200 empleados' },
  { key: 'grande', label: 'Grande', desc: '200+ empleados' },
];

const PLAN_COLORS: Record<string, string> = {
  cmms_starter: 'border-blue-400 bg-blue-50',
  erp_core: 'border-green-400 bg-green-50',
  industrial_pro: 'border-indigo-400 bg-indigo-50',
  enterprise_ia: 'border-purple-400 bg-purple-50',
};

export default function RegistroPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    nombre_empresa: '', pais: 'CO', plan: '', tamano: 'pyme',
    nombre_admin: '', email: '', password: '', password2: '',
  });

  useEffect(() => {
    api.get('/registro/planes').then(r => setPlans(r.data)).catch(() => {});
  }, []);

  const set = (field: string, val: string) => setForm(f => ({ ...f, [field]: val }));

  const canNext = () => {
    if (step === 1) return form.nombre_empresa.trim().length > 2 && form.pais;
    if (step === 2) return form.plan && form.tamano;
    if (step === 3) return form.nombre_admin && form.email && form.password.length >= 8 && form.password === form.password2;
    return false;
  };

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/registro', {
        nombre_empresa: form.nombre_empresa,
        pais: form.pais,
        plan: form.plan,
        tamano: form.tamano,
        nombre_admin: form.nombre_admin,
        email: form.email,
        password: form.password,
      });
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.usuario));
      router.push('/dashboard');
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Error al registrar');
    } finally {
      setLoading(false);
    }
  };

  const selectedPlan = plans.find(p => p.clave === form.plan);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="mb-6 flex flex-col items-center gap-2">
          <div className="rounded-xl bg-blue-600 p-3"><ClipboardList size={32} className="text-white" /></div>
          <h1 className="text-2xl font-bold text-white">Apeiron</h1>
          <p className="text-sm text-slate-400">Crea tu cuenta — 30 días gratis</p>
        </div>

        <div className="mb-6 flex justify-center gap-2">
          {[1, 2, 3].map(s => (
            <div key={s} className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition ${s === step ? 'bg-blue-600 text-white' : s < step ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
              {s < step ? <CheckCircle size={12} /> : null}
              {s === 1 ? 'Empresa' : s === 2 ? 'Plan' : 'Admin'}
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-white p-6 shadow-2xl">
          {error && <div className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">{error}</div>}

          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2"><Building2 size={20} /> Tu empresa</h2>
              <Input id="nombre" label="Nombre de la empresa" value={form.nombre_empresa} onChange={e => set('nombre_empresa', e.target.value)} placeholder="Ej: Metalmecánica del Sur S.A.S." required />
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">País</label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-48 overflow-y-auto">
                  {PAIS_OPTIONS.map(p => (
                    <button key={p.code} type="button" onClick={() => set('pais', p.code)}
                      className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs transition ${form.pais === p.code ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium' : 'border-slate-200 hover:border-slate-300 text-slate-600'}`}>
                      <span>{p.flag}</span> {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-slate-900">Elige tu plan</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {plans.map(p => (
                  <button key={p.clave} type="button" onClick={() => set('plan', p.clave)}
                    className={`rounded-xl border-2 p-4 text-left transition ${form.plan === p.clave ? PLAN_COLORS[p.clave] || 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
                    <div className="text-sm font-bold text-slate-900">{p.nombre}</div>
                    <div className="mt-1 text-xs text-slate-500">{p.descripcion}</div>
                    <div className="mt-2 text-xs text-slate-700">{(p.modulos_incluidos || []).length} módulos</div>
                  </button>
                ))}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Tamaño de empresa</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TAMANO_OPTIONS.map(t => (
                    <button key={t.key} type="button" onClick={() => set('tamano', t.key)}
                      className={`rounded-lg border px-3 py-2 text-center text-xs transition ${form.tamano === t.key ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium' : 'border-slate-200 hover:border-slate-300 text-slate-600'}`}>
                      <div className="font-semibold">{t.label}</div>
                      <div className="text-slate-400">{t.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2"><User size={20} /> Tu cuenta de administrador</h2>
              <Input id="nombre_admin" label="Nombre completo" value={form.nombre_admin} onChange={e => set('nombre_admin', e.target.value)} placeholder="Juan Pérez" required />
              <Input id="email" label="Correo electrónico" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="admin@miempresa.com" required />
              <Input id="password" label="Contraseña" type="password" value={form.password} onChange={e => set('password', e.target.value)} placeholder="Mínimo 8 caracteres" required />
              <Input id="password2" label="Confirmar contraseña" type="password" value={form.password2} onChange={e => set('password2', e.target.value)} placeholder="Repite tu contraseña" required />
              {form.password && form.password2 && form.password !== form.password2 && (
                <p className="text-xs text-red-500">Las contraseñas no coinciden</p>
              )}
              {selectedPlan && (
                <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                  <span className="font-semibold">Resumen:</span> {form.nombre_empresa} ({PAIS_OPTIONS.find(p => p.code === form.pais)?.name}) — Plan {selectedPlan.nombre} ({TAMANO_OPTIONS.find(t => t.key === form.tamano)?.label}) — Trial 30 días
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex justify-between">
            {step > 1 ? (
              <button onClick={() => setStep(step - 1)} className="flex items-center gap-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 transition">
                <ArrowLeft size={14} /> Atrás
              </button>
            ) : (
              <a href="/login" className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 transition">Ya tengo cuenta</a>
            )}
            {step < 3 ? (
              <Button onClick={() => canNext() && setStep(step + 1)} disabled={!canNext()} className="flex items-center gap-1">
                Siguiente <ArrowRight size={14} />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={!canNext() || loading} className="flex items-center gap-1">
                {loading ? 'Creando...' : 'Crear mi empresa'} <ArrowRight size={14} />
              </Button>
            )}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">Apeiron Suite v1.0</p>
      </div>
    </div>
  );
}
