P7-C C2 Builder: Astra round 2 FAIL at 0fd54ab, one P2 left. Fix C2.7.

Astra report: C:/Users/Admin/.t3/local-drafts/p7c-prC2/astra-review/astra-round2.md (SHA-256 da41aef055bac740a9db9fd251253e3d146257e3b647e0b0e82fa5dc26b8b650). Both P1 and two P2 are confirmed fixed. Open: the focus continuation in packages/ui/src/CharacterLifeCity.svelte:77 and :80 treats document.body as "focus unchanged". If the player clicks non-focusable page text while the chunk loads, focus goes to body and the stale request still moves focus. The "or body" came from Claude's previous brief, not from you.

Owner (Tân), verbatim, 2026-12-10: "Builder sửa 2 dòng + 1 test (Recommended)". The option he chose reads: commit C2.7 in CharacterLifeCity.svelte plus one e2e case in tests/e2e/acquisition.spec.ts (added to scope); drop the body exception and move focus only when focus is still on the saved element; then quiet, gates, smoke, push, Astra round 3, Tester.

Runner config changed by Claude: allowlist now 22 paths (added tests/e2e/acquisition.spec.ts). New config SHA-256 569addc9f9c5aea7f58341ca33d570156acabfb2b4f734851b7d2911274790fa (old one kept as runner-config-before-astra2.json). Check it first.

1. RED first: add one test to tests/e2e/acquisition.spec.ts (keep every existing test and assertion unchanged): delay the AcquisitionPanel chunk (page.route on its JS file, released by the test), keyboard-activate the Guild tile, then while the chunk is held click non-focusable page text so document.activeElement is body, release the chunk, and assert the Guild heading is NOT focused (focus stays on body). If practical, a second case with the chunk request aborted asserts the management heading is not focused either. Build if needed and run it under `red:`; it must fail at 0fd54ab on the focus assertion.
2. GREEN in CharacterLifeCity.svelte only: on both the success and the failure path, continue only when `document.activeElement === previousFocus`. Exception, only if needed to keep the existing keyboard test green: when previousFocus is no longer connected (`!previousFocus?.isConnected`, i.e. the tile button was re-rendered away by the app itself) and focus is on body, continue. Say in the report whether that exception was needed and why.
3. `run:` acquisition.spec.ts (all tests, including both existing viewport cases), first-download.spec.ts (gzip < 200,000 B), typecheck, `npm test`.
4. `commit:c2-7`, message `fix(ui): keep focus where the player moved it during panel load`, body with the owner quote. Update delivery/runner/tested-head.json.
5. Then quiet, gates, smoke, push at the new head. Any failing phase is a HOLD; no retry; no `git stash`.
6. Add a C2.7 section to GREEN-REPORT.md.

Reply with the diff, RED/GREEN results, the phase table, first-download size, unit and smoke totals, and the pushed remote head.
