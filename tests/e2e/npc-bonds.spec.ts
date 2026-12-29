import { writeFile } from 'node:fs/promises';
import { auditBodyDateControls, auditNtrControls } from './npc-ntr.helpers.js';
import { expect, test, type Locator, type Page } from '@playwright/test';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { populate, stock, town } from '../../packages/simulation/src/__tests__/acquisition-fixture.js';
import { characterWindow, exportLife, go, importLife, keyActivate, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.ts';

type S = core.CharacterLifeSessionState;
const npc = (s: S, index = 0) => s.npcs[index];
const answers = ['accept', 'punish', 'use'] as const;
const secrets = ['spy', 'debtor', 'noble', 'thief'] as const;
const names = ['Rhea', 'Sela', 'Tamar', 'Nora', 'Una', 'Vera', 'Wren', 'Ylva'];
const effects = {
  spy: ['Trust +10', 'Fear +10 · Resentment +10', 'Money +4 · Resentment +5 · Mind +3'],
  debtor: ['Money −6 · Trust +15 · Affection +5', 'Fear +8 · Resentment +8', 'Obedience +15 · Resentment +5'],
  noble: ['Trust +10 · Respect +5', 'Fear +10 · Resentment +12', 'Money +8 · Resentment +10 · Mind +3'],
  thief: ['Trust +8', 'Fear +8 · Resentment +8 · Obedience +5', 'Money +3 · Mind +5'],
} as const;
const deltas: Record<core.SecretId, Record<core.SecretAnswer, { relationship?: Partial<core.WorldNpc['character']['relationshipToPlayer']>; mind?: number; obedience?: number; money?: number }>> = {
  spy: { accept: { relationship: { trust: 10 } }, punish: { relationship: { fear: 10, resentment: 10 } }, use: { relationship: { resentment: 5 }, mind: 3, money: 4000 } },
  debtor: { accept: { relationship: { trust: 15, affection: 5 }, money: -6000 }, punish: { relationship: { fear: 8, resentment: 8 } }, use: { relationship: { resentment: 5 }, obedience: 15 } },
  noble: { accept: { relationship: { trust: 10, respect: 5 } }, punish: { relationship: { fear: 10, resentment: 12 } }, use: { relationship: { resentment: 10 }, mind: 3, money: 8000 } },
  thief: { accept: { relationship: { trust: 8 } }, punish: { relationship: { fear: 8, resentment: 8 }, obedience: 5 }, use: { mind: 5, money: 3000 } },
};
function bytes(s: S) { const r = serializeCharacterLifeSave(s); expect(r.success, 'Fixture exports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); return r.text; }
function imported(s: S) { expect(core.isCharacterLifeSessionState(s)).toBe(true); const encoded = bytes(s), r = deserializeCharacterLifeSave(encoded); expect(r.success, 'Fixture imports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); expect(r.state).toStrictEqual(s); expect(bytes(r.state)).toBe(encoded); return r.state; }
function act(s: S, type: string, fields: Record<string, unknown> = {}) { const before = JSON.stringify(s), r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields }); expect(JSON.stringify(s)).toBe(before); expect(r.success, type + ' setup succeeds').toBe(true); if (!r.success) throw Error(r.error.message); return r; }
function fixture(count = 1): S {
  const s = town(42); populate(s, Array<string>(count).fill('estate-2'));
  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
  s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
  s.player.actions = { week: s.city.world.week, entries: [], pending: null }; s.player.road = { light: 0, dark: 0, trait: null };
  s.player.purse.moneyMilli = 10000; s.player.purse.robbery = null;
  s.npcs.forEach((n, i) => {
    n.character.name = names[i]; Object.assign(n.household, { status: 'servant', home: 'estate-2', room: null, role: null, training: null, notice: null, obedience: 40 });
    n.household.contract = { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    for (const key of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[key] = 50;
    for (const key of core.REQUIRED_EMOTIONS) n.character.emotions[key] = 0;
    Object.assign(n.character.needs, { intimacy: 100, recognition: 100 }); Object.assign(n.life, { mind: 50, stress: 20, working: true, lust: 0, arousal: 0 });
    n.life.history = { counters: {}, recent: [] }; (n.postTileId = null, Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId); n.interaction = core.createNpcInteraction();
    n.intent = null; n.arc = { stage: 0, stageWeek: s.city.world.week, road: null }; n.secret = null;
  }); s.bonds = []; return imported(s);
}
function cardFixture(id: core.SecretId = 'spy') { const s = fixture(); npc(s).secret = { id, sinceWeek: 1, revealed: true, answer: null }; return imported(s); }
function sheetFixture() {
  const s = fixture(6); npc(s).intent = { id: 'hobby', week: 7, hobby: 'music', factors: ['low Stress', 'a venue is open', 'high Arousal'] }; npc(s).arc = { stage: 1, stageWeek: 5, road: null };
  s.bonds = [[64, 0, false], [0, 61, false], [10, 0, false], [50, 60, false], [80, 0, true]].map(([closeness, rivalry, lovers], i) => ({ a: npc(s).character.id, b: npc(s, i + 1).character.id, closeness: closeness as number, rivalry: rivalry as number, lovers: lovers as boolean, since: 7 })).reverse();
  return imported(s);
}
const sheet = (page: Page) => characterWindow(page).getByTestId('npc-sheet');
const bonds = (page: Page) => sheet(page).getByRole('region', { name: 'Bonds for Rhea', exact: true });
const secretCard = (page: Page, name = 'Rhea') => sheet(page).getByRole('region', { name: 'Secret for ' + name, exact: true });
async function show(page: Page, id: string) { await selectPerson(page, id); await selectArea(page, 'Description'); await expect(sheet(page)).toBeVisible(); await expect(sheet(page).getByRole('tabpanel', { name: 'Profile', exact: true })).toBeVisible(); }
async function boot(page: Page, s: S) { await page.goto('/?mode=world-life'); await importLife(page, imported(s)); const baseline = await exportLife(page); expect(baseline).toStrictEqual(s); return baseline; }
async function open(page: Page, s: S, index = 0) { const baseline = await boot(page, s); await show(page, npc(baseline, index).character.id); return baseline; }
function intentLine(n: core.WorldNpc): string {
  const i = n.intent!; const prefix = { rest: 'Rested', hobby: i.hobby ? 'Pursued a hobby — ' + core.NPC_HOBBIES[i.hobby].name : 'Pursued a hobby', seekPlayer: 'Wanted you', socialise: 'Socialised', seekNpcPartner: 'Sought her NPC partner', seekMan: 'Sought a man in the city' }[i.id];
  return prefix + ': ' + i.factors.join(', ') + '.';
}
function reportFixture() {
  const s = fixture(8);
  for (const n of s.npcs) { n.character.relationshipToPlayer.familiarity = 0; n.household.obedience = 0; }
  npc(s).arc = { stage: 4, stageWeek: 4, road: 'light' }; npc(s).life.mind = 0; npc(s).character.relationshipToPlayer.affection = 100; npc(s).secret = { id: 'spy', sinceWeek: 1, revealed: false, answer: null };
  npc(s, 1).arc = { stage: 0, stageWeek: 8, road: null }; npc(s, 1).character.relationshipToPlayer.familiarity = 20;
  npc(s, 2).life.hobbies = ['reading', 'gardening']; npc(s, 3).life.hobbies = ['reading', 'gardening'];
  s.bonds = [{ a: npc(s, 2).character.id, b: npc(s, 3).character.id, closeness: 39, rivalry: 0, lovers: false, since: 1 }]; return imported(s);
}
function unaskedFixture() {
  const s = fixture(4); for (const n of s.npcs) {
    Object.assign(n.character.relationshipToPlayer, { familiarity: 0, affection: 100, attraction: 100, fear: 0, resentment: 0 }); n.household.obedience = 0;
    Object.assign(n.life, { stress: 0, arousal: 100, lust: 0, working: true }); Object.assign(n.character.needs, { intimacy: 0, recognition: 100 });
  } return imported(s);
}
async function home(page: Page) { await go(page, 'city'); await keyActivate(page, page.getByTestId('trial-tile-estate-2')); const region = page.getByRole('region', { name: 'Home residents', exact: true }); await expect(region).toBeVisible(); return region; }
async function measure(root: Locator) {
  return root.evaluate(element => {
    const rgb = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);
    const lum = (values: number[]) => values.slice(0, 3).map(c => c / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
    const contrast = (a: string, b: string) => { const values = [lum(rgb(a)), lum(rgb(b))].sort((x, y) => y - x); return (values[0] + 0.05) / (values[1] + 0.05); };
    const bg = (node: Element | null): string => { for (let p = node; p; p = p.parentElement) { const color = getComputedStyle(p).backgroundColor; if (rgb(color)[3] !== 0) return color; } return 'rgb(255,255,255)'; };
    const texts: { label: string; ratio: number }[] = [], walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement, label = node.textContent?.trim(); if (!parent || !label || parent.closest('[hidden],[aria-hidden="true"]')) continue;
      const range = document.createRange(); range.selectNodeContents(node); const rect = range.getBoundingClientRect(); if (rect.width && rect.height) texts.push({ label, ratio: contrast(getComputedStyle(parent).color, bg(parent)) });
    }
    const controls = [...element.querySelectorAll('button,select')].filter(n => n.getClientRects().length > 0).map(n => { const rect = n.getBoundingClientRect(), css = getComputedStyle(n); return { label: n.textContent, width: rect.width, height: rect.height, borderWidth: parseFloat(css.borderTopWidth), boundary: contrast(css.borderTopColor, bg(n.parentElement)) }; });
    const focused = document.activeElement!, css = getComputedStyle(focused), rect = focused.getBoundingClientRect();
    const outlineWidth = parseFloat(css.outlineWidth), outlineOffset = parseFloat(css.outlineOffset), grow = outlineWidth + outlineOffset;
    const button = { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
    const grown = { left: rect.left - grow, right: rect.right + grow, top: rect.top - grow, bottom: rect.bottom + grow };
    const viewport = { left: 0, right: innerWidth, top: 0, bottom: innerHeight };
    const ancestors = [];
    for (let ancestor = focused.parentElement; ancestor; ancestor = ancestor.parentElement) {
      const style = getComputedStyle(ancestor), overflowX = style.overflowX, overflowY = style.overflowY;
      const clipsX = /^(auto|scroll|overlay|hidden|clip)$/.test(overflowX), clipsY = /^(auto|scroll|overlay|hidden|clip)$/.test(overflowY);
      if (!clipsX && !clipsY) continue;
      const bounds = ancestor.getBoundingClientRect(), left = bounds.left + ancestor.clientLeft, top = bounds.top + ancestor.clientTop;
      const client = { left, right: left + ancestor.clientWidth, top, bottom: top + ancestor.clientHeight };
      ancestors.push({ tag: ancestor.tagName, id: ancestor.id, role: ancestor.getAttribute('role'), overflowX, overflowY,
        scrolling: /^(auto|scroll|overlay)$/.test(overflowX) || /^(auto|scroll|overlay)$/.test(overflowY), clipsX, clipsY,
        client, clientLeft: ancestor.clientLeft, clientTop: ancestor.clientTop, clientWidth: ancestor.clientWidth, clientHeight: ancestor.clientHeight,
        scrollWidth: ancestor.scrollWidth, scrollHeight: ancestor.scrollHeight, scrollLeft: ancestor.scrollLeft, scrollTop: ancestor.scrollTop,
        insideX: !clipsX || (grown.left >= client.left && grown.right <= client.right), insideY: !clipsY || (grown.top >= client.top && grown.bottom <= client.bottom) });
    }
    return { texts, controls, overflow: document.documentElement.scrollWidth > innerWidth,
      focus: { label: focused.textContent, hidden: !!focused.closest('[hidden],[aria-hidden="true"]'), outline: outlineWidth, outlineOffset, grow, button, grown, viewport, ancestors,
        contrast: contrast(css.outlineColor, bg(focused.parentElement)), insideViewport: grown.left >= viewport.left && grown.right <= viewport.right && grown.top >= viewport.top && grown.bottom <= viewport.bottom,
        insideAncestors: ancestors.every(ancestor => ancestor.insideX && ancestor.insideY) }, width: element.clientWidth, scroll: element.scrollWidth };
  });
}
async function audit(page: Page, root: Locator, recorded?: Awaited<ReturnType<typeof measure>>[]) {
  const m = await measure(root); recorded?.push(m); expect(m.overflow).toBe(false); expect(m.scroll).toBeLessThanOrEqual(m.width);
  expect(m.focus.hidden).toBe(false); expect(m.focus.insideViewport).toBe(true); expect(m.focus.outline).toBeGreaterThanOrEqual(3); expect(m.focus.contrast).toBeGreaterThanOrEqual(3);
  expect(Number.isFinite(m.focus.outline)).toBe(true); expect(Number.isFinite(m.focus.outlineOffset)).toBe(true); expect(m.focus.insideAncestors).toBe(true);
  for (const ancestor of m.focus.ancestors) { expect(ancestor.insideX, ancestor.tag + '#' + ancestor.id + ' x').toBe(true); expect(ancestor.insideY, ancestor.tag + '#' + ancestor.id + ' y').toBe(true); }
  for (const t of m.texts) expect(t.ratio, t.label).toBeGreaterThanOrEqual(4.5);
  for (const c of m.controls) { expect(c.width, c.label ?? '').toBeGreaterThanOrEqual(44); expect(c.height, c.label ?? '').toBeGreaterThanOrEqual(44); expect(c.borderWidth).toBeGreaterThan(0); expect(c.boundary).toBeGreaterThanOrEqual(3); } return m;
}

for (const width of [1280, 1600]) test.describe('NPC bonds at ' + width + 'px', () => {
  test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
  test('shows the stored intent and next arc gate without changing the sheet tabs at ' + width + 'px', async ({ page }) => { // E01
    const s = await open(page, sheetFixture()); expect(await bonds(page).count()).toBe(1);
    await expect(bonds(page).getByText('This week: Hobby — Music', { exact: true })).toBeVisible();
    await expect(bonds(page).locator('[data-intent-factors] li')).toHaveText(['low Stress', 'a venue is open', 'high Arousal']);
    await expect(bonds(page).getByText('Bond arc: Retainer — Stranger (1/5) · Road: None', { exact: true })).toBeVisible();
    await expect(bonds(page).getByText('Next: trust 30 or obedience 40; 1 more week', { exact: true })).toBeVisible();
    await expect(sheet(page).getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'Relationship', 'Body', 'History']); expect(await exportLife(page)).toStrictEqual(s);
  });
  test('shows all five bond bands with exact numbers and id order at ' + width + 'px', async ({ page }) => { // E02
    const s = await open(page, sheetFixture()), rows = bonds(page).locator('[data-npc-bond]'); expect(await rows.count()).toBe(5);
    await expect(rows).toHaveText(['Sela — Close friend · Closeness 64 · Rivalry 0', 'Tamar — Rival · Closeness 0 · Rivalry 61', 'Nora — Acquaintance · Closeness 10 · Rivalry 0', 'Una — Friend and rival · Closeness 50 · Rivalry 60', 'Vera — Lover · Closeness 80 · Rivalry 0']); expect(await exportLife(page)).toStrictEqual(s);
  });
  test('keeps an unrevealed secret absent from sheet and Homes at ' + width + 'px', async ({ page }) => { // E03 control
    for (const id of secrets) {
      const input = cardFixture(id); npc(input).secret!.revealed = false; const s = await open(page, imported(input));
      await expect(secretCard(page)).toHaveCount(0); await expect(sheet(page).getByText(core.NPC_BONDS.secrets.reveal[id], { exact: true })).toHaveCount(0);
      for (const name of ['Accept', 'Punish', 'Use']) await expect(sheet(page).getByRole('button', { name, exact: true })).toHaveCount(0);
      const residents = await home(page); await expect(residents.getByText('Secret unanswered', { exact: true })).toHaveCount(0); expect(await exportLife(page)).toStrictEqual(s);
    }
  });
  for (const id of secrets) for (const answer of answers) test('answers ' + id + ' with ' + answer + ' once through the command boundary at ' + width + 'px', async ({ page }) => { // E04 x12
    const s = await open(page, cardFixture(id)), card = secretCard(page); expect(await card.count()).toBe(1);
    await expect(card.getByRole('heading', { name: 'Secret revealed', exact: true })).toBeVisible(); await expect(card.getByText(core.NPC_BONDS.secrets.reveal[id], { exact: true })).toBeVisible();
    await expect(card.getByRole('button')).toHaveText(['Accept', 'Punish', 'Use']); for (const effect of effects[id]) await expect(card.getByText(effect, { exact: true })).toBeVisible();
    const expected = act(s, 'ANSWER_SECRET', { npcId: npc(s).character.id, answer }).next, delta = deltas[id][answer];
    const relationship = { ...npc(s).character.relationshipToPlayer }; for (const [key, amount] of Object.entries(delta.relationship ?? {}) as [keyof typeof relationship, number][]) relationship[key] += amount;
    expect(npc(expected).character.relationshipToPlayer).toStrictEqual(relationship); expect(npc(expected).life.mind).toBe(50 + (delta.mind ?? 0)); expect(npc(expected).household.obedience).toBe(40 + (delta.obedience ?? 0)); expect(expected.player.purse.moneyMilli).toBe(10000 + (delta.money ?? 0));
    expect(npc(expected).life.history.counters).toStrictEqual({ ...npc(s).life.history.counters, ['secret.' + answer]: 1 }); expect(expected.city.revision).toBe(s.city.revision + 1); expect(expected.player.actions).toStrictEqual(s.player.actions);
    const name = { accept: 'Accept', punish: 'Punish', use: 'Use' }[answer]; await keyActivate(page, card.getByRole('button', { name, exact: true }));
    const sentence = 'Secret: ' + id + ' — you ' + { accept: 'accepted it', punish: 'punished her', use: 'used it' }[answer] + '.';
    const status = card.getByRole('status'); await expect(status).toHaveText(sentence); await expect(status).toBeFocused(); await expect(card.getByRole('button')).toHaveCount(0);
    await page.keyboard.press('Enter'); const after = await exportLife(page); expect(after).toStrictEqual(expected); expect(npc(after).secret).toStrictEqual({ id, sinceWeek: 1, revealed: true, answer });
    const beforeSecond = bytes(after); expect(executeCharacterLifeCommand(after, { type: 'ANSWER_SECRET', expectedRevision: after.city.revision, npcId: npc(after).character.id, answer })).toStrictEqual({ success: false, error: { code: 'ALREADY_ANSWERED', message: 'This secret has already been answered.' } }); expect(bytes(after)).toBe(beforeSecond);
  });
  test('keeps debtor Accept discoverable while Money cannot pay at ' + width + 'px', async ({ page }) => { // E05
    const input = cardFixture('debtor'); input.player.purse.moneyMilli = 0; let s = await open(page, imported(input)); const card = secretCard(page); expect(await card.count()).toBe(1);
    const accept = card.getByRole('button', { name: 'Accept', exact: true }); await expect(accept).toHaveAttribute('aria-disabled', 'true'); expect(await accept.evaluate(node => (node as HTMLButtonElement).disabled)).toBe(false); await expect(accept).toHaveAccessibleDescription('Not enough Money');
    for (const name of ['Punish', 'Use']) await expect(card.getByRole('button', { name, exact: true })).toHaveAttribute('aria-disabled', 'false');
    for (const trigger of ['Enter', 'Space', 'click']) {
      await tabTo(page, accept); await expect(accept).toBeFocused(); if (trigger === 'click') await accept.click({ force: true }); else await page.keyboard.press(trigger);
      expect(await exportLife(page)).toStrictEqual(s); await show(page, npc(s).character.id);
    }
    const affordable = structuredClone(s); affordable.player.purse.moneyMilli = 6000; await importLife(page, affordable); const reloaded = await exportLife(page);
    expect(reloaded).toStrictEqual({ ...affordable, city: { ...affordable.city, revision: affordable.city.revision + 1 } }); s = reloaded; await show(page, npc(s).character.id);
    await expect(accept).toHaveAttribute('aria-disabled', 'false'); const expected = act(s, 'ANSWER_SECRET', { npcId: npc(s).character.id, answer: 'accept' }).next;
    expect(expected.player.purse.moneyMilli).toBe(0); expect(npc(expected).character.relationshipToPlayer.trust).toBe(65); expect(npc(expected).character.relationshipToPlayer.affection).toBe(55);
    await keyActivate(page, accept); expect(await exportLife(page)).toStrictEqual(expected);
  });
  test('marks only a revealed unanswered secret in Homes and refreshes after answering at ' + width + 'px', async ({ page }) => { // E06
    const input = fixture(3); npc(input).secret = { id: 'spy', sinceWeek: 1, revealed: false, answer: null }; npc(input, 1).secret = { id: 'debtor', sinceWeek: 1, revealed: true, answer: null }; npc(input, 2).secret = { id: 'thief', sinceWeek: 1, revealed: true, answer: 'use' };
    const s = await boot(page, imported(input)), residents = await home(page); await expect(residents.getByRole('listitem')).toHaveCount(3);
    const marker = residents.getByText('Secret unanswered', { exact: true }); expect(await marker.count()).toBe(1);
    const sela = residents.getByRole('listitem').filter({ has: page.getByText('Sela', { exact: true }) }); await expect(sela.getByText('Secret unanswered', { exact: true })).toBeVisible(); await expect(marker.locator('..').locator('[aria-hidden="true"]')).toHaveCount(1);
    await expect(residents.locator('li > strong')).toHaveText(['Rhea', 'Sela', 'Tamar']); await show(page, npc(s, 1).character.id);
    const expected = act(s, 'ANSWER_SECRET', { npcId: npc(s, 1).character.id, answer: 'use' }).next; await keyActivate(page, secretCard(page, 'Sela').getByRole('button', { name: 'Use', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
    const afterHome = await home(page); await expect(afterHome.getByText('Secret unanswered', { exact: true })).toHaveCount(0); await expect(afterHome.getByRole('listitem')).toHaveCount(3); expect(await exportLife(page)).toStrictEqual(expected);
  });
  test('shows the stored lord trait tier benefits downsides and road counts at ' + width + 'px', async ({ page }) => { // E07
    let baseline = await boot(page, fixture()); await selectPerson(page, 'player'); let panel = await selectArea(page, 'Description'); const region = panel.getByRole('region', { name: 'Lord road', exact: true }); expect(await region.count()).toBe(1);
    await expect(region.locator('p')).toHaveText(['Lord trait: None', 'Road completions: Light 0 · Dark 0.']);
    const identity = { dt: await panel.locator('[data-character-identity] dt').allTextContents(), dd: await panel.locator('[data-character-identity] dd').allTextContents() }; expect(await exportLife(page)).toStrictEqual(baseline);
    for (const [road, tier, benefit, downside] of [
      ['light', 1, 'New NPCs: Trust +5 · Affection +5.', 'Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +2.'],
      ['light', 3, 'New NPCs: Trust +15 · Affection +15. Neglect rises on even weeks only.', 'Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +6.'],
      ['dark', 1, 'Slaves: Consent +5 · Obedience +1/week.', 'Jealousy gain +50%. Praise Respect and Gift Affection −10%.'],
      ['dark', 3, 'Slaves: Consent +15 · Obedience +3/week.', 'Jealousy gain +150%. Praise Respect and Gift Affection −30%.'],
    ] as const) {
      const incoming = fixture(); incoming.city.revision = baseline.city.revision; incoming.player.road = { light: road === 'light' ? tier : 0, dark: road === 'dark' ? tier : 0, trait: { road, tier } };
      await importLife(page, imported(incoming)); baseline = await exportLife(page); expect(baseline).toStrictEqual({ ...incoming, city: { ...incoming.city, revision: incoming.city.revision + 1 } });
      await selectPerson(page, 'player'); panel = await selectArea(page, 'Description');
      await expect(region.locator('p')).toHaveText(['Lord trait: ' + (road === 'light' ? 'Beloved Lord' : 'Feared Master'), 'Tier ' + tier, benefit, downside, 'Road completions: Light ' + incoming.player.road.light + ' · Dark ' + incoming.player.road.dark + '.']);
      expect({ dt: await panel.locator('[data-character-identity] dt').allTextContents(), dd: await panel.locator('[data-character-identity] dd').allTextContents() }).toStrictEqual(identity); expect(await exportLife(page)).toStrictEqual(baseline);
    }
    await show(page, npc(baseline).character.id); await expect(characterWindow(page).getByRole('region', { name: 'Lord road', exact: true })).toHaveCount(0); expect(await exportLife(page)).toStrictEqual(baseline);
  });
  test('groups new arc band and secret events with the closing intents at ' + width + 'px', async ({ page }) => { // E08a
    const s = await boot(page, reportFixture()), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week }); expect(core.isLiveCharacterLifeSessionState(ended.next)).toBe(true);
    const interactions = ended.report!.interactions!;
    expect(interactions.arcs).toStrictEqual([{ npcId: npc(s).character.id, stage: 5, road: 'light' }, { npcId: npc(s, 1).character.id, stage: 1, road: null }]);
    expect(interactions.bonds).toStrictEqual([{ a: npc(s, 2).character.id, b: npc(s, 3).character.id, kind: 'friend' }]); expect(interactions.secrets).toStrictEqual([npc(s).character.id]); expect(interactions.trait).toStrictEqual({ road: 'light', tier: 1 });
    await keyActivate(page, page.getByTestId('life-end-week')); const reportRegion = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(reportRegion.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
    const section = reportRegion.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]'); expect(await rows.count()).toBe(8);
    await expect(section.getByRole('heading', { level: 4 })).toHaveText(names); expect(await rows.evaluateAll(nodes => nodes.map(node => node.getAttribute('data-npc-id')))).toStrictEqual(s.npcs.map(n => n.character.id).sort());
    expect(interactions.ntr!.filter(row => row.npcId === npc(s, 4).character.id)).toStrictEqual([{ npcId: npc(s, 4).character.id, line: 'warning', text: "Someone keeps lingering near Una at the Retainers' Hall." }]);
    const prefixes = [['Retainer — now Sworn.', 'was a spy for a rival house.'], ['Retainer — now Stranger.'], ['Nora — now Friend.'], ['Tamar — now Friend.'], ["Someone keeps lingering near Una at the Retainers' Hall."], [], [], []];
    for (let i = 0; i < 8; i++) { const closing = ended.next.npcs.find(n => n.character.id === npc(s, i).character.id)!; expect(closing.intent!.week).toBe(ended.report!.week + 1); await expect(rows.nth(i).getByRole('listitem')).toHaveText([...prefixes[i], intentLine(closing)]); }
    await expect(section.getByText('Lord trait: Beloved Lord — Tier 1.', { exact: true })).toBeVisible(); await expect(rows.getByText('Lord trait: Beloved Lord — Tier 1.', { exact: true })).toHaveCount(0);
    const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
  });
  test('distinguishes requests from the NPC who wanted you but did not ask at ' + width + 'px', async ({ page }) => { // E08b
    const s = await boot(page, unaskedFixture()), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week }); const ids = s.npcs.map(n => n.character.id).sort();
    expect(ended.report!.interactions!.requests).toStrictEqual(ids.slice(0, 3)); expect(ended.report!.interactions!.unasked).toStrictEqual([ids[3]]);
    for (const n of ended.next.npcs) expect(n.intent).toStrictEqual({ id: 'seekPlayer', week: ended.next.city.world.week, hobby: null, factors: ['high Arousal', 'fond of you', 'longs for closeness'] });
    await keyActivate(page, page.getByTestId('life-end-week')); const region = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(region.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
    const section = region.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]'); expect(await rows.count()).toBe(4);
    await expect(section.getByRole('heading', { level: 4 })).toHaveText(names.slice(0, 4));
    for (let i = 0; i < 4; i++) await expect(rows.nth(i).getByRole('listitem')).toHaveText([i < 3 ? 'Request made' : 'Wanted you; did not ask.', 'Wanted you: high Arousal, fond of you, longs for closeness.']);
    const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
  });
  test('keeps departed NPC names and action order after Release and Sell at ' + width + 'px', async ({ page }) => { // E08c
    let input = act(fixture(), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
    const fixtureId = npc(input).character.id;
    input = act(input, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-1' }).next;
    const firstBuy = input.npcs[input.npcs.length - 1];
    const released = { id: firstBuy.character.id, name: firstBuy.character.name };
    input = act(input, 'BUY_NPC', { source: 'slave-market', slot: 1, homeTileId: 'estate-1' }).next;
    const bought = input.npcs[input.npcs.length - 1];
    const sold = { id: bought.character.id, name: bought.character.name };
    input = act(input, 'NPC_ACTION', { npcId: released.id, action: 'talk' }).next;
    input = act(input, 'RELEASE_NPC', { npcId: released.id }).next;
    input = act(input, 'NPC_ACTION', { npcId: sold.id, action: 'talk' }).next;
    input = act(input, 'SELL_NPC', { npcId: sold.id }).next;
    const s = await boot(page, imported(input)), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week });
    expect(ended.report!.interactions!.actions).toStrictEqual([{ npcId: released.id, action: 'talk', outcome: 'done' }, { npcId: sold.id, action: 'talk', outcome: 'done' }]);
    expect(ended.next.npcs.map(n => n.character.id)).toStrictEqual([fixtureId]);
    await keyActivate(page, page.getByTestId('life-end-week')); const region = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(region.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
    const section = region.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]');
    const departed = [released, sold].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    const closing = ended.next.npcs.filter(n => n.intent?.week === ended.report!.week + 1);
    const expectedRows = [...departed, ...closing.map(n => ({ id: n.character.id, name: n.character.name }))].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    await expect(section.getByRole('heading', { level: 4 })).toHaveText(expectedRows.map(n => n.name));
    expect(await rows.evaluateAll(nodes => nodes.map(node => node.getAttribute('data-npc-id')))).toStrictEqual(expectedRows.map(n => n.id));
    for (const n of departed) await expect(section.locator('[data-npc-id="' + n.id + '"]').getByRole('listitem')).toHaveText(['Talk · Done']);
    for (const n of closing) await expect(section.locator('[data-npc-id="' + n.character.id + '"]').getByRole('listitem')).toHaveText([intentLine(n)]);
    const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
  });
  test('keeps every secret choice visible with measured keyboard contrast at ' + width + 'px', async ({ page }, info) => { // E09
    const timingStart = performance.now();
    const input = sheetFixture(); npc(input).secret = { id: 'spy', sinceWeek: 1, revealed: true, answer: null }; const s = await open(page, imported(input)), card = secretCard(page); expect(await card.count()).toBe(1);
    await expect(card.getByRole('button')).toHaveText(['Accept', 'Punish', 'Use']); for (const effect of effects.spy) await expect(card.getByText(effect, { exact: true })).toBeVisible();
    const metrics: Awaited<ReturnType<typeof measure>>[] = [];
    try {
      for (const name of ['Accept', 'Punish', 'Use']) { await tabTo(page, card.getByRole('button', { name, exact: true })); await audit(page, sheet(page), metrics); }
      await auditNtrControls(page, async root => { await audit(page, root, metrics); });
      await auditBodyDateControls(page, async root => { await audit(page, root, metrics); });
      await boot(page, s); await show(page, npc(s).character.id);
    } finally {
      const metricsPath = info.outputPath('npc-bonds-accessibility-' + width + '.json'); await writeFile(metricsPath, JSON.stringify(metrics, null, 2) + '\n'); await info.attach('accessibility', { path: metricsPath, contentType: 'application/json' });
    }
    if (width === 1280) { for (const [name, target] of [['sheet', sheet(page)], ['secret', card]] as const) { const path = info.outputPath('npc-bonds-' + name + '-1280.png'); await target.screenshot({ path, animations: 'disabled' }); await info.attach(name, { path, contentType: 'image/png' }); } }
    expect(await exportLife(page)).toStrictEqual(s);
    await writeFile(info.outputPath('npc-bonds-e09-timing-' + width + '.json'), JSON.stringify({ width, milliseconds: performance.now() - timingStart, timeout: info.timeout }, null, 2) + '\n');
  });
  test('keeps focus where the player moved it while the NPC sheet loads at ' + width + 'px', async ({ page }) => { // E11 control
    const s = await boot(page, fixture()); let release!: () => void, requested!: () => void; const held = new Promise<void>(resolve => { release = resolve; }), request = new Promise<void>(resolve => { requested = resolve; });
    await page.route('**/assets/NpcSheet-*.js', async route => { requested(); await held; await route.continue(); });
    try {
      await selectPerson(page, npc(s).character.id); await selectArea(page, 'Description'); await request;
      const control = page.getByTestId('character-player'); await tabTo(page, control); await expect(control).toBeFocused(); release(); await expect(sheet(page)).toBeVisible(); await expect(control).toBeFocused(); expect(await exportLife(page)).toStrictEqual(s);
    } finally { release(); }
  });
});

for (const width of [320, 375]) test('reflows bonds secret and lord trait at ' + width + 'px', async ({ page }, info) => { // E10
  await page.setViewportSize({ width, height: 812 }); const input = sheetFixture(); npc(input).secret = { id: 'debtor', sinceWeek: 1, revealed: true, answer: null }; input.player.purse.moneyMilli = 0;
  input.player.road = { light: 0, dark: 3, trait: { road: 'dark', tier: 3 } }; const s = await open(page, imported(input)); expect(await bonds(page).count()).toBe(1);
  await expect(bonds(page).locator('[data-npc-bond]')).toHaveCount(5); const card = secretCard(page); await expect(card.getByRole('button')).toHaveText(['Accept', 'Punish', 'Use']); await expect(card.getByRole('button', { name: 'Accept', exact: true })).toHaveAccessibleDescription('Not enough Money');
  const metrics = []; for (const name of ['Accept', 'Punish', 'Use']) { await tabTo(page, card.getByRole('button', { name, exact: true })); metrics.push(await audit(page, sheet(page))); }
  await selectPerson(page, 'player'); const profile = await selectArea(page, 'Description'), road = profile.getByRole('region', { name: 'Lord road', exact: true }); await expect(road).toBeVisible();
  await expect(road.getByText('Jealousy gain +150%. Praise Respect and Gift Affection −30%.', { exact: true })).toBeVisible(); const size = await road.evaluate(node => ({ width: node.clientWidth, scroll: node.scrollWidth, document: document.documentElement.scrollWidth, viewport: innerWidth })); expect(size.scroll).toBeLessThanOrEqual(size.width); expect(size.document).toBeLessThanOrEqual(size.viewport);
  const path = info.outputPath('npc-bonds-reflow-' + width + '.json'); await writeFile(path, JSON.stringify({ metrics, size }, null, 2) + '\n'); await info.attach('reflow', { path, contentType: 'application/json' }); expect(await exportLife(page)).toStrictEqual(s);
});
