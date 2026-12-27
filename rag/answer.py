"""Answers a question from the four Trailhead documents, using only the passages it retrieves.

Run:        rag/.venv/bin/python rag/answer.py "How many PTO days do full-time staff get?"
Dry run:    rag/.venv/bin/python rag/answer.py --dry-run "..."   (shows the passages and prompt; no API call)

Steps: retrieve the top 3 passages from the local Chroma store, put them in a context block that
keeps each passage's document name and section, ask Claude to answer from that block only, then
print the answer and its source line. The API key comes from ANTHROPIC_API_KEY in <project>/.env.
"""
import os
import re
import sys
from pathlib import Path

from store import get_collection

TOP_K = 3
MODEL = "claude-sonnet-5-6"
REFUSAL = "I don't know"
ENV_FILE = Path(__file__).resolve().parent.parent / ".env"
PLACEHOLDER_KEYS = {"your-key-here"}

SYSTEM_PROMPT = f"""You answer questions about Trailhead Supply Co. using ONLY the numbered passages in the context block.

Rules:
- Use no outside knowledge. If a fact is not stated in a passage, you do not know it.
- If the passages do not contain the answer, reply with exactly: {REFUSAL}
  Nothing before it, nothing after it, no source line.
- Otherwise, answer in 1-2 sentences, leading with the specific figure or rule. No preamble.
- Then, on its own last line, name the document and section of the passage that holds the answer, copied exactly from that passage's label:
  Source: <document> · <section>
  If the answer needs two passages: Source: <document> · <section> + <document> · <section>"""


def retrieve(question):
    """Returns the TOP_K closest passages, each with its document, section and similarity score."""
    collection = get_collection("trailhead", create=False)  # read-only: never creates or changes the store
    if collection is None or collection.count() == 0:
        sys.exit("The trailhead collection is missing or empty, so there is nothing to search.")
    result = collection.query(query_texts=[question], n_results=TOP_K)
    passages = []
    for doc, meta, dist in zip(result["documents"][0], result["metadatas"][0], result["distances"][0]):
        body = re.sub(r"^[^\n]*\n\n", "", doc, count=1)  # drop the "Document > Section" first line
        passages.append({"source": meta["source"], "section": meta["section"], "text": body, "score": 1 - dist})
    return passages


def context_block(passages):
    """One labelled entry per passage, so the model can name the exact document and section."""
    return "\n\n".join(
        f"[{i}] {p['source']} · {p['section']}\n{p['text']}" for i, p in enumerate(passages, 1)
    )


def ask_claude(question, context):
    import anthropic
    from dotenv import load_dotenv

    load_dotenv(ENV_FILE, override=True)  # the project's .env wins over a key set in the shell
    key = os.environ.get("ANTHROPIC_API_KEY", "").strip()
    if not key or key in PLACEHOLDER_KEYS:  # the .env.example placeholder counts as missing
        sys.exit(f"ANTHROPIC_API_KEY is not set. Add it to {ENV_FILE}")
    # This model always thinks before it answers, and thinking counts toward max_tokens, so the
    # limit is far above the answer's length. It rejects temperature; low effort keeps it brief.
    try:
        reply = anthropic.Anthropic(api_key=key).messages.create(
            model=MODEL,
            max_tokens=4096,
            output_config={"effort": "low"},
            system=SYSTEM_PROMPT,
            messages=[{"role": "user", "content": f"<context>\n{context}\n</context>\n\nQuestion: {question}"}],
        )
    except anthropic.AuthenticationError:
        sys.exit(f"The Claude API rejected ANTHROPIC_API_KEY. Check the key in {ENV_FILE}")
    except anthropic.APIError as error:
        # Status and type only: the error object can carry request details, never print it whole.
        sys.exit(f"The Claude API call failed ({getattr(error, 'status_code', 'no response')}: {type(error).__name__}).")
    text = "".join(block.text for block in reply.content if block.type == "text").strip()
    if reply.stop_reason != "end_turn" or not text:
        sys.exit(f"Claude did not finish an answer (stop reason: {reply.stop_reason}).")
    return text


def split_answer(reply):
    """Separates the answer from its 'Source:' line."""
    lines = reply.splitlines()
    source = next((l.strip() for l in reversed(lines) if l.strip().startswith("Source:")), "")
    answer = "\n".join(l for l in lines if l.strip() != source).strip()
    return answer, source


def is_refusal(answer):
    """True for the refusal even if the model adds a period, quotes or a curly apostrophe."""
    return answer.replace("\u2019", "'").strip(" .\"'").lower() == REFUSAL.lower()


def check_source(source, passages):
    """Warns if a cited document · section is not one of the passages actually retrieved."""
    labels = {f"{p['source']} · {p['section']}" for p in passages}
    cited = [c.strip() for c in source.removeprefix("Source:").split("+") if c.strip()]
    return [c for c in cited if c not in labels]


def print_retrieved(passages):
    """Shows which chunks the answer was built from: score, document and section."""
    print("Retrieved:")
    for p in passages:
        print(f"  {p['score']:.3f}  {p['source']} · {p['section']}")
    print()


def main():
    args = sys.argv[1:]
    dry_run = "--dry-run" in args
    question = " ".join(a for a in args if a != "--dry-run").strip()
    if not question:
        sys.exit('Usage: rag/.venv/bin/python rag/answer.py "your question"\n'
                 '       (add --dry-run to see the passages and prompt without calling Claude)')

    passages = retrieve(question)
    context = context_block(passages)

    if dry_run:
        print_retrieved(passages)
        print("CONTEXT BLOCK\n" + context)
        print("\nSYSTEM PROMPT\n" + SYSTEM_PROMPT)
        return

    print_retrieved(passages)  # before the API call, so it shows even if the call fails
    reply = ask_claude(question, context)
    answer, source = split_answer(reply)
    if is_refusal(answer):
        print(REFUSAL)
        return

    print(answer)
    print(source or "Source: (missing — the reply named no source)")
    if not source:
        print("WARNING: the answer does not name a source document and section.", file=sys.stderr)
    for bad in check_source(source, passages):
        print(f"WARNING: cited '{bad}' is not one of the retrieved passages.", file=sys.stderr)


if __name__ == "__main__":
    main()
