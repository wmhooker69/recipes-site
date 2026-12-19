import { useEffect, useState } from "react";
import { setRecipeFilter } from "../lib/recipeFilters.js";
import "./RecipeSearch.css";

export default function RecipeSearch() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    const onFiltered = (e) => setResult(e.detail);
    window.addEventListener("recipes:filtered", onFiltered);
    return () => window.removeEventListener("recipes:filtered", onFiltered);
  }, []);

  useEffect(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    setRecipeFilter(
      "search",
      terms.length
        ? (card) => terms.every((term) => (card.dataset.search ?? "").includes(term))
        : null,
    );
  }, [query]);

  const trimmed = query.trim();
  let status = "";
  if (trimmed && result) {
    status =
      result.visible === 0
        ? `No recipes match “${trimmed}”.`
        : `${result.visible} of ${result.total} recipes`;
  }

  return (
    <form className="recipe-search" role="search" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="recipe-search-input">Search recipes</label>
      <div className="recipe-search__row">
        <input
          id="recipe-search-input"
          type="search"
          placeholder="Try “chickpea” or “shrimp”"
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="recipe-search__status" aria-live="polite">{status}</span>
      </div>
    </form>
  );
}
