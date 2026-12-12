# Brewn Cafe website
Static multi-page site (no build step) with Supabase for bookings, menu and admin.

## 1. Supabase
1. Create a project at supabase.com.
2. SQL Editor: run `supabase/schema.sql`.
3. Authentication > Users > Add user (your admin email and password).
4. SQL Editor: `insert into admins select id from auth.users where email='YOUR_EMAIL';`
5. Put the Project URL and anon key in `js/config.js`.

## 2. GitHub
Create a repository, then upload the contents of this folder (index.html must be at the top level).

## 3. Vercel
Add New > Project > import the repository. Framework preset: Other. No build command. Deploy.

Admin: `/admin.html`. Table QR: `/qr.html` (open it on the live domain before printing).
Local preview: `npx serve .`
