// Shared by the search and cuisine islands so their filters combine:
// a card is shown only when it passes every active filter.

const GRID_SELECTOR = "#recipes-grid [data-cuisine]";
const filters = new Map();

export function getRecipeCards() {
  return Array.from(document.querySelectorAll(GRID_SELECTOR));
}

export function setRecipeFilter(name, test) {
  if (test) filters.set(name, test);
  else filters.delete(name);

  const cards = getRecipeCards();
  let visible = 0;
  for (const card of cards) {
    const show = [...filters.values()].every((fn) => fn(card));
    card.hidden = !show;
    if (show) visible += 1;
  }

  window.dispatchEvent(
    new CustomEvent("recipes:filtered", { detail: { visible, total: cards.length } }),
  );
}
