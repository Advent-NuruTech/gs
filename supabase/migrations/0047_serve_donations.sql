create table if not exists public.serve_donations (
  id uuid primary key default gen_random_uuid(),
  donor_name text,
  donor_email text not null,
  amount numeric(16, 2) not null check (amount >= 1),
  currency text not null default 'KES' check (currency = 'KES'),
  paystack_reference text not null unique,
  status text not null default 'pending'
    check (status in ('pending', 'success', 'failed')),
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create index if not exists idx_serve_donations_created
  on public.serve_donations(created_at desc, id desc);
create index if not exists idx_serve_donations_status_created
  on public.serve_donations(status, created_at desc);

alter table public.serve_donations enable row level security;
revoke all on public.serve_donations from anon, authenticated;
grant all on public.serve_donations to service_role;
