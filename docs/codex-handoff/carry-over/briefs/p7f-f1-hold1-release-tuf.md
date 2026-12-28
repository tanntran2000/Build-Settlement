# P7-F PR F1: release after HOLD 1, same Builder thread "P7-F F1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Owner's release (Tân, verbatim, 2026-12-28): "Cho sửa tiếp F1".** Recorded in the plan (paragraph "Type errors in F1"). Stopping was right.

**What it allows:** errors of `npm run typecheck` in F1 may be fixed until it passes, in at most five more rounds. No expected value, assertion or game rule changes; no `@ts-ignore`, `@ts-expect-error`, changed compiler setting or `any` over product code. Every other subject keeps the limit of two rounds.

1. **The open error**, `helpers/npcs.ts:159`. Name the loose shape once and keep the generic result:
   ```ts
   export function withoutV23<T extends object>(state: T): T {
     const owned = state as { city?: { society?: unknown }; npcs?: unknown[] };
     if (owned.city?.society) Reflect.deleteProperty(owned.city.society as object, 'garrison');
     for (const npc of owned.npcs ?? []) Reflect.deleteProperty(npc as object, 'postLead');
     return state;
   }
   ```
2. **Run the whole type check to its end** and read all errors before a round, so that one round fixes all that are visible.
3. **Readable code.** `upgrade-v22.test.ts` has lines of more than 400 characters. New and changed code, tests included, uses the line length and spacing of the files beside it, one statement on a line. Do this for all new files before the GREEN commit.
4. Then go on with the brief `p7f-f1-red-green-tuf.md` at `334907bd`, from step 3: slices, full unit suite, guard bot, gates 1 to 7, push, long runs. The corrections to the RED tests go into the GREEN commits; the RED commit `a73f5082` stays as it is.
5. Delivery as before: `carry-over/p7f-f1-local/delivery/`.
