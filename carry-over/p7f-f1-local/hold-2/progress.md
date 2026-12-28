# SDD ledger — plan: docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md

Binding plan/spec 13e70ec5b02126621b3f2716df0a02f7eb4601f9. Base 73ec00aa3d04655fdc469fd3f9075d0fc82344fc.

Pre-flight: F1.1 produces postLead, garrison, catalog and strict migrations; F1.2 consumes those fields and replaces ItemWeekContext maps; F1.3 consumes team rules and command registration. Clarifications 1–12 resolve Step 0 gaps. No volunteer/training/Watch House effect in F1.

User-directed execution: ledger and artifacts stay in this delivery folder; no skill scratch files in the repository, no separate review or full TUF smoke, no PR. These explicit brief instructions take precedence over skill workspace/review defaults.

Task RED: in progress. Tests first; no product edits yet.
Task RED: complete, commit a73f5082. Initial new suites: 59 failed, 4 passed, exit 1. Workspace RED: 646 failed, 5913 passed plus one parse-error suite, exit 1. After the single script correction, affected/new suites: 62 failed, 130 passed, exit 1, no parse errors. Logs: red-new.txt, red-suite.txt, red-corrected.txt. No product edited before this commit.
Task F1.1: in progress. Schema switch has typed consumers; mechanical context consumers may accompany the core commit so that each GREEN commit typechecks. Relations and weekly lifecycle work remain the simulation slice.

RED fixture correction (one permitted preparation pass): increase the new garrison fixture workforce, use explicit rival-graph indices, and use two hobby entries. No product fix or expectation loosened. One exploratory read of the not-yet-created post-leads path exited 1 before test creation; corrected by creating the planned file.

RED script correction, one pass: full RED exposed one parse error in npc.test.ts caused by a text regex capturing a typed arrow prefix. Replaced synthetic post edits with AST-bounded comma expressions (preserves assignment value and loop scope). Parsed every changed TypeScript file. No product edits.

HOLD: two corrective typecheck rounds still fail. Latest: TS2488 at helpers/npcs.ts:159, exit 2. New F1 tests 63/63 pass, exit 0. No GREEN commit, final gates, push or measurements. Product editing stopped.

HOLD 2: typecheck release round 1 passed all five parts. Workspace unit run failed 22/6600; law-week.test.ts:104 is outside approved Step 0 list. Product edits stopped immediately on identification. No GREEN commit or push.
