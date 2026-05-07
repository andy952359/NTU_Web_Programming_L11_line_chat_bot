# LINE Course Bot

NTU Web Programming course consultation LINE bot.

Stack: **Next.js 16 (App Router, TypeScript) + Bottender + Vercel**, package manager **yarn**.

---

## Phase 1 status: webhook skeleton

- `GET /api/webhook` → health check, returns `{ status: 'ok' }`.
- `POST /api/webhook` → handed off to Bottender's LINE connector.
  Any text / follow / postback event currently replies with `Hello, webhook works!`.

## Setup

```powershell
# 1. install dependencies (skip ngrok postinstall, not needed for Vercel)
yarn install --ignore-scripts

# 2. configure secrets
Copy-Item .env.example .env.local
# then fill in LINE_ACCESS_TOKEN and LINE_CHANNEL_SECRET
#   from https://developers.line.biz/console/

# 3. run locally
yarn dev
# health check:
#   Invoke-RestMethod http://localhost:3000/api/webhook
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo on https://vercel.com (framework auto-detected as Next.js).
3. In **Project Settings → Environment Variables**, add:
   - `LINE_ACCESS_TOKEN`
   - `LINE_CHANNEL_SECRET`
4. Deploy. Your webhook URL will be `https://<project>.vercel.app/api/webhook`.
5. In LINE Developer Console:
   - Set **Webhook URL** to the URL above.
   - Click **Verify** → expect `Success`.
   - Enable **Use webhook**, disable **Auto-reply messages** and **Greeting messages**.
6. Add the bot as a friend, send any message → should reply `Hello, webhook works!`.

## Project structure

```
src/
  app/
    api/webhook/route.ts   # Next.js route handler -> Bottender
    layout.tsx
    page.tsx
  bot/
    index.ts               # Bottender LineBot + event handler (Phase 1)
bottender.config.js        # Bottender config (LINE channel, memory session)
next.config.ts             # serverExternalPackages: ['bottender']
.env.example
```

## Phase 2 (planned)

Replace the fixed reply with a course-consultation script using LINE templates
(text, button template, carousel, quick reply) based on the course Notion page.
No AI APIs in Phase 2.
