'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface ClienteInfo {
  id: string; nombre: string; nit: string; contacto: string;
  email: string; telefono: string; ciudad: string; pais: string;
}
interface Resumen {
  ordenes_trabajo: number; cotizaciones: number; facturas: number;
  remisiones: number; ordenes_compra: number; inspecciones: number;
}

const TABS = [
  { key: 'resumen', label: 'Resumen', icon: '📊' },
  { key: 'ordenes-trabajo', label: 'Órdenes de Trabajo', icon: '🔧' },
  { key: 'cotizaciones', label: 'Cotizaciones', icon: '📋' },
  { key: 'facturas', label: 'Facturas', icon: '🧾' },
  { key: 'remisiones', label: 'Remisiones', icon: '📦' },
  { key: 'ordenes-compra', label: 'Órdenes de Compra', icon: '🛒' },
  { key: 'inspecciones', label: 'Inspecciones', icon: '🔍' },
] as const;

type TabKey = typeof TABS[number]['key'];

const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4100/api';

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    abierta: 'bg-blue-100 text-blue-800', en_proceso: 'bg-amber-100 text-amber-800',
    cerrada: 'bg-green-100 text-green-800', cancelada: 'bg-red-100 text-red-800',
    borrador: 'bg-gray-100 text-gray-700', enviada: 'bg-blue-100 text-blue-800',
    aprobada: 'bg-green-100 text-green-800', rechazada: 'bg-red-100 text-red-800',
    pendiente: 'bg-amber-100 text-amber-800', pagada: 'bg-green-100 text-green-800',
    vencida: 'bg-red-100 text-red-800', completada: 'bg-green-100 text-green-800',
    recibida: 'bg-blue-100 text-blue-800',
  };
  const c = colors[status] || 'bg-gray-100 text-gray-700';
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${c}`}>{status}</span>;
}

function formatDate(d: string | null) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatMoney(v: number | string | null) {
  if (v == null) return '$0';
  const n = typeof v === 'string' ? parseFloat(v) : v;
  return `$${n.toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export default function PortalContent({ token }: { token: string }) {
  const router = useRouter();
  const [cliente, setCliente] = useState<ClienteInfo | null>(null);
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const [tab, setTab] = useState<TabKey>('resumen');
  const [data, setData] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);
  const [tabLoading, setTabLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [cRes, rRes] = await Promise.all([
          fetch(`${BASE}/portal-cliente/verificar?token=${encodeURIComponent(token)}`),
          fetch(`${BASE}/portal-cliente/resumen?token=${encodeURIComponent(token)}`),
        ]);
        if (!cRes.ok) { router.push('/portal'); return; }
        setCliente(await cRes.json());
        if (rRes.ok) setResumen(await rRes.json());
      } catch { router.push('/portal'); }
      setLoading(false);
    })();
  }, [token, router]);

  const fetchTab = useCallback(async (key: TabKey) => {
    if (key === 'resumen' || data[key]) return;
    setTabLoading(true);
    try {
      const res = await fetch(`${BASE}/portal-cliente/${key}?token=${encodeURIComponent(token)}`);
      if (res.ok) {
        const json = await res.json();
        setData(prev => ({ ...prev, [key]: json }));
      }
    } catch { /* silent */ }
    setTabLoading(false);
  }, [token, data]);

  const handleTab = (key: TabKey) => { setTab(key); fetchTab(key); };

  if (loading) return (
    <div className="flex h-64 items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
    </div>
  );

  if (!cliente) return null;

  return (
    <div className="space-y-6">
      {/* Client header */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{cliente.nombre}</h2>
            <div className="mt-1 flex flex-wrap gap-3 text-sm text-gray-500">
              {cliente.nit && <span>NIT: {cliente.nit}</span>}
              {cliente.ciudad && <span>{cliente.ciudad}{cliente.pais ? `, ${cliente.pais}` : ''}</span>}
              {cliente.email && <span>{cliente.email}</span>}
            </div>
          </div>
          {resumen && (
            <div className="flex flex-wrap gap-2">
              {([
                ['OTs', resumen.ordenes_trabajo, 'bg-blue-50 text-blue-700'],
                ['Cotiz.', resumen.cotizaciones, 'bg-purple-50 text-purple-700'],
                ['Fact.', resumen.facturas, 'bg-green-50 text-green-700'],
                ['Remis.', resumen.remisiones, 'bg-amber-50 text-amber-700'],
              ] as const).map(([label, count, cls]) => (
                <div key={label} className={`rounded-lg px-3 py-1.5 text-center ${cls}`}>
                  <div className="text-lg font-bold">{count}</div>
                  <div className="text-xs">{label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto rounded-lg border bg-white p-1">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => handleTab(t.key)}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition ${
              tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <span className="hidden sm:inline">{t.icon}</span> {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="rounded-xl border bg-white shadow-sm">
        {tabLoading ? (
          <div className="flex h-32 items-center justify-center">
            <div className="h-6 w-6 animate-spin rounded-full border-3 border-blue-600 border-t-transparent" />
          </div>
        ) : tab === 'resumen' ? (
          <ResumenView resumen={resumen} onNavigate={handleTab} />
        ) : (
          <TablaDocumentos tipo={tab} rows={data[tab] || []} />
        )}
      </div>
    </div>
  );
}

function ResumenView({ resumen, onNavigate }: { resumen: Resumen | null; onNavigate: (k: TabKey) => void }) {
  if (!resumen) return <div className="p-6 text-center text-gray-400">Sin datos</div>;
  const cards: { key: TabKey; label: string; count: number; color: string; icon: string }[] = [
    { key: 'ordenes-trabajo', label: 'Órdenes de Trabajo', count: resumen.ordenes_trabajo, color: 'border-blue-500 bg-blue-50', icon: '🔧' },
    { key: 'cotizaciones', label: 'Cotizaciones', count: resumen.cotizaciones, color: 'border-purple-500 bg-purple-50', icon: '📋' },
    { key: 'facturas', label: 'Facturas', count: resumen.facturas, color: 'border-green-500 bg-green-50', icon: '🧾' },
    { key: 'remisiones', label: 'Remisiones', count: resumen.remisiones, color: 'border-amber-500 bg-amber-50', icon: '📦' },
    { key: 'ordenes-compra', label: 'Órdenes de Compra', count: resumen.ordenes_compra, color: 'border-cyan-500 bg-cyan-50', icon: '🛒' },
    { key: 'inspecciones', label: 'Inspecciones', count: resumen.inspecciones, color: 'border-rose-500 bg-rose-50', icon: '🔍' },
  ];
  return (
    <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map(c => (
        <button
          key={c.key}
          onClick={() => onNavigate(c.key)}
          className={`rounded-xl border-l-4 ${c.color} p-5 text-left transition hover:shadow-md`}
        >
          <div className="flex items-center justify-between">
            <span className="text-2xl">{c.icon}</span>
            <span className="text-3xl font-bold text-gray-900">{c.count}</span>
          </div>
          <p className="mt-2 text-sm font-medium text-gray-700">{c.label}</p>
          <p className="text-xs text-gray-400">Ver documentos →</p>
        </button>
      ))}
    </div>
  );
}

function TablaDocumentos({ tipo, rows }: { tipo: string; rows: any[] }) {
  if (!rows.length) return <div className="p-8 text-center text-gray-400">No hay documentos</div>;

  const cols = getColumns(tipo);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b bg-gray-50">
          <tr>{cols.map(c => <th key={c.key} className="px-4 py-3 text-left font-medium text-gray-600">{c.label}</th>)}</tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((r, i) => (
            <tr key={r.id || i} className="hover:bg-gray-50">
              {cols.map(c => (
                <td key={c.key} className="px-4 py-3 text-gray-700">
                  {c.render ? c.render(r[c.key], r) : (r[c.key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Col = { key: string; label: string; render?: (v: any, row: any) => React.ReactNode };

function getColumns(tipo: string): Col[] {
  switch (tipo) {
    case 'ordenes-trabajo':
      return [
        { key: 'consecutivo', label: 'Consecutivo' },
        { key: 'tipo', label: 'Tipo' },
        { key: 'descripcion', label: 'Descripción' },
        { key: 'fecha_programada', label: 'Fecha', render: v => formatDate(v) },
        { key: 'prioridad', label: 'Prioridad' },
        { key: 'estado', label: 'Estado', render: v => <StatusBadge status={v || 'pendiente'} /> },
      ];
    case 'cotizaciones':
      return [
        { key: 'consecutivo', label: 'Consecutivo' },
        { key: 'fecha', label: 'Fecha', render: v => formatDate(v) },
        { key: 'vigencia', label: 'Vigencia', render: v => formatDate(v) },
        { key: 'subtotal', label: 'Subtotal', render: v => formatMoney(v) },
        { key: 'iva', label: 'IVA', render: v => formatMoney(v) },
        { key: 'total', label: 'Total', render: v => formatMoney(v) },
        { key: 'estado', label: 'Estado', render: v => <StatusBadge status={v || 'borrador'} /> },
      ];
    case 'facturas':
      return [
        { key: 'consecutivo', label: 'No. Factura' },
        { key: 'fecha', label: 'Fecha', render: v => formatDate(v) },
        { key: 'fecha_vencimiento', label: 'Vencimiento', render: v => formatDate(v) },
        { key: 'subtotal', label: 'Subtotal', render: v => formatMoney(v) },
        { key: 'total', label: 'Total', render: v => formatMoney(v) },
        { key: 'saldo', label: 'Saldo', render: v => formatMoney(v) },
        { key: 'estado', label: 'Estado', render: v => <StatusBadge status={v || 'pendiente'} /> },
      ];
    case 'remisiones':
      return [
        { key: 'consecutivo', label: 'Consecutivo' },
        { key: 'fecha', label: 'Fecha', render: v => formatDate(v) },
        { key: 'fecha_entrega', label: 'Entrega', render: v => formatDate(v) },
        { key: 'guia_transporte', label: 'Guía Transporte' },
        { key: 'observaciones', label: 'Observaciones' },
      ];
    case 'ordenes-compra':
      return [
        { key: 'consecutivo', label: 'Consecutivo' },
        { key: 'fecha', label: 'Fecha', render: v => formatDate(v) },
        { key: 'moneda', label: 'Moneda' },
        { key: 'subtotal', label: 'Subtotal', render: v => formatMoney(v) },
        { key: 'total', label: 'Total', render: v => formatMoney(v) },
        { key: 'estado', label: 'Estado', render: v => <StatusBadge status={v || 'recibida'} /> },
      ];
    case 'inspecciones':
      return [
        { key: 'consecutivo', label: 'Consecutivo' },
        { key: 'fecha', label: 'Fecha', render: v => formatDate(v) },
        { key: 'tipo_inspeccion', label: 'Tipo' },
        { key: 'calificacion_global', label: 'Calificación' },
        { key: 'estado', label: 'Estado', render: v => <StatusBadge status={v || 'borrador'} /> },
      ];
    default:
      return [{ key: 'id', label: 'ID' }];
  }
}
