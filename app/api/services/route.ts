import { NextResponse } from 'next/server';
import { SERVICES } from '@/lib/data';

export async function GET() {
  return NextResponse.json({ data: SERVICES, count: SERVICES.length });
}
