'use client';

import { useEffect, useState } from 'react';
import { Search, FileDown } from 'lucide-react';
import PermisoGate from '@/components/permiso-gate';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';


interface CuentaBancaria { id: string; banco: string; tipo_cuenta: string; numero_cuenta: string; saldo: number }
interface Movimiento { id: string; fecha: string; tipo: string; descripcion: string; debito: number; credito: number; referencia: string; conciliado: boolean }
interface Conciliacion {
  total_movimientos: number;
  conciliados: { cantidad: number; debitos: number; creditos: number };
  pendientes: { cantidad: number; debitos: number; creditos: number; detalle: Movimiento[] };
}

export default function ConciliacionPage() {
  const { fmt: COP } = useCurrency();
  const [cuentas, setCuentas] = useState<CuentaBancaria[]>([]);
  const [selectedCuenta, setSelectedCuenta] = useState('');
  const [conciliacion, setConciliacion] = useState<Conciliacion | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/tesoreria/cuentas').then(r => setCuentas(r.data)).catch(() => {});
  }, []);

  const loadConciliacion = async (cuentaId: string) => {
    setSelectedCuenta(cuentaId);
    setSelected(new Set());
    if (!cuentaId) { setConciliacion(null); return; }
    setLoading(true);
    try {
      const r = await api.get(`/tesoreria/cuentas/${cuentaId}/conciliacion`);
      setConciliacion(r.data);
    } catch { setConciliacion(null); }
    setLoading(false);
  };

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const selectAll = () => {
    if (!conciliacion) return;
    const ids = conciliacion.pendientes.detalle.map(m => m.id);
    setSelected(prev => prev.size === ids.length ? new Set() : new Set(ids));
  };

  const conciliar = async () => {
    if (selected.size === 0) return;
    setLoading(true);
    try {
      await api.post('/tesoreria/conciliar', { ids: Array.from(selected) });
      await loadConciliacion(selectedCuenta);
    } catch { /* */ }
    setLoading(false);
  };

  const cuenta = cuentas.find(c => c.id === selectedCuenta);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Conciliación Bancaria</h1>
        {conciliacion && conciliacion.pendientes.detalle.length > 0 && (
          <button onClick={() => {
            const header = 'Fecha,Tipo,Descripción,Débito,Crédito,Referencia,Estado\n';
            const rows = conciliacion.pendientes.detalle.map(m => `"${new Date(m.fecha).toLocaleDateString('es-CO')}","${m.tipo}","${(m.descripcion || '').replace(/"/g, '""')}",${Number(m.debito)},${Number(m.credito)},"${m.referencia || ''}","${m.conciliado ? 'Conciliado' : t('common.pending', 'Pendiente')}"`).join('\n');
            const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
            const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `conciliacion-pendientes-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
          }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
            <FileDown size={14} /> CSV Pendientes
          </button>
        )}
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Cuenta Bancaria</label>
          <select
            value={selectedCuenta}
            onChange={e => loadConciliacion(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="">Seleccionar cuenta...</option>
            {cuentas.map(c => (
              <option key={c.id} value={c.id}>{c.banco} - {c.numero_cuenta} ({c.tipo_cuenta})</option>
            ))}
          </select>
        </div>
        {cuenta && (
          <div className="flex items-end">
            <div className="rounded-lg bg-blue-50 px-4 py-2 text-sm">
              Saldo en libros: <span className="font-bold text-blue-700">{COP(Number(cuenta.saldo))}</span>
            </div>
          </div>
        )}
      </div>

      {loading && (
        <div className="flex h-32 items-center justify-center">
          <div className="h-6 w-6 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        </div>
      )}

      {conciliacion && !loading && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm text-slate-500">Total Movimientos</p>
              <p className="text-2xl font-bold text-slate-900">{conciliacion.total_movimientos}</p>
            </div>
            <div className="rounded-xl border border-green-200 bg-green-50 p-4 shadow-sm">
              <p className="text-sm text-green-700">Conciliados</p>
              <p className="text-2xl font-bold text-green-700">{conciliacion.conciliados.cantidad}</p>
              <p className="text-xs text-green-600">D: {COP(conciliacion.conciliados.debitos)} / C: {COP(conciliacion.conciliados.creditos)}</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 shadow-sm">
              <p className="text-sm text-amber-700">Pendientes</p>
              <p className="text-2xl font-bold text-amber-700">{conciliacion.pendientes.cantidad}</p>
              <p className="text-xs text-amber-600">D: {COP(conciliacion.pendientes.debitos)} / C: {COP(conciliacion.pendientes.creditos)}</p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-white p-4 shadow-sm">
              <p className="text-sm text-slate-500">% Conciliado</p>
              <p className="text-2xl font-bold text-blue-600">
                {conciliacion.total_movimientos > 0 ? ((conciliacion.conciliados.cantidad / conciliacion.total_movimientos) * 100).toFixed(0) : 0}%
              </p>
              <div className="mt-2 h-2 rounded-full bg-slate-200">
                <div className="h-2 rounded-full bg-blue-500 transition-all" style={{ width: `${conciliacion.total_movimientos > 0 ? (conciliacion.conciliados.cantidad / conciliacion.total_movimientos) * 100 : 0}%` }} />
              </div>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Buscar por descripción, referencia, tipo..." value={search} onChange={e => setSearch(e.target.value)}
                className="w-full rounded-lg border pl-9 pr-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
            </div>
          </div>

          {conciliacion.pendientes.detalle.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 p-4">
                <h2 className="text-lg font-semibold text-slate-900">Movimientos Pendientes</h2>
                <div className="flex gap-2">
                  <button onClick={selectAll} className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-200">
                    {selected.size === conciliacion.pendientes.detalle.length ? 'Deseleccionar todo' : 'Seleccionar todo'}
                  </button>
                  <PermisoGate permiso="conciliacion:crear">
                    <button
                      onClick={conciliar}
                      disabled={selected.size === 0}
                      className="rounded-lg bg-green-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
                    >
                      Conciliar ({selected.size})
                    </button>
                  </PermisoGate>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[640px]">
                  <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3 w-10"></th>
                      <th className="px-4 py-3">{t('common.date', t('common.date', 'Fecha'))}</th>
                      <th className="px-4 py-3">{t('common.type', t('common.type', 'Tipo'))}</th>
                      <th className="px-4 py-3">{t('common.description', t('common.description', 'Descripción'))}</th>
                      <th className="px-4 py-3">Referencia</th>
                      <th className="px-4 py-3 text-right">Débito</th>
                      <th className="px-4 py-3 text-right">Crédito</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {conciliacion.pendientes.detalle.filter(m => {
                      if (!search) return true;
                      const q = search.toLowerCase();
                      return (m.descripcion || '').toLowerCase().includes(q) || (m.referencia || '').toLowerCase().includes(q) || (m.tipo || '').toLowerCase().includes(q);
                    }).map(m => (
                      <tr key={m.id} className={`hover:bg-slate-50 ${selected.has(m.id) ? 'bg-blue-50' : ''}`}>
                        <td className="px-4 py-3">
                          <input type="checkbox" checked={selected.has(m.id)} onChange={() => toggleSelect(m.id)} className="rounded border-slate-300" />
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">{m.fecha?.slice(0, 10)}</td>
                        <td className="px-4 py-3">
                          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${m.tipo === 'ingreso' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {m.tipo}
                          </span>
                        </td>
                        <td className="px-4 py-3">{m.descripcion}</td>
                        <td className="px-4 py-3 text-slate-500">{m.referencia || '-'}</td>
                        <td className="px-4 py-3 text-right">{Number(m.debito) > 0 ? COP(Number(m.debito)) : '-'}</td>
                        <td className="px-4 py-3 text-right">{Number(m.credito) > 0 ? COP(Number(m.credito)) : '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {conciliacion.pendientes.detalle.length === 0 && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
              <p className="text-green-700 font-medium">Todos los movimientos están conciliados</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
