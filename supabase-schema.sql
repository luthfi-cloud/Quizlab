-- Jalankan melalui Supabase SQL Editor.
-- Gunakan anon/publishable key pada aplikasi frontend, bukan service_role key.

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Pelajar',
  avatar text not null default '🦊',
  level integer not null default 1 check (level >= 1),
  xp integer not null default 0 check (xp >= 0),
  coins integer not null default 0 check (coins >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.quiz_history (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  grade integer not null check (grade between 1 and 6),
  subject text not null,
  quiz_name text not null,
  score integer not null check (score between 0 and 100),
  total integer not null check (total >= 0),
  correct integer not null check (correct >= 0),
  duration integer not null default 0,
  created_at timestamptz not null default now()
);

-- Tabel leaderboard terpisah. Nama tampilan, avatar, level, XP, jumlah kuis,
-- dan saldo koin dapat dibaca pengguna yang sudah login; email tidak dibagikan.
create table if not exists public.leaderboard_entries (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Pelajar',
  avatar text not null default '🦊',
  level integer not null default 1 check (level >= 1),
  xp integer not null default 0 check (xp >= 0),
  coins integer not null default 0 check (coins >= 0),
  quizzes integer not null default 0 check (quizzes >= 0),
  daily_xp integer not null default 0 check (daily_xp >= 0),
  weekly_xp integer not null default 0 check (weekly_xp >= 0),
  season_xp integer not null default 0 check (season_xp >= 0),
  daily_quizzes integer not null default 0 check (daily_quizzes >= 0),
  weekly_quizzes integer not null default 0 check (weekly_quizzes >= 0),
  season_quizzes integer not null default 0 check (season_quizzes >= 0),
  updated_at timestamptz not null default now()
);



alter table public.profiles enable row level security;
alter table public.quiz_history enable row level security;
alter table public.leaderboard_entries enable row level security;
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile" on public.profiles
  for select using (auth.uid() = user_id);
drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = user_id);
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users can read own quiz history" on public.quiz_history;
create policy "Users can read own quiz history" on public.quiz_history
  for select using (auth.uid() = user_id);
drop policy if exists "Users can insert own quiz history" on public.quiz_history;
create policy "Users can insert own quiz history" on public.quiz_history
  for insert with check (auth.uid() = user_id);
drop policy if exists "Users can update own quiz history" on public.quiz_history;
create policy "Users can update own quiz history" on public.quiz_history
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Catatan: leaderboard online dari profiles memerlukan policy SELECT publik.
-- Untuk menjaga privasi, jangan membuka data profil pribadi tanpa desain publik yang disengaja.
-- Aplikasi ini tidak mengaktifkan policy publik tersebut secara otomatis.

-- Pengguna yang sudah login dapat melihat kolom publik semua peserta leaderboard.
drop policy if exists "Authenticated users can read leaderboard" on public.leaderboard_entries;
create policy "Authenticated users can read leaderboard" on public.leaderboard_entries
  for select to authenticated using (true);
drop policy if exists "Users can insert own leaderboard entry" on public.leaderboard_entries;
create policy "Users can insert own leaderboard entry" on public.leaderboard_entries
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can update own leaderboard entry" on public.leaderboard_entries;
create policy "Users can update own leaderboard entry" on public.leaderboard_entries
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
