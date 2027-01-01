'use client';

import { useEffect, useState, useMemo } from 'react';
import PermisoGate from '@/components/permiso-gate';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { Search, Download, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from '@/lib/i18n-context';


interface Empleado { id: string; cedula: string; nombre: string; cargo: string; salario_base: number; activo: boolean }
interface NominaItem { id: string; anio: number; mes: number; quincena: number; fecha_pago: string; estado: string; total_devengado: number; total_deducciones: number; total_neto: number }
interface DetalleItem { id: string; empleado: Empleado; salario_base: number; auxilio_transporte: number; dias_trabajados: number; horas_extras: number; valor_horas_extras: number; otros_devengados: number; total_devengado: number; salud_empleado: number; pension_empleado: number; retefuente: number; otros_descuentos: number; total_deducciones: number; neto_pagar: number }

function today(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

export default function NominaPage() {
  const { fmt: COP } = useCurrency();
  const [tab, setTab] = useState<'empleados' | 'nominas'>('empleados');
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [nominas, setNominas] = useState<NominaItem[]>([]);
  const [detalle, setDetalle] = useState<DetalleItem[]>([]);
  const [selectedNomina, setSelectedNomina] = useState<NominaItem | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [empForm, setEmpForm] = useState({ cedula: '', nombre: '', cargo: '', salario_base: 0, fecha_ingreso: '', departamento: '', eps: '', fondo_pension: '' });
  const [nomForm, setNomForm] = useState({ anio: 0, mes: 0, quincena: 1, fecha_pago: '' });
  const [showFilters, setShowFilters] = useState(false);
  const [empSearch, setEmpSearch] = useState('');
  const [empCargo, setEmpCargo] = useState('todos');
  const [empEstado, setEmpEstado] = useState('todos');

  const { t } = useTranslation();

  const cargos = useMemo(() => Array.from(new Set(empleados.map(e => e.cargo).filter(Boolean))).sort(), [empleados]);
  const filteredEmpleados = useMemo(() => empleados.filter(e => {
    if (empSearch && !e.nombre.toLowerCase().includes(empSearch.toLowerCase()) && !e.cedula.includes(empSearch)) return false;
    if (empCargo !== 'todos' && e.cargo !== empCargo) return false;
    if (empEstado !== 'todos' && (empEstado === 'activo' ? !e.activo : e.activo)) return false;
    return true;
  }), [empleados, empSearch, empCargo, empEstado]);

  const empFilterCount = [empSearch, empCargo !== 'todos' ? empCargo : '', empEstado !== 'todos' ? empEstado : ''].filter(Boolean).length;

  function exportNominaPDF(nomina: NominaItem, items: DetalleItem[]) {
    const w = window.open('', '_blank');
    if (!w) return;
    const rows = items.map(d => `<tr><td>${d.empleado?.nombre || ''}</td><td class="r">${COP(Number(d.salario_base))}</td><td class="r">${COP(Number(d.auxilio_transporte))}</td><td class="c">${d.dias_trabajados}</td><td class="r">${COP(Number(d.total_devengado))}</td><td class="r">${COP(Number(d.total_deducciones))}</td><td class="r b">${COP(Number(d.neto_pagar))}</td></tr>`).join('');
    w.document.write(`<!DOCTYPE html><html><head><title>Nómina ${MESES[nomina.mes]} ${nomina.anio} Q${nomina.quincena}</title><style>body{font-family:Arial,sans-serif;padding:20px;font-size:12px}h1{font-size:18px;margin-bottom:4px}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{border:1px solid #ddd;padding:6px 8px;text-align:left}th{background:#f5f5f5;font-size:11px;text-transform:uppercase}.r{text-align:right}.c{text-align:center}.b{font-weight:bold}.summary{margin-top:16px;display:flex;gap:24px}.summary div{padding:8px 16px;border:1px solid #ddd;border-radius:6px}.green{color:#15803d;font-weight:bold}</style></head><body><h1>Apeiron — Liquidación de Nómina</h1><p>${MESES[nomina.mes]} ${nomina.anio} — Quincena ${nomina.quincena} · Estado: ${nomina.estado}</p><table><thead><tr><th>Empleado</th><th class="r">Salario</th><th class="r">Aux. Transp.</th><th class="c">Días</th><th class="r">Devengado</th><th class="r">Deducciones</th><th class="r">Neto</th></tr></thead><tbody>${rows}</tbody></table><div class="summary"><div>Total Devengado: <span class="b">${COP(Number(nomina.total_devengado))}</span></div><div>Total Deducciones: <span class="b" style="color:#dc2626">${COP(Number(nomina.total_deducciones))}</span></div><div>Neto a Pagar: <span class="green">${COP(Number(nomina.total_neto))}</span></div></div></body></html>`);
    w.document.close();
    w.print();
  }

  useEffect(() => {
    const d = new Date();
    setNomForm(f => ({ ...f, anio: d.getFullYear(), mes: d.getMonth() + 1, fecha_pago: today() }));
    setEmpForm(f => ({ ...f, fecha_ingreso: today() }));
  }, []);

  useEffect(() => {
    loadData();
  }, [tab]);

  const loadData = () => {
    if (tab === 'empleados') api.get('/nomina/empleados').then(r => setEmpleados(r.data)).catch(() => {});
    else api.get('/nomina/liquidaciones').then(r => setNominas(r.data)).catch(() => {});
  };

  const crearEmpleado = async () => {
    setLoading(true);
    try {
      await api.post('/nomina/empleados', empForm);
      setShowForm(false);
      setEmpForm({ cedula: '', nombre: '', cargo: '', salario_base: 0, fecha_ingreso: today(), departamento: '', eps: '', fondo_pension: '' });
      loadData();
    } catch { /* */ }
    setLoading(false);
  };

  const liquidarNomina = async () => {
    setLoading(true);
    try {
      await api.post('/nomina/liquidar', nomForm);
      setShowForm(false);
      loadData();
    } catch { /* */ }
    setLoading(false);
  };

  const verDetalle = async (nomina: NominaItem) => {
    setSelectedNomina(nomina);
    try {
      const r = await api.get(`/nomina/liquidaciones/${nomina.id}/detalle`);
      setDetalle(r.data);
    } catch { setDetalle([]); }
  };

  const aprobarNomina = async (id: string) => {
    try {
      await api.post(`/nomina/liquidaciones/${id}/aprobar`);
      loadData();
      if (selectedNomina?.id === id) setSelectedNomina(prev => prev ? { ...prev, estado: 'aprobada' } : null);
    } catch { /* */ }
  };

  const MESES = ['', 'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

  return (
    <div>
      <h1 className="mb-4 text-xl sm:text-2xl font-bold text-slate-900">Nómina</h1>

      {empleados.length > 0 && (
        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Empleados Activos</p>
            <p className="text-2xl font-bold text-green-600">{empleados.filter(e => e.activo).length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Total Empleados</p>
            <p className="text-2xl font-bold text-blue-600">{empleados.length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Nómina Base Mensual</p>
            <p className="text-xl font-bold text-slate-700">{COP(empleados.filter(e => e.activo).reduce((s, e) => s + Number(e.salario_base), 0))}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Liquidaciones</p>
            <p className="text-2xl font-bold text-purple-600">{nominas.length}</p>
          </div>
        </div>
      )}

      <div className="mb-6 flex gap-2">
        <button onClick={() => { setTab('empleados'); setSelectedNomina(null); }} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === 'empleados' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
          Empleados
        </button>
        <button onClick={() => { setTab('nominas'); setSelectedNomina(null); }} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === 'nominas' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
          Liquidaciones
        </button>
      </div>

      {tab === 'empleados' && (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {empFilterCount > 0 && <button onClick={() => { setEmpSearch(''); setEmpCargo('todos'); setEmpEstado('todos'); }} className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">Limpiar ({empFilterCount})</button>}
              <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${showFilters ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                <Filter size={14} />Filtros {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              <span className="text-sm text-slate-500">{filteredEmpleados.length} empleados</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => {
                const header = 'Cédula,Nombre,Cargo,Salario Base,Estado\n';
                const rows = filteredEmpleados.map(e => `"${e.cedula}","${e.nombre}","${e.cargo}",${e.salario_base},"${e.activo ? t('common.active', 'Activo') : t('common.inactive', 'Inactivo')}"`).join('\n');
                const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
                const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `empleados-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
              }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
                <Download size={14} /> CSV
              </button>
              <PermisoGate permiso="nomina:crear">
                <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                  {showForm ? t('common.cancel', 'Cancelar') : '+ Nuevo Empleado'}
                </button>
              </PermisoGate>
            </div>
          </div>

          {showFilters && (
            <div className="mb-4 rounded-xl border bg-slate-50/50 p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.search', t('common.search', 'Buscar'))}</label>
                  <div className="relative">
                    <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                    <input value={empSearch} onChange={e => setEmpSearch(e.target.value)} placeholder="Nombre o cédula..." className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-sm outline-none focus:border-blue-500" />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">Cargo</label>
                  <select value={empCargo} onChange={e => setEmpCargo(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                    <option value="todos">{t('common.all', t('common.all', 'Todos'))}</option>
                    {cargos.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.status', t('common.status', 'Estado'))}</label>
                  <select value={empEstado} onChange={e => setEmpEstado(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                    <option value="todos">{t('common.all', 'Todos')}</option>
                    <option value="activo">{t('common.active', 'Activo')}</option>
                    <option value="retirado">Retirado</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {showForm && (
            <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">Nuevo Empleado</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Cédula</label>
                  <input value={empForm.cedula} onChange={e => setEmpForm({ ...empForm, cedula: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">{t('common.name', t('common.name', 'Nombre'))}</label>
                  <input value={empForm.nombre} onChange={e => setEmpForm({ ...empForm, nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Cargo</label>
                  <input value={empForm.cargo} onChange={e => setEmpForm({ ...empForm, cargo: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Departamento</label>
                  <input value={empForm.departamento} onChange={e => setEmpForm({ ...empForm, departamento: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Salario Base</label>
                  <input type="number" value={empForm.salario_base} onChange={e => setEmpForm({ ...empForm, salario_base: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Fecha Ingreso</label>
                  <input type="date" value={empForm.fecha_ingreso} onChange={e => setEmpForm({ ...empForm, fecha_ingreso: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">EPS</label>
                  <input value={empForm.eps} onChange={e => setEmpForm({ ...empForm, eps: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Fondo Pensión</label>
                  <input value={empForm.fondo_pension} onChange={e => setEmpForm({ ...empForm, fondo_pension: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
              </div>
              <button onClick={crearEmpleado} disabled={loading || !empForm.cedula || !empForm.nombre} className="mt-4 rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
                Guardar
              </button>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Cédula</th>
                  <th className="px-4 py-3">{t('common.name', 'Nombre')}</th>
                  <th className="px-4 py-3">Cargo</th>
                  <th className="px-4 py-3 text-right">Salario Base</th>
                  <th className="px-4 py-3">{t('common.status', 'Estado')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEmpleados.map(e => (
                  <tr key={e.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{e.cedula}</td>
                    <td className="px-4 py-3 font-medium">{e.nombre}</td>
                    <td className="px-4 py-3">{e.cargo}</td>
                    <td className="px-4 py-3 text-right">{COP(Number(e.salario_base))}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${e.activo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {e.activo ? 'Activo' : 'Retirado'}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredEmpleados.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No hay empleados registrados</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'nominas' && !selectedNomina && (
        <>
          <div className="mb-4 flex justify-end">
            <PermisoGate permiso="nomina:crear">
              <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                {showForm ? 'Cancelar' : '+ Liquidar Nómina'}
              </button>
            </PermisoGate>
          </div>

          {showForm && (
            <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">Liquidar Nómina</h2>
              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Año</label>
                  <input type="number" value={nomForm.anio} onChange={e => setNomForm({ ...nomForm, anio: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Mes</label>
                  <input type="number" min={1} max={12} value={nomForm.mes} onChange={e => setNomForm({ ...nomForm, mes: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Quincena</label>
                  <select value={nomForm.quincena} onChange={e => setNomForm({ ...nomForm, quincena: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                    <option value={1}>1ra Quincena</option>
                    <option value={2}>2da Quincena</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Fecha Pago</label>
                  <input type="date" value={nomForm.fecha_pago} onChange={e => setNomForm({ ...nomForm, fecha_pago: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
              </div>
              <button onClick={liquidarNomina} disabled={loading} className="mt-4 rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
                Liquidar
              </button>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Período</th>
                  <th className="px-4 py-3">Fecha Pago</th>
                  <th className="px-4 py-3 text-right">Devengado</th>
                  <th className="px-4 py-3 text-right">Deducciones</th>
                  <th className="px-4 py-3 text-right">Neto</th>
                  <th className="px-4 py-3">{t('common.status', 'Estado')}</th>
                  <th className="px-4 py-3">{t('common.actions', t('common.actions', 'Acciones'))}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {nominas.map(n => (
                  <tr key={n.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium">{MESES[n.mes]} {n.anio} — Q{n.quincena}</td>
                    <td className="px-4 py-3">{n.fecha_pago?.slice(0, 10)}</td>
                    <td className="px-4 py-3 text-right">{COP(Number(n.total_devengado))}</td>
                    <td className="px-4 py-3 text-right text-red-600">{COP(Number(n.total_deducciones))}</td>
                    <td className="px-4 py-3 text-right font-bold text-green-700">{COP(Number(n.total_neto))}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${n.estado === 'aprobada' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {n.estado}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => verDetalle(n)} className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700 hover:bg-blue-200">Ver</button>
                        <button onClick={async () => { const r = await api.get(`/nomina/liquidaciones/${n.id}/detalle`).catch(() => ({ data: [] })); exportNominaPDF(n, r.data); }} className="rounded bg-red-50 px-2 py-1 text-xs text-red-700 hover:bg-red-100 flex items-center gap-1"><Download size={12} />PDF</button>
                        {n.estado === 'borrador' && (
                          <PermisoGate permiso="nomina:editar">
                            <button onClick={() => aprobarNomina(n.id)} className="rounded bg-green-100 px-2 py-1 text-xs text-green-700 hover:bg-green-200">Aprobar</button>
                          </PermisoGate>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {nominas.length === 0 && <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">No hay nóminas liquidadas</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}

      {selectedNomina && (
        <>
          <div className="mb-4 flex items-center gap-3">
            <button onClick={() => setSelectedNomina(null)} className="rounded-lg bg-slate-100 px-4 py-2 text-sm text-slate-600 hover:bg-slate-200">
              &larr; Volver a liquidaciones
            </button>
            <button onClick={() => exportNominaPDF(selectedNomina, detalle)} className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100">
              <Download size={16} />Exportar PDF
            </button>
          </div>

          <div className="mb-4 flex items-center gap-4">
            <h2 className="text-lg font-semibold text-slate-900">
              {MESES[selectedNomina.mes]} {selectedNomina.anio} — Quincena {selectedNomina.quincena}
            </h2>
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${selectedNomina.estado === 'aprobada' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
              {selectedNomina.estado}
            </span>
          </div>

          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="text-xs text-blue-600">Total Devengado</p>
              <p className="text-xl font-bold text-blue-700">{COP(Number(selectedNomina.total_devengado))}</p>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-xs text-red-600">Total Deducciones</p>
              <p className="text-xl font-bold text-red-700">{COP(Number(selectedNomina.total_deducciones))}</p>
            </div>
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="text-xs text-green-600">Neto a Pagar</p>
              <p className="text-xl font-bold text-green-700">{COP(Number(selectedNomina.total_neto))}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-3 py-3">Empleado</th>
                  <th className="px-3 py-3 text-right">Salario</th>
                  <th className="px-3 py-3 text-right">Aux. Transp.</th>
                  <th className="px-3 py-3 text-center">Días</th>
                  <th className="px-3 py-3 text-center">HE</th>
                  <th className="px-3 py-3 text-right">Devengado</th>
                  <th className="px-3 py-3 text-right">Salud</th>
                  <th className="px-3 py-3 text-right">Pensión</th>
                  <th className="px-3 py-3 text-right">Deducciones</th>
                  <th className="px-3 py-3 text-right font-bold">Neto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {detalle.map(d => (
                  <tr key={d.id} className="hover:bg-slate-50">
                    <td className="px-3 py-3 font-medium">{d.empleado?.nombre}</td>
                    <td className="px-3 py-3 text-right">{COP(Number(d.salario_base))}</td>
                    <td className="px-3 py-3 text-right">{COP(Number(d.auxilio_transporte))}</td>
                    <td className="px-3 py-3 text-center">{d.dias_trabajados}</td>
                    <td className="px-3 py-3 text-center">{d.horas_extras}</td>
                    <td className="px-3 py-3 text-right">{COP(Number(d.total_devengado))}</td>
                    <td className="px-3 py-3 text-right text-red-600">{COP(Number(d.salud_empleado))}</td>
                    <td className="px-3 py-3 text-right text-red-600">{COP(Number(d.pension_empleado))}</td>
                    <td className="px-3 py-3 text-right text-red-600">{COP(Number(d.total_deducciones))}</td>
                    <td className="px-3 py-3 text-right font-bold text-green-700">{COP(Number(d.neto_pagar))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
