'use client';

import { useEffect, useState, useCallback } from 'react';
import { Scale, ChevronRight, CheckCircle, AlertTriangle, Download } from 'lucide-react';
import PermisoGate from '@/components/permiso-gate';

interface FilaBalance {
  cuenta_id: string;
  codigo: string;
  nombre: string;
  tipo: string;
  naturaleza: string;
  nivel: number;
  total_debito: number;
  total_credito: number;
  saldo: number;
}

interface LibroMayorLinea {
  id: string;
  fecha: string;
  asiento: number;
  referencia: string;
  descripcion: string;
  debito: number;
  credito: number;
  saldo: number;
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

function fmt(n: number) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);
}

export default function BalancePruebaPage() {
  const [filas, setFilas] = useState<FilaBalance[]>([]);
  const [totales, setTotales] = useState({ debito: 0, credito: 0 });
  const [cuadre, setCuadre] = useState(true);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'balance' | 'libro'>('balance');
  const [libroMayor, setLibroMayor] = useState<{ cuenta: any; lineas: LibroMayorLinea[] } | null>(null);
  const [loadingLibro, setLoadingLibro] = useState(false);

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const loadBalance = useCallback(() => {
    if (!token) return;
    setLoading(true);
    fetch(`${API}/contabilidad/balance-prueba`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(data => {
        setFilas(data.filas || []);
        setTotales(data.totales || { debito: 0, credito: 0 });
        setCuadre(data.cuadre ?? true);
      })
      .catch(() => setFilas([]))
      .finally(() => setLoading(false));
  }, [token]);

  useEffect(() => { loadBalance(); }, [loadBalance]);

  async function openLibroMayor(cuentaId: string) {
    setLoadingLibro(true);
    setTab('libro');
    try {
      const res = await fetch(`${API}/contabilidad/libro-mayor/${cuentaId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setLibroMayor(data);
    } catch { setLibroMayor(null); }
    finally { setLoadingLibro(false); }
  }

  function exportBalancePDF() {
    const w = window.open('', '_blank');
    if (!w) return;
    const rows = filas.map(f => `<tr><td class="mono">${f.codigo}</td><td>${f.nombre}</td><td>${f.tipo}</td><td class="r mono">${fmt(f.total_debito)}</td><td class="r mono">${fmt(f.total_credito)}</td><td class="r mono b ${f.saldo >= 0 ? '' : 'red'}">${fmt(f.saldo)}</td></tr>`).join('');
    w.document.write(`<!DOCTYPE html><html><head><title>Balance de Prueba — ASM·360°</title><style>body{font-family:Arial,sans-serif;padding:20px;font-size:12px}h1{font-size:18px;margin-bottom:4px}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{border:1px solid #ddd;padding:5px 8px;text-align:left}th{background:#f5f5f5;font-size:11px;text-transform:uppercase}.r{text-align:right}.b{font-weight:bold}.mono{font-family:monospace}.red{color:#dc2626}.green{color:#16a34a}.summary{display:flex;gap:16px;margin:12px 0}.summary div{padding:8px 16px;border:1px solid #ddd;border-radius:6px}tfoot td{font-weight:bold;background:#f5f5f5}</style></head><body><h1>ASM·360° — Balance de Prueba</h1><p>Generado: ${new Date().toLocaleDateString('es-CO')}</p><div class="summary"><div>Total Débitos: <span class="b">${fmt(totales.debito)}</span></div><div>Total Créditos: <span class="b">${fmt(totales.credito)}</span></div><div>Estado: <span class="${cuadre ? 'green' : 'red'} b">${cuadre ? 'Cuadra' : 'Descuadre: ' + fmt(Math.abs(totales.debito - totales.credito))}</span></div></div><table><thead><tr><th>Código</th><th>Cuenta</th><th>Tipo</th><th class="r">Débito</th><th class="r">Crédito</th><th class="r">Saldo</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td colspan="3">TOTALES</td><td class="r mono">${fmt(totales.debito)}</td><td class="r mono">${fmt(totales.credito)}</td><td class="r mono">${fmt(totales.debito - totales.credito)}</td></tr></tfoot></table></body></html>`);
    w.document.close();
    w.print();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Balance de Prueba</h1>
          <p className="text-sm text-slate-500">Saldos por cuenta — débitos, créditos y saldo neto</p>
        </div>
        {filas.length > 0 && (
          <button onClick={exportBalancePDF} className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100">
            <Download size={16} />Exportar PDF
          </button>
        )}
      </div>

      <div className="flex gap-2">
        <button onClick={() => setTab('balance')} className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === 'balance' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 border hover:bg-slate-50'}`}>
          Balance de Prueba
        </button>
        <button onClick={() => setTab('libro')} disabled={!libroMayor} className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === 'libro' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 border hover:bg-slate-50'} disabled:opacity-50`}>
          Libro Mayor {libroMayor ? `— ${libroMayor.cuenta.codigo}` : ''}
        </button>
      </div>

      {tab === 'balance' && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500">Total Débitos</p>
              <p className="text-xl font-bold text-blue-600">{fmt(totales.debito)}</p>
            </div>
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500">Total Créditos</p>
              <p className="text-xl font-bold text-red-600">{fmt(totales.credito)}</p>
            </div>
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500">Estado</p>
              <div className="flex items-center gap-2">
                {cuadre ? (
                  <><CheckCircle size={20} className="text-green-500" /><span className="text-lg font-bold text-green-600">Cuadra</span></>
                ) : (
                  <><AlertTriangle size={20} className="text-amber-500" /><span className="text-lg font-bold text-amber-600">Descuadre: {fmt(Math.abs(totales.debito - totales.credito))}</span></>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border bg-white shadow-sm">
            {loading ? (
              <div className="p-8 text-center text-slate-500">Cargando balance...</div>
            ) : filas.length === 0 ? (
              <div className="p-8 text-center">
                <Scale size={48} className="mx-auto text-slate-300" />
                <p className="mt-2 text-slate-500">Sin movimientos contables</p>
                <p className="text-xs text-slate-400">Crea facturas o asientos contables para ver el balance</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[640px]">
                  <thead className="sticky top-0 z-10 border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                    <tr>
                      <th className="px-6 py-3">Código</th>
                      <th className="px-6 py-3">Cuenta</th>
                      <th className="px-6 py-3">Tipo</th>
                      <th className="px-6 py-3 text-right">Débito</th>
                      <th className="px-6 py-3 text-right">Crédito</th>
                      <th className="px-6 py-3 text-right">Saldo</th>
                      <th className="px-6 py-3"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filas.map(f => (
                      <tr key={f.cuenta_id} className="hover:bg-slate-50">
                        <td className="px-6 py-3 font-mono text-xs">{f.codigo}</td>
                        <td className="px-6 py-3 font-medium">{f.nombre}</td>
                        <td className="px-6 py-3">
                          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tipoColor[f.tipo] || 'bg-slate-100'}`}>{f.tipo}</span>
                        </td>
                        <td className="px-6 py-3 text-right font-mono">{fmt(f.total_debito)}</td>
                        <td className="px-6 py-3 text-right font-mono">{fmt(f.total_credito)}</td>
                        <td className={`px-6 py-3 text-right font-mono font-semibold ${f.saldo >= 0 ? 'text-blue-700' : 'text-red-700'}`}>
                          {fmt(f.saldo)}
                        </td>
                        <td className="px-6 py-3">
                          <button onClick={() => openLibroMayor(f.cuenta_id)} className="text-blue-600 hover:text-blue-800" title="Ver libro mayor">
                            <ChevronRight size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t-2 bg-slate-50 font-semibold">
                    <tr>
                      <td colSpan={3} className="px-6 py-3">TOTALES</td>
                      <td className="px-6 py-3 text-right font-mono">{fmt(totales.debito)}</td>
                      <td className="px-6 py-3 text-right font-mono">{fmt(totales.credito)}</td>
                      <td className="px-6 py-3 text-right font-mono">{fmt(totales.debito - totales.credito)}</td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {tab === 'libro' && (
        <div className="rounded-xl border bg-white shadow-sm">
          {loadingLibro ? (
            <div className="p-8 text-center text-slate-500">Cargando libro mayor...</div>
          ) : !libroMayor ? (
            <div className="p-8 text-center text-slate-500">Selecciona una cuenta del balance de prueba</div>
          ) : (
            <>
              <div className="border-b px-6 py-4">
                <h2 className="font-semibold text-slate-900">
                  Libro Mayor — {libroMayor.cuenta.codigo} {libroMayor.cuenta.nombre}
                </h2>
                <p className="text-xs text-slate-500">Naturaleza: {libroMayor.cuenta.naturaleza}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[640px]">
                  <thead className="sticky top-0 z-10 border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                    <tr>
                      <th className="px-6 py-3">Fecha</th>
                      <th className="px-6 py-3">Asiento</th>
                      <th className="px-6 py-3">Referencia</th>
                      <th className="px-6 py-3">Descripción</th>
                      <th className="px-6 py-3 text-right">Débito</th>
                      <th className="px-6 py-3 text-right">Crédito</th>
                      <th className="px-6 py-3 text-right">Saldo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {libroMayor.lineas.map((l, i) => (
                      <tr key={l.id || i} className="hover:bg-slate-50">
                        <td className="px-6 py-3 text-xs">{l.fecha}</td>
                        <td className="px-6 py-3 font-mono text-xs">#{l.asiento}</td>
                        <td className="px-6 py-3 text-xs text-slate-500">{l.referencia || '-'}</td>
                        <td className="px-6 py-3">{l.descripcion}</td>
                        <td className="px-6 py-3 text-right font-mono">{l.debito > 0 ? fmt(l.debito) : ''}</td>
                        <td className="px-6 py-3 text-right font-mono">{l.credito > 0 ? fmt(l.credito) : ''}</td>
                        <td className={`px-6 py-3 text-right font-mono font-semibold ${l.saldo >= 0 ? 'text-blue-700' : 'text-red-700'}`}>
                          {fmt(l.saldo)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
