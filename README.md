# 30-Minute Recipes

A minimal skeleton: one Next.js page that reads the time from Postgres.

## Run

```
npm install
cp .env.example .env
npm run dev
```

Put your real `DATABASE_URL` in `.env` before `npm run dev`, then open http://localhost:3000.

## Deploy

Import this repo at vercel.com/new, add `DATABASE_URL` as an environment variable, and deploy.
