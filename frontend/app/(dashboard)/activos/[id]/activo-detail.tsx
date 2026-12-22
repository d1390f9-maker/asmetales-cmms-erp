'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Badge from '@/components/ui/badge';
import { ArrowLeft, Wrench, Gauge, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

interface Activo {
  id: string;
  codigo: string;
  nombre: string;
  marca: string;
  modelo: string;
  serie: string;
  tipo: string;
  estado: string;
  ubicacion: string;
  horometro: number;
  odometro: number;
  fecha_instalacion: string;
  valor_adquisicion: number;
  observaciones: string;
  cliente?: { nombre: string };
}

export default function ActivoDetail({ id }: { id: string }) {
  const [activo, setActivo] = useState<Activo | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'info' | 'ots' | 'medidores'>('info');

  useEffect(() => {
    api.get(`/activos/${id}`).then(r => setActivo(r.data)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-8 text-slate-500">Cargando...</div>;
  if (!activo) return <div className="p-8 text-red-500">Activo no encontrado</div>;

  const estadoColor: Record<string, string> = {
    operativo: 'green',
    en_mantenimiento: 'yellow',
    fuera_de_servicio: 'red',
    inactivo: 'gray',
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/activos" className="text-slate-400 hover:text-white">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">{activo.nombre}</h1>
          <p className="text-slate-400">{activo.codigo} &middot; {activo.marca} {activo.modelo}</p>
        </div>
        <Badge color={estadoColor[activo.estado] || 'gray'}>{activo.estado}</Badge>
      </div>

      <div className="flex gap-2 border-b border-slate-700 pb-2">
        {(['info', 'ots', 'medidores'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-t text-sm font-medium ${
              tab === t ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t === 'info' ? 'Informaci\u00f3n' : t === 'ots' ? '\u00d3rdenes de Trabajo' : 'Medidores'}
          </button>
        ))}
      </div>

      {tab === 'info' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800 rounded-lg p-4 space-y-3">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Wrench size={18} /> Datos T\u00e9cnicos
            </h3>
            <InfoRow label="Serie" value={activo.serie} />
            <InfoRow label="Tipo" value={activo.tipo} />
            <InfoRow label="Ubicaci\u00f3n" value={activo.ubicacion} />
            <InfoRow label="Cliente" value={activo.cliente?.nombre} />
            <InfoRow label="Instalaci\u00f3n" value={activo.fecha_instalacion} />
          </div>
          <div className="bg-slate-800 rounded-lg p-4 space-y-3">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Gauge size={18} /> M\u00e9tricas
            </h3>
            <InfoRow label="Hor\u00f3metro" value={`${activo.horometro?.toLocaleString()} h`} />
            <InfoRow label="Od\u00f3metro" value={`${activo.odometro?.toLocaleString()} km`} />
            <InfoRow label="Valor adquisici\u00f3n" value={activo.valor_adquisicion ? `$${activo.valor_adquisicion.toLocaleString()}` : '-'} />
          </div>
        </div>
      )}

      {tab === 'ots' && (
        <div className="bg-slate-800 rounded-lg p-6 text-center text-slate-400">
          <AlertTriangle size={32} className="mx-auto mb-2" />
          Sin \u00f3rdenes de trabajo registradas para este activo.
        </div>
      )}

      {tab === 'medidores' && (
        <div className="bg-slate-800 rounded-lg p-6 text-center text-slate-400">
          <Gauge size={32} className="mx-auto mb-2" />
          Sin lecturas de medidores registradas.
        </div>
      )}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-slate-400">{label}</span>
      <span className="text-white">{value || '-'}</span>
    </div>
  );
}
