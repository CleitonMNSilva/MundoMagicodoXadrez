-- Mundo Mágico do Xadrez, central v93. Aplicar em projeto Supabase dedicado.
-- Nenhuma estatística até ativação explícita do administrador. Nunca publicar service_role.
begin;
create schema if not exists mmx_management;
revoke all on schema mmx_management from public, anon, authenticated;
create table if not exists mmx_management.settings(singleton boolean primary key default true check(singleton), collection_enabled boolean not null default false);
insert into mmx_management.settings(singleton) values(true) on conflict do nothing;
create table if not exists mmx_management.admins(user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists mmx_management.presence(
 token uuid primary key, last_seen timestamptz not null default now(),
 last_section text, last_view timestamptz, rated boolean not null default false, installed boolean not null default false
);
create index if not exists mmx_presence_seen on mmx_management.presence(last_seen);
create table if not exists mmx_management.daily(
 day date not null, metric text not null check(metric in ('sessions','views','installs','ratings','topics')),
 key text not null, n bigint not null default 0 check(n>=0),
 primary key(day,metric,key)
);
create table if not exists mmx_management.ledger(
 id bigint generated always as identity primary key, day date not null,
 kind text not null check(kind in ('receita','despesa')),
 category text not null check(category in ('assinaturas','escolas','patrocinio','hospedagem','desenvolvimento','taxas','outros')),
 cents bigint not null check(cents between 1 and 100000000), created_at timestamptz not null default now()
);
alter table mmx_management.settings enable row level security;
alter table mmx_management.admins enable row level security;
alter table mmx_management.presence enable row level security;
alter table mmx_management.daily enable row level security;
alter table mmx_management.ledger enable row level security;
revoke all on all tables in schema mmx_management from public, anon, authenticated;
revoke all on all sequences in schema mmx_management from public, anon, authenticated;
create or replace function mmx_management.cleanup() returns void
language sql security definer set search_path='' as $$
 delete from mmx_management.presence where last_seen < now()-interval '30 minutes';
 delete from mmx_management.daily where day < (now() at time zone 'America/Sao_Paulo')::date-89;
$$;
create or replace function mmx_management.incr(p_metric text,p_key text) returns void
language sql security definer set search_path='' as $$
 insert into mmx_management.daily(day,metric,key,n) values((now() at time zone 'America/Sao_Paulo')::date,p_metric,p_key,1)
 on conflict(day,metric,key) do update set n=mmx_management.daily.n+1;
$$;
create or replace function mmx_management.require_admin() returns void
language plpgsql security definer set search_path='' as $$
begin
 if coalesce(auth.jwt()->>'aal','') <> 'aal2' or auth.uid() is null or not exists(select 1 from mmx_management.admins where user_id=auth.uid()) then
  raise exception 'Access denied' using errcode='42501';
 end if;
end;$$;
revoke execute on all functions in schema mmx_management from public,anon,authenticated;

create or replace function public.mmx_metric_event(p_token uuid,p_event text,p_section text,p_rating integer,p_topic text) returns boolean
language plpgsql security definer set search_path='' as $$
declare item mmx_management.presence%rowtype; inserted integer;
begin
 if p_token is null or p_event is null or p_section is null or p_rating is null or p_topic is null then return false; end if;
 if not exists(select 1 from mmx_management.settings where singleton and collection_enabled) then return false; end if;
 if p_event not in ('view','heartbeat','install','feedback','stop') or p_section not in ('inicio','jogar','arena','escola','jornada','quiz','aventura','matrizes','logica','financas','historias','adultos','passaporte','outros') then return false; end if;
 if p_event='feedback' and (p_rating not between 1 and 5 or p_topic not in ('nenhum','design','som','didatica','navegacao','desempenho','dificuldade')) then return false; end if;
 if p_event='stop' then delete from mmx_management.presence where token=p_token; return true;end if;
 perform mmx_management.cleanup();
 insert into mmx_management.presence(token) values(p_token) on conflict do nothing;
 get diagnostics inserted = row_count;
 if inserted=1 then perform mmx_management.incr('sessions','all');end if;
 select * into item from mmx_management.presence where token=p_token for update;
 if not found then return false; end if;
 update mmx_management.presence set last_seen=now() where token=p_token;
 if p_event='view' then
  if item.last_section is distinct from p_section and (item.last_view is null or item.last_view <= now()-interval '1 second') then
   perform mmx_management.incr('views',p_section);
   update mmx_management.presence set last_section=p_section,last_view=now() where token=p_token;
  end if;
 elsif p_event='install' then
  if item.installed then return false;end if;
  perform mmx_management.incr('installs','all');
  update mmx_management.presence set installed=true where token=p_token;
 elsif p_event='feedback' then
  if item.rated then return false;end if;
  perform mmx_management.incr('ratings',p_rating::text);
  perform mmx_management.incr('topics',p_topic);
  perform mmx_management.incr('ratings','area:'||p_section||':'||p_rating::text);
  update mmx_management.presence set rated=true where token=p_token;
 end if;
 return true;
end;$$;
revoke execute on function public.mmx_metric_event(uuid,text,text,integer,text) from public,anon,authenticated;
grant execute on function public.mmx_metric_event(uuid,text,text,integer,text) to anon;

create or replace function public.mmx_admin_summary(p_days integer) returns jsonb
language plpgsql security definer set search_path='' as $$
declare since date; today date;
begin
 perform mmx_management.require_admin();
 if p_days is null or p_days not in (7,30,90) then raise exception 'Invalid period';end if;
 perform mmx_management.cleanup();
 today=(now() at time zone 'America/Sao_Paulo')::date;since=today-(p_days-1);
 return jsonb_build_object(
 'sessions',coalesce((select sum(n) from mmx_management.daily where day between since and today and metric='sessions'),0),
 'online',(select count(*) from mmx_management.presence where last_seen>=now()-interval '5 minutes'),
 'installs',coalesce((select sum(n) from mmx_management.daily where day between since and today and metric='installs'),0),
 'ratings',coalesce((select sum(n) from mmx_management.daily where day between since and today and metric='ratings' and key in ('1','2','3','4','5')),0),
 'average',coalesce((select sum(n*key::integer)::numeric/nullif(sum(n),0) from mmx_management.daily where day between since and today and metric='ratings' and key in ('1','2','3','4','5')),0),
 'sections',coalesce((select jsonb_agg(to_jsonb(t) order by t.n desc) from (select key,sum(n) as n from mmx_management.daily where metric='views' and day between since and today group by key)t),'[]'::jsonb),
 'topics',coalesce((select jsonb_agg(to_jsonb(t) order by t.n desc) from (select key,sum(n) as n from mmx_management.daily where metric='topics' and day between since and today group by key)t),'[]'::jsonb),
 'rating_sections',coalesce((select jsonb_agg(to_jsonb(t) order by t.n desc) from (select split_part(key,':',2) as key,sum(n) as n from mmx_management.daily where metric='ratings' and key like 'area:%' and day between since and today group by split_part(key,':',2))t),'[]'::jsonb),
 'daily',coalesce((select jsonb_agg(to_jsonb(t) order by t.key) from (select day::text as key,sum(n) as n from mmx_management.daily where metric='sessions' and day between since and today group by day)t),'[]'::jsonb),
 'revenue',coalesce((select sum(cents) from mmx_management.ledger where kind='receita' and day between since and today),0),
 'expenses',coalesce((select sum(cents) from mmx_management.ledger where kind='despesa' and day between since and today),0),
 'ledger',coalesce((select jsonb_agg(to_jsonb(t) order by t.day desc,t.id desc) from (select id,day,kind,category,cents from mmx_management.ledger where day between since and today order by day desc,id desc limit 50)t),'[]'::jsonb)
 );
end;$$;
revoke execute on function public.mmx_admin_summary(integer) from public,anon,authenticated;
grant execute on function public.mmx_admin_summary(integer) to authenticated;
create or replace function public.mmx_admin_ledger_add(p_day date,p_kind text,p_category text,p_cents bigint) returns boolean
language plpgsql security definer set search_path='' as $$
begin
 perform mmx_management.require_admin();
 if p_day is null or p_day>(now() at time zone 'America/Sao_Paulo')::date then raise exception 'Invalid date';end if;
 insert into mmx_management.ledger(day,kind,category,cents) values(p_day,p_kind,p_category,p_cents);
 return true;
end;$$;
revoke execute on function public.mmx_admin_ledger_add(date,text,text,bigint) from public,anon,authenticated;
grant execute on function public.mmx_admin_ledger_add(date,text,text,bigint) to authenticated;
commit;
-- Provisionamento privado: criar conta adulta em Auth (desabilitar cadastro público);
-- INSERT INTO mmx_management.admins(user_id) VALUES ('UUID_REAL_DO_ADMIN');
-- Agendar mmx_management.cleanup() a cada 10 min com pg_cron usando papel administrativo.
-- NÃO ativar sem validação: UPDATE mmx_management.settings SET collection_enabled=true WHERE singleton;
