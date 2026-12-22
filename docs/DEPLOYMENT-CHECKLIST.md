# Deployment Checklist — EarthSense AI v27
Created by Team TITANS.
## Option A — Static on Vercel (fastest, guide uses local rules)
1. Push this folder to GitHub repo `earthsense-ai` (verify current repo contents first).
2. Vercel → Import repo → Framework Preset: Other → Root Directory: project root (vercel.json rewrites to public/) → Deploy.
3. Note: /api/ai/* does not run on static hosting — Guide honestly falls back to Local rules. GPS/camera/mic need HTTPS (Vercel provides it).
## Option B — Node server (real AI guide works)
1. Render/Railway/Fly: start command `node server.mjs`, env PORT auto, add GEMINI_API_KEY (or GROQ/OPENROUTER) in dashboard env vars — never in code/chat.
2. Health check path: /health → version v27-srit-ps25.
## Before sharing link
- [ ] Open link on phone: intro → login → citizen report → authority resolve
- [ ] Map tiles load (internet), offline banner works in airplane mode
- [ ] Download Backup works; certificate PNG downloads
- [ ] No demo password shared publicly beyond judges; sample data labelled
- [ ] Custom domain optional (his account)
