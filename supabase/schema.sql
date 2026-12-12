create table site(id int primary key default 1 check(id=1), data jsonb not null);
create table admins(user_id uuid primary key references auth.users on delete cascade);
create table requests(
 id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
 kind text not null check(kind in ('table','event')),
 name text not null check(length(name)<=80), phone text not null check(length(phone)<=20),
 date date not null, time text, type text,
 guests int not null check(guests between 1 and 100),
 notes text check(length(notes)<=500), ok boolean not null default false);
create function is_admin() returns boolean language sql stable security definer set search_path=public
 as $$ select exists(select 1 from admins where user_id=auth.uid()) $$;
alter table site enable row level security;
alter table admins enable row level security;
alter table requests enable row level security;
create policy "public read" on site for select using (true);
create policy "admin write" on site for all using (is_admin()) with check (is_admin());
create policy "public send" on requests for insert with check (ok=false);
create policy "admin read" on requests for select using (is_admin());
create policy "admin update" on requests for update using (is_admin());
create policy "admin delete" on requests for delete using (is_admin());
insert into storage.buckets(id,name,public) values('gallery','gallery',true);
create policy "admin upload" on storage.objects for insert with check (bucket_id='gallery' and is_admin());
