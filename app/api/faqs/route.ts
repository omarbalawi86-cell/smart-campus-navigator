import { NextResponse } from 'next/server';
import { FAQS } from '@/lib/data';

export async function GET() {
  return NextResponse.json({ data: FAQS, count: FAQS.length });
}
