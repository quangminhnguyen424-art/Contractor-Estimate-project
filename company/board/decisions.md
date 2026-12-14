# Decisions
Date, decision, why, what it costs if wrong.

- 2026-12-13, Product: a paused AI budget does not stop mailed-in receipts from being read; their cost is only counted in the month's spend (backlog 3). Why: the contractor cannot send the same store mail again, and mail-in is a paid-plan feature. If wrong: non-paying beta accounts with mail-in keep spending after the budget is reached; the daily mail limit per address still caps it.
- 2026-12-13, Product: mistakes found by the Estimating Expert are written as acceptance checks for Engineering to turn into failing tests, not committed as red tests by the Product shift. Why: `main` must stay green (rule 4). If wrong: a check is worded loosely and the test proves less than intended.
