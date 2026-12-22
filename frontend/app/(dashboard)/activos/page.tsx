'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import api from '@/lib/api';
import DataTable from '@/components/ui/data-table';
import Badge from '@/components/ui/badge';
import Button from '@/components/ui/button';

interface Activo {
  id: string;
  codigo: string;
  nombre: string;
  marca: string;
  modelo: string;
  tipo: string;
  estado: string;
  ubicacion: string;
  horometro: number;
  [key: string]: unknown;
}

export default function ActivosPage() {
  const [activos, setActivos] = useState<Activo[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    api
      .get('/activos')
      .then((r) => setActivos(r.data))
      .catch(() => {
        setActivos([
          { id: '1', codigo: 'BH-A50-001', nombre: 'BACKHUS A 50', marca: 'Backhus', modelo: 'A 50', tipo: 'equipo_industrial', estado: 'operativo', ubicacion: 'Planta Bogotá', horometro: 4520 },
          { id: '2', codigo: 'BH-A75-001', nombre: 'BACKHUS A 75', marca: 'Backhus', modelo: 'A 75', tipo: 'equipo_industrial', estado: 'en_mantenimiento', ubicacion: 'Planta Medellín', horometro: 3200 },
          { id: '3', codigo: 'BH-CON60-001', nombre: 'BACKHUS CON 60', marca: 'Backhus', modelo: 'CON 60', tipo: 'equipo_industrial', estado: 'operativo', ubicacion: 'Planta Panamá', horometro: 1890 },
          { id: '4', codigo: 'CAT-320-001', nombre: 'Excavadora CAT 320', marca: 'Caterpillar', modelo: '320', tipo: 'maquinaria_amarilla', estado: 'inactivo', ubicacion: 'Taller Central', horometro: 8750 },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'codigo', header: 'Código' },
    { key: 'nombre', header: 'Nombre' },
    { key: 'marca', header: 'Marca' },
    { key: 'modelo', header: 'Modelo' },
    { key: 'tipo', header: 'Tipo', render: (r: Activo) => <Badge>{r.tipo.replace('_', ' ')}</Badge> },
    { key: 'estado', header: 'Estado', render: (r: Activo) => <Badge>{r.estado.replace('_', ' ')}</Badge> },
    { key: 'ubicacion', header: 'Ubicación' },
    { key: 'horometro', header: 'Horómetro', render: (r: Activo) => `${r.horometro.toLocaleString()} h` },
  ];

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Activos</h1>
        <Button onClick={() => router.push('/activos/nuevo')}>
          <Plus size={16} /> Nuevo Activo
        </Button>
      </div>
      <DataTable
        columns={columns}
        data={activos}
        searchKeys={['codigo', 'nombre', 'marca', 'ubicacion']}
        onRowClick={(r) => router.push(`/activos/${r.id}`)}
      />
    </div>
  );
}
