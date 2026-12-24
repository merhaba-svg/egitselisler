-- Run in the Supabase SQL Editor as postgres in the same project as .env.local.
-- Requires public.crm_students and public.crm_owners from student_crm.sql.
-- Safe to run again; existing test results are preserved.
create table if not exists public.crm_career_tests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.crm_students(id) on delete cascade,
  answers jsonb not null check (jsonb_typeof(answers) = 'object'),
  report jsonb not null check (jsonb_typeof(report) = 'object'),
  created_at timestamptz not null default now()
);

create index if not exists crm_career_tests_student_id_idx
  on public.crm_career_tests (student_id, created_at desc);

alter table public.crm_career_tests enable row level security;
grant usage on schema public to authenticated;
grant select, insert on public.crm_career_tests to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_career_tests'
      and policyname = 'Owner manages career tests'
  ) then
    create policy "Owner manages career tests" on public.crm_career_tests
      for select to authenticated
      using (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_career_tests'
      and policyname = 'Owner adds career tests'
  ) then
    create policy "Owner adds career tests" on public.crm_career_tests
      for insert to authenticated
      with check (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;
end
$$;

notify pgrst, 'reload schema';
