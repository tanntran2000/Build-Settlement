import {
  actionPointsLeft, arcStageName, isPublic, npcLevel, ntrTier, NPC_CAMP_TEXT, NPC_NTR, SCENE_OPEN, sceneOpen, TRIAL_BUILDINGS,
  type CharacterLifeSessionState, type LaneId, type SexPart, type TileTrialReport, type WorldNpc,
} from '@haven/core';

export type NtrUiContext = Readonly<Pick<TileTrialReport, 'week' | 'interactions'>> | null;
export interface NtrControl { enabled: boolean; reason: string | null }
const control = (reason: string | null): NtrControl => ({ enabled: reason === null, reason });
const title = (text: string) => text[0].toUpperCase() + text.slice(1);
const pendingReason = 'Answer the pending refusal or notice first.';

function laneName(npc: WorldNpc, id: LaneId, leaderName = NPC_NTR.text.unidentifiedMan): string {
  if (id === 'strangers') return 'Strangers';
  return npc.ntr.discovered.includes(id)
    ? id === 'leader' ? leaderName : npc.ntr.regulars.find(man => man.id === id)?.name ?? NPC_NTR.text.unidentifiedMan
    : NPC_NTR.text.unidentifiedMan;
}

function currentWarning(session: CharacterLifeSessionState, npc: WorldNpc): string | null {
  const event = npc.ntr.planned;
  if (!event || event.week !== session.player.actions.week) return null;
  const post = session.city.tiles.find(tile => tile.id === npc.postTileId)?.building;
  const venue = event.venue === 'post' ? TRIAL_BUILDINGS[post?.typeId ?? 'retainers-hall'].name
    : event.venue === 'slum' ? 'Slum' : TRIAL_BUILDINGS[event.venue].name;
  return NPC_NTR.text.warning[event.kind].replaceAll('{name}', npc.character.name).replaceAll('{venue}', venue);
}

export function npcNtrView(session: CharacterLifeSessionState, npcId: string, context: NtrUiContext = null) {
  const npc = session.npcs.find(row => row.character.id === npcId);
  if (!npc) return null;
  const ntr = npc.ntr;
  const phaseReason = session.city.phase !== 'planning' ? 'Read the report, then choose Plan next week.' : null;
  const sceneReason = sceneOpen(session, npcId) ? SCENE_OPEN.message : null;
  const baseReason = phaseReason ?? sceneReason ?? (ntr.letGo ? 'She is no longer your partner.' : null);
  const boundaryReason = baseReason ?? (session.player.actions.pending || npc.household.notice !== null ? pendingReason : null);
  const choiceReason = baseReason ?? (session.player.actions.pending ? 'Answer the pending refusal first.'
    : !ntr.planned || ntr.planned.week !== session.player.actions.week ? 'There is no warned event.'
    : ntr.choice !== null ? 'This event already has a choice.'
    : actionPointsLeft(session) === 0 ? 'No action points remain this week.' : null);
  const letGoReason = phaseReason ?? sceneReason ?? (ntr.letGo ? 'She has already been let go.'
    : session.player.actions.pending?.npcId === npcId ? pendingReason
    : npcLevel(ntr).tier !== 'corrupted' ? 'Let her go is available only at Corrupted.' : null);
  const lanes = ntr.lanes.filter(lane => ntr.discovered.includes(lane.id))
    .map(lane => ({ id: lane.id, name: laneName(npc, lane.id, session.camp.leader?.name), live: lane.live, core: lane.core, tier: title(ntrTier(lane.live)) }));
  const lead = lanes.reduce<typeof lanes[number] | null>((best, lane) => !best || lane.live > best.live ? lane : best, null);
  const rows = context && context.week + 1 === session.city.world.week
    ? (context.interactions?.ntr ?? []).filter(row => row.npcId === npcId) : [];
  const lastWarning = rows.filter(row => row.line === 'warning' || row.line === 'excuse').at(-1)?.text ?? null;
  const peeked = rows.filter(row => row.line === 'peeked'), scenes = rows.filter(row => row.line === 'event');
  const spots = Object.values(NPC_NTR.peek.spots).filter(spot =>
    peeked.length === 1 && NPC_NTR.text.peeked.replaceAll('{spot}', spot) === peeked[0].text);
  const peek = ntr.lastView !== null && Object.hasOwn(NPC_NTR.peek.views, ntr.lastView) && spots.length === 1 && scenes.length === 1
    ? { spot: spots[0], view: ntr.lastView, line: scenes[0].text } : null;
  const sharingTier = { pure: 'Loyal', curious: 'Intrigued', willing: 'Open', corrupted: 'Shared' }[ntrTier(ntr.sharing.live)];
  return {
    level: lead?.tier ?? null, lead: lead?.name ?? null,
    bond: { live: Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2), tier: arcStageName(npc) },
    style: isPublic(npc) ? 'public' as const : 'hidden' as const,
    lanes, sharing: { live: ntr.sharing.live, core: ntr.sharing.core, tier: sharingTier },
    warning: currentWarning(session, npc) ?? lastWarning,
    choices: (['intervene', 'peek'] as const).map(choice => ({ choice, ...control(choiceReason) })),
    peek,
    confrontations: ntr.confrontations.map(card => ({
      id: card.id,
      text: card.laneId === 'leader' ? `${session.camp.leader?.name ?? NPC_NTR.text.unidentifiedMan} · ${NPC_CAMP_TEXT.meeting} · Week ${card.week}`
        : `${ntr.discovered.includes(card.laneId) ? laneName(npc, card.laneId) : NPC_NTR.text.unidentifiedMan} · ${title(card.kind)} · Week ${card.week}`,
      choices: (card.laneId === 'leader' ? ['plead'] as const : ['plead', 'allow'] as const).map(answer => ({ answer,
        ...control(answer === 'allow' ? boundaryReason : card.laneId === 'leader' ? phaseReason ?? sceneReason : baseReason) })),
    })),
    boundaries: ntr.lanes.filter(lane => lane.id !== 'leader').map(lane => ({
      laneId: lane.id, name: laneName(npc, lane.id),
      harassment: { allowed: ntr.boundaries[lane.id]?.harassment ?? false, ...control(boundaryReason) },
      encounter: { allowed: ntr.boundaries[lane.id]?.encounter ?? false, ...control(boundaryReason) },
    })),
    letGo: { offered: !ntr.letGo && npcLevel(ntr).tier === 'corrupted', done: ntr.letGo },
    controls: { boundaries: control(boundaryReason), letGo: control(letGoReason) },
  };
}

export type NpcNtrView = NonNullable<ReturnType<typeof npcNtrView>>;

export function npcBodyView(session: Pick<CharacterLifeSessionState, 'npcs'>, npcId: string) {
  const npc = session.npcs.find(row => row.character.id === npcId);
  if (!npc) return null;
  const partners = ['player', 'r1', 'r2', 'r3', 'strangers'] as const;
  const sum = (counts: Partial<Record<string, number>>) => Object.values(counts).reduce<number>((total, count) => total + (count ?? 0), 0);
  return {
    parts: Object.entries(NPC_NTR.body.parts).map(([id, configuredActs]) => {
      const record = npc.body[id];
      const actRow = (act: string) => {
        const counts = record?.acts[act] ?? {};
        return {
          label: NPC_NTR.body.labels[act], count: sum(counts),
          partners: partners.filter(partner => (counts[partner] ?? 0) > 0).map(partner =>
            partner === 'player' ? 'You' : partner === 'strangers' ? 'Strangers' : laneName(npc, partner)),
        };
      };
      const acts = [...(sum(record?.acts.earlier ?? {}) > 0 ? [actRow('earlier')] : []), ...configuredActs.map(actRow)];
      return {
        id, name: title(id), tier: title(npc.life.sexExp[id as SexPart].level),
        recorded: Object.values(record?.acts ?? {}).reduce<number>((total, counts) => total + sum(counts ?? {}), 0),
        how: record ? { ...record.how } : { together: 0, cheating: 0, shared: 0 }, acts,
      };
    }),
  };
}
