import type { CharacterLifeSessionState } from '../character/types.js';
import type { WorldNpc } from '../world/npc.js';
import type { TileTrialState } from '../trial/types.js';
import { buildingWorkerCap } from '../trial/catalog.js';
import { NPC_CAMP } from './catalog.js';
import { isWornOut } from './worn-out.js';

export function patientHospital(city: TileTrialState, tileId: string) {
  const b = city.tiles.find(t => t.id === tileId)?.building;
  return b?.typeId === 'hospital' && b.enabled && b.workers === buildingWorkerCap(b.typeId, b.level) ? b : null;
}
export function treatHold(npc: WorldNpc, amount: number): number {
  const r = npc.raiders;
  if (!r) return 0;
  const treated = Math.min(r.hold, Math.max(0, amount));
  r.hold -= treated;
  if (r.hold < NPC_CAMP.home.haunted.endBelow) r.haunted = false;
  if (r.hold === 0) r.patient = null;
  return treated;
}
export function treatOwnTime(npc: WorldNpc, action: string): void {
  const r = npc.raiders, own = NPC_CAMP.home.own;
  if (!r || !Object.hasOwn(own, action) || action === 'weekCap') return;
  r.healed += treatHold(npc, Math.min(own.weekCap - r.healed, -own[action as 'talk' | 'gift' | 'date' | 'intimacy']));
}
export function hasCampHomeProof(session: Pick<CharacterLifeSessionState, 'city' | 'npcs' | 'player' | 'camp'>): boolean {
  const { city, npcs, player, camp } = session, patients = new Map<string, number>();
  for (const npc of npcs) {
    const id = npc.character.id;
    if ((camp.caught || camp.quietUntil !== null) && npc.ntr.confrontations.some(c => c.laneId === 'leader')) return false;
    if (camp.answer?.kind === 'attack' && camp.answer.npcId === id && (npc.raiders?.patient || npc.household.training !== null ||
        isWornOut(npc, city.world.week) || player.scene?.npcId === id || player.actions.pending?.npcId === id)) return false;
    const r = npc.raiders;
    if (!r) continue;
    if (!camp.leader || npc.ntr.lanes.some(l => l.id === 'leader') !== !camp.executed) return false;
    if (r.inside && (player.actions.week !== city.world.week || !player.actions.entries.some(e => e.npcId === npc.character.id && e.action === 'campInside' && e.outcome === 'done'))) return false;
    if (session.camp.call?.npcId === npc.character.id && player.scene?.npcId === npc.character.id && player.scene.answer === null) return false;
    if (r.homeWeek === null || r.homeWeek > city.world.week || r.haunted && r.hold < NPC_CAMP.home.haunted.endBelow ||
        r.wornOutUntil !== null && r.wornOutUntil !== r.homeWeek + NPC_CAMP.events.men.wornOutWeeks) return false;
    if (r.patient !== null) {
      const b = patientHospital(city, r.patient), count = (patients.get(r.patient) ?? 0) + 1;
      if (!b || count > b.level || r.hold === 0 || npc.household.training !== null || npc.ntr.planned !== null ||
          player.actions.pending?.npcId === npc.character.id || player.scene?.npcId === npc.character.id) return false;
      patients.set(r.patient, count);
    }
    if (r.healed > 0) {
      const possible = player.actions.entries.filter(e => e.npcId === npc.character.id && e.outcome === 'done').reduce((n, e) =>
        n + (e.action === 'request' ? -NPC_CAMP.home.own.intimacy : ['talk', 'gift', 'date', 'intimacy'].includes(e.action) ? -NPC_CAMP.home.own[e.action as 'talk' | 'gift' | 'date' | 'intimacy'] : 0), 0);
      if (player.actions.week !== city.world.week || r.healed > possible) return false;
    }
  }
  return true;
}
