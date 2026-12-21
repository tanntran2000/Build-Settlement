# Item 2 — proposed final view contracts

Pinned state: origin/main f2f0227d15939bf5ff252e469b48282f17339d89. This is the final proposed UI contract after Corrections 1, 2, 4 and 5, conditional on owner decisions 1–2. It is not implemented in this turn. No Watch choice, new save field or gameplay rule is introduced.

## Signatures and shapes

The existing two-argument call remains valid. The optional third argument is presentation context, not a change to CharacterLifeSessionState. Unknown NPC ids return null, following npcBondsView's existing convention.

~~~ts
type Control = { enabled: boolean; reason: string | null };
type NtrUiContext = Readonly<
  Pick<TileTrialReport, 'week' | 'interactions'>
> | null;

npcNtrView(
  session: CharacterLifeSessionState,
  npcId: string,
  context: NtrUiContext = null
): NpcNtrView | null;

interface NpcNtrView {
  level: string | null;
  lead: string | null;
  bond: { live: number; tier: string };
  style: 'hidden' | 'public';
  lanes: {
    id: LaneId;
    name: string;
    live: number;
    core: number;
    tier: string;
  }[];
  sharing: { live: number; core: number; tier: string };
  warning: string | null;
  choices: (Control & { choice: 'intervene' | 'peek' })[];
  peek: { spot: string; view: string; line: string } | null;
  confrontations: {
    id: string;
    text: string;
    choices: (Control & { answer: 'plead' | 'allow' })[];
  }[];
  boundaries: {
    laneId: LaneId;
    name: string;
    harassment: Control & { allowed: boolean };
    encounter: Control & { allowed: boolean };
  }[];
  letGo: { offered: boolean; done: boolean };
  controls: {
    boundaries: Control;
    letGo: Control;
  };
}

npcBodyView(
  session: Pick<CharacterLifeSessionState, 'npcs'>,
  npcId: string
): {
  parts: {
    id: string;
    name: string;
    tier: string;
    recorded: number;
    how: { together: number; cheating: number; shared: number };
    acts: {
      label: string;
      count: number;
      partners: string[];
    }[];
  }[];
} | null;
~~~

Lane ids, grid rows and explicit free-control reasons are UI projection additions required to wire the approved controls. The mandatory letGo object stays exactly {offered,done}; its enabled reason is separate. Body's narrower read-only session requirement also works when the existing optional-session sheet has only an NPC; no synthetic business state is needed.

## Every field mapped to current core state

| View field | Read source, pinned file:line | Derivation and disclosure |
|---|---|---|
| NPC lookup / null | session.npcs; world/npc.character.id | Find by id; do not fabricate an NPC or state. |
| level / lead | core/ntr/types.ts:14–17 lanes/discovered; rules.ts:9–16 | Project only discovered lanes; highest visible Live determines displayed tier/lead, preserving lane order on ties. With no visible lane, both null. Do not disclose an undiscovered maximum through a level label. |
| lanes[].id/name/live/core/tier | npc.ntr.lanes, regulars, discovered; rules.ts:9–16 | Filter by discovered, retain core lane order. Strangers label is Strangers; named lanes use their matching regular. Pure/Curious/Willing/Corrupted labels follow ntrTier's catalog thresholds 25/50/75. Each card shows numeric Live/Core, a Core mark and text tier; never colour alone. |
| bond.live | core/ntr/rules.ts:20 | floor((relationshipToPlayer.affection + attraction)/2), exactly the route bond read. |
| bond.tier | existing core arcStageName(npc), used by ui/npc-bonds-view.ts:63 | Reuse the existing P7-D stage label. No invented bond thresholds. Core is not stored for Player bond; the card says Core: not tracked rather than inventing a zero/floor. This resolves the spec's broad card wording against Correction 5's actual two-field bond shape. |
| style | core/ntr/rules.ts:77–84; life.mind, preference/flaw ids, ntr.caught | isPublic(npc) ? public : hidden. Display current style, do not replay a historical style roll. |
| sharing | npc.ntr.sharing; spec §10 | Copy Live/Core; map the same catalog tier edges to Loyal/Intrigued/Open/Shared. Sharing is displayed independently and does not determine NPC level or LetGo. |
| warning | npc.ntr.planned + NPC_NTR.text.warning + current tile names; npc-ntr-week.ts:14–19,204–205 | Prefer the current warned event for actions.week, fill only NPC name/venue. A harassment post uses actual post building or Retainers' Hall fallback. It never names the planned lane/man. If no current plan, use the latest actual warning/excuse row for this NPC from valid context; otherwise null. No guessed excuse. |
| choices[].choice | core/ntr/types.ts:15; simulation/npc-ntr-command.ts:33–37 | Exactly intervene and peek. No Leave command: leaving means no choice. Keep both projected with disabled reasons when unavailable; actual choice remains in core. |
| choices enabled/reason | city.phase, ntr.letGo, player.actions.pending, ntr.planned.week, actions.week, ntr.choice, actionPointsLeft(session) | Match E3 precedence: Planning → LetGo → REFUSAL_OPEN → NO_EVENT → ALREADY_CHOSEN → NO_ACTION_POINTS. Copy exact E3 messages from the committed handler; compute no result roll. |
| peek | npc.ntr.lastView; valid context.interactions.ntr rows; NPC_NTR.peek.spots/text.peeked; npc-ntr-week.ts:106–134 | Need an actual peeked row and its actual event/view line, plus non-null lastView. Exact-match peeked text against the catalog's four filled spot templates to recover the spot (no free-text semantic inference). Return stored lastView as view and the emitted scene text as line. Missing/ambiguous/context-mismatched result → null. Do not use the new planned.venue as the previous venue. |
| confrontations[].id | npc.ntr.confrontations; core/ntr/types.ts:12,16 | Preserve stored id, including collision suffix. Never parse an id to find a lane or generate a new card in UI. |
| confrontations[].text | card.kind/week/laneId; ntr.discovered/regulars; data text.unidentifiedMan | Named man only for discovered lane; otherwise the literal a man, per Correction 2. Include event kind/week without exposing hidden Live/Core. Card identity and underlying lane remain separate from public text. |
| confrontation choices | simulation/npc-ntr-command.ts:39–44,56–64 | Plead and Allow from now. Phase/LetGo/missing card guard both; any global refusal or target notice additionally blocks Allow, not Plead. No AP gate on either. |
| boundaries[].laneId/name | ntr.lanes/regulars/discovered | One row for each actual lane. Strangers named directly; undiscovered regular uses a man instead of its hidden name. Stable ids are command fields, not text labels. Owner decision 2 makes this disclosure explicit. |
| boundaries harassment/encounter allowed | ntr.boundaries[laneId]?.[kind] ?? false; command.ts:50–51 | Each boolean is copied; missing pair defaults false. Cells show Allowed/Not allowed and accessible row/kind names. Boundaries view never changes an old act/how entry. |
| boundaries / Allow enabled/reason | city.phase; ntr.letGo; any global pending refusal; target.household.notice | Exactly the existing E3 guard, including a target request notice and notices that remain administratively valid. Other NPC notices alone do not block. |
| letGo.offered / done | npcLevel(ntr).tier; ntr.letGo; command.ts:27–30 | offered = not done and actual highest lane tier Corrupted; done = stored letGo. A single regular at 100 qualifies even if every other lane is zero; Sharing does not qualify. No UI transition while opening/cancelling dialog. |
| controls.letGo | city.phase; player.actions.pending?.npcId | Not Planning → FORBIDDEN; already done → ALREADY_LET_GO; target refusal → PENDING; no Corrupted lane → NOT_CORRUPTED. Other NPC's pending refusal does not itself block LetGo. |
| body.parts[].id/name | NPC_NTR.body.parts keys, data/npc-ntr.json:304–327 | Iterate catalog order hand/mouth/breast/vagina/ass and title the ids. Do not duplicate the five-part list in a new component or create future parts now. |
| body tier | npc.life.sexExp[part].level; npc-sheet-view.ts:7,91–94 | Exact Novice/Professional/Expert display mapping already used on 18+. Do not derive tier from recorded count or substitute lane tier. |
| recorded | npc.body[part].acts, ntr/types.ts:20–23 | Sum recorded per-act partner counts, including Earlier and extras. It is a record count, not unique-partner count, sex-exp, sex.<part>.outsider or withPlayer.<part>. |
| how | npc.body[part].how, or all zeros if absent | Return a fresh together/cheating/shared value object. Labels exactly Together, Cheating, Shared with counts. Sum equals recorded; zero total yields zero-width segments, never NaN/Infinity. |
| acts[].label | NPC_NTR.body.parts[part], NPC_NTR.body.labels at data:351–362 | Include configured act rows in catalog order, even at zero. Include Earlier first when a positive Earlier record exists, retaining migrated history. |
| acts[].count | npc.body[part].acts[act] values | Sum stored partner counts; no RNG or counter migration on read. |
| acts[].partners | stored partner keys + ntr.regulars | Stable display order You, regular ids r1/r2/r3 by name, Strangers. Empty list is rendered as exact No recorded partners. Positive record identities are retained; do not display Unknown NPC as a partner or infer names from story text. |

## Report-context gap and bounded resolution

CharacterLifeSessionState (core/character/types.ts:35) has no report. NpcNtr (core/ntr/types.ts:13–17) stores lastView but neither the resolved venue nor the previous excuse. runNtrStep clears the resolved planned event at simulation/npc-ntr-week.ts:185 and can replace it with a new venue at 201. Reports contain the correct peeked/scene/excuse text at 132–140 and are currently retained only in TileManagement.svelte:48,110–116.

Therefore the bare two-argument contract cannot reliably reconstruct every promised field after reload. The proposed optional context forwards the existing report through TileManagement → CharacterLifeCharacters → CharacterProfile → NpcSheet. Keep imports type-only in eager parents; project text inside the lazy sheet. Accept context only for the same current world/week and NPC; report.week+1 must match the closing/planning city's week. The importer already sets report=null at TileManagement:225. No context survives import/new game, no new persistence key or hidden local storage is added.

After a fresh import, current planned warnings, body, lanes, cards and controls remain available, but a historical Peek scene/excuse is absent unless an actual context exists. Display null/empty presentation rather than a guessed spot or fabricated line. The report itself still renders its emitted lines. This limitation and optional signature are owner decision 2; if reload-persistent historical scenes are required, stop for a separately scoped state/save change instead of adding one to E4.

## LAW-02 and ownership checks for the later RED

All projection functions read state/catalogs only and return new arrays/objects; caller edits to returned how/lanes/choices cannot mutate input. Frozen session, frozen context, duplicate alias records and unknown ids need explicit controls. Tab selection, body-part navigation, dialog open/cancel, venue selection and image fallback may update component-local presentation state only. No addBody, runNtrStep, executeNtrCommand, actionRoll, npcLifeRandom or random function is called by a projection.

Only existing command callbacks submit E3 payloads with expectedRevision. Their successful result publishes state; refusal publishes nothing. Body/history/lanes/sharing/AP are never assigned from a Svelte handler. Empty frames use ordinary text/semantic containers and no network image, Canvas, generated asset or animation dependency.

Next action (under two minutes): compare the optional context/reload rule with STEP0-HOLD.md decision 2.