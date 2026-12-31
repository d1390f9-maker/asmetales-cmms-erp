'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, User, Search, X, Bell, Globe, FileText, Package, Wrench, Users2, ClipboardList, Boxes } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useSidebarCounts } from '@/lib/use-sidebar-counts';
import { useTranslation } from '@/lib/i18n-context';
import { useContextoEmpresa } from '@/lib/use-contexto';
import TenantSwitcher, { isImpersonating } from './tenant-switcher';
import api from '@/lib/api';

const TIPO_ICONS: Record<string, { icon: any; label: string }> = {
  cliente: { icon: Users2, label: 'Cliente' },
  activo: { icon: Wrench, label: 'Activo' },
  factura: { icon: FileText, label: 'Factura' },
  orden_trabajo: { icon: ClipboardList, label: 'OT' },
  producto: { icon: Package, label: 'Producto' },
  orden_servicio: { icon: Boxes, label: 'OS' },
};

const LOCALES = [
  { code: 'es-CO', label: 'ES-CO', flag: '\uD83C\uDDE8\uD83C\uDDF4' },
  { code: 'es-MX', label: 'ES-MX', flag: '\uD83C\uDDF2\uD83C\uDDFD' },
  { code: 'en', label: 'EN', flag: '\uD83C\uDDFA\uD83C\uDDF8' },
  { code: 'pt-BR', label: 'PT-BR', flag: '\uD83C\uDDE7\uD83C\uDDF7' },
];

const SEARCH_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', keywords: 'inicio resumen' },
  { label: 'Activos', href: '/activos', keywords: 'equipos máquinas' },
  { label: 'Órdenes de Trabajo', href: '/ordenes-trabajo', keywords: 'ot mantenimiento' },
  { label: 'Planes PM', href: '/planes-pm', keywords: 'preventivo programación' },
  { label: 'Clientes', href: '/clientes', keywords: 'empresas contactos' },
  { label: 'Inventario', href: '/inventario', keywords: 'stock productos repuestos' },
  { label: 'Kardex', href: '/kardex', keywords: 'movimientos costo promedio' },
  { label: 'Cotizaciones', href: '/cotizaciones', keywords: 'propuestas comercial' },
  { label: 'Facturación', href: '/facturacion', keywords: 'facturas dian cufe' },
  { label: 'Cartera', href: '/cartera', keywords: 'cuentas cobrar recaudos' },
  { label: 'Compras', href: '/compras', keywords: 'ordenes compra proveedor' },
  { label: 'Tesorería', href: '/tesoreria', keywords: 'bancos cuentas saldo' },
  { label: 'Conciliación', href: '/conciliacion', keywords: 'bancaria movimientos' },
  { label: 'Nómina', href: '/nomina', keywords: 'empleados liquidación' },
  { label: 'Activos Fijos', href: '/activos-fijos', keywords: 'depreciación niif' },
  { label: 'Producción', href: '/produccion', keywords: 'bom materiales' },
  { label: 'POS', href: '/pos', keywords: 'punto venta ventas' },
  { label: 'Órdenes Servicio', href: '/ordenes-servicio', keywords: 'os servicio técnicos' },
  { label: 'Proyectos', href: '/proyectos', keywords: 'tareas avance' },
  { label: 'Proveedores', href: '/proveedores', keywords: 'suministros' },
  { label: 'Contabilidad', href: '/contabilidad', keywords: 'cuentas asientos balance' },
  { label: 'Remisiones', href: '/remisiones', keywords: 'despacho entrega' },
  { label: 'Inspecciones', href: '/inspecciones', keywords: '360 checklist' },
  { label: 'Horómetro', href: '/horometro', keywords: 'horas máquina' },
  { label: 'Usuarios', href: '/admin/usuarios', keywords: 'admin roles permisos' },
  { label: 'Backups', href: '/admin/backups', keywords: 'respaldo base datos' },
];

function LocaleSelector() {
  const { locale, setLocale } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LOCALES.find(l => l.code === locale) || LOCALES[0];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-600 hover:bg-slate-50"
      >
        <Globe size={14} />
        <span>{current.flag} {current.label}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 w-36 rounded-lg border border-slate-200 bg-white shadow-lg">
          {LOCALES.map(l => (
            <button
              key={l.code}
              onClick={() => { setLocale(l.code); setOpen(false); }}
              className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-blue-50 ${
                l.code === locale ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600'
              }`}
            >
              <span>{l.flag}</span> {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const counts = useSidebarCounts();
  const { contexto } = useContextoEmpresa();
  const totalAlerts = counts.ot_abiertas + counts.pm_vencidos + counts.stock_bajo + counts.cartera_vencida;

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [showAlerts, setShowAlerts] = useState(false);
  const [apiResults, setApiResults] = useState<any[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (query.length >= 2) {
      clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        api.get(`/dashboard/buscar?q=${encodeURIComponent(query)}`).then(r => setApiResults(r.data)).catch(() => setApiResults([]));
      }, 300);
    } else {
      setApiResults([]);
    }
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (alertRef.current && !alertRef.current.contains(e.target as Node)) setShowAlerts(false);
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === '/' && !searchOpen && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement) && !(e.target instanceof HTMLSelectElement)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => { document.removeEventListener('mousedown', handleClick); document.removeEventListener('keydown', handleKey); };
  }, [searchOpen]);

  const filtered = query.trim()
    ? SEARCH_ITEMS.filter(i => `${i.label} ${i.keywords}`.toLowerCase().includes(query.toLowerCase()))
    : [];

  const navigate = (href: string) => {
    setSearchOpen(false);
    setQuery('');
    router.push(href);
  };

  const alertItems = [
    { label: 'OTs abiertas/en proceso', count: counts.ot_abiertas, href: '/ordenes-trabajo', color: 'text-amber-600' },
    { label: 'Planes PM vencidos', count: counts.pm_vencidos, href: '/planes-pm', color: 'text-red-600' },
    { label: 'Repuestos bajo stock', count: counts.stock_bajo, href: '/inventario', color: 'text-red-600' },
    { label: 'Facturas vencidas', count: counts.cartera_vencida, href: '/cartera', color: 'text-orange-600' },
  ].filter(a => a.count > 0);

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 pl-16 sm:px-6 lg:pl-6">
      {searchOpen ? (
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => { if (e.key === 'Escape') { setSearchOpen(false); setQuery(''); } if (e.key === 'Enter' && filtered.length > 0) navigate(filtered[0].href); }}
            placeholder="Buscar módulo, cliente, activo, factura..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-9 text-sm outline-none focus:border-blue-500 focus:bg-white"
          />
          <button onClick={() => { setSearchOpen(false); setQuery(''); }} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            <X size={16} />
          </button>
          {(filtered.length > 0 || apiResults.length > 0) && (
            <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-80 overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg">
              {filtered.length > 0 && (
                <>
                  <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Módulos</div>
                  {filtered.map(i => (
                    <button key={i.href} onClick={() => navigate(i.href)} className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-slate-700 hover:bg-blue-50">
                      {i.label}
                    </button>
                  ))}
                </>
              )}
              {apiResults.length > 0 && (
                <>
                  <div className="border-t px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Resultados</div>
                  {apiResults.map((r, i) => {
                    const info = TIPO_ICONS[r._tipo] || { icon: Search, label: r._tipo };
                    const Icon = info.icon;
                    return (
                      <button key={`${r._tipo}-${r.id}-${i}`} onClick={() => navigate(r._enlace)} className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-slate-700 hover:bg-blue-50">
                        <Icon size={14} className="shrink-0 text-slate-400" />
                        <div className="min-w-0 flex-1">
                          <span className="font-medium">{r.nombre}</span>
                          {r.codigo && <span className="ml-2 text-xs text-slate-400">{r.codigo}</span>}
                        </div>
                        <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">{info.label}</span>
                      </button>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>
      ) : (
        <button onClick={() => setSearchOpen(true)} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-400 hover:border-slate-300 hover:bg-white">
          <Search size={14} />
          <span className="hidden sm:inline">Buscar...</span>
          <kbd className="ml-2 hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-mono text-slate-400 sm:inline">/</kbd>
        </button>
      )}

      <div className="flex items-center gap-3">
        <TenantSwitcher />
        <LocaleSelector />
        <div className="relative" ref={alertRef}>
          <button onClick={() => setShowAlerts(!showAlerts)} className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700">
            <Bell size={18} />
            {totalAlerts > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                {totalAlerts > 99 ? '99+' : totalAlerts}
              </span>
            )}
          </button>
          {showAlerts && (
            <div className="absolute right-0 top-full z-50 mt-1 w-72 rounded-lg border border-slate-200 bg-white shadow-lg">
              <div className="border-b px-4 py-2.5">
                <h3 className="text-sm font-semibold text-slate-700">Alertas del Sistema</h3>
              </div>
              {alertItems.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-slate-400">Sin alertas pendientes</div>
              ) : (
                <div className="max-h-64 overflow-y-auto">
                  {alertItems.map(a => (
                    <button key={a.label} onClick={() => { setShowAlerts(false); router.push(a.href); }} className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-slate-50">
                      <span className="text-sm text-slate-600">{a.label}</span>
                      <span className={`text-sm font-bold ${a.color}`}>{a.count}</span>
                    </button>
                  ))}
                </div>
              )}
              <button onClick={() => { setShowAlerts(false); router.push('/notificaciones'); }} className="block w-full border-t border-slate-100 px-4 py-2.5 text-center text-xs font-medium text-blue-600 hover:bg-blue-50">
                Ver centro de notificaciones
              </button>
            </div>
          )}
        </div>

        <div className={`hidden items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs md:flex ${
          isImpersonating() ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-500'
        }`}>
          <span className={`font-medium ${isImpersonating() ? 'text-amber-800' : 'text-slate-700'}`}>
            {isImpersonating() ? (contexto?.empresa_nombre || (user as any)?.empresa_nombre || 'Tenant') : 'Apeiron Suite'}
          </span>
          <span className={isImpersonating() ? 'text-amber-300' : 'text-slate-300'}>|</span>
          <span>{isImpersonating() ? (contexto?.moneda || 'COP') : 'Plataforma'}</span>
        </div>
        <button onClick={() => router.push('/perfil')} className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800 transition">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <User size={16} />
          </div>
          <span className="hidden sm:inline">{user?.nombre || 'Usuario'}</span>
        </button>
        <button
          onClick={logout}
          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100 hover:text-red-600"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Salir</span>
        </button>
      </div>
    </header>
  );
}
