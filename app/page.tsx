import { Pool } from "pg";
import { log } from "../lib/log";

// The secret comes from the environment, never from the code.
// pg already treats these modes as verify-full; saying so stops a warning that hosts log as an error.
const connectionString = process.env.DATABASE_URL?.replace(
  /sslmode=(prefer|require|verify-ca)\b/,
  "sslmode=verify-full",
);
const pool = new Pool({ connectionString, max: 5 });
pool.on("error", (error) => log.warn("db.idle_connection_lost", { message: error.message }));

// Ask the database on every visit instead of saving one answer at build time.
export const dynamic = "force-dynamic";

export default async function Home() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");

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
    </main>
  );
}
