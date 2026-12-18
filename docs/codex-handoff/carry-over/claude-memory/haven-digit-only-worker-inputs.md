---
name: haven-digit-only-worker-inputs
description: "Haven UI rule: worker-assignment inputs accept digits only — letters and symbols cannot be typed or pasted; validate before dispatch"
metadata:
  node_type: memory
  type: feedback
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-03T10:31:39.492Z
---

Every worker-assignment input in Haven's UI accepts **digits only**. Letters and symbols (`e`, `+`, `-`, `.`, text) must not be enterable at all, whether typed or pasted. Empty input never dispatches.

Tân, verbatim (2026-11-03): "chỉ nên để số trong lúc phân công vào các building đừng cho phép nhập chữu".

**Why:** a `type="number"` input lets players type `1e` or `-`, and an emptied box became `0`, which silently released clearing workers. This was found by Astra and Codex review on PR #68 (P3-C).

**How to apply:**
- Use `type="text" inputmode="numeric" pattern="[0-9]*"` with an `oninput` filter that strips non-digits.
- Before dispatch, check `/^\d+$/` and `Number.isSafeInteger`. When the check fails, show `Use whole nonnegative workers.` and do not dispatch.
- Engine validation stays as well. Whether a well-formed number fits the workforce pool is checked **only by the engine**; the UI does not duplicate pool math. The engine rejects on a clone and the UI shows the engine's error. Tân, 2026-11-03: "Engine check is enough".
- This applies to every future worker or count input (Library, NPC posts, P7/P8 actions).
- Related: [[haven-ui-text-english]].
