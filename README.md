# 30-Minute Recipes

A minimal skeleton: one Next.js page that reads the time from Postgres.

## Run

```
npm install
cp .env.example .env
npm run dev
```

Put your real `DATABASE_URL` in `.env` before `npm run dev`, then open http://localhost:3000.

## Development and production

| | Development | Production |
|---|---|---|
| Settings live in | `.env` on your computer (ignored by git) | Vercel environment variables |
| `DATABASE_URL` | Neon `dev` branch, test data, its own login | Neon `production` branch |
| `LOG_LEVEL` | `debug` | `info` |

To see the split, load the home page in each: `db.query_finished` is a debug line, so it prints
in development and not in production.

## Logs

The server prints one JSON line per event, using `lib/log.ts`:

- `request.started` (info): a request arrived, with its route (`proxy.ts`)
- `request.finished` (info): route, status and milliseconds (`instrumentation.node.ts`)
- `request.failed` (error): route and error message (`instrumentation.ts`)

Set `LOG_LEVEL` to `debug`, `info` (default), `warn` or `error` to choose the lowest level printed.

## Deploy

Import this repo at vercel.com/new, add `DATABASE_URL` as an environment variable, and deploy.
