# Supabase Auth Setup — Smart Cart

## What was built

| Layer | What was created |
|---|---|
| **Database** | `profiles`, `tracked_products`, `price_alerts` tables with RLS |
| **DB Trigger** | Auto-creates a `profiles` row on every new signup (email + Google) |
| **Backend lib** | `src/lib/supabase/client.ts` — browser client |
| | `src/lib/supabase/server.ts` — server component client |
| | `src/lib/supabase/proxy.ts` — session refresh logic |
| | `src/lib/supabase/types.ts` — TypeScript DB types |
| **Proxy (Middleware)** | `src/proxy.ts` — protects `/homepage-dashboard` and `/product-results` |
| **API Routes** | `src/app/api/auth/callback/route.ts` — OAuth code exchange |
| | `src/app/api/auth/logout/route.ts` — sign out |
| **Context** | `src/contexts/AuthContext.tsx` — real Supabase auth (login, signup, Google OAuth, profile) |
| **Forms** | `LoginForm.tsx` + `SignupForm.tsx` — fully wired, with Google button |

## One manual step — Enable Google OAuth in Supabase

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a project → **APIs & Services** → **Credentials** → **Create OAuth 2.0 Client ID**
3. Set **Authorised redirect URI** to:
   ```
   https://wfxjtiuhlsnydcouoeaa.supabase.co/auth/v1/callback
   ```
4. Copy **Client ID** and **Client Secret**
5. In [Supabase Dashboard](https://supabase.com/dashboard/project/wfxjtiuhlsnydcouoeaa) → **Auth** → **Providers** → **Google** → enable and paste them

## Email flow (email/password signup)

After a user signs up, Supabase sends them a **confirmation email**.
The link in that email redirects to `/api/auth/callback` which exchanges the code and logs them in.

To skip email confirmation during development:
- Supabase Dashboard → **Auth** → **Settings** → disable **Enable email confirmations**

## Environment variables

All keys are in `.env.local` (git-ignored). Never commit this file.
Copy `.env.example` as a template for teammates.
