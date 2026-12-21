# Item 7 — line estimate and split recommendation

Static estimate at main f2f0227d15939bf5ff252e469b48282f17339d89. Changed lines mean additions plus deletions. No implementation diff exists, and no runtime duration is asserted.

| Category | Estimated changed lines | Included work |
|---|---:|---|
| Product UI | 760 | New projection/contracts ~210; Relationship ~170; Boundaries ~85; Body history ~170; tabs/history/context/date/report integration ~125. No core/simulation/persistence change. |
| Unit tests | 420 | Exact NTR/body/disclosure/control/date/report projections and read-only/alias/empty/reload-context controls; old History pin and protected controls. |
| e2e tests and assertions | 540 | Desktop keyboard chains, E09 expansion, reflow, real command/export parity, screenshots and exact old tab/panel/report pins. |
| Test fixtures/helpers | 140 | New test-only npc-ntr.helpers.ts fixture builders/audit support; no serialized golden or product hook. |
| Total | 1,860 | Planning range1,600–2,300; above the approximate1,500-line checkpoint. |

Owner decision 3: recommend two independently reviewable PRs. The following are boundaries to release, not branches created in Step0.

| Proposed PR | Cohesive contents | Approximate size / dependencies |
|---|---|---|
| E4a — Relationship and Boundaries | npcNtrView (NTR half), Relationship tab and cards/Peek, Boundaries, LetGo dialog, report-context prop plumbing, matching unit/e2e/E09 and exact intermediate tab pins. Reuses existing E3 commands and P7-D Player bond stage. | ~1,050 changed lines. All five Relationship behaviors ship together; no temporary UI hook or partial LetGo semantics. |
| E4b — Body history, reports, date | npcBodyView/body component, History counter filtering, report NTR grouping/Una pin, Brothel date selector and existing-menu e2e, final six-tab/E09/reflow pins and tests. | ~900 changed lines including shared-file overlap; based on E4a merge, short Step0 re-pin before RED. |

The two estimates overlap shared tabs/projection/test scaffolding, so their sum need not equal the full-union1,860 estimate. Neither split changes scope or approvals for new paths. Reuse the execution environment rather than creating a third auxiliary worktree; cleanup still needs the owner's direct OK. The full p7e-e4-run.json is required by the brief and remains unrun. After a split decision, the Orchestrator supplies the appropriate subset/config/base rather than running the full-union proposal accidentally.

If the owner chooses one larger PR, retain the complete exact21-path union and all acceptance controls. A later estimate over the released size or a new path/pin produces one collected HOLD; no silent refactor, deadline increase or deletion.

Next action (under two minutes): select the E4a/E4b split in STEP0-HOLD.md decision3.