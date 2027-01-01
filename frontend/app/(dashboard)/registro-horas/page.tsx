'use client';

import { useEffect, useState, useMemo } from 'react';
import { FileDown } from 'lucide-react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

const fdt = (d: string | null) => d ? new Date(d).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' }) : '-';
const fnum = (n: number) => Number(n).toFixed(1);

interface Registro {
  id: string; empleado_ref: string | null; centro_costo_ref: string | null;
  fecha_hora_inicio: string | null; fecha_hora_final: string | null;
  hospedaje: boolean; horas_trabajadas: number;
  horas_extras_nocturnas_tempranas: number; horas_extras_diurnas_tempranas: number;
  horas_extras_diurnas_tardias: number; horas_extras_nocturnas_tardias: number;
  horas_trabajadas_festivo: number;
}

interface Resumen { registros: number; compensatorios: number; recargos: number; configuraciones: number; total_horas_trabajadas: number }

export default function RegistroHorasPage() {
  const [data, setData] = useState<Registro[]>([]);
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'registros' | 'compensatorios' | 'recargos'>('registros');
  const [compData, setCompData] = useState<any[]>([]);
  const [recData, setRecData] = useState<any[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ empleado: '', centro: '', desde: '', hasta: '' });

  const { t } = useTranslation();
  useEffect(() => {
    Promise.all([
      api.get('/registro-horas').then(r => setData(r.data)),
      api.get('/registro-horas/resumen').then(r => setResumen(r.data)),
    ]).catch(() => {}).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (tab === 'compensatorios' && compData.length === 0) api.get('/registro-horas/compensatorios').then(r => setCompData(r.data)).catch(() => {});
    if (tab === 'recargos' && recData.length === 0) api.get('/registro-horas/recargos').then(r => setRecData(r.data)).catch(() => {});
  }, [tab]);

  const filtered = useMemo(() => data.filter(r => {
    if (filters.empleado && !(r.empleado_ref || '').toLowerCase().includes(filters.empleado.toLowerCase())) return false;
    if (filters.centro && !(r.centro_costo_ref || '').toLowerCase().includes(filters.centro.toLowerCase())) return false;
    if (filters.desde && r.fecha_hora_inicio && r.fecha_hora_inicio < filters.desde) return false;
    if (filters.hasta && r.fecha_hora_inicio && r.fecha_hora_inicio > filters.hasta + 'T23:59:59') return false;
    return true;
  }), [data, filters]);

  const totalHoras = useMemo(() => filtered.reduce((s, r) => s + Number(r.horas_trabajadas), 0), [filtered]);

  const exportCsv = () => {
    const header = 'Empleado,Centro Costo,Inicio,Final,Horas,Ext.Noct.Temp,Ext.Diur.Temp,Ext.Diur.Tard,Ext.Noct.Tard,Festivas,Hospedaje\n';
    const rows = filtered.map(r => [
      `"${r.empleado_ref || ''}"`, `"${r.centro_costo_ref || ''}"`,
      r.fecha_hora_inicio || '', r.fecha_hora_final || '',
      r.horas_trabajadas, r.horas_extras_nocturnas_tempranas, r.horas_extras_diurnas_tempranas,
      r.horas_extras_diurnas_tardias, r.horas_extras_nocturnas_tardias, r.horas_trabajadas_festivo,
      r.hospedaje ? t('common.yes', 'Sí') : t('common.no', 'No'),
    ].join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url;
    a.download = `Registro_Horas_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <PermisoGate permiso="registro-horas:ver">
    <div>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Registro de Horas</h1>
        <div className="flex gap-2">
          <button onClick={() => setShowFilters(!showFilters)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">{showFilters ? 'Ocultar filtros' : 'Filtros'}</button>
          <button onClick={exportCsv} className="flex items-center gap-1 rounded-lg bg-green-600 px-3 py-1.5 text-sm text-white hover:bg-green-700"><FileDown size={14} /> Exportar CSV</button>
        </div>
      </div>

      {resumen && (
        <div className="mb-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Registros</p><p className="text-2xl font-bold text-slate-900">{resumen.registros.toLocaleString()}</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Total Horas</p><p className="text-2xl font-bold text-blue-700">{resumen.total_horas_trabajadas.toLocaleString('es-CO', { maximumFractionDigits: 0 })}</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Compensatorios</p><p className="text-2xl font-bold text-amber-600">{resumen.compensatorios}</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Recargos</p><p className="text-2xl font-bold text-green-700">{resumen.recargos}</p></div>
          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <p className="text-xs text-slate-500 uppercase">Hrs Extras Acum.</p>
            <p className="text-2xl font-bold text-purple-600">{data.reduce((s, r) => s + Number(r.horas_extras_diurnas_tempranas) + Number(r.horas_extras_diurnas_tardias) + Number(r.horas_extras_nocturnas_tempranas) + Number(r.horas_extras_nocturnas_tardias), 0).toFixed(1)}</p>
          </div>
        </div>
      )}

      <div className="mb-4 flex gap-2 border-b border-slate-200">
        {(['registros', 'compensatorios', 'recargos'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${tab === t ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
        ))}
      </div>

      {tab === 'registros' && (
        <>
          {showFilters && (
            <div className="mb-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input placeholder="Empleado" value={filters.empleado} onChange={e => setFilters({ ...filters, empleado: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
              <input placeholder="Centro de costo" value={filters.centro} onChange={e => setFilters({ ...filters, centro: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
              <input type="date" value={filters.desde} onChange={e => setFilters({ ...filters, desde: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
              <input type="date" value={filters.hasta} onChange={e => setFilters({ ...filters, hasta: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
            </div>
          )}
          <div className="mb-2 flex items-center gap-4 text-sm text-slate-600">
            <span>{filtered.length} registros</span>
            <span className="font-medium text-blue-700">{fnum(totalHoras)} horas filtradas</span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="min-w-[900px] w-full text-sm">
              <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
                <tr className="text-left text-slate-500 text-xs uppercase">
                  <th className="px-4 py-3">Empleado</th><th className="px-4 py-3">Centro Costo</th>
                  <th className="px-4 py-3">Inicio</th><th className="px-4 py-3">Final</th>
                  <th className="px-4 py-3 text-right">Horas</th><th className="px-4 py-3 text-right">Ext. Noct.</th>
                  <th className="px-4 py-3 text-right">Ext. Diur.</th><th className="px-4 py-3 text-center">Hosp.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-400">{t('common.loading', 'Cargando...')}</td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-400">Sin registros</td></tr>
                ) : filtered.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="px-4 py-2 font-medium">{r.empleado_ref || '-'}</td>
                    <td className="px-4 py-2">{r.centro_costo_ref || '-'}</td>
                    <td className="px-4 py-2">{fdt(r.fecha_hora_inicio)}</td>
                    <td className="px-4 py-2">{fdt(r.fecha_hora_final)}</td>
                    <td className="px-4 py-2 text-right font-medium">{fnum(Number(r.horas_trabajadas))}</td>
                    <td className="px-4 py-2 text-right">{fnum(Number(r.horas_extras_nocturnas_tempranas) + Number(r.horas_extras_nocturnas_tardias))}</td>
                    <td className="px-4 py-2 text-right">{fnum(Number(r.horas_extras_diurnas_tempranas) + Number(r.horas_extras_diurnas_tardias))}</td>
                    <td className="px-4 py-2 text-center">{r.hospedaje ? '✓' : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'compensatorios' && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-[700px] w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-slate-500 text-xs uppercase">
                <th className="px-4 py-3">Empleado</th><th className="px-4 py-3">{t('common.type', t('common.type', 'Tipo'))}</th>
                <th className="px-4 py-3">Fecha Salida</th><th className="px-4 py-3 text-right">Horas</th>
                <th className="px-4 py-3">Fecha Regreso</th><th className="px-4 py-3 text-center">{t('common.approved', t('common.approved', 'Aprobado'))}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {compData.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">{t('common.loading', 'Cargando...')}</td></tr>
              ) : compData.map((c: any) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium">{c.empleado_ref || '-'}</td>
                  <td className="px-4 py-2">{c.tipo || '-'}</td>
                  <td className="px-4 py-2">{fdt(c.fecha_salida)}</td>
                  <td className="px-4 py-2 text-right font-medium">{fnum(Number(c.horas))}</td>
                  <td className="px-4 py-2">{fdt(c.fecha_regreso)}</td>
                  <td className="px-4 py-2 text-center">{c.aprobado ? <span className="text-green-600">✓</span> : <span className="text-red-500">✗</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'recargos' && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-[500px] w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-slate-500 text-xs uppercase">
                <th className="px-4 py-3">Concepto</th><th className="px-4 py-3 text-right">Porcentaje</th>
                <th className="px-4 py-3">Fecha Aplicación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recData.length === 0 ? (
                <tr><td colSpan={3} className="px-4 py-8 text-center text-slate-400">{t('common.loading', 'Cargando...')}</td></tr>
              ) : recData.map((r: any) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium">{r.concepto}</td>
                  <td className="px-4 py-2 text-right">{Number(r.porcentaje).toFixed(1)}%</td>
                  <td className="px-4 py-2">{r.fecha_aplicacion ? new Date(r.fecha_aplicacion).toLocaleDateString('es-CO') : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    </PermisoGate>
  );
}
