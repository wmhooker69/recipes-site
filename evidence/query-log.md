# Retrieval test log

Run 2026-12-21 16:23 against the `trailhead` collection (216 chunks) in `recipes-site/chroma_data`.
Score = cosine similarity (1 = identical meaning, 0 = unrelated).

Pass rule, set before each query ran: the **top** result must come from the expected section **and** contain the answer.

## Query 1: Meaning only (HR policy)

**Query:** My puppy wants to hang out with me while I'm on shift — okay?

**Expected:** section "11. Pet Policy", containing "Animals are welcome in the office on Fridays, provided they are leashed and other team members consent."

**Top result:** `employee-handbook-056` (employee-handbook.md), score **0.447**

```text
Employee Handbook > 11. Pet Policy

We're an outdoor shop, and a lot of us share our lives — and our trails — with animals. We've made a little room for that at work, within sensible limits.

Animals are welcome in the office on Fridays, provided they are leashed and other team members consent.

That's the policy, and here's how it works in practice:

- Fridays only. Bringing an animal in is a Friday thing, not an every-day thing. The rest of the week, please leave pets at home.
- Leashed and under control. Animals stay leashed and with their owner. Your animal is your responsibility the entire time it's in the building.
- With everyone's consent. "Other team members consent" means exactly that — if a coworker on the floor or in the office isn't comfortable, for any reason, the animal can't be in the shared space with them. Allergies, nervousness, and personal preference all count, and nobody has to explain themselves. Check before you bring an animal around the team.
```

Runners-up: `employee-handbook-057` 0.394 (11. Pet Policy); `employee-handbook-025` 0.372 (5. Your Work Schedule & Hours > Shifts)

Right section: yes. Contains the answer: yes. Content words shared with the query: none.

**Verdict: PASS.** The top result is the pet policy chunk, and it contains the rule (Fridays, leashed, coworkers consent). This query **won on meaning alone**: none of its content words appear in that chunk. The query says *puppy, hang out, shift, okay*; the chunk says *animals, pets, welcome, office, Fridays*. The model matched *puppy* to *animals* and *hang out with me at work* to *welcome in the office* without sharing a single word.

## Query 2: Exact fact, with a conflicting source

**Query:** Is shipping free to Hawaii on a $100 order?

**Expected:** section "SECTION 6 — SHIPPING ZONES & RATES", containing "Orders to Alaska and Hawaii do not qualify for free shipping"

**Top result:** `returns-shipping-policy-018` (returns-shipping-policy.txt), score **0.664**

```text
Returns & Shipping Policy > SECTION 6 — SHIPPING ZONES & RATES

Orders shipped to Alaska or Hawaii are charged the Zone 3 rate of $12 plus a $15 surcharge, for a total of $27. The surcharge reflects the higher cost carriers charge us to reach these destinations.

Free standard shipping over $75. Any order with a merchandise subtotal over $75, shipping anywhere in the contiguous United States, ships free via standard shipping. This applies to any zone in the lower 48 — Zone 1, Zone 2, or Zone 3. The free-shipping threshold is calculated on the merchandise subtotal before tax. Orders to Alaska and Hawaii do not qualify for free shipping because of the surcharge, though the surcharge structure above still applies.

A few clarifications to help you understand which rate applies to your order.
```

Runners-up: `product-faq-028` 0.607 (Shipping & Returns > Q: How much is shipping, and is any of it free?); `returns-shipping-policy-019` 0.593 (SECTION 6 — SHIPPING ZONES & RATES)

Right section: yes. Contains the answer: yes. Content words shared with the query: free, hawaii, order, shipping.

**Verdict: PASS.** The top result has the correct answer: orders to Hawaii **do not** get free shipping, even over $75 ($12 plus a $15 surcharge = $27). This matters because the FAQ chunk ranked a close 2nd (0.607) and says free shipping applies to *every order over $75*, which would give the wrong answer for Hawaii. The right chunk won, but only by 0.06, so this conflict should be fixed in the source documents.

## Query 3: Slang for a procedure

**Query:** I forgot to punch in this morning, what now?

**Expected:** section "6. Pay & Timekeeping > Clocking in and out", containing "If you forget to clock in"

**Top result:** `employee-handbook-076` (employee-handbook.md), score **0.227**

```text
Employee Handbook > 15. Workplace Safety > Emergencies and incident reporting

- Know where the fire extinguishers, exits, and first-aid kit are. If you don't, ask your manager today.
- In a true emergency, get yourself and others to safety first, then call 911.
- Report every injury, near-miss, or unsafe condition to your manager as soon as it happens — even small ones, and even if no one was hurt. We document incidents so we can fix the cause and so any needed medical care and paperwork are handled properly. Reporting a safety problem will never get you in trouble; hiding one might.
```

Runners-up: `employee-handbook-080` 0.226 (16. Anti-Harassment & Respectful Workplace > No retaliation); `employee-handbook-049` 0.211 (9. Code of Conduct > Discipline)

Right section: no. Contains the answer: no. Content words shared with the query: none.

**Verdict: FAIL.** The top result is about reporting injuries, which has nothing to do with clocking in. The answer is in `employee-handbook-029` ("If you forget to clock in... tell your manager the same day"), but that chunk ranked **14th of 216** with a score of 0.144. The handbook always says *clock in*, never *punch in*, and the model did not connect the two. Rerun with *clock in* instead of *punch in*, the correct chunk ranks 1st (0.398). Also, all three top scores were low (0.21-0.23), a sign the store had no good match. A real system should treat a best score this low as "I don't know" rather than answer from it.

## Query 4: Meaning only (leaving the job)

Run 2026-12-22 18:35 against the same `trailhead` collection (216 chunks, cosine). The pet-policy query was rerun first and scored 0.447 again, so these scores are comparable with the ones above.

**Query:** I'm quitting — who do I tell, and how far ahead?

**Expected:** section "18. Leaving Trailhead / Returning Equipment > Giving notice", containing "If you're resigning, we appreciate at least two weeks' written notice to your manager."

**Top result:** `employee-handbook-086` (employee-handbook.md), score **0.371**

```text
Employee Handbook > 18. Leaving Trailhead / Returning Equipment > Giving notice

If you're resigning, we appreciate at least two weeks' written notice to your manager. It lets us plan coverage and wrap things up well, and it helps us part on good terms — Pinedale is a small town, and references matter.
```

Runners-up: `employee-handbook-089` 0.357 (18. Leaving Trailhead > Leaving well); `employee-handbook-085` 0.347 (18. Leaving Trailhead); `employee-handbook-093` 0.309 (A Few Final Notes > One last thing); `employee-handbook-049` 0.305 (9. Code of Conduct > Discipline)

Right section: yes. Contains the answer: yes. Content words shared with the query: none.

**Verdict: PASS.** The top result answers both halves of the question: tell *your manager*, *at least two weeks* ahead. It **won on meaning alone**: the query says *quitting, tell, who, how far ahead*; the chunk says *resigning, notice, your manager, at least two weeks*. No content word is shared. The model matched *quitting* to *resigning* and *tell* to *notice*.

Caution: the margin is narrow. The top three results are all from section 18 and sit within 0.024 of each other, and 0.371 is a modest score. The model found the right section clearly, but picking the exact chunk inside it was close.

Not tested as a meaning query: "if a termination occurs who would be responsible for the notification". No passage in the corpus says who tells an employee they are being let go; the closest are the at-will clause ("with or without notice") and the resignation rule above. With no correct passage to return, any top result would be a false pass.

## Query 5: Plain keyword question (PTO)

Run 2026-12-22 18:38 against the same `trailhead` collection (216 chunks, cosine).

**Query:** What is the PTO policy

**Expected:** section "7. Paid Time Off & Holidays", in a chunk that states the policy, such as "Full-time employees accrue 15 days of paid time off per year" (`employee-handbook-032`).

**Top result:** `employee-handbook-031` (employee-handbook.md), score **0.498**

```text
Employee Handbook > 7. Paid Time Off & Holidays

This section covers our paid time off (PTO) and paid holidays, and how to request time away.
```

Runners-up: `employee-handbook-087` 0.453 (18. Leaving Trailhead > Your final paycheck); `employee-handbook-032` 0.411 (7. Paid Time Off & Holidays > PTO accrual); `employee-handbook-035` 0.356 (How to request time off); `employee-handbook-036` 0.353 (Part-time and seasonal accrual)

Right section: yes. Contains the answer: no. Content words shared with the query: pto.

**Verdict: FAIL.** The top result is the one-sentence intro to the PTO section. It names the topic but gives none of the policy: no 15 days, no 8 holidays, no two weeks' notice. The chunk with the answer ranked 3rd, behind a final-paycheck chunk that also mentions PTO and *policy*. This is not a test of meaning: *PTO* appears in both the query and the top chunk, so the match rests on a shared keyword. It also confirms the weakness flagged in move 2: tiny intro chunks score well because they are almost entirely the section's topic, yet they hold no answer. Merging each intro into the chunk that follows would fix it.

## Query 6: Meaning only, with a distracting keyword (violence)

Run 2026-12-22 18:42 against the same `trailhead` collection (216 chunks, cosine).

**Query:** what happens if I slap a customer

**Expected:** section "9. Code of Conduct > Discipline", containing "serious misconduct (theft, violence, harassment, working impaired, falsifying time records) can lead to immediate termination" (`employee-handbook-049`).

**Top result:** `employee-handbook-051` (employee-handbook.md), score **0.540**

```text
Employee Handbook > 9. Code of Conduct > How we treat customers

When someone brings in worn or broken gear, our first instinct is whether Lewis can fix it. "Repair, don't replace" is a customer promise, not just an internal one.
- Own the problem. If a customer has an issue, help them even if it isn't "your" area. Get the right person if you need to, but don't pass people around like a hot potato.
- Handle returns gracefully. Follow our return and rental policies as written, and bring a manager in for anything outside them. A calm, fair return turns a frustrated person into a repeat customer.

When you're unsure how to handle a tricky customer situation, get Rosa or a manager. Stepping back to bring in help is always the right call — it's never a failure.
```

Runners-up: `store-operations-manual-021` 0.497 (5. Handling a Customer Complaint); `store-operations-manual-022` 0.483 (5. Handling a Customer Complaint); `employee-handbook-078` 0.469 (16. Anti-Harassment > What's prohibited); `employee-handbook-050` 0.443 (9. Code of Conduct > How we treat customers). The correct chunk, `employee-handbook-049`, ranked **9th** at 0.403.

Right section: no. Contains the answer: no. Content words shared with the query: customer.

**Verdict: FAIL.** The top result is about customer service, not about hitting anyone, and says nothing about consequences. The answer chunk shares no content words with the query: the query says *slap, happens*; the chunk says *violence, serious misconduct, immediate termination*. The model did not connect *slap* to *violence*. Instead the shared word *customer* pulled every customer-service chunk above it. This is the reverse of Query 1: one strong keyword in the query outweighed the meaning.

## Summary

| # | Query | Top result | Score | Verdict |
|---|---|---|---|---|
| 1 | puppy on shift | employee-handbook-056 (Pet Policy) | 0.447 | PASS, meaning only |
| 2 | Hawaii free shipping | returns-shipping-policy-018 (Shipping Zones & Rates) | 0.664 | PASS, narrow win over a conflicting FAQ |
| 3 | forgot to punch in | employee-handbook-076 (Incident reporting) | 0.227 | FAIL, slang not matched |
| 4 | quitting, who to tell | employee-handbook-086 (Giving notice) | 0.371 | PASS, meaning only, narrow margin |
| 5 | PTO policy | employee-handbook-031 (PTO section intro) | 0.498 | FAIL, right section but no answer; keyword match |
| 6 | slap a customer | employee-handbook-051 (How we treat customers) | 0.540 | FAIL, keyword "customer" beat meaning; answer ranked 9th |

Note: the pass rules were set before each query ran. I tried several phrasings for query 1 to find one that shared no words with the pet policy; one of them ("Can Rover keep me company during my shift?") retrieved a scheduling chunk instead.
