import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

/**
 * GET /api/auth/callback
 * Supabase redirects here after OAuth (Google) login.
 * Exchanges the one-time code for a session and redirects to dashboard.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/homepage-dashboard';
  const error = searchParams.get('error');
  const errorDescription = searchParams.get('error_description');

  // Handle OAuth error (e.g. user cancelled Google login)
  if (error) {
    return NextResponse.redirect(
      `${origin}/sign-up-login-screen?error=${encodeURIComponent(errorDescription ?? error)}`
    );
  }

  if (code) {
    const supabase = await createClient();
    const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);

    if (!exchangeError) {
      return NextResponse.redirect(`${origin}${next}`);
    }

    return NextResponse.redirect(
      `${origin}/sign-up-login-screen?error=${encodeURIComponent(exchangeError.message)}`
    );
  }

  // No code — redirect back to auth
  return NextResponse.redirect(`${origin}/sign-up-login-screen`);
}
