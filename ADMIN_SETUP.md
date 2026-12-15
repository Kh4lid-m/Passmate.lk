# PassMate Admin & Media Upload Setup

## Admin access
1. Open the website and type `admin` in the search box, then press Enter.
2. Sign in with the existing Supabase Auth administrator account. The account must have `profiles.role = admin`.

## Supabase configuration
- Existing project URL and publishable key remain unchanged in `js/config.js`.
- Existing `post-images` Storage bucket is used for uploaded images and MP4 videos.
- Run `supabase/add-post-video-url.sql` once in Supabase SQL Editor to add the nullable `video_url` column. Existing posts and columns are preserved.
- In Supabase Storage settings, make sure the existing `post-images` bucket permits `image/*` and `video/mp4` (and has a file size limit suitable for your videos). Keep the existing admin upload policies. If the bucket has an image-only MIME restriction, update that bucket setting to include `video/mp4`; do not create a new bucket.

## Creating posts
The admin form now supports one uploaded image OR one MP4 video per post, plus an optional website URL. Published posts display the uploaded media and a Visit website link. Existing posts retain their image and website URLs.

## Security
The browser uses only the existing Supabase publishable key. Never add a service-role key to frontend files. Admin access remains protected by Supabase Auth and Row Level Security.
