import { acquisitionNpc, createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, ITEM_TRIAL, P7A_TRIAL, type CharacterLifeSessionState } from '@haven/core';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { seedFixtureMansionBeds } from '@haven/core/testing/npcs';

export function town(seed = 42): CharacterLifeSessionState {
  const made = createCharacterLifeSession(seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Market Keeper' });
  if (!made.success) throw Error(made.error.message);
  stock(made.value).gold = 1_000_000;
  seedFixtureMansionBeds(made.value.city);
  return made.value;
}
export function stock(s: CharacterLifeSessionState) {
  return s.city.world.settlements[s.city.world.activeSettlementId!].inventory;
}
export function command(s: CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
  return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
}
export function succeeded(s: CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
  const result = command(s, type, fields);
  if (!result.success) throw Error(type + ': ' + result.error.code + ': ' + result.error.message);
  return result;
}
export function market() {
  return succeeded(succeeded(succeeded(town(), 'BUILD', { tileId: 'service-1', typeId: 'guild' }).next,
    'BUILD', { tileId: 'spec-2', typeId: 'auction-house' }).next, 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
}
export function populate(s: CharacterLifeSessionState, homes: readonly string[]) {
  s.city.society!.wallRing = 2;
  s.city.world.week = homes.length + 1;
  for (const [id, typeId, level] of [['estate-1', 'mansion', 3], ['estate-2', 'retainers-hall', 2], ['house-5', 'retainers-hall', 2]] as const) {
    s.city.tiles.find(t => t.id === id)!.building = { typeId, level, workers: 0, enabled: true };
  }
  const names = new Set<string>();
  const roomIds = seedFixtureMansionBeds(s.city, homes.filter(home => home === 'estate-1').length);
  for (const [index, home] of homes.entries()) {
    let salt = 0;
    let { npc, profile } = acquisitionNpc(s.outside.seed, index + 1, 'guild', 0, salt);
    while (names.has(npc.character.name)) ({ npc, profile } = acquisitionNpc(s.outside.seed, index + 1, 'guild', 0, ++salt));
    names.add(npc.character.name);
    npc.household.home = home;
    if (home === 'estate-1') npc.household.room = roomIds.shift()!;
    npc.life.history.recent = Array.from({ length: P7A_TRIAL.recentCap }, () => ({ week: index + 1, kind: 'birthday' }));
    s.npcs.push(npc); s.profiles.push(profile);
  }
}
// One worn piece and a full inventory, so the piece can only go to the temporary storage.
export function wearWithFullInventory(s: CharacterLifeSessionState, npcId: string): number {
  const { items } = s.city.society!, id = items.nextItemId++;
  items.equipped[npcId] = { ring: { id, defId: 'common-ring-npc' } };
  items.inventory = Array.from({ length: ITEM_TRIAL.inventoryCap }, () => ({ id: items.nextItemId++, defId: 'common-ring' }));
  return id;
}
// Plays on from a report and lists every planning week in which the Player can claim the stored piece.
export function claimableWeeks(report: CharacterLifeSessionState, itemId: number, weeks: number): number[] {
  const claimable: number[] = [];
  let s = report;
  for (let i = 0; i < weeks; i++) {
    s = succeeded(s, 'NEXT_WEEK').next;
    const room = succeeded(s, 'DESTROY_ITEM', { itemId: s.city.society!.items.inventory[0].id }).next;
    const claim = command(room, 'CLAIM_STORED_ITEM', { itemId });
    if (claim.success) {
      if (!claim.next.city.society!.items.inventory.some(item => item.id === itemId)) throw Error('The claimed piece is missing.');
      claimable.push(s.city.world.week);
    }
    s = succeeded(s, 'END_WEEK', { expectedWeek: s.city.world.week }).next;
  }
  return claimable;
}
