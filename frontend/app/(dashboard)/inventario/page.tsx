'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import DataTable from '@/components/ui/data-table';

interface Producto {
  codigo: string;
  nombre: string;
  categoria: string;
  unidad_medida: string;
  precio_unitario: string | number;
}

interface Item {
  id: string;
  bodega: string;
  cantidad: string | number;
  stock_minimo: string | number;
  stock_maximo: string | number;
  producto?: Producto;
  [key: string]: unknown;
}

const demoData: Item[] = [
  { id: '1', bodega: 'Principal', cantidad: 24, stock_minimo: 10, stock_maximo: 50, producto: { codigo: 'REP-001', nombre: 'Aceite hidráulico ISO 46', categoria: 'Lubricantes', unidad_medida: 'gal', precio_unitario: 85000 } },
  { id: '2', bodega: 'Principal', cantidad: 3, stock_minimo: 5, stock_maximo: 20, producto: { codigo: 'REP-002', nombre: 'Filtro hidráulico Backhus', categoria: 'Filtros', unidad_medida: 'und', precio_unitario: 320000 } },
  { id: '3', bodega: 'Principal', cantidad: 1, stock_minimo: 2, stock_maximo: 10, producto: { codigo: 'REP-003', nombre: 'Cadena de orugas 600mm', categoria: 'Tren de rodaje', unidad_medida: 'und', precio_unitario: 4500000 } },
];

export default function InventarioPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/inventario')
      .then((r) => setItems(r.data))
      .catch(() => setItems(demoData))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'codigo', header: 'Codigo', render: (r: Item) => r.producto?.codigo || '-' },
    { key: 'nombre', header: 'Producto', render: (r: Item) => r.producto?.nombre || '-' },
    { key: 'categoria', header: 'Categoria', render: (r: Item) => r.producto?.categoria || '-' },
    { key: 'bodega', header: 'Bodega' },
    {
      key: 'cantidad',
      header: 'Stock',
      render: (r: Item) => {
        const cant = Number(r.cantidad);
        const min = Number(r.stock_minimo);
        return (
          <span className={cant <= min ? 'font-bold text-red-600' : 'text-slate-900'}>
            {cant} {r.producto?.unidad_medida || ''}
          </span>
        );
      },
    },
    { key: 'stock_minimo', header: 'Minimo', render: (r: Item) => Number(r.stock_minimo) },
    {
      key: 'precio_unitario',
      header: 'Precio unit.',
      render: (r: Item) => `$ ${Number(r.producto?.precio_unitario || 0).toLocaleString()}`,
    },
  ];

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Inventario</h1>
      <DataTable
        columns={columns}
        data={items}
        searchKeys={['bodega']}
      />
    </div>
  );
}
