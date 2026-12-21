import { expect, type Locator, type Page, type TestInfo } from '@playwright/test';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { writeFile } from 'node:fs/promises';
import { populate, stock, town } from '../../packages/simulation/src/__tests__/acquisition-fixture.js';
import { characterWindow, exportLife, go, importLife, keyActivate, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.js';

export type NtrSession = core.CharacterLifeSessionState;
export const ntrSheet = (page: Page) => characterWindow(page).getByTestId('npc-sheet');
export const relationship = (page: Page) => ntrSheet(page).getByRole('tabpanel', { name: 'Relationship', exact: true });
export const boundaryTable = (page: Page) => relationship(page).getByRole('table', { name: 'Boundaries for Rhea', exact: true });
export function ntrCodec(s: NtrSession): NtrSession {
  expect(core.isLiveCharacterLifeSessionState(s), 'E4A fixture live-state precondition').toBe(true);
  const encoded = serializeCharacterLifeSave(s); expect(encoded.success, 'E4A codec export precondition').toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  const decoded = deserializeCharacterLifeSave(encoded.text); expect(decoded.success, 'E4A codec import precondition').toBe(true);
  if (!decoded.success) throw Error(decoded.error.message);
  expect(decoded.state).toStrictEqual(s); const again = serializeCharacterLifeSave(decoded.state);
  expect(again.success ? again.text : null).toBe(encoded.text); return decoded.state;
}
export function ntrAct(s: NtrSession, type: string, fields: Record<string, unknown> = {}) {
  const before = JSON.stringify(s), r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
  expect(JSON.stringify(s), 'Dispatcher preserves the source checkpoint').toBe(before);
  expect(r.success, type + ' fixture command precondition' + (r.success ? '' : ': ' + r.error.code)).toBe(true);
  if (!r.success) throw Error(r.error.message); return r;
}
export function ntrFixture(): NtrSession {
  const s = town(42); populate(s, ['estate-2']);
  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
  s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
  s.player.actions = { week: s.city.world.week, entries: [], pending: null };
  s.player.road = { light: 0, dark: 0, trait: null }; s.player.purse.robbery = null; s.player.purse.moneyMilli = 10000;
  const n = s.npcs[0]; n.character.name = 'Rhea';
  for (const k of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[k] = 80;
  for (const k of core.REQUIRED_EMOTIONS) n.character.emotions[k] = 0;
  Object.assign(n.character.needs, { intimacy: 100, recognition: 100 });
  Object.assign(n.household, { status: 'servant', home: 'estate-2', room: null, role: null, training: null, notice: null, obedience: 40 });
  n.household.contract = { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
  n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
  Object.assign(n.life, { mind: 80, stress: 20, working: true, lust: 0, arousal: 0 });
  n.life.history = { counters: {}, recent: [] }; n.postTileId = null;
  n.interaction = core.createNpcInteraction(); n.intent = null; n.arc = { stage: 0, stageWeek: 1, road: null }; n.secret = null;
  n.ntr = { ...core.emptyNtr(), regulars: [{ id: 'r1', name: 'Aldric', socialClass: 'makers' },
    { id: 'r2', name: 'Bram', socialClass: 'free' }, { id: 'r3', name: 'Corwin', socialClass: 'merchants' }],
    lanes: [{ id: 'strangers', live: 25, core: 10 }, { id: 'r1', live: 75, core: 50 }, { id: 'r2', live: 50, core: 25 }, { id: 'r3', live: 25, core: 5 }],
    sharing: { live: 50, core: 25 }, discovered: ['strangers', 'r1'], lastTier: 'corrupted',
    planned: { week: s.player.actions.week, kind: 'encounter', laneId: 'r1', venue: 'slum', part: 'mouth', absent: true },
    confrontations: [{ id: 'prior-card', laneId: 'r1', kind: 'encounter', week: 1 }] };
  expect(n.character.gender).toBe('female'); expect(n.character.age).toBeGreaterThanOrEqual(18);
  expect(s.city.phase).toBe('planning'); expect(s.city.society!.pendingCard).toBeNull();
  expect(s.city.tiles.find(t => t.id === 'estate-2')!.building!.typeId).toBe('retainers-hall');
  expect(core.actionPointsLeft(s)).toBe(5); expect(s.player.actions.pending).toBeNull();
  expect(n.ntr.planned!.week).toBe(s.player.actions.week); expect(core.isPublic(n)).toBe(true);
  return ntrCodec(s);
}
export async function openNtr(page: Page, s = ntrFixture()) {
  await page.goto('/?mode=world-life'); await importLife(page, ntrCodec(s));
  expect(await exportLife(page)).toStrictEqual(s);
  await selectPerson(page, s.npcs[0].character.id); await selectArea(page, 'Description');
  await expect(ntrSheet(page)).toBeVisible(); return s;
}
export async function openRelationship(page: Page) {
  const tab = ntrSheet(page).getByRole('tab', { name: 'Relationship', exact: true });
  await expect(tab, 'E4A_TARGET: Relationship tab is available').toBeVisible();
  await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true }));
  await page.keyboard.press('Home');
  for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowRight');
  await expect(tab).toBeFocused(); await page.keyboard.press('Enter');
  await expect(tab).toHaveAttribute('aria-selected', 'true'); await expect(relationship(page)).toBeVisible();
  return relationship(page);
}
export async function ntrScreenshot(page: Page, info: TestInfo, width: number, name: string) {
  if (width !== 1280) return;
  const file = info.outputPath('npc-ntr-' + name + '-1280.png');
  await relationship(page).screenshot({ path: file, animations: 'disabled' });
  await info.attach(name, { path: file, contentType: 'image/png' });
}
export async function auditNtrControls(page: Page, inspect: (root: Locator) => Promise<void>) {
  const s = await openNtr(page); await openRelationship(page);
  await expect(ntrSheet(page).getByRole('tab', { name: 'Relationship', exact: true })).toBeFocused();
  await inspect(ntrSheet(page));
  for (const name of ['Intervene (1 action)', 'Peek (1 action)', 'Plead', 'Allow from now', 'Boundaries', 'Let her go']) {
    await tabTo(page, relationship(page).getByRole('button', { name, exact: true })); await inspect(ntrSheet(page));
  }
  await keyActivate(page, relationship(page).getByRole('button', { name: 'Boundaries', exact: true }));
  const table = boundaryTable(page); await expect(table.getByRole('button')).toHaveCount(8);
  for (const button of await table.getByRole('button').all()) { await tabTo(page, button); await inspect(ntrSheet(page)); }
  const back = relationship(page).getByRole('button', { name: 'Back to Relationship', exact: true });
  await tabTo(page, back); await expect(back).toBeFocused(); await inspect(ntrSheet(page));
  await keyActivate(page, back);
  const opener = relationship(page).getByRole('button', { name: 'Let her go', exact: true });
  await keyActivate(page, opener);
  const dialog = page.getByRole('dialog', { name: 'Let her go?', exact: true });
  await expect(dialog).toBeVisible();
  for (const name of ['Cancel', 'Confirm let go']) { await tabTo(page, dialog.getByRole('button', { name, exact: true })); await inspect(dialog); }
  await page.keyboard.press('Escape'); await expect(dialog).toBeHidden(); await expect(opener).toBeFocused();
  expect(await exportLife(page)).toStrictEqual(s);
  const input = ntrFixture();
  input.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: input.npcs[0].character.id, action: 'talk' as const, outcome: 'done' as const }));
  input.npcs[0].household.notice = 'request';
  const blocked = ntrCodec(input);
  await openNtr(page, blocked); await openRelationship(page);
  await expect(ntrSheet(page).getByRole('tab', { name: 'Relationship', exact: true })).toBeFocused();
  await inspect(ntrSheet(page));
  const blockedReasons: Record<string, string> = {
    'Intervene (1 action)': 'No action points remain this week.',
    'Peek (1 action)': 'No action points remain this week.',
    'Allow from now': 'Answer the pending refusal or notice first.',
    'Boundaries': 'Answer the pending refusal or notice first.',
  };
  for (const name of ['Intervene (1 action)', 'Peek (1 action)', 'Plead', 'Allow from now', 'Boundaries', 'Let her go']) {
    const button = relationship(page).getByRole('button', { name, exact: true });
    await expect(button).toHaveAttribute('aria-disabled', blockedReasons[name] ? 'true' : 'false');
    if (blockedReasons[name]) await expect(button).toHaveAccessibleDescription(blockedReasons[name]);
    await tabTo(page, button); await inspect(ntrSheet(page));
  }
  expect(await exportLife(page)).toStrictEqual(blocked);
}
export async function ntrMetrics(page: Page, root: Locator, info: TestInfo) {
  const value = await root.evaluate(element => {
    const focused = document.activeElement!, rect = focused.getBoundingClientRect(), css = getComputedStyle(focused);
    return { width: innerWidth, document: document.documentElement.scrollWidth, scroll: element.scrollWidth, client: element.clientWidth,
      outline: parseFloat(css.outlineWidth), offset: parseFloat(css.outlineOffset),
      hidden: !!focused.closest('[hidden],[aria-hidden="true"]'), rect: { left: rect.left, right: rect.right, width: rect.width, height: rect.height } };
  });
  expect(value.document).toBeLessThanOrEqual(value.width); expect(value.scroll).toBeLessThanOrEqual(value.client);
  expect(value.hidden).toBe(false); expect(value.outline).toBeGreaterThanOrEqual(3);
  expect(value.rect.left - value.outline - value.offset).toBeGreaterThanOrEqual(0);
  expect(value.rect.right + value.outline + value.offset).toBeLessThanOrEqual(value.width);
  expect(value.rect.width).toBeGreaterThanOrEqual(44); expect(value.rect.height).toBeGreaterThanOrEqual(44);
  const file = info.outputPath('npc-ntr-focus.json'); await writeFile(file, JSON.stringify(value, null, 2));
  await info.attach('focus', { path: file, contentType: 'application/json' });
}
// GREEN r1 test precondition: exportLife() leaves the Session view open, so steps after an export return to her Relationship tab.
export async function ntrReturn(page: Page, id: string) {
  await selectPerson(page, id); await selectArea(page, 'Description'); return openRelationship(page);
}
export async function endNtrWeek(page: Page) {
  await go(page, 'city'); await keyActivate(page, page.getByTestId('life-end-week'));
  await expect(page.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
}
