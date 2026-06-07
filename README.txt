MedConnect 2.0 — Web App (React + Netlify + Neon)
=================================================

This is the SAME stack you used for v1.0 — so you can build and ship it all
from your phone via GitHub + Netlify + Neon. No computer required.

- Frontend: React (Vite)
- Backend:  Netlify Functions (serverless — deploy with the same git push)
- Database: Neon (Postgres)


HOW THE PIECES FIT
------------------
- You push this repo to GitHub (from the GitHub mobile app / web).
- Netlify connects to the repo and auto-builds on every push (just like v1.0).
- The /api/* calls are handled by the files in netlify/functions (serverless).
- Neon stores users + connections.


SETUP (all doable from a phone)
-------------------------------
1. NEON DATABASE
   - In your Neon project, open the SQL Editor.
   - Paste the contents of  netlify/functions/_shared/schema.sql  and run it.
   - Copy your Neon connection string (starts with postgresql://...).

2. PUSH TO GITHUB
   - Put this whole folder in a GitHub repo (new repo, upload files).

3. NETLIFY
   - "Add new site" -> "Import from GitHub" -> pick the repo.
   - Build settings are already in netlify.toml (build: npm run build, publish: dist).
   - In Site settings -> Environment variables, add:
        DATABASE_URL = your Neon connection string
        JWT_SECRET   = a long random string you make up
   - Deploy. Netlify gives you a live URL.

4. SEED DEMO DOCTORS (so the app isn't empty)
   - Visit:  https://YOUR-SITE.netlify.app/api/seed?key=YOUR_JWT_SECRET
   - (Use the exact JWT_SECRET you set in Netlify.)
   - You'll see "Seeded 12 demo doctors". Login as e.g. sana@demo.com / password123

That's it — open your Netlify URL and the app is live.


WHAT WORKS OUT OF THE BOX
-------------------------
- Register / login (email + password, hashed, JWT)
- Stays logged in (token in localStorage)
- Profile setup (exam, country, question bank, study time)
- Partner matching (by exam + country + timezone)
- Connections: send -> pending -> accept/decline -> connected
- OSCE screen with the 3-free-stations freemium gate
- Dark / light theme toggle (auto-detects, remembers your choice)


LOCAL PREVIEW (optional — only if you ever use a computer)
----------------------------------------------------------
   npm install
   npm install -g netlify-cli
   netlify dev     (runs the app AND functions together with your env vars)


WHAT'S LEFT AS TODO (needs external accounts / keys)
----------------------------------------------------
- Social login (Google/Facebook): verify provider tokens in a function.
- Live video for OSCE: Daily or LiveKit (drop-in).
- Pro subscription: real payments (Stripe for web is easiest), verified in a
  function — never trust the client. The pro_active flag is a placeholder.

Marked with TODO comments in the code.


SECURITY
--------
- DATABASE_URL and JWT_SECRET live ONLY in Netlify env vars, never in the code.
- .env is gitignored. Don't commit secrets.
- Enforce Pro on the server (in the function), not just by hiding UI.
