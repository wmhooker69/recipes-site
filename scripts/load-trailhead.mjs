// Loads the Trailhead chunks and their embeddings into Postgres.
//
//   DATABASE_URL=<owner connection string> node scripts/load-trailhead.mjs "<corpus folder>"
//
// The corpus folder holds move-2.json (chunks) and move-3.json (embeddings). Use a login that can
// create extensions and tables (the branch owner), not the app's read-only login.
// Runs in one transaction: afterwards the table holds exactly these chunks, or nothing changed.

import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import pg from "pg";

const folder = process.argv[2];
if (!folder || !process.env.DATABASE_URL) {
  console.error('Usage: DATABASE_URL=... node scripts/load-trailhead.mjs "<corpus folder>"');
  process.exit(1);
}

const chunksFile = readFileSync(join(folder, "move-2.json"));
const chunks = JSON.parse(chunksFile.toString("utf8"));
const embedded = JSON.parse(readFileSync(join(folder, "move-3.json"), "utf8"));

// Refuse to load vectors that were made from a different version of the chunks.
const hash = createHash("sha256").update(chunksFile).digest("hex");
if (hash !== embedded.chunks_sha256) throw new Error("move-3.json was not made from this move-2.json");
const vectors = embedded.vectors;
if (vectors.length !== chunks.length) throw new Error(`${chunks.length} chunks but ${vectors.length} vectors`);
chunks.forEach((chunk, i) => {
  if (vectors[i].id !== chunk.id) throw new Error(`Chunk ${i}: ${chunk.id} does not match vector ${vectors[i].id}`);
  if (vectors[i].embedding.length !== 384) throw new Error(`${chunk.id}: vector has ${vectors[i].embedding.length} numbers`);
});

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  await client.query("BEGIN");
  await client.query(readFileSync(new URL("../db/trailhead.sql", import.meta.url), "utf8"));
  // One statement for all rows (one trip to the database instead of one per chunk).
  await client.query(
    `INSERT INTO trailhead_chunks (id, source, section, part, content, embedding)
     SELECT id, source, section, part, content, embedding::vector
     FROM unnest($1::text[], $2::text[], $3::text[], $4::text[], $5::text[], $6::text[])
       AS t(id, source, section, part, content, embedding)
     ON CONFLICT (id) DO UPDATE SET source = excluded.source, section = excluded.section,
       part = excluded.part, content = excluded.content, embedding = excluded.embedding`,
    [
      chunks.map((c) => c.id),
      chunks.map((c) => c.source),
      chunks.map((c) => c.section || "(introduction)"),
      chunks.map((c) => c.part),
      chunks.map((c) => c.text),
      vectors.map((v) => JSON.stringify(v.embedding)),
    ],
  );
  // Remove chunks left over from an older load, so the table matches the files exactly.
  await client.query("DELETE FROM trailhead_chunks WHERE NOT (id = ANY($1))", [chunks.map((c) => c.id)]);
  const { rows } = await client.query("SELECT count(*)::int AS n FROM trailhead_chunks");
  if (rows[0].n !== chunks.length) throw new Error(`Table has ${rows[0].n} rows, expected ${chunks.length}`);
  await client.query("COMMIT");
  console.log(`Loaded ${rows[0].n} chunks into trailhead_chunks.`);
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  await client.end();
}
