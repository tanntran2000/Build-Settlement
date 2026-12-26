import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { compile } from 'svelte/compiler';
import { transpileModule, ModuleKind, ScriptTarget } from 'typescript';
import type { Component } from 'svelte';
import * as core from '@haven/core';
import { executeCharacterLifeCommand, giftAvailability } from '@haven/simulation';
import { populate, stock, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { npcItemLine } from '../items-view.js';
import { npcBodyMapView } from '../npc-body-map-view.js';
import { condomChoices, drugGoods, drugShelfRows, firstGift, giftGroups, giveChoices, giveReason } from '../npc-gift-view.js';
import * as giftView from '../npc-gift-view.js';
import * as itemsView from '../items-view.js';
import * as purseView from '../purse-view.js';
import * as milliFormat from '../milli-format.js';
import { buildNpcSheetView } from '../npc-sheet-view.js';
import { interactionReportGroups } from '../report-letters.js';

type S = core.CharacterLifeSessionState;
function game(...defIds: string[]) {
  const s = town(42); populate(s, ['estate-2']); Object.assign(stock(s), { gold: 1_000_000, food: 1_000_000 }); s.player.purse.moneyMilli = 100_000;
  const { items } = s.city.society!, [npc] = s.npcs; npc.condition = core.freshCondition(npc.life.lust); items.inventory = []; items.storage = [];
  items.consumables = defIds.map(defId => ({ id: items.nextItemId++, defId }));
  s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  s.player.actions = core.createPlayerActionLog(s.city.world.week, false); expect(core.isLiveCharacterLifeSessionState(s)).toBe(true); return s;
}
const id = (s: S) => s.npcs[0].character.id, choice = (s: S, defId: string) => giveChoices(s, id(s)).find(row => row.defId === defId)!;
const nativeRequire = createRequire(import.meta.url), render = nativeRequire('svelte/server').render as typeof import('svelte/server').render;
const plainText = (html: string) => html.replace(/<!--.*?-->/gs, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
function shopHtml(s: S) {
  const { js } = compile(readFileSync(new URL('../DrugStorePanel.svelte', import.meta.url), 'utf8'), { filename: 'DrugStorePanel.svelte', generate: 'server' });
  const compiled = transpileModule(js.code, { compilerOptions: { module: ModuleKind.CommonJS, target: ScriptTarget.ES2022 } }), module = { exports: {} as { default: Component<Record<string, unknown>> } };
  const known: Record<string, unknown> = { '@haven/core': core, './npc-gift-view.js': giftView, './items-view.js': itemsView, './purse-view.js': purseView, './milli-format.js': milliFormat };
  new Function('require', 'module', 'exports', compiled.outputText)((name: string) => known[name] ?? nativeRequire(name), module, module.exports);
  return render(module.exports.default, { props: { session: s, tileId: 'slum-1', purse: s.player.purse, locked: false, oncommand: () => true } }).body;
}

it('C4_V07 names every effect in numbers', () => {
  expect(['lust-potion', 'love-potion', 'berserker-potion', 'mindbreak-potion', 'magic-book', 'lust-book', 'perverse-book', 'condom', 'magic-condom', 'rose-quartz', 'maiden-pearl', 'heal-potion-1', 'ointment-1', 'used-condom', 'toString'].map(npcItemLine)).toEqual([
    'Arousal +30 · Lust +5', 'Affection +10 until End Week · Consent +10 for Date and Intimacy this week', 'Combat +10 for 2 weeks · Stress +15 when it ends',
    'Obedience +20 · Mind +15 · Trust −15 · Resentment +10 · Stress +20', '+3 to one skill you choose, up to 100', 'Lust +5 · Vagina experience +5 · Stress +3 for a Light NPC', 'Mind +5 · Ass experience +5 · Stress +3 for a Light NPC',
    'One Intimacy without wear', 'One Intimacy without wear · then Lust +1 and Arousal 10', 'Gift: Mind +5', 'Gift: Mind −5', null, null, null, null]);
});
it('C4_V08 groups what the inventory holds and repeats the refusal of the game', () => {
  const s = game('lust-potion', 'lust-potion', 'heal-potion-1', 'condom', 'mindbreak-potion', 'lust-book'), npc = s.npcs[0], first = s.city.society!.items.consumables[0].id;
  expect(giveChoices(s, id(s)).map(row => [row.defId, row.count, row.reason])).toEqual([['lust-potion', 2, null], ['mindbreak-potion', 1, null], ['lust-book', 1, null]]); expect(choice(s, 'lust-potion').itemId).toBe(first);
  npc.condition.doses.lust = s.city.world.week; npc.condition.bookWeek = s.city.world.week; npc.household.status = 'lifelong'; npc.household.contract = null;
  for (const { defId, itemId, reason } of giveChoices(s, id(s))) {
    expect(reason, defId).toBe(giftAvailability(s, { type: 'GIVE_ITEM', expectedRevision: s.city.revision, itemId, npcId: id(s) })!.message);
  }
  expect(choice(s, 'mindbreak-potion').reason).toBe('She serves you by choice. She will not drink this.');
});
it('C4_V09 the Magic Book asks for a skill and answers for each one', () => {
  const s = game('magic-book'); s.npcs[0].character.skills.combat = 100; const { skills, reason } = choice(s, 'magic-book');
  expect(reason).toBeNull(); expect(skills.map(row => row.id)).toEqual(core.REQUIRED_SKILLS); expect(skills.filter(row => row.reason).map(row => [row.label, row.reason])).toEqual([['Combat', 'She cannot learn more of this skill.']]);
});
it('C4_V10 a shop shows its goods and the Drug Store also its shelf', () => {
  const s = game(), { items } = s.city.society!; items.drugShelf = [{ defId: 'magic-book', priceMilli: 15_000 }, { defId: 'iron', priceMilli: 200_000 }].map(row => ({ ...row, defId: row.defId === 'iron' ? 'lust-book' : row.defId }));
  const { goods, shelf } = drugGoods(s, 'slum-1'); expect(goods.map(row => row.defId)).toEqual(core.NPC_CONDITION.drugStore.always); expect(goods.every(row => row.reason === null && row.type === 'BUY_DRUG')).toBe(true);
  expect(shelf!.map(({ type, fields, reason }) => ({ type, fields, reason }))).toEqual([{ type: 'BUY_SHELF', fields: { tileId: 'slum-1', offerIndex: 0 }, reason: null }, { type: 'BUY_SHELF', fields: { tileId: 'slum-1', offerIndex: 1 }, reason: 'Not enough Money.' }]);
  s.city.tiles.find(t => t.id === 'slum-1')!.building!.typeId = 'hospital'; const hospital = drugGoods(s, 'slum-1'); expect(hospital.goods.map(row => row.defId)).toEqual(core.NPC_CONDITION.drugStore.hospital); expect(hospital.shelf).toBeNull();
  expect(drugGoods(s, 'farm-1')).toEqual({ goods: [], lipsticks: [], shelf: null });
});
it('C4_V11 "No condom" is the first choice and gifts stand in two groups', () => {
  const s = game('condom', 'magic-condom', 'condom', 'rose-quartz'), { items } = s.city.society!, [c1, magic, , quartz] = items.consumables;
  expect(condomChoices(s)).toEqual([{ value: '', label: 'No condom' }, { value: String(c1.id), label: 'Condom (2)' }, { value: String(magic.id), label: 'Magic Condom (1)' }]); expect(condomChoices(game())).toEqual([{ value: '', label: 'No condom' }]);
  expect(firstGift(s)).toBe(String(c1.id)); items.inventory = [{ id: items.nextItemId++, defId: 'common-ring' }]; expect(firstGift(s)).toBe(String(items.inventory[0].id));
  items.storage = [{ item: { id: items.nextItemId++, defId: 'rare-ring' }, expiresWeek: 9 }]; expect(firstGift(s)).toBe(String(items.storage[0].item.id));
  const groups = giftGroups(s); expect(groups.map(group => group.label)).toEqual(['Inventory', 'Storage']); expect(groups[0].items.at(-1)).toEqual({ id: String(quartz.id), label: 'Rose Quartz · Rare' });
  expect(groups[1].items).toEqual([{ id: String(items.storage[0].item.id), label: expect.stringMatching(/ · Rare · Expires week 9$/) }]); expect(giftGroups(game())).toEqual([]); expect(firstGift(game())).toBe('');
});
it('C4_V12 the sheet says how her Lust moved this week and why she smells of desire', () => {
  const s = game(), npc = s.npcs[0], week = (lust: number, open: number) => { npc.life.lust = lust; npc.condition.lustOpen = open; return buildNpcSheetView(npc).lustWeek; };
  expect([week(46, 40), week(40, 46), week(46, 46)]).toEqual(['up 6 this week', 'down 6 this week', null]);
  const scent = () => npcBodyMapView(s, id(s))!.scent; npc.condition.pheromoneUntil = s.city.world.week; expect(scent()).toBe('Alluring: her Lust rose fast');
  npc.condition.perfume = { kind: 'rose', untilWeek: 5 }; expect(scent()).toBe('Alluring (Rose perfume, through week 5)'); npc.condition.perfume = null; npc.condition.parts.mouth.permanent = true; expect(scent()).toBe('Heavy');
});
it('C4_V13 the four new lines stand under the right NPC in Letters', () => {
  const s = game(), rows = (['takeOff', 'bored', 'pheromone', 'potion'] as const).map(line => ({ npcId: id(s), line, text: `text of ${line}` }));
  const letters = interactionReportGroups({ week: 1, interactions: { body: rows } } as never, s.npcs);
  expect(letters.find(group => group.npcId === id(s))!.lines).toEqual(expect.arrayContaining(rows.map(row => row.text)));
});
it('C4_V14 the Magic Book keeps the game refusal before asking for a skill', () => {
  const s = game('magic-book');
  expect(giveReason(choice(s, 'magic-book'), '')).toBe('Choose a skill first.');
  s.npcs[0].condition.bookWeek = s.city.world.week;
  expect(giveReason(choice(s, 'magic-book'), '')).toBe('She already read a book this week.');
  s.npcs[0].condition.bookWeek = null; s.city.phase = 'report';
  expect(giveReason(choice(s, 'magic-book'), '')).toBe('Read the report, then choose Plan next week.');
  s.city.phase = 'planning'; s.npcs[0].character.skills.combat = 100;
  expect(giveReason(choice(s, 'magic-book'), 'combat')).toBe('She cannot learn more of this skill.');
  expect(giveReason(choice(s, 'magic-book'), 'medical')).toBeNull();
});
it('C4_V15 a sold condom disappears from choices without selecting the next instance', () => {
  const s = game('condom', 'condom'), [sold, remaining] = s.city.society!.items.consumables;
  s.city.tiles.find(tile => tile.id === 'spec-1')!.building = { typeId: 'town-market', level: 1, workers: 0, enabled: true };
  const result = executeCharacterLifeCommand(s, { type: 'SELL_ITEM', expectedRevision: s.city.revision, itemId: sold.id });
  expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
  expect(condomChoices(result.next)).toEqual([{ value: '', label: 'No condom' }, { value: String(remaining.id), label: 'Condom (1)' }]);
  expect(condomChoices(result.next).some(row => row.value === String(sold.id))).toBe(false);
});
it('C4_V19 bought shelf rows stay Sold and remaining rows send their current game index', () => {
  let s = game(), shelf = drugShelfRows(s, 'slum-1'); const original = s.city.society!.items.drugShelf.map(row => ({ ...row }));
  expect(original).toHaveLength(4);
  for (const position of [2, 0, 3]) {
    const rows = drugGoods(s, 'slum-1', shelf).shelf!, row = rows[position], offerIndex = Number(row.fields.offerIndex), before = s.city.society!.items.drugShelf, money = s.player.purse.moneyMilli;
    expect(row.reason).toBeNull(); expect(before[offerIndex]).toEqual(original[position]);
    const result = executeCharacterLifeCommand(s, { type: row.type, expectedRevision: s.city.revision, ...row.fields });
    expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message); s = result.next;
    expect(s.player.purse.moneyMilli).toBe(money - original[position].priceMilli);
    expect(s.city.society!.items.drugShelf).toEqual(before.filter((_, index) => index !== offerIndex));
    shelf = drugShelfRows(s, 'slum-1', shelf, row.key);
    const after = drugGoods(s, 'slum-1', shelf).shelf!;
    expect(after.map(good => good.defId)).toEqual(original.map(offer => offer.defId)); expect(after[position].reason).toBe('Sold');
    expect(after[position].key).toBe(row.key);
    expect(after.filter(good => good.reason !== 'Sold').map(good => good.fields.offerIndex)).toEqual(s.city.society!.items.drugShelf.map((_, index) => index));
  }
  expect(drugGoods(s, 'slum-1', shelf).shelf!.map(row => row.reason)).toEqual(['Sold', null, 'Sold', 'Sold']);
  const another = structuredClone(s); another.city.society!.items.drugShelf = core.drawDrugShelf(777, another.city.world.week);
  const reread = drugShelfRows(another, 'slum-1', shelf); expect(reread.rows.every(row => !row.sold)).toBe(true);
  expect(drugGoods(another, 'slum-1', reread).shelf!.map(row => row.defId)).toEqual(another.city.society!.items.drugShelf.map(row => row.defId));
  const ended = executeCharacterLifeCommand(s, { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
  expect(ended.success).toBe(true); if (!ended.success) throw Error(ended.error.message);
  const nextWeek = drugShelfRows(ended.next, 'slum-1', shelf);
  expect(nextWeek.week).toBe(ended.next.city.world.week); expect(nextWeek.rows.every(row => !row.sold)).toBe(true);
  expect(nextWeek.rows.map(row => row.defId)).toEqual(ended.next.city.society!.items.drugShelf.map(row => row.defId));
});
it('C4_V20 held Money supplements rather than replaces the game refusal', () => {
  const s = game(); s.player.purse.moneyMilli = 4_000; s.player.purse.robbery = { id: `home-robbery-w${s.city.world.week}`, week: s.city.world.week, excessMilli: 4_000 };
  const good = drugGoods(s, 'slum-1').goods.find(row => row.defId === 'condom')!, raw = { type: good.type, expectedRevision: s.city.revision, ...good.fields }, refusal = giftAvailability(s, raw)!;
  expect(refusal.message).toBe('Not enough Money.'); expect(good.reason).toBe(refusal.message);
  expect(executeCharacterLifeCommand(s, raw)).toEqual({ success: false, error: refusal });
  const html = shopHtml(s), button = [...html.matchAll(/<button\b([^>]*)>(.*?)<\/button>/gs)].find(match => plainText(match[2]) === 'Buy Condom')!;
  expect(button).toBeDefined(); const described = button[1].match(/aria-describedby="([^"]+)"/)![1].split(' ');
  const description = described.map(key => plainText(html.match(new RegExp(`<p[^>]*id="${key}"[^>]*>(.*?)</p>`, 's'))![1])).join(' ');
  expect(description).toContain(refusal.message); expect(description).toContain('4 Money is held until the robbery is answered.');
});
it('C4_V21 sold shelf rows stay in their own world when another empty shelf is loaded', () => {
  const games = [42, 109].map(seed => {
    let s = town(seed); s.player.purse.moneyMilli = 100_000;
    s.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
    expect(s.city.world.week).toBe(1); expect(s.city.society!.items.drugShelf).toHaveLength(4);
    const original = s.city.society!.items.drugShelf.map(offer => offer.defId); let kept = drugShelfRows(s, 'slum-1');
    for (let count = 0; count < 4; count++) {
      const key = kept.rows.find(row => !row.sold)!.key;
      const result = executeCharacterLifeCommand(s, { type: 'BUY_SHELF', expectedRevision: s.city.revision, tileId: 'slum-1', offerIndex: 0 });
      expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message); s = result.next;
      kept = drugShelfRows(s, 'slum-1', kept, key);
    }
    expect(s.city.society!.items.drugShelf).toEqual([]); expect(kept.rows.map(row => row.defId)).toEqual(original);
    return { s, kept, original };
  }), [first, second] = games;
  expect(first.original).not.toEqual(second.original);
  expect(first.s.city.world.worldMetadata.worldSeed).not.toBe(second.s.city.world.worldMetadata.worldSeed);
  expect(drugGoods(first.s, 'slum-1', first.kept).shelf!.map(row => row.reason)).toEqual(['Sold', 'Sold', 'Sold', 'Sold']);
  expect(drugGoods(second.s, 'slum-1').shelf).toEqual([]);
  expect(drugGoods(second.s, 'slum-1', first.kept).shelf).toEqual([]);
  expect(drugShelfRows(second.s, 'slum-1', first.kept).rows).toEqual([]);
  expect(drugGoods(first.s, 'slum-1', first.kept).shelf!.map(row => row.reason)).toEqual(['Sold', 'Sold', 'Sold', 'Sold']);
});
