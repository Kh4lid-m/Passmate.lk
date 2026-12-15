-- Run this migration if you already installed the original PassMate schema.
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
drop policy if exists "Published posts are public" on public.posts;
drop policy if exists "Admins read all posts" on public.posts;
drop policy if exists "Admins create posts" on public.posts;
drop policy if exists "Admins update posts" on public.posts;
drop policy if exists "Admins delete posts" on public.posts;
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
