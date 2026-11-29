create table if not exists public.serve_team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default '',
  description text not null default '',
  profile_image_url text not null,
  social_links jsonb not null default '{}'::jsonb
    check (jsonb_typeof(social_links) = 'object'),
  sort_order integer not null default 10 check (sort_order >= 0),
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_serve_team_members_published_order
  on public.serve_team_members(published, sort_order, created_at);

drop trigger if exists trg_serve_team_members_updated on public.serve_team_members;
create trigger trg_serve_team_members_updated
  before update on public.serve_team_members
  for each row execute function set_updated_at();

create table if not exists public.serve_team_member_images (
  id uuid primary key default gen_random_uuid(),
  team_member_id uuid not null references public.serve_team_members(id) on delete cascade,
  image_url text not null,
  caption text not null default '',
  sort_order integer not null default 10,
  created_at timestamptz not null default now()
);

create index if not exists idx_serve_team_member_images_order
  on public.serve_team_member_images(team_member_id, sort_order, created_at);

alter table public.serve_team_members enable row level security;
alter table public.serve_team_member_images enable row level security;
grant select on public.serve_team_members, public.serve_team_member_images to anon, authenticated;
grant all on public.serve_team_members, public.serve_team_member_images to service_role;

drop policy if exists "Public can read published SERVE team members"
  on public.serve_team_members;
create policy "Public can read published SERVE team members"
  on public.serve_team_members for select to anon, authenticated
  using (published or is_admin());

drop policy if exists "Public can read images of published SERVE team members"
  on public.serve_team_member_images;
create policy "Public can read images of published SERVE team members"
  on public.serve_team_member_images for select to anon, authenticated
  using (
    exists (
      select 1
      from public.serve_team_members member
      where member.id = team_member_id
        and (member.published or is_admin())
    )
  );

create table if not exists public.serve_team_revisions (
  id boolean primary key default true check (id),
  updated_at timestamptz not null default now()
);

insert into public.serve_team_revisions (id) values (true)
on conflict (id) do nothing;

alter table public.serve_team_revisions enable row level security;
grant select on public.serve_team_revisions to anon, authenticated;
grant all on public.serve_team_revisions to service_role;

drop policy if exists "Public can read SERVE team revision"
  on public.serve_team_revisions;
create policy "Public can read SERVE team revision"
  on public.serve_team_revisions for select to anon, authenticated
  using (true);

create or replace function public.bump_serve_team_revision()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.serve_team_revisions (id, updated_at)
  values (true, now())
  on conflict (id) do update set updated_at = excluded.updated_at;
  return null;
end; $$;

drop trigger if exists trg_serve_team_members_revision on public.serve_team_members;
create trigger trg_serve_team_members_revision
  after insert or update or delete on public.serve_team_members
  for each statement execute function public.bump_serve_team_revision();

drop trigger if exists trg_serve_team_images_revision on public.serve_team_member_images;
create trigger trg_serve_team_images_revision
  after insert or update or delete on public.serve_team_member_images
  for each statement execute function public.bump_serve_team_revision();

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'serve_team_revisions'
    ) then
      alter publication supabase_realtime add table public.serve_team_revisions;
    end if;
  end if;
end $$;
