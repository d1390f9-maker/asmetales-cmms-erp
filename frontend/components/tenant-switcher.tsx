'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { Building2, ChevronDown, Check, Search, ArrowLeft, Shield, LayoutDashboard } from 'lucide-react';
import api from '@/lib/api';
import { useContextoEmpresa, clearContextoCache } from '@/lib/use-contexto';

interface Tenant {
  id: string;
  nombre_comercial: string;
  razon_social?: string;
  pais_principal: string;
  moneda_reporte: string;
  activa: boolean;
  plan_nombre?: string;
  slug?: string;
}

const FLAG: Record<string, string> = {
  CO: '\uD83C\uDDE8\uD83C\uDDF4', MX: '\uD83C\uDDF2\uD83C\uDDFD', BR: '\uD83C\uDDE7\uD83C\uDDF7', CL: '\uD83C\uDDE8\uD83C\uDDF1',
  PE: '\uD83C\uDDF5\uD83C\uDDEA', AR: '\uD83C\uDDE6\uD83C\uDDF7', EC: '\uD83C\uDDEA\uD83C\uDDE8', UY: '\uD83C\uDDFA\uD83C\uDDFE',
  CR: '\uD83C\uDDE8\uD83C\uDDF7', GT: '\uD83C\uDDEC\uD83C\uDDF9', BO: '\uD83C\uDDE7\uD83C\uDDF4', PY: '\uD83C\uDDF5\uD83C\uDDFE',
  PA: '\uD83C\uDDF5\uD83C\uDDE6', DO: '\uD83C\uDDE9\uD83C\uDDF4', TT: '\uD83C\uDDF9\uD83C\uDDF9', JM: '\uD83C\uDDEF\uD83C\uDDF2',
  HT: '\uD83C\uDDED\uD83C\uDDF9', SR: '\uD83C\uDDF8\uD83C\uDDF7', HN: '\uD83C\uDDED\uD83C\uDDF3', NI: '\uD83C\uDDF3\uD83C\uDDEE',
  SV: '\uD83C\uDDF8\uD83C\uDDFB', CU: '\uD83C\uDDE8\uD83C\uDDFA', VE: '\uD83C\uDDFB\uD83C\uDDEA',
};

function getOriginalToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('original_token');
}

function getOriginalUser(): any {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('original_user');
  return raw ? JSON.parse(raw) : null;
}

function isImpersonating(): boolean {
  return !!getOriginalToken();
}

export { isImpersonating, getOriginalUser };

export default function TenantSwitcher() {
  const { contexto } = useContextoEmpresa();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [open, setOpen] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [search, setSearch] = useState('');
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const u = JSON.parse(raw);
        setIsSuperAdmin(u.es_super_admin === true);
      }
    } catch {}
  }, []);

  const impersonating = isImpersonating();

  useEffect(() => {
    if (isSuperAdmin && tenants.length === 0) {
      api.get('/empresas/tenants').then(r => setTenants(r.data)).catch(() => {});
    }
  }, [isSuperAdmin, tenants.length]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) { setOpen(false); setSearch(''); }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => searchRef.current?.focus(), 50);
  }, [open]);

  const filtered = useMemo(() => {
    if (!search.trim()) return tenants;
    const q = search.toLowerCase();
    return tenants.filter(t =>
      t.nombre_comercial?.toLowerCase().includes(q) ||
      t.razon_social?.toLowerCase().includes(q) ||
      t.pais_principal?.toLowerCase().includes(q) ||
      t.slug?.toLowerCase().includes(q)
    );
  }, [tenants, search]);

  if (!isSuperAdmin) return null;

  const viewingTenant = impersonating
    ? tenants.find(t => t.id === contexto?.empresa_id)
    : null;

  const switchTenant = async (tenantId: string) => {
    if (impersonating && tenantId === contexto?.empresa_id) { setOpen(false); setSearch(''); return; }
    setSwitching(true);
    try {
      if (!impersonating) {
        localStorage.setItem('original_token', localStorage.getItem('token') || '');
        localStorage.setItem('original_user', localStorage.getItem('user') || '{}');
      }
      const { data } = await api.post(`/empresas/tenants/${tenantId}/impersonar`);
      localStorage.setItem('token', data.access_token);
      const prevUser = JSON.parse(localStorage.getItem('user') || '{}');
      localStorage.setItem('user', JSON.stringify({
        ...prevUser,
        empresa_id: tenantId,
        empresa_nombre: data.tenant.nombre_comercial,
      }));
      clearContextoCache();
      window.location.reload();
    } catch {
      alert('Error al cambiar de tenant');
    } finally {
      setSwitching(false);
      setOpen(false);
      setSearch('');
    }
  };

  const returnToPlatform = () => {
    const origToken = getOriginalToken();
    const origUser = getOriginalUser();
    if (origToken && origUser) {
      localStorage.setItem('token', origToken);
      localStorage.setItem('user', JSON.stringify(origUser));
      localStorage.removeItem('original_token');
      localStorage.removeItem('original_user');
      clearContextoCache();
      window.location.reload();
    }
  };

  return (
    <>
      {impersonating && (
        <div className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-center gap-3 bg-amber-500 px-4 py-1.5 text-xs font-medium text-white shadow-md">
          <Shield size={14} />
          <span>
            Visualizando tenant: <strong>{contexto?.empresa_nombre || viewingTenant?.nombre_comercial}</strong>
            {viewingTenant && ` (${FLAG[viewingTenant.pais_principal] || ''} ${viewingTenant.pais_principal} · ${viewingTenant.moneda_reporte})`}
          </span>
          <button
            onClick={returnToPlatform}
            className="ml-2 flex items-center gap-1 rounded bg-white/20 px-2.5 py-0.5 text-xs font-semibold hover:bg-white/30 transition"
          >
            <ArrowLeft size={12} />
            Volver a Plataforma
          </button>
        </div>
      )}

      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen(!open)}
          className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
            impersonating
              ? 'border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100'
              : 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
          }`}
          disabled={switching}
        >
          {impersonating ? <Building2 size={14} /> : <LayoutDashboard size={14} />}
          <span className="hidden sm:inline max-w-[160px] truncate">
            {switching
              ? 'Cambiando...'
              : impersonating
                ? viewingTenant?.nombre_comercial || 'Tenant'
                : 'Seleccionar Tenant'}
          </span>
          <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <div className="absolute right-0 top-full z-50 mt-1 w-96 rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="sticky top-0 border-b bg-white p-3 space-y-2 rounded-t-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Clientes Licenciados ({tenants.length})
                </h3>
                {impersonating && (
                  <button
                    onClick={returnToPlatform}
                    className="flex items-center gap-1 rounded bg-indigo-100 px-2 py-1 text-[10px] font-semibold text-indigo-700 hover:bg-indigo-200 transition"
                  >
                    <LayoutDashboard size={10} />
                    Vista Plataforma
                  </button>
                )}
              </div>
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  ref={searchRef}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Buscar por nombre, pais, slug..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-indigo-400 focus:bg-white"
                />
              </div>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="px-4 py-6 text-center text-xs text-slate-400">
                  No se encontraron tenants
                </div>
              ) : (
                filtered.map(t => {
                  const isViewing = impersonating && t.id === contexto?.empresa_id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => switchTenant(t.id)}
                      className={`flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-indigo-50 transition ${
                        isViewing ? 'bg-amber-50 border-l-2 border-amber-500' : ''
                      }`}
                    >
                      <span className="text-lg shrink-0">{FLAG[t.pais_principal] || '\uD83C\uDFF3\uFE0F'}</span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium text-slate-800">{t.nombre_comercial}</div>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400">
                          <span>{t.pais_principal}</span>
                          <span className="text-slate-200">|</span>
                          <span>{t.moneda_reporte}</span>
                          {t.plan_nombre && (
                            <>
                              <span className="text-slate-200">|</span>
                              <span className="text-indigo-400">{t.plan_nombre}</span>
                            </>
                          )}
                        </div>
                      </div>
                      {isViewing && <Check size={16} className="shrink-0 text-amber-600" />}
                      {!t.activa && (
                        <span className="shrink-0 rounded bg-red-100 px-1.5 py-0.5 text-[9px] font-medium text-red-600">
                          Inactivo
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
