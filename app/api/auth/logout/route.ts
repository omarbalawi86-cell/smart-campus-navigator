import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SIS_COOKIE_NAME } from '@/lib/sis-server';

export async function POST() {
  cookies().delete(SIS_COOKIE_NAME);
  return NextResponse.json({ authenticated: false });
}
