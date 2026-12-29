'use client';

import { useState, useEffect } from 'react';

export default function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);

  return (
    <footer className="border-t border-slate-100 bg-white px-6 py-3">
      <div className="flex flex-col items-center justify-between gap-1 text-[11px] text-slate-400 sm:flex-row">
        <span>Apeiron Suite v1.0 — Industrial Management Platform</span>
        <span>&copy; {year} Apeiron. Todos los derechos reservados.</span>
      </div>
    </footer>
  );
}
