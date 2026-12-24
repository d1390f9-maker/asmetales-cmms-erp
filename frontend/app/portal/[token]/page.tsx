import { connection } from 'next/server';
import { Suspense } from 'react';
import PortalContent from './portal-content';

export const instant = false;

async function Content({ params }: { params: Promise<{ token: string }> }) {
  await connection();
  const { token } = await params;
  return <PortalContent token={token} />;
}

export default function PortalTokenPage({ params }: { params: Promise<{ token: string }> }) {
  return (
    <Suspense
      fallback={
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        </div>
      }
    >
      <Content params={params} />
    </Suspense>
  );
}
