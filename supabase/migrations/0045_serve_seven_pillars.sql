create table if not exists public.serve_seven_pillars (
  id uuid primary key default gen_random_uuid(),
  pillar_number integer not null unique check (pillar_number > 0),
  title text not null,
  description text not null default '',
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_serve_seven_pillars_published_order
  on public.serve_seven_pillars(published, pillar_number);

drop trigger if exists trg_serve_seven_pillars_updated on public.serve_seven_pillars;
create trigger trg_serve_seven_pillars_updated
  before update on public.serve_seven_pillars
  for each row execute function set_updated_at();

alter table public.serve_seven_pillars enable row level security;
grant select on public.serve_seven_pillars to anon, authenticated;
grant all on public.serve_seven_pillars to service_role;

drop policy if exists "Public can read published SERVE pillars"
  on public.serve_seven_pillars;
create policy "Public can read published SERVE pillars"
  on public.serve_seven_pillars for select to anon, authenticated
  using (published or is_admin());

create table if not exists public.serve_seven_pillars_revisions (
  id boolean primary key default true check (id),
  updated_at timestamptz not null default now()
);

insert into public.serve_seven_pillars_revisions (id) values (true)
on conflict (id) do nothing;

alter table public.serve_seven_pillars_revisions enable row level security;
grant select on public.serve_seven_pillars_revisions to anon, authenticated;
grant all on public.serve_seven_pillars_revisions to service_role;

drop policy if exists "Public can read SERVE pillars revision"
  on public.serve_seven_pillars_revisions;
create policy "Public can read SERVE pillars revision"
  on public.serve_seven_pillars_revisions for select to anon, authenticated
  using (true);

create or replace function public.bump_serve_seven_pillars_revision()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.serve_seven_pillars_revisions (id, updated_at)
  values (true, now())
  on conflict (id) do update set updated_at = excluded.updated_at;
  return null;
end; $$;

drop trigger if exists trg_serve_seven_pillars_revision on public.serve_seven_pillars;
create trigger trg_serve_seven_pillars_revision
  after insert or update or delete on public.serve_seven_pillars
  for each statement execute function public.bump_serve_seven_pillars_revision();

insert into public.serve_seven_pillars (pillar_number, title) values
  (1, 'The Personality of God and Jesus Christ'),
  (2, 'The Faith of Jesus'),
  (3, 'The State of the Dead'),
  (4, 'The Sanctuary Message'),
  (5, 'The Spirit of Prophecy'),
  (6, 'The Commandments of God and the Sabbath'),
  (7, 'The Three Angels'' Messages')
on conflict (pillar_number) do nothing;

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'serve_seven_pillars_revisions'
    ) then
      alter publication supabase_realtime add table public.serve_seven_pillars_revisions;
    end if;
  end if;
end $$;
