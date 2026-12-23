import { Pool } from "pg";
import { log } from "./log";

// One connection pool for the whole app. The secret comes from the environment, never the code.
// pg already treats these modes as verify-full; saying so stops a warning that hosts log as an error.
const connectionString = process.env.DATABASE_URL?.replace(
  /sslmode=(prefer|require|verify-ca)\b/,
  "sslmode=verify-full",
);

export const pool = new Pool({ connectionString, max: 5 });
pool.on("error", (error) => log.warn("db.idle_connection_lost", { message: error.message }));

export function requireDatabase() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
}
