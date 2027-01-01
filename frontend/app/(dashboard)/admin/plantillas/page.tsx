'use client';

import { useEffect, useState } from 'react';
import {
  Factory, Package, Globe, ChevronDown, ChevronUp,
  CheckCircle, Edit3, Plus, Save, X,
} from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface Plantilla {
  id: string;
  clave: string;
  nombre: string;
  descripcion: string;
  modulos_recomendados: string[];
  config_defaults: Record<string, any>;
  paises_comunes: string[];
  estado: string;
  orden: number;
}

export default function PlantillasPage() {
  const [plantillas, setPlantillas] = useState<Plantilla[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string>('');
  const [editing, setEditing] = useState<string>('');
  const [form, setForm] = useState<Partial<Plantilla>>({});
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const { t } = useTranslation();
  const load = () => {
    api.get('/configuracion/plantillas')
      .then(r => setPlantillas(r.data))
      .catch(() => setMsg({ type: 'err', text: 'Error al cargar plantillas' }))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const flash = (type: 'ok' | 'err', text: string) => {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), 4000);
  };

  const startEdit = (p: Plantilla) => {
    setEditing(p.clave);
    setForm({
      nombre: p.nombre,
      descripcion: p.descripcion,
      modulos_recomendados: [...p.modulos_recomendados],
      paises_comunes: [...p.paises_comunes],
    });
  };

  const saveEdit = async (clave: string) => {
    try {
      await api.put(`/configuracion/plantillas/${clave}`, form);
      flash('ok', `Plantilla "${clave}" actualizada`);
      setEditing('');
      load();
    } catch (e: any) {
      flash('err', e.response?.data?.message || t('common.save_error', 'Error al guardar'));
    }
  };

  if (loading) return <div className="flex h-64 items-center justify-center text-gray-400">Cargando plantillas...</div>;

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Factory className="text-indigo-600" /> Plantillas Sectoriales
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Configuraciones predefinidas por industria. Se aplican al crear un nuevo tenant.
        </p>
      </div>

      {msg && (
        <div className={`flex items-center gap-2 rounded-lg p-3 text-sm border ${
          msg.type === 'ok' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
        }`}>
          {msg.type === 'ok' ? <CheckCircle size={16} /> : <X size={16} />} {msg.text}
        </div>
      )}

      <div className="space-y-3">
        {plantillas.map(p => {
          const isExpanded = expanded === p.clave;
          const isEditing = editing === p.clave;
          return (
            <div key={p.clave} className="bg-white rounded-xl border shadow-sm">
              <button
                onClick={() => { setExpanded(isExpanded ? '' : p.clave); setEditing(''); }}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                    {p.orden}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{p.nombre}</div>
                    <div className="text-xs text-gray-500">{p.clave} · {p.modulos_recomendados.length} módulos · {p.paises_comunes.length} países</div>
                  </div>
                </div>
                {isExpanded ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
              </button>

              {isExpanded && (
                <div className="border-t px-5 py-4 space-y-4">
                  {isEditing ? (
                    <>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 uppercase">{t('common.name', t('common.name', 'Nombre'))}</label>
                        <input
                          type="text"
                          value={form.nombre || ''}
                          onChange={e => setForm({ ...form, nombre: e.target.value })}
                          className="w-full mt-1 rounded-lg border px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 uppercase">{t('common.description', t('common.description', 'Descripción'))}</label>
                        <textarea
                          value={form.descripcion || ''}
                          onChange={e => setForm({ ...form, descripcion: e.target.value })}
                          className="w-full mt-1 rounded-lg border px-3 py-2 text-sm"
                          rows={2}
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => saveEdit(p.clave)}
                          className="flex items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-xs text-white hover:bg-indigo-700"
                        >
                          <Save size={14} /> Guardar
                        </button>
                        <button
                          onClick={() => setEditing('')}
                          className="flex items-center gap-1 rounded-lg border px-4 py-2 text-xs hover:bg-gray-50"
                        >
                          <X size={14} /> Cancelar
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="text-sm text-gray-600">{p.descripcion}</p>

                      <div>
                        <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-1 mb-2">
                          <Package size={14} className="text-indigo-500" /> Módulos Recomendados
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {p.modulos_recomendados.map(m => (
                            <span key={m} className="rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 px-2.5 py-1 text-xs font-medium">
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-1 mb-2">
                          <Globe size={14} className="text-green-500" /> Países Comunes
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {p.paises_comunes.map(c => (
                            <span key={c} className="rounded-lg bg-green-50 border border-green-200 text-green-700 px-2.5 py-1 text-xs font-medium">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>

                      {Object.keys(p.config_defaults).length > 0 && (
                        <div>
                          <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2 block">Configuraciones por Defecto</span>
                          <div className="space-y-1">
                            {Object.entries(p.config_defaults).map(([k, v]) => (
                              <div key={k} className="flex justify-between rounded-lg bg-gray-50 px-3 py-1.5 text-xs">
                                <span className="font-mono text-gray-600">{k}</span>
                                <span className="font-medium">{JSON.stringify(v)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <button
                        onClick={() => startEdit(p)}
                        className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-xs hover:bg-gray-50 text-gray-600"
                      >
                        <Edit3 size={14} /> Editar
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
