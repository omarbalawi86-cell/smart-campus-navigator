'use client';

import type { AuthSessionPayload } from './types';

export interface DemoAccountHint {
  studentNumber: string;
  password: string;
  labelEn: string;
  labelAr: string;
}

export interface FullSessionResponse extends AuthSessionPayload {
  demoAccounts?: DemoAccountHint[];
}

export async function fetchSisSession(): Promise<FullSessionResponse> {
  const res = await fetch('/api/auth/session', {
    method: 'GET',
    credentials: 'include',
    cache: 'no-store',
  });
  if (!res.ok) {
    return {
      authenticated: false,
      mode: 'sis-gateway-sandbox',
      sisPortalUrl: 'https://sis.yu.edu.jo',
      syncedAt: null,
      student: null,
      demoAccounts: [],
    };
  }
  return res.json();
}

export async function loginWithSis(
  studentNumber: string,
  password: string
): Promise<
  | { ok: true; session: AuthSessionPayload }
  | { ok: false; messageEn: string; messageAr: string }
> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ studentNumber, password }),
  });

  const data = await res.json();
  if (!res.ok || !data.authenticated) {
    return {
      ok: false,
      messageEn: data.messageEn || 'Authentication failed.',
      messageAr: data.messageAr || 'فشل تسجيل الدخول.',
    };
  }

  return {
    ok: true,
    session: data as AuthSessionPayload,
  };
}

export async function logoutFromSis(): Promise<void> {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  });
}
