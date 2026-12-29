import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { compile } from 'svelte/compiler';
import { transpileModule, ModuleKind, ScriptTarget } from 'typescript';
import type { Component } from 'svelte';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { populate, stock, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import * as itemsView from '../items-view.js';
import * as purseView from '../purse-view.js';
import * as milliFormat from '../milli-format.js';

const nativeRequire = createRequire(import.meta.url), render = nativeRequire('svelte/server').render as typeof import('svelte/server').render;
function panel(): Component<Record<string, unknown>> {
  const { js } = compile(readFileSync(new URL('../PotionPanel.svelte', import.meta.url), 'utf8'), { filename: 'PotionPanel.svelte', generate: 'server' });
  const compiled = transpileModule(js.code, { compilerOptions: { module: ModuleKind.CommonJS, target: ScriptTarget.ES2022 } }), module = { exports: {} as { default: Component<Record<string, unknown>> } };
  const known: Record<string, unknown> = { '@haven/core': core, './items-view.js': itemsView, './purse-view.js': purseView, './milli-format.js': milliFormat, './lazy-panel.js': { WorkshopPanel: null }, './LazyPanel.svelte': { default: () => {} } };
  new Function('require', 'module', 'exports', compiled.outputText)((id: string) => known[id] ?? nativeRequire(id), module, module.exports);
  return module.exports.default;
}
const text = (html: string) => html.replace(/<!--.*?-->/gs, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
function shop(defIds: string[]) {
  const s = town(42); populate(s, ['estate-2']); s.player.purse.moneyMilli = 100_000; const { items } = s.city.society!;
  s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  items.consumables = defIds.map(defId => ({ id: items.nextItemId++, defId })); return s;
}
function sections(defIds: string[], held = false) {
  const s = shop(defIds); if (held) { s.player.purse.moneyMilli = 4_999; s.player.purse.robbery = { id: 'home-robbery-w1', week: 1, excessMilli: 4_000 }; }
  const html = render(panel(), { props: { session: s, state: s.city, npcs: s.npcs, tileId: 'slum-1', purse: s.player.purse, locked: false, managementError: null, oncommand: () => true } }).body;
  return Object.fromEntries([...html.matchAll(/<section aria-label="(Potion shop|Care for NPCs|Potion inventory|Care items)"[^>]*>(.*?)<\/section>/gs)].map(([, name, body]) => [name, { text: text(body), blocked: body.match(/<button[^>]*aria-disabled="true"[^>]*aria-describedby="potion-robbery-hold"/g)?.length ?? 0, buttons: [...body.matchAll(/<button\b[^>]*>(.*?)<\/button>/gs)].map(row => text(row[1])) }]));
}
it('D4_V01 names what each care item does', () => {
  expect([...itemsView.CARE_ITEMS, 'heal-potion-1', 'iron', 'toString'].map(itemsView.careLine)).toEqual(['One body part: wear −10', 'One body part: wear −20', 'One body part: wear −35, and clears permanent wear',
    'Scent Pleasant for 4 weeks', 'Scent Alluring for 4 weeks', null, null, null]);
});
it('D4_V02 sells care items apart from potions and offers the Player no Use for them', () => {
  const view = sections(['heal-potion-1', 'ointment-2', 'rose-perfume']);
  expect(view['Potion shop'].buttons).toEqual(['Buy Heal Potion I', 'Buy Heal Potion II', 'Buy Heal Potion III']);
  expect(view['Care for NPCs'].buttons).toEqual(['Buy Ointment I', 'Buy Ointment II', 'Buy Ointment III', 'Buy Fresh Perfume', 'Buy Rose Perfume']);
  expect(view['Care for NPCs'].text).toContain('Care for NPCs Ointment I One body part: wear −10 · 3 Money');
  expect(view['Potion inventory'].buttons).toEqual(['Use Heal Potion I']); expect(view['Potion inventory'].text).toContain('3 / 50'); expect(view['Potion inventory'].text).not.toMatch(/Ointment|Perfume/);
  expect(view['Care items'].buttons).toEqual([]); expect(view['Care items'].text).toContain('Ointment II One body part: wear −20'); expect(view['Care items'].text).toContain('Rose Perfume Scent Alluring for 4 weeks');
  expect(Object.keys(sections(['ointment-1']))).toEqual(['Potion shop', 'Care for NPCs', 'Care items']); expect(Object.keys(sections(['heal-potion-1']))).toEqual(['Potion shop', 'Care for NPCs', 'Potion inventory']);
  expect(view['Care for NPCs'].blocked).toBe(0); expect(sections([], true)['Care for NPCs'].blocked).toBe(5); // Money held by an open robbery
});
it('D4_V03 the workshop forecast leaves out a manager who is in surgery this week', () => {
  const s = shop([]), npc = s.npcs[0]; stock(s).gold = 1_000_000; npc.character.skills.medical = 85; (npc.postTileId = 'slum-1', Reflect.set(npc, 'postLead', npc.postTileId !== null), npc.postTileId); npc.life.working = true;
  const forecast = () => itemsView.workshopForecast(s.city, s.npcs, 'slum-1')!.capacity;
  expect(forecast()).toBe(3); npc.condition.surgeryWeek = s.city.world.week; expect(forecast()).toBe(1);
  s.city.world.week++; expect(forecast()).toBe(3);
});
