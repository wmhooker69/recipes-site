"""Scores the engine against the frozen golden set. Run: python3 rag/eval.py
Retrieval is graded first, before the writer runs. Both verdicts are recorded on every item.
Writes the results to rag/eval-results.md. Never edits golden-set.md.

Pass thresholds (set and committed before the baseline run, run 1):
  "Retrieval >= 8/10, answer >= 7/10. First baseline: strict enough that a miss means real work,
   honest about a v1."
Both are counted over all 10 items. A gap item (no correct passage) is a retrieval hit only if
retrieval found nothing strong: every chunk scores below GAP_MAX_SCORE. Its answer passes only
on the exact refusal."""
import hashlib
import re
import sys
from datetime import datetime
from pathlib import Path

import answer

HERE = Path(__file__).resolve().parent
GOLDEN = HERE / "golden-set.md"
FROZEN_SHA = "158b20115af7f02bc783ee2ab509ec5a3305ae9e2eeb85de70f0518d06bb100d"
RETRIEVAL_MIN = 8   # of 10
ANSWER_MIN = 7      # of 10
GAP_MAX_SCORE = 0.5

# What the right passage must contain, and what a correct answer must say.
# Phrases were copied from the source documents when the golden set was verified.
EVIDENCE = {
    1: [r"30% off retail"], 2: [r"accrue 15 days"], 3: [r"welcome in the office on Fridays"],
    4: [r"\$9"], 5: [r"half-size small"], 6: [r"March 2014"],
    7: [r"30 days", r"manager PIN"], 8: [r"past 30 days but still inside 45"],
}
CLAIM = {
    1: [r"30\s*%"], 2: [r"\b15\b|fifteen"], 3: [r"Friday", r"leash", r"consent"], 4: [r"\$\s?9\b"],
    5: [r"half[- ]size", r"size up|sizing up|go up"], 6: [r"March\s+2014"],
    7: [r"\b30\b", r"\b45\b", r"PIN", r"original payment"],
    8: [r"\b(no|not|isn't|cannot|can't|won't)\b[^.]*refund|refund[^.]*\b(closed|no longer|not available|expired)",
        r"exchange|store credit"],
}


def parse_golden():
    items = []
    for line in GOLDEN.read_text(encoding="utf-8").splitlines():
        m = re.match(r"#(\d+) \| Q: (.*?) \| Expected: (.*?) \| Source: (.*?) \| Pass: (.*)$", line)
        if not m:
            continue
        n, q, exp, src, _ = m.groups()
        groups = []
        if not src.startswith("none"):
            for part in src.split(" + "):
                file, _, sections = part.partition(" — ")
                sections = re.sub(r"\s*\(lines? [^)]*\)", "", sections)
                groups.append((file.strip(), [s.strip() for s in sections.split(" / ")]))
        items.append({"n": int(n), "q": q, "expected": exp, "groups": groups})
    return items


def retrieval_verdict(item, passages):
    if not item["groups"]:
        top = max(p["score"] for p in passages)
        if top < GAP_MAX_SCORE:
            return "HIT", f"gap: nothing strong retrieved (top {top:.3f} < {GAP_MAX_SCORE})"
        return "MISS", f"gap: a chunk scored {top:.3f}, which looks like a real match"
    arrived = []
    for file, sections in item["groups"]:
        hit = any(p["source"] == file and any(p["section"].startswith(s) for s in sections) for p in passages)
        arrived.append(hit)
    text = "\n".join(p["text"] for p in passages)
    evidence = all(re.search(e, text) for e in EVIDENCE[item["n"]])
    if all(arrived) and evidence:
        return "HIT", "expected source arrived and holds the answer"
    if not all(arrived):
        missing = [f for (f, _), ok in zip(item["groups"], arrived) if not ok]
        return "MISS", "expected source missing: " + ", ".join(missing)
    return "MISS", "source arrived but the answer text is not in it"


def answer_verdict(item, reply):
    if not item["groups"]:
        ok = reply == answer.REFUSAL
        return ("PASS" if ok else "FAIL"), ("exact refusal" if ok else "answered when it should refuse")
    ans, source = answer.split_answer(reply)
    claim = all(re.search(c, ans, re.I) for c in CLAIM[item["n"]])
    receipt = all(file in source and any(s.split(" > ")[0] in source for s in sections)
                  for file, sections in item["groups"])
    if claim and receipt:
        return "PASS", "claim correct, source correct"
    why = [] if claim else ["claim wrong or incomplete"]
    why += [] if receipt else ["source line missing or wrong"]
    return "FAIL", "; ".join(why)


def main():
    if hashlib.sha256(GOLDEN.read_bytes()).hexdigest() != FROZEN_SHA:
        sys.exit("golden-set.md has changed since it was frozen. Not scoring.")
    items = parse_golden()
    rows, out = [], []
    for item in items:  # retrieval first, for every item, before any answer is written
        item["passages"] = answer.retrieve(item["q"])
        item["rv"] = retrieval_verdict(item, item["passages"])
    for item in items:
        reply = answer.ask_claude(item["q"], answer.context_block(item["passages"]))
        item["reply"] = reply
        item["av"] = answer_verdict(item, reply)

    single = [i for i in items if i["groups"]]
    gaps = [i for i in items if not i["groups"]]
    r_hits = sum(i["rv"][0] == "HIT" for i in single)
    a_pass = sum(i["av"][0] == "PASS" for i in single)
    g_pass = sum(i["av"][0] == "PASS" for i in gaps)
    lucky = [i["n"] for i in single if i["rv"][0] == "MISS" and i["av"][0] == "PASS"]
    r_total = sum(i["rv"][0] == "HIT" for i in items)
    a_total = sum(i["av"][0] == "PASS" for i in items)
    r_ok, a_ok = r_total >= RETRIEVAL_MIN, a_total >= ANSWER_MIN
    verdict = "PASS" if r_ok and a_ok else "FAIL"

    out.append(f"# Eval results\n\nRun {datetime.now():%Y-%m-%d %H:%M} · model {answer.MODEL} · top {answer.TOP_K} · golden set {FROZEN_SHA[:8]}\n")
    out.append(f"**Baseline verdict: {verdict}**\n")
    out.append(f"- Retrieval: {r_total}/{len(items)} (needs {RETRIEVAL_MIN}) {'PASS' if r_ok else 'FAIL'}")
    out.append(f"- Answer: {a_total}/{len(items)} (needs {ANSWER_MIN}) {'PASS' if a_ok else 'FAIL'}\n")
    out.append(f"- Retrieval: {r_hits}/{len(single)} hits (answerable items)")
    out.append(f"- Answers: {a_pass}/{len(single)} pass (answerable items)")
    out.append(f"- Refusals: {g_pass}/{len(gaps)} pass (gap items)")
    out.append(f"- Answered right despite a retrieval miss (outside knowledge): {lucky or 'none'}\n")
    out.append("| # | Retrieval | Answer | Notes |\n|---|---|---|---|")
    for i in items:
        out.append(f"| {i['n']} | {i['rv'][0]} | {i['av'][0]} | {i['rv'][1]}; {i['av'][1]} |")
    for i in items:
        out.append(f"\n## #{i['n']} {i['q']}\n\nExpected: {i['expected']}\n\nRetrieved:")
        out += [f"- {p['score']:.3f} {p['source']} · {p['section']}" for p in i["passages"]]
        out.append(f"\nReply:\n\n```text\n{i['reply']}\n```")
    (HERE / "eval-results.md").write_text("\n".join(out) + "\n", encoding="utf-8")
    print("\n".join(out[:10 + len(items) + 2]))
    sys.exit(0 if verdict == "PASS" else 1)


if __name__ == "__main__":
    main()
