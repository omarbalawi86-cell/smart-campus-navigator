import { NextResponse } from 'next/server';
import { BUILDINGS } from '@/lib/data';

export async function GET() {
  return NextResponse.json({ data: BUILDINGS, count: BUILDINGS.length });
}
