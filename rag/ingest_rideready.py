"""Loads the RideReady documents into the "rideready" collection, next to "trailhead" and "recipes".

Dry run:  python3 rag/ingest_rideready.py --dry-run    (shows the chunks; saves nothing)
Load:     python3 rag/ingest_rideready.py

Same rules as the Trailhead load: one chunk per section, never mixing two sections; every chunk
starts with a "Document > Section" label; the text before the first heading is its own chunk; and
nothing over 240 tokens, because the embedding model ignores anything past 256.
Safe to run again: it updates chunks by id and removes ones whose section is gone.
"""
import os
import re
import sys
from pathlib import Path

COLLECTION = "rideready"
MAX_TOKENS = 240
# The folder name "School " really does end in a space.
CORPUS = Path(os.environ.get("RIDEREADY_CORPUS", Path.home() / "Desktop" / "School " / "ride-ready-corpus"))


def chunk_file(path):
    """Returns one chunk per "## " section, plus one for the introduction."""
    text = path.read_text(encoding="utf-8").strip()
    title_line, _, rest = text.partition("\n")
    if not title_line.startswith("# "):
        sys.exit(f"{path.name}: the first line is not a '# ' title.")
    title = title_line[2:].strip()
    intro, *sections = re.split(r"^## ", rest, flags=re.MULTILINE)

    parts = [("(introduction)", title, intro.strip())] if intro.strip() else []
    for block in sections:
        heading, _, body = block.partition("\n")
        heading = heading.strip()
        parts.append((heading, f"{title} > {heading}", body.strip()))
    return [
        {
            "id": f"{path.stem}-{i:03d}",
            "text": f"{label}\n\n{body}",
            "meta": {"source": path.name, "section": section, "part": "1/1"},
        }
        for i, (section, label, body) in enumerate(parts, 1)
    ]


def check_sizes(chunks):
    """Stops if a chunk is too long, instead of letting the model silently drop its ending."""
    from chromadb.utils.embedding_functions import DefaultEmbeddingFunction
    from chromadb.utils.embedding_functions.onnx_mini_lm_l6_v2 import ONNXMiniLM_L6_V2

    DefaultEmbeddingFunction()(["warm-up"])  # downloads the model the first time
    tokenizer = ONNXMiniLM_L6_V2().tokenizer
    tokenizer.no_truncation()
    tokenizer.no_padding()
    sizes = {c["id"]: len(tokenizer.encode(c["text"]).ids) for c in chunks}
    too_long = {i: n for i, n in sizes.items() if n > MAX_TOKENS}
    if too_long:
        sys.exit(f"Over {MAX_TOKENS} tokens, so split these sections first: {too_long}")
    return max(sizes.values())


def open_cosine_collection():
    """Opens or creates the collection with cosine distance, like "trailhead", so scores compare.

    store.get_collection() would create it with Chroma's default, squared L2.
    """
    import chromadb
    from chromadb.config import Settings
    from store import STORE_DIR

    client = chromadb.PersistentClient(path=str(STORE_DIR), settings=Settings(anonymized_telemetry=False))
    collection = client.get_or_create_collection(COLLECTION, configuration={"hnsw": {"space": "cosine"}})
    space = client.get_collection(COLLECTION).configuration["hnsw"]["space"]
    if space != "cosine":
        sys.exit(f"The saved {COLLECTION} collection uses {space} distance, not cosine. Nothing was changed.")
    return collection


def main():
    files = sorted(CORPUS.glob("*.md"))
    if not files:
        sys.exit(f"No .md files in {CORPUS}")
    chunks = []
    for path in files:
        found = chunk_file(path)
        chunks += found
        print(f"  {len(found):3d}  {path.name}")
    print(f"{len(chunks)} chunks from {len(files)} files; longest is {check_sizes(chunks)} tokens")
    if "--dry-run" in sys.argv[1:]:
        for c in chunks:
            print(f"  {c['id']}  {c['meta']['section']}")
        print("Dry run: nothing saved.")
        return

    from store import get_collection

    collection = open_cosine_collection()
    ids = [c["id"] for c in chunks]
    collection.upsert(ids=ids, documents=[c["text"] for c in chunks], metadatas=[c["meta"] for c in chunks])
    stale = sorted(set(collection.get(include=[])["ids"]) - set(ids))
    if stale:
        collection.delete(ids=stale)

    print("Store now holds:")
    for name in ("recipes", "trailhead", COLLECTION):
        print(f"  {name}: {get_collection(name).count()}")
    if collection.count() != len(chunks):
        sys.exit(f"MISMATCH: expected {len(chunks)} in {COLLECTION}.")


if __name__ == "__main__":
    main()
