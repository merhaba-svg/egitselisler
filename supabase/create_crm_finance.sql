-- Run in the SQL Editor of the SAME Supabase project used by the CRM
-- (VITE_SUPABASE_URL). This only adds missing finance tables and access rules;
-- it does not delete or change existing students, charges, or payments.

begin;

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

create index if not exists crm_student_charges_student_id_idx
  on public.crm_student_charges (student_id, charge_date desc);
create index if not exists crm_student_payments_student_id_idx
  on public.crm_student_payments (student_id, payment_date desc);

alter table public.crm_student_charges enable row level security;
alter table public.crm_student_payments enable row level security;

revoke all on public.crm_student_charges, public.crm_student_payments from anon, public;
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.crm_student_charges, public.crm_student_payments to authenticated;

do $$
begin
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
end
$$;

commit;

-- Make the new tables visible to the REST API without waiting for cache refresh.
notify pgrst, 'reload schema';
