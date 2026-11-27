import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  SIS_COOKIE_NAME,
  authenticateWithSis,
  createSignedSessionToken,
  getSisConfig,
} from '@/lib/sis-server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const studentNumber = String(body?.studentNumber || '');
    const password = String(body?.password || '');

    const result = await authenticateWithSis(studentNumber, password);
    if (!result.ok) {
      return NextResponse.json(
        {
          authenticated: false,
          code: result.code,
          messageEn: result.messageEn,
          messageAr: result.messageAr,
        },
        { status: 401 }
      );
    }

    const token = createSignedSessionToken(result.student.studentNumber, result.mode);
    const config = getSisConfig();

    cookies().set(SIS_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 8,
    });

    return NextResponse.json({
      authenticated: true,
      mode: result.mode,
      sisPortalUrl: config.apiUrl,
      syncedAt: new Date().toISOString(),
      student: result.student,
    });
  } catch {
    return NextResponse.json(
      {
        authenticated: false,
        code: 'BAD_REQUEST',
        messageEn: 'Invalid authentication request payload.',
        messageAr: 'صيغة طلب تسجيل الدخول غير صالحة.',
      },
      { status: 400 }
    );
  }
}
