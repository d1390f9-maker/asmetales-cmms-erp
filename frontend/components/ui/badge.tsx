const colorMap: Record<string, string> = {
  green: 'bg-green-100 text-green-700',
  yellow: 'bg-yellow-100 text-yellow-700',
  red: 'bg-red-100 text-red-700',
  blue: 'bg-blue-100 text-blue-700',
  slate: 'bg-slate-100 text-slate-700',
  purple: 'bg-purple-100 text-purple-700',
};

const statusColors: Record<string, string> = {
  operativo: 'green', activo: 'green', aprobada: 'green', cerrada: 'green', al_dia: 'green',
  en_proceso: 'blue', abierta: 'blue', enviada: 'blue',
  pendiente: 'yellow', borrador: 'yellow', proximo: 'yellow',
  critico: 'red', inactivo: 'red', rechazada: 'red', vencido: 'red',
  alta: 'red', media: 'yellow', baja: 'green', urgente: 'purple',
  preventivo: 'blue', correctivo: 'red', predictivo: 'purple',
};

interface BadgeProps {
  children: string;
  color?: string;
}

export default function Badge({ children, color }: BadgeProps) {
  const resolved = color || statusColors[children.toLowerCase()] || 'slate';
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${colorMap[resolved] || colorMap.slate}`}>
      {children}
    </span>
  );
}
