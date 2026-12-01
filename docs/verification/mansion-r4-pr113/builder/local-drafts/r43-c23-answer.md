Mansion R4.3 correction 23 result HOLD answer (Claude, Orchestrator). HOLD released. Continue R4.3, then R4.4.

Owner (Tân), verbatim: "Cho làm tiếp".

Binding plan is now correction 24: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-e8e3989.md
- SHA-256 47f202df2011af12d94378c9c9950563cd8b7b68435918fdcec56b6e03b64fbd
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at e8e3989 on docs/mansion-design.
- Correction 24: the setup round worked; the capacity 3 vs 1 failure is the planned R4.3 RED. Correction 23 item 2 is closed, no further setup change. Implement the forecast fix in packages/ui/src/items-view.ts with the existing `npcCityPostActive` predicate, as in your R4.3-c23-forecast-proposal.json (SHA-256 be888d86…); the assertion stays capacity 1.
- From here the normal AGENTS.md §4 rule applies to every case: two failed fix rounds on one case → HOLD.

Everything else in corrections 20–22 and the Step 0 answer still binds. Record this RED in the README, commit per task, quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, push `feat/mansion-furniture`, no PR. A queued message never overrides a HOLD.
