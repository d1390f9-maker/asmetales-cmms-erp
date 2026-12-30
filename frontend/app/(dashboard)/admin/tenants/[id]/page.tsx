import { connection } from 'next/server';
import { Suspense } from 'react';
import TenantDetail from './tenant-detail';

export const instant = false;

async function TenantContent({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  return <TenantDetail id={id} />;
}

export default function TenantDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" /></div>}>
      <TenantContent params={params} />
    </Suspense>
  );
}
