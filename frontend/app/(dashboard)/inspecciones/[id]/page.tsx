'use client';

import { useParams } from 'next/navigation';
import InspeccionDetallePage from './inspeccion-detail';

export default function Page() {
  const params = useParams();
  const id = params.id as string;
  return <InspeccionDetallePage id={id} />;
}
