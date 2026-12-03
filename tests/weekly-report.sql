-- Run only on the disposable CI Postgres service.
create role anon;
create role authenticated;
create role service_role bypassrls;
create schema auth;
create function auth.uid() returns uuid language sql as $$select nullif(current_setting('app.test_uid',true),'')::uuid$$;
create function public.has_role(uuid,text) returns boolean language sql as $$select $1='00000000-0000-4000-8000-000000000001'::uuid and $2='admin'$$;
create table public.leads(id uuid primary key,created_at timestamptz default now(),email text,phone text,source text,metadata jsonb);
\ir ../supabase/migrations/20261203070000_weekly_lead_activity.sql
insert into public.leads(id,email,phone,source,metadata) values('00000000-0000-4000-8000-000000000002','buyer@example.invalid','(202) 555-0104','buyer_request','{"reply_channel":"email","sms_updates":true}');
insert into public.lead_activity_sources values ('appointment',now()-interval '8 days'),('alert',now());
insert into public.lead_activity(kind,provider_event_id,occurred_at)values('appointment','test-only',now());
do $$begin
 if (select count(*) from public.followup_candidates)<>2 then raise exception 'consent routes';end if;
 insert into public.followup_stops(channel,recipient,reason) values('sms','+12025550104','opt_out');
 if (select count(*) from public.followup_candidates)<>1 then raise exception 'sms stop';end if;
 insert into public.followup_stops(channel,recipient,reason) values('email','buyer@example.invalid','reply');
 if exists(select from public.followup_candidates) then raise exception 'reply pause';end if;
end$$;
grant usage on schema auth to authenticated;
set role authenticated;
do $$begin
 if exists(select from public.weekly_lead_activity()) then raise exception 'non-admin visibility';end if;
 perform set_config('app.test_uid','00000000-0000-4000-8000-000000000001',false);
 if (select count(*) from public.weekly_lead_activity())<>1 or (select events from public.weekly_lead_activity() where kind='appointment')<>1 then raise exception 'weekly counts';end if;
end$$;
