-- CRM kurulumu (student_crm.sql ve crm_owners) tamamlandıktan sonra,
-- aynı Supabase projesinin SQL Editor'ında postgres rolüyle çalıştırın.
-- Mevcut öğrenci kayıtlarını ve ilerlemelerini silmez.
alter table public.crm_students
  add column if not exists grade text not null default '';

create table if not exists public.crm_student_roadmap_steps (
  student_id uuid not null references public.crm_students(id) on delete cascade,
  step_id text not null check (step_id ~ '^(8|9|10|11|12)-[1-5]$'),
  completed_at timestamptz not null default now(),
  primary key (student_id, step_id)
);

alter table public.crm_student_roadmap_steps enable row level security;
grant select, insert, delete on public.crm_student_roadmap_steps to authenticated;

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
end
$$;

notify pgrst, 'reload schema';
