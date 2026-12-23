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

## Search

The home page has a search box for the four Trailhead documents. It sends the question to
`POST /api/search`, which turns it into 384 numbers with the all-MiniLM-L6-v2 model (`lib/embed.ts`)
and returns the 3 closest of 216 passages from the `trailhead_chunks` table, using pgvector.
A best score under 0.3 is shown as a weak match.

The model (about 90 MB) downloads on the first search after the server starts, so that search takes
longer. To load or reload the passages into a database branch, using the branch owner's login:

```
DATABASE_URL="<owner connection string>" node scripts/load-trailhead.mjs "<folder with move-2.json and move-3.json>"
```

`db/trailhead.sql` defines the table. `rag/` holds the earlier local Chroma experiment, which the site no longer uses.

## Logs

The server prints one JSON line per event, using `lib/log.ts`:

- `request.started` (info): a request arrived, with its route (`proxy.ts`)
- `request.finished` (info): route, status and milliseconds (`instrumentation.node.ts`)
- `request.failed` (error): route and error message (`instrumentation.ts`)
- `search.received` (debug): the search question, with emails, card numbers and tokens hidden. Development only.
- `search.finished` (info): question length, result count, top passage and score, milliseconds
- `search.rejected` (warn): an empty or too-long question
- `search.failed` (error): the search could not run

Set `LOG_LEVEL` to `debug`, `info` (default), `warn` or `error` to choose the lowest level printed.

## Deploy

Import this repo at vercel.com/new, add `DATABASE_URL` as an environment variable, and deploy.
