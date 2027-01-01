'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft, Building2, Users, Shield, Settings, Package, CheckCircle,
  AlertTriangle, Globe, CreditCard, ToggleLeft, ToggleRight,
  Plus, X, ChevronDown, ChevronUp, Landmark, Save, Edit2, Trash2,
} from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface RefPais { codigo: string; nombre: string; moneda_default: string; idioma_default: string; }
interface RefMoneda { codigo: string; nombre: string; simbolo: string; }
interface RefTamano { clave: string; nombre: string; multiplicador: number; }
interface RefPlantilla { clave: string; nombre: string; descripcion: string; modulos_recomendados: string[]; }
interface EntidadLegal {
  id: string; razon_social: string; documento_fiscal: string; tipo_documento_fiscal: string;
  pais_codigo: string; ciudad: string; direccion: string;
  tipo_contribuyente: string; regimen_fiscal: string;
  es_principal: boolean; activa: boolean;
}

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
  referencia?: { paises: RefPais[]; monedas: RefMoneda[]; tamanos: RefTamano[]; plantillas: RefPlantilla[] };
  entidades_legales?: EntidadLegal[];
}

const PLANES = [
  { clave: 'cmms_starter', nombre: 'CMMS Starter', color: 'bg-blue-100 text-blue-800 border-blue-300' },
  { clave: 'erp_core', nombre: 'ERP Core', color: 'bg-green-100 text-green-800 border-green-300' },
  { clave: 'industrial_pro', nombre: 'Industrial Pro', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
  { clave: 'enterprise_ia', nombre: 'Enterprise + IA', color: 'bg-purple-100 text-purple-800 border-purple-300' },
];

const ESTADOS_SUB = ['trial', 'activa', 'suspendida', 'cancelada', 'gracia'];

export default function TenantDetail({ id }: { id: string }) {
  const router = useRouter();
  const tenantId = id;
  const { t } = useTranslation();

  const [data, setData] = useState<TenantDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [openSection, setOpenSection] = useState<string>('info');
  const [editingInfo, setEditingInfo] = useState(false);
  const [infoForm, setInfoForm] = useState<Record<string, string>>({});
  const [savingInfo, setSavingInfo] = useState(false);
  const [showEntidadForm, setShowEntidadForm] = useState(false);
  const [editingEntidad, setEditingEntidad] = useState<EntidadLegal | null>(null);
  const [entidadForm, setEntidadForm] = useState({
    razon_social: '', documento_fiscal: '', tipo_documento_fiscal: 'NIT',
    pais_codigo: 'CO', ciudad: '', direccion: '', tipo_contribuyente: 'Persona Jurídica',
    regimen_fiscal: '', es_principal: false,
  });
  const [savingEntidad, setSavingEntidad] = useState(false);

  const load = async () => {
    try {
      const { data: d } = await api.get(`/empresas/tenants/${tenantId}`);
      setData(d);
    } catch {
      setMsg({ type: 'err', text: t('super_admin.could_not_load', 'No se pudo cargar el tenant') });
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
      flash('ok', data.empresa.activa ? t('super_admin.tenant_deactivated', 'Tenant desactivado') : t('super_admin.tenant_activated', 'Tenant activado'));
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const cambiarPlan = async (plan_clave: string) => {
    try {
      await api.put(`/empresas/tenants/${tenantId}/plan`, { plan_clave });
      flash('ok', `${t('super_admin.plan_changed_to', 'Plan cambiado a')} ${PLANES.find(p => p.clave === plan_clave)?.nombre}`);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const cambiarTamano = async (tamano_clave: string) => {
    try {
      await api.put(`/empresas/tenants/${tenantId}/tamano`, { tamano_clave });
      flash('ok', t('super_admin.size_changed', 'Tamaño cambiado'));
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const cambiarEstado = async (estado: string) => {
    try {
      await api.put(`/empresas/tenants/${tenantId}/suscripcion-estado`, { estado });
      flash('ok', `${t('super_admin.state_changed_to', 'Estado cambiado a')} ${estado}`);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const extenderTrial = async (dias: number) => {
    try {
      await api.put(`/empresas/tenants/${tenantId}/extender-trial`, { dias });
      flash('ok', `${t('super_admin.trial_extended', 'Trial extendido')} ${dias} ${t('super_admin.days', 'días')}`);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const agregarModulo = async (modulo: string) => {
    try {
      await api.post(`/empresas/tenants/${tenantId}/modulos-extras`, { modulos: [modulo] });
      flash('ok', `${t('super_admin.module_added', 'Módulo agregado')}: ${modulo}`);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const quitarModulo = async (modulo: string) => {
    try {
      await api.delete(`/empresas/tenants/${tenantId}/modulos-extras/${modulo}`);
      flash('ok', `${t('super_admin.module_removed', 'Módulo removido')}: ${modulo}`);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || 'Error');
    }
  };

  const guardarInfo = async () => {
    setSavingInfo(true);
    try {
      await api.put(`/empresas/tenants/${tenantId}`, infoForm);
      flash('ok', t('super_admin.data_updated', 'Datos actualizados'));
      setEditingInfo(false);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || t('super_admin.error_saving', 'Error al guardar'));
    } finally {
      setSavingInfo(false);
    }
  };

  const abrirFormEntidad = (entidad?: EntidadLegal) => {
    if (entidad) {
      setEditingEntidad(entidad);
      setEntidadForm({
        razon_social: entidad.razon_social,
        documento_fiscal: entidad.documento_fiscal,
        tipo_documento_fiscal: entidad.tipo_documento_fiscal || 'NIT',
        pais_codigo: entidad.pais_codigo || 'CO',
        ciudad: entidad.ciudad || '',
        direccion: entidad.direccion || '',
        tipo_contribuyente: entidad.tipo_contribuyente || 'Persona Jurídica',
        regimen_fiscal: entidad.regimen_fiscal || '',
        es_principal: entidad.es_principal,
      });
    } else {
      setEditingEntidad(null);
      setEntidadForm({
        razon_social: '', documento_fiscal: '', tipo_documento_fiscal: 'NIT',
        pais_codigo: data?.empresa.pais_principal || 'CO', ciudad: '', direccion: '',
        tipo_contribuyente: 'Persona Jurídica', regimen_fiscal: '', es_principal: false,
      });
    }
    setShowEntidadForm(true);
  };

  const guardarEntidad = async () => {
    setSavingEntidad(true);
    try {
      if (editingEntidad) {
        await api.put(`/empresas/tenants/${tenantId}/entidades-legales/${editingEntidad.id}`, entidadForm);
        flash('ok', t('super_admin.entity_updated', 'Entidad legal actualizada'));
      } else {
        await api.post(`/empresas/tenants/${tenantId}/entidades-legales`, entidadForm);
        flash('ok', t('super_admin.entity_created', 'Entidad legal creada'));
      }
      setShowEntidadForm(false);
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || t('super_admin.error_saving_entity', 'Error al guardar entidad'));
    } finally {
      setSavingEntidad(false);
    }
  };

  const eliminarEntidad = async (entidadId: string) => {
    if (!confirm(t('super_admin.confirm_delete_entity', '¿Eliminar esta entidad legal?'))) return;
    try {
      await api.delete(`/empresas/tenants/${tenantId}/entidades-legales/${entidadId}`);
      flash('ok', t('super_admin.entity_deleted', 'Entidad legal eliminada'));
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || t('super_admin.error_deleting', 'Error al eliminar'));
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

  const Section = ({ sid, title, icon: Icon, badge, children }: { sid: string; title: string; icon: any; badge?: string; children: React.ReactNode }) => (
    <div className="bg-white rounded-xl border shadow-sm">
      <button
        onClick={() => setOpenSection(openSection === sid ? '' : sid)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <span className="flex items-center gap-2 font-semibold text-gray-900">
          <Icon size={18} className="text-indigo-600" /> {title}
          {badge && <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{badge}</span>}
        </span>
        {openSection === sid ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
      </button>
      {openSection === sid && <div className="border-t px-5 py-4">{children}</div>}
    </div>
  );

  if (loading) return <div className="flex items-center justify-center py-20 text-gray-400">{t('common.loading', 'Cargando...')}</div>;
  if (!data) return <div className="text-center py-20 text-red-500">{t('super_admin.tenant_not_found', 'Tenant no encontrado')}</div>;

  const { empresa, suscripcion, usuarios, roles, modulos, referencia, entidades_legales } = data;
  const planInfo = PLANES.find(p => p.clave === suscripcion?.plan_clave);

  const paises = referencia?.paises || [];
  const monedas = referencia?.monedas || [];
  const tamanos = referencia?.tamanos || [];
  const plantillas = referencia?.plantillas || [];

  const tamanoInfo = tamanos.find(t => t.clave === suscripcion?.tamano_clave);
  const paisInfo = paises.find(p => p.codigo === empresa.pais_principal);
  const monedaInfo = monedas.find(m => m.codigo === empresa.moneda_reporte);
  const sectorInfo = plantillas.find(p => p.clave === empresa.plantilla_sector);

  const grupoModulos = modulos.catalogo.reduce<Record<string, typeof modulos.catalogo>>((acc, m) => {
    const g = m.grupo || m.categoria || 'otros';
    if (!acc[g]) acc[g] = [];
    acc[g].push(m);
    return acc;
  }, {});

  const startEditInfo = () => {
    setInfoForm({
      pais_principal: empresa.pais_principal,
      moneda_reporte: empresa.moneda_reporte,
      idioma_default: empresa.idioma_default,
      plantilla_sector: empresa.plantilla_sector || '',
      ciudad: empresa.ciudad || '',
      direccion: empresa.direccion || '',
      email: empresa.email || '',
      telefono: empresa.telefono || '',
    });
    setEditingInfo(true);
  };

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
            <p className="text-sm text-gray-500">
              <span className="font-mono">{empresa.slug}</span>
              {' · '}
              <span className="inline-flex items-center gap-1">
                <Globe size={12} /> {paisInfo?.nombre || empresa.pais_principal}
              </span>
              {' · '}
              <span>{monedaInfo ? `${monedaInfo.simbolo} ${monedaInfo.codigo}` : empresa.moneda_reporte}</span>
            </p>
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
          {empresa.activa ? <><ToggleRight size={16} /> {t('super_admin.deactivate', 'Desactivar')}</> : <><ToggleLeft size={16} /> {t('super_admin.activate', 'Activar')}</>}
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
            {suscripcion?.plan_nombre || t('super_admin.no_plan', 'Sin plan')}
          </div>
          <div className="text-[10px] text-gray-400 mt-1 uppercase">{t('super_admin.plan', 'Plan')}</div>
        </div>
        <div className="bg-white rounded-xl border p-4 text-center">
          <div className="text-lg font-bold text-gray-900">
            {tamanoInfo?.nombre || '—'}
            {tamanoInfo && <span className="text-xs text-indigo-500 ml-1">{'\u00D7'}{Number(tamanoInfo.multiplicador).toFixed(2)}</span>}
          </div>
          <div className="text-[10px] text-gray-400 uppercase">{t('super_admin.size', 'Tamaño')}</div>
        </div>
        <div className="bg-white rounded-xl border p-4 text-center">
          <div className="flex items-center justify-center gap-1 text-lg font-bold text-blue-600"><Users size={16} /> {usuarios.length}</div>
          <div className="text-[10px] text-gray-400 uppercase">{t('super_admin.users', 'Usuarios')}</div>
        </div>
        <div className="bg-white rounded-xl border p-4 text-center">
          <div className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${estadoBadge(empresa.estado_licencia)}`}>
            {empresa.estado_licencia}
          </div>
          <div className="text-[10px] text-gray-400 mt-1 uppercase">{t('super_admin.license', 'Licencia')}</div>
        </div>
      </div>

      {/* Sections */}
      <Section sid="info" title={t('super_admin.general_info', 'Información General')} icon={Building2}>
        {!editingInfo ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              {([
                [t('super_admin.business_name', 'Razón Social'), empresa.razon_social],
                [t('super_admin.trade_name', 'Nombre Comercial'), empresa.nombre_comercial],
                ['NIT', empresa.nit],
                [t('super_admin.country', 'País'), paisInfo ? `${paisInfo.nombre} (${paisInfo.codigo})` : empresa.pais_principal],
                [t('super_admin.city', 'Ciudad'), empresa.ciudad || '\u2014'],
                [t('super_admin.currency', 'Moneda'), monedaInfo ? `${monedaInfo.nombre} (${monedaInfo.simbolo})` : empresa.moneda_reporte],
                [t('super_admin.language', 'Idioma'), empresa.idioma_default],
                [t('super_admin.sector', 'Sector'), sectorInfo?.nombre || empresa.plantilla_sector || '\u2014'],
                [t('super_admin.email', 'Email'), empresa.email || '\u2014'],
                [t('super_admin.phone', 'Teléfono'), empresa.telefono || '\u2014'],
                [t('super_admin.created', 'Creado'), new Date(empresa.created_at).toLocaleDateString('es')],
                ['Onboarding', empresa.estado_onboarding],
              ] as [string, string][]).map(([label, val]) => (
                <div key={label}>
                  <span className="text-gray-500 text-xs block">{label}</span>
                  <span className="font-medium">{val}</span>
                </div>
              ))}
            </div>
            <button onClick={startEditInfo} className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">
              {t('super_admin.edit_info', 'Editar información')}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <label className="text-gray-500 text-xs block mb-1">{t('super_admin.country', 'País')}</label>
                <select
                  value={infoForm.pais_principal}
                  onChange={e => setInfoForm({ ...infoForm, pais_principal: e.target.value })}
                  className="w-full border rounded-lg px-3 py-1.5 text-sm"
                >
                  {paises.map(p => <option key={p.codigo} value={p.codigo}>{p.nombre} ({p.codigo})</option>)}
                </select>
              </div>
              <div>
                <label className="text-gray-500 text-xs block mb-1">{t('super_admin.currency', 'Moneda')}</label>
                <select
                  value={infoForm.moneda_reporte}
                  onChange={e => setInfoForm({ ...infoForm, moneda_reporte: e.target.value })}
                  className="w-full border rounded-lg px-3 py-1.5 text-sm"
                >
                  {monedas.map(m => <option key={m.codigo} value={m.codigo}>{m.nombre} ({m.simbolo})</option>)}
                </select>
              </div>
              <div>
                <label className="text-gray-500 text-xs block mb-1">{t('super_admin.language', 'Idioma')}</label>
                <select
                  value={infoForm.idioma_default}
                  onChange={e => setInfoForm({ ...infoForm, idioma_default: e.target.value })}
                  className="w-full border rounded-lg px-3 py-1.5 text-sm"
                >
                  <option value="es-CO">Espanol (Colombia)</option>
                  <option value="es-MX">Espanol (Mexico)</option>
                  <option value="en">English</option>
                  <option value="pt-BR">Portugues (Brasil)</option>
                </select>
              </div>
              <div>
                <label className="text-gray-500 text-xs block mb-1">{t('super_admin.sector', 'Sector')}</label>
                <select
                  value={infoForm.plantilla_sector}
                  onChange={e => setInfoForm({ ...infoForm, plantilla_sector: e.target.value })}
                  className="w-full border rounded-lg px-3 py-1.5 text-sm"
                >
                  <option value="">{t('super_admin.no_sector', 'Sin sector')}</option>
                  {plantillas.map(p => <option key={p.clave} value={p.clave}>{p.nombre}</option>)}
                </select>
              </div>
              <div>
                <label className="text-gray-500 text-xs block mb-1">{t('super_admin.city', 'Ciudad')}</label>
                <input
                  value={infoForm.ciudad}
                  onChange={e => setInfoForm({ ...infoForm, ciudad: e.target.value })}
                  className="w-full border rounded-lg px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="text-gray-500 text-xs block mb-1">{t('super_admin.address', 'Dirección')}</label>
                <input
                  value={infoForm.direccion}
                  onChange={e => setInfoForm({ ...infoForm, direccion: e.target.value })}
                  className="w-full border rounded-lg px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="text-gray-500 text-xs block mb-1">{t('super_admin.email', 'Email')}</label>
                <input
                  type="email"
                  value={infoForm.email}
                  onChange={e => setInfoForm({ ...infoForm, email: e.target.value })}
                  className="w-full border rounded-lg px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="text-gray-500 text-xs block mb-1">{t('super_admin.phone', 'Teléfono')}</label>
                <input
                  value={infoForm.telefono}
                  onChange={e => setInfoForm({ ...infoForm, telefono: e.target.value })}
                  className="w-full border rounded-lg px-3 py-1.5 text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={guardarInfo}
                disabled={savingInfo}
                className="flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition"
              >
                <Save size={14} /> {savingInfo ? t('common.saving', 'Guardando...') : t('common.save', 'Guardar')}
              </button>
              <button onClick={() => setEditingInfo(false)} className="text-gray-500 hover:text-gray-700 text-sm px-3 py-1.5">
                {t('common.cancel', 'Cancelar')}
              </button>
            </div>
          </div>
        )}
      </Section>

      <Section sid="suscripcion" title={t('super_admin.subscription_plan', 'Suscripción y Plan')} icon={CreditCard}>
        {suscripcion ? (
          <div className="space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-gray-500 text-xs block">{t('super_admin.current_plan', 'Plan Actual')}</span>
                <span className={`inline-block mt-1 rounded-full px-3 py-1 text-xs font-medium ${planInfo?.color || 'bg-gray-100'}`}>
                  {suscripcion.plan_nombre}
                </span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block">{t('super_admin.status', 'Estado')}</span>
                <span className={`inline-block mt-1 rounded-full px-3 py-1 text-xs font-medium ${estadoBadge(suscripcion.estado)}`}>
                  {suscripcion.estado}
                </span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block">{t('super_admin.expires', 'Vence')}</span>
                <span className="font-medium">{suscripcion.fecha_fin ? new Date(suscripcion.fecha_fin).toLocaleDateString('es') : '\u2014'}</span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block">{t('super_admin.monthly_amount', 'Monto Mensual')}</span>
                <span className="font-medium">${Number(suscripcion.monto_mensual).toLocaleString('es')} {empresa.moneda_reporte}</span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block">{t('super_admin.size', 'Tamaño')}</span>
                <span className="font-medium capitalize">{tamanoInfo?.nombre || suscripcion.tamano_clave || '\u2014'}</span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block">{t('super_admin.perpetual', 'Perpetua')}</span>
                <span className="font-medium">{suscripcion.licencia_perpetua ? t('common.yes', 'Sí') : t('common.no', 'No')}</span>
              </div>
            </div>

            {/* Cambiar plan */}
            <div>
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide block mb-2">{t('super_admin.change_plan', 'Cambiar Plan')}</span>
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

            {/* Cambiar tamano */}
            {tamanos.length > 0 && (
              <div>
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide block mb-2">{t('super_admin.company_size', 'Tamaño de Empresa')}</span>
                <div className="flex flex-wrap gap-2">
                  {tamanos.map(t => (
                    <button
                      key={t.clave}
                      onClick={() => cambiarTamano(t.clave)}
                      disabled={t.clave === suscripcion.tamano_clave}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        t.clave === suscripcion.tamano_clave
                          ? 'bg-indigo-100 text-indigo-800 border-indigo-300 border-2 cursor-default'
                          : 'border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
                      }`}
                    >
                      {t.nombre} <span className="text-gray-400">{'\u00D7'}{Number(t.multiplicador).toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Estado suscripcion */}
            <div>
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide block mb-2">{t('super_admin.subscription_state', 'Estado de Suscripción')}</span>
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
              <span className="text-xs font-semibold text-gray-700">{t('super_admin.extend_trial', 'Extender Trial')}:</span>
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
          <p className="text-sm text-gray-400">{t('super_admin.no_active_subscription', 'Sin suscripción activa')}</p>
        )}
      </Section>

      <Section sid="datos-demo" title={t('super_admin.test_data', 'Datos de Prueba')} icon={Package}>
        <div className="flex items-center gap-4">
          <p className="text-sm text-gray-500">{t('super_admin.demo_description', 'Genera clientes, activos, OTs, facturas y productos de ejemplo para este tenant.')}</p>
          <button
            onClick={async () => {
              if (!confirm(t('super_admin.confirm_generate_demo', '¿Generar datos demo para este tenant?'))) return;
              try {
                const { data } = await api.post(`/empresas/tenants/${tenantId}/datos-demo`);
                alert(`${t('super_admin.data_generated', 'Datos generados')}: ${data.clientes} ${t('super_admin.clients', 'clientes')}, ${data.activos} ${t('super_admin.assets_label', 'activos')}, ${data.ordenes_trabajo} OTs, ${data.facturas} ${t('super_admin.invoices_label', 'facturas')}, ${data.productos} ${t('super_admin.products_label', 'productos')}`);
              } catch (e: any) {
                alert(e?.response?.data?.message || t('super_admin.error_generating_data', 'Error al generar datos'));
              }
            }}
            className="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition"
          >
            {t('super_admin.generate_demo_data', 'Generar Datos Demo')}
          </button>
        </div>
      </Section>

      <Section sid="modulos" title={t('super_admin.enabled_modules', 'Módulos Habilitados')} icon={Package}>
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
            <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-1" /> {t('super_admin.from_plan', 'Del plan')}
            <span className="inline-block w-2 h-2 rounded-full bg-purple-400 ml-3 mr-1" /> {t('super_admin.extra', 'Extra')}
            <span className="inline-block w-2 h-2 rounded-full bg-gray-300 ml-3 mr-1" /> {t('super_admin.not_enabled', 'No habilitado')}
          </div>
        </div>
      </Section>

      <Section sid="entidades" title={t('super_admin.legal_entities', 'Entidades Legales')} icon={Landmark} badge={String(entidades_legales?.length || 0)}>
        <div className="space-y-3">
          {entidades_legales && entidades_legales.length > 0 && entidades_legales.map(el => {
            const elPais = paises.find(p => p.codigo === el.pais_codigo);
            return (
              <div key={el.id} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <Landmark size={16} className={el.es_principal ? 'text-indigo-600' : 'text-gray-400'} />
                  <div>
                    <div className="font-medium text-sm flex items-center gap-2">
                      {el.razon_social}
                      {el.es_principal && <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">{t('super_admin.primary', 'Principal')}</span>}
                    </div>
                    <div className="text-xs text-gray-500">
                      {el.documento_fiscal} ({el.tipo_documento_fiscal}) {'\u00B7'} {elPais?.nombre || el.pais_codigo} {'\u00B7'} {el.regimen_fiscal || t('super_admin.no_regime', 'Sin régimen')}
                      {el.ciudad && <> {'\u00B7'} {el.ciudad}</>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium ${el.activa ? 'text-green-600' : 'text-red-500'}`}>
                    {el.activa ? t('common.active', 'Activa') : t('common.inactive', 'Inactiva')}
                  </span>
                  <button onClick={() => abrirFormEntidad(el)} className="p-1 text-gray-400 hover:text-indigo-600"><Edit2 size={14} /></button>
                  <button onClick={() => eliminarEntidad(el.id)} className="p-1 text-gray-400 hover:text-red-600"><Trash2 size={14} /></button>
                </div>
              </div>
            );
          })}
          {(!entidades_legales || entidades_legales.length === 0) && !showEntidadForm && (
            <div className="text-center py-4 text-gray-400">
              <Landmark size={24} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm">{t('super_admin.no_legal_entities', 'Sin entidades legales registradas')}</p>
            </div>
          )}
          {!showEntidadForm && (
            <button onClick={() => abrirFormEntidad()} className="w-full flex items-center justify-center gap-1 py-2 border-2 border-dashed rounded-lg text-sm text-indigo-600 hover:bg-indigo-50">
              <Plus size={16} /> {t('super_admin.add_legal_entity', 'Agregar entidad legal')}
            </button>
          )}
          {showEntidadForm && (
            <div className="border rounded-lg p-4 bg-gray-50 space-y-3">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-sm">{editingEntidad ? t('super_admin.edit', 'Editar') : t('super_admin.new', 'Nueva')} {t('super_admin.legal_entity', 'Entidad Legal')}</h4>
                <button onClick={() => setShowEntidadForm(false)} className="p-1 text-gray-400 hover:text-gray-600"><X size={16} /></button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">{t('super_admin.business_name', 'Razón Social')} *</label>
                  <input value={entidadForm.razon_social} onChange={e => setEntidadForm({ ...entidadForm, razon_social: e.target.value })}
                    className="w-full border rounded px-3 py-1.5 text-sm" placeholder="Nombre legal de la entidad" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">{t('super_admin.country', 'País')} *</label>
                  <select value={entidadForm.pais_codigo} onChange={e => setEntidadForm({ ...entidadForm, pais_codigo: e.target.value })}
                    className="w-full border rounded px-3 py-1.5 text-sm bg-white">
                    {paises.map(p => <option key={p.codigo} value={p.codigo}>{p.nombre}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">{t('super_admin.fiscal_document', 'Documento Fiscal')} *</label>
                  <input value={entidadForm.documento_fiscal} onChange={e => setEntidadForm({ ...entidadForm, documento_fiscal: e.target.value })}
                    className="w-full border rounded px-3 py-1.5 text-sm" placeholder="Ej: 900.123.456-7" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">{t('super_admin.document_type', 'Tipo Documento')}</label>
                  <select value={entidadForm.tipo_documento_fiscal} onChange={e => setEntidadForm({ ...entidadForm, tipo_documento_fiscal: e.target.value })}
                    className="w-full border rounded px-3 py-1.5 text-sm bg-white">
                    <option value="NIT">NIT (Colombia)</option>
                    <option value="RFC">RFC (México)</option>
                    <option value="RUC">RUC (Perú/Ecuador)</option>
                    <option value="CNPJ">CNPJ (Brasil)</option>
                    <option value="RUT">RUT (Chile)</option>
                    <option value="CUIT">CUIT (Argentina)</option>
                    <option value="NIF">NIF (Genérico)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">{t('super_admin.city', 'Ciudad')}</label>
                  <input value={entidadForm.ciudad} onChange={e => setEntidadForm({ ...entidadForm, ciudad: e.target.value })}
                    className="w-full border rounded px-3 py-1.5 text-sm" placeholder={t('super_admin.city', 'Ciudad')} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">{t('super_admin.taxpayer_type', 'Tipo Contribuyente')}</label>
                  <select value={entidadForm.tipo_contribuyente} onChange={e => setEntidadForm({ ...entidadForm, tipo_contribuyente: e.target.value })}
                    className="w-full border rounded px-3 py-1.5 text-sm bg-white">
                    <option value="Persona Jurídica">Persona Jurídica</option>
                    <option value="Persona Natural">Persona Natural</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">{t('super_admin.address', 'Dirección')}</label>
                  <input value={entidadForm.direccion} onChange={e => setEntidadForm({ ...entidadForm, direccion: e.target.value })}
                    className="w-full border rounded px-3 py-1.5 text-sm" placeholder={t('super_admin.fiscal_address', 'Dirección fiscal')} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">{t('super_admin.fiscal_regime', 'Régimen Fiscal')}</label>
                  <input value={entidadForm.regimen_fiscal} onChange={e => setEntidadForm({ ...entidadForm, regimen_fiscal: e.target.value })}
                    className="w-full border rounded px-3 py-1.5 text-sm" placeholder="Ej: Responsable de IVA" />
                </div>
                <div className="flex items-center gap-2 pt-5">
                  <input type="checkbox" id="es_principal" checked={entidadForm.es_principal}
                    onChange={e => setEntidadForm({ ...entidadForm, es_principal: e.target.checked })}
                    className="rounded border-gray-300" />
                  <label htmlFor="es_principal" className="text-sm">{t('super_admin.primary_entity', 'Entidad principal')}</label>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={guardarEntidad} disabled={savingEntidad || !entidadForm.razon_social || !entidadForm.documento_fiscal}
                  className="flex items-center gap-1 bg-indigo-600 text-white px-4 py-1.5 rounded text-sm hover:bg-indigo-700 disabled:opacity-50">
                  <Save size={14} /> {savingEntidad ? t('common.saving', 'Guardando...') : t('common.save', 'Guardar')}
                </button>
                <button onClick={() => setShowEntidadForm(false)} className="px-4 py-1.5 border rounded text-sm hover:bg-gray-100">{t('common.cancel', 'Cancelar')}</button>
              </div>
            </div>
          )}
        </div>
      </Section>

      <Section sid="usuarios" title={`Usuarios (${usuarios.length})`} icon={Users}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50/80">
                <th className="px-3 py-2 text-left font-semibold text-gray-600">{t('common.name', 'Nombre')}</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-600">Email</th>
                <th className="px-3 py-2 text-center font-semibold text-gray-600">Rol</th>
                <th className="px-3 py-2 text-center font-semibold text-gray-600">{t('common.status', 'Estado')}</th>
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
                      {u.rol?.nombre || '\u2014'}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-center">
                    {u.activo
                      ? <span className="text-green-600 text-xs font-medium">{t('common.active', 'Activo')}</span>
                      : <span className="text-red-600 text-xs font-medium">{t('common.inactive', 'Inactivo')}</span>}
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
                  {r.permisos.length > 8 && <span className="text-[10px] text-gray-400">+{r.permisos.length - 8} mas</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section sid="config" title="Configuracion" icon={Settings}>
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
