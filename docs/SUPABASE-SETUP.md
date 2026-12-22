# Supabase Setup (production database) — EarthSense AI
Created by Team TITANS. Status today: **Not configured** — app runs offline-first on localStorage with Download/Restore Backup. This guide makes it multi-user when Kathiravan creates the account (only his account can do this).

1. Create free project at supabase.com (his account).
2. SQL Editor → paste `supabase/migrations/001_earthsense.sql` → Run (enables PostGIS, tables, RLS starter policies).
3. Authentication → enable Email provider; create Citizen/Authority users; set `profiles.role`.
4. Storage → create private bucket `evidence` for before/after photos (signed URLs only).
5. Project Settings → API: copy Project URL + anon key into `.env.local` as SUPABASE_URL / SUPABASE_ANON_KEY. Service-role key is server-only — never in browser, never in chat.
6. Next code step (after keys exist): replace localStorage save/load with Supabase REST calls + realtime subscription for Authority Desk.
Honest limit: until step 6 is wired with his project, data stays on one device (backup/restore covers transfer).
