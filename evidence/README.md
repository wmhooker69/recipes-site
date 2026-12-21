# Evidence: logging and monitoring

Live site: https://recipes-site-rho.vercel.app (screenshots taken December 20, 2026)

## How many requests, how many errors, how slow?

| Question | Answer | Screenshot |
|---|---|---|
| How many requests? | 69 to `/` and 5 to missing pages | 3 and 4 |
| How many errors? | 0% error rate, 0% timeouts | 3 and 4 |
| How slow? | Typically about 10 ms, slowest 203 ms, across the 24 requests shown | 5 |

Most of this traffic was test visits. Vercel's own response time figures need a paid plan (the
locks in screenshot 4), so the speed comes from the `ms` value in the app's `request.finished` logs.

![Vercel Observability: requests and error rate](3-requests-and-errors.png)
![Vercel Functions: requests and error rate by route](4-requests-and-errors-by-route.png)
![Production logs: milliseconds for each request](5-how-slow.png)

## Development and production are separate

The debug line `db.query_finished` prints in development, where `LOG_LEVEL` is `debug`:

![Development log with the debug line](1-dev-debug-line.png)

The same search finds nothing in production, where `LOG_LEVEL` is `info`:

![Production logs: no match for the debug line](2-prod-debug-silent.png)
