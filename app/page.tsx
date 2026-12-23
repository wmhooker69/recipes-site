import { pool, requireDatabase } from "../lib/db";
import { log } from "../lib/log";
import { SearchBox } from "./search-box";

// Ask the database on every visit instead of saving one answer at build time.
export const dynamic = "force-dynamic";

export default async function Home() {
  requireDatabase();

  const started = performance.now();
  const result = await pool.query<{ time: Date }>("SELECT now() AS time");
  log.debug("db.query_finished", { query: "current_time", ms: Math.round(performance.now() - started) });

  // Postgres keeps time in UTC; show it in US Eastern (switches between EST and EDT by itself).
  const time = result.rows[0].time.toLocaleString("en-US", {
    timeZone: "America/New_York",
    dateStyle: "long",
    timeStyle: "long",
  });

  return (
    <main>
      <h1>30-Minute Recipes</h1>
      <p>Hello from Next.js. Postgres says the time is {time}</p>
      <SearchBox />
    </main>
  );
}
