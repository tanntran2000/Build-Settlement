import type { SexPart } from '../world/npc-life.js';
import { NPC_NTR } from './catalog.js';
import type { BodyHow, NpcBody, NpcNtr } from './types.js';

export function emptyNtr(): NpcNtr {
  return { lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 },
    pleas: 0, caught: 0, lastView: null, planned: null, choice: null, discovered: [],
    confrontations: [], letGo: false, boundaries: {}, lastTier: 'pure', strayed: false, lastSceneWeek: null, doorstep: null };
}

export function bodyFromCounters(counters: Record<string, number>): NpcBody {
  const body: NpcBody = {};
  for (const part of Object.keys(NPC_NTR.body.parts)) {
    const outsiders = counters['sex.' + part + '.outsider'] ?? 0;
    const player = Object.hasOwn(counters, 'withPlayer.' + part)
      ? counters['withPlayer.' + part] : counters['sex.' + part + '.player'] ?? 0;
    if (outsiders <= 0 && player <= 0) continue;
    const earlier: Record<string, number> = {};
    if (outsiders > 0) earlier.strangers = outsiders;
    if (player > 0) earlier.player = player;
    body[part] = { acts: { earlier }, how: { together: player, cheating: outsiders, shared: 0 } };
  }
  return body;
}

// Callers own the NPC record. Build fresh maps before committing the finished part once.
export function addBody(body: NpcBody, part: SexPart, act: string, partner: string, how: BodyHow): void {
  if (!Object.hasOwn(NPC_NTR.body.parts, part) || ![...NPC_NTR.body.parts[part], 'earlier'].includes(act) ||
      !['player', 'strangers', 'r1', 'r2', 'r3'].includes(partner) || !['together', 'cheating', 'shared'].includes(how))
    throw new RangeError('Invalid body history key.');
  const current = body[part], count = (current?.acts[act]?.[partner] ?? 0) + 1;
  const bucket = (current?.how[how] ?? 0) + 1;
  if (!Number.isSafeInteger(count) || !Number.isSafeInteger(bucket)) throw new RangeError('Body history count exceeds safe integer.');
  const partners = { ...(current?.acts[act] ?? {}), [partner]: count };
  const acts = { ...(current?.acts ?? {}), [act]: partners };
  const nextHow = { ...(current?.how ?? { together: 0, cheating: 0, shared: 0 }), [how]: bucket };
  body[part] = { acts, how: nextHow };
}
