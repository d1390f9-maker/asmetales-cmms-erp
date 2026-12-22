'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import DataTable from '@/components/ui/data-table';
import Badge from '@/components/ui/badge';

interface Cotizacion {
  id: string;
  consecutivo: string;
  cliente_nombre: string;
  fecha: string;
  vigencia: string;
  estado: string;
  total: number;
  vendedor: string;
  [key: string]: unknown;
}

const demoData: Cotizacion[] = [
  { id: '1', consecutivo: 'COT-2026-089', cliente_nombre: 'Veolia Colombia S.A.S.', fecha: '2026-12-18', vigencia: '2027-01-18', estado: 'enviada', total: 45800000, vendedor: 'Diego González' },
  { id: '2', consecutivo: 'COT-2026-090', cliente_nombre: 'Urbaser Panamá S.A.', fecha: '2026-12-20', vigencia: '2027-01-20', estado: 'borrador', total: 128500000, vendedor: 'Diego González' },
  { id: '3', consecutivo: 'COT-2026-088', cliente_nombre: 'Proactiva Medio Ambiente', fecha: '2026-12-15', vigencia: '2027-01-15', estado: 'aprobada', total: 67200000, vendedor: 'Diego González' },
  { id: '4', consecutivo: 'COT-2026-085', cliente_nombre: 'Veolia Colombia S.A.S.', fecha: '2026-12-01', vigencia: '2027-01-01', estado: 'rechazada', total: 23400000, vendedor: 'Diego González' },
];

export default function CotizacionesPage() {
  const [cotizaciones, setCotizaciones] = useState<Cotizacion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/cotizaciones')
      .then((r) => setCotizaciones(r.data))
      .catch(() => setCotizaciones(demoData))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'consecutivo', header: 'Consecutivo' },
    { key: 'cliente_nombre', header: 'Cliente' },
    { key: 'fecha', header: 'Fecha' },
    { key: 'vigencia', header: 'Vigencia' },
    { key: 'estado', header: 'Estado', render: (r: Cotizacion) => <Badge>{r.estado}</Badge> },
    {
      key: 'total',
      header: 'Total',
      render: (r: Cotizacion) => `$ ${r.total.toLocaleString()}`,
    },
    { key: 'vendedor', header: 'Vendedor' },
  ];

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Cotizaciones</h1>
      <DataTable
        columns={columns}
        data={cotizaciones}
        searchKeys={['consecutivo', 'cliente_nombre', 'vendedor']}
      />
    </div>
  );
}
