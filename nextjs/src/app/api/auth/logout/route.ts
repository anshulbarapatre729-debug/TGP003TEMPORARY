import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

/**
 * POST /api/auth/logout
 * Signs out the current user and clears their session cookie.
 */
export async function POST() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  return NextResponse.redirect(
    new URL('/sign-up-login-screen', process.env.NEXT_PUBLIC_APP_URL!)
  );
}
