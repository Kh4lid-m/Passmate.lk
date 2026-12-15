# PassMate.lk — HTML, CSS & JavaScript version

This is a static, responsive landing page converted from the supplied Next.js starter into plain HTML, CSS and JavaScript. It preserves the Sinhala, Tamil and English language switcher, O/L and A/L sections, feature cards and learning steps.

## Run locally

Open `index.html` in a browser, or run a local static server from this folder:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New → Project** and import that repository.
3. Choose **Other** as the framework preset. No build command is needed; the site is static.
4. Deploy. Vercel will provide the public URL after deployment.

You can also deploy using the Vercel CLI (`npm i -g vercel`, then `vercel` in this folder).

## Connect Supabase

1. Create a project at https://supabase.com.
2. In Supabase open **Project Settings → API** and copy the Project URL and anon/public key.
3. Paste them into `js/config.js` in `supabaseUrl` and `supabaseAnonKey`.
4. In the Supabase SQL Editor run `supabase/schema.sql`.
5. Refresh the website. The footer reports whether the browser client can read the `exams` table.

Only use the Supabase **anon/public** key in `js/config.js`. Never put the `service_role` key in browser code. Review and test Row Level Security policies before publishing student data.

## Current scope

The original supplied project was a landing-page starter. It did not include working student login, paper downloads, MCQ test-taking, admin pages or a study planner. This conversion does not invent those workflows; it includes the original database schema and an optional Supabase browser connection check as a foundation for the next development stage.

## Admin Panel and Posts
See [ADMIN_SETUP.md](ADMIN_SETUP.md) for full Supabase setup and first-admin instructions. Search `admin` on the homepage to open the login panel. Admin users can create, edit, delete, draft and publish learning posts. Published posts appear on the homepage.
