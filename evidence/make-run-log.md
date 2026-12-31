# Make run log: Owner Payments - Monthly

Read from Make's execution history on 2026-12-30, module by module. Test data only; the email address is left out.

| | |
|---|---|
| **Run** | `a87cf30499be4d7ea2c494b6dbeb4c9f` |
| **Started** | 2026-12-28, 5:23:52 PM Eastern, by hand |
| **Result** | **Success** · 7 operations · 2.4 seconds · 0 errors in every module |
| **Scenario** | Active. Next scheduled run: January 5, 2027, 9:00 AM Eastern, then the 5th of every month |

## Module by module

### 1. Google Sheets, Search Rows: 1 operation, 0 errors

Pulled 3 properties:

| Property | Rent due | Rent received | Fee % | Expenses |
|---|---|---|---|---|
| A | 1500 | 1500 | 10 | 100 |
| B | 1500 | 900 | 10 | 0 |
| C | 1000 | 1000 | 10 | 1200 |

### 2. Tools, Set variables: 3 operations, 0 errors

| Property | Management Fee | Owner Payment | Check |
|---|---|---|---|
| A | 150 | 1250 | 1500 × 10% = 150; 1500 − 150 − 100 = 1250 |
| B | 90 | 810 | 900 × 10% = 90; 900 − 90 − 0 = 810 |
| C | 100 | -300 | 1000 × 10% = 100; 1000 − 100 − 1200 = -300 |

These came out as numbers. An earlier version ran green while passing the formula along as text.

### 3. Router (uses no operations)

Normal needs rent received equal to rent due, and an owner payment of 0 or more. Everything else is a weird case.

### 4. Google Sheets, Update a Row: 1 operation, 0 errors

Property A only. Wrote 150, 1250 and "Ready for approval" to row 2. Google confirmed 1 row and 3 cells updated.

### 5. Gmail, Send an Email: 2 operations, 0 errors

Gmail returned a message id for both:

- "Check before paying: Property B" (900 received of 1500 due)
- "Check before paying: Property C" (owner payment would be -300)

## The failures before it

The six runs just before this one, from 5:03 PM to 5:21 PM, all failed with `[403] Request had insufficient authentication scopes.` Gmail was connected, but without permission to send. Once that was granted, this run went through to the end.

## Limits

This was started by hand, with three made-up properties. The scenario has not reached its first monthly date yet: that is January 5, 2027. It was last edited at 5:26 PM, about three minutes after this run, and has not been run since.
