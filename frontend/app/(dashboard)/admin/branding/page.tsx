'use client';

import { useEffect, useState, Suspense } from 'react';
import { Palette, Save } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { useTranslation } from '@/lib/i18n-context';

interface Branding {
  logo_url: string; favicon_url: string;
  color_primario: string; color_secundario: string; nombre_app: string;
}

function BrandingContent() {
  const [brand, setBrand] = useState<Branding>({ logo_url: '', favicon_url: '', color_primario: '#4F46E5', color_secundario: '#7C3AED', nombre_app: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/me/branding').then(r => setBrand({ ...brand, ...r.data })).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const guardar = async () => {
    setSaving(true);
    await api.put('/me/branding', brand);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <div className="text-center py-12 text-gray-400">Cargando...</div>;

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Palette className="text-indigo-600" /> Personalización de Marca</h1>
        <p className="text-sm text-gray-500 mt-1">Configura la apariencia visual de tu espacio</p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-5">
        <Input id="nombre-app" label="Nombre de la aplicación" value={brand.nombre_app} onChange={e => setBrand({ ...brand, nombre_app: e.target.value })} placeholder="Mi Empresa Suite" />

        <Input id="logo-url" label="URL del logo" value={brand.logo_url} onChange={e => setBrand({ ...brand, logo_url: e.target.value })} placeholder="https://..." />

        {brand.logo_url && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
            <img src={brand.logo_url} alt="Logo preview" className="h-12 w-auto max-w-[200px] object-contain" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
            <span className="text-xs text-gray-400">Vista previa</span>
          </div>
        )}

        <Input id="favicon-url" label="URL del favicon" value={brand.favicon_url} onChange={e => setBrand({ ...brand, favicon_url: e.target.value })} placeholder="https://..." />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Color primario</label>
            <div className="flex items-center gap-2">
              <input type="color" value={brand.color_primario || '#4F46E5'} onChange={e => setBrand({ ...brand, color_primario: e.target.value })} className="h-10 w-14 rounded border border-gray-200 cursor-pointer" />
              <input type="text" value={brand.color_primario || ''} onChange={e => setBrand({ ...brand, color_primario: e.target.value })} className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-mono" placeholder="#4F46E5" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Color secundario</label>
            <div className="flex items-center gap-2">
              <input type="color" value={brand.color_secundario || '#7C3AED'} onChange={e => setBrand({ ...brand, color_secundario: e.target.value })} className="h-10 w-14 rounded border border-gray-200 cursor-pointer" />
              <input type="text" value={brand.color_secundario || ''} onChange={e => setBrand({ ...brand, color_secundario: e.target.value })} className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-mono" placeholder="#7C3AED" />
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs font-medium text-gray-500 mb-2">Vista previa de colores</p>
          <div className="flex gap-3">
            <div className="rounded-lg px-6 py-3 text-white text-sm font-medium" style={{ backgroundColor: brand.color_primario || '#4F46E5' }}>Botón primario</div>
            <div className="rounded-lg px-6 py-3 text-white text-sm font-medium" style={{ backgroundColor: brand.color_secundario || '#7C3AED' }}>Botón secundario</div>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button onClick={guardar} disabled={saving} className="flex items-center gap-1">
            <Save size={14} /> {saving ? t('common.saving', 'Guardando...') : 'Guardar Cambios'}
          </Button>
          {saved && <span className="text-sm text-green-600 font-medium">Cambios guardados</span>}
        </div>
      </div>
    </div>
  );
}

export default function BrandingPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><BrandingContent /></Suspense>;
}
