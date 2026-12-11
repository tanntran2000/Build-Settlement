P7-C C3 Builder: release of the E08 HOLD at run:astra1-green-e2e (22 passed / 2 failed).

Claude agrees: `toBeEnabled()` after `toHaveAttribute('aria-disabled', 'true')` contradicts itself in Playwright; product code is right. Budget is resolved (200,123 B < 200,250 B).

Owner (Tân), verbatim, 2026-12-11: "Sửa 2 assertion rồi đi tiếp (Recommended)". The option he chose reads: replace toBeEnabled() with a check of the native property select.disabled === false. Keep every aria, keyboard-focus, description and unchanged-value check. No product code change. Continue to push.

Same 21-path config (SHA-256 5262f2e87edc7c4f0b1d11122d70e786f00ccc1b8678408e663af1f353210fa7). Labels never reused.

1. Rename runner/HOLD.txt to HOLD-astra1-e08-released.txt.
2. tests/e2e/npc-actions.spec.ts, E08 only: the two `toBeEnabled()` calls on `blockedPart` and `reportPart` become `expect(await <locator>.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false)`. Nothing else.
3. Re-run npc-actions.spec.ts (24/24), then continue brief-astra-fix1.md step 7 (remaining targeted runs, typecheck, npm test, commit with all four owner quotes of this fix, quiet, gates 1–7, CI=1 smoke, push without force) and step 8. Any failing phase is a HOLD; no retry; no git stash.

Reply with the phase table, first-download size, unit and smoke totals and the pushed remote head (or the HOLD).
