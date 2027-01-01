'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { BookOpen, Plus, X, FileText, Calculator, BookMarked, Search, Pencil, Trash2, Check, AlertCircle, FileDown, TrendingUp } from 'lucide-react';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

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

interface Asiento {
  id: string;
  numero: number;
  fecha: string;
  tipo: string;
  descripcion: string;
  estado: string;
  referencia: string | null;
}

interface BalanceFila {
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

interface LibroLinea {
  id: string;
  fecha: string;
  asiento: number;
  referencia: string | null;
  descripcion: string;
  debito: number;
  credito: number;
  saldo: number;
}

interface MovimientoLinea {
  cuenta_id: string;
  debito: number;
  credito: number;
  descripcion: string;
}

const tipoColor: Record<string, string> = {
  activo: 'bg-blue-100 text-blue-800',
  pasivo: 'bg-red-100 text-red-800',
  patrimonio: 'bg-purple-100 text-purple-800',
  ingreso: 'bg-green-100 text-green-800',
  gasto: 'bg-orange-100 text-orange-800',
  costo: 'bg-yellow-100 text-yellow-800',
};

const estadoColor: Record<string, string> = {
  borrador: 'bg-yellow-100 text-yellow-800',
  aprobado: 'bg-green-100 text-green-800',
};


type Tab = 'cuentas' | 'asientos' | 'balance' | 'libro' | 'resultados';

const TABS: { key: Tab; label: string; icon: React.ReactNode }[] = [
  { key: 'cuentas', label: 'Plan de Cuentas', icon: <BookOpen size={16} /> },
  { key: 'asientos', label: 'Asientos Contables', icon: <FileText size={16} /> },
  { key: 'balance', label: 'Balance de Prueba', icon: <Calculator size={16} /> },
  { key: 'libro', label: 'Libro Mayor', icon: <BookMarked size={16} /> },
  { key: 'resultados', label: 'Estado de Resultados', icon: <TrendingUp size={16} /> },
];

export default function ContabilidadPage() {
  const { fmt: formatCOP } = useCurrency();
  const { t } = useTranslation();
  const [tab, setTab] = useState<Tab>('cuentas');
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [asientos, setAsientos] = useState<Asiento[]>([]);
  const [balanceFilas, setBalanceFilas] = useState<BalanceFila[]>([]);
  const [balanceTotales, setBalanceTotales] = useState({ debito: 0, credito: 0 });
  const [balanceCuadre, setBalanceCuadre] = useState(true);
  const [libroLineas, setLibroLineas] = useState<LibroLinea[]>([]);
  const [libroCuenta, setLibroCuenta] = useState<{ codigo: string; nombre: string; naturaleza: string } | null>(null);
  const [libroCuentaId, setLibroCuentaId] = useState('');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Cuenta modal
  const [showCuentaModal, setShowCuentaModal] = useState(false);
  const [editingCuenta, setEditingCuenta] = useState<Cuenta | null>(null);
  const [cuentaForm, setCuentaForm] = useState({
    codigo: '', nombre: '', tipo: 'activo', naturaleza: 'debito',
    grupo_niif: '', nivel: 1, permite_movimiento: true,
  });
  const [cuentaSaving, setCuentaSaving] = useState(false);
  const [cuentaError, setCuentaError] = useState('');

  // Asiento modal
  const [showAsientoModal, setShowAsientoModal] = useState(false);
  const [asientoForm, setAsientoForm] = useState({
    tipo: 'diario', fecha: '', descripcion: '', referencia: '',
  });
  const [movimientos, setMovimientos] = useState<MovimientoLinea[]>([
    { cuenta_id: '', debito: 0, credito: 0, descripcion: '' },
    { cuenta_id: '', debito: 0, credito: 0, descripcion: '' },
  ]);
  const [asientoSaving, setAsientoSaving] = useState(false);
  const [asientoError, setAsientoError] = useState('');

  // Estado de Resultados
  const [edoResultados, setEdoResultados] = useState<{ detalle: any[]; resumen: any } | null>(null);
  const [edoDesde, setEdoDesde] = useState('');
  const [edoHasta, setEdoHasta] = useState('');

  const loadCuentas = useCallback(async () => {
    try {
      const res = await api.get('/contabilidad/cuentas');
      setCuentas(Array.isArray(res.data) ? res.data : []);
    } catch { setCuentas([]); }
  }, []);

  const loadAsientos = useCallback(async () => {
    try {
      const res = await api.get('/contabilidad/asientos');
      setAsientos(Array.isArray(res.data) ? res.data : []);
    } catch { setAsientos([]); }
  }, []);

  const loadBalance = useCallback(async () => {
    try {
      const res = await api.get('/contabilidad/balance-prueba');
      setBalanceFilas(res.data.filas || []);
      setBalanceTotales(res.data.totales || { debito: 0, credito: 0 });
      setBalanceCuadre(res.data.cuadre ?? true);
    } catch {
      setBalanceFilas([]);
      setBalanceTotales({ debito: 0, credito: 0 });
    }
  }, []);

  const loadEdoResultados = useCallback(async (desde: string, hasta: string) => {
    try {
      const res = await api.get(`/contabilidad/estado-resultados?desde=${desde}&hasta=${hasta}`);
      setEdoResultados(res.data);
    } catch { setEdoResultados(null); }
  }, []);

  const loadLibro = useCallback(async (cuentaId: string) => {
    if (!cuentaId) { setLibroLineas([]); setLibroCuenta(null); return; }
    try {
      const res = await api.get(`/contabilidad/libro-mayor/${cuentaId}`);
      setLibroLineas(res.data?.lineas || []);
      setLibroCuenta(res.data?.cuenta || null);
    } catch { setLibroLineas([]); setLibroCuenta(null); }
  }, []);

  useEffect(() => {
    const d = new Date();
    setEdoDesde(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`);
    setEdoHasta(d.toISOString().slice(0, 10));
    setLoading(true);
    Promise.all([loadCuentas(), loadAsientos(), loadBalance()])
      .finally(() => setLoading(false));
  }, [loadCuentas, loadAsientos, loadBalance]);

  useEffect(() => {
    if (libroCuentaId) loadLibro(libroCuentaId);
  }, [libroCuentaId, loadLibro]);

  useEffect(() => {
    if (tab === 'resultados' && edoDesde && edoHasta) loadEdoResultados(edoDesde, edoHasta);
  }, [tab, edoDesde, edoHasta, loadEdoResultados]);

  // --- Cuenta handlers ---
  const openCreateCuenta = () => {
    setEditingCuenta(null);
    setCuentaForm({ codigo: '', nombre: '', tipo: 'activo', naturaleza: 'debito', grupo_niif: '', nivel: 1, permite_movimiento: true });
    setCuentaError('');
    setShowCuentaModal(true);
  };

  const openEditCuenta = (c: Cuenta) => {
    setEditingCuenta(c);
    setCuentaForm({ codigo: c.codigo, nombre: c.nombre, tipo: c.tipo, naturaleza: c.naturaleza, grupo_niif: c.grupo_niif || '', nivel: c.nivel, permite_movimiento: c.permite_movimiento });
    setCuentaError('');
    setShowCuentaModal(true);
  };

  const handleCuentaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCuentaSaving(true);
    setCuentaError('');
    try {
      if (editingCuenta) {
        await api.put(`/contabilidad/cuentas/${editingCuenta.id}`, cuentaForm);
      } else {
        await api.post('/contabilidad/cuentas', cuentaForm);
      }
      setShowCuentaModal(false);
      await loadCuentas();
    } catch (err: any) {
      setCuentaError(err?.response?.data?.message || 'Error al guardar');
    }
    setCuentaSaving(false);
  };

  const handleDeleteCuenta = async (c: Cuenta) => {
    if (!confirm(`¿Eliminar la cuenta "${c.codigo} - ${c.nombre}"?`)) return;
    try {
      await api.delete(`/contabilidad/cuentas/${c.id}`);
      await loadCuentas();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Error al eliminar');
    }
  };

  // --- Asiento handlers ---
  const openCreateAsiento = () => {
    const today = new Date().toISOString().slice(0, 10);
    setAsientoForm({ tipo: 'diario', fecha: today, descripcion: '', referencia: '' });
    setMovimientos([
      { cuenta_id: '', debito: 0, credito: 0, descripcion: '' },
      { cuenta_id: '', debito: 0, credito: 0, descripcion: '' },
    ]);
    setAsientoError('');
    setShowAsientoModal(true);
  };

  const updateMovimiento = (idx: number, field: keyof MovimientoLinea, value: string | number) => {
    setMovimientos(prev => prev.map((m, i) => i === idx ? { ...m, [field]: value } : m));
  };

  const addMovimiento = () => {
    setMovimientos(prev => [...prev, { cuenta_id: '', debito: 0, credito: 0, descripcion: '' }]);
  };

  const removeMovimiento = (idx: number) => {
    if (movimientos.length <= 2) return;
    setMovimientos(prev => prev.filter((_, i) => i !== idx));
  };

  const totalDebitos = movimientos.reduce((s, m) => s + Number(m.debito || 0), 0);
  const totalCreditos = movimientos.reduce((s, m) => s + Number(m.credito || 0), 0);
  const cuadra = Math.abs(totalDebitos - totalCreditos) < 0.01 && totalDebitos > 0;

  const handleAsientoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cuadra) { setAsientoError('Los débitos deben ser iguales a los créditos'); return; }
    setAsientoSaving(true);
    setAsientoError('');
    try {
      const nextNum = asientos.length > 0 ? Math.max(...asientos.map(a => a.numero)) + 1 : 1;
      const asientoRes = await api.post('/contabilidad/asientos', {
        numero: nextNum,
        ...asientoForm,
      });
      const asientoId = asientoRes.data.id;
      for (const mov of movimientos) {
        if (!mov.cuenta_id) continue;
        if (Number(mov.debito) === 0 && Number(mov.credito) === 0) continue;
        await api.post('/contabilidad/movimientos', {
          asiento_id: asientoId,
          cuenta_id: mov.cuenta_id,
          debito: Number(mov.debito) || 0,
          credito: Number(mov.credito) || 0,
          descripcion: mov.descripcion,
        });
      }
      setShowAsientoModal(false);
      await Promise.all([loadAsientos(), loadBalance()]);
    } catch (err: any) {
      setAsientoError(err?.response?.data?.message || 'Error al crear asiento');
    }
    setAsientoSaving(false);
  };

  const cuentasMovimiento = cuentas.filter(c => c.permite_movimiento && c.activo);
  const filteredCuentas = cuentas.filter(c =>
    !search || c.codigo.includes(search) || c.nombre.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BookOpen size={28} className="text-blue-600" />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('accounting.title', 'Contabilidad')}</h1>
            <p className="text-sm text-slate-500">{t('accounting.subtitle', 'Plan de cuentas NIIF, asientos y reportes contables')}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {tab === 'cuentas' && cuentas.length > 0 && (
            <button onClick={() => {
              const header = 'Código,Nombre,Tipo,Naturaleza,Grupo NIIF,Nivel,Movimiento,Activo\n';
              const rows = cuentas.map(c => `"${c.codigo}","${c.nombre}","${c.tipo}","${c.naturaleza}","${c.grupo_niif || ''}",${c.nivel},"${c.permite_movimiento ? 'Sí' : 'No'}","${c.activo ? 'Sí' : 'No'}"`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `plan-cuentas-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2.5 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          {tab === 'asientos' && asientos.length > 0 && (
            <button onClick={() => {
              const header = 'Número,Fecha,Tipo,Descripción,Estado,Referencia\n';
              const rows = asientos.map(a => `${a.numero},"${new Date(a.fecha).toLocaleDateString('es-CO')}","${a.tipo}","${(a.descripcion || '').replace(/"/g, '""')}","${a.estado}","${a.referencia || ''}"`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `asientos-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2.5 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          {tab === 'balance' && balanceFilas.length > 0 && (
            <button onClick={() => {
              const header = 'Código,Cuenta,Tipo,Naturaleza,Débito,Crédito,Saldo\n';
              const rows = balanceFilas.map(b => `"${b.codigo}","${b.nombre}","${b.tipo}","${b.naturaleza}",${Number(b.total_debito)},${Number(b.total_credito)},${Number(b.saldo)}`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `balance-prueba-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2.5 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          {tab === 'cuentas' && (
            <PermisoGate modulo="contabilidad" accion="crear">
              <div className="flex items-center gap-2">
                {cuentas.length === 0 && (
                  <button onClick={async () => {
                    if (!confirm(t('accounting.confirm_init_puc', '¿Inicializar el plan de cuentas con el template de tu país? Esto creará todas las cuentas base.'))) return;
                    try {
                      const res = await api.post('/contabilidad/inicializar-puc');
                      alert(`Plan de cuentas inicializado: ${res.data.cuentas_creadas} cuentas creadas (${res.data.pais})`);
                      await loadCuentas();
                    } catch (err: any) {
                      alert(err?.response?.data?.message || 'Error al inicializar');
                    }
                  }} className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 transition-colors">
                    <BookOpen size={16} /> {t('accounting.init_puc', 'Inicializar PUC País')}
                  </button>
                )}
                <button onClick={openCreateCuenta} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors">
                  <Plus size={16} /> {t('accounting.new_account', 'Nueva Cuenta')}
                </button>
              </div>
            </PermisoGate>
          )}
          {tab === 'asientos' && (
            <PermisoGate modulo="contabilidad" accion="crear">
              <button onClick={openCreateAsiento} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors">
                <Plus size={16} /> {t('accounting.new_entry', 'Nuevo Asiento')}
              </button>
            </PermisoGate>
          )}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: t('accounting.active_accounts', 'Cuentas Activas'), value: cuentas.filter(c => c.activo).length.toString(), color: 'text-blue-600' },
          { label: t('accounting.period_entries', 'Asientos del Período'), value: asientos.length.toString(), color: 'text-emerald-600' },
          { label: t('accounting.total_debits', 'Total Débitos'), value: formatCOP(balanceTotales.debito), color: 'text-violet-600' },
          { label: t('accounting.total_credits', 'Total Créditos'), value: formatCOP(balanceTotales.credito), color: 'text-orange-600' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
        {TABS.map((tb) => (
          <button
            key={tb.key}
            onClick={() => setTab(tb.key)}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              tab === tb.key ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tb.icon} {t(`accounting.tab_${tb.key}`, tb.label)}
          </button>
        ))}
      </div>

      {/* TAB: Plan de Cuentas */}
      {tab === 'cuentas' && (
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="font-semibold text-slate-900">{t('accounting.chart_of_accounts', 'Plan de Cuentas PUC')}</h2>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('accounting.search_by_code_name', 'Buscar por código o nombre...')}
                className="rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 w-72"
              />
            </div>
          </div>
          {filteredCuentas.length === 0 ? (
            <div className="p-8 text-center">
              <BookOpen size={48} className="mx-auto text-slate-300" />
              <p className="mt-2 text-slate-500">{t('accounting.no_accounts', 'No hay cuentas registradas')}</p>
              <p className="text-xs text-slate-400">{t('accounting.no_accounts_hint', 'Usa "Inicializar PUC País" para cargar el plan de cuentas de tu país, o crea cuentas manualmente')}</p>
            </div>
          ) : (
            <div className="overflow-auto max-h-[calc(100vh-380px)]">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500 sticky top-0 z-10">
                  <tr>
                    <th className="px-6 py-3 bg-slate-50">{t('common.code', 'Código')}</th>
                    <th className="px-6 py-3 bg-slate-50">{t('common.name', 'Nombre')}</th>
                    <th className="px-6 py-3 bg-slate-50">{t('common.type', 'Tipo')}</th>
                    <th className="px-6 py-3 bg-slate-50">{t('accounting.nature', 'Naturaleza')}</th>
                    <th className="px-6 py-3 bg-slate-50">{t('accounting.niif_group', 'Grupo NIIF')}</th>
                    <th className="px-6 py-3 bg-slate-50 text-center">{t('accounting.level', 'Nivel')}</th>
                    <th className="px-6 py-3 bg-slate-50 text-right">{t('common.actions', 'Acciones')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredCuentas.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/50">
                      <td className="py-3 font-mono text-xs" style={{ paddingLeft: `${(c.nivel - 1) * 20 + 24}px` }}>
                        {c.codigo}
                      </td>
                      <td className="px-6 py-3 font-medium text-slate-900">{c.nombre}</td>
                      <td className="px-6 py-3">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tipoColor[c.tipo] || 'bg-slate-100 text-slate-700'}`}>
                          {c.tipo}
                        </span>
                      </td>
                      <td className="px-6 py-3 capitalize text-slate-600">{c.naturaleza}</td>
                      <td className="px-6 py-3 text-xs text-slate-500">{c.grupo_niif || '-'}</td>
                      <td className="px-6 py-3 text-center text-slate-500">{c.nivel}</td>
                      <td className="px-6 py-3 text-right">
                        <div className="flex justify-end gap-1">
                          <button onClick={() => openEditCuenta(c)} className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-blue-600">
                            <Pencil size={14} />
                          </button>
                          <button onClick={() => handleDeleteCuenta(c)} className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-red-600">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB: Asientos Contables */}
      {tab === 'asientos' && (
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="font-semibold text-slate-900">{t('accounting.journal_entries', 'Asientos Contables')}</h2>
          </div>
          {asientos.length === 0 ? (
            <div className="p-8 text-center">
              <FileText size={48} className="mx-auto text-slate-300" />
              <p className="mt-2 text-slate-500">{t('accounting.no_entries', 'No hay asientos contables')}</p>
              <p className="text-xs text-slate-400">{t('accounting.no_entries_hint', 'Los asientos se crean manualmente o por auto-contabilización')}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-3">{t('common.number_short', 'No.')}</th>
                    <th className="px-6 py-3">{t('common.date', 'Fecha')}</th>
                    <th className="px-6 py-3">{t('common.type', 'Tipo')}</th>
                    <th className="px-6 py-3">{t('common.description', 'Descripción')}</th>
                    <th className="px-6 py-3">{t('common.reference', 'Referencia')}</th>
                    <th className="px-6 py-3">{t('common.status', 'Estado')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {asientos.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-3 font-mono text-xs font-medium">{a.numero}</td>
                      <td className="px-6 py-3">{new Date(a.fecha).toLocaleDateString('es-CO')}</td>
                      <td className="px-6 py-3 capitalize">{a.tipo}</td>
                      <td className="px-6 py-3 text-slate-700 max-w-xs truncate">{a.descripcion}</td>
                      <td className="px-6 py-3 font-mono text-xs text-slate-500">{a.referencia || '-'}</td>
                      <td className="px-6 py-3">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${estadoColor[a.estado] || 'bg-slate-100 text-slate-600'}`}>
                          {a.estado}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB: Balance de Prueba */}
      {tab === 'balance' && (
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="font-semibold text-slate-900">{t('accounting.trial_balance', 'Balance de Prueba')}</h2>
            <div className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              balanceCuadre ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {balanceCuadre ? <Check size={14} /> : <AlertCircle size={14} />}
              {balanceCuadre ? t('accounting.balanced', 'Cuadre OK') : t('accounting.unbalanced', 'Descuadrado')}
            </div>
          </div>
          {balanceFilas.length === 0 ? (
            <div className="p-8 text-center">
              <Calculator size={48} className="mx-auto text-slate-300" />
              <p className="mt-2 text-slate-500">{t('accounting.no_movements', 'Sin movimientos contables')}</p>
              <p className="text-xs text-slate-400">{t('accounting.no_movements_hint', 'Crea asientos contables aprobados para ver el balance')}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-3">{t('common.code', 'Código')}</th>
                    <th className="px-6 py-3">{t('common.name', 'Nombre')}</th>
                    <th className="px-6 py-3">{t('common.type', 'Tipo')}</th>
                    <th className="px-6 py-3 text-right">{t('accounting.debits', 'Débitos')}</th>
                    <th className="px-6 py-3 text-right">{t('accounting.credits', 'Créditos')}</th>
                    <th className="px-6 py-3 text-right">{t('accounting.balance', 'Saldo')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {balanceFilas.map((f) => (
                    <tr key={f.cuenta_id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-3 font-mono text-xs">{f.codigo}</td>
                      <td className="px-6 py-3 font-medium text-slate-900">{f.nombre}</td>
                      <td className="px-6 py-3">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tipoColor[f.tipo] || 'bg-slate-100'}`}>
                          {f.tipo}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-right font-mono">{formatCOP(f.total_debito)}</td>
                      <td className="px-6 py-3 text-right font-mono">{formatCOP(f.total_credito)}</td>
                      <td className={`px-6 py-3 text-right font-mono font-medium ${f.saldo >= 0 ? 'text-blue-700' : 'text-red-600'}`}>
                        {formatCOP(f.saldo)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-slate-300 bg-slate-50 font-bold">
                  <tr>
                    <td className="px-6 py-3" colSpan={3}>{t('common.totals', 'TOTALES')}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(balanceTotales.debito)}</td>
                    <td className="px-6 py-3 text-right font-mono">{formatCOP(balanceTotales.credito)}</td>
                    <td className="px-6 py-3 text-right font-mono">
                      {formatCOP(balanceTotales.debito - balanceTotales.credito)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB: Libro Mayor */}
      {tab === 'libro' && (
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-4 border-b border-slate-100 px-6 py-4">
            <h2 className="font-semibold text-slate-900">{t('accounting.general_ledger', 'Libro Mayor')}</h2>
            <select
              value={libroCuentaId}
              onChange={(e) => setLibroCuentaId(e.target.value)}
              className="flex-1 max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="">{t('accounting.select_account', 'Seleccionar cuenta...')}</option>
              {cuentasMovimiento.map((c) => (
                <option key={c.id} value={c.id}>{c.codigo} - {c.nombre}</option>
              ))}
            </select>
          </div>
          {!libroCuentaId ? (
            <div className="p-8 text-center">
              <BookMarked size={48} className="mx-auto text-slate-300" />
              <p className="mt-2 text-slate-500">{t('accounting.select_account_hint', 'Selecciona una cuenta para ver su libro mayor')}</p>
            </div>
          ) : libroLineas.length === 0 ? (
            <div className="p-8 text-center">
              <BookMarked size={48} className="mx-auto text-slate-300" />
              <p className="mt-2 text-slate-500">{t('accounting.no_account_movements', 'Sin movimientos para esta cuenta')}</p>
            </div>
          ) : (
            <>
              {libroCuenta && (
                <div className="border-b border-slate-100 bg-slate-50 px-6 py-3">
                  <p className="text-sm font-medium text-slate-700">
                    {libroCuenta.codigo} — {libroCuenta.nombre}
                    <span className="ml-2 text-xs text-slate-500 capitalize">({libroCuenta.naturaleza})</span>
                  </p>
                </div>
              )}
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[640px]">
                  <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                    <tr>
                      <th className="px-6 py-3">{t('common.date', 'Fecha')}</th>
                      <th className="px-6 py-3">{t('accounting.entry', 'Asiento')}</th>
                      <th className="px-6 py-3">{t('common.reference', 'Referencia')}</th>
                      <th className="px-6 py-3">{t('common.description', 'Descripción')}</th>
                      <th className="px-6 py-3 text-right">{t('accounting.debit', 'Débito')}</th>
                      <th className="px-6 py-3 text-right">{t('accounting.credit', 'Crédito')}</th>
                      <th className="px-6 py-3 text-right">{t('accounting.balance', 'Saldo')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {libroLineas.map((l) => (
                      <tr key={l.id} className="hover:bg-slate-50/50">
                        <td className="px-6 py-3">{new Date(l.fecha).toLocaleDateString('es-CO')}</td>
                        <td className="px-6 py-3 font-mono text-xs">{l.asiento}</td>
                        <td className="px-6 py-3 font-mono text-xs text-slate-500">{l.referencia || '-'}</td>
                        <td className="px-6 py-3 text-slate-700 max-w-xs truncate">{l.descripcion}</td>
                        <td className="px-6 py-3 text-right font-mono">{l.debito > 0 ? formatCOP(l.debito) : '-'}</td>
                        <td className="px-6 py-3 text-right font-mono">{l.credito > 0 ? formatCOP(l.credito) : '-'}</td>
                        <td className={`px-6 py-3 text-right font-mono font-medium ${l.saldo >= 0 ? 'text-blue-700' : 'text-red-600'}`}>
                          {formatCOP(l.saldo)}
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

      {tab === 'resultados' && (
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 px-6 py-4">
            <h2 className="font-semibold text-slate-900">{t('accounting.income_statement', 'Estado de Resultados')}</h2>
            <div className="flex items-center gap-2 ml-auto">
              <label className="text-xs text-slate-500">{t('common.from', 'Desde')}</label>
              <input type="date" value={edoDesde} onChange={e => setEdoDesde(e.target.value)} className="rounded-lg border border-slate-300 px-2 py-1.5 text-sm" />
              <label className="text-xs text-slate-500">{t('common.to', 'Hasta')}</label>
              <input type="date" value={edoHasta} onChange={e => setEdoHasta(e.target.value)} className="rounded-lg border border-slate-300 px-2 py-1.5 text-sm" />
            </div>
          </div>
          {!edoResultados ? (
            <div className="p-8 text-center text-slate-400">{t('common.loading', 'Cargando...')}</div>
          ) : edoResultados.detalle.length === 0 ? (
            <div className="p-8 text-center">
              <TrendingUp size={48} className="mx-auto text-slate-300" />
              <p className="mt-2 text-slate-500">{t('accounting.no_period_movements', 'Sin movimientos en el período')}</p>
            </div>
          ) : (
            <div className="p-6 space-y-6">
              {(['ingreso', 'costo', 'gasto'] as const).map(tipo => {
                const items = edoResultados.detalle.filter((d: any) => d.tipo === tipo);
                if (items.length === 0) return null;
                const total = items.reduce((s: number, d: any) => s + d.saldo, 0);
                return (
                  <div key={tipo}>
                    <h3 className="text-sm font-bold uppercase text-slate-600 mb-2">{tipo === 'ingreso' ? t('accounting.revenues', 'Ingresos') : tipo === 'costo' ? t('accounting.costs', 'Costos') : t('accounting.expenses', 'Gastos')}</h3>
                    <div className="space-y-1">
                      {items.map((d: any) => (
                        <div key={d.codigo} className="flex items-center justify-between py-1 px-2 rounded hover:bg-slate-50">
                          <span className="text-sm"><span className="font-mono text-xs text-slate-400 mr-2">{d.codigo}</span>{d.nombre}</span>
                          <span className="font-mono text-sm font-medium">{formatCOP(d.saldo)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between border-t border-slate-200 mt-2 pt-2 px-2">
                      <span className="text-sm font-semibold">{t('common.total', 'Total')} {tipo === 'ingreso' ? t('accounting.revenues', 'Ingresos') : tipo === 'costo' ? t('accounting.costs', 'Costos') : t('accounting.expenses', 'Gastos')}</span>
                      <span className="font-mono text-sm font-bold">{formatCOP(total)}</span>
                    </div>
                  </div>
                );
              })}
              <div className="border-t-2 border-slate-300 pt-4 space-y-2">
                <div className="flex justify-between px-2">
                  <span className="font-semibold text-slate-700">{t('accounting.gross_profit', 'Utilidad Bruta')}</span>
                  <span className={`font-mono font-bold ${edoResultados.resumen.utilidad_bruta >= 0 ? 'text-green-700' : 'text-red-600'}`}>{formatCOP(edoResultados.resumen.utilidad_bruta)}</span>
                </div>
                <div className="flex justify-between px-2">
                  <span className="font-bold text-lg text-slate-900">{t('accounting.operating_profit', 'Utilidad Operacional')}</span>
                  <span className={`font-mono font-bold text-lg ${edoResultados.resumen.utilidad_operacional >= 0 ? 'text-green-700' : 'text-red-600'}`}>{formatCOP(edoResultados.resumen.utilidad_operacional)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal: Crear/Editar Cuenta */}
      {showCuentaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingCuenta ? t('accounting.edit_account', 'Editar Cuenta Contable') : t('accounting.new_account_title', 'Nueva Cuenta Contable')}
              </h3>
              <button onClick={() => setShowCuentaModal(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCuentaSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('accounting.puc_code', 'Código PUC')} *</label>
                  <input required value={cuentaForm.codigo} onChange={e => setCuentaForm({ ...cuentaForm, codigo: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" placeholder="110505" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('accounting.level', 'Nivel')} *</label>
                  <input type="number" min={1} max={6} required value={cuentaForm.nivel} onChange={e => setCuentaForm({ ...cuentaForm, nivel: Number(e.target.value) })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.name', 'Nombre')} *</label>
                <input required value={cuentaForm.nombre} onChange={e => setCuentaForm({ ...cuentaForm, nombre: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" placeholder="Caja general" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.type', 'Tipo')}</label>
                  <select value={cuentaForm.tipo} onChange={e => setCuentaForm({ ...cuentaForm, tipo: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                    <option value="activo">{t('accounting.type_asset', 'Activo')}</option>
                    <option value="pasivo">{t('accounting.type_liability', 'Pasivo')}</option>
                    <option value="patrimonio">{t('accounting.type_equity', 'Patrimonio')}</option>
                    <option value="ingreso">{t('accounting.type_revenue', 'Ingreso')}</option>
                    <option value="gasto">{t('accounting.type_expense', 'Gasto')}</option>
                    <option value="costo">{t('accounting.type_cost', 'Costo')}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('accounting.nature', 'Naturaleza')}</label>
                  <select value={cuentaForm.naturaleza} onChange={e => setCuentaForm({ ...cuentaForm, naturaleza: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                    <option value="debito">{t('accounting.debit', 'Débito')}</option>
                    <option value="credito">{t('accounting.credit', 'Crédito')}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('accounting.niif_group', 'Grupo NIIF')}</label>
                <input value={cuentaForm.grupo_niif} onChange={e => setCuentaForm({ ...cuentaForm, grupo_niif: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" placeholder="Efectivo" />
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" checked={cuentaForm.permite_movimiento} onChange={e => setCuentaForm({ ...cuentaForm, permite_movimiento: e.target.checked })}
                  className="rounded border-slate-300" />
                {t('accounting.allows_movement', 'Permite movimiento (cuenta auxiliar)')}
              </label>
              {cuentaError && <p className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600">{cuentaError}</p>}
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowCuentaModal(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
                <button type="submit" disabled={cuentaSaving} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors">
                  {cuentaSaving ? t('common.saving', 'Guardando...') : editingCuenta ? t('common.update', 'Actualizar') : t('accounting.create_account', 'Crear Cuenta')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Crear Asiento */}
      {showAsientoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="w-full max-w-3xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h3 className="text-lg font-bold text-slate-900">{t('accounting.new_entry_title', 'Nuevo Asiento Contable')}</h3>
              <button onClick={() => setShowAsientoModal(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAsientoSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.type', 'Tipo')} *</label>
                  <select value={asientoForm.tipo} onChange={e => setAsientoForm({ ...asientoForm, tipo: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                    <option value="diario">{t('accounting.journal', 'Diario')}</option>
                    <option value="ajuste">{t('accounting.adjustment', 'Ajuste')}</option>
                    <option value="cierre">{t('accounting.closing', 'Cierre')}</option>
                    <option value="apertura">{t('accounting.opening', 'Apertura')}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.date', 'Fecha')} *</label>
                  <input type="date" required value={asientoForm.fecha} onChange={e => setAsientoForm({ ...asientoForm, fecha: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.reference', 'Referencia')}</label>
                  <input value={asientoForm.referencia} onChange={e => setAsientoForm({ ...asientoForm, referencia: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" placeholder="FV-001" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.description', 'Descripción')} *</label>
                <input required value={asientoForm.descripcion} onChange={e => setAsientoForm({ ...asientoForm, descripcion: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" placeholder="Registro de ventas del día" />
              </div>

              {/* Movimientos */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700">{t('accounting.movements', 'Movimientos')}</label>
                  <button type="button" onClick={addMovimiento} className="flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <Plus size={12} /> {t('accounting.line', 'Línea')}
                  </button>
                </div>
                <div className="rounded-lg border border-slate-200 overflow-hidden">
                  <table className="w-full text-xs">
                    <thead className="bg-slate-50 border-b">
                      <tr>
                        <th className="px-3 py-2 text-left text-[10px] font-semibold uppercase text-slate-500">{t('accounting.account', 'Cuenta')}</th>
                        <th className="px-3 py-2 text-left text-[10px] font-semibold uppercase text-slate-500">{t('common.description', 'Descripción')}</th>
                        <th className="px-3 py-2 text-right text-[10px] font-semibold uppercase text-slate-500 w-28">{t('accounting.debit', 'Débito')}</th>
                        <th className="px-3 py-2 text-right text-[10px] font-semibold uppercase text-slate-500 w-28">{t('accounting.credit', 'Crédito')}</th>
                        <th className="px-3 py-2 w-8"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {movimientos.map((m, idx) => (
                        <tr key={idx}>
                          <td className="p-1.5">
                            <select value={m.cuenta_id} onChange={e => updateMovimiento(idx, 'cuenta_id', e.target.value)}
                              className="w-full rounded border border-slate-200 px-2 py-1.5 text-xs outline-none focus:border-blue-500">
                              <option value="">{t('common.select', 'Seleccionar...')}</option>
                              {cuentasMovimiento.map(c => <option key={c.id} value={c.id}>{c.codigo} - {c.nombre}</option>)}
                            </select>
                          </td>
                          <td className="p-1.5">
                            <input value={m.descripcion} onChange={e => updateMovimiento(idx, 'descripcion', e.target.value)}
                              className="w-full rounded border border-slate-200 px-2 py-1.5 text-xs outline-none focus:border-blue-500" placeholder="Detalle" />
                          </td>
                          <td className="p-1.5">
                            <input type="number" min={0} step={1000} value={m.debito || ''} onChange={e => updateMovimiento(idx, 'debito', Number(e.target.value) || 0)}
                              className="w-full rounded border border-slate-200 px-2 py-1.5 text-xs text-right outline-none focus:border-blue-500" placeholder="0" />
                          </td>
                          <td className="p-1.5">
                            <input type="number" min={0} step={1000} value={m.credito || ''} onChange={e => updateMovimiento(idx, 'credito', Number(e.target.value) || 0)}
                              className="w-full rounded border border-slate-200 px-2 py-1.5 text-xs text-right outline-none focus:border-blue-500" placeholder="0" />
                          </td>
                          <td className="p-1.5 text-center">
                            {movimientos.length > 2 && (
                              <button type="button" onClick={() => removeMovimiento(idx)} className="rounded p-0.5 text-slate-400 hover:text-red-600">
                                <X size={14} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="border-t-2 border-slate-300 bg-slate-50">
                      <tr className="font-bold text-xs">
                        <td colSpan={2} className="px-3 py-2 text-right">{t('common.totals', 'TOTALES')}</td>
                        <td className="px-3 py-2 text-right font-mono">{formatCOP(totalDebitos)}</td>
                        <td className="px-3 py-2 text-right font-mono">{formatCOP(totalCreditos)}</td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  {totalDebitos > 0 && (
                    <div className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                      cuadra ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {cuadra ? <Check size={12} /> : <AlertCircle size={12} />}
                      {cuadra ? t('accounting.balanced', 'Cuadre OK') : `${t('accounting.difference', 'Diferencia')}: ${formatCOP(Math.abs(totalDebitos - totalCreditos))}`}
                    </div>
                  )}
                </div>
              </div>

              {asientoError && <p className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600">{asientoError}</p>}
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowAsientoModal(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
                <button type="submit" disabled={asientoSaving || !cuadra} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors">
                  {asientoSaving ? t('common.saving', 'Guardando...') : t('accounting.create_entry', 'Crear Asiento')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
