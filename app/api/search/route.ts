import { pool, requireDatabase } from "../../../lib/db";
import { embed } from "../../../lib/embed";
import { log } from "../../../lib/log";

// POST /api/search with a JSON body: { "query": "your question" }
// POST, not GET, so the question stays out of web addresses, browser history and server access logs.
// Turns the question into a vector with the same model that embedded the documents
// (all-MiniLM-L6-v2), then returns the closest passages from the trailhead_chunks table
// (db/trailhead.sql), using pgvector's cosine distance.

export const dynamic = "force-dynamic";

const MAX_QUERY_CHARS = 300;
const RESULTS = 3;
// Query 3 in the retrieval test failed with a best score of 0.23; correct matches scored 0.40 or more.
const WEAK_MATCH_BELOW = 0.3;

type Row = { id: string; source: string; section: string; content: string; distance: number };

export async function POST(request: Request) {
  const started = performance.now();
  const body: unknown = await request.json().catch(() => null);
  const raw = (body as { query?: unknown } | null)?.query;
  const query = typeof raw === "string" ? raw.trim() : "";

  if (!query || query.length > MAX_QUERY_CHARS) {
    log.warn("search.rejected", {
      reason: query ? "too_long" : "empty_or_missing",
      query_chars: query.length,
      ms: Math.round(performance.now() - started),
    });
    return Response.json(
      { error: `Type a question of 1 to ${MAX_QUERY_CHARS} characters.` },
      { status: 400 },
    );
  }

  // The question is a debug line: it prints in development (LOG_LEVEL=debug) and stays out of
  // production logs (LOG_LEVEL=info). redact() still hides emails, card numbers and tokens in it.
  log.debug("search.received", { query, query_chars: query.length });

  try {
    requireDatabase();
    const vector = JSON.stringify(await embed(query));
    // <=> is cosine distance. 216 rows, so every row is compared: exact, no index needed.
    const { rows } = await pool.query<Row>(
      `SELECT id, source, section, content, embedding <=> $1::vector AS distance
       FROM trailhead_chunks ORDER BY distance LIMIT $2`,
      [vector, RESULTS],
    );

    const passages = rows.map((row) => ({
      id: row.id,
      source: row.source,
      section: row.section,
      // Cosine distance to similarity: 1 means the same meaning, 0 means unrelated.
      score: Math.round((1 - Number(row.distance)) * 1000) / 1000,
      // Each chunk starts with a "Document > Section" label line; the page shows that separately.
      text: row.content.replace(/^[^\n]*\n\n/, ""),
    }));
    const topScore = passages[0]?.score ?? 0;

    // No question text at info level: people may type personal details into a search box.
    log.info("search.finished", {
      query_chars: query.length,
      results: passages.length,
      top_id: passages[0]?.id ?? "none",
      top_score: topScore,
      ms: Math.round(performance.now() - started),
    });

    return Response.json({ weakMatch: topScore < WEAK_MATCH_BELOW, passages });
  } catch (error) {
    log.error("search.failed", { message: error instanceof Error ? error.message : String(error) });
    return Response.json({ error: "Search is not available right now." }, { status: 503 });
  }
}
