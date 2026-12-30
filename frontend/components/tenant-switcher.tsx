'use client';

import { useState, useEffect, useRef } from 'react';
import { Building2, ChevronDown, Check } from 'lucide-react';
import api from '@/lib/api';
import { useContextoEmpresa, clearContextoCache } from '@/lib/use-contexto';

interface Tenant {
  id: string;
  nombre_comercial: string;
  pais_principal: string;
  moneda_reporte: string;
  activa: boolean;
}

const FLAG: Record<string, string> = {
  CO: '\uD83C\uDDE8\uD83C\uDDF4', MX: '\uD83C\uDDF2\uD83C\uDDFD', BR: '\uD83C\uDDE7\uD83C\uDDF7', CL: '\uD83C\uDDE8\uD83C\uDDF1',
  PE: '\uD83C\uDDF5\uD83C\uDDEA', AR: '\uD83C\uDDE6\uD83C\uDDF7', EC: '\uD83C\uDDEA\uD83C\uDDE8', UY: '\uD83C\uDDFA\uD83C\uDDFE',
  CR: '\uD83C\uDDE8\uD83C\uDDF7', GT: '\uD83C\uDDEC\uD83C\uDDF9', BO: '\uD83C\uDDE7\uD83C\uDDF4', PY: '\uD83C\uDDF5\uD83C\uDDFE',
  PA: '\uD83C\uDDF5\uD83C\uDDE6', DO: '\uD83C\uDDE9\uD83C\uDDF4', TT: '\uD83C\uDDF9\uD83C\uDDF9', JM: '\uD83C\uDDEF\uD83C\uDDF2',
  HT: '\uD83C\uDDED\uD83C\uDDF9', SR: '\uD83C\uDDF8\uD83C\uDDF7',
};

export default function TenantSwitcher() {
  const { contexto } = useContextoEmpresa();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [open, setOpen] = useState(false);
  const [switching, setSwitching] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const isSuperAdmin = contexto?.usuario?.es_super_admin;

  useEffect(() => {
    if (isSuperAdmin && tenants.length === 0) {
      api.get('/empresas/tenants').then(r => setTenants(r.data)).catch(() => {});
    }
  }, [isSuperAdmin, tenants.length]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  if (!isSuperAdmin) return null;

  const switchTenant = async (tenantId: string) => {
    if (tenantId === contexto?.empresa_id) { setOpen(false); return; }
    setSwitching(true);
    try {
      const { data } = await api.post(`/empresas/tenants/${tenantId}/impersonar`);
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify({ ...JSON.parse(localStorage.getItem('user') || '{}'), empresa_id: tenantId, empresa_nombre: data.tenant.nombre_comercial }));
      clearContextoCache();
      window.location.reload();
    } catch {
      alert('Error al cambiar de tenant');
    } finally {
      setSwitching(false);
      setOpen(false);
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100 transition"
        disabled={switching}
      >
        <Building2 size={14} />
        <span className="hidden sm:inline">{switching ? 'Cambiando...' : 'Cambiar Tenant'}</span>
        <ChevronDown size={12} />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 w-80 max-h-96 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
          <div className="sticky top-0 border-b bg-white px-4 py-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Tenants ({tenants.length})</h3>
          </div>
          {tenants.map(t => (
            <button
              key={t.id}
              onClick={() => switchTenant(t.id)}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-indigo-50 transition ${
                t.id === contexto?.empresa_id ? 'bg-indigo-50' : ''
              }`}
            >
              <span className="text-lg">{FLAG[t.pais_principal] || '\uD83C\uDFF3\uFE0F'}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium text-slate-800">{t.nombre_comercial}</div>
                <div className="text-[11px] text-slate-400">{t.pais_principal} · {t.moneda_reporte}</div>
              </div>
              {t.id === contexto?.empresa_id && <Check size={16} className="shrink-0 text-indigo-600" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
