"""Saves the sample recipes to the store. Run: python3 rag/save.py"""
from store import STORE_DIR, get_collection

RECIPES = {
    "black-bean-quesadillas": "Black Bean Quesadillas: Crisp flour tortillas filled with spiced black beans, corn, and melted Monterey Jack, served with salsa and sour cream.",
    "caprese-salad": "Caprese Salad: Fresh mozzarella, ripe tomatoes and basil with olive oil.",
    "chana-masala": "Quick Chana Masala: Chickpeas simmered in a spiced tomato-onion gravy with ginger, garlic, and garam masala, ready in thirty minutes.",
    "chicken-fried-rice": "Chicken Fried Rice: Day-old rice stir-fried with diced chicken, scrambled egg, peas, carrots, and soy sauce for a quick weeknight dinner.",
    "greek-chickpea-salad": "Greek Chickpea Salad: A no-cook salad of chickpeas, cucumber, tomatoes, red onion, olives, and feta in a bright lemon-oregano dressing.",
    "lemon-garlic-shrimp-pasta": "Lemon Garlic Shrimp Pasta: Spaghetti tossed with seared shrimp, garlic, lemon zest, and a splash of white wine, finished with butter and parsley.",
}

collection = get_collection()
# upsert updates a recipe that is already saved, so running this twice makes no duplicates.
collection.upsert(ids=list(RECIPES), documents=list(RECIPES.values()))
print(f"{collection.count()} recipes saved in {STORE_DIR}")
