-- Allow visitors to read only published posts on the public PassMate website.
alter table public.posts enable row level security;
drop policy if exists "Public can read published posts" on public.posts;
create policy "Public can read published posts"
on public.posts for select
to anon, authenticated
using (status = 'published');
