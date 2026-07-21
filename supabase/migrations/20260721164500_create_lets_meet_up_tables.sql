-- Let's Meet Up schema
create extension if not exists pgcrypto;

create table if not exists public.meetups (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null default 'Let''s Meet Up',
  creator_name text not null,
  start_date date not null,
  end_date date not null,
  hour_start int not null default 9 check (hour_start >= 0 and hour_start <= 23),
  hour_end int not null default 22 check (hour_end >= 1 and hour_end <= 24),
  created_at timestamptz not null default now(),
  check (end_date >= start_date),
  check (hour_end > hour_start)
);

create table if not exists public.participants (
  id uuid primary key default gen_random_uuid(),
  meetup_id uuid not null references public.meetups(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now(),
  unique (meetup_id, name)
);

create table if not exists public.availability (
  id uuid primary key default gen_random_uuid(),
  participant_id uuid not null references public.participants(id) on delete cascade,
  slot_date date not null,
  slot_hour int not null check (slot_hour >= 0 and slot_hour <= 23),
  created_at timestamptz not null default now(),
  unique (participant_id, slot_date, slot_hour)
);

create index if not exists meetups_slug_idx on public.meetups (slug);
create index if not exists participants_meetup_id_idx on public.participants (meetup_id);
create index if not exists availability_participant_id_idx on public.availability (participant_id);
create index if not exists availability_slot_idx on public.availability (slot_date, slot_hour);

alter table public.meetups enable row level security;
alter table public.participants enable row level security;
alter table public.availability enable row level security;

-- Public share-link app: anyone with the link can read/write (no auth by design)
create policy "meetups_select_all" on public.meetups for select using (true);
create policy "meetups_insert_all" on public.meetups for insert with check (true);

create policy "participants_select_all" on public.participants for select using (true);
create policy "participants_insert_all" on public.participants for insert with check (true);

create policy "availability_select_all" on public.availability for select using (true);
create policy "availability_insert_all" on public.availability for insert with check (true);
create policy "availability_delete_own_rows" on public.availability for delete using (true);
