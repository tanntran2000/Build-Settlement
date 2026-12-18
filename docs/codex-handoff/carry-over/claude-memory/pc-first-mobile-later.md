---
name: pc-first-mobile-later
description: Tân 2026-11-11 - target PC/laptop first; phone (≤750px) play is deferred; existing mobile tests must still not be weakened without his explicit OK
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-11T08:17:30.896Z
---

Tân, 2026-11-11, verbatim: "trước mắt làm chuẩn bản cho PC hoặc laptop đi còn về việc chơi trên đt tính sau".

This came up on UI-TITLE-01 PR B. A 375 px regression appeared: the taller sidebar pushes the Report heading below the fold, focus scrolls the page, and the second click of an End Week double-click lands on Help.

**Rules:**
- New UI design and polish target desktop and laptop widths first.
- Do not spend design effort on phone layouts (≤750 px) until Tân reopens mobile.
- Existing 320 and 375 px e2e tests stay in CI. Skipping, removing or loosening them still needs Tân's explicit OK under LAW-08, and dot would hold otherwise.
- Prefer viewport-independent fixes, such as behaviour guards, over phone-specific layout work.

Related: [[plan-deviations-need-owner]], [[haven-ui-style-direction]].
