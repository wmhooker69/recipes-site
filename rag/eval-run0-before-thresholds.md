# Eval results: run 0 (before thresholds)

> Exploratory run made before the pass thresholds existed. It is not the baseline and is not scored
> against them. Kept as evidence. Retrieval for gap items (#9, #10) was not scored in this run.

Run 2026-12-27 10:50 · model claude-sonnet-5-6 · top 3 · golden set 158b2011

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
| 9 | n/a (gap) | PASS | no expected source; exact refusal |
| 10 | n/a (gap) | PASS | no expected source; exact refusal |

## #1 How much of a discount do I get on gear as staff?

Expected: 30% off retail merchandise

Retrieved:
- 0.685 employee-handbook.md · 12. Dress Code & Staff Gear > Your employee discount
- 0.531 employee-handbook.md · 12. Dress Code & Staff Gear > Borrowing demo and rental gear
- 0.510 employee-handbook.md · A Few Final Notes > One last thing

Reply:

```text
You get 30% off retail merchandise for your own personal use, not for resale; some special-order or already-discounted items and consignment goods may be excluded, so ask before you assume.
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
Full-time employees accrue 15 days of paid time off per year, which builds steadily as you work rather than all landing on January 1.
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
Yes, but only on Fridays, and only if it stays leashed and under your control and coworkers sharing the space consent; it also needs to be calm, housetrained, and kept out of food and rental-gear areas.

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
Shipping on a $40 order to Denver is a flat $9, since Denver falls under the Zone 2 rate and the order is not over the $75 free-shipping threshold.
Source: returns-shipping-policy.txt · SECTION 6 — SHIPPING ZONES & RATES
```

## #5 Should I size up in the Wind River Hardshell?

Expected: Yes if layering underneath; it runs about a half-size small

Retrieved:
- 0.658 product-faq.md · Sizing & Fit > Q: Do your jackets run small?
- 0.570 product-faq.md · Sizing & Fit > Q: I'm between two sizes — should I go up or down?
- 0.456 product-faq.md · Jackets & Layers > Q: What's the difference between your jackets, and which do I actually need?

Reply:

```text
Size up if you plan to layer a fleece or down jacket underneath, since the Wind River Hardshell runs about a half-size small; if you'll mostly wear it over a base layer in milder conditions, your usual size is usually fine.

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
Greet the customer to learn whether they want a refund, exchange, or store credit (confirming eligibility in the Returns & Shipping Policy), look up proof of purchase, and process it in the POS to the original payment method (gift-card purchases go to store credit), with a manager PIN required to authorize a refund or override. Then give the customer their refund receipt and tell them how long a card refund may take, route the item based on its condition, and record it in the returns log.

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
No, the refund window for boots is 30 days, so at 38 days they can't get their money back. They can still get an exchange or store credit (which never expires) within the 45-day window, since the boots weren't worn outdoors and the same condition rules apply.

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
