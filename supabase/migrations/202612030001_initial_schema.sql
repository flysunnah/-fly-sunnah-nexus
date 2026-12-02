create extension if not exists pgcrypto;
create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(), name text not null check (char_length(name) between 2 and 100), service text not null check (char_length(service) between 2 and 80), consent boolean not null check (consent = true), consented_at timestamptz not null, source text not null default 'website', created_at timestamptz not null default now()
);
create table if not exists public.cases (
 id uuid primary key default gen_random_uuid(), reference text generated always as ('FS-' || upper(substr(replace(id::text,'-',''),1,10))) stored, name text not null check (char_length(name) between 2 and 100), service text not null check (char_length(service) between 2 and 80), stage text not null default 'new' check (stage in ('new','review','in-progress','awaiting-client','completed')), created_by uuid not null references auth.users(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists cases_created_at_idx on public.cases(created_at desc);
create index if not exists leads_created_at_idx on public.leads(created_at desc);
alter table public.leads enable row level security;
alter table public.cases enable row level security;
revoke all on public.leads from anon, authenticated;
revoke all on public.cases from anon, authenticated;
-- Serverless API uses the service role only after validating user identity and app_metadata.role.
-- Never expose SUPABASE_SERVICE_ROLE_KEY to browser code.
