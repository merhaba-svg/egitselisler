-- Run this in the Supabase SQL editor. Create your user in Authentication >
-- Users first; after running this script, grant access with:
-- insert into public.crm_owners (user_id) values ('YOUR_AUTH_USER_UUID');
-- Disable public sign-ups in Authentication > Providers > Email.

create table if not exists public.crm_owners (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create table if not exists public.crm_students (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  grade text not null default '' check (grade in ('', '8', '9', '10', '11', '12')),
  phone text not null default '',
  email text not null default '',
  parent_first_name text not null default '',
  parent_last_name text not null default '',
  parent_phone text not null default '',
  parent_email text not null default '',
  services text[] not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.crm_students
  add column if not exists grade text not null default '';

create table if not exists public.crm_student_roadmap_steps (
  student_id uuid not null references public.crm_students(id) on delete cascade,
  step_id text not null check (step_id ~ '^(8|9|10|11|12)-[1-5]$'),
  completed_at timestamptz not null default now(),
  primary key (student_id, step_id)
);

create table if not exists public.crm_student_notes (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.crm_students(id) on delete cascade,
  content text not null check (length(trim(content)) > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.crm_student_lessons (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.crm_students(id) on delete cascade,
  lesson_date date not null,
  lesson_time time not null default '10:00',
  title text not null default 'Ders',
  status text not null default 'Planlandı'
    check (status in ('Planlandı', 'Tamamlandı', 'Gelmedi', 'Ertelendi')),
  postponed_to date,
  created_at timestamptz not null default now(),
  constraint crm_student_lessons_postponed_check
    check (status <> 'Ertelendi' or postponed_to is not null)
);

-- Existing installations may already have the lesson table.
alter table public.crm_student_lessons
  add column if not exists lesson_time time not null default '10:00';

create table if not exists public.crm_student_charges (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.crm_students(id) on delete cascade,
  description text not null,
  amount numeric(12, 2) not null check (amount > 0),
  charge_date date not null,
  created_at timestamptz not null default now()
);

create table if not exists public.crm_student_payments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.crm_students(id) on delete cascade,
  amount numeric(12, 2) not null check (amount > 0),
  payment_method text not null,
  payment_date date not null,
  created_at timestamptz not null default now()
);

create table if not exists public.crm_services (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (length(trim(name)) > 0),
  description text not null default '',
  price numeric(12, 2) not null default 0 check (price >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.crm_career_tests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.crm_students(id) on delete cascade,
  answers jsonb not null check (jsonb_typeof(answers) = 'object'),
  report jsonb not null check (jsonb_typeof(report) = 'object'),
  created_at timestamptz not null default now()
);

-- Public submissions can only be inserted anonymously; only the CRM owner
-- can read the contact details, answers, and generated reports.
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

create index if not exists crm_student_notes_student_id_idx
  on public.crm_student_notes (student_id, created_at desc);
create index if not exists crm_student_lessons_student_id_idx
  on public.crm_student_lessons (student_id, lesson_date desc);
create index if not exists crm_student_charges_student_id_idx
  on public.crm_student_charges (student_id, charge_date desc);
create index if not exists crm_student_payments_student_id_idx
  on public.crm_student_payments (student_id, payment_date desc);
create index if not exists crm_career_tests_student_id_idx
  on public.crm_career_tests (student_id, created_at desc);
create index if not exists crm_public_career_tests_created_at_idx
  on public.crm_public_career_tests (created_at desc);

alter table public.crm_owners enable row level security;
alter table public.crm_students enable row level security;
alter table public.crm_student_roadmap_steps enable row level security;
alter table public.crm_student_notes enable row level security;
alter table public.crm_student_lessons enable row level security;
alter table public.crm_student_charges enable row level security;
alter table public.crm_student_payments enable row level security;
alter table public.crm_services enable row level security;
alter table public.crm_career_tests enable row level security;
alter table public.crm_public_career_tests enable row level security;

-- SQL Editor-created tables may need explicit API role privileges in
-- addition to RLS policies. The owner list is never writable via the API.
grant usage on schema public to authenticated;
grant select on public.crm_owners to authenticated;
grant select, insert, update, delete on public.crm_students to authenticated;
grant select, insert, delete on public.crm_student_roadmap_steps to authenticated;
grant select, insert, update, delete on public.crm_student_notes to authenticated;
grant select, insert, update, delete on public.crm_student_lessons to authenticated;
grant select, insert, update, delete on public.crm_student_charges to authenticated;
grant select, insert, update, delete on public.crm_student_payments to authenticated;
grant select, insert, update on public.crm_services to authenticated;
grant select, insert on public.crm_career_tests to authenticated;
grant usage on schema public to anon;
grant insert on public.crm_public_career_tests to anon;
grant insert on public.crm_public_career_tests to authenticated;
grant select on public.crm_public_career_tests to authenticated;

-- No public INSERT/UPDATE/DELETE policy for the owner allowlist.
-- Only create missing policies so this script can safely be run again.
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_student_roadmap_steps'
      and policyname = 'Owner manages student roadmap'
  ) then
    create policy "Owner manages student roadmap" on public.crm_student_roadmap_steps
      for all to authenticated
      using (exists (select 1 from public.crm_owners where user_id = (select auth.uid())))
      with check (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_owners'
      and policyname = 'Owner can check own access'
  ) then
    create policy "Owner can check own access" on public.crm_owners
      for select to authenticated using (user_id = (select auth.uid()));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_students'
      and policyname = 'Owner manages students'
  ) then
    create policy "Owner manages students" on public.crm_students
      for all to authenticated
      using (exists (select 1 from public.crm_owners where user_id = (select auth.uid())))
      with check (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_student_notes'
      and policyname = 'Owner manages notes'
  ) then
    create policy "Owner manages notes" on public.crm_student_notes
      for all to authenticated
      using (exists (select 1 from public.crm_owners where user_id = (select auth.uid())))
      with check (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_student_lessons'
      and policyname = 'Owner manages lessons'
  ) then
    create policy "Owner manages lessons" on public.crm_student_lessons
      for all to authenticated
      using (exists (select 1 from public.crm_owners where user_id = (select auth.uid())))
      with check (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_student_charges'
      and policyname = 'Owner manages charges'
  ) then
    create policy "Owner manages charges" on public.crm_student_charges
      for all to authenticated
      using (exists (select 1 from public.crm_owners where user_id = (select auth.uid())))
      with check (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_student_payments'
      and policyname = 'Owner manages payments'
  ) then
    create policy "Owner manages payments" on public.crm_student_payments
      for all to authenticated
      using (exists (select 1 from public.crm_owners where user_id = (select auth.uid())))
      with check (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_services'
      and policyname = 'Owner manages services'
  ) then
    create policy "Owner manages services" on public.crm_services
      for all to authenticated
      using (exists (select 1 from public.crm_owners where user_id = (select auth.uid())))
      with check (exists (select 1 from public.crm_owners where user_id = (select auth.uid())));
  end if;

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
