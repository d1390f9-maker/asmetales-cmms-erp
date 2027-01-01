'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import PermisoGate from '@/components/permiso-gate';
import { FileDown } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { useTranslation } from '@/lib/i18n-context';


interface Producto { id: string; codigo: string; nombre: string; producto_id: string; producto?: { id: string; codigo: string; nombre: string } }
interface KardexLinea { id: string; fecha: string; tipo: string; cantidad: number; costo_unitario: number; referencia: string; saldo_cantidad: number; costo_promedio: number; valor_total: number }
interface KardexData { producto: { codigo: string; nombre: string } | null; stock_actual: number; costo_promedio: number; valor_inventario: number; movimientos: KardexLinea[] }

export default function KardexPage() {
  const { fmt: COP } = useCurrency();
  const [items, setItems] = useState<Producto[]>([]);
  const [selectedProducto, setSelectedProducto] = useState('');
  const [kardex, setKardex] = useState<KardexData | null>(null);
  const [loading, setLoading] = useState(false);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/inventario').then(r => setItems(r.data)).catch(() => {});
  }, []);

  const loadKardex = async (productoId: string) => {
    setSelectedProducto(productoId);
    if (!productoId) { setKardex(null); return; }
    setLoading(true);
    try {
      const r = await api.get(`/inventario/kardex/${productoId}`);
      setKardex(r.data);
    } catch { setKardex(null); }
    setLoading(false);
  };

  const exportCsv = () => {
    if (!kardex) return;
    const header = 'Fecha,Tipo,Cantidad,Costo Unitario,Referencia,Saldo,Costo Promedio,Valor Total\n';
    const rows = kardex.movimientos.map(m =>
      `"${m.fecha?.slice(0, 10)}","${m.tipo}",${m.cantidad},${m.costo_unitario},"${m.referencia || ''}",${m.saldo_cantidad},${m.costo_promedio},${m.valor_total}`
    ).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `kardex-${kardex.producto?.codigo || 'producto'}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Kardex de Inventario</h1>
        {kardex && (
          <button onClick={exportCsv} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
            <FileDown size={14} /> Exportar CSV
          </button>
        )}
      </div>

      <div className="mb-6">
        <label className="mb-1 block text-sm font-medium text-slate-700">Producto</label>
        <select
          value={selectedProducto}
          onChange={e => loadKardex(e.target.value)}
          className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="">Seleccionar producto...</option>
          {items.map(i => (
            <option key={i.id} value={i.producto_id || i.id}>
              {i.producto?.codigo || i.codigo} — {i.producto?.nombre || i.nombre}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <div className="flex h-32 items-center justify-center">
          <div className="h-6 w-6 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        </div>
      )}

      {kardex && !loading && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500">Producto</p>
              <p className="text-sm font-bold text-slate-900">{kardex.producto?.codigo} — {kardex.producto?.nombre}</p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 shadow-sm">
              <p className="text-xs text-blue-600">Stock Actual</p>
              <p className="text-xl font-bold text-blue-700">{kardex.stock_actual}</p>
            </div>
            <div className="rounded-xl border border-green-200 bg-green-50 p-4 shadow-sm">
              <p className="text-xs text-green-600">Costo Promedio</p>
              <p className="text-lg font-bold text-green-700">{COP(kardex.costo_promedio)}</p>
            </div>
            <div className="rounded-xl border border-purple-200 bg-purple-50 p-4 shadow-sm">
              <p className="text-xs text-purple-600">Valor Total</p>
              <p className="text-lg font-bold text-purple-700">{COP(kardex.valor_inventario)}</p>
            </div>
          </div>

          {kardex.movimientos.length > 1 && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-slate-700">Evolución del Saldo</h3>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={kardex.movimientos.map(m => ({ fecha: m.fecha?.slice(5, 10), saldo: m.saldo_cantidad, valor: m.valor_total }))}>
                  <defs>
                    <linearGradient id="gSaldo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="fecha" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip formatter={(v) => [Number(v).toLocaleString(), 'Saldo']} />
                  <Area type="monotone" dataKey="saldo" stroke="#3b82f6" fill="url(#gSaldo)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-4">
              <h2 className="text-lg font-semibold text-slate-900">Movimientos</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">{t('common.date', t('common.date', 'Fecha'))}</th>
                    <th className="px-4 py-3">{t('common.type', t('common.type', 'Tipo'))}</th>
                    <th className="px-4 py-3 text-right">{t('common.quantity', t('common.quantity', 'Cantidad'))}</th>
                    <th className="px-4 py-3 text-right">Costo Unit.</th>
                    <th className="px-4 py-3">Referencia</th>
                    <th className="px-4 py-3 text-right">Saldo</th>
                    <th className="px-4 py-3 text-right">Costo Prom.</th>
                    <th className="px-4 py-3 text-right">Valor Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {kardex.movimientos.map(m => (
                    <tr key={m.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 whitespace-nowrap">{m.fecha?.slice(0, 10)}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${m.tipo === 'entrada' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {m.tipo}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">{m.cantidad}</td>
                      <td className="px-4 py-3 text-right">{COP(m.costo_unitario)}</td>
                      <td className="px-4 py-3 text-slate-500">{m.referencia || '-'}</td>
                      <td className="px-4 py-3 text-right font-medium">{m.saldo_cantidad}</td>
                      <td className="px-4 py-3 text-right">{COP(m.costo_promedio)}</td>
                      <td className="px-4 py-3 text-right font-medium">{COP(m.valor_total)}</td>
                    </tr>
                  ))}
                  {kardex.movimientos.length === 0 && (
                    <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-400">Sin movimientos</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
