"""Opens the local Chroma store, which is saved to disk in <project>/chroma_data."""
from pathlib import Path

import chromadb
from chromadb.config import Settings

# Worked out from this file's location, so it is the same folder wherever you run from.
STORE_DIR = Path(__file__).resolve().parent.parent / "chroma_data"


def get_collection(name="recipes", create=True):
    # PersistentClient writes to disk. chromadb.Client() and EphemeralClient() keep
    # everything in memory and lose it when the script ends.
    client = chromadb.PersistentClient(
        path=str(STORE_DIR), settings=Settings(anonymized_telemetry=False)
    )
    # name picks the collection: "recipes" (Week 8 samples) or "trailhead" (the 216 passages).
    # get_or_create reopens the saved collection instead of replacing it.
    if create:
        return client.get_or_create_collection(name)
    # create=False is for read-only scripts: a missing collection is an error, not a new empty one.
    try:
        return client.get_collection(name)
    except Exception:
        return None
