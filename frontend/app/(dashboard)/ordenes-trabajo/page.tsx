'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import api from '@/lib/api';
import DataTable from '@/components/ui/data-table';
import Badge from '@/components/ui/badge';
import Button from '@/components/ui/button';

interface OT {
  id: string;
  consecutivo: string;
  activo_nombre: string;
  tipo: string;
  prioridad: string;
  estado: string;
  tecnico_responsable: string;
  fecha_programada: string;
  horas_trabajo: number;
  [key: string]: unknown;
}

const demoData: OT[] = [
  { id: '1', consecutivo: 'OT-2026-001', activo_nombre: 'BACKHUS A 50', tipo: 'preventivo', prioridad: 'media', estado: 'abierta', tecnico_responsable: 'Carlos Pérez', fecha_programada: '2026-12-22', horas_trabajo: 0 },
  { id: '2', consecutivo: 'OT-2026-002', activo_nombre: 'BACKHUS A 75', tipo: 'correctivo', prioridad: 'alta', estado: 'en_proceso', tecnico_responsable: 'Juan Rodríguez', fecha_programada: '2026-12-20', horas_trabajo: 4.5 },
  { id: '3', consecutivo: 'OT-2026-003', activo_nombre: 'CAT 320', tipo: 'correctivo', prioridad: 'urgente', estado: 'abierta', tecnico_responsable: 'Sin asignar', fecha_programada: '2026-12-21', horas_trabajo: 0 },
  { id: '4', consecutivo: 'OT-2026-004', activo_nombre: 'BACKHUS CON 60', tipo: 'preventivo', prioridad: 'baja', estado: 'cerrada', tecnico_responsable: 'María López', fecha_programada: '2026-12-18', horas_trabajo: 6 },
];

export default function OrdenesTrabajoPage() {
  const [ots, setOts] = useState<OT[]>([]);
  const [filtroEstado, setFiltroEstado] = useState('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    api
      .get('/ordenes-trabajo')
      .then((r) => setOts(r.data))
      .catch(() => setOts(demoData))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filtroEstado ? ots.filter((o) => o.estado === filtroEstado) : ots;

  const columns = [
    { key: 'consecutivo', header: 'Consecutivo' },
    { key: 'activo_nombre', header: 'Activo' },
    { key: 'tipo', header: 'Tipo', render: (r: OT) => <Badge>{r.tipo}</Badge> },
    { key: 'prioridad', header: 'Prioridad', render: (r: OT) => <Badge>{r.prioridad}</Badge> },
    { key: 'estado', header: 'Estado', render: (r: OT) => <Badge>{r.estado.replace('_', ' ')}</Badge> },
    { key: 'tecnico_responsable', header: 'Técnico' },
    { key: 'fecha_programada', header: 'Programada' },
    { key: 'horas_trabajo', header: 'Horas', render: (r: OT) => `${r.horas_trabajo} h` },
  ];

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Órdenes de Trabajo</h1>
        <Button onClick={() => router.push('/ordenes-trabajo/nueva')}>
          <Plus size={16} /> Nueva OT
        </Button>
      </div>

      <div className="mb-4 flex gap-2">
        {['', 'abierta', 'en_proceso', 'cerrada'].map((e) => (
          <button
            key={e}
            onClick={() => setFiltroEstado(e)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              filtroEstado === e
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {e ? e.replace('_', ' ') : 'Todas'}
          </button>
        ))}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        searchKeys={['consecutivo', 'activo_nombre', 'tecnico_responsable']}
      />
    </div>
  );
}
