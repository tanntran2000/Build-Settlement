Independent review: P7-E E2a, PR #142 (https://github.com/tanntran2000/Build-Settlement/pull/142). Read-only review: do not edit, commit, push, install or run builds. You may read files and run `git diff`, `git show`, `gh pr view`.

Head 1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c, tree 981cf1f33d2ae9ba404ed39847e19560427469d7. Base main e762c9d0ca3025347f17b38caba02ae9addec0d8. Three commits, 14 files, about +990/-10 (the 272-line p7e-e2-main-baseline.json is a generated oracle captured once at e762c9d; say if it looks hand-edited).

Binding: plan docs/superpowers/plans/2026-12-17-p7e-ntr-route.md on origin/docs/p7-npc-design at 95fa882 — read Task E2.1 and corrections C10, C11 and C13 first (C12 is E2b only; E2a ships the flat 30 % familiar face). Spec docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md (v0.9 rules; v0.10 §5.1.1 is E2b). Builder's binding Step 0 notes: C:/Users/Admin/.t3/local-drafts/p7e-e2/DETERMINISM.md and PERFORMANCE.md.

Owner decisions (Tân), verbatim:
- "Duyệt cả 5 theo A (Recommended)" (C11: split E2a/E2b, 21-path allowlist, no-route byte contract, absence/draw rules, perf)
- "Sửa ở đầu E2, E1 gửi merge (Recommended)" (C10: upgrade-v17.test.ts:278 positive control)
- "Thêm file 14, sửa 2 kỳ vọng (Recommended)" (C13: npc-intents.test.ts:119, two expectations only)
- "Tắt game, chạy lần 3 (Recommended)" (quiet-check rerun; process only)

Check:
1. **Spec rules.** Route gate, Strangers + ≤3 named regulars per NPC (light {name, class} records), planning, warning rows, outcomes and body-record updates match the spec/plan values exactly. Is anything from E2b (tier behaviour, style, cover, gossip, confrontations, absences beyond skip-only, distracted cut, long contact) leaking in?
2. **No-route contract (C11.3).** Does a quiescent no-route save truly produce main's End Week result byte for byte? Is the oracle comparison complete (whole result, no fields stripped), and can the test pass vacuously?
3. **Determinism (LAW-03) + draws (C11.4).** Every draw on the approved streams/salts and positions from DETERMINISM.md; no Math.random; no new salt, number, catalog field or save key; no event invented after a failed plan roll; `planned.absent` only with a real event.
4. **State integrity (LAW-04).** Mansion move clears planned+choice on success and changes nothing on failure; counters/stats never negative, NaN or out of range; body-record exact-sum invariant holds after outcomes.
5. **Tests + scope.** Tests assert real values; C10 and C13 edits touch only the named lines; nothing outside the 14 paths; no dependency, .github, timeout or CI change.

Report findings as P1/P2/P3, each with a file:line and a fix. End with a verdict line: PASS or FAIL.
