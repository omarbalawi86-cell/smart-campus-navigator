import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  SIS_COOKIE_NAME,
  getDemoStudentCredentials,
  getSisConfig,
  verifySignedSessionToken,
} from '@/lib/sis-server';

export async function GET() {
  const token = cookies().get(SIS_COOKIE_NAME)?.value;
  const verified = verifySignedSessionToken(token);
  const config = getSisConfig();

  if (!verified) {
    return NextResponse.json({
      authenticated: false,
      mode: config.mode,
      sisPortalUrl: config.apiUrl,
      syncedAt: null,
      student: null,
      demoAccounts: config.mode === 'sis-gateway-sandbox' ? getDemoStudentCredentials() : [],
    });
  }

  return NextResponse.json({
    authenticated: true,
    mode: verified.mode,
    sisPortalUrl: config.apiUrl,
    syncedAt: verified.syncedAt,
    student: verified.student,
    demoAccounts: [],
  });
}
