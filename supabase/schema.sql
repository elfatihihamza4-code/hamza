-- Hanzi Companion learner database foundation.
-- Run only after creating/selecting a Supabase project and reviewing this schema.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_language text not null default 'en' check (preferred_language in ('en', 'ar')),
  curriculum_track text not null default 'hsk3' check (curriculum_track in ('hsk3', 'hsk2')),
  learning_plan text not null default '1-year',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.word_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  word_id text not null,
  state text not null default 'new' check (state in ('new', 'learning', 'familiar', 'mastered')),
  interval_days numeric not null default 0,
  ease numeric not null default 2.5,
  repetitions integer not null default 0 check (repetitions >= 0),
  due_at timestamptz not null default now(),
  last_reviewed_at timestamptz,
  last_rating text check (last_rating in ('again', 'hard', 'good', 'easy')),
  updated_at timestamptz not null default now(),
  primary key (user_id, word_id)
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  skill text not null check (skill in ('vocabulary', 'listening', 'speaking', 'reading', 'writing', 'grammar', 'exam')),
  duration_minutes integer not null default 1 check (duration_minutes between 1 and 600),
  xp_earned integer not null default 0 check (xp_earned >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.story_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  story_id text not null,
  last_sentence integer not null default 0 check (last_sentence >= 0),
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, story_id)
);

create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  completed_at timestamptz not null default now(),
  score integer check (score between 0 and 100),
  primary key (user_id, lesson_id)
);

-- A single JSON snapshot supports safe cross-device progress backup.
-- Detailed event tables above remain available for future analytics.
create table if not exists public.learner_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.word_progress enable row level security;
alter table public.study_sessions enable row level security;
alter table public.story_progress enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.learner_state enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "word_progress_select_own" on public.word_progress;
create policy "word_progress_select_own" on public.word_progress
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "word_progress_insert_own" on public.word_progress;
create policy "word_progress_insert_own" on public.word_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "word_progress_update_own" on public.word_progress;
create policy "word_progress_update_own" on public.word_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists "word_progress_delete_own" on public.word_progress;
create policy "word_progress_delete_own" on public.word_progress
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "study_sessions_select_own" on public.study_sessions;
create policy "study_sessions_select_own" on public.study_sessions
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "study_sessions_insert_own" on public.study_sessions;
create policy "study_sessions_insert_own" on public.study_sessions
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "study_sessions_delete_own" on public.study_sessions;
create policy "study_sessions_delete_own" on public.study_sessions
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "story_progress_select_own" on public.story_progress;
create policy "story_progress_select_own" on public.story_progress
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "story_progress_insert_own" on public.story_progress;
create policy "story_progress_insert_own" on public.story_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "story_progress_update_own" on public.story_progress;
create policy "story_progress_update_own" on public.story_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "lesson_progress_select_own" on public.lesson_progress;
create policy "lesson_progress_select_own" on public.lesson_progress
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "lesson_progress_insert_own" on public.lesson_progress;
create policy "lesson_progress_insert_own" on public.lesson_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "lesson_progress_delete_own" on public.lesson_progress;
create policy "lesson_progress_delete_own" on public.lesson_progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Explicit grants are required for the Data API when new projects disable
-- automatic exposure of newly created tables. RLS still restricts every row.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.word_progress to authenticated;
grant select, insert, delete on public.study_sessions to authenticated;
grant select, insert, update on public.story_progress to authenticated;
grant select, insert, delete on public.lesson_progress to authenticated;

drop policy if exists "learner_state_select_own" on public.learner_state;
create policy "learner_state_select_own" on public.learner_state
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "learner_state_insert_own" on public.learner_state;
create policy "learner_state_insert_own" on public.learner_state
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "learner_state_update_own" on public.learner_state;
create policy "learner_state_update_own" on public.learner_state
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
grant select, insert, update on public.learner_state to authenticated;
