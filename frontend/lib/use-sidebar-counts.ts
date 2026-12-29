'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';

interface SidebarCounts {
  ot_abiertas: number;
  pm_vencidos: number;
  stock_bajo: number;
  cartera_vencida: number;
}

const empty: SidebarCounts = { ot_abiertas: 0, pm_vencidos: 0, stock_bajo: 0, cartera_vencida: 0 };

export function useSidebarCounts() {
  const [counts, setCounts] = useState<SidebarCounts>(empty);

  useEffect(() => {
    let mounted = true;
    api.get('/dashboard').then(r => {
      if (!mounted) return;
      const d = r.data;
      setCounts({
        ot_abiertas: (d.ordenes_trabajo?.abiertas ?? 0) + (d.ordenes_trabajo?.en_proceso ?? 0),
        pm_vencidos: d.planes_mantenimiento?.vencidos ?? 0,
        stock_bajo: d.inventario?.items_bajo_stock ?? 0,
        cartera_vencida: d.erp?.cartera?.facturas_vencidas ?? 0,
      });
    }).catch(() => {});
    return () => { mounted = false; };
  }, []);

  return counts;
}
