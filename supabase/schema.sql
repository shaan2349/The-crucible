-- The Crucible: accounts and sync.
-- Run this once in your Supabase project (SQL editor → New query → paste → Run).
-- Each student has one row holding their progress. Row-level security means
-- a signed-in student can only ever read or change their own row.

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

drop policy if exists "read own progress" on public.progress;
create policy "read own progress" on public.progress
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "add own progress" on public.progress;
create policy "add own progress" on public.progress
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "change own progress" on public.progress;
create policy "change own progress" on public.progress
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- "Delete account" in the app: removes the sign-in and, through the cascade,
-- the progress row. It can only ever delete the caller's own account.
create or replace function public.delete_my_account()
returns void
language sql
security definer
set search_path = public
as $$
  delete from auth.users where id = auth.uid();
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
