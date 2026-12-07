-- Apex Solar — esquema para Supabase (Postgres)
-- Ejecutar en Supabase Dashboard > SQL Editor > New query.

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  is_demo boolean not null default false,
  property_type text not null check (property_type in ('house', 'business', 'industry')),
  city text not null,
  monthly_bill numeric not null default 0,
  budget text not null check (budget in ('under_3000', '3000_7000', '7000_15000', 'over_15000')),
  timeline text not null check (timeline in ('immediate', 'one_to_three_months', 'just_quoting')),
  full_name text not null,
  whatsapp text not null,
  email text not null,
  status text not null default 'pending_review'
    check (status in ('pending_review', 'contacted', 'visit_scheduled', 'discarded')),
  project_code text,
  system_summary text,
  estimated_usd numeric
);

create index if not exists leads_created_at_idx
  on public.leads (created_at desc);

create index if not exists leads_project_code_idx
  on public.leads (project_code);

create index if not exists leads_status_idx
  on public.leads (status);

create table if not exists public.tracking_projects (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  full_name text not null,
  city text not null,
  property_type text not null check (property_type in ('house', 'business', 'industry')),
  system_summary text not null,
  kwp numeric not null,
  stage integer not null default 0 check (stage between 0 and 4),
  estimated_delivery timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  is_demo boolean not null default false
);

create index if not exists tracking_projects_created_at_idx
  on public.tracking_projects (created_at desc);

create table if not exists public.tracking_logs (
  id bigint generated always as identity primary key,
  project_id uuid not null references public.tracking_projects (id) on delete cascade,
  stage integer not null check (stage between 0 and 4),
  note text not null,
  at timestamptz not null default now()
);

create index if not exists tracking_logs_project_at_idx
  on public.tracking_logs (project_id, at asc);

create unique index if not exists tracking_logs_project_stage_at_key
  on public.tracking_logs (project_id, stage, at);

-- Todo el acceso pasa por las API Routes de Next.js con la service role key.
-- No exponemos políticas públicas para evitar lectura/escritura directa desde el navegador.
alter table public.leads enable row level security;
alter table public.tracking_projects enable row level security;
alter table public.tracking_logs enable row level security;
