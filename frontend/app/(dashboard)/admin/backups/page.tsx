'use client';

import { useEffect, useState } from 'react';
import { Database, Play, Trash2, Settings, CheckCircle, XCircle, Clock, HardDrive, RefreshCcw, AlertTriangle, FolderOpen, RotateCcw, ChevronDown, ChevronUp, Download, Info } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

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
  registros_totales: number;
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
  const [tab, setTab] = useState<'historial' | 'config' | 'restaurar'>('historial');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const { t } = useTranslation();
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

  const estadoBadge = (estado: string) => {
    if (estado === 'completado') return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
        <CheckCircle className="w-3.5 h-3.5" /> Exitoso
      </span>
    );
    if (estado === 'fallido') return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400">
        <XCircle className="w-3.5 h-3.5" /> Fallido
      </span>
    );
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
        <RefreshCcw className="w-3.5 h-3.5 animate-spin" /> En progreso
      </span>
    );
  };

  const formatDuration = (s: number) => {
    if (!s) return '-';
    if (s < 60) return `${s}s`;
    return `${Math.floor(s / 60)}m ${s % 60}s`;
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

      {/* KPI Cards */}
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
            <p className="text-xs text-slate-500 uppercase">Último Exitoso</p>
            {stats.ultimo_backup ? (
              <div>
                <p className="text-sm font-medium text-green-600">{new Date(stats.ultimo_backup.created_at).toLocaleDateString('es-CO')}</p>
                <p className="text-xs text-slate-400">{stats.ultimo_backup.tamano_mb} MB · {formatDuration(stats.ultimo_backup.duracion_segundos)}</p>
              </div>
            ) : (
              <p className="text-sm font-medium text-amber-600">{t('common.none', t('common.none', 'Ninguno'))}</p>
            )}
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 uppercase">Fallidos</p>
            <p className={`text-2xl font-bold ${stats.fallidos > 0 ? 'text-red-600' : 'text-green-600'}`}>{stats.fallidos}</p>
            {stats.fallidos > 0 && <p className="text-xs text-red-400">Revisar historial</p>}
          </div>
        </div>
      )}

      {/* Alerta si hay backups fallidos y ninguno exitoso */}
      {stats && stats.fallidos > 0 && !stats.ultimo_backup && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-amber-800 dark:text-amber-300">No hay backups exitosos</p>
            <p className="text-sm text-amber-700 dark:text-amber-400 mt-1">
              Se han registrado {stats.fallidos} intentos fallidos. Revise el historial para ver los errores.
              Verifique que <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">pg_dump</code> esté disponible en el contenedor del backend
              y que las variables <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">DB_HOST</code>, <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">DB_NAME</code>, <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">DB_USER</code>, <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">DB_PASSWORD</code> estén correctamente configuradas.
            </p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg w-fit">
        <button onClick={() => setTab('historial')} className={`px-4 py-2 rounded-md text-sm font-medium transition ${tab === 'historial' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>Historial</button>
        <button onClick={() => setTab('config')} className={`px-4 py-2 rounded-md text-sm font-medium transition ${tab === 'config' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>Configuración</button>
        <button onClick={() => setTab('restaurar')} className={`px-4 py-2 rounded-md text-sm font-medium transition ${tab === 'restaurar' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>Restaurar</button>
      </div>

      {/* Tab: Historial */}
      {tab === 'historial' && (
        loading ? (
          <div className="text-center py-12 text-slate-500">Cargando backups...</div>
        ) : backups.length === 0 ? (
          <div className="text-center py-12">
            <Database className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500">No hay backups registrados</p>
            <p className="text-sm text-slate-400 mt-1">Ejecuta un backup manual o activa los automáticos</p>
          </div>
        ) : (
          <div className="space-y-3">
            {backups.map(b => (
              <div key={b.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div
                  className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition"
                  onClick={() => setExpandedId(expandedId === b.id ? null : b.id)}
                >
                  <div className="shrink-0">{estadoBadge(b.estado)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 dark:text-white truncate">{b.nombre}</p>
                    <p className="text-xs text-slate-500">{new Date(b.created_at).toLocaleString('es-CO')}</p>
                  </div>
                  <div className="hidden md:flex items-center gap-6 text-sm text-slate-500">
                    <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded text-xs">{b.tipo}</span>
                    <span>{b.tamano_mb ? `${b.tamano_mb} MB` : '-'}</span>
                    <span>{formatDuration(b.duracion_segundos)}</span>
                    {b.tablas_respaldadas ? <span>{b.tablas_respaldadas} tablas</span> : null}
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={e => { e.stopPropagation(); eliminar(b.id); }} className="p-1.5 text-slate-400 hover:text-red-500 transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    {expandedId === b.id ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </div>

                {expandedId === b.id && (
                  <div className="px-4 pb-4 border-t border-slate-100 dark:border-slate-700 pt-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <HardDrive className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-medium text-slate-500 uppercase">Tamaño</p>
                            <p className="text-sm text-slate-900 dark:text-white">{b.tamano_mb ? `${b.tamano_mb} MB` : 'No disponible'}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Clock className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-medium text-slate-500 uppercase">Duración</p>
                            <p className="text-sm text-slate-900 dark:text-white">{formatDuration(b.duracion_segundos)}</p>
                          </div>
                        </div>
                        {b.tablas_respaldadas ? (
                          <div className="flex items-start gap-2">
                            <Database className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs font-medium text-slate-500 uppercase">Tablas respaldadas</p>
                              <p className="text-sm text-slate-900 dark:text-white">{b.tablas_respaldadas} tablas</p>
                            </div>
                          </div>
                        ) : null}
                      </div>
                      <div className="space-y-2">
                        {b.ruta_archivo && (
                          <div className="flex items-start gap-2">
                            <FolderOpen className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs font-medium text-slate-500 uppercase">Ubicación del archivo</p>
                              <p className="text-sm text-slate-900 dark:text-white font-mono break-all">{b.ruta_archivo}</p>
                            </div>
                          </div>
                        )}
                        {b.estado === 'fallido' && b.error && (
                          <div className="flex items-start gap-2">
                            <XCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs font-medium text-red-500 uppercase">Error</p>
                              <pre className="text-sm text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg mt-1 overflow-x-auto whitespace-pre-wrap font-mono text-xs">{b.error}</pre>
                            </div>
                          </div>
                        )}
                        {b.estado === 'completado' && (
                          <div className="flex items-start gap-2">
                            <RotateCcw className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs font-medium text-slate-500 uppercase">Restaurar</p>
                              <p className="text-xs text-slate-500 mt-1">Desde el servidor:</p>
                              <code className="block text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 p-2 rounded-lg mt-1 font-mono break-all">
                                gunzip -c {b.ruta_archivo} | docker compose -f docker-compose.prod.yml exec -T postgres psql -U $DB_USER -d $DB_NAME
                              </code>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )
      )}

      {/* Tab: Configuración */}
      {tab === 'config' && config && (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2"><Settings className="w-5 h-5" /> Configuración de Backups Automáticos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('common.status', t('common.status', 'Estado'))}</label>
              <div className="mt-1">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={config.activo} onChange={e => updateConfig({ activo: e.target.checked })} className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  <span className="ml-3 text-sm text-slate-600 dark:text-slate-400">{config.activo ? t('common.active', 'Activo') : t('common.inactive', 'Inactivo')}</span>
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
      )}

      {/* Tab: Restaurar */}
      {tab === 'restaurar' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-blue-600" /> Guía de Restauración
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Para restaurar una copia de seguridad, acceda al servidor vía SSH y ejecute los siguientes comandos.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                  Acceder al servidor
                </h3>
                <code className="block text-sm bg-slate-900 text-green-400 p-3 rounded-lg font-mono">
                  ssh root@asm360.com.co
                </code>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                  Listar backups disponibles
                </h3>
                <code className="block text-sm bg-slate-900 text-green-400 p-3 rounded-lg font-mono">
                  ls -lh /var/backups/asm360/
                </code>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full flex items-center justify-center text-xs font-bold">3</span>
                  Restaurar backup (reemplaza datos actuales)
                </h3>
                <code className="block text-sm bg-slate-900 text-green-400 p-3 rounded-lg font-mono whitespace-pre-wrap">
{`cd $APP_DIR
gunzip -c /var/backups/apeiron/NOMBRE_BACKUP.sql.gz | \\
  docker compose -f docker-compose.prod.yml exec -T postgres \\
  psql -U $DB_USER -d $DB_NAME`}
                </code>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full flex items-center justify-center text-xs font-bold">4</span>
                  Reiniciar servicios
                </h3>
                <code className="block text-sm bg-slate-900 text-green-400 p-3 rounded-lg font-mono whitespace-pre-wrap">
{`docker compose -f docker-compose.prod.yml restart backend frontend`}
                </code>
              </div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 flex items-start gap-3 mt-4">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
              <div className="text-sm text-amber-700 dark:text-amber-400">
                <p className="font-medium">Advertencia</p>
                <p className="mt-1">La restauración <strong>reemplaza todos los datos actuales</strong> de la base de datos con los del backup seleccionado. Se recomienda crear un backup manual antes de restaurar.</p>
              </div>
            </div>
          </div>

          {/* Ultimo backup exitoso para restauración rápida */}
          {stats?.ultimo_backup && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-green-800 dark:text-green-300 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Último backup disponible para restaurar
              </h3>
              <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                <div>
                  <p className="text-xs text-green-600 dark:text-green-400 uppercase">{t('common.date', t('common.date', 'Fecha'))}</p>
                  <p className="font-medium text-green-900 dark:text-green-200">{new Date(stats.ultimo_backup.created_at).toLocaleString('es-CO')}</p>
                </div>
                <div>
                  <p className="text-xs text-green-600 dark:text-green-400 uppercase">Tamaño</p>
                  <p className="font-medium text-green-900 dark:text-green-200">{stats.ultimo_backup.tamano_mb} MB</p>
                </div>
                <div>
                  <p className="text-xs text-green-600 dark:text-green-400 uppercase">Tablas</p>
                  <p className="font-medium text-green-900 dark:text-green-200">{stats.ultimo_backup.tablas_respaldadas || '-'}</p>
                </div>
                <div>
                  <p className="text-xs text-green-600 dark:text-green-400 uppercase">{t('common.location', t('common.location', 'Ubicación'))}</p>
                  <p className="font-medium text-green-900 dark:text-green-200 font-mono text-xs break-all">{stats.ultimo_backup.ruta_archivo}</p>
                </div>
              </div>
              <div className="mt-3">
                <p className="text-xs text-green-600 dark:text-green-400 uppercase mb-1">Comando de restauración</p>
                <code className="block text-xs bg-slate-900 text-green-400 p-2 rounded-lg font-mono break-all">
                  gunzip -c {stats.ultimo_backup.ruta_archivo} | docker compose -f docker-compose.prod.yml exec -T postgres psql -U $DB_USER -d $DB_NAME
                </code>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
