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
  codigo: z.string().min(1, 'Requerido'),
  nombre: z.string().min(1, 'Requerido'),
  marca: z.string().optional(),
  modelo: z.string().optional(),
  serie: z.string().optional(),
  tipo: z.string().min(1, 'Requerido'),
  ubicacion: z.string().optional(),
  horometro: z.string().optional(),
  odometro: z.string().optional(),
  vida_util_horas: z.string().optional(),
  observaciones: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const tipoOptions = [
  { value: 'equipo_industrial', label: 'Equipo Industrial' },
  { value: 'vehiculo_liviano', label: 'Vehículo Liviano' },
  { value: 'vehiculo_pesado', label: 'Vehículo Pesado' },
  { value: 'maquinaria_amarilla', label: 'Maquinaria Amarilla' },
  { value: 'equipo_auxiliar', label: 'Equipo Auxiliar' },
];

export default function NuevoActivoPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      await api.post('/activos', data);
      router.push('/activos');
    } catch {
      alert('Error al crear el activo');
    }
  };

  return (
    <div>
      <Link href="/activos" className="mb-4 inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
        <ArrowLeft size={16} /> Volver
      </Link>
      <h1 className="mb-6 text-xl sm:text-2xl font-bold text-slate-900">Nuevo Activo</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <Input id="codigo" label="Código *" {...register('codigo')} error={errors.codigo?.message} />
          <Input id="nombre" label="Nombre *" {...register('nombre')} error={errors.nombre?.message} />
          <Input id="marca" label="Marca" {...register('marca')} />
          <Input id="modelo" label="Modelo" {...register('modelo')} />
          <Input id="serie" label="Serie" {...register('serie')} />
          <Select id="tipo" label="Tipo *" options={tipoOptions} {...register('tipo')} error={errors.tipo?.message} />
          <Input id="ubicacion" label="Ubicación" {...register('ubicacion')} />
          <Input id="horometro" label="Horómetro (h)" type="number" {...register('horometro')} />
          <Input id="odometro" label="Odómetro (km)" type="number" {...register('odometro')} />
          <Input id="vida_util_horas" label="Vida útil (h)" type="number" {...register('vida_util_horas')} />
        </div>

        <div className="mt-4">
          <label htmlFor="observaciones" className="block text-sm font-medium text-slate-700">{t('common.notes', 'Observaciones')}</label>
          <textarea
            id="observaciones"
            {...register('observaciones')}
            rows={3}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="mt-6 flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando...' : 'Crear Activo'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => router.back()}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  );
}
