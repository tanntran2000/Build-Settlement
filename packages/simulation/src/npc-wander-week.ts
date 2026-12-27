import { NPC_WANDER, wanderNpc, WANDER_TEXT, type CharacterLifeSessionState, type InteractionReport } from '@haven/core';

export function runWanderWeek(session: CharacterLifeSessionState, { week }: { week: number }): NonNullable<InteractionReport['wander']> {
  const closed = session.player.actions.week, state = session.player.wander;
  const lines: NonNullable<InteractionReport['wander']> = [], kept: typeof state.known = [];
  state.meeting = null;
  for (const row of [...state.known].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0)) {
    const name = wanderNpc(session.city.world.worldMetadata.worldSeed, row).npc.character.name;
    const line = (kind: 'warned' | 'husband' | 'backedOff' | 'left') => lines.push({ line: kind,
      text: WANDER_TEXT[kind].replaceAll('{name}', name).replaceAll('{husband}', row.husband.name) });
    const card = row.card;
    if (card) {
      row.card = false; row.awayUntil = Math.min(Number.MAX_SAFE_INTEGER, closed + NPC_WANDER.husband.backOff.weeks);
      row.affection = Math.max(0, row.affection + NPC_WANDER.husband.backOff.affection);
      line('backedOff');
    }
    if (session.player.prints.some(print => print.from === row.id && print.untilWeek >= closed))
      row.suspicion = Math.min(100, row.suspicion + NPC_WANDER.suspicion.print);
    const met = session.player.actions.entries.some(entry => entry.npcId === row.id &&
      (entry.action === 'visit' || entry.action === 'persuade'));
    if (!met) row.suspicion = Math.max(0, row.suspicion + NPC_WANDER.suspicion.quietWeek);
    if (row.suspicion >= NPC_WANDER.suspicion.cardAt) {
      if (!card) { row.card = true; line('husband'); }
    } else if (row.suspicion >= NPC_WANDER.suspicion.warnAt) {
      if (!row.warned) { row.warned = true; line('warned'); }
    } else row.warned = false;
    if (met) row.lastMetWeek = closed;
    else if (card || row.awayUntil !== null && row.awayUntil >= closed) row.lastMetWeek++;
    // Effects read the closed week; expiry uses the already advanced open week.
    if (row.awayUntil !== null && row.awayUntil < week) row.awayUntil = null;
    if (row.lipstick && row.lipstick.untilWeek < week) row.lipstick = null;
    if (closed - row.lastMetWeek >= NPC_WANDER.leaveAfterWeeks) line('left');
    else kept.push(row);
  }
  state.known = state.known.filter(row => kept.includes(row));
  return lines;
}
