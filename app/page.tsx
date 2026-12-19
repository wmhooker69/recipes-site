import { Pool } from "pg";

// The secret comes from the environment, never from the code.
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });

// Ask the database on every visit instead of saving one answer at build time.
export const dynamic = "force-dynamic";

export default async function Home() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");

  const result = await pool.query<{ time: Date }>("SELECT now() AS time");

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
