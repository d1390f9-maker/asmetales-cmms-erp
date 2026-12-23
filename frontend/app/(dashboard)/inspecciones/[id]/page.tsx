import { connection } from 'next/server';
import { Suspense } from 'react';
import InspeccionDetallePage from './inspeccion-detail';

export const instant = false;

async function Content({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  return <InspeccionDetallePage id={id} />;
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>}>
      <Content params={params} />
    </Suspense>
  );
}
