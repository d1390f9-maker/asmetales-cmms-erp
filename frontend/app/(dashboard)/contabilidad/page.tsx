'use client';

import { useEffect, useState, useCallback } from 'react';
import { BookOpen, Plus, ChevronRight, X } from 'lucide-react';

interface Cuenta {
  id: string;
  codigo: string;
  nombre: string;
  tipo: string;
  naturaleza: string;
  grupo_niif: string | null;
  nivel: number;
  permite_movimiento: boolean;
  activo: boolean;
}

const tipoColor: Record<string, string> = {
  activo: 'bg-blue-100 text-blue-800',
  pasivo: 'bg-red-100 text-red-800',
  patrimonio: 'bg-purple-100 text-purple-800',
  ingreso: 'bg-green-100 text-green-800',
  gasto: 'bg-orange-100 text-orange-800',
  costo: 'bg-yellow-100 text-yellow-800',
};

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ContabilidadPage() {
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    codigo: '', nombre: '', tipo: 'activo', naturaleza: 'debito',
    grupo_niif: '', nivel: 1, permite_movimiento: true,
  });

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const loadCuentas = useCallback(() => {
    if (!token) return;
    setLoading(true);
    fetch(`${API}/contabilidad/cuentas`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data) => setCuentas(Array.isArray(data) ? data : []))
      .catch(() => setCuentas([]))
      .finally(() => setLoading(false));
  }, [token]);

  useEffect(() => { loadCuentas(); }, [loadCuentas]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const res = await fetch(`${API}/contabilidad/cuentas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.message || `Error ${res.status}`);
      }
      setShowModal(false);
      setForm({ codigo: '', nombre: '', tipo: 'activo', naturaleza: 'debito', grupo_niif: '', nivel: 1, permite_movimiento: true });
      loadCuentas();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Contabilidad</h1>
          <p className="text-sm text-slate-500">Plan de cuentas NIIF y asientos contables</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} />
          Nueva Cuenta
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: 'Cuentas Activas', value: cuentas.filter(c => c.activo).length, color: 'text-blue-600' },
          { label: 'Cuentas de Movimiento', value: cuentas.filter(c => c.permite_movimiento).length, color: 'text-green-600' },
          { label: 'Clases', value: new Set(cuentas.map(c => c.tipo)).size, color: 'text-purple-600' },
          { label: 'Niveles', value: Math.max(0, ...cuentas.map(c => c.nivel)), color: 'text-orange-600' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold text-slate-900">Plan de Cuentas</h2>
        </div>
        {loading ? (
          <div className="p-8 text-center text-slate-500">Cargando plan de cuentas...</div>
        ) : cuentas.length === 0 ? (
          <div className="p-8 text-center">
            <BookOpen size={48} className="mx-auto text-slate-300" />
            <p className="mt-2 text-slate-500">No hay cuentas registradas</p>
            <p className="text-xs text-slate-400">Crea el plan de cuentas NIIF para comenzar la contabilidad</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">Codigo</th>
                  <th className="px-6 py-3">Nombre</th>
                  <th className="px-6 py-3">Tipo</th>
                  <th className="px-6 py-3">Naturaleza</th>
                  <th className="px-6 py-3">Grupo NIIF</th>
                  <th className="px-6 py-3">Nivel</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {cuentas.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3 font-mono text-xs" style={{ paddingLeft: `${(c.nivel - 1) * 16 + 24}px` }}>{c.codigo}</td>
                    <td className="px-6 py-3 font-medium">{c.nombre}</td>
                    <td className="px-6 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tipoColor[c.tipo] || 'bg-slate-100 text-slate-700'}`}>
                        {c.tipo}
                      </span>
                    </td>
                    <td className="px-6 py-3 capitalize">{c.naturaleza}</td>
                    <td className="px-6 py-3 text-xs text-slate-500">{c.grupo_niif || '-'}</td>
                    <td className="px-6 py-3 text-center">{c.nivel}</td>
                    <td className="px-6 py-3">
                      <ChevronRight size={16} className="text-slate-400" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-lg font-semibold text-slate-900">Nueva Cuenta Contable</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Codigo PUC</label>
                  <input required value={form.codigo} onChange={e => setForm({...form, codigo: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="110505" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Nivel</label>
                  <input type="number" min={1} max={6} required value={form.nivel} onChange={e => setForm({...form, nivel: Number(e.target.value)})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Nombre de la cuenta</label>
                <input required value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="Caja general" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Tipo</label>
                  <select value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                    <option value="activo">Activo</option>
                    <option value="pasivo">Pasivo</option>
                    <option value="patrimonio">Patrimonio</option>
                    <option value="ingreso">Ingreso</option>
                    <option value="gasto">Gasto</option>
                    <option value="costo">Costo</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Naturaleza</label>
                  <select value={form.naturaleza} onChange={e => setForm({...form, naturaleza: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                    <option value="debito">Debito</option>
                    <option value="credito">Credito</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Grupo NIIF</label>
                <input value={form.grupo_niif} onChange={e => setForm({...form, grupo_niif: e.target.value})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="Efectivo" />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.permite_movimiento} onChange={e => setForm({...form, permite_movimiento: e.target.checked})}
                  className="rounded border-slate-300" />
                Permite movimiento (cuenta auxiliar)
              </label>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Cancelar</button>
                <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                  {saving ? 'Guardando...' : 'Crear Cuenta'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
