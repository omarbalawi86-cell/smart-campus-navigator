import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  SIS_COOKIE_NAME,
  createSignedSessionToken,
  getSisConfig,
} from '@/lib/sis-server';

// Official OAuth2 / OIDC SSO Callback Handler for Yarmouk University SIS (sis.yu.edu.jo)
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const config = getSisConfig();

  if (!code || config.mode !== 'live-sis') {
    return NextResponse.redirect(`${origin}/login?sis_error=sso_not_configured`);
  }

  try {
    const tokenRes = await fetch(config.ssoTokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        client_id: config.clientId,
        client_secret: config.clientSecret,
        redirect_uri: `${origin}/api/auth/sis/callback`,
      }),
      cache: 'no-store',
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(`${origin}/login?sis_error=token_exchange_failed`);
    }

    const tokenJson = await tokenRes.json();
    const profileRes = await fetch(config.profileEndpoint, {
      headers: { Authorization: `Bearer ${tokenJson.access_token}` },
      cache: 'no-store',
    });

    if (!profileRes.ok) {
      return NextResponse.redirect(`${origin}/login?sis_error=profile_fetch_failed`);
    }

    const profileJson = await profileRes.json();
    const sessionToken = createSignedSessionToken(profileJson.studentNumber, 'live-sis');

    cookies().set(SIS_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 8,
    });

    return NextResponse.redirect(`${origin}/dashboard`);
  } catch {
    return NextResponse.redirect(`${origin}/login?sis_error=gateway_unreachable`);
  }
}
