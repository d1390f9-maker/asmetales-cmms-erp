'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import api from '@/lib/api';
import Input from '@/components/ui/input';
import Select from '@/components/ui/select';
import Button from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n-context';

const schema = z.object({
  activo_id: z.string().min(1, 'Requerido'),
  tipo: z.string().min(1, 'Requerido'),
  prioridad: z.string().min(1, 'Requerido'),
  descripcion: z.string().min(1, 'Requerido'),
  tecnico_responsable: z.string().optional(),
  fecha_programada: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function NuevaOTPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      await api.post('/ordenes-trabajo', data);
      router.push('/ordenes-trabajo');
    } catch {
      alert('Error al crear la OT');
    }
  };

  return (
    <div>
      <Link href="/ordenes-trabajo" className="mb-4 inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
        <ArrowLeft size={16} /> Volver
      </Link>
      <h1 className="mb-6 text-xl sm:text-2xl font-bold text-slate-900">Nueva Orden de Trabajo</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <Input id="activo_id" label="Activo ID *" {...register('activo_id')} error={errors.activo_id?.message} placeholder="UUID del activo" />
          <Select
            id="tipo"
            label="Tipo *"
            options={[
              { value: 'preventivo', label: 'Preventivo' },
              { value: 'correctivo', label: 'Correctivo' },
              { value: 'predictivo', label: 'Predictivo' },
              { value: 'inspeccion', label: 'Inspección' },
            ]}
            {...register('tipo')}
            error={errors.tipo?.message}
          />
          <Select
            id="prioridad"
            label="Prioridad *"
            options={[
              { value: 'baja', label: 'Baja' },
              { value: 'media', label: 'Media' },
              { value: 'alta', label: 'Alta' },
              { value: 'urgente', label: 'Urgente' },
            ]}
            {...register('prioridad')}
            error={errors.prioridad?.message}
          />
          <Input id="tecnico_responsable" label="Técnico responsable" {...register('tecnico_responsable')} />
          <Input id="fecha_programada" label="Fecha programada" type="date" {...register('fecha_programada')} />
        </div>

        <div className="mt-4">
          <label htmlFor="descripcion" className="block text-sm font-medium text-slate-700">Descripción *</label>
          <textarea
            id="descripcion"
            {...register('descripcion')}
            rows={4}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            placeholder="Describa el trabajo a realizar..."
          />
          {errors.descripcion && <p className="mt-1 text-xs text-red-500">{errors.descripcion.message}</p>}
        </div>

        <div className="mt-6 flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creando...' : 'Crear OT'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => router.back()}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  );
}
