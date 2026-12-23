"use client";

import { useState, type FormEvent } from "react";

type Passage = { id: string; source: string; section: string; score: number; text: string };
type Answer = { weakMatch: boolean; passages: Passage[] };

export function SearchBox() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function search(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? "Search failed.");
      setAnswer(body);
    } catch (e) {
      setAnswer(null);
      setError(e instanceof Error ? e.message : "Search failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section aria-labelledby="search-heading">
      <h2 id="search-heading">Search the Trailhead documents</h2>
      <form onSubmit={search} role="search">
        <label htmlFor="search-query">Question</label>{" "}
        <input
          id="search-query"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          maxLength={300}
          required
          size={50}
          placeholder="Can I bring my dog to work?"
        />{" "}
        <button type="submit" disabled={loading}>
          {loading ? "Searching…" : "Search"}
        </button>
      </form>

      <div aria-live="polite">
        {error && <p role="alert">{error}</p>}
        {answer?.weakMatch && (
          <p>
            <strong>No strong match.</strong> These passages may not answer your question.
          </p>
        )}
        {answer && (
          <ol>
            {answer.passages.map((p) => (
              <li key={p.id}>
                <p>
                  <strong>{p.section}</strong> ({p.source}) · score {p.score.toFixed(3)}
                </p>
                <p style={{ whiteSpace: "pre-wrap" }}>{p.text}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
