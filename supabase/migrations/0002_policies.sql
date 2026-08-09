-- ============================================================================
-- 0002_policies.sql
-- Row Level Security. Model used throughout this project:
--   - Any row in auth.users is an admin (this is a single-clinic dashboard;
--     you only create an account for staff you trust with admin access).
--   - The public website uses the ANON key and can only INSERT into
--     appointments/messages (booking + contact forms), and SELECT the
--     public-facing content tables (services, team_members, clinic_settings).
--   - The admin dashboard uses the authenticated session and gets full
--     read/write access to everything.
-- ============================================================================

alter table public.appointments enable row level security;
alter table public.messages enable row level security;
alter table public.services enable row level security;
alter table public.team_members enable row level security;
alter table public.clinic_settings enable row level security;
alter table public.profiles enable row level security;

-- ---------------------------------------------------------------------------
-- appointments: anyone can submit a booking request; only admins can read,
-- update (change status), or delete.
-- ---------------------------------------------------------------------------
drop policy if exists "public can insert appointments" on public.appointments;
create policy "public can insert appointments"
  on public.appointments for insert
  to anon, authenticated
  with check (true);

drop policy if exists "admins can read appointments" on public.appointments;
create policy "admins can read appointments"
  on public.appointments for select
  to authenticated
  using (true);

drop policy if exists "admins can update appointments" on public.appointments;
create policy "admins can update appointments"
  on public.appointments for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "admins can delete appointments" on public.appointments;
create policy "admins can delete appointments"
  on public.appointments for delete
  to authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- messages: anyone can submit a contact message; only admins can read,
-- update (mark as read), or delete.
-- ---------------------------------------------------------------------------
drop policy if exists "public can insert messages" on public.messages;
create policy "public can insert messages"
  on public.messages for insert
  to anon, authenticated
  with check (true);

drop policy if exists "admins can read messages" on public.messages;
create policy "admins can read messages"
  on public.messages for select
  to authenticated
  using (true);

drop policy if exists "admins can update messages" on public.messages;
create policy "admins can update messages"
  on public.messages for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "admins can delete messages" on public.messages;
create policy "admins can delete messages"
  on public.messages for delete
  to authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- services: publicly readable (active ones), fully manageable by admins.
-- ---------------------------------------------------------------------------
drop policy if exists "public can read active services" on public.services;
create policy "public can read active services"
  on public.services for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "admins can read all services" on public.services;
create policy "admins can read all services"
  on public.services for select
  to authenticated
  using (true);

drop policy if exists "admins can insert services" on public.services;
create policy "admins can insert services"
  on public.services for insert
  to authenticated
  with check (true);

drop policy if exists "admins can update services" on public.services;
create policy "admins can update services"
  on public.services for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "admins can delete services" on public.services;
create policy "admins can delete services"
  on public.services for delete
  to authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- team_members: publicly readable (active ones), fully manageable by admins.
-- ---------------------------------------------------------------------------
drop policy if exists "public can read active team members" on public.team_members;
create policy "public can read active team members"
  on public.team_members for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "admins can read all team members" on public.team_members;
create policy "admins can read all team members"
  on public.team_members for select
  to authenticated
  using (true);

drop policy if exists "admins can insert team members" on public.team_members;
create policy "admins can insert team members"
  on public.team_members for insert
  to authenticated
  with check (true);

drop policy if exists "admins can update team members" on public.team_members;
create policy "admins can update team members"
  on public.team_members for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "admins can delete team members" on public.team_members;
create policy "admins can delete team members"
  on public.team_members for delete
  to authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- clinic_settings: publicly readable (so the public site can reflect
-- hours/address/phone), only admins can update. Single row -- no insert/delete.
-- ---------------------------------------------------------------------------
drop policy if exists "public can read clinic settings" on public.clinic_settings;
create policy "public can read clinic settings"
  on public.clinic_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "admins can update clinic settings" on public.clinic_settings;
create policy "admins can update clinic settings"
  on public.clinic_settings for update
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------------
-- profiles: admins can read/update their own profile only.
-- ---------------------------------------------------------------------------
drop policy if exists "users can read own profile" on public.profiles;
create policy "users can read own profile"
  on public.profiles for select
  to authenticated
  using (id = auth.uid());

drop policy if exists "users can update own profile" on public.profiles;
create policy "users can update own profile"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());
