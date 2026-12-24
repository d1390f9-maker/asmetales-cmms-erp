'use client';

import { useEffect, useState } from 'react';
import { Database, Play, Trash2, Settings, CheckCircle, XCircle, Clock, HardDrive, RefreshCcw } from 'lucide-react';
import api from '@/lib/api';

interface Backup {
  id: number;
  nombre: string;
  tipo: string;
  estado: string;
  tamano_mb: number;
  ruta_archivo: string;
  error: string;
  duracion_segundos: number;
  tablas_respaldadas: number;
  created_at: string;
}

interface Stats {
  total_backups: number;
  ultimo_backup: Backup | null;
  tamano_total_mb: number;
  fallidos: number;
}

interface Config {
  id: number;
  activo: boolean;
  frecuencia: string;
  hora_ejecucion: string;
  retencion_dias: number;
  max_backups: number;
}

export default function BackupsPage() {
  const [backups, setBackups] = useState<Backup[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [config, setConfig] = useState<Config | null>(null);
  const [loading, setLoading] = useState(true);
  const [ejecutando, setEjecutando] = useState(false);
  const [tab, setTab] = useState<'historial' | 'config'>('historial');

  const cargar = async () => {
    setLoading(true);
    try {
      const [r1, r2, r3] = await Promise.all([
        api.get('/backups'),
        api.get('/backups/stats'),
        api.get('/backups/config'),
      ]);
      setBackups(r1.data);
      setStats(r2.data);
      setConfig(r3.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { cargar(); }, []);

  const ejecutarBackup = async () => {
    setEjecutando(true);
    try {
      await api.post('/backups/ejecutar', { tipo: 'completo' });
      await cargar();
    } catch (e) { console.error(e); }
    setEjecutando(false);
  };

  const eliminar = async (id: number) => {
    if (!confirm('¿Eliminar este backup?')) return;
    await api.delete(`/backups/${id}`);
    cargar();
  };

  const updateConfig = async (data: Partial<Config>) => {
    await api.put('/backups/config', data);
    const r = await api.get('/backups/config');
    setConfig(r.data);
  };

  const estadoIcon = (estado: string) => {
    if (estado === 'completado') return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (estado === 'fallido') return <XCircle className="w-5 h-5 text-red-500" />;
    return <RefreshCcw className="w-5 h-5 text-blue-500 animate-spin" />;
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-7 h-7 text-blue-600" />
            Backups del Sistema
          </h1>
          <p className="text-sm text-slate-500 mt-1">Respaldos automáticos y manuales de la base de datos</p>
        </div>
        <button onClick={ejecutarBackup} disabled={ejecutando}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">
          {ejecutando ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
          {ejecutando ? 'Ejecutando...' : 'Backup Manual'}
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 uppercase">Total Backups</p>
            <p className="text-2xl font-bold text-blue-600">{stats.total_backups}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 uppercase">Espacio Total</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.tamano_total_mb.toFixed(1)} MB</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 uppercase">Último Backup</p>
            <p className="text-sm font-medium text-green-600">{stats.ultimo_backup ? new Date(stats.ultimo_backup.created_at).toLocaleDateString('es-CO') : 'Ninguno'}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 uppercase">Fallidos</p>
            <p className={`text-2xl font-bold ${stats.fallidos > 0 ? 'text-red-600' : 'text-green-600'}`}>{stats.fallidos}</p>
          </div>
        </div>
      )}

      <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg w-fit">
        <button onClick={() => setTab('historial')} className={`px-4 py-2 rounded-md text-sm font-medium ${tab === 'historial' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-600'}`}>Historial</button>
        <button onClick={() => setTab('config')} className={`px-4 py-2 rounded-md text-sm font-medium ${tab === 'config' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-600'}`}>Configuración</button>
      </div>

      {tab === 'config' && config ? (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2"><Settings className="w-5 h-5" /> Configuración de Backups Automáticos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Estado</label>
              <div className="mt-1">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={config.activo} onChange={e => updateConfig({ activo: e.target.checked })} className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  <span className="ml-3 text-sm text-slate-600 dark:text-slate-400">{config.activo ? 'Activo' : 'Inactivo'}</span>
                </label>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Frecuencia</label>
              <select value={config.frecuencia} onChange={e => updateConfig({ frecuencia: e.target.value })} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm">
                <option value="diario">Diario</option><option value="semanal">Semanal</option><option value="mensual">Mensual</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Hora de ejecución</label>
              <input type="time" value={config.hora_ejecucion} onChange={e => updateConfig({ hora_ejecucion: e.target.value })} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Retención (días)</label>
              <input type="number" value={config.retencion_dias} onChange={e => updateConfig({ retencion_dias: parseInt(e.target.value) })} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm" min="1" max="365" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Máximo backups a conservar</label>
              <input type="number" value={config.max_backups} onChange={e => updateConfig({ max_backups: parseInt(e.target.value) })} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm" min="1" max="100" />
            </div>
          </div>
        </div>
      ) : loading ? (
        <div className="text-center py-12 text-slate-500">Cargando backups...</div>
      ) : backups.length === 0 ? (
        <div className="text-center py-12">
          <Database className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <p className="text-slate-500">No hay backups registrados</p>
          <p className="text-sm text-slate-400 mt-1">Ejecuta un backup manual o activa los automáticos</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 sticky top-0">
                  <th className="text-left px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Estado</th>
                  <th className="text-left px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Nombre</th>
                  <th className="text-left px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Tipo</th>
                  <th className="text-right px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Tamaño</th>
                  <th className="text-right px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Duración</th>
                  <th className="text-left px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Fecha</th>
                  <th className="text-center px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {backups.map(b => (
                  <tr key={b.id} className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                    <td className="px-4 py-3">{estadoIcon(b.estado)}</td>
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{b.nombre}</td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded text-xs">{b.tipo}</span></td>
                    <td className="px-4 py-3 text-right">{b.tamano_mb ? `${b.tamano_mb} MB` : '-'}</td>
                    <td className="px-4 py-3 text-right">{b.duracion_segundos ? `${b.duracion_segundos}s` : '-'}</td>
                    <td className="px-4 py-3 text-slate-500">{new Date(b.created_at).toLocaleString('es-CO')}</td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => eliminar(b.id)} className="p-1.5 text-slate-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
