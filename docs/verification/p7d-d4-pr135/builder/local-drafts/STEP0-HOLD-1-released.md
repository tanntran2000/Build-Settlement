# P7-D D4 — Step 0 HOLD 1 (partial inventory)

## 0. Owner decision 1 — release the failed pin-read method

**Recommendation: A.** Allow direct `git show origin/main:<file>` plus `git grep -n` for line anchors, with literal UTF-8 Get-Content cross-checks, instead of the Git-to-sed pipe. Resume the remaining Step 0 inventory only after this HOLD is released. This changes the evidence-reading method, not the product scope.

- **A — Direct Git pins (recommended):** use the already working Git/read tools, avoid shell overrides and native text pipes, and finish §§1–13 before RED.
- **B — Keep the exact sed pipeline:** the Orchestrator supplies a known-working UTF-8-preserving invocation for this harness; resume with that invocation after release.

The reason for this decision is AGENTS.md §4, not a new approval policy. Its binding instruction is: "Nếu một lỗi hoặc test case không thể giải quyết sau **2 lượt sửa (2 iterations)**, Agent phải lập tức chuyển trạng thái sang **HOLD**, dừng code và báo cáo Human để đánh giá lại nguyên nhân gốc rễ hoặc phạm vi bài toán."

## State and completed preflight

2026-12-14. Builder: **gpt-6.1-sol / xhigh**. **D4.0 is incomplete; this packet is not a RED contract.** No product/test edit, branch switch/creation, install, build, test, server, commit, push, PR or merge was performed.

Assigned worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.

- HEAD: `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c`.
- Tree: `2bc2d4834c56fd369a5402456f89d902ffe454fd`.
- Detached and clean before inspection and at the final status check (`git status --short --branch` prints only `## HEAD (no branch)`).
- `git fetch origin` exited0; fetched origin/main equals the pinned HEAD.
- Plan SHA-256: `b46ce4da689f1c1ea5762e44b38c62800184ad8c03827e34cf142f133b0502e4`.
- Spec SHA-256: `93b6d4264f8ea4e98588826926e2f0a47d0a6db7eb99f36327448f53a065ecdf`.
- Read the plan, relevant D4 task/signature and corrections; read the spec and AGENTS.md. Long output was followed by bounded literal reads of the omitted portions.
- Read the installed codebase-memory skill. The task's explicit plain-read/Git restriction takes precedence over graph calls; no graph coverage, exhaustive-source or negative-search claim is made.

Owner authority retained verbatim: "Duyệt P7-D, NPC-VOICE làm ngay sau P7-D"; "Duyệt plan, giao D1"; "Giao Step 0 D4 đi".

## Failure record and why work stopped

The initial PowerShell native pipeline succeeded with exit0 but changed non-ASCII punctuation in displayed source: middle dot U+00B7 became U+003F between Git and sed. Literal UTF-8 Get-Content confirmed the source file still contains the correct middle dot. No file was changed by this read.

After checking that both Git's sed.exe and bash.exe paths exist, I tried the two pin reads below through exec_command's shell override. The harness returned the same exit255/error for both. I issued them in the same batch without checking the first result before submitting the second. That command-selection/batching error exhausted the two-attempt limit; no third method was attempted.

| Attempt | Command text | Requested shell | Exit | Exact error |
|---:|---|---|---:|---|
| 1 | `git show origin/main:packages/ui/src/NpcSheet.svelte` piped to `sed -n '1,195{=;p;}'` | C:/Program Files/Git/bin/bash.exe, login=false | 255 | `'sed' is not recognized as an internal or external command, operable program or batch file.` |
| 2 | `git show origin/main:packages/ui/src/npc-sheet-view.ts` piped to `sed -n '1,110{=;p;}'` | C:/Program Files/Git/bin/bash.exe, login=false | 255 | `'sed' is not recognized as an internal or external command, operable program or batch file.` |

The first three displayed ASCII-only source readings and the later literal UTF-8 cross-check remain useful partial evidence. The failed alternative is not treated as a source pin. No shell diagnosis, new pipeline trial or further product exploration followed the second failure. The only subsequent actions were a clean-status check and creation of this HOLD packet under p7d-prD4.

## Partial findings already read

### 1. Shipped shapes — partial

`packages/core/src/bonds/types.ts:1–8` was read from origin/main through the successful initial pin. Current text:

```ts
export type IntentId = 'rest' | 'hobby' | 'seekPlayer' | 'socialise' | 'seekNpcPartner' | 'seekMan';
export type SecretId = 'spy' | 'debtor' | 'noble' | 'thief';
export type SecretAnswer = 'accept' | 'punish' | 'use';
export interface NpcIntent { id: IntentId; week: number; hobby: string | null; factors: [string, string, string] }
export interface NpcArc { stage: 0 | 1 | 2 | 3 | 4 | 5; stageWeek: number; road: 'light' | 'dark' | null }
export interface NpcSecret { id: SecretId; sinceWeek: number; revealed: boolean; answer: SecretAnswer | null }
export interface NpcBond { a: string; b: string; closeness: number; rivalry: number; lovers: boolean; since: number }
export interface LordRoad { light: number; dark: number; trait: { road: 'light' | 'dark'; tier: 1 | 2 | 3 } | null }
```

Lines13–16 define the intent catalog weights, factorLabels and venues; lines24–38 define arc templates/gates, lord trait numeric fields and secret reveal/answer data shapes. Current WorldNpc/session/Player wiring, InteractionReport and the shipped JSON names/labels still need their own pins. The plan-to-main npcBondsView compatibility audit is unfinished.

### 2. NPC sheet — partial

- `NpcSheet.svelte:9–16`: Props are npc, optional session/oncommand, age, description and optional notice. `:20`: `['Profile', 'Skills', '18+', 'History']`. `:23`: `buildNpcSheetView(npc)`.
- `:25–36`: Left/Right/Home/End choose a tab, preventDefault and focus its button. `:42–65`: tablist/tab/tabpanel IDs, selected state, tabindex and hidden panels.
- `:68–85`: Profile renders Life origin, Hobbies, Affection, Jealousy, household rows, attention weeks and the description. The literal UTF-8 cross-check confirms Hobbies/Jealousy separators are `·`.
- `:167`: existing NpcActionsPanel mounts when session and oncommand exist. `:171–191`: min-width0/overflow-wrap, wrapping tabs,44px buttons and existing row/meter/history styles.
- `npc-sheet-view.ts:57`: current `buildNpcSheetView({ character, life, household, interaction }: WorldNpc)`. `:68–96` returns household, origin/hobbies, affection, jealousy, weeksNeglected, skills, Stress/Mind, adult stats, experience and history. No D4 field has been added.

The sheet's lazy import/callers, placement proposal, all owning tests and exact oracles are not yet audited. Unicode-bearing Git/sed pins need the released replacement method.

### 3–13. Remaining required inventory — open

| Task item | Status and work still required |
|---:|---|
| 3 | Secret dispatch/disabled reasons, Money reserve and answered state: not inspected |
| 4 | Homes component/view, rows, markers and owning tests: not inspected; exact file name not yet proposed |
| 5 | Profile component/view, trait lines and every oracle: not inspected |
| 6 | Report grouping, optional fields, letter text/order/count and whole-value oracles: not inspected |
| 7 | First-download import graph and every size pin: not inspected; brief's189,321 B is reported context, not a Builder measurement |
| 8 | Whole-UI session/command/report holder audit and refresh after ANSWER_SECRET: not performed |
| 9 | e2e helper/room/record/viewport/import fixtures: not inspected; the approved room-3 lesson is retained, not yet re-pinned |
| 10 | Complete before/after byte inventory: not produced; no existing-test change is approved by this partial packet |
| 11 | Final allowlist and every necessary out-of-list file: not determined |
| 12 | Exact new copy, keyboard/disabled descriptions and contrast/overflow contracts: not designed |
| 13 | Exact RED names/assertions/predicted failures and two screenshot paths: not produced; no RED work may start from this packet |

The plan's D4.1 output contract was read: npcBondsView(session,npcId) projects intent, arc, up to5 bonds and secret choices. Its unknown-id handling, required context for the sheet/profile/Homes/report, and any signature adjustment remain unresolved until the remaining source audit.

## Packet status

STEP0-byte-inventory.json records the incomplete status and open sections explicitly. README.md identifies this as HOLD1. SHA256SUMS.txt covers every other top-level file in this D4 folder, including the unchanged binding copies and brief. These evidence files are UTF-8/LF; no previous D1/D2/D3 evidence was edited.

**HOLD 1:** await the read-method decision in §0, then resume the full Step 0 inventory. The repository remains clean at the approved base; implementation and test work have not started.
