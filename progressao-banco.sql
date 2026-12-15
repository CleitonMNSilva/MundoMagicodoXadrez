-- Proposta PostgreSQL/Supabase. Não executado. Acesso somente por backend autorizado.
begin;
create table player_profile (
 id uuid primary key references auth.users(id) on delete cascade,
 alias text not null check(alias ~ '^(Peão|Cavalo|Torre|Bispo|Rei|Estrela) [0-9]{4,8}$'),
 avatar text not null check(avatar in ('peao','cavalo','torre','bispo','rei','rainha')),
 ranking_opt_in boolean not null default false,
 created_at timestamptz not null default now()
);
create table stage_catalog (
 id integer primary key check(id between 1 and 1000),
 title text not null,
 published boolean not null default false
);
create table stage_completion (
 player_id uuid references player_profile(id) on delete cascade,
 stage_id integer references stage_catalog(id),
 stars integer not null check(stars between 1 and 3),
 completed_at timestamptz not null default now(),
 primary key(player_id,stage_id)
);
create table xp_event (
 player_id uuid references player_profile(id) on delete cascade,
 event_key text not null,
 xp integer not null check(xp between 1 and 500),
 earned_at timestamptz not null default now(),
 primary key(player_id,event_key)
);
alter table player_profile enable row level security;
alter table stage_catalog enable row level security;
alter table stage_completion enable row level security;
alter table xp_event enable row level security;
-- Default deny: no client write or public read policies.
-- Backend must authenticate, verify guardian authorization where applicable,
-- validate answers and prerequisites, and award XP atomically and idempotently.
-- Never expose service credentials to browser. Ranking endpoint returns only
-- generated aliases, avatars and aggregate scores for opted-in profiles.

-- Extensão para teste em PostgreSQL. Homologação: somente com perfis fictícios.
-- O backend autenticado determina player_id a partir da sessão, não do corpo
-- enviado pelo navegador. A autorização de ranking nunca vem da criança sozinha.
alter table public.player_profile
  add column ranking_authorized boolean not null default false,
  add constraint ranking_requires_authorization check (not ranking_opt_in or ranking_authorized),
  add constraint player_alias_unique unique(alias);

create schema if not exists jornada_privada;
revoke all on schema jornada_privada from public, anon, authenticated;
create table jornada_privada.respostas (
  stage_id integer primary key references public.stage_catalog(id) on delete cascade,
  casa text not null check (casa ~ '^[a-h][1-8]$')
);
alter table jornada_privada.respostas enable row level security;
revoke all on all tables in schema jornada_privada from public, anon, authenticated;
revoke all on public.player_profile, public.stage_catalog, public.stage_completion, public.xp_event from public, anon, authenticated;

-- Guarda a primeira conquista e o XP na mesma transação, sem premiar repetição.
-- Na prévia, as respostas são visíveis no JS por ser um treino local. Para o
-- ranking real, servir variações do desafio via servidor, sem expor a solução.
create function public.registrar_fase_validada(p_player uuid, p_stage integer, p_casa text)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_next integer;
begin
  perform 1 from public.player_profile where id=p_player for update;
  if not found then return 'sem_perfil'; end if;
  if exists (select 1 from public.stage_completion where player_id=p_player and stage_id=p_stage)
    then return 'ja_concluida'; end if;
  select coalesce(max(stage_id),0)+1 into v_next from public.stage_completion where player_id=p_player;
  if p_stage is null or p_stage<>v_next then return 'bloqueada'; end if;
  if not exists (select 1 from public.stage_catalog s join jornada_privada.respostas a on a.stage_id=s.id
                 where s.id=p_stage and s.published and a.casa=p_casa)
    then return 'tente_outra_vez'; end if;
  insert into public.stage_completion(player_id,stage_id,stars) values(p_player,p_stage,1);
  insert into public.xp_event(player_id,event_key,xp) values(p_player,'fase:'||p_stage::text,50);
  return 'concluida';
end
$$;

create function public.resumo_ranking(p_period text)
returns table (apelido text, personagem text, pontos bigint, posicao bigint)
language sql stable security definer set search_path = ''
as $$
  with totais as (
    select p.alias,p.avatar,sum(e.xp)::bigint as total
    from public.player_profile p join public.xp_event e on p.id=e.player_id
    where p.ranking_opt_in and p.ranking_authorized
        and (p_period='geral' or
           (p_period='semanal' and e.earned_at>=date_trunc('week',now(),'America/Sao_Paulo')) or
           (p_period='mensal' and e.earned_at>=date_trunc('month',now(),'America/Sao_Paulo')))
    group by p.alias,p.avatar
  )
  select alias,avatar,total,dense_rank() over(order by total desc)
  from totais order by total desc,alias asc limit 100;
$$;

revoke all on function public.registrar_fase_validada(uuid,integer,text) from public, anon, authenticated;
revoke all on function public.resumo_ranking(text) from public, anon, authenticated;
grant execute on function public.registrar_fase_validada(uuid,integer,text),public.resumo_ranking(text) to service_role;
commit;
