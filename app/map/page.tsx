'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PageShell } from '@/components/layout/PageShell';
import { InteractiveCampusMap } from '@/components/map/InteractiveCampusMap';
import { LoadingState } from '@/components/ui/LoadingState';

function MapContent() {
  const searchParams = useSearchParams();
  const target = searchParams.get('target') ?? searchParams.get('building');
  const floorParam = searchParams.get('floor');
  const roomParam = searchParams.get('room');
  const parsedFloor = floorParam ? Number(floorParam) : null;

  return (
    <InteractiveCampusMap
      initialTarget={target}
      initialFloor={parsedFloor && !Number.isNaN(parsedFloor) ? parsedFloor : null}
      initialRoomId={roomParam}
    />
  );
}

export default function MapPage() {
  return (
    <PageShell hideFooter>
      <Suspense fallback={<LoadingState />}>
        <MapContent />
      </Suspense>
    </PageShell>
  );
}
