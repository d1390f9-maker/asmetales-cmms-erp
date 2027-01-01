'use client';

import { useState, Suspense } from 'react';
import { Download, FileSpreadsheet, CheckCircle } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n-context';

const MODULES = [
  { key: 'activos', label: 'Activos', icon: '🔧' },
  { key: 'ordenes_trabajo', label: 'Órdenes de Trabajo', icon: '📋' },
  { key: 'inventario', label: 'Inventario', icon: '📦' },
  { key: 'facturas', label: 'Facturas', icon: '🧾' },
  { key: 'clientes', label: 'Clientes', icon: '👥' },
  { key: 'empleados', label: 'Empleados', icon: '👷' },
  { key: 'ordenes_servicio', label: 'Órdenes de Servicio', icon: '🛠️' },
  { key: 'planes_pm', label: 'Planes PM', icon: '📅' },
];

function ExportarContent() {
  const [downloading, setDownloading] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);

  const downloadCsv = async (modulo: string) => {
    setDownloading(modulo);
    try {
      const res = await api.get(`/reportes/export/csv?modulo=${modulo}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `${modulo}_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      setDone(prev => [...prev, modulo]);
    } catch { /* ignore */ }
    setDownloading(null);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><FileSpreadsheet className="text-indigo-600" /> Exportar Datos</h1>
        <p className="text-sm text-gray-500 mt-1">Descarga los datos de cualquier módulo en formato CSV (compatible con Excel)</p>
      </div>

      <div className="grid gap-3">
        {MODULES.map(m => (
          <div key={m.key} className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="text-xl">{m.icon}</span>
              <div>
                <p className="text-sm font-semibold text-gray-900">{m.label}</p>
                <p className="text-xs text-gray-400">Hasta 10,000 registros</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {done.includes(m.key) && <CheckCircle size={16} className="text-green-500" />}
              <Button
                onClick={() => downloadCsv(m.key)}
                disabled={downloading === m.key}
                className="flex items-center gap-1 text-sm"
              >
                <Download size={14} />
                {downloading === m.key ? 'Descargando...' : 'CSV'}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ExportarPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><ExportarContent /></Suspense>;
}
