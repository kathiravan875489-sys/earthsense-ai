-- EarthSense AI — Supabase/PostGIS production schema (run in Supabase SQL editor)
create extension if not exists postgis;
create table if not exists profiles(id uuid primary key references auth.users(id), role text check(role in ('citizen','authority','admin')) default 'citizen', display_name text, green_points int default 0, created_at timestamptz default now());
create table if not exists reports(
 id text primary key, reporter uuid references profiles(id), anonymous boolean default false,
 description text not null, category text not null, area text not null,
 location geography(point,4326), lat double precision, lng double precision,
 risk int check(risk between 0 and 100), severity text, status text default 'Reported',
 department text, officer text, confirmations int default 0, recurrence boolean default false,
 before_photo_url text, after_photo_url text, evidence_hash text, phash text,
 created_at timestamptz default now(), deadline timestamptz, resolved_at timestamptz, resolved_by text);
create index if not exists reports_location_gix on reports using gist(location);
create index if not exists reports_area_cat_idx on reports(area,category);
create table if not exists report_history(id bigint generated always as identity primary key, report_id text references reports(id) on delete cascade, step text, by_whom text, at timestamptz default now());
create table if not exists confirmations(report_id text references reports(id) on delete cascade, user_id uuid references profiles(id), primary key(report_id,user_id));
create table if not exists certificates(id text primary key, verify_code text not null, holder text, points int, level text, issued_at timestamptz default now());
alter table profiles enable row level security;
alter table reports enable row level security;
alter table report_history enable row level security;
alter table confirmations enable row level security;
alter table certificates enable row level security;
-- Starter policies: public read of reports, authenticated insert, authority update (tighten before production)
create policy "reports public read" on reports for select using (true);
create policy "reports auth insert" on reports for insert with check (auth.uid() is not null);
create policy "reports authority update" on reports for update using (exists(select 1 from profiles p where p.id=auth.uid() and p.role in ('authority','admin')));
create policy "certificates public verify read" on certificates for select using (true);
