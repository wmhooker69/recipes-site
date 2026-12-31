"""Writes the "rideready" chunks and their vectors to one JSON file, for the RideReady app.

Run:  rag/.venv/bin/python rag/export_rideready.py
Then: load that file into MongoDB Atlas from the app (see server/scripts/load-ask-chunks.js).
Reads only the "rideready" collection, and changes nothing in the store.
"""
import json
import sys
from pathlib import Path

import chromadb
from chromadb.config import Settings
from store import STORE_DIR

DEFAULT_OUT = Path.home() / "rideready-api" / "server" / "data" / "rideready-chunks.json"
out = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_OUT

client = chromadb.PersistentClient(path=str(STORE_DIR), settings=Settings(anonymized_telemetry=False))
if "rideready" not in [c.name for c in client.list_collections()]:
    sys.exit("There is no rideready collection yet. Run: rag/.venv/bin/python rag/ingest_rideready.py")
saved = client.get_collection("rideready").get(include=["documents", "metadatas", "embeddings"])

chunks = [
    {
        "chunkId": chunk_id,
        "source": meta["source"],
        "section": meta["section"],
        "text": text.split("\n\n", 1)[1],  # drop the "Document > Section" first line; the fields above hold it
        "embedding": [round(float(x), 7) for x in vector],
    }
    for chunk_id, text, meta, vector in zip(saved["ids"], saved["documents"], saved["metadatas"], saved["embeddings"])
]
chunks.sort(key=lambda c: c["chunkId"])
lines = ",\n".join(json.dumps(c, ensure_ascii=False, separators=(",", ":")) for c in chunks)
out.write_text(f'{{"model":"all-MiniLM-L6-v2","chunks":[\n{lines}\n]}}\n', encoding="utf-8")
print(f"{len(chunks)} chunks from {len({c['source'] for c in chunks})} files -> {out}")
