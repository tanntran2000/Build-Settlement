import {
  ITEM_CATALOG, NPC_CONDITION, npcOutfit, npcScent, wearLevel, type BodyRegion, type CharacterLifeSessionState, type SexPart, type WorldNpc,
} from '@haven/core';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { describeSections, NPC_TEXTS, REGION_NAMES } from './npc-descriptions.js';
import { formatMilli } from './milli-format.js';

const title = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const weeks = (count: number) => `${count} more ${count === 1 ? 'week' : 'weeks'}`;
export interface CareAction { key: string; label: string; reason: string | null; type: 'APPLY_CARE' | 'SURGERY'; fields: Record<string, unknown> }

// Naked replaces the two missing pieces, as in the rules of the week and in the Inventory tab.
export function undressedBadges(session: CharacterLifeSessionState, npc: WorldNpc): string[] {
  const { naked, braless, pantieless } = npcOutfit(session, npc);
  return naked ? ['Naked'] : [...(braless ? ['Braless'] : []), ...(pantieless ? ['Pantieless'] : [])];
}

export function npcBodyMapView(session: CharacterLifeSessionState, npcId: string) {
  const npc = session.npcs.find(row => row.character.id === npcId), profile = session.profiles.find(row => row.id === npcId);
  if (!npc || !profile) return null;
  const { condition } = npc, outfit = npcOutfit(session, npc), { warning, levels, map } = NPC_TEXTS;
  const texts = new Map(describeSections(session, npc, profile).map(section => [section.id, section.text]));
  const { perfume } = condition;
  return {
    badges: undressedBadges(session, npc),
    scent: title(npcScent(npc, outfit.style === 'lewd')) + (perfume ? ` (${title(perfume.kind)} perfume, through week ${perfume.untilWeek})` : ''),
    regions: map.map(({ id: key, x, y }) => {
      const id = key as BodyRegion, part = Object.hasOwn(condition.parts, id) ? condition.parts[id as SexPart] : null;
      const index = part && wearLevel(part.wear);
      return {
        id, name: REGION_NAMES[id], x, y, level: part && index ? { index, label: levels[index - 1], wear: part.wear } : null,
        warning: !part ? null : part.permanent ? warning.permanent
          : part.worn > 0 ? warning.count.replace('{weeks}', weeks(NPC_CONDITION.wear.permanentWeeks - part.worn)) : null,
        marks: condition.marks.filter(mark => mark.region === id).map(mark => `${title(mark.kind)}, through week ${mark.untilWeek}`),
        text: texts.get(id)!,
      };
    }),
  };
}
export type BodyMapRegion = NonNullable<ReturnType<typeof npcBodyMapView>>['regions'][number];

// The game itself answers whether an action works now, so the reason on screen is always the real rule.
// part null asks about perfume, which is not used on one body part.
export function careActions(session: CharacterLifeSessionState, npcId: string, part: SexPart | null): CareAction[] {
  const ask = (key: string, label: string, type: CareAction['type'], fields: Record<string, unknown>): CareAction => {
    const result = executeCharacterLifeCommand(session, { type, expectedRevision: session.city.revision, ...fields });
    return { key, label, reason: result.success ? null : result.error.message, type, fields };
  };
  const { consumables } = session.city.society!.items, { ointment, perfume, surgery } = NPC_CONDITION.care;
  const items = Object.keys(part ? ointment : perfume).flatMap(defId => {
    const owned = consumables.filter(item => item.defId === defId);
    return owned.length ? [ask(defId, `Use ${ITEM_CATALOG[defId].name} (${owned.length})`, 'APPLY_CARE', { itemId: owned[0].id, npcId, part })] : [];
  });
  // Every Hospital answers for itself: one that is short of Herbs says so.
  const hospitals = part ? session.city.tiles.filter(tile => tile.building?.typeId === 'hospital') : [];
  return [...items, ...hospitals.map(({ id }) => ask(`surgery-${id}`, `Surgery at ${id} · ${formatMilli(surgery.priceMilli)} Money`, 'SURGERY', { tileId: id, npcId, part }))];
}
