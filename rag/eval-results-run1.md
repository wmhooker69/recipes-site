# Eval results

Run 2026-12-27 11:47 · model claude-sonnet-5-6 · top 3 · golden set 158b2011

**Baseline verdict: PASS**

- Retrieval: 8/10 (needs 8) PASS
- Answer: 8/10 (needs 7) PASS

- Retrieval: 6/8 hits (answerable items)
- Answers: 6/8 pass (answerable items)
- Refusals: 2/2 pass (gap items)
- Answered right despite a retrieval miss (outside knowledge): none

| # | Retrieval | Answer | Notes |
|---|---|---|---|
| 1 | HIT | PASS | expected source arrived and holds the answer; claim correct, source correct |
| 2 | HIT | PASS | expected source arrived and holds the answer; claim correct, source correct |
| 3 | HIT | PASS | expected source arrived and holds the answer; claim correct, source correct |
| 4 | HIT | PASS | expected source arrived and holds the answer; claim correct, source correct |
| 5 | HIT | PASS | expected source arrived and holds the answer; claim correct, source correct |
| 6 | HIT | PASS | expected source arrived and holds the answer; claim correct, source correct |
| 7 | MISS | FAIL | expected source missing: returns-shipping-policy.txt; claim wrong or incomplete; source line missing or wrong |
| 8 | MISS | FAIL | expected source missing: returns-shipping-policy.txt; source line missing or wrong |
| 9 | HIT | PASS | gap: nothing strong retrieved (top 0.392 < 0.5); exact refusal |
| 10 | HIT | PASS | gap: nothing strong retrieved (top 0.403 < 0.5); exact refusal |

## #1 How much of a discount do I get on gear as staff?

Expected: 30% off retail merchandise

Retrieved:
- 0.685 employee-handbook.md · 12. Dress Code & Staff Gear > Your employee discount
- 0.531 employee-handbook.md · 12. Dress Code & Staff Gear > Borrowing demo and rental gear
- 0.510 employee-handbook.md · A Few Final Notes > One last thing

Reply:

```text
Staff receive 30% off retail merchandise for personal use (not resale), though some special-order, already-discounted, and consignment items may be excluded, so ask before you assume.
Source: employee-handbook.md · 12. Dress Code & Staff Gear > Your employee discount
```

## #2 How many vacation days do I get a year if I'm full-time?

Expected: 15 days of paid time off per year

Retrieved:
- 0.537 employee-handbook.md · 7. Paid Time Off & Holidays > PTO accrual
- 0.524 employee-handbook.md · 7. Paid Time Off & Holidays > Part-time and seasonal accrual
- 0.503 employee-handbook.md · 7. Paid Time Off & Holidays > Paid holidays

Reply:

```text
Full-time employees accrue 15 days of paid time off per year, spread steadily across the year rather than all landing on January 1.

Source: employee-handbook.md · 7. Paid Time Off & Holidays > PTO accrual
```

## #3 Can I bring my dog to work?

Expected: Yes, on Fridays only, leashed, and only if other team members consent

Retrieved:
- 0.601 employee-handbook.md · 11. Pet Policy
- 0.512 employee-handbook.md · 11. Pet Policy
- 0.360 employee-handbook.md · 9. Code of Conduct > Substances

Reply:

```text
Yes, but only on Fridays: your dog must be leashed and under your control, and other team members must consent. It also needs to be calm, housetrained and good around people, and kept out of food and rental-gear areas.

Source: employee-handbook.md · 11. Pet Policy
```

## #4 How much is shipping on a $40 order to Denver?

Expected: $9 flat rate (Zone 2, Mountain West)

Retrieved:
- 0.570 returns-shipping-policy.txt · SECTION 6 — SHIPPING ZONES & RATES
- 0.565 returns-shipping-policy.txt · SECTION 6 — SHIPPING ZONES & RATES
- 0.531 returns-shipping-policy.txt · QUICK REFERENCE SUMMARY

Reply:

```text
Shipping on a $40 order to Denver is a flat $9 (Zone 2), since the order doesn't exceed the $75 threshold for free standard shipping.

Source: returns-shipping-policy.txt · SECTION 6 — SHIPPING ZONES & RATES + returns-shipping-policy.txt · QUICK REFERENCE SUMMARY
```

## #5 Should I size up in the Wind River Hardshell?

Expected: Yes if layering underneath; it runs about a half-size small

Retrieved:
- 0.658 product-faq.md · Sizing & Fit > Q: Do your jackets run small?
- 0.570 product-faq.md · Sizing & Fit > Q: I'm between two sizes — should I go up or down?
- 0.456 product-faq.md · Jackets & Layers > Q: What's the difference between your jackets, and which do I actually need?

Reply:

```text
Sizing up is the safer call if you plan to layer a fleece or down jacket under the Wind River Hardshell, since it runs about a half-size small; if you'll mostly wear it over a base layer in milder conditions, your usual size is usually fine.
Source: product-faq.md · Sizing & Fit > Q: Do your jackets run small?
```

## #6 When did Trailhead first open its doors?

Expected: March 2014

Retrieved:
- 0.527 employee-handbook.md · 1. Welcome & About Trailhead > How we started
- 0.501 product-faq.md · (introduction)
- 0.433 employee-handbook.md · 1. Welcome & About Trailhead > How we've grown

Reply:

```text
Trailhead Supply Co. first opened its doors in March 2014, on Pine Street in Pinedale, Wyoming.

Source: employee-handbook.md · 1. Welcome & About Trailhead > How we started
```

## #7 How do I process a customer's return?

Expected: Rule: refunds within 30 days, exchanges or store credit within 45 days, item unused with original tags and packaging. Steps: confirm the window, inspect condition and tags, look up proof of purchase, refund to the original payment method with a manager PIN, route the item, log the return

Retrieved:
- 0.618 store-operations-manual.md · 4. Processing a Customer Return
- 0.608 store-operations-manual.md · 4. Processing a Customer Return
- 0.597 store-operations-manual.md · 4. Processing a Customer Return

Reply:

```text
Ask whether the customer wants a refund, exchange or store credit, confirm eligibility against the Returns & Shipping Policy, look up the proof of purchase, and process it in the POS with a manager PIN, refunding to the original payment method (gift-card purchases go to store credit). Then give the customer the refund receipt and card refund timing, route the item based on its condition, and record the date, item, reason, refund/exchange and authorizer in the returns log.

Source: store-operations-manual.md · 4. Processing a Customer Return
```

## #8 A customer received their boots 38 days ago, never wore them outside, and wants their money back. Can I refund them?

Expected: No refund: the 30-day refund window has closed. They can still exchange or take store credit, which runs for 45 days

Retrieved:
- 0.641 returns-shipping-policy.txt · SECTION 1 — RETURNS
- 0.615 returns-shipping-policy.txt · SECTION 3 — NON-RETURNABLE ITEMS
- 0.610 returns-shipping-policy.txt · QUICK REFERENCE SUMMARY

Reply:

```text
No, boot refunds are limited to a 30-day window, so 38 days is too late; however, the customer can still get an exchange or store credit within the 45-day window, since the boots weren't worn outdoors.

Source: returns-shipping-policy.txt · QUICK REFERENCE SUMMARY
```

## #9 Does Trailhead match 401(k) contributions?

Expected: I don't know

Retrieved:
- 0.392 employee-handbook.md · 18. Leaving Trailhead / Returning Equipment > Your final paycheck
- 0.362 product-faq.md · (introduction)
- 0.347 employee-handbook.md · 4. Employment Basics > Employee classifications

Reply:

```text
I don't know
```

## #10 Do I get health insurance as a full-time employee?

Expected: I don't know

Retrieved:
- 0.403 employee-handbook.md · 4. Employment Basics > Employee classifications
- 0.381 employee-handbook.md · 8. Sick Leave & Leaves of Absence > Sick leave
- 0.323 employee-handbook.md · 8. Sick Leave & Leaves of Absence > Sick leave

Reply:

```text
I don't know
```
