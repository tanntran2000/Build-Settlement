import * as core from '@haven/core';
import { withNpcs, NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import { takeNpc, returnNpc } from '../camp-move.js';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { runCampWeek } from '../camp-week.js';
import { drawAcquisition } from '../npc-acquisition.js';

export function homeFixture(hold = 80) {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Home Keeper' });
  if (!made.success) throw Error(made.error.message);
  const s = withNpcs(made.value, NPC_TEST_KEYS), soc = s.city.society!;
  soc.classes.free = 200; soc.classes.luminaries.common = 40;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count = core.societyPopulation(soc);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,
    { gold: 10000000, food: 10000000, wheat: 10000000, wood: 10000000, iron: 10000000 });
  soc.stocksMilli.herbs = 100000;
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'military-barracks', level: 2, workers: 8, enabled: true };
  s.player.purse.moneyMilli = 100000;
  const id = s.npcs[0].character.id; takeNpc(s, id); s.camp.held[0].npc.raiders!.hold = hold; returnNpc(s, id, null);
  if (!core.isCharacterLifeSessionState(s)) throw Error('Invalid returned fixture');
  return { s, id };
}
export function command(s: core.CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
  return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
}
export function success(s: core.CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
  const r = command(s, type, fields); if (!r.success) throw Error(`${type}: ${r.error.code}`); return r.next;
}
export const person = (s: core.CharacterLifeSessionState, id: string) => s.npcs.find(n => n.character.id === id)!;
export function advanceCamp(s: core.CharacterLifeSessionState) {
  s.city.world.week++; s.player.actions = core.createPlayerActionLog(s.city.world.week);
  const report = runCampWeek(s, { week: s.city.world.week, seed: 42, away: [] });
  s.city.society!.acquisition = drawAcquisition(42, s.city.world.week, s.city, core.allCampNpcs(s));
  return report;
}
