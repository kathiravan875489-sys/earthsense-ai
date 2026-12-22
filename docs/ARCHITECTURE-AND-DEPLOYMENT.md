# EarthSense AI v27 — Architecture & Deployment
Created by Team TITANS. Tagline: Sense the Earth. Secure the Future.

## Delivered (offline hackathon edition)
Zero-dependency Node server (`server.mjs`) + single-page app (`public/index.html`) + PWA manifest/service worker.
REST API under `/api/v1` mirrors the production contract. Data persists in browser localStorage; sample data labelled.

## Production target (spec)
Next.js + TypeScript + Tailwind frontend (Vercel), FastAPI backend (Render/Docker),
Supabase PostgreSQL + PostGIS + Auth + Storage + Realtime + RLS, trained vision model / VLM adapter,
OpenAQ/weather/routing/satellite providers. Migration: `supabase/migrations/001_earthsense.sql` (included). Setup: docs/SUPABASE-SETUP.md. Deploy: docs/DEPLOYMENT-CHECKLIST.md. AI: /api/ai/status + /api/ai/guide, key in .env.local.
Env template: `.env.example` (placeholders only — never commit secrets, never expose service-role key to browser).

## Run locally (Windows / VS Code)
1. Install Node.js LTS. 2. Extract zip to `C:\earthsense-v27` (outside OneDrive).
3. Double-click `EARTHSENSE-START-HERE.bat` OR open folder in VS Code, terminal `npm start`.
4. Open http://localhost:3760 . Tests: `npm test`.

## API (demo server)
GET /health, GET /api/v1/health, GET/POST /api/v1/reports, POST /api/v1/ai/classify-pollution,
GET /api/v1/gis/nearby-incidents, GET /api/v1/environment/air-quality|weather (SIMULATED),
POST /api/v1/sensors/readings, GET /api/v1/integrations/status. Rate-limited, security headers, input validation.

## Security notes
Demo auth is local-only with hashed passwords; production must use Supabase Auth + RLS + server role checks,
signed URLs for private evidence, file validation, CORS allowlist, HTTPS for GPS/camera/mic.
No silent background location. Sensitive wildlife locations approximate only. No government partnership claimed.
