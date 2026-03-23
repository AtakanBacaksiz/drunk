-- Supabase SQL schema for the DRUNK multiplayer game
-- Run this in your Supabase SQL Editor

create table if not exists rooms (
  id uuid default gen_random_uuid() primary key,
  code text not null unique,
  host_name text not null,
  players jsonb not null default '[]'::jsonb,
  status text not null default 'lobby' check (status in ('lobby', 'playing', 'ended')),
  current_turn integer not null default 0,
  current_card jsonb,
  created_at timestamptz default now()
);

-- Enable realtime
alter publication supabase_realtime add table rooms;

-- Auto-cleanup rooms older than 24 hours (optional cron via pg_cron)
-- select cron.schedule('cleanup-rooms', '0 * * * *', $$
--   delete from rooms where created_at < now() - interval '24 hours';
-- $$);

-- RLS policies (allow all for anonymous play)
alter table rooms enable row level security;

create policy "Anyone can read rooms"
  on rooms for select using (true);

create policy "Anyone can insert rooms"
  on rooms for insert with check (true);

create policy "Anyone can update rooms"
  on rooms for update using (true);
