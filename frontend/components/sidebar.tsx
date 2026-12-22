'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Wrench, ClipboardList, CalendarClock,
  Users, Package, FileText, Menu, X, Cog, Settings,
  BookOpen, Receipt, Wallet, ShoppingCart, Landmark, Scale, CheckSquare,
  Archive, UserCheck, Building2, Factory, ShoppingBag, ClipboardCheck, FolderKanban,
  Shield, Tag, TrendingUp, History,
} from 'lucide-react';
import { useState, useEffect } from 'react';

const adminNav = [
  { href: '/admin/usuarios', label: 'Usuarios', icon: Users },
  { href: '/admin/roles', label: 'Roles y Permisos', icon: Shield },
  { href: '/admin/configuracion-dian', label: 'Config. DIAN', icon: Settings },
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
  { href: '/portal-cliente', label: 'Portal Cliente', icon: Users },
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

function NavSection({ title, items, pathname, onNavigate }: {
  title: string;
  items: typeof cmmsNav;
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div>
      <div className="mb-1 px-3 pt-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
        {title}
      </div>
      {items.map((item) => {
        const active = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              active
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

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

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-900 text-white transition-transform lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-slate-700 px-6">
          <ClipboardList size={24} className="text-blue-400" />
          <div className="flex flex-col">
            <span className="text-sm font-bold leading-tight">ASM·360° Suite</span>
            <span className="text-[10px] text-slate-400">CMMS + ERP</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          <NavSection title="CMMS" items={cmmsNav} pathname={pathname} onNavigate={() => setOpen(false)} />
          <div className="my-2 border-t border-slate-700/50" />
          <NavSection title="ERP" items={erpNav} pathname={pathname} onNavigate={() => setOpen(false)} />
          {isAdmin && (
            <>
              <div className="my-2 border-t border-slate-700/50" />
              <NavSection title="ADMINISTRACIÓN" items={adminNav} pathname={pathname} onNavigate={() => setOpen(false)} />
            </>
          )}
        </nav>

        <div className="border-t border-slate-700 px-6 py-3 text-xs text-slate-500">
          ASM·360° Suite v0.2
        </div>
      </aside>
    </>
  );
}
