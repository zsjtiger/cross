-- CrossNow Demo & Consultation Requests Table
-- Run once inside Supabase Dashboard -> SQL Editor

create table if not exists public.demo_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  company text not null check (char_length(trim(company)) between 1 and 200),
  contact text not null check (char_length(trim(contact)) between 1 and 160),
  topic text not null check (char_length(trim(topic)) between 1 and 200),
  notes text not null default '' check (char_length(notes) <= 2000),
  source text not null check (source in ('consult_modal', 'contact_page', 'auth_register')),
  page_path text not null default '' check (char_length(page_path) <= 300),
  language text not null default 'zh' check (language in ('zh', 'en')),
  created_at timestamptz not null default now()
);

alter table public.demo_requests enable row level security;

-- Allow anonymous website visitors to insert new demo requests only.
-- NOTE: No SELECT policy is granted to anon/authenticated so customer leads remain private
-- and only visible in Supabase Dashboard or via service_role.
drop policy if exists "Allow anonymous insert on demo_requests" on public.demo_requests;
create policy "Allow anonymous insert on demo_requests"
  on public.demo_requests
  for insert
  to anon, authenticated
  with check (true);
