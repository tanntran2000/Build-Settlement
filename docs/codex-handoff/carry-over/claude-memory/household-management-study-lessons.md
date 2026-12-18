---
name: household-management-study-lessons
description: "Tân 2026-11-13: lessons from his study of a household-management adult game, ranked for P7 / Mansion / P6-A; ideas only, queued, redesign from Haven data"
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-13T04:23:08.451Z
---

Source: Tân's study `C:\Users\Admin\Downloads\NghienCuu-MastersOfRaana.md`, a SugarCube game. It covers house layout, NPC roles and titles, traits, mood, household stats, economy and combat. Tân asked on 2026-11-13 to compare it with Haven and keep the result as a design note ("Lưu vào design note"). Rules [[reference-game-research-rule]] and [[public-docs-no-game-references]] apply: take structure and technique only, never names, numbers or text, and never name the game in public docs. These are **ideas, not approved scope**, queued per [[new-ideas-go-to-back-of-queue]].

**Take, by sub-project:**

P7 NPCs ([[npc-p7-design-notes]]):
1. **Traits as 0–100 sliders with thresholds.** A two-pole trait uses one variable, default 50, so its two ends never conflict. Traits drift weekly with circumstance, so an NPC can gain or lose a trait through play. This fits Mind Light/Dark and the NTR route. Combinations can make new effects, for example cruel plus depraved.
2. **Each trait tied to a Player lever** (gifts, Mansion crowding, post type, room), so knowing a trait tells the Player how to care for that NPC. Some traits add starting skills, which hints at the right post.
3. **Text labels on stat bands** (Unfriendly → Friendly → Loving). Do **not** allow values over 100: LAW-04 clamps to [0, 100].

Mansion ([[mansion-design-notes]]):
4. **Titles that influence other NPCs.** The Head Maid pulls the other maids' Discipline and Mind toward her own values, and the Captain does the same for Guards. This replaces a flat bonus, so choosing the holder becomes a real decision.
5. **Household climate.** 3–4 shared Mansion stats, fed by NPCs and feeding back to every NPC, with a chance each week equal to the stat value. Opposing pairs can coexist and show factions inside the house. Map them onto the Light/Dark axis. This matches dot's "values → culture → NPC reactions" proposal ([[haven-product-vision]]).
6. **Prestige needs staff.** High Authority requires a minimum number of Mansion staff, with a penalty if short. Costs also grow with size and time. This is anti-snowball and fits grimdark.

Economy (P6-A or balance):
7. **Gold converts to other things than buildings.** Luxury spending can become Authority or Standing, and an allowance can lift NPC mood. Guild (non-slave) NPCs ask for higher wages as their record grows, and underpayment costs affection. Slaves use Stress instead.
8. **In-game formula explanations** (an ⓘ on ledger lines), extending the existing Report "why" lines.

Also noted: a second upgrade axis per building (size and amenity), furniture as items placed in rooms with per-room rules, and one shared yield formula (base + level) × workers × factor − upkeep, kept table-driven as DATA-01 does.

**Leave out:**
- the per-day loop and per-day action limits (Haven is weekly);
- turn-based combat, ammo and armour wear (Haven uses abstract Security; Expedition may borrow "skill minus roll" and "AI targets the most dangerous");
- NPC health and runaways (Tân ruled both out);
- stats over 100;
- if-chain logic;
- detailed furniture and modules before the core Mansion works.

**How to apply:** when writing the P7 or Mansion spec, offer the matching items to Tân as Haven designs and get each approved at G1. Do not insert them into current WPs.
