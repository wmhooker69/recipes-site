"""Searches the "rideready" collection; adds nothing and calls no API.

Run:  python3 rag/search_rideready.py "Does a Ryker Rally take the same rear tire as a Ryker?"
"""
import sys

import chromadb
from chromadb.config import Settings
from store import STORE_DIR

question = " ".join(sys.argv[1:]).strip()
if not question:
    sys.exit('Usage: python3 rag/search_rideready.py "your question"')

client = chromadb.PersistentClient(path=str(STORE_DIR), settings=Settings(anonymized_telemetry=False))
if "rideready" not in [c.name for c in client.list_collections()]:
    sys.exit("There is no rideready collection yet. Run: python3 rag/ingest_rideready.py")
collection = client.get_collection("rideready")
print(f"{collection.count()} chunks in rideready")

result = collection.query(query_texts=[question], n_results=3)
for doc, meta, distance in zip(result["documents"][0], result["metadatas"][0], result["distances"][0]):
    # 1 - cosine distance = similarity: 1 means the same meaning, 0 means unrelated.
    print(f"\n{1 - distance:.3f}  {meta['source']} · {meta['section']}")
    print("  " + doc.split("\n\n", 1)[1].replace("\n", "\n  "))
