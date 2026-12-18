Orchestrator release (tooling fault in our own new measurement harness, not a scope or product change): your option **A**, exactly as written in RED-REPORT.md.
1. Repair only the measurement harness inside the 13 approved E2a paths (`fixtures/p7e-e2-path-diff.ts` and the test that uses it): keep the failed dispatch's error code and checkpoint in the diagnostic, and build a runnable Planning checkpoint before timing.
2. The once-captured oracle `p7e-e2-main-baseline.json` stays byte-identical (verify its SHA-256 010bb061… before and after).
3. New quiet check, then retry the pinned-main timing **once** (warmed median, p95, max, cold).
4. If timing succeeds: run the prepared five-file RED command and complete RED-REPORT.md as the original brief asks, then HOLD.
5. If the timing fails again for any reason, or the warmed median is 50 ms or more: STOP and HOLD with the diagnostic. No second repair (anti-loop).
Product code, timeouts, thresholds and the allowlist stay fixed. Ask me to keep the laptop free of heavy apps if quiet fails.
