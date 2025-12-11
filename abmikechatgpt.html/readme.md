# abmikechatgpt

Full-stack demo: React (Vite) frontend + Express backend that serves a shared events history, multilingual UI, alerts and donate flow placeholder.

## Setup

### Backend
1. `cd backend`
2. `npm install`
3. `npm start`
   - Runs on `http://localhost:4000` by default.

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`
   - Opens at `http://localhost:5173` (Vite dev server). Proxy is configured to `/api -> http://localhost:4000`.

## Notes & next steps
- To share history across users long-term: deploy the backend (Heroku, Railway, Render) and enable HTTPS.
- Replace the file storage with a real DB (Postgres, MongoDB) or use Supabase/Firebase for storage + auth.
- For payments/donations: integrate Paystack or Flutterwave (Nigeria) or Stripe, and secure server-side payment webhooks.
- To add authentication: implement JWT on backend + login/register endpoints, or connect with Firebase Auth / Auth0.
- For localization: expand `i18n.js` and add selected-language persistence (cookie/localStorage).
