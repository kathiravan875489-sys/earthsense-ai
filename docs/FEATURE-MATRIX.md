# EarthSense AI v3 — Feature Implementation Matrix (73 features)

Created by Team TITANS. Statuses are honest: SIMULATED / CONFIGURATION REQUIRED / FUTURE are never claimed live.

| # | Feature | Status | Dependencies | Testing | Limitations | Next action |
|---|---|---|---|---|---|---|
| 1 | Live GPS access | Working offline | Browser Geolocation | Manual test | HTTPS/localhost only | Production hardening with Supabase |
| 2 | Automatic location capture | Working offline | Geolocation | Manual test | Accuracy varies | Production hardening with Supabase |
| 3 | Live pollution map | Working (schematic GIS) | Sample/local reports | Browser audit | Live tiles need internet | Production hardening with Supabase |
| 4 | Nearby pollution alerts | Working offline | Haversine radius | Logic test | Uses report coords | Production hardening with Supabase |
| 5 | Geofencing | Working offline | Hotspot radius | Logic test | Only while page open | Production hardening with Supabase |
| 6 | Pollution heatmap | Working offline | Report density | Browser audit | Density != concentration | Production hardening with Supabase |
| 7 | Smart authority routing | Working offline | Category rules; PostGIS in migration | Logic test | Jurisdiction polygons need data | Production hardening with Supabase |
| 8 | Manual location selection | Working offline | Area + lat/lng inputs | Browser audit | No address search offline | Production hardening with Supabase |
| 9 | AI pollution scanner | Working on-device | Canvas pixel analysis + rules | Browser audit | Not trained YOLO/VLM | Production hardening with Supabase |
| 10 | Live camera detection | Working capture+analyse | getUserMedia | Manual test | Frame analysis, no streaming upload | Production hardening with Supabase |
| 11 | AI severity assessment | Working offline | Explained rules | Logic test | Visual estimate only | Production hardening with Supabase |
| 12 | Garbage detection | Partial (rules+pixels) | Keywords + colour evidence | Logic test | Trained model config required | Configure provider/model |
| 13 | Water pollution detection | Partial (rules+pixels) | Keywords + blue dominance | Logic test | No chemical detection | Production hardening with Supabase |
| 14 | Smoke detection | Partial (rules+pixels) | Keywords + dark pixels | Logic test | No AQI from photo | Production hardening with Supabase |
| 15 | Tree cutting detection | Partial (rules+pixels) | Keywords + vegetation | Logic test | Legality not determined | Production hardening with Supabase |
| 16 | Duplicate detection | Working offline | pHash+distance+category+time | Logic test | Human review before merge | Production hardening with Supabase |
| 17 | Fake image screening | Working offline | SHA-256 reuse flag | Logic test | Risk indicator only | Production hardening with Supabase |
| 18 | AI complaint generator | Working offline | Template generator | Browser audit | Editable draft | Production hardening with Supabase |
| 19 | AI confidence score | Working offline | Rule confidence | Logic test | Low -> human review | Production hardening with Supabase |
| 20 | Before/after verification | Authority Desk proof (Scanner card removed v19) | After-photo resolve | Logic test | Human approval required | Production hardening with Supabase |
| 21 | AI plant scanner | Removed in v19 | Sample trait table | Logic test | API config for real ID | Configure provider/model |
| 22 | Animal identification | Removed in v19 | Sample trait table | Logic test | API config required | Configure provider/model |
| 23 | Bird identification | Removed in v19 | Sample trait table | Logic test | API config required | Configure provider/model |
| 24 | Insect identification | Removed in v19 | Sample trait table | Logic test | API config required | Configure provider/model |
| 25 | Biodiversity map | Removed in v19 | Observation layer | Browser audit | Approximate locations | Production hardening with Supabase |
| 26 | Endangered awareness | Removed in v19 | Verified-observation counts | Browser audit | No invented status | Production hardening with Supabase |
| 27 | Tree plantation tracker | Working offline | Local records | Browser audit | Survival needs follow-up | Production hardening with Supabase |
| 28 | Live AQI | SIMULATED | Demo generator | Label check | Provider key required | Configure provider/model |
| 29 | Live weather | SIMULATED | Demo generator | Label check | Provider key required | Configure provider/model |
| 30 | Water quality | SIMULATED | Demo generator | Label check | Sensor hardware required | Configure provider/model |
| 31 | Noise monitoring | Working estimate | Mic analyser | Manual test | Uncalibrated | Production hardening with Supabase |
| 32 | IoT sensor integration | Simulator + API | POST /api/v1/sensors/readings | API test | Device auth in production | Production hardening with Supabase |
| 33 | Satellite monitoring | FUTURE | Adapter documented | Label check | Provider required | Configure provider/model |
| 34 | Pollution trend prediction | Working counts | Transparent trend bars | Browser audit | No trained forecast claimed | Production hardening with Supabase |
| 35 | Recurring pollution detection | Working offline | Clustering | Logic test | Sample/local data | Production hardening with Supabase |
| 36 | Unique complaint ID | Working offline | ES- tracking IDs | Browser audit | - | Production hardening with Supabase |
| 37 | Live complaint status | Working local | Lifecycle + timeline | Browser audit | Realtime needs Supabase | Production hardening with Supabase |
| 38 | Authority dashboard | Working offline | Priority queue | Browser audit | Local roles demo | Production hardening with Supabase |
| 39 | Smart priority queue | Working offline | Risk+age+overdue | Logic test | - | Production hardening with Supabase |
| 40 | Automatic escalation | Working internal | Overdue rule | Logic test | External delivery not claimed | Production hardening with Supabase |
| 41 | Resolution deadline | Working offline | SLA by severity | Logic test | Configurable in code | Configure provider/model |
| 42 | Citizen feedback | Working offline | Star rating | Browser audit | - | Production hardening with Supabase |
| 43 | Reopen complaint | Working offline | Status transition | Browser audit | - | Production hardening with Supabase |
| 44 | Complaint history | Working offline | Timeline | Browser audit | - | Production hardening with Supabase |
| 45 | PDF complaint report | Working offline | Print-to-PDF | Manual test | Private data redacted if anon | Production hardening with Supabase |
| 46 | Green points | Working offline | Verified-only awards | Browser audit | Local ledger | Production hardening with Supabase |
| 47 | Leaderboard | Working offline | Points table | Browser audit | - | Production hardening with Supabase |
| 48 | Digital certificates | Working offline | Print certificate + ID | Manual test | Verification link needs hosting | Production hardening with Supabase |
| 49 | NGO portal | Working local | Campaigns + approval | Browser audit | Verification docs in production | Production hardening with Supabase |
| 50 | Volunteer registration | Working offline | Join campaigns | Browser audit | - | Production hardening with Supabase |
| 51 | Clean-up events | Working offline | Create/join/check-in/complete | Browser audit | - | Production hardening with Supabase |
| 52 | Community verification | Working offline | Confirm button | Browser audit | No duplicate created | Production hardening with Supabase |
| 53 | AI chatbot | Working local guide | Knowledge rules | Browser audit | LLM/RAG key required | Production hardening with Supabase |
| 54 | Voice complaint | Working where supported | SpeechRecognition | Manual test | Browser dependent | Production hardening with Supabase |
| 55 | Multilingual EN/TA/HI | Partial (key labels) | i18n dictionary | Browser audit | Full translation roadmap | Production hardening with Supabase |
| 56 | Text-to-speech | Working where supported | speechSynthesis | Manual test | Voice availability varies | Production hardening with Supabase |
| 57 | AI env suggestions | Working local | Chatbot guidance | Browser audit | No unsupported claims | Production hardening with Supabase |
| 58 | Offline reporting | Working offline | Draft queue + SW + PWA | Browser audit | Sync is local demo | Production hardening with Supabase |
| 59 | Secure authentication | Local demo auth | Hashed demo passwords | Logic test | Supabase Auth in production | Production hardening with Supabase |
| 60 | Role-based access | Working local roles | 5 roles + approval | Browser audit | Server/RLS in production | Production hardening with Supabase |
| 61 | Authority approval | Working offline | Admin queue | Browser audit | - | Production hardening with Supabase |
| 62 | Face blurring | Manual redaction | Canvas pixelate | Browser audit | Auto model config required | Configure provider/model |
| 63 | Number plate blurring | Manual redaction | Canvas pixelate | Browser audit | Auto model config required | Configure provider/model |
| 64 | Anonymous reporting | Working offline | Name hidden publicly | Browser audit | Admin audit still logged | Production hardening with Supabase |
| 65 | Admin analytics + audit | Working offline | Stats + audit log | Browser audit | - | Production hardening with Supabase |
| 66 | Environmental Digital Twin | Working layers | Map layer toggles | Browser audit | Not physical simulation | Production hardening with Supabase |
| 67 | Earth Health Score | Working indicative | Weighted transparent score | Logic test | Not official index | Production hardening with Supabase |
| 68 | Green route navigation | SIMULATED sample | Exposure comparison | Browser audit | Routing API required | Production hardening with Supabase |
| 69 | Pollution spread prediction | Exploratory | Wind direction projection | Logic test | Not validated forecast | Production hardening with Supabase |
| 70 | Evidence integrity | Working offline | SHA-256 hash | Logic test | Integrity, not genuineness | Production hardening with Supabase |
| 71 | Predictive alerts | Working offline | Hotspot/geofence alerts | Browser audit | - | Production hardening with Supabase |
| 72 | AI resolution auditor | Working on-device | Before/after compare | Logic test | Human approval required | Production hardening with Supabase |
| 73 | Impact calculator | Working verified-only | Resolved/campaign/tree counts | Browser audit | No invented carbon | Production hardening with Supabase |
