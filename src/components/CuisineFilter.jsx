import { useEffect, useState } from "react";
import { getRecipeCards, setRecipeFilter } from "../lib/recipeFilters.js";
import "./CuisineFilter.css";

const ALL = "all";

export default function CuisineFilter({ cuisines }) {
  const [selected, setSelected] = useState(ALL);
  const [cuisineCount, setCuisineCount] = useState(null);

  useEffect(() => {
    setRecipeFilter("cuisine", (card) => selected === ALL || card.dataset.cuisine === selected);
    setCuisineCount(
      getRecipeCards().filter((card) => selected === ALL || card.dataset.cuisine === selected).length,
    );
  }, [selected]);

  const options = [ALL, ...cuisines];

  return (
    <div className="cuisine-filter">
      <div className="cuisine-filter__buttons" role="group" aria-label="Filter recipes by cuisine">
        {options.map((cuisine) => (
          <button
            key={cuisine}
            type="button"
            aria-pressed={selected === cuisine}
            onClick={() => setSelected(cuisine)}
          >
            {cuisine === ALL ? "All" : cuisine}
          </button>
        ))}
      </div>
      <p className="cuisine-filter__status" aria-live="polite">
        {cuisineCount === 0 && `No ${selected} recipes yet.`}
      </p>
    </div>
  );
}
