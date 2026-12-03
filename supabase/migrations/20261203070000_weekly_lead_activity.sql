-- Provider adapters write an event only after consent and source verification.
create table public.lead_activity_sources (
  kind text primary key check(kind in ('alert','inbound_text','appointment')),
  tracking_since timestamptz not null
);
create table public.lead_activity (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  kind text not null references public.lead_activity_sources(kind),
  provider_event_id text not null,
  occurred_at timestamptz not null,
  unique(kind,provider_event_id)
);
alter table public.lead_activity_sources enable row level security;
alter table public.lead_activity enable row level security;
revoke all on public.lead_activity,public.lead_activity_sources from anon,authenticated;
grant select on public.lead_activity,public.lead_activity_sources to authenticated;
create policy "Admin activity sources" on public.lead_activity_sources for select to authenticated using(public.has_role(auth.uid(),'admin'));
create policy "Admin lead activity" on public.lead_activity for select to authenticated using(public.has_role(auth.uid(),'admin'));
grant all on public.lead_activity,public.lead_activity_sources to service_role;
create index lead_activity_kind_time on public.lead_activity(kind,occurred_at);
create function public.weekly_lead_activity() returns table(kind text, events bigint)
language sql stable security invoker set search_path = '' as $$
  select s.kind, count(a.id) from public.lead_activity_sources s
  left join public.lead_activity a on a.kind=s.kind and a.occurred_at >= now()-interval '7 days'
  where s.tracking_since <= now()-interval '7 days' group by s.kind
$$;
revoke all on function public.weekly_lead_activity() from public, anon;
grant execute on function public.weekly_lead_activity() to authenticated;

-- Only a verified inbound provider adapter may write these contact-wide stops.
create function public.followup_recipient(channel text, address text) returns text
language sql immutable strict set search_path='' as $
 select case when channel='email' then lower(trim(address))
             when channel='sms' and regexp_replace(address,'[^0-9]','','g') ~ '^1?[0-9]{10}
  channel text not null check(channel in ('email','sms')),
  recipient text not null,
  reason text not null check(reason in ('reply','opt_out')),
  recorded_at timestamptz not null default now(),
  check(recipient<>'' and recipient=public.followup_recipient(channel,recipient)),
  primary key(channel,recipient,reason)
);
alter table public.followup_stops enable row level security;
revoke all on public.followup_stops from anon,authenticated;
grant select,insert on public.followup_stops to service_role;

-- Worker-only read model. Unknown, unconsented, stopped and paused requests are excluded.
create view public.followup_candidates with (security_invoker = true) as
select l.id, l.created_at, c.channel, c.recipient, l.metadata
from public.leads l
cross join lateral (values
 ('email',public.followup_recipient('email',l.email)),('sms',public.followup_recipient('sms',l.phone))
) c(channel,recipient)
where l.source='buyer_request' and c.recipient<>''
and (l.metadata->>'reply_channel'=c.channel or l.metadata->>(c.channel||'_updates')='true')
and not exists (
 select 1 from public.followup_stops s where
 (s.channel='email' and s.recipient=public.followup_recipient('email',l.email) or
  s.channel='sms' and s.recipient=public.followup_recipient('sms',l.phone))
 and (s.reason='reply' or s.channel=c.channel)
);
revoke all on public.followup_candidates from public,anon,authenticated;
grant select on public.followup_candidates to service_role;

             then '+1'||right(regexp_replace(address,'[^0-9]','','g'),10)
             else '' end
$;
create table public.followup_stops (
  channel text not null check(channel in ('email','sms')),
  recipient text not null,
  reason text not null check(reason in ('reply','opt_out')),
  recorded_at timestamptz not null default now(),
  primary key(channel,recipient,reason)
);
alter table public.followup_stops enable row level security;
revoke all on public.followup_stops from anon,authenticated;
grant select,insert on public.followup_stops to service_role;

-- Worker-only read model. Unknown, unconsented, stopped and paused requests are excluded.
create view public.followup_candidates with (security_invoker = true) as
select l.id, l.created_at, c.channel, c.recipient, l.metadata
from public.leads l
cross join lateral (values
 ('email',public.followup_recipient('email',l.email)),('sms',public.followup_recipient('sms',l.phone))
) c(channel,recipient)
where l.source='buyer_request' and c.recipient<>''
and (l.metadata->>'reply_channel'=c.channel or l.metadata->>(c.channel||'_updates')='true')
and not exists (
 select 1 from public.followup_stops s where
 (s.channel='email' and s.recipient=public.followup_recipient('email',l.email) or
  s.channel='sms' and s.recipient=public.followup_recipient('sms',l.phone))
 and (s.reason='reply' or s.channel=c.channel)
);
revoke all on public.followup_candidates from public,anon,authenticated;
grant select on public.followup_candidates to service_role;
