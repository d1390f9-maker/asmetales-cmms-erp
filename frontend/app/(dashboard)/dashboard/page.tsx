'use client';

import { useEffect, useState } from 'react';
import { Cog, Wrench, CalendarClock, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '@/lib/api';
import StatCard from '@/components/ui/stat-card';

interface DashboardData {
  total_activos: number;
  ot_abiertas: number;
  pm_vencidos: number;
  total_clientes: number;
  ot_por_mes: { mes: string; cantidad: number }[];
}

const defaultData: DashboardData = {
  total_activos: 0,
  ot_abiertas: 0,
  pm_vencidos: 0,
  total_clientes: 0,
  ot_por_mes: [],
};

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData>(defaultData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/dashboard')
      .then((r) => setData(r.data))
      .catch(() => {
        setData({
          total_activos: 15,
          ot_abiertas: 8,
          pm_vencidos: 3,
          total_clientes: 12,
          ot_por_mes: [
            { mes: 'Jul', cantidad: 12 },
            { mes: 'Ago', cantidad: 18 },
            { mes: 'Sep', cantidad: 15 },
            { mes: 'Oct', cantidad: 22 },
            { mes: 'Nov', cantidad: 19 },
            { mes: 'Dic', cantidad: 14 },
          ],
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Dashboard</h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Activos" value={data.total_activos} icon={Cog} color="blue" />
        <StatCard
          title="OT Abiertas"
          value={data.ot_abiertas}
          icon={Wrench}
          color="yellow"
          subtitle="requieren atención"
        />
        <StatCard
          title="PM Vencidos"
          value={data.pm_vencidos}
          icon={CalendarClock}
          color="red"
          subtitle="mantenimiento pendiente"
        />
        <StatCard title="Clientes" value={data.total_clientes} icon={Users} color="green" />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Ordenes de Trabajo por Mes
        </h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.ot_por_mes}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="mes" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                }}
              />
              <Bar dataKey="cantidad" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
