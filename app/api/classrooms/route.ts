import { NextResponse } from 'next/server';
import { CLASSROOMS } from '@/lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const buildingId = searchParams.get('buildingId');
  const status = searchParams.get('status');

  const filtered = CLASSROOMS.filter((room) => {
    if (buildingId && room.buildingId !== buildingId) return false;
    if (status && room.status !== status) return false;
    return true;
  });

  return NextResponse.json({ data: filtered, count: filtered.length });
}
