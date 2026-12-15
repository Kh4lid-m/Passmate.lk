-- PassMate.lk starter schema for Supabase / PostgreSQL
-- Run this in Supabase SQL Editor after creating a new project.
create extension if not exists pgcrypto;

create type public.app_role as enum ('student', 'teacher', 'admin');
create type public.exam_type as enum ('ol', 'al');
create type public.content_status as enum ('draft', 'pending', 'published', 'rejected');
create type public.language_code as enum ('si', 'ta', 'en');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role public.app_role not null default 'student',
  preferred_language public.language_code not null default 'si',
  grade_id uuid,
  stream_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.exams (
  id uuid primary key default gen_random_uuid(),
  code public.exam_type not null unique,
  name text not null
);

create table public.grades (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams(id) on delete cascade,
  grade_number integer not null,
  unique (exam_id, grade_number)
);

create table public.streams (
  id uuid primary key default gen_random_uuid(),
  name_en text not null,
  name_si text,
  name_ta text
);

alter table public.profiles
  add constraint profiles_grade_fk foreign key (grade_id) references public.grades(id) on delete set null,
  add constraint profiles_stream_fk foreign key (stream_id) references public.streams(id) on delete set null;

create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  grade_id uuid not null references public.grades(id) on delete cascade,
  stream_id uuid references public.streams(id) on delete set null,
  subject_code text,
  name_en text not null,
  name_si text,
  name_ta text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.topics (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  parent_id uuid references public.topics(id) on delete set null,
  title_en text not null,
  title_si text,
  title_ta text,
  sort_order integer not null default 0
);

create table public.past_papers (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  year integer not null check (year between 1950 and 2100),
  paper_type text not null check (paper_type in ('past', 'model', 'provincial', 'term')),
  medium public.language_code not null,
  title text not null,
  description text,
  file_path text not null,
  marking_scheme_path text,
  status public.content_status not null default 'draft',
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid references public.topics(id) on delete set null,
  question_type text not null default 'mcq' check (question_type in ('mcq')),
  difficulty text not null default 'medium' check (difficulty in ('easy', 'medium', 'hard')),
  question_text text not null,
  explanation text,
  language public.language_code not null default 'si',
  marks numeric(6,2) not null default 1 check (marks > 0),
  status public.content_status not null default 'draft',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  option_label text not null,
  option_text text not null,
  is_correct boolean not null default false,
  sort_order integer not null default 0,
  unique (question_id, option_label)
);

create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  title text not null,
  description text,
  duration_minutes integer check (duration_minutes > 0),
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table public.quiz_questions (
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  sort_order integer not null default 0,
  primary key (quiz_id, question_id)
);

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  score numeric(8,2),
  total_marks numeric(8,2),
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create table public.attempt_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.quiz_attempts(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  selected_option_id uuid references public.question_options(id) on delete set null,
  is_correct boolean,
  marks_awarded numeric(6,2),
  unique (attempt_id, question_id)
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  topic_id uuid references public.topics(id) on delete set null,
  title text not null,
  description text,
  language public.language_code not null,
  video_url text,
  notes_path text,
  status public.content_status not null default 'draft',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.study_plans (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  planned_date date not null,
  start_time time,
  duration_minutes integer check (duration_minutes > 0),
  goal text,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  content_type text not null check (content_type in ('paper', 'lesson', 'question', 'topic')),
  content_id uuid not null,
  created_at timestamptz not null default now(),
  unique (student_id, content_type, content_id)
);

create index subjects_grade_idx on public.subjects(grade_id);
create index topics_subject_idx on public.topics(subject_id);
create index papers_subject_year_idx on public.past_papers(subject_id, year desc);
create index questions_topic_idx on public.questions(topic_id);
create index quiz_attempts_student_idx on public.quiz_attempts(student_id, started_at desc);
create index lessons_subject_idx on public.lessons(subject_id);
create index study_plans_student_date_idx on public.study_plans(student_id, planned_date);

-- Create a profile automatically when a student signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', 'Student'));
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Prevent students from changing their own role through the profile update policy.
create or replace function public.prevent_self_role_change()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  if new.role is distinct from old.role and auth.uid() = old.id then
    raise exception 'Users cannot change their own role';
  end if;
  return new;
end;
$$;

create trigger prevent_profile_role_change
before update on public.profiles
for each row execute procedure public.prevent_self_role_change();

-- Enable RLS. Policies are deliberately conservative for the first release.
alter table public.profiles enable row level security;
alter table public.exams enable row level security;
alter table public.grades enable row level security;
alter table public.streams enable row level security;
alter table public.subjects enable row level security;
alter table public.topics enable row level security;
alter table public.past_papers enable row level security;
alter table public.questions enable row level security;
alter table public.question_options enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.attempt_answers enable row level security;
alter table public.lessons enable row level security;
alter table public.study_plans enable row level security;
alter table public.bookmarks enable row level security;

-- Public read access only for published learning content and curriculum lookup tables.
create policy "Published exams are readable" on public.exams for select using (true);
create policy "Published grades are readable" on public.grades for select using (true);
create policy "Published streams are readable" on public.streams for select using (true);
create policy "Active subjects are readable" on public.subjects for select using (is_active = true);
create policy "Topics are readable" on public.topics for select using (true);
create policy "Published papers are readable" on public.past_papers for select using (status = 'published');
create policy "Published questions are readable" on public.questions for select using (status = 'published');
-- Do not expose question_options to browser clients: is_correct would reveal answers.
-- Add a server-side grading function that returns only safe option data before submission.
create policy "Published quizzes are readable" on public.quizzes for select using (status = 'published');
create policy "Questions in published quizzes are readable" on public.quiz_questions for select using (
  exists (select 1 from public.quizzes q where q.id = quiz_id and q.status = 'published')
);
create policy "Published lessons are readable" on public.lessons for select using (status = 'published');

-- Users can read and update only their own profile (role changes must be admin-only in a later admin policy).
create policy "Users read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Students read own attempts" on public.quiz_attempts for select using (auth.uid() = student_id);
create policy "Students create own attempts" on public.quiz_attempts for insert with check (auth.uid() = student_id);
create policy "Students update own attempts" on public.quiz_attempts for update using (auth.uid() = student_id) with check (auth.uid() = student_id);
create policy "Students read own answers" on public.attempt_answers for select using (
  exists (select 1 from public.quiz_attempts a where a.id = attempt_id and a.student_id = auth.uid())
);
create policy "Students create own answers" on public.attempt_answers for insert with check (
  exists (select 1 from public.quiz_attempts a where a.id = attempt_id and a.student_id = auth.uid())
);
create policy "Students update own answers" on public.attempt_answers for update using (
  exists (select 1 from public.quiz_attempts a where a.id = attempt_id and a.student_id = auth.uid())
) with check (
  exists (select 1 from public.quiz_attempts a where a.id = attempt_id and a.student_id = auth.uid())
);
create policy "Students manage own study plans" on public.study_plans for all using (auth.uid() = student_id) with check (auth.uid() = student_id);
create policy "Students manage own bookmarks" on public.bookmarks for all using (auth.uid() = student_id) with check (auth.uid() = student_id);

insert into public.exams (code, name) values ('ol', 'Ordinary Level'), ('al', 'Advanced Level') on conflict (code) do nothing;
insert into public.grades (exam_id, grade_number)
select e.id, g.grade_number from public.exams e
cross join (values (10), (11), (12), (13)) as g(grade_number)
where (e.code = 'ol' and g.grade_number in (10,11)) or (e.code = 'al' and g.grade_number in (12,13))
on conflict (exam_id, grade_number) do nothing;

-- Admin-managed student posts / announcements / learning resources.
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  category text not null default 'Other',
  exam_level text not null default 'all' check (exam_level in ('all','ol','al')),
  subject text,
  language public.language_code not null default 'si',
  image_url text,
  resource_url text,
  status public.content_status not null default 'draft',
  display_date date,
  author_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists posts_published_created_idx on public.posts(status, created_at desc);
alter table public.posts enable row level security;
create policy "Published posts are public" on public.posts for select using (status = 'published');
create policy "Admins read all posts" on public.posts for select using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
create policy "Admins create posts" on public.posts for insert with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
create policy "Admins update posts" on public.posts for update using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
) with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
create policy "Admins delete posts" on public.posts for delete using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
