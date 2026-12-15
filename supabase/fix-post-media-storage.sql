-- PassMate: enable image + MP4 uploads in the existing post-images bucket.
-- Run this in Supabase Dashboard > SQL Editor.
-- Keeps the existing bucket ID and policies; only updates bucket limits/types.
update storage.buckets
set
  public = true,
  file_size_limit = 104857600,
  allowed_mime_types = array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/avif',
    'video/mp4'
  ]
where id = 'post-images';

-- Ensure the posts table can store the uploaded MP4 URL.
alter table public.posts
  add column if not exists video_url text;
