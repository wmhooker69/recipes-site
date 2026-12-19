// Applies any new files in db/migrations, in name order, each in its own transaction.
import { readdir, readFile } from "node:fs/promises";
import { connect } from "./connect.mjs";

const dir = new URL("./migrations/", import.meta.url);
const client = await connect(process.env.DATABASE_URL_UNPOOLED);
console.log(`Branch: ${process.env.NEON_BRANCH}`);

try {
  await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`);
  const { rows } = await client.query("SELECT name FROM schema_migrations");
  const done = new Set(rows.map((r) => r.name));

  for (const name of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) {
    if (done.has(name)) {
      console.log(`Already applied: ${name}`);
      continue;
    }
    await client.query("BEGIN");
    try {
      await client.query(await readFile(new URL(name, dir), "utf8"));
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [name]);
      await client.query("COMMIT");
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    }
    console.log(`Applied: ${name}`);
  }
} finally {
  await client.end();
}
