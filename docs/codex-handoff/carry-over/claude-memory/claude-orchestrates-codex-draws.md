---
name: claude-orchestrates-codex-draws
description: "Tân 2026-11-14: Claude only orchestrates art/image work; Codex draws and edits images; Claude writes the prompt"
metadata:
  node_type: memory
  type: feedback
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-12-18T03:47:35.892Z
---

For art and image work (silhouettes, illustrations, edits to an image Tân sends), Claude does not draw or edit the image itself. Codex does the drawing/editing; Claude studies the reference and gives Tân a prompt to run in Codex, then routes the approved result to the Builder.

**Why:** Tân stopped Claude mid-edit of a silhouette image (removing a braid) on 2026-11-14, verbatim: "ai kêu bạn xóa??? bạn chỉ điều phối thôi người xóa là codex".

**How to apply:** When Tân sends an image and asks for a change, reply with a ready-to-paste Codex prompt (English, exact change, output format, size/colour limits). Do not run ffmpeg/scripts or write SVG art to change it. Ask before any hands-on work outside orchestration. Related: [[t3-orchestrator-role]].

2026-12-18: Tân asked if Claude could write prompts and drive Venice (venice.ai/chat/agent) to generate images. Decision, verbatim: "xong hết theo roadmap khi nào đến đoạn vẽ ảnh rồi tính". Do not raise it again until the roadmap reaches the art step (P7-ART, see [[post-p7e-queue-order]]); then offer it (Tân logs in himself; never while a quiet check/smoke runs).
