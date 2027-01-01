'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { Landmark, Plus, Building2, X, Search, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

interface CuentaBancaria {
  id: string;
  banco: string;
  tipo_cuenta: string;
  numero_cuenta: string;
  saldo: number;
}

interface ResumenTesoreria {
  cuentas_activas: number;
  total_disponible: number;
  cuentas: CuentaBancaria[];
}


export default function TesoreriaPage() {
  const { fmt: formatCOP } = useCurrency();
  const [resumen, setResumen] = useState<ResumenTesoreria | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    banco: '', tipo_cuenta: 'Corriente', numero_cuenta: '', titular: '', saldo: 0,
  });

  const { t } = useTranslation();
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const r = await api.get('/tesoreria/resumen');
      setResumen(r.data?.cuentas_activas !== undefined ? r.data : null);
    } catch { setResumen(null); }
    setLoading(false);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api.post('/tesoreria/cuentas', form);
      setShowModal(false);
      setForm({ banco: '', tipo_cuenta: 'Corriente', numero_cuenta: '', titular: '', saldo: 0 });
      loadData();
    } catch (err: any) {
      setError(err?.response?.data?.message || t('common.create_error', 'Error al crear'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('tesoreria.title', 'Tesorería')}</h1>
          <p className="text-sm text-slate-500">{t('tesoreria.subtitle', 'Cuentas bancarias, movimientos y conciliación')}</p>
        </div>
        <div className="flex items-center gap-2">
          {resumen && resumen.cuentas.length > 0 && (
            <button onClick={() => {
              const header = 'Banco,Tipo Cuenta,Número,Saldo\n';
              const rows = resumen.cuentas.map(c => `"${c.banco}","${c.tipo_cuenta}","${c.numero_cuenta}",${Number(c.saldo)}`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `tesoreria-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          <PermisoGate permiso="tesoreria:crear">
            <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              <Plus size={16} />
              {t('tesoreria.new_bank_account', 'Nueva Cuenta Bancaria')}
            </button>
          </PermisoGate>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-xs text-slate-500">{t('tesoreria.total_available', 'Total Disponible')}</p>
          <p className="text-3xl font-bold text-green-600">
            {resumen ? formatCOP(resumen.total_disponible) : '-'}
          </p>
        </div>
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-xs text-slate-500">{t('tesoreria.active_accounts', 'Cuentas Bancarias Activas')}</p>
          <p className="text-3xl font-bold text-blue-600">{resumen?.cuentas_activas ?? 0}</p>
        </div>
      </div>

      {resumen && resumen.cuentas.length > 1 && (() => {
        const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#14b8a6', '#f97316'];
        const data = resumen.cuentas.map(c => ({ name: c.banco, value: Number(c.saldo) })).filter(d => d.value > 0);
        return (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('tesoreria.balance_distribution', 'Distribución de Saldos por Banco')}</h3>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={data} cx="50%" cy="50%" innerRadius={40} outerRadius={70} dataKey="value"
                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}>
                    {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => [formatCOP(Number(v)), t('tesoreria.balance', 'Saldo')]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('tesoreria.detail_by_type', 'Detalle por Tipo de Cuenta')}</h3>
              <div className="space-y-3 mt-2">
                {['Corriente', 'Ahorros'].map(tipo => {
                  const ctas = resumen.cuentas.filter(c => c.tipo_cuenta === tipo);
                  const total = ctas.reduce((s, c) => s + Number(c.saldo), 0);
                  return (
                    <div key={tipo} className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-slate-700">{tipo}</p>
                        <p className="text-xs text-slate-500">{ctas.length} cuenta{ctas.length !== 1 ? 's' : ''}</p>
                      </div>
                      <p className="text-sm font-bold text-slate-900">{formatCOP(total)}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })()}

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder={t('tesoreria.search_placeholder', 'Buscar por banco, número de cuenta, tipo...')} value={search} onChange={e => setSearch(e.target.value)}
            className="w-full rounded-lg border pl-9 pr-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
        </div>
      </div>

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold text-slate-900">{t('tesoreria.bank_accounts', 'Cuentas Bancarias')}</h2>
        </div>
        {loading ? (
          <div className="p-8 text-center text-slate-500">{t('tesoreria.loading', 'Cargando tesorería...')}</div>
        ) : !resumen || resumen.cuentas.length === 0 ? (
          <div className="p-8 text-center">
            <Landmark size={48} className="mx-auto text-slate-300" />
            <p className="mt-2 text-slate-500">{t('tesoreria.no_accounts', 'No hay cuentas bancarias registradas')}</p>
            <p className="text-xs text-slate-400">{t('tesoreria.register_accounts', 'Registra las cuentas bancarias de la empresa')}</p>
          </div>
        ) : (
          <div className="grid gap-4 p-6 sm:grid-cols-2">
            {resumen.cuentas.filter(c => {
              if (!search) return true;
              const q = search.toLowerCase();
              return c.banco.toLowerCase().includes(q) || c.numero_cuenta.toLowerCase().includes(q) || c.tipo_cuenta.toLowerCase().includes(q);
            }).map((c) => (
              <div key={c.id} className="flex items-start gap-4 rounded-lg border p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/30">
                <div className="rounded-lg bg-blue-100 p-2">
                  <Building2 size={20} className="text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">{c.banco}</p>
                  <p className="text-xs text-slate-500">{c.tipo_cuenta} · {c.numero_cuenta}</p>
                  <p className="mt-2 text-lg font-bold text-green-600">{formatCOP(c.saldo)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-lg font-semibold text-slate-900">{t('tesoreria.new_bank_account', 'Nueva Cuenta Bancaria')}</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('tesoreria.bank', 'Banco')}</label>
                <select required value={form.banco} onChange={e => setForm({...form, banco: e.target.value})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                  <option value="">{t('tesoreria.select_bank', 'Seleccionar banco...')}</option>
                  <option value="Bancolombia">Bancolombia</option>
                  <option value="Davivienda">Davivienda</option>
                  <option value="Banco de Bogotá">Banco de Bogota</option>
                  <option value="BBVA Colombia">BBVA Colombia</option>
                  <option value="Banco de Occidente">Banco de Occidente</option>
                  <option value="Banco Popular">Banco Popular</option>
                  <option value="Banco Agrario">Banco Agrario</option>
                  <option value="Scotiabank Colpatria">Scotiabank Colpatria</option>
                  <option value="Itaú Colombia">Itau Colombia</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('tesoreria.account_type', 'Tipo de cuenta')}</label>
                  <select value={form.tipo_cuenta} onChange={e => setForm({...form, tipo_cuenta: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                    <option value="Corriente">Corriente</option>
                    <option value="Ahorros">Ahorros</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('tesoreria.account_number', 'Número de cuenta')}</label>
                  <input required value={form.numero_cuenta} onChange={e => setForm({...form, numero_cuenta: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="069-287654-32" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('tesoreria.account_holder', 'Titular')}</label>
                <input value={form.titular} onChange={e => setForm({...form, titular: e.target.value})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder={t('tesoreria.holder_name', 'Nombre del titular')} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('tesoreria.initial_balance', 'Saldo inicial (COP)')}</label>
                <input type="number" min={0} step={1000} value={form.saldo || ''} onChange={e => setForm({...form, saldo: Number(e.target.value)})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="0" />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
                <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                  {saving ? t('common.saving', 'Guardando...') : t('tesoreria.create_account', 'Crear Cuenta')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
