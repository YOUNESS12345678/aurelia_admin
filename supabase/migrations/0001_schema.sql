-- ============================================================================
-- 0001_schema.sql
-- Core schema for the Aurélia Dental Studio admin dashboard.
-- Run this in the Supabase SQL Editor, or via `supabase db push` /
-- `supabase migration up` if you're using the Supabase CLI.
-- ============================================================================

-- Needed for gen_random_uuid()
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Helper: auto-update `updated_at` on every row update
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- appointments
-- Populated by the public "Request a Consultation" form, managed by admins.
-- ----------------------------------------------------------------------------
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  service text not null,
  message text,
  preferred_date date,
  preferred_time text,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  source text not null default 'website',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists appointments_status_idx on public.appointments (status);
create index if not exists appointments_created_at_idx on public.appointments (created_at desc);

drop trigger if exists appointments_set_updated_at on public.appointments;
create trigger appointments_set_updated_at
  before update on public.appointments
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- messages
-- General contact-form / inquiry inbox, separate from booking requests.
-- ----------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists messages_is_read_idx on public.messages (is_read);
create index if not exists messages_created_at_idx on public.messages (created_at desc);

-- ----------------------------------------------------------------------------
-- services
-- Editable list of clinic services, backing the public "Services" section.
-- ----------------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text not null,
  icon text not null default 'Sparkles',
  price_from numeric(10, 2),
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists services_sort_order_idx on public.services (sort_order);

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- team_members
-- Editable clinic staff list, backing the public "Team" section.
-- ----------------------------------------------------------------------------
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  bio text,
  photo_url text,
  credentials text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists team_members_sort_order_idx on public.team_members (sort_order);

drop trigger if exists team_members_set_updated_at on public.team_members;
create trigger team_members_set_updated_at
  before update on public.team_members
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- clinic_settings
-- Single-row key/value-ish settings table (address, hours, phone, etc).
-- ----------------------------------------------------------------------------
create table if not exists public.clinic_settings (
  id boolean primary key default true,
  clinic_name text not null default 'Aurélia Dental Studio',
  phone text not null default '+1 (212) 555-0180',
  whatsapp_link text not null default 'https://wa.me/12125550180',
  email text not null default 'hello@aurelia-dental.example',
  address_line1 text not null default '880 Fifth Avenue, Suite 12A',
  address_line2 text not null default 'New York, NY 10065',
  hours_weekday text not null default '8:00 AM – 6:00 PM',
  hours_saturday text not null default '9:00 AM – 3:00 PM',
  hours_sunday text not null default 'Closed',
  dark_mode_default boolean not null default false,
  updated_at timestamptz not null default now(),

  constraint clinic_settings_singleton check (id)
);

drop trigger if exists clinic_settings_set_updated_at on public.clinic_settings;
create trigger clinic_settings_set_updated_at
  before update on public.clinic_settings
  for each row execute function public.set_updated_at();

-- Seed the single settings row if it doesn't exist yet.
insert into public.clinic_settings (id)
values (true)
on conflict (id) do nothing;

-- ----------------------------------------------------------------------------
-- profiles
-- One row per Supabase Auth admin user. Created automatically on signup.
-- Used only to store display info for the dashboard. Admin access is controlled
-- by Supabase Auth app_metadata.role = 'admin' (see 0004_admin_security.sql).
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
