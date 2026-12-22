# Notifications — EarthSense AI v27
Created by Team TITANS.
## Working now (no account needed)
- In-app alerts list + Dashboard Enable Browser Alerts (Notification API): new Critical, recurrence, overdue SLA notify on this device. Permission is user-controlled; alerts toggle suppresses.
## Needs his provider account (not configured)
- Email: Resend/SendGrid free tier → server env RESEND_API_KEY; send on assign/resolve/escalate.
- SMS/WhatsApp: Twilio/MSG91 → account + verified sender; cost per message; user phone consent required.
- Push to closed app: Web Push (VAPID keys + service worker push handler + subscription storage in Supabase).
Honest: no SMS/email is sent today; UI never claims it.
