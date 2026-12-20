-- PassMate.lk: publishable post media using the existing `post-images` bucket.
-- Run this in Supabase SQL Editor after the main posts/profiles schema exists.

alter table public.posts add column if not exists teacher_name text;
alter table public.posts add column if not exists video_url text;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'post-images',
  'post-images',
  true,
  104857600,
  array['image/jpeg','image/png','image/webp','image/gif','video/mp4']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 104857600,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif','video/mp4'];

-- Only authenticated admins may upload, replace or delete files.
drop policy if exists "PassMate admins upload post media" on storage.objects;
create policy "PassMate admins upload post media"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'post-images'
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);

drop policy if exists "PassMate admins update post media" on storage.objects;
create policy "PassMate admins update post media"
on storage.objects for update to authenticated
using (
  bucket_id = 'post-images'
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
)
with check (
  bucket_id = 'post-images'
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);

drop policy if exists "PassMate admins delete post media" on storage.objects;
create policy "PassMate admins delete post media"
on storage.objects for delete to authenticated
using (
  bucket_id = 'post-images'
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);

-- Public bucket URLs can display media without granting public file-list access.
-- Do not add a broad SELECT policy just to display images/videos.
