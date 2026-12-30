'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Users, Package, Wrench, ChevronRight, CheckCircle, X, Rocket } from 'lucide-react';
import Button from '@/components/ui/button';

interface Props {
  empresaNombre: string;
  onDismiss: () => void;
}

const STEPS = [
  {
    icon: Building2,
    title: 'Configura tu empresa',
    desc: 'Completa los datos fiscales, logo y configuración regional de tu empresa.',
    action: '/mi-cuenta',
    actionLabel: 'Ir a Mi Cuenta',
  },
  {
    icon: Users,
    title: 'Invita a tu equipo',
    desc: 'Crea usuarios para tu equipo con los roles apropiados (Admin, Técnico, Consulta).',
    action: '/admin/usuarios',
    actionLabel: 'Gestionar Usuarios',
  },
  {
    icon: Package,
    title: 'Registra tus activos',
    desc: 'Ingresa los equipos y activos que necesitas gestionar en el CMMS.',
    action: '/activos',
    actionLabel: 'Ir a Activos',
  },
  {
    icon: Wrench,
    title: 'Crea tu primera orden de trabajo',
    desc: 'Registra mantenimientos correctivos o preventivos para tus equipos.',
    action: '/ordenes-trabajo',
    actionLabel: 'Crear OT',
  },
];

export default function OnboardingWizard({ empresaNombre, onDismiss }: Props) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl">
        <button onClick={onDismiss} className="absolute right-4 top-4 rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
          <X size={18} />
        </button>

        <div className="p-6 pb-0">
          <div className="flex items-center gap-3 mb-2">
            <div className="rounded-xl bg-indigo-100 p-2.5"><Rocket size={24} className="text-indigo-600" /></div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Bienvenido a Apeiron</h2>
              <p className="text-sm text-gray-500">{empresaNombre} — primeros pasos</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-3">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const done = i < currentStep;
            const active = i === currentStep;
            return (
              <div key={i} className={`flex items-start gap-3 rounded-xl border p-4 transition ${active ? 'border-indigo-300 bg-indigo-50' : done ? 'border-green-200 bg-green-50' : 'border-gray-100 bg-gray-50 opacity-60'}`}>
                <div className={`rounded-lg p-2 ${done ? 'bg-green-100' : active ? 'bg-indigo-100' : 'bg-gray-200'}`}>
                  {done ? <CheckCircle size={20} className="text-green-600" /> : <Icon size={20} className={active ? 'text-indigo-600' : 'text-gray-400'} />}
                </div>
                <div className="flex-1">
                  <h3 className={`text-sm font-semibold ${done ? 'text-green-700' : active ? 'text-indigo-900' : 'text-gray-500'}`}>{step.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                  {active && (
                    <div className="mt-3 flex gap-2">
                      <Button onClick={() => { router.push(step.action); onDismiss(); }} className="flex items-center gap-1 text-xs py-1.5 px-3">
                        {step.actionLabel} <ChevronRight size={12} />
                      </Button>
                      <button onClick={() => setCurrentStep(i + 1)} className="text-xs text-gray-500 hover:text-gray-700 px-3 py-1.5">
                        Saltar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {currentStep >= STEPS.length && (
          <div className="border-t p-6 text-center">
            <CheckCircle size={40} className="mx-auto text-green-500 mb-3" />
            <h3 className="text-lg font-bold text-gray-900">Todo listo</h3>
            <p className="text-sm text-gray-500 mt-1">Ya puedes empezar a usar Apeiron Suite.</p>
            <Button onClick={onDismiss} className="mt-4">Comenzar</Button>
          </div>
        )}

        <div className="border-t px-6 py-3 flex justify-between items-center">
          <div className="flex gap-1">
            {STEPS.map((_, i) => (
              <div key={i} className={`h-1.5 w-8 rounded-full ${i <= currentStep ? 'bg-indigo-500' : 'bg-gray-200'}`} />
            ))}
          </div>
          <button onClick={onDismiss} className="text-xs text-gray-400 hover:text-gray-600">Configurar después</button>
        </div>
      </div>
    </div>
  );
}
