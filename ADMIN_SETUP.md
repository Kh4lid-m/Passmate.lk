# PassMate Admin Panel Setup

## What is included
- Type `admin` in the homepage search bar and press Enter/Search to open the admin panel.
- Admin email/password login using Supabase Auth.
- Access is granted only when the signed-in user's `profiles.role` is `admin`.
- Create, edit, delete, draft and publish posts.
- Post fields: title, O/L or A/L audience, category, subject, teacher name, language, content, image upload or image URL, MP4/video URL, resource URL and display date.
- Published posts appear in the public Latest Posts section. Draft posts remain admin-only.

## 1. Configure Supabase
1. Create a Supabase project.
2. Copy the Project URL and anon/public key from Project Settings → API.
3. Put them in `js/config.js`. Never use the `service_role` key in frontend code.
4. If this is a new database, open Supabase SQL Editor and run the complete `supabase/schema.sql` file. If you already installed the earlier PassMate schema, run only `supabase/admin-posts-migration.sql` instead.

## 2. Create the first administrator
1. In Supabase Dashboard → Authentication → Users, create an account with the administrator email and password.
2. After the account exists, run this SQL in Supabase SQL Editor, replacing the email with the exact account email:

```sql
update public.profiles p
set role = 'admin'
from auth.users u
where p.id = u.id
  and lower(u.email) = lower('admin@example.com');
```

3. Sign in on the website by searching `admin` and using that account.

The admin role must be assigned in the trusted Supabase dashboard/SQL editor. Do not add a service-role key to browser JavaScript.

## 3. Deploy
- Push the `passmate-starter` folder to a GitHub repository.
- Import the repository into Vercel.
- This is a static HTML/CSS/JS site; choose Other as the framework preset if asked.
- Deploy. Set up your Supabase project first so the public posts and admin login work.

## Notes
- The site can still display without Supabase, but login and post storage require valid Supabase credentials and the SQL schema.
- Images and resource links are URL-based. Use public HTTPS links (or configure a Supabase Storage bucket and paste its public URL).
- Admin authorization is enforced by Supabase Row Level Security policies, not merely by hiding the admin panel.

\n## 4. Enable image and MP4 video uploads\n\nAfter applying your existing schema and admin setup, run `supabase/admin-post-media-migration.sql` in Supabase SQL Editor. This adds `teacher_name` and `video_url` to posts and creates the public media bucket with admin-only upload permissions.\n\nIn Admin Panel, choose an image file and/or MP4 video file. Files up to 100 MB are accepted by this starter. You can alternatively paste a public image or video URL. Published posts automatically show the image, teacher name and video player/embed on the student-facing resource cards. Draft posts stay hidden.\n

## 5. Important: existing Supabase bucket and public posts
- This project version uses the existing Storage bucket named `post-images` (matching the bucket in your Supabase screenshot).
- Run `supabase/admin-post-media-migration.sql` to configure its public URLs and admin upload/update/delete policies.
- Run `supabase/public-posts-read-policy.sql` so website visitors can read rows whose `status` is `published`.
- The website now has a Latest Posts section and displays published image/video posts there. O/L and A/L category browsing remains available.
- Do not expose the Supabase `service_role` key in `js/config.js`; use the anon/public key.
- If a post is saved as `draft`, it will not appear publicly. Set Publish status to `Publish now`.
