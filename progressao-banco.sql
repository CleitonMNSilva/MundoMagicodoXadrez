-- Proposta PostgreSQL/Supabase. Não executado. Acesso somente por backend autorizado.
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
