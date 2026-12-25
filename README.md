# DarkTrack

A security dashboard that turns data-breach records for an email address into a risk score and a prioritized list of fixes.

> **Status: prototype.** Live scans do not work yet. The Have I Been Pwned API needs a key, and the app does not send one.

## How it works

1. You sign in and enter an email address.
2. The server requests that address's breaches from Have I Been Pwned.
3. It calculates a risk score from 0 to 100.
4. OpenAI writes prioritized recommendations. If that call fails, built-in rules supply them instead.
5. The scan is saved. Repeating it within an hour returns the saved result.

### Risk score

| Signal | Points |
|:--|:--|
| Number of breaches | 10 each, up to 40 |
| Breaches in roughly the last two years | 10 each, up to 30 |
| Passwords, card, bank or social security numbers exposed | 30 |

## Built with

React, TypeScript, Tailwind CSS, Express, PostgreSQL, Drizzle ORM and the OpenAI API.

## Run it

Sign-in uses Replit Auth, so the app is designed to run on Replit. Set these environment variables:

| Variable | Purpose |
|:--|:--|
| `DATABASE_URL` | PostgreSQL connection (Neon) |
| `SESSION_SECRET` | Signs session cookies |
| `OPENAI_API_KEY` | Generates recommendations |
| `REPL_ID` | Replit Auth client ID, set by Replit |

```bash
npm install
npm run db:push
npm run dev
```

## Code guide

- `server/routes.ts`: scan endpoint and risk score
- `server/openai.ts`: recommendations and fallback rules
- `shared/schema.ts`: database tables
- `client/src/pages/DashboardPage.tsx`: dashboard

## Responsible use

Only scan email addresses you own or have permission to check.
