---
name: TUF quiet policy
description: Tân 2026-12-19 "Duyệt ngưỡng 30/50": runner quiet check relaxed for TUF (32 GB RAM)
type: decision
---
Owner (verbatim): "sao phải đo máy và quy định dưới 10% máy TUF tôi mới up ram lên 32gb xong thì để nó chạy thoải mái đi", "Nới ngưỡng", "Duyệt ngưỡng 30/50".

- Runner keys `quietMeanMax`/`quietPeakMax` (defaults 10/15) on docs/codex-handoff carry-over/shared-runner.
- Every TUF brief after E2b.1 r4: config 30/50; `quiet` only right before timing; gates and smoke without it.
- Timing failure: one rerun (new label) when lighter; second failure → HOLD to Tân.
