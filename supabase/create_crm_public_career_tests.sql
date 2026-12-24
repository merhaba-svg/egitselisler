-- Run as postgres in the Supabase SQL Editor for the project in .env.local.
-- Requires crm_owners from student_crm.sql. Safe to rerun; existing data remains.
create table if not exists public.crm_public_career_tests (
  id uuid primary key default gen_random_uuid(),
  student_name text not null check (length(trim(student_name)) between 1 and 150),
  parent_phone text not null check (length(trim(parent_phone)) between 10 and 30),
  student_email text not null default '' check (length(student_email) <= 254),
  class_level text not null default '' check (length(class_level) <= 50),
  school_name text not null default '' check (length(school_name) <= 200),
  answers jsonb not null check (jsonb_typeof(answers) = 'object' and octet_length(answers::text) <= 20000),
  report jsonb not null check (jsonb_typeof(report) = 'object' and octet_length(report::text) <= 50000),
  created_at timestamptz not null default now()
);

create index if not exists crm_public_career_tests_created_at_idx
  on public.crm_public_career_tests (created_at desc);

alter table public.crm_public_career_tests enable row level security;
grant usage on schema public to anon, authenticated;
grant insert on public.crm_public_career_tests to anon;
grant insert on public.crm_public_career_tests to authenticated;
grant select on public.crm_public_career_tests to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_public_career_tests'
      and policyname = 'Public can submit career tests'
  ) then
    create policy "Public can submit career tests" on public.crm_public_career_tests
      for insert to anon with check (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_public_career_tests'
      and policyname = 'Owner reads public career tests'
  ) then
    create policy "Owner reads public career tests" on public.crm_public_career_tests
      for select to authenticated
      using (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_public_career_tests'
      and policyname = 'Owner submits public career tests'
  ) then
    create policy "Owner submits public career tests" on public.crm_public_career_tests
      for insert to authenticated
      with check (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;
end
$$;

notify pgrst, 'reload schema';
