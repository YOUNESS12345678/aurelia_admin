-- ============================================================================
-- 0004_admin_security.sql
-- Production access control: only users with app_metadata.role = "admin"
-- can read/write private dashboard data. Public visitors can only submit
-- appointment/contact requests and read explicitly public content.
-- ============================================================================

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- appointments
 drop policy if exists "admins can read appointments" on public.appointments;
 drop policy if exists "admins can update appointments" on public.appointments;
 drop policy if exists "admins can delete appointments" on public.appointments;
 drop policy if exists "admins can insert appointments" on public.appointments;
 drop policy if exists "public can insert appointments" on public.appointments;
 create policy "public can insert appointments"
   on public.appointments for insert to anon, authenticated with check (status = 'pending' and source = 'website');
 create policy "admins can read appointments"
   on public.appointments for select to authenticated using (public.is_admin());
 create policy "admins can update appointments"
   on public.appointments for update to authenticated using (public.is_admin()) with check (public.is_admin());
 create policy "admins can delete appointments"
   on public.appointments for delete to authenticated using (public.is_admin());

-- messages
 drop policy if exists "admins can read messages" on public.messages;
 drop policy if exists "admins can update messages" on public.messages;
 drop policy if exists "admins can delete messages" on public.messages;
 drop policy if exists "public can insert messages" on public.messages;
 create policy "public can insert messages"
   on public.messages for insert to anon, authenticated with check (is_read = false);
 create policy "admins can read messages"
   on public.messages for select to authenticated using (public.is_admin());
 create policy "admins can update messages"
   on public.messages for update to authenticated using (public.is_admin()) with check (public.is_admin());
 create policy "admins can delete messages"
   on public.messages for delete to authenticated using (public.is_admin());

-- services
 drop policy if exists "public can read active services" on public.services;
 drop policy if exists "admins can read all services" on public.services;
 drop policy if exists "admins can insert services" on public.services;
 drop policy if exists "admins can update services" on public.services;
 drop policy if exists "admins can delete services" on public.services;
 create policy "public can read active services"
   on public.services for select to anon, authenticated using (is_active = true);
 create policy "admins can read all services"
   on public.services for select to authenticated using (public.is_admin());
 create policy "admins can insert services"
   on public.services for insert to authenticated with check (public.is_admin());
 create policy "admins can update services"
   on public.services for update to authenticated using (public.is_admin()) with check (public.is_admin());
 create policy "admins can delete services"
   on public.services for delete to authenticated using (public.is_admin());

-- team members
 drop policy if exists "public can read active team members" on public.team_members;
 drop policy if exists "admins can read all team members" on public.team_members;
 drop policy if exists "admins can insert team members" on public.team_members;
 drop policy if exists "admins can update team members" on public.team_members;
 drop policy if exists "admins can delete team members" on public.team_members;
 create policy "public can read active team members"
   on public.team_members for select to anon, authenticated using (is_active = true);
 create policy "admins can read all team members"
   on public.team_members for select to authenticated using (public.is_admin());
 create policy "admins can insert team members"
   on public.team_members for insert to authenticated with check (public.is_admin());
 create policy "admins can update team members"
   on public.team_members for update to authenticated using (public.is_admin()) with check (public.is_admin());
 create policy "admins can delete team members"
   on public.team_members for delete to authenticated using (public.is_admin());

-- clinic settings
 drop policy if exists "public can read clinic settings" on public.clinic_settings;
 drop policy if exists "admins can update clinic settings" on public.clinic_settings;
 create policy "public can read clinic settings"
   on public.clinic_settings for select to anon, authenticated using (true);
 create policy "admins can update clinic settings"
   on public.clinic_settings for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- profiles: each admin can read/update only their own profile
 drop policy if exists "users can read own profile" on public.profiles;
 drop policy if exists "users can update own profile" on public.profiles;
 create policy "users can read own profile"
   on public.profiles for select to authenticated using (id = auth.uid() and public.is_admin());
 create policy "users can update own profile"
   on public.profiles for update to authenticated using (id = auth.uid() and public.is_admin()) with check (id = auth.uid());

-- IMPORTANT: after applying this migration, mark the first real admin account:
-- update auth.users
-- set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
-- where email = 'YOUR-ADMIN-EMAIL@example.com';
