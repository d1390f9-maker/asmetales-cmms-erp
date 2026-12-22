'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import DataTable from '@/components/ui/data-table';

interface Cliente {
  id: string;
  nit: string;
  nombre: string;
  contacto: string;
  email: string;
  telefono: string;
  ciudad: string;
  pais: string;
  [key: string]: unknown;
}

const demoData: Cliente[] = [
  { id: '1', nit: '800.123.456-7', nombre: 'Veolia Colombia S.A.S.', contacto: 'Andrea Gómez', email: 'agomez@veolia.co', telefono: '+57 601 7890123', ciudad: 'Bogotá', pais: 'Colombia' },
  { id: '2', nit: '900.456.789-1', nombre: 'Urbaser Panamá S.A.', contacto: 'Ricardo Martínez', email: 'rmartinez@urbaser.pa', telefono: '+507 6789 0123', ciudad: 'Panamá', pais: 'Panamá' },
  { id: '3', nit: '800.789.012-3', nombre: 'Proactiva Medio Ambiente', contacto: 'Laura Sánchez', email: 'lsanchez@proactiva.mx', telefono: '+52 55 1234 5678', ciudad: 'CDMX', pais: 'México' },
];

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/clientes')
      .then((r) => setClientes(r.data))
      .catch(() => setClientes(demoData))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'nit', header: 'NIT' },
    { key: 'nombre', header: 'Nombre' },
    { key: 'contacto', header: 'Contacto' },
    { key: 'email', header: 'Email' },
    { key: 'telefono', header: 'Teléfono' },
    { key: 'ciudad', header: 'Ciudad' },
    { key: 'pais', header: 'País' },
  ];

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Clientes</h1>
      <DataTable
        columns={columns}
        data={clientes}
        searchKeys={['nombre', 'nit', 'contacto', 'ciudad']}
      />
    </div>
  );
}
