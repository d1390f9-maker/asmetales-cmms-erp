'use client';

import { useState, useEffect } from 'react';
import { CalendarRange, Plus, ChevronLeft, ChevronRight, X } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

export default function CalendarPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ titulo: '', tipo: 'mantenimiento', inicio: '', fin: '', descripcion: '', color: '#3b82f6' });

  const { t } = useTranslation();
  useEffect(() => { setCurrentDate(new Date()); }, []);

  if (!currentDate) return <div className="p-6 text-center text-slate-400">Cargando calendario...</div>;

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const load = () => {
    const from = new Date(year, month, 1).toISOString();
    const to = new Date(year, month + 1, 0, 23, 59, 59).toISOString();
    api.get(`/calendar?from=${from}&to=${to}`).then(r => setEvents(r.data)).catch(() => {});
  };

  useEffect(() => { load(); }, [month, year]);

  const create = async () => {
    await api.post('/calendar', form);
    setShowModal(false);
    setForm({ titulo: '', tipo: 'mantenimiento', inicio: '', fin: '', descripcion: '', color: '#3b82f6' });
    load();
  };

  const prev = () => setCurrentDate(new Date(year, month - 1, 1));
  const next = () => setCurrentDate(new Date(year, month + 1, 1));

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  const eventsForDay = (d: number) =>
    events.filter(e => {
      const eDate = new Date(e.inicio);
      return eDate.getDate() === d && eDate.getMonth() === month && eDate.getFullYear() === year;
    });

  const monthName = currentDate.toLocaleString('es-CO', { month: 'long', year: 'numeric' });

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Calendario</h1>
          <p className="text-sm text-slate-500">Gestión de eventos, OTs y mantenimientos programados</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> Nuevo Evento
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <button onClick={prev} className="rounded-lg p-2 hover:bg-slate-100"><ChevronLeft size={20} /></button>
          <h2 className="text-lg font-semibold capitalize text-slate-700">{monthName}</h2>
          <button onClick={next} className="rounded-lg p-2 hover:bg-slate-100"><ChevronRight size={20} /></button>
        </div>

        <div className="grid grid-cols-7 gap-px rounded-lg border border-slate-200 bg-slate-200">
          {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(d => (
            <div key={d} className="bg-slate-50 py-2 text-center text-xs font-medium text-slate-500">{d}</div>
          ))}
          {days.map((d, i) => (
            <div key={i} className={`min-h-[80px] bg-white p-1 ${d ? '' : 'bg-slate-50'}`}>
              {d && (
                <>
                  <span className={`text-xs font-medium ${d === today.getDate() && month === today.getMonth() && year === today.getFullYear() ? 'rounded-full bg-blue-600 px-1.5 py-0.5 text-white' : 'text-slate-600'}`}>{d}</span>
                  <div className="mt-0.5 space-y-0.5">
                    {eventsForDay(d).slice(0, 3).map(e => (
                      <div key={e.id} className="truncate rounded px-1 py-0.5 text-[10px] font-medium text-white" style={{ backgroundColor: e.color || '#3b82f6' }}>{e.titulo}</div>
                    ))}
                    {eventsForDay(d).length > 3 && <span className="text-[10px] text-slate-400">+{eventsForDay(d).length - 3} más</span>}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Nuevo Evento</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} placeholder="Título del evento" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                <option value="mantenimiento">Mantenimiento</option>
                <option value="inspeccion">Inspección</option>
                <option value="capacitacion">Capacitación</option>
                <option value="reunion">Reunión</option>
                <option value="entrega">Entrega</option>
                <option value="otro">Otro</option>
              </select>
              <div className="grid grid-cols-2 gap-3">
                <input type="datetime-local" value={form.inicio} onChange={e => setForm({ ...form, inicio: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                <input type="datetime-local" value={form.fin} onChange={e => setForm({ ...form, fin: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <textarea value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} placeholder="Descripción (opcional)" rows={3} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <div className="flex items-center gap-2">
                <label className="text-sm text-slate-600">Color:</label>
                <input type="color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} className="h-8 w-10 rounded border border-slate-200" />
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
              <button onClick={create} disabled={!form.titulo || !form.inicio || !form.fin} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">{t('common.create', t('common.create', 'Crear'))}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
