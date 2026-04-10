import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Middleware Supabase client.
 * Refreshes the user's session on every request so server components
 * always have access to a valid session.
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session — required for Server Components to read auth state
  const { data: { user } } = await supabase.auth.getUser();

  // Redirect unauthenticated users away from protected routes
  const pathname = request.nextUrl.pathname;
  const isProtected =
    pathname.startsWith('/homepage-dashboard') ||
    pathname.startsWith('/product-results');
  const isAuthPage = pathname.startsWith('/sign-up-login-screen');

  if (isProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = '/sign-up-login-screen';
    return NextResponse.redirect(url);
  }

  if (isAuthPage && user) {
    const url = request.nextUrl.clone();
    url.pathname = '/homepage-dashboard';
    return NextResponse.redirect(url);
  }

  // Redirect logged-in users from landing page to dashboard
  const isLandingPage = pathname === '/';
  if (isLandingPage && user) {
    const url = request.nextUrl.clone();
    url.pathname = '/homepage-dashboard';
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
