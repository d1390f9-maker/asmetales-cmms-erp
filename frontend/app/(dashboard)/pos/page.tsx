'use client';

import { useEffect, useState } from 'react';
import { Search, FileDown } from 'lucide-react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';


interface Item { producto_id: string; descripcion: string; cantidad: number; precio_unitario: number; iva_pct: number; descuento: number }
interface Venta { id: string; consecutivo: string; fecha: string; cliente_nombre: string; forma_pago: string; total: number; estado: string; cajero: string }
interface Resumen { fecha: string; totalVentas: number; totalMonto: number; porFormaPago: Record<string, number> }

export default function POSPage() {
  const { fmt: COP } = useCurrency();
  const [ventas, setVentas] = useState<Venta[]>([]);
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const [showVenta, setShowVenta] = useState(false);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const { t } = useTranslation();
  const [items, setItems] = useState<Item[]>([]);
  const [newItem, setNewItem] = useState({ descripcion: '', cantidad: 1, precio_unitario: 0 });
  const [clienteNombre, setClienteNombre] = useState('');
  const [formaPago, setFormaPago] = useState('contado');
  const [recibido, setRecibido] = useState(0);

  useEffect(() => { loadData(); }, []);

  const loadData = () => {
    api.get('/pos').then(r => setVentas(r.data)).catch(() => {});
    api.get('/pos/resumen-diario').then(r => setResumen(r.data)).catch(() => {});
  };

  const addItem = () => {
    if (!newItem.descripcion || newItem.precio_unitario <= 0) return;
    setItems([...items, { ...newItem, producto_id: '', iva_pct: 19, descuento: 0 }]);
    setNewItem({ descripcion: '', cantidad: 1, precio_unitario: 0 });
  };

  const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i));

  const subtotal = items.reduce((s, i) => s + i.cantidad * i.precio_unitario, 0);
  const iva = Math.round(subtotal * 0.19);
  const total = subtotal + iva;

  const registrarVenta = async () => {
    setLoading(true);
    try {
      await api.post('/pos', { cliente_nombre: clienteNombre || 'Consumidor Final', forma_pago: formaPago, recibido: recibido || total, detalles: items });
      setShowVenta(false);
      setItems([]);
      setClienteNombre('');
      setRecibido(0);
      loadData();
    } catch { /* */ }
    setLoading(false);
  };

  return (
    <div>
      <h1 className="mb-4 text-xl sm:text-2xl font-bold text-slate-900">{t('pos.title', 'Punto de Venta')}</h1>

      {resumen && (
        <div className="mb-6 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <p className="text-xs text-blue-600">{t('pos.sales_today', 'Ventas Hoy')}</p>
            <p className="text-2xl font-bold text-blue-700">{resumen.totalVentas}</p>
          </div>
          <div className="rounded-xl border border-green-200 bg-green-50 p-4">
            <p className="text-xs text-green-600">{t('pos.total_today', 'Total Hoy')}</p>
            <p className="text-xl font-bold text-green-700">{COP(resumen.totalMonto)}</p>
          </div>
          {Object.entries(resumen.porFormaPago || {}).map(([fp, v]) => (
            <div key={fp} className="rounded-xl border border-purple-200 bg-purple-50 p-4">
              <p className="text-xs capitalize text-purple-600">{fp}</p>
              <p className="text-xl font-bold text-purple-700">{COP(v)}</p>
            </div>
          ))}
        </div>
      )}

      <PermisoGate modulo="pos" accion="crear">
        <div className="mb-4 flex justify-end">
          <button onClick={() => setShowVenta(!showVenta)} className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
            {showVenta ? t('common.cancel', 'Cancelar') : `+ ${t('pos.new_sale', 'Nueva Venta')}`}
          </button>
        </div>
      </PermisoGate>

      {showVenta && (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">{t('pos.customer', 'Cliente')}</label>
              <input value={clienteNombre} onChange={e => setClienteNombre(e.target.value)} placeholder={t('pos.final_consumer', 'Consumidor Final')} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">{t('pos.payment_method', 'Forma de Pago')}</label>
              <select value={formaPago} onChange={e => setFormaPago(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                <option value="contado">{t('pos.cash', 'Contado')}</option>
                <option value="tarjeta">{t('pos.card', 'Tarjeta')}</option>
                <option value="transferencia">{t('pos.transfer', 'Transferencia')}</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">{t('pos.received', 'Recibido')}</label>
              <input type="number" value={recibido} onChange={e => setRecibido(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="mb-3 flex gap-2">
            <input placeholder={t('common.description', 'Descripción')} value={newItem.descripcion} onChange={e => setNewItem({ ...newItem, descripcion: e.target.value })} className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <input type="number" placeholder={t('pos.qty_short', 'Cant.')} value={newItem.cantidad} onChange={e => setNewItem({ ...newItem, cantidad: Number(e.target.value) })} className="w-20 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <input type="number" placeholder={t('common.price', 'Precio')} value={newItem.precio_unitario} onChange={e => setNewItem({ ...newItem, precio_unitario: Number(e.target.value) })} className="w-32 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <button onClick={addItem} className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700">+</button>
          </div>

          {items.length > 0 && (
            <table className="mb-4 w-full text-sm">
              <thead className="text-left text-xs text-slate-500"><tr><th className="py-1">{t('common.description', 'Descripción')}</th><th className="py-1 text-right">{t('pos.qty_short', 'Cant.')}</th><th className="py-1 text-right">{t('common.price', 'Precio')}</th><th className="py-1 text-right">{t('common.subtotal', 'Subtotal')}</th><th></th></tr></thead>
              <tbody>
                {items.map((it, i) => (
                  <tr key={i}>
                    <td className="py-1">{it.descripcion}</td>
                    <td className="py-1 text-right">{it.cantidad}</td>
                    <td className="py-1 text-right">{COP(it.precio_unitario)}</td>
                    <td className="py-1 text-right">{COP(it.cantidad * it.precio_unitario)}</td>
                    <td className="py-1 text-right"><button onClick={() => removeItem(i)} className="text-red-500 text-xs">x</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <div className="flex items-center justify-between border-t pt-4">
            <div className="text-sm text-slate-600">
              {t('common.subtotal', 'Subtotal')}: {COP(subtotal)} | IVA 19%: {COP(iva)} | <span className="text-lg font-bold text-green-700">{t('common.total', 'Total')}: {COP(total)}</span>
              {recibido > total && <span className="ml-2 text-amber-600">{t('pos.change', 'Cambio')}: {COP(recibido - total)}</span>}
            </div>
            <button onClick={registrarVenta} disabled={loading || !items.length} className="rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
              {t('pos.register_sale', 'Registrar Venta')}
            </button>
          </div>
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder={t('pos.search_placeholder', 'Buscar por consecutivo, cliente, forma de pago...')} value={search} onChange={e => setSearch(e.target.value)}
            className="w-full rounded-lg border pl-9 pr-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
        </div>
        {ventas.length > 0 && (
          <button onClick={() => {
            const header = 'Consecutivo,Fecha,Cliente,Forma Pago,Total,Estado\n';
            const rows = ventas.map(v => `"${v.consecutivo}","${v.fecha?.slice(0, 16).replace('T', ' ')}","${v.cliente_nombre || 'Consumidor Final'}","${v.forma_pago}",${Number(v.total)},"${v.estado}"`).join('\n');
            const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
            const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `pos-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
          }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
            <FileDown size={14} /> CSV
          </button>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3">{t('pos.consecutive', 'Consec.')}</th>
              <th className="px-4 py-3">{t('common.date', 'Fecha')}</th>
              <th className="px-4 py-3">{t('pos.customer', 'Cliente')}</th>
              <th className="px-4 py-3">{t('pos.payment', 'Pago')}</th>
              <th className="px-4 py-3 text-right">{t('common.total', 'Total')}</th>
              <th className="px-4 py-3">{t('common.status', 'Estado')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ventas.filter(v => {
              if (!search) return true;
              const q = search.toLowerCase();
              return (v.consecutivo || '').toLowerCase().includes(q) || (v.cliente_nombre || '').toLowerCase().includes(q) || (v.forma_pago || '').toLowerCase().includes(q) || (v.estado || '').toLowerCase().includes(q);
            }).map(v => (
              <tr key={v.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono font-medium">{v.consecutivo}</td>
                <td className="px-4 py-3">{v.fecha?.slice(0, 16).replace('T', ' ')}</td>
                <td className="px-4 py-3">{v.cliente_nombre || 'Consumidor Final'}</td>
                <td className="px-4 py-3 capitalize">{v.forma_pago}</td>
                <td className="px-4 py-3 text-right font-bold">{COP(Number(v.total))}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${v.estado === 'completada' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{v.estado}</span>
                </td>
              </tr>
            ))}
            {ventas.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">{t('pos.no_sales', 'No hay ventas registradas')}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
