create schema if not exists private;

create table private.consultation_activity (
  week_start date not null,
  office text not null check (office in ('hamilton', 'jersey_city', 'virtual')),
  source text not null check (source in (
    'google_search', 'google_maps', 'chatgpt', 'gemini', 'claude', 'instagram',
    'other_referral', 'direct_or_unknown'
  )),
  event_type text not null check (event_type in ('call_tap', 'form_received')),
  total bigint not null default 0 check (total >= 0),
  primary key (week_start, office, source, event_type)
);

alter table private.consultation_activity enable row level security;

create function private.increment_consultation_activity(office_name text, source_name text, activity text)
returns void language sql security definer set search_path = '' as $$
  insert into private.consultation_activity as counts (week_start, office, source, event_type, total)
  values (
    date_trunc('week', now() at time zone 'America/New_York')::date,
    office_name,
    case when source_name in (
      'google_search', 'google_maps', 'chatgpt', 'gemini', 'claude', 'instagram', 'other_referral'
    ) then source_name else 'direct_or_unknown' end,
    activity,
    1
  )
  on conflict (week_start, office, source, event_type)
  do update set total = counts.total + 1;
$$;

revoke all on function private.increment_consultation_activity(text, text, text) from public;

create function public.record_office_call_tap(office_name text, source_name text)
returns void language sql security definer set search_path = '' as $$
  select private.increment_consultation_activity(office_name, source_name, 'call_tap')
  where office_name in ('hamilton', 'jersey_city');
$$;

revoke all on function public.record_office_call_tap(text, text) from public;
grant execute on function public.record_office_call_tap(text, text) to anon, authenticated;

create function public.record_consultation_form(office_name text, source_name text)
returns void language sql security definer set search_path = '' as $$
  select private.increment_consultation_activity(office_name, source_name, 'form_received')
  where office_name in ('hamilton', 'virtual');
$$;

revoke all on function public.record_consultation_form(text, text) from public, anon, authenticated;
grant execute on function public.record_consultation_form(text, text) to service_role;
