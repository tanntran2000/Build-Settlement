Orchestrator release (smoke timeout HOLD at c193d314) - environment fault, proven.

Time-gap cause: Windows System log shows "The system is entering sleep. Sleep Reason: Button or Lid" at 2026-12-18 16:30:28 local (09:30:23Z), resumed 17:44:58-17:45:01 local. That is the ~74.8-minute gap in the Goods stock 1280px trace. Not a product or test fault.

Released:
1. One fresh quiet phase (same limits), then one full CI=1 smoke at unchanged c193d314f9c03c854d1d1f10d9296b952f863578, unchanged timeouts, via _shared/haven-run.cjs only, unique labels. Gates 1-7 already passed at this head; do not rerun them.
2. If smoke is fully green: head size measurement (cap 250,000 B), push to origin feat/p7e-e2a-ntr-week (no force), confirm the remote ref, update GREEN-REPORT.md (record the sleep diagnosis and both smoke attempts).
3. Any smoke failure: copy artifacts first, HOLD with exact output, no retry.

No source, test, timeout or threshold change is authorized.
