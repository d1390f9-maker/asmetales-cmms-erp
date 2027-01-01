'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';
import { Settings, Building2, FileCheck, Save, Shield, Check } from 'lucide-react';
import { useTranslation } from '@/lib/i18n-context';

interface EmpresaDian {
  id: string;
  nit: string;
  razon_social: string;
  nombre_comercial: string | null;
  regimen_tributario: string;
  responsabilidades_dian: string | null;
  actividades_economicas: string | null;
  codigo_municipio_dian: string | null;
  tipo_contribuyente: string;
  digito_verificacion: string | null;
  representante_legal: string | null;
  representante_legal_cc: string | null;
  software_id_dian: string | null;
  software_pin_dian: string | null;
  ambiente_dian: string;
  certificado_digital_nombre: string | null;
  prefijo_facturacion: string;
  numero_resolucion_vigente: string | null;
}

const REGIMENES = ['Responsable de IVA', 'No Responsable de IVA', 'Régimen Simple'];
const TIPOS_CONTRIBUYENTE = ['Persona Jurídica', 'Persona Natural', 'Gran Contribuyente'];
const RESPONSABILIDADES = [
  { code: 'O-13', label: 'Gran contribuyente' },
  { code: 'O-15', label: 'Autorretenedor' },
  { code: 'O-23', label: 'Agente de retención IVA' },
  { code: 'O-47', label: 'Régimen simple de tributación' },
  { code: 'R-99-PN', label: 'No responsable' },
];

export default function ConfiguracionDianPage() {
  const [empresa, setEmpresa] = useState<EmpresaDian | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    regimen_tributario: 'Responsable de IVA',
    responsabilidades_dian: '',
    actividades_economicas: '',
    codigo_municipio_dian: '',
    tipo_contribuyente: 'Persona Jurídica',
    digito_verificacion: '',
    representante_legal: '',
    representante_legal_cc: '',
    software_id_dian: '',
    software_pin_dian: '',
    ambiente_dian: 'pruebas',
    certificado_digital_nombre: '',
    prefijo_facturacion: 'FV',
    numero_resolucion_vigente: '',
  });

  const { t } = useTranslation();
  const load = useCallback(async () => {
    try {
      const res = await api.get('/empresas/mi-empresa');
      const e = res.data;
      setEmpresa(e);
      setForm({
        regimen_tributario: e.regimen_tributario || 'Responsable de IVA',
        responsabilidades_dian: e.responsabilidades_dian || '',
        actividades_economicas: e.actividades_economicas || '',
        codigo_municipio_dian: e.codigo_municipio_dian || '',
        tipo_contribuyente: e.tipo_contribuyente || 'Persona Jurídica',
        digito_verificacion: e.digito_verificacion || '',
        representante_legal: e.representante_legal || '',
        representante_legal_cc: e.representante_legal_cc || '',
        software_id_dian: e.software_id_dian || '',
        software_pin_dian: e.software_pin_dian || '',
        ambiente_dian: e.ambiente_dian || 'pruebas',
        certificado_digital_nombre: e.certificado_digital_nombre || '',
        prefijo_facturacion: e.prefijo_facturacion || 'FV',
        numero_resolucion_vigente: e.numero_resolucion_vigente || '',
      });
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setSaved(false);
    try {
      await api.put('/empresas/configuracion-dian', form);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error al guardar configuración');
    }
    setSaving(false);
  };

  const toggleResponsabilidad = (code: string) => {
    const current = form.responsabilidades_dian ? form.responsabilidades_dian.split(',').map(s => s.trim()).filter(Boolean) : [];
    const next = current.includes(code) ? current.filter(c => c !== code) : [...current, code];
    setForm({ ...form, responsabilidades_dian: next.join(',') });
  };

  const respList = form.responsabilidades_dian ? form.responsabilidades_dian.split(',').map(s => s.trim()).filter(Boolean) : [];

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Settings size={28} className="text-blue-600" />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('dian.title', 'Configuración DIAN')}</h1>
            <p className="text-sm text-slate-500">
              {empresa?.razon_social || 'Empresa'} — NIT {empresa?.nit || ''}
            </p>
          </div>
        </div>
        <PermisoGate modulo="configuracion-dian" accion="editar">
        <button
          onClick={handleSave}
          disabled={saving}
          className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors ${
            saved ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
          } disabled:opacity-50`}
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saving ? t('common.saving', 'Guardando...') : saved ? t('common.saved', 'Guardado') : t('common.save_changes', 'Guardar Cambios')}
        </button>
        </PermisoGate>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      )}

      <div className="space-y-6">
        {/* Información Tributaria */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 px-6 py-4">
            <Building2 size={20} className="text-blue-600" />
            <h2 className="text-base font-semibold text-slate-900">{t('dian.tax_info', 'Información Tributaria')}</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('dian.tax_regime', 'Régimen Tributario')}</label>
                <select
                  value={form.regimen_tributario}
                  onChange={(e) => setForm({ ...form, regimen_tributario: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  {REGIMENES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('dian.taxpayer_type', 'Tipo de Contribuyente')}</label>
                <select
                  value={form.tipo_contribuyente}
                  onChange={(e) => setForm({ ...form, tipo_contribuyente: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  {TIPOS_CONTRIBUYENTE.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('dian.check_digit', 'Dígito de Verificación')}</label>
                <input
                  value={form.digito_verificacion}
                  onChange={(e) => setForm({ ...form, digito_verificacion: e.target.value.slice(0, 1) })}
                  maxLength={1}
                  placeholder="7"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('dian.municipality_code', 'Código Municipio DIAN')}</label>
                <input
                  value={form.codigo_municipio_dian}
                  onChange={(e) => setForm({ ...form, codigo_municipio_dian: e.target.value })}
                  placeholder="11001 (Bogotá)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div className="col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('dian.economic_activities', 'Actividades Económicas (CIIU)')}</label>
                <input
                  value={form.actividades_economicas}
                  onChange={(e) => setForm({ ...form, actividades_economicas: e.target.value })}
                  placeholder="2511, 3311 — Separar por comas"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-xs font-medium text-slate-700">{t('dian.fiscal_responsibilities', 'Responsabilidades Fiscales DIAN')}</label>
              <div className="flex flex-wrap gap-2">
                {RESPONSABILIDADES.map((r) => (
                  <button
                    key={r.code}
                    type="button"
                    onClick={() => toggleResponsabilidad(r.code)}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                      respList.includes(r.code)
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <span className="font-mono">{r.code}</span> — {r.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Representante Legal */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 px-6 py-4">
            <Shield size={20} className="text-emerald-600" />
            <h2 className="text-base font-semibold text-slate-900">{t('dian.legal_representative', 'Representante Legal')}</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.name', 'Nombre Completo')}</label>
                <input
                  value={form.representante_legal}
                  onChange={(e) => setForm({ ...form, representante_legal: e.target.value })}
                  placeholder="Nombre del representante legal"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('dian.national_id', 'Cédula de Ciudadanía')}</label>
                <input
                  value={form.representante_legal_cc}
                  onChange={(e) => setForm({ ...form, representante_legal_cc: e.target.value })}
                  placeholder="1234567890"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Configuración Facturación Electrónica */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 px-6 py-4">
            <FileCheck size={20} className="text-purple-600" />
            <h2 className="text-base font-semibold text-slate-900">{t('dian.electronic_invoicing', 'Facturación Electrónica')}</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('dian.environment', 'Ambiente DIAN')}</label>
                <select
                  value={form.ambiente_dian}
                  onChange={(e) => setForm({ ...form, ambiente_dian: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="pruebas">Pruebas (Habilitación)</option>
                  <option value="produccion">Producción</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('dian.invoice_prefix', 'Prefijo de Facturación')}</label>
                <input
                  value={form.prefijo_facturacion}
                  onChange={(e) => setForm({ ...form, prefijo_facturacion: e.target.value })}
                  placeholder="FV"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Software ID (DIAN)</label>
                <input
                  value={form.software_id_dian}
                  onChange={(e) => setForm({ ...form, software_id_dian: e.target.value })}
                  placeholder="Identificador del software ante la DIAN"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Software PIN (DIAN)</label>
                <input
                  value={form.software_pin_dian}
                  onChange={(e) => setForm({ ...form, software_pin_dian: e.target.value })}
                  placeholder="PIN del software"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('dian.current_resolution', 'Número Resolución Vigente')}</label>
                <input
                  value={form.numero_resolucion_vigente}
                  onChange={(e) => setForm({ ...form, numero_resolucion_vigente: e.target.value })}
                  placeholder="18764000001"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('dian.digital_certificate', 'Certificado Digital')}</label>
                <input
                  value={form.certificado_digital_nombre}
                  onChange={(e) => setForm({ ...form, certificado_digital_nombre: e.target.value })}
                  placeholder="nombre-certificado.p12"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
              <p className="text-xs text-amber-700">
                <strong>Nota:</strong> El ambiente de producción requiere habilitación previa ante la DIAN.
                Asegúrese de completar el proceso de habilitación en el ambiente de pruebas antes de cambiar a producción.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <PermisoGate modulo="configuracion-dian" accion="editar">
        <button
          onClick={handleSave}
          disabled={saving}
          className={`flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors ${
            saved ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
          } disabled:opacity-50`}
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saving ? t('common.saving', 'Guardando...') : saved ? t('dian.config_saved', 'Configuración Guardada') : t('dian.save_config', 'Guardar Configuración DIAN')}
        </button>
        </PermisoGate>
      </div>
    </div>
  );
}
