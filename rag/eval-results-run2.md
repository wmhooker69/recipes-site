# Eval results

Run 2026-12-30 19:55 · model claude-sonnet-5-6 · top 5 · golden set 158b2011

**Baseline verdict: PASS**

- Retrieval: 9/10 (needs 8) PASS
- Answer: 9/10 (needs 7) PASS

- Retrieval: 7/8 hits (answerable items)
- Answers: 7/8 pass (answerable items)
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
| 7 | MISS | FAIL | expected source missing: returns-shipping-policy.txt; source line missing or wrong |
| 8 | HIT | PASS | expected source arrived and holds the answer; claim correct, source correct |
| 9 | HIT | PASS | gap: nothing strong retrieved (top 0.392 < 0.5); exact refusal |
| 10 | HIT | PASS | gap: nothing strong retrieved (top 0.403 < 0.5); exact refusal |

## #1 How much of a discount do I get on gear as staff?

Expected: 30% off retail merchandise

Retrieved:
- 0.685 employee-handbook.md · 12. Dress Code & Staff Gear > Your employee discount
- 0.531 employee-handbook.md · 12. Dress Code & Staff Gear > Borrowing demo and rental gear
- 0.510 employee-handbook.md · A Few Final Notes > One last thing
- 0.490 product-faq.md · Rentals > Q: What gear can I rent, how much does it cost, and how do I reserve it?
- 0.467 product-faq.md · Rentals > Q: What gear can I rent, how much does it cost, and how do I reserve it?

Reply:

```text
Employees receive 30% off retail merchandise for their own personal use (not for resale); some special-order or already-discounted items and consignment goods may be excluded.

Source: employee-handbook.md · 12. Dress Code & Staff Gear > Your employee discount
```

## #2 How many vacation days do I get a year if I'm full-time?

Expected: 15 days of paid time off per year

Retrieved:
- 0.537 employee-handbook.md · 7. Paid Time Off & Holidays > PTO accrual
- 0.524 employee-handbook.md · 7. Paid Time Off & Holidays > Part-time and seasonal accrual
- 0.503 employee-handbook.md · 7. Paid Time Off & Holidays > Paid holidays
- 0.494 employee-handbook.md · 4. Employment Basics > Employee classifications
- 0.462 employee-handbook.md · 7. Paid Time Off & Holidays > How to request time off

Reply:

```text
Full-time employees accrue 15 days of paid time off per year, building steadily as you work rather than arriving all at once on January 1.

Source: employee-handbook.md · 7. Paid Time Off & Holidays > PTO accrual
```

## #3 Can I bring my dog to work?

Expected: Yes, on Fridays only, leashed, and only if other team members consent

Retrieved:
- 0.601 employee-handbook.md · 11. Pet Policy
- 0.512 employee-handbook.md · 11. Pet Policy
- 0.360 employee-handbook.md · 9. Code of Conduct > Substances
- 0.357 employee-handbook.md · 14. Remote-Work Policy > Roles that can work remotely (sometimes)
- 0.312 employee-handbook.md · 14. Remote-Work Policy > Roles that are on-site

Reply:

```text
Yes, but only on Fridays: your dog must stay leashed and under your control, and coworkers must consent (check before bringing it around the team). It should also be calm and housetrained and be kept out of food and rental-gear areas, and your manager can send it home if it's disruptive, stressed, or making customers uneasy.

Source: employee-handbook.md · 11. Pet Policy
```

## #4 How much is shipping on a $40 order to Denver?

Expected: $9 flat rate (Zone 2, Mountain West)

Retrieved:
- 0.570 returns-shipping-policy.txt · SECTION 6 — SHIPPING ZONES & RATES
- 0.565 returns-shipping-policy.txt · SECTION 6 — SHIPPING ZONES & RATES
- 0.531 returns-shipping-policy.txt · QUICK REFERENCE SUMMARY
- 0.531 product-faq.md · Shipping & Returns > Q: How much is shipping, and is any of it free?
- 0.520 returns-shipping-policy.txt · SECTION 6 — SHIPPING ZONES & RATES

Reply:

```text
A $40 order to Denver ships for a flat rate of $9, since Colorado is in Zone 2 and the order is under the $75 free-shipping threshold.

Source: returns-shipping-policy.txt · SECTION 6 — SHIPPING ZONES & RATES
```

## #5 Should I size up in the Wind River Hardshell?

Expected: Yes if layering underneath; it runs about a half-size small

Retrieved:
- 0.658 product-faq.md · Sizing & Fit > Q: Do your jackets run small?
- 0.570 product-faq.md · Sizing & Fit > Q: I'm between two sizes — should I go up or down?
- 0.456 product-faq.md · Jackets & Layers > Q: What's the difference between your jackets, and which do I actually need?
- 0.456 product-faq.md · Jackets & Layers > Q: Can I layer all three pieces together, and in what order?
- 0.379 product-faq.md · Packs & Camping Gear > Q: What size pack should I get, and how should it fit?

Reply:

```text
Size up if you plan to layer a fleece or down jacket underneath, since the Wind River Hardshell runs about a half-size small; if you'll mostly wear it over just a base layer in milder conditions, your usual size is usually fine.

Source: product-faq.md · Sizing & Fit > Q: Do your jackets run small?
```

## #6 When did Trailhead first open its doors?

Expected: March 2014

Retrieved:
- 0.527 employee-handbook.md · 1. Welcome & About Trailhead > How we started
- 0.501 product-faq.md · (introduction)
- 0.433 employee-handbook.md · 1. Welcome & About Trailhead > How we've grown
- 0.426 employee-handbook.md · 3. Company Overview & Org Chart
- 0.422 employee-handbook.md · 1. Welcome & About Trailhead > How we've grown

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
- 0.580 store-operations-manual.md · 4. Processing a Customer Return
- 0.576 product-faq.md · Shipping & Returns > Q: How do I start a return or exchange?

Reply:

```text
Confirm the request and that it's within the window (30 days for a refund, 45 for exchange or store credit), inspect condition and tags (flag worn, washed, or damaged items for the manager), and look up the proof of purchase. Then process it in the POS with a manager PIN (refunds go to the original payment method, except gift-card purchases, which go to store credit), give the customer the receipt and card-refund timing, route the item (floor, clearance, repair, or back room), and record it in the returns log.

Source: store-operations-manual.md · 4. Processing a Customer Return
```

## #8 A customer received their boots 38 days ago, never wore them outside, and wants their money back. Can I refund them?

Expected: No refund: the 30-day refund window has closed. They can still exchange or take store credit, which runs for 45 days

Retrieved:
- 0.641 returns-shipping-policy.txt · SECTION 1 — RETURNS
- 0.615 returns-shipping-policy.txt · SECTION 3 — NON-RETURNABLE ITEMS
- 0.610 returns-shipping-policy.txt · QUICK REFERENCE SUMMARY
- 0.601 returns-shipping-policy.txt · SECTION 2 — EXCHANGES & STORE CREDIT
- 0.547 returns-shipping-policy.txt · SECTION 1 — RETURNS

Reply:

```text
No, refunds are limited to 30 days of receipt, but at 38 days you can still offer an exchange or store credit (45-day window), provided the boots are unused, with original tags and packaging, and have not been worn outdoors.

Source: returns-shipping-policy.txt · SECTION 2 — EXCHANGES & STORE CREDIT
```

## #9 Does Trailhead match 401(k) contributions?

Expected: I don't know

Retrieved:
- 0.392 employee-handbook.md · 18. Leaving Trailhead / Returning Equipment > Your final paycheck
- 0.362 product-faq.md · (introduction)
- 0.347 employee-handbook.md · 4. Employment Basics > Employee classifications
- 0.336 employee-handbook.md · 4. Employment Basics > Equal employment opportunity
- 0.331 employee-handbook.md · 1. Welcome & About Trailhead > How we started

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
- 0.316 employee-handbook.md · 7. Paid Time Off & Holidays > Part-time and seasonal accrual
- 0.315 employee-handbook.md · 8. Sick Leave & Leaves of Absence > Leaves of absence

Reply:

```text
I don't know
```
