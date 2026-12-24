'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Wrench, ClipboardList, CalendarClock,
  Users, Package, FileText, Menu, X, Cog, Settings,
  BookOpen, Receipt, Wallet, ShoppingCart, Landmark, Scale, CheckSquare,
  Archive, UserCheck, Building2, Factory, ShoppingBag, ClipboardCheck, FolderKanban,
  Shield, Tag, TrendingUp, History, ChevronLeft, ChevronRight, Truck,
  FileBox, ShoppingBasket, Clock, Gauge, Search, CalendarRange,
  GraduationCap, Bell, Database, Upload,
} from 'lucide-react';
import { useState, useEffect } from 'react';

const adminNav = [
  { href: '/admin/usuarios', label: 'Usuarios', icon: Users },
  { href: '/admin/roles', label: 'Roles y Permisos', icon: Shield },
  { href: '/admin/configuracion-dian', label: 'Config. DIAN', icon: Settings },
  { href: '/admin/backups', label: 'Backups', icon: Database },
  { href: '/admin/import-export', label: 'Import/Export', icon: Upload },
];

const cmmsNav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/activos', label: 'Activos', icon: Cog },
  { href: '/ordenes-trabajo', label: 'Órdenes de Trabajo', icon: Wrench },
  { href: '/planes-pm', label: 'Planes PM', icon: CalendarClock },
  { href: '/clientes', label: 'Clientes', icon: Users },
  { href: '/inventario', label: 'Inventario', icon: Package },
  { href: '/kardex', label: 'Kardex', icon: Archive },
  { href: '/cotizaciones', label: 'Cotizaciones', icon: FileText },
  { href: '/codigos-servicio', label: 'Códigos de Servicio', icon: Tag },
  { href: '/presupuesto-pm', label: 'Presupuesto PM', icon: TrendingUp },
  { href: '/consumo-repuestos', label: 'Consumo Repuestos', icon: History },
  { href: '/remisiones', label: 'Remisiones', icon: FileBox },
  { href: '/oc-clientes', label: 'OC Clientes', icon: ShoppingBasket },
  { href: '/registro-horas', label: 'Registro Horas', icon: Clock },
  { href: '/inspecciones', label: 'Inspecciones 360°', icon: Search },
  { href: '/horometro', label: 'Horómetro', icon: Gauge },
  { href: '/matriz-pm', label: 'Matriz Programación PM', icon: CalendarRange },
  { href: '/proveedores', label: 'Proveedores', icon: Truck },
  { href: '/portal-cliente', label: 'Portal Cliente', icon: Users },
  { href: '/aprendizaje', label: 'Aprendizaje Técnico', icon: GraduationCap },
  { href: '/notificaciones', label: 'Notificaciones', icon: Bell },
];

const erpNav = [
  { href: '/contabilidad', label: 'Contabilidad', icon: BookOpen },
  { href: '/balance-prueba', label: 'Balance de Prueba', icon: Scale },
  { href: '/facturacion', label: 'Facturación', icon: Receipt },
  { href: '/cartera', label: 'Cartera', icon: Wallet },
  { href: '/compras', label: 'Compras', icon: ShoppingCart },
  { href: '/tesoreria', label: 'Tesorería', icon: Landmark },
  { href: '/conciliacion', label: 'Conciliación', icon: CheckSquare },
  { href: '/nomina', label: 'Nómina', icon: UserCheck },
  { href: '/activos-fijos', label: 'Activos Fijos', icon: Building2 },
  { href: '/produccion', label: 'Producción/BOM', icon: Factory },
  { href: '/pos', label: 'Punto de Venta', icon: ShoppingBag },
  { href: '/ordenes-servicio', label: 'Órdenes de Servicio', icon: ClipboardCheck },
  { href: '/proyectos', label: 'Proyectos', icon: FolderKanban },
];

function NavSection({ title, items, pathname, onNavigate, collapsed }: {
  title: string;
  items: typeof cmmsNav;
  pathname: string;
  onNavigate: () => void;
  collapsed: boolean;
}) {
  return (
    <div>
      <div className={`mb-1 pt-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500 ${collapsed ? 'px-1 text-center' : 'px-3'}`}>
        {collapsed ? title.slice(0, 3) : title}
      </div>
      {items.map((item) => {
        const active = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            title={collapsed ? item.label : undefined}
            className={`group relative flex items-center rounded-lg text-sm font-medium transition-colors ${
              collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5'
            } ${
              active
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={18} />
            {!collapsed && item.label}
            {collapsed && (
              <span className="pointer-events-none absolute left-full ml-2 hidden whitespace-nowrap rounded-md bg-slate-800 px-2.5 py-1.5 text-xs text-white shadow-lg group-hover:block z-50">
                {item.label}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export default function Sidebar({ collapsed, onToggleCollapse }: { collapsed?: boolean; onToggleCollapse?: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const isCollapsed = collapsed ?? false;

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const u = JSON.parse(raw);
        setIsAdmin(u.es_super_admin === true || u.rol === 'administrador');
      }
    } catch {}
  }, []);

  return (
    <>
      <button
        className="fixed left-4 top-4 z-50 rounded-lg bg-slate-900 p-2 text-white lg:hidden"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-slate-900 text-white transition-all duration-300 lg:translate-x-0 ${
          isCollapsed ? 'w-16' : 'w-64'
        } ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className={`flex h-16 items-center border-b border-slate-700 ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-6'}`}>
          <ClipboardList size={24} className="text-blue-400 shrink-0" />
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold leading-tight">ASM·360° Suite</span>
              <span className="text-[10px] text-slate-400">CMMS + ERP</span>
            </div>
          )}
        </div>

        <nav className={`flex-1 space-y-1 overflow-y-auto py-2 ${isCollapsed ? 'px-1' : 'px-3'}`}>
          <NavSection title="CMMS" items={cmmsNav} pathname={pathname} onNavigate={() => setOpen(false)} collapsed={isCollapsed} />
          <div className="my-2 border-t border-slate-700/50" />
          <NavSection title="ERP" items={erpNav} pathname={pathname} onNavigate={() => setOpen(false)} collapsed={isCollapsed} />
          {isAdmin && (
            <>
              <div className="my-2 border-t border-slate-700/50" />
              <NavSection title="ADMINISTRACIÓN" items={adminNav} pathname={pathname} onNavigate={() => setOpen(false)} collapsed={isCollapsed} />
            </>
          )}
        </nav>

        <div className="border-t border-slate-700">
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className={`hidden lg:flex w-full items-center text-slate-400 hover:bg-slate-800 hover:text-white transition-colors ${
                isCollapsed ? 'justify-center px-2 py-3' : 'gap-3 px-6 py-3'
              }`}
              title={isCollapsed ? 'Expandir menú' : 'Colapsar menú'}
            >
              {isCollapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /><span className="text-xs">Colapsar</span></>}
            </button>
          )}
          {!isCollapsed && (
            <div className="px-6 py-3 text-xs text-slate-500">
              ASM·360° Suite v0.2
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
