import pg from "pg";

/** Opens a connection. Call `.end()` on the returned client when finished. */
export async function connect(url) {
  if (!url) throw new Error("Database URL is missing. Check that .env exists or the variable is set.");
  const connectionString = new URL(url);
  // Same certificate checks pg does today for "require", stated explicitly.
  connectionString.searchParams.set("sslmode", "verify-full");
  const client = new pg.Client({ connectionString: connectionString.href });
  await client.connect();
  return client;
}
