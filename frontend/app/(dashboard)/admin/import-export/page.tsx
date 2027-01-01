'use client';

import { useEffect, useState, useRef } from 'react';
import { Upload, Download, FileSpreadsheet, ArrowRight, CheckCircle, AlertCircle, Table, FileDown } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface ModuloConfig {
  modulo: string;
  tabla: string;
  columnas: { campo: string; titulo: string; tipo: string }[];
}

interface ImportResult {
  total_procesados: number;
  insertados: number;
  actualizados: number;
  errores: number;
  detalle_errores: string[];
}

export default function ImportExportPage() {
  const [modulos, setModulos] = useState<ModuloConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'exportar' | 'importar'>('exportar');
  const [selectedModule, setSelectedModule] = useState('');
  const [importando, setImportando] = useState(false);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const [exportando, setExportando] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/import-export/modulos').then(r => {
      setModulos(r.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const exportar = async (modulo: string, formato: 'excel' | 'csv') => {
    setExportando(modulo);
    try {
      const ext = formato === 'excel' ? 'xlsx' : 'csv';
      const response = await api.get(`/import-export/exportar/${modulo}/${formato}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `Apeiron_${modulo}_${new Date().toISOString().slice(0, 10)}.${ext}`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) { console.error(e); alert('Error al exportar'); }
    setExportando('');
  };

  const descargarPlantilla = async (modulo: string) => {
    try {
      const response = await api.get(`/import-export/plantilla/${modulo}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `Plantilla_${modulo}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) { console.error(e); }
  };

  const importar = async (file: File) => {
    if (!selectedModule) return alert('Selecciona un módulo primero');
    setImportando(true);
    setImportResult(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const r = await api.post(`/import-export/importar/${selectedModule}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setImportResult(r.data);
    } catch (e: any) {
      alert(e.response?.data?.message || 'Error en la importación');
    }
    setImportando(false);
  };

  const moduloLabels: Record<string, string> = {
    activos: 'Activos CMMS',
    clientes: 'Clientes',
    productos: 'Inventario/Productos',
    proveedores: 'Proveedores',
    ordenes_trabajo: 'Órdenes de Trabajo',
    planes_mantenimiento: 'Planes de Mantenimiento',
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FileSpreadsheet className="w-7 h-7 text-blue-600" />
          Import / Export Masivo
        </h1>
        <p className="text-sm text-slate-500 mt-1">Importar y exportar datos en formato Excel o CSV</p>
      </div>

      <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg w-fit">
        <button onClick={() => setTab('exportar')} className={`px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 ${tab === 'exportar' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-600'}`}>
          <Download className="w-4 h-4" /> Exportar
        </button>
        <button onClick={() => setTab('importar')} className={`px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 ${tab === 'importar' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-600'}`}>
          <Upload className="w-4 h-4" /> Importar
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500">Cargando módulos...</div>
      ) : tab === 'exportar' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modulos.map(m => (
            <div key={m.modulo} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Table className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-slate-900 dark:text-white">{moduloLabels[m.modulo] || m.modulo}</h3>
              </div>
              <p className="text-xs text-slate-500 mb-3">Tabla: {m.tabla} &bull; {m.columnas.length} columnas</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {m.columnas.map(c => (
                  <span key={c.campo} className="text-[10px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded">{c.titulo}</span>
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={() => exportar(m.modulo, 'excel')} disabled={exportando === m.modulo}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm disabled:opacity-50">
                  <FileDown className="w-4 h-4" /> Excel
                </button>
                <button onClick={() => exportar(m.modulo, 'csv')} disabled={exportando === m.modulo}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm disabled:opacity-50">
                  <FileDown className="w-4 h-4" /> CSV
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-2xl space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
            <h2 className="text-lg font-semibold mb-4">Importar desde Excel</h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">1. Selecciona el módulo</label>
                <select value={selectedModule} onChange={e => { setSelectedModule(e.target.value); setImportResult(null); }}
                  className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm">
                  <option value="">Seleccionar módulo...</option>
                  {modulos.map(m => <option key={m.modulo} value={m.modulo}>{moduloLabels[m.modulo] || m.modulo}</option>)}
                </select>
              </div>

              {selectedModule && (
                <>
                  <div className="flex items-center gap-2">
                    <button onClick={() => descargarPlantilla(selectedModule)} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                      <Download className="w-4 h-4" /> Descargar plantilla Excel
                    </button>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">2. Selecciona el archivo</label>
                    <div className="mt-1">
                      <input ref={fileRef} type="file" accept=".xlsx,.xls" onChange={e => e.target.files?.[0] && importar(e.target.files[0])} className="hidden" />
                      <button onClick={() => fileRef.current?.click()} disabled={importando}
                        className="w-full border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl py-8 flex flex-col items-center gap-2 hover:border-blue-400 transition-colors cursor-pointer">
                        {importando ? (
                          <><div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" /><span className="text-sm text-slate-500">Importando...</span></>
                        ) : (
                          <><Upload className="w-8 h-8 text-slate-400" /><span className="text-sm text-slate-500">Haz clic para seleccionar un archivo Excel</span><span className="text-xs text-slate-400">Máximo 10 MB &bull; Formatos: .xlsx, .xls</span></>
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {importResult && (
            <div className={`rounded-xl border p-4 ${importResult.errores > 0 ? 'bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800' : 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800'}`}>
              <h3 className="font-semibold flex items-center gap-2 mb-3">
                {importResult.errores > 0 ? <AlertCircle className="w-5 h-5 text-amber-600" /> : <CheckCircle className="w-5 h-5 text-green-600" />}
                Resultado de la Importación
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="text-center"><p className="text-2xl font-bold text-slate-900 dark:text-white">{importResult.total_procesados}</p><p className="text-xs text-slate-500">Procesados</p></div>
                <div className="text-center"><p className="text-2xl font-bold text-green-600">{importResult.insertados}</p><p className="text-xs text-slate-500">Insertados</p></div>
                <div className="text-center"><p className="text-2xl font-bold text-blue-600">{importResult.actualizados}</p><p className="text-xs text-slate-500">Actualizados</p></div>
                <div className="text-center"><p className={`text-2xl font-bold ${importResult.errores > 0 ? 'text-red-600' : 'text-green-600'}`}>{importResult.errores}</p><p className="text-xs text-slate-500">Errores</p></div>
              </div>
              {importResult.detalle_errores.length > 0 && (
                <div className="mt-3 pt-3 border-t border-amber-200 dark:border-amber-800">
                  <p className="text-sm font-medium text-amber-700 dark:text-amber-400 mb-1">Errores:</p>
                  {importResult.detalle_errores.map((e, i) => <p key={i} className="text-xs text-amber-600">{e}</p>)}
                </div>
              )}
            </div>
          )}

          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-200 dark:border-blue-800 p-4">
            <h3 className="font-medium text-blue-800 dark:text-blue-300 mb-2">Instrucciones</h3>
            <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
              <li>1. Descarga la plantilla Excel del módulo</li>
              <li>2. Completa los datos sin modificar los encabezados</li>
              <li>3. Si un registro ya existe (mismo código), se actualizará</li>
              <li>4. Registros nuevos se crearán automáticamente</li>
              <li>5. Máximo 10,000 registros por importación</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
