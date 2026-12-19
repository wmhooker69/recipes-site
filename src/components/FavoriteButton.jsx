import { useEffect, useState } from "react";
import "./FavoriteButton.css";

const STORAGE_KEY = "fullplate:favorites";
const EVENT = "favorites:changed";

function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function writeFavorites(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage unavailable (e.g. private mode): the heart still toggles for this visit.
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: ids }));
}

export default function FavoriteButton({ id, title }) {
  // Starts unfavorited so the server HTML matches; the saved state loads after hydration.
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    setFavorite(readFavorites().includes(id));
    const sync = (e) => setFavorite(e.detail.includes(id));
    // Keep other tabs in step too.
    const syncStorage = (e) => {
      if (e.key === STORAGE_KEY) setFavorite(readFavorites().includes(id));
    };
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", syncStorage);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", syncStorage);
    };
  }, [id]);

  const toggle = () => {
    const current = readFavorites().filter((x) => x !== id);
    writeFavorites(favorite ? current : [...current, id]);
    setFavorite(!favorite);
  };

  return (
    <button
      type="button"
      className="favorite-button"
      aria-pressed={favorite}
      aria-label={favorite ? `Remove ${title} from favorites` : `Save ${title} to favorites`}
      title={favorite ? "Remove from favorites" : "Save to favorites"}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}
