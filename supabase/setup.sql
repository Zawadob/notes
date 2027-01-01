-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 60),
  body text not null default '' check (char_length(body) <= 200),
  done boolean not null default false,
  created_at timestamptz not null default now()
);

-- Row Level Security: only what the policies below allow is possible
alter table public.notes enable row level security;

-- Demo app with no login: anyone with the site can read, add, tick and delete notes
create policy "anyone can read notes"   on public.notes for select to anon using (true);
create policy "anyone can add notes"    on public.notes for insert to anon with check (true);
create policy "anyone can update notes" on public.notes for update to anon using (true) with check (true);
create policy "anyone can delete notes" on public.notes for delete to anon using (true);

grant select, insert, update, delete on public.notes to anon;

-- Starter notes
insert into public.notes (title, body, done, created_at) values
  ('Learn TanStack Query', 'Server data is a cache, not UI state.', true,  '2026-12-18 09:00:00+00'),
  ('Remove unnecessary effects', 'Derive values during render instead.', false, '2026-12-19 09:00:00+00'),
  ('Write tests with Testing Library', 'Query by role, test behaviour.', false, '2026-12-20 09:00:00+00');
