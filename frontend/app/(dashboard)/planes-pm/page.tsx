'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import DataTable from '@/components/ui/data-table';
import Badge from '@/components/ui/badge';

interface PM {
  id: string;
  nombre: string;
  activo_nombre: string;
  tipo: string;
  frecuencia_valor: number;
  frecuencia_unidad: string;
  proxima_ejecucion: string;
  estado: string;
  [key: string]: unknown;
}

const demoData: PM[] = [
  { id: '1', nombre: 'Cambio aceite rotor', activo_nombre: 'BACKHUS A 50', tipo: 'preventivo', frecuencia_valor: 500, frecuencia_unidad: 'horas', proxima_ejecucion: '2026-12-25', estado: 'al_dia' },
  { id: '2', nombre: 'Inspección cadenas', activo_nombre: 'BACKHUS A 75', tipo: 'preventivo', frecuencia_valor: 250, frecuencia_unidad: 'horas', proxima_ejecucion: '2026-12-15', estado: 'vencido' },
  { id: '3', nombre: 'Engrase general', activo_nombre: 'BACKHUS CON 60', tipo: 'preventivo', frecuencia_valor: 100, frecuencia_unidad: 'horas', proxima_ejecucion: '2026-12-23', estado: 'proximo' },
  { id: '4', nombre: 'Revisión sistema hidráulico', activo_nombre: 'CAT 320', tipo: 'preventivo', frecuencia_valor: 1000, frecuencia_unidad: 'horas', proxima_ejecucion: '2027-01-15', estado: 'al_dia' },
];

export default function PlanesPMPage() {
  const [planes, setPlanes] = useState<PM[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/planes-pm')
      .then((r) => setPlanes(r.data))
      .catch(() => setPlanes(demoData))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'nombre', header: 'Plan' },
    { key: 'activo_nombre', header: 'Activo' },
    { key: 'tipo', header: 'Tipo', render: (r: PM) => <Badge>{r.tipo}</Badge> },
    {
      key: 'frecuencia_valor',
      header: 'Frecuencia',
      render: (r: PM) => `${r.frecuencia_valor} ${r.frecuencia_unidad}`,
    },
    { key: 'proxima_ejecucion', header: 'Próxima ejecución' },
    { key: 'estado', header: 'Estado', render: (r: PM) => <Badge>{r.estado.replace('_', ' ')}</Badge> },
  ];

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Planes de Mantenimiento</h1>
      <DataTable
        columns={columns}
        data={planes}
        searchKeys={['nombre', 'activo_nombre']}
      />
    </div>
  );
}
