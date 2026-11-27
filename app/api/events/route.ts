import { NextResponse } from 'next/server';
import { EVENTS } from '@/lib/data';

export async function GET() {
  return NextResponse.json({ data: EVENTS, count: EVENTS.length });
}
