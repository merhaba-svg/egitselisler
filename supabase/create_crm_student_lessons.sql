-- Run in the Supabase SQL Editor as postgres, in the project used by .env.local.
-- Requires public.crm_students and public.crm_owners from student_crm.sql.
-- Safe to rerun; existing lessons are preserved.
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

alter table public.crm_student_lessons
  add column if not exists lesson_time time not null default '10:00';

create index if not exists crm_student_lessons_student_id_idx
  on public.crm_student_lessons (student_id, lesson_date desc);

alter table public.crm_student_lessons enable row level security;
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.crm_student_lessons to authenticated;

do $$
begin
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
end
$$;

notify pgrst, 'reload schema';
