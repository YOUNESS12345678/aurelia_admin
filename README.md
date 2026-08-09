# Aurélia Dental Studio — Site + Admin Dashboard

Next.js 16 (App Router) rebuild of the Aurélia Dental Studio portfolio site,
extended with a production-ready admin dashboard backed by Supabase.

- **Public site**: `/` — unchanged design, migrated from the original Vite +
  React project (same Tailwind theme, fonts, animations, copy, images).
- **Admin dashboard**: `/admin/*` — Supabase-authenticated CRUD dashboard for
  appointments, services, team members, contact messages, and clinic settings.

---

## 1. Requirements

- Node.js 20+
- A free [Supabase](https://supabase.com) project

---

## 2. Install dependencies

```bash
npm install
```

---

## 3. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com/dashboard).
2. Open the **SQL Editor** in your Supabase dashboard.
3. Run the three migration files in `supabase/migrations/`, **in order**:
   - `0001_schema.sql` — creates all tables, triggers, and the `profiles` table
   - `0002_policies.sql` — enables Row Level Security and sets all access policies
   - `0003_seed_demo_data.sql` — **optional**. Populates demo services, team
     members, appointments, and messages so the dashboard isn't empty on first
     login. Skip this file for a real clinic and add your own content from
     the admin dashboard instead.

   (Copy/paste each file's contents into the SQL Editor and click "Run", or
   use the Supabase CLI: `supabase db push` if you have migrations linked.)

4. Create your first admin user:
   - Go to **Authentication → Users → Add user** in the Supabase dashboard.
   - Enter an email and password. This is what you'll use to log in at
     `/admin/login`. (The `profiles` row is created automatically via a
     database trigger.)

---

## 4. Environment variables

Copy the example file and fill in your real values:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local`:

| Variable | Where to find it | Safe for browser? |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Project Settings → API → Project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Project Settings → API → anon public key | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → Project Settings → API → service_role key | **No — server only** |

The service role key is only used server-side, in
`lib/supabase/server-admin.ts`, to send admin-invite emails from
`/admin/settings`. It bypasses Row Level Security, so never expose it to the
browser and never commit `.env.local` to version control (it's already
git-ignored by default).

---

## 5. Run locally

```bash
npm run dev
```

- Public site: http://localhost:3000
- Admin login: http://localhost:3000/admin/login

---

## 6. Deploy to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. Import it in [Vercel](https://vercel.com/new).
3. Add the same three environment variables from step 4 in the Vercel
   project's **Settings → Environment Variables** (mark
   `SUPABASE_SERVICE_ROLE_KEY` as a "sensitive"/server-only variable).
4. Deploy. No other configuration is needed — the project uses standard
   Next.js App Router conventions Vercel supports out of the box.
5. In Supabase, add your production domain to **Authentication → URL
   Configuration → Redirect URLs** (needed for the admin-invite email flow).

---

## 7. Project structure

```
app/
  page.tsx                    Public homepage (unchanged design)
  layout.tsx                  Root layout + SEO metadata + fonts
  globals.css                 Original theme tokens + admin dark-mode tokens
  robots.ts                   Blocks /admin from search indexing
  actions/
    public-appointments.ts    Server Action: public consultation-request form → Supabase
  admin/
    login/                    Login page + Server Actions (sign in/out)
    (dashboard)/               Route group sharing the authenticated dashboard shell
      layout.tsx               Fetches session + clinic settings, renders AdminShell
      dashboard/                Stats + charts
      appointments/             Appointments CRUD
      services/                 Services CRUD
      team/                     Team members CRUD
      messages/                 Messages inbox CRUD
      settings/                 Clinic settings + invite-admin

components/
  public/                     All original site sections (ported as Client Components)
  admin/                      Dashboard shell, tables, forms, charts, UI primitives

lib/
  supabase/
    client.ts                 Browser Supabase client (anon key)
    server.ts                 Server Component/Action Supabase client (anon key, cookie-based session)
    server-admin.ts           Service-role client — server-only, used for admin invites
    proxy.ts                  Session-refresh + route-protection logic, used by proxy.ts
  validation/schemas.ts       Zod schemas shared by public + admin forms
  admin/stats.ts              Dashboard statistics aggregation query

proxy.ts                      Next.js 16 request interceptor (formerly middleware.ts) —
                               refreshes sessions and protects every /admin/* route

supabase/migrations/          SQL migrations (schema, RLS policies, optional demo seed)
```

---

## 8. Security notes

- Every `/admin/*` route except `/admin/login` is protected at the request
  level by `proxy.ts` — unauthenticated visitors are redirected before any
  page code runs. Each protected layout also re-checks the session
  server-side as defense in depth.
- All data access is enforced by **Row Level Security** in Postgres, not by
  application code. Even if a request somehow reached a Server Action
  without a session, Supabase would reject the write.
- The service role key never ships to the browser — the file that uses it
  (`lib/supabase/server-admin.ts`) imports the `server-only` package, which
  makes Next.js fail the build if it's ever imported into a Client
  Component.
- The public appointment/contact forms use the anon key and can only
  `INSERT`, never read existing records — enforced by the RLS policies in
  `0002_policies.sql`.

---

## 9. What was NOT changed

Per the project requirements, the public site's homepage, navigation,
footer, design tokens, typography, animations, responsiveness, and SEO
metadata were preserved exactly as in the original Vite project. The admin
dashboard is fully namespaced under `/admin`, uses its own color tokens and
a scoped dark-mode variant that never touches the public site's markup or
styling.


## Production connection with the public React website

1. Run migrations `0001_schema.sql`, `0002_policies.sql`, `0003_seed_demo_data.sql` only if you want demo data, then `0004_admin_security.sql`.
2. In Supabase, mark the first real admin user with `app_metadata.role = "admin"` (SQL example is included at the end of `0004_admin_security.sql`).
3. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and the server-only `SUPABASE_SERVICE_ROLE_KEY` in Vercel.
4. The public Vite website uses the same Supabase project and inserts consultation requests into `appointments`. Its `.env.example` documents the two public `VITE_` variables.
5. Only users whose Auth `app_metadata.role` is `admin` can read or manage appointments, messages, services, team members, or clinic settings.

Never put `SUPABASE_SERVICE_ROLE_KEY` in the public website or any `VITE_*` variable.
