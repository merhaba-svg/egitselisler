-- Proposed additive migration. Run in the SAME Supabase project as crm_students,
-- only after reviewing it. Never run with client-side credentials.
-- The existing CRM has one institution-wide role: crm_owners. No coach/student
-- scoped ACL exists; only CRM owners can invoke these functions.
create table if not exists public.crm_initial_interviews (
  student_id uuid primary key references public.crm_students(id) on delete cascade,
  data jsonb not null,
  version uuid not null default gen_random_uuid(),
  updated_at timestamptz not null default now()
);

alter table public.crm_initial_interviews enable row level security;
-- Never expose this private table via PostgREST table endpoints.
revoke all on public.crm_initial_interviews from anon, authenticated, public;

create or replace function public.crm_initial_interview_load(p_student_id uuid)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare v_data jsonb; v_version uuid;
begin
  if (select auth.uid()) is null
     or not exists (select 1 from public.crm_owners where user_id = (select auth.uid()))
     or not exists (select 1 from public.crm_students where id = p_student_id) then
    raise exception 'Access denied' using errcode = '42501';
  end if;
  select data, version into v_data, v_version
    from public.crm_initial_interviews where student_id = p_student_id;
  return jsonb_build_object('data', v_data, 'version', v_version::text);
end;
$$;

create or replace function public.crm_initial_interview_save(
  p_student_id uuid, p_data jsonb, p_expected_version text
)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_key text; v_value jsonb; v_entry jsonb; v_version uuid;
  v_allowed text[] := array[
    'Yüksek gelir','Yaratıcılık','Özgürlük','İş güvencesi',
    'Uluslararası kariyer','İnsanlara yardım','Saygınlık','Kendi işimi kurmak',
    'Sürekli öğrenmek','Esnek çalışma','Seyahat','İnsanlarla iletişim',
    'Bilimsel araştırma','Teknolojiyle çalışmak','Toplumsal fayda','Liderlik',
    'İş–yaşam dengesi','Yeni şeyler üretmek'
  ];
  v_selected text[];
begin
  if (select auth.uid()) is null
     or not exists (select 1 from public.crm_owners where user_id = (select auth.uid()))
     or not exists (select 1 from public.crm_students where id = p_student_id) then
    raise exception 'Access denied' using errcode = '42501';
  end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object'
     or not (p_data ?& array['schemaVersion','fields','careerValues'])
     or p_data->>'schemaVersion' <> '1' or jsonb_typeof(p_data->'schemaVersion') <> 'number'
     or (select count(*) from jsonb_object_keys(p_data)) <> 3
     or jsonb_typeof(p_data->'fields') <> 'object'
     or jsonb_typeof(p_data->'careerValues') <> 'array'
     or pg_catalog.octet_length(p_data::text) > 120000 then
    raise exception 'Invalid interview schema' using errcode = '22023';
  end if;
  if jsonb_array_length(p_data->'careerValues') > 5 then
    raise exception 'Too many career values' using errcode = '22023';
  end if;
  select coalesce(array_agg(value), array[]::text[]) into v_selected
    from jsonb_array_elements_text(p_data->'careerValues') as t(value);
  if exists (select 1 from unnest(v_selected) as t(value) where value <> all(v_allowed))
     or (select count(distinct value) from unnest(v_selected) as t(value)) <> cardinality(v_selected) then
    raise exception 'Invalid career values' using errcode = '22023';
  end if;
  if (select count(*) from jsonb_object_keys(p_data->'fields')) > 250 then
    raise exception 'Too many fields' using errcode = '22023';
  end if;
  for v_key, v_value in select key, value from jsonb_each(p_data->'fields') loop
    if jsonb_typeof(v_value) <> 'string' or length(v_value #>> '{}') > 2000
       or not (
         v_key = any(array['info.date','info.school','info.grade','info.coach','info.participants',
           'extra.date','extra.topic','extra.note'])
         or v_key ~ '^session\.[0-7]\.(status|note)$'
         or v_key ~ '^value\.(rank|reason)\.[1-3]$'
         or v_key ~ '^(2|3|4|5|6|7|8|9|10|11)\.[0-9]{1,2}(\.[0-9]{1,2}(\.(goal|step|date))?)?$'
       ) then
      raise exception 'Invalid interview field' using errcode = '22023';
    end if;
    if v_key = 'info.grade' and v_value #>> '{}' <> ''
       and v_value #>> '{}' <> all(array['5','6','7','8','9','10','11','12']) then
      raise exception 'Invalid grade' using errcode = '22023';
    end if;
    if v_key ~ '^session\.[0-7]\.status$'
       and v_value #>> '{}' <> all(array['','Planlandı','Devam ediyor','Tamamlandı']) then
      raise exception 'Invalid session status' using errcode = '22023';
    end if;
    if v_key ~ '^value\.rank\.[1-3]$' and v_value #>> '{}' <> ''
       and v_value #>> '{}' <> all(v_selected) then
      raise exception 'Invalid value ranking' using errcode = '22023';
    end if;
    if v_key ~ '^9\.1\.[0-9]+$'
       and v_value #>> '{}' <> all(array['','Evet','Hayır','Belirsiz']) then
      raise exception 'Invalid observation selection' using errcode = '22023';
    end if;
    if v_key ~ '^11\.1\.[0-9]+$'
       and v_value #>> '{}' <> all(array['','Alındı','Sonra','Gerek yok']) then
      raise exception 'Invalid document selection' using errcode = '22023';
    end if;
    if v_key ~ '^7\.5\.[0-4]$'
       and v_value #>> '{}' <> all(
         case split_part(v_key, '.', 3)
           when '0' then array['','Tek başıma','Ekip içinde','İkisi de','Kararsızım']
           when '1' then array['','Düzenli rutin','Değişken görevler','İkisi de','Kararsızım']
           when '2' then array['','İnsanlarla','Veri / sistemlerle','İkisi de','Kararsızım']
           when '3' then array['','Ofis / sabit ortam','Hareketli ortam','İkisi de','Kararsızım']
           else array['','Belirli şehir','Uluslararası yaşam','İkisi de','Kararsızım']
         end) then
      raise exception 'Invalid preference selection' using errcode = '22023';
    end if;
  end loop;
  -- The name is supplied by the CRM student record, not by the submitted form.
  if p_data->'fields' ? 'info.name' then
    raise exception 'Student name is read-only' using errcode = '22023';
  end if;
  if p_expected_version is null then
    insert into public.crm_initial_interviews(student_id, data)
      values (p_student_id, p_data)
      on conflict (student_id) do nothing
      returning version into v_version;
  else
    if p_expected_version !~ '^[0-9a-fA-F-]{36}$' then
      raise exception 'Invalid version' using errcode = '22023';
    end if;
    update public.crm_initial_interviews
       set data = p_data, version = gen_random_uuid(), updated_at = now()
     where student_id = p_student_id and version = p_expected_version::uuid
     returning version into v_version;
  end if;
  if v_version is null then
    raise exception 'Interview version conflict' using errcode = 'PT409';
  end if;
  return jsonb_build_object('version', v_version::text);
end;
$$;

revoke all on function public.crm_initial_interview_load(uuid) from public, anon;
revoke all on function public.crm_initial_interview_save(uuid,jsonb,text) from public, anon;
grant execute on function public.crm_initial_interview_load(uuid) to authenticated;
grant execute on function public.crm_initial_interview_save(uuid,jsonb,text) to authenticated;
notify pgrst, 'reload schema';
