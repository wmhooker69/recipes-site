"""Searches what is already on disk; adds nothing. Run: python3 rag/search.py "indian curry" """
import sys

from store import get_collection

question = " ".join(sys.argv[1:]) or "indian curry"
collection = get_collection()
print(f"{collection.count()} recipes found on disk")
if collection.count() == 0:
    sys.exit("The store is empty. Run: python3 rag/save.py")

result = collection.query(query_texts=[question], n_results=2)
for text, distance in zip(result["documents"][0], result["distances"][0]):
    print(f"{distance:.2f}  {text}")
