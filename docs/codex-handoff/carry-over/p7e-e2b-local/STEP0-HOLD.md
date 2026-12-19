# P7-E E2b Step 0 — HOLD

## Owner decisions (one consolidated section)

1. **Scope. A (Recommended): approve the 19 proposed paths in allowlist.json.** Eighteen are C11/C12 paths or necessary E2a reuse; `packages/core/src/ntr/catalog.ts:12–14,31–37` is the one additional path. Its closed TypeScript interface still requires `familiarFacePercent: number` and has neither the long-contact object/post map nor the proposed text keys. **B:** amend the binding plan first and keep execution blocked. The frozen `p7e-e2-main-baseline.json` is excluded. No persistence, UI, CI, dependency or save-shape edit is proposed.

2. **Long-contact data contract. A (Recommended):** replace the flat field with `regulars.familiarFace = { basePercent: 10, liveDivisor: 4, postBonusPercent: 15, capPercent: 60 }` and add `regulars.postClassWeights` covering every one of the 16 manager buildings. Read Strangers Live **before this event's gain/rerouting**, with no rounding of Live/4; the +15 applies only when `venue === 'post'` and her current post resolves to a manager building. An unposted Hall resident keeps the already approved Slum class-weight fallback and gets no post bonus. Proposed exact weights: basic posts allow Free and Bound at 1 each; Makers posts allow Makers at 1; Luminaries posts allow Luminaries at 1; Merchants posts allow Merchants at 1; all other entries 0. Drug Store has staff=null, so explicitly retain the Slum 3/1 clientele weights there; this fallback also needs approval. Multiply by the existing class population, keeping venue weights unchanged. Validate base/bonus/cap as integers [0,100], divisor as **[1,100]**, and each post weight as a nonnegative integer with positive row sum and exact building coverage. **B:** supply a different timing/weight/zero-divisor rule before RED. C12 specifies the formula and coverage, but not these exact weights or pre/post-gain timing; its literal [0,100] divisor wording includes division by zero. These are visible decisions, not silent assumptions. See DETERMINISM.md for the complete 16-row mapping and 10/25% starting edges.

3. **Data-backed report text. A (Recommended):** add `text.unidentifiedMan = "a man"` and `text.confrontation = "{name} has an unanswered confrontation."`, with catalog fields, validator rules and exact data pins. This satisfies the unidentified-card wording and the already-declared `confrontation` report line without hardcoded copy. Gossip uses the existing event template and existing report variants; no `gossip` variant is added. **B:** retain current catalog text and explicitly approve reusing `"a stranger"` plus the event sentence for confrontation rows, accepting the spec wording difference. These two text keys are beyond C12's long-contact-only catalog exception and therefore need the owner.

4. **Timing coverage. A (Recommended):** retain the existing `across60` case and its 600000 ms timeout; extend only its measurement branch/helper to name `d1265edd…` as the E2b comparison base without changing the old oracle's `MAIN/TREE/hash`. Keep normal S1/S12, and add a bounded behaviour checkpoint with 100 eligible NPCs, populated lanes/cards, high tiers, imported Peek choices and let-go controls, posting only to valid unique slots. Run the identical fixtures at pinned E2a main and candidate after release. Report cold, 32 warm-ups, 200 samples, median/p95/max; the warmed full-dispatch median stays strictly <50 ms. **B:** keep the helper unchanged and accept that it times ordinary E2b progression while reporting the old e762c9d base and not deliberately covering Peek/let-go/post effects. No measurement or test ran in Step 0.

5. **Size/split. A (Recommended): split execution into E2b.1 long contact (about 350 lines) then E2b.2 tier/style/discovery/work/guard behaviour (about 1280 lines), each with its own base, approval and evidence.** Combined estimate: product 440 + tests/test support 1110 + fixtures 80 = **1630 changed lines**, uncertainty 1350–2000. **B:** explicitly approve one approximately 1630-line E2b PR. The requested runner config remains an unrun full-union draft at `feat/p7e-e2b-ntr-behaviour`; it does not choose either delivery option or authorize code.

Owner release 2026-12-19: **"Duyệt cả 5 theo A"**. Correction 16 accepts the choices and splits E2b.1/E2b.2. This is the historical Step 0 record; active RED evidence is in ../p7e-e2b1/delivery/RED-REPORT.md.

## Pinned authority and execution state

Builder: **gpt-6.1-sol / xhigh**, T3 Code on the local Windows environment. Prepared 2026-12-19. The request is exactly Step 0 from brief commit `52b8217599ce0360b5015cb4c48f46b94a0c9ab4`.

| Binding | Verified committed identity |
|---|---|
| origin/main | `d1265edd102df4185ddf4a36d9517952ca05f367`; tree `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f`; unchanged after fetch |
| Plan, read in full | `origin/docs/p7-npc-design:docs/superpowers/plans/2026-12-17-p7e-ntr-route.md`; blob `df45fe9821bca0d369754ca40aa7a49bde2e2b18`; raw SHA-256 `c05a83e9e96f622775e7edd7507882223f3a395d5fc5f660bf4b0e1ec6a104a2` |
| Spec, read in full | v0.10 blob `b176fd1d21abcc8dcbbef8cb02850f52f4037e39`; raw SHA-256 `bdfe6811b8f5900fc67a8381b3f8a70b37983ac81ba23ebf018f6df5f6c2afc1` |
| Prior Step 0, read fully | STEP0-HOLD.md, BEFORE-AFTER.md, DETERMINISM.md, LINE-ESTIMATE.md, PERFORMANCE.md under `origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2-local/`; E2b rows re-pinned below |
| Governance | origin/main AGENTS.md Hard Laws and §§4–6 read fully; user-supplied governance remains binding |
| Assigned checkout | `C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement`, canonical `D:/Thong_Tin/Build-Settlement`; retained HEAD `663446807cbae2acd9fcf41391b8e694f3754beb`, branch `docs/worktree-storage-rules`; clean |
| Writes | Only the eight requested draft/config files in `C:/Users/ADMIN/.t3/local-drafts/p7e-e2b/`; step 9 result below |
| Excluded actions | No branch/worktree creation or switch, product/test edit, install, test, build, server, commit, push, PR, merge or oracle recapture |

Owner authority quoted by the brief: **"Duyệt cả 5 theo A (Recommended)"**, **"Thêm 'tiếp xúc lâu' vào E2b (Recommended)"**, **"Duyệt v0.10 (Recommended)"**. C14.3 explicitly leaves post bonus and distracted cut in E2b. Consent/refusal commands and let-go request/neglect/arc hooks remain E3; no E3 command is invented here.

## Step 0 item index

| Item | Result / review location |
|---|---|
| 1 Allowlist | 19 proposed paths, with provenance/reason in BEFORE-AFTER.md and the exact array in allowlist.json; catalog.ts is flagged above |
| 2 Pins | BEFORE-AFTER.md includes every identified changed literal, exact report additions, protected controls and numbered committed excerpts; whole-packages/e2e search inventory is appended |
| 3 No-route | Frozen oracle blob `ae891b43371614e912e3f4bac7454bff5266feb3`, 1642610 B; SHA-256 `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`; 4 scenarios/28 command results; no recapture |
| 4 Route sweep | BEFORE-AFTER.md enumerates command families, both raw v18 ingress boundaries and downstream preparation; current validators accept the proposed existing-key outputs |
| 5 Determinism | DETERMINISM.md pins all streams and local draw positions; only C12 data fields and owner-decision text fields are proposed; no new salt/draw/save key |
| 6 Performance | README.md gives the TUF brief's historical 22.674/29.208 ms medians, planning allowance and coverage limitations; no new PASS |
| 7 Line estimate | LINE-ESTIMATE.md: 440 product / 1110 tests / 80 fixtures; proposed split above |
| 8 Runner | p7e-e2b-run.json: exact base, requested future worktree/branch/delivery, full proposed allowlist; unrun |
| 9 Housekeeping | See the final housekeeping section; other checkouts and remote evidence are protected |

## No-route proof plan (no oracle write)

At `fixtures/p7e-e2-path-diff.ts:97–107`, retain complete `JSON.stringify(actual) === row.result` and input byte equality for every recorded command. `npc-ntr-week.test.ts:85–87` retains scenario counts zero=8, Mansion=7, Hall-39=7, mixed=6. Oracle provenance stays e762c9d / 3a986f02: E2a already established this is its quiescent no-route output, so E2b reuses it without reinterpretation.

Every new behaviour is gated: no eligible event/tier means no visibility/gossip/view/catch/excuse draw, no new report property, no lastTier rewrite and no post change. Pure no-event lastTier stays pure. Closed historical lanes still follow the previously approved settling/cancellation exception; they are not substituted for quiescent oracle cases. The live dispatcher already owns each NPC separately at `world-npc-apply.ts:18`; add no session/NPC structuredClone and preserve the 18-clone control.

After release, the same frozen full-byte oracle runs before/after candidate changes and its committed blob/hash must stay exact. This paragraph is a proof strategy, not a Step 0 test result.

## Housekeeping result

Refreshed under brief 66d4b46. These are the prior Step 0 cleanup facts, not another removal.

git worktree remove C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2a-c15-tuf exited **0**; git branch -d feat/p7e-e2a-ntr-week exited **0**. Status and origin/main..HEAD were empty; merge-base --is-ancestor HEAD origin/main exited **0**. Only reproducible ignored outputs, no nested repo or referencing process.

C: free bytes **316864188416 → 316994289664**, observed increase **130,101,248 B**. Regular files removed totalled 117865872 logical bytes; the disk-free delta is a shared-volume observation.

The checkout registration and .git pointer were removed. **Five dangling npm junctions** remain at p7e-e2a-c15-tuf/node_modules/@haven/{content,core,persistence,simulation,ui}, untouched; 0 regular files/0 logical file bytes. No force/manual cleanup.

Root checkout and unrelated city worktree retained unchanged. Remote evidence/p7e-e2a-c15-tuf verified at **8c213b080ea4ab4e620cbc90595d35e597af9bec**, not deleted. E2b.1 now uses its separately authorized worktree. Reclaimed this turn: **0 B**.

## Release boundary

**HOLD after this Step 0 only.** The five decisions above are collected for the owner/orchestrator. Drafts and static inspection are reviewable; no RED/GREEN, performance acceptance, main-CI success or implementation completion is claimed. Main CI was not queried; no orchestrator red-CI notice was received. The two-attempt anti-loop rule remains binding.
