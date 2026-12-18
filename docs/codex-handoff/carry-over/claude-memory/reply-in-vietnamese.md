---
name: reply-in-vietnamese
description: Reply to Tân in Vietnamese in chat AND in AskUserQuestion dialogs; game UI strings and repo docs stay English
metadata:
  node_type: memory
  type: feedback
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-10-30T06:16:44.821Z
---

Reply to Tân in Vietnamese in chat, **always, by default, every message** — including design questions and status updates. Tân asked on 2026-10-30: "trả lời bằng tiếng việt đi", then again after a slip back to English: "Tiếng việt là mặc định khi trao đổi với tôi".

**Why:** Tân's own language; English replies were harder to follow.

**How to apply:** chat replies go in Vietnamese. Game UI text stays English ([[haven-ui-text-english]]), and so do repo docs, commits and PRs. Keep code identifiers, SHAs and commands as-is.

**Dialog questions too (2026-11-25):** the AskUserQuestion dialog (question text, headers, option descriptions) must be in Vietnamese as well. Tân, after an English dialog: "đầu tiên phần câu hỏi nên để tiếng việt". Only quoted UI strings or code names stay English inside it.

**Slip again 2026-12-15:** after a context summary I replied in English for many turns; Tân had to remind ("nhớ trả lời bằng tiếng việt"). After any compaction, check this rule first.
