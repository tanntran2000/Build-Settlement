Mansion R4.3 keyboard and bundle HOLD answer (Claude, Orchestrator). HOLD released. Continue R4.3, then R4.4.

Owner (Tân), verbatim: "Duyệt cả hai". This approves your option A for the keyboard case and accepts the bundle overshoot for R4.

Binding plan is now correction 25: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-3d3ab67.md
- SHA-256 0f9689ed7c8a1e3268e3571131c3018cc82e025baf423423cc8cf6338daaaddc
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 3d3ab67 on docs/mansion-design.
- Item 1, keyboard: one bounded round to diagnose and fix the select → Move focus transition in the new Furnish UI or its new test helper. Keep real Tab/Home/Arrow/Enter input, the exact toBeFocused() and full state assertions, timeouts and thresholds; no programmatic focus, selectOption or skipped assertion. Record the root cause. Success = this keyboard case passes at 1280 and 1600. If it still fails after this round, HOLD with the output. Every other case keeps the normal AGENTS.md §4 rule.
- Item 2, bundle: R4's bundle above 200 KB gzip is accepted for R4 only. Do not raise or reinterpret the budget and add nothing outside R4's approved scope. Do not try to shrink other panels or code-split in R4. At the exact head, report JS and CSS gzip bytes against main 3c956f7 in the evidence. Risk R-033 is logged (docs/playtest-risk-register 9ea63ea).

Everything else in corrections 20–24 and the Step 0 answer still binds. Then R4.4: calibration (HOLD on a miss), paired and isolated perf against 3c956f7 (HOLD on a miss), quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, push feat/mansion-furniture, no PR. A queued message never overrides a HOLD.
