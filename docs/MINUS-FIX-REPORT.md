# EarthSense AI v27 — Minus Fix Report
Created by Team TITANS.
## Frank minus list found in v26
1. Data only in localStorage — no backup/restore, storage-full only told user to reset.
2. No real-AI path — Guide/classifier local rules only, no key slot.
3. Supabase/deploy docs outdated (v3), no migration file in zip, no vercel.json.
4. No browser notifications; overdue/recurrence only in-app list.
5. Offline: SW cache v10 stale, no offline banner, submit while offline not queued automatically.
6. Map popup injected report description unescaped (XSS if description contained HTML).
7. Certificate ID had no verify code/registry.
8. Accessibility: no skip link, keyboard shortcuts, aria labels incomplete.
9. Server: no CSP/permissions headers, weather lat/lng unvalidated, report POST unsanitised.
10. Manifest had no icon.
## Fixed in v27 (no account needed)
Backup download/restore JSON with validation+confirm, auto-save indicator, storage-full trim+retry; /api/ai/status + /api/ai/guide with free Gemini/Groq/OpenRouter key in .env.local + honest fallback; Supabase/PostGIS migration SQL + setup guide; vercel.json + deployment checklist; browser notifications + overdue checker; SW v27 app-shell cache, offline banner, offline submit queue + auto-sync; map popup escaping + input sanitising/length caps; certificate unique ID + verify code + on-device registry + verify UI; skip link, Alt+1..6 nav, Esc closes Guide, aria labels, focus outline; CSP/security headers, rate limits, validated weather/report inputs; manifest icon.
## Remaining — only his accounts/keys can close
- Real AI answers: add free key in .env.local (never in chat).
- Multi-user database: create Supabase project + run migration + wire client (guide ready).
- SMS/email/push: provider account (guide ready).
- Public deploy: Vercel/Render account + authenticator code; checklist ready.
- Trained vision model, government API, satellite, live AQI: provider/dataset/hardware — roadmap, labelled honestly.
- Laptop run of v27: confirm on his machine.
