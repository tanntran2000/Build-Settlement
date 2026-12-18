# Orchestrator release — C14 smoke attempt 2

Received 2026-12-18. Head stays c193d314f9c03c854d1d1f10d9296b952f863578; tree 274795d22491d62886f135b426f5f7fa67074b8e.

Orchestrator diagnosis, verbatim:
"Time-gap cause: Windows System log shows 'The system is entering sleep. Sleep Reason: Button or Lid' at 2026-12-18 16:30:28 local (09:30:23Z), resumed 17:44:58-17:45:01 local. That is the ~74.8-minute gap in the Goods stock 1280px trace. Not a product or test fault."

Released: one fresh quiet phase with the same limits, then one full CI=1 smoke at the unchanged head and timeouts, shared runner only, unique labels. Gates 1–7 already passed at this head and must not be rerun. If fully green: exact-head size (<250,000 B), normal push and remote SHA confirmation. Any smoke failure: copy artifacts first, HOLD without retry. No source, test, timeout or threshold change.

Builder preflight: 18 filesystem byte pins match; both Git diffs empty. Failed smoke log and marker copied with hash verification to delivery/runner/c14-smoke-attempt-1/. Previous report preserved as delivery/GREEN-REPORT-C14-SMOKE-R1-HOLD.md. Release applies only to the archived e2a-c14-smoke-r1 HOLD marker.
