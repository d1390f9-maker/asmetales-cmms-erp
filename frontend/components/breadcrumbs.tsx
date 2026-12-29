'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

const LABELS: Record<string, string> = {
  dashboard: 'Dashboard',
  activos: 'Activos CMMS',
  'ordenes-trabajo': 'Órdenes de Trabajo',
  'planes-pm': 'Planes PM',
  'matriz-pm': 'Matriz PM',
  'presupuesto-pm': 'Presupuesto PM',
  clientes: 'Clientes',
  proveedores: 'Proveedores',
  inventario: 'Inventario',
  kardex: 'Kardex',
  cotizaciones: 'Cotizaciones',
  contabilidad: 'Contabilidad',
  'balance-prueba': 'Balance de Prueba',
  facturacion: 'Facturación',
  cartera: 'Cartera',
  compras: 'Compras',
  tesoreria: 'Tesorería',
  conciliacion: 'Conciliación',
  nomina: 'Nómina',
  'activos-fijos': 'Activos Fijos',
  produccion: 'Producción',
  pos: 'Punto de Venta',
  'ordenes-servicio': 'Órdenes de Servicio',
  proyectos: 'Proyectos',
  remisiones: 'Remisiones',
  inspecciones: 'Inspecciones 360°',
  horometro: 'Horómetro',
  'registro-horas': 'Registro de Horas',
  'consumo-repuestos': 'Consumo Repuestos',
  'oc-clientes': 'OC Clientes',
  'codigos-servicio': 'Códigos de Servicio',
  'portal-cliente': 'Portal Cliente',
  notificaciones: 'Notificaciones',
  aprendizaje: 'Aprendizaje',
  admin: 'Administración',
  usuarios: 'Usuarios',
  roles: 'Roles',
  backups: 'Backups',
  configuracion: 'Configuración',
  licencias: 'Licencias',
  auditoria: 'Auditoría',
};

export default function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length <= 1) return null;

  return (
    <nav className="mb-3 flex items-center gap-1 text-xs text-slate-500">
      <Link href="/dashboard" className="flex items-center gap-1 hover:text-blue-600">
        <Home size={12} />
        <span>Inicio</span>
      </Link>
      {segments.map((seg, i) => {
        const href = '/' + segments.slice(0, i + 1).join('/');
        const label = LABELS[seg] || seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' ');
        const isLast = i === segments.length - 1;
        return (
          <span key={href} className="flex items-center gap-1">
            <ChevronRight size={10} className="text-slate-300" />
            {isLast ? (
              <span className="font-medium text-slate-700">{label}</span>
            ) : (
              <Link href={href} className="hover:text-blue-600">{label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
