import { readFile } from 'node:fs/promises';
import { expect, test, type Locator, type Page } from '@playwright/test';
import * as core from '@haven/core';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { ntrFixture, ntrDateFixture, ntrCodec, openNtr, openBody, bodyDot, bodyCard } from './npc-ntr.helpers.js';
import { go, selectPerson, selectArea, keyActivate, exportLife, tabTo } from './character-life-navigation.helpers.js';
const fixture = () => {
  const s = ntrFixture(), n = s.npcs[0], items = s.city.society!.items;
  n.condition = core.freshCondition(); n.condition.lipstick = { colour: 'cherry', untilWeek: s.city.world.week + 3 }; n.interaction.tsundere = true;
  s.player.purse.moneyMilli = 100_000;
  items.consumables = core.LIPSTICK_COLOURS.map(c => ({ id: items.nextItemId++, defId: c + '-lipstick' }));
  s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  s.player.prints = [{ from: 'departed', name: 'Mira', colour: 'cherry', region: 'neck', untilWeek: s.city.world.week }];
  n.condition.prints = [{ from: 'departed', name: 'Mira', colour: 'cherry', region: 'hand', untilWeek: s.city.world.week }];
  n.condition.smearWeek = s.city.world.week;
  return ntrCodec(s);
};
for (const width of [1280, 375]) test.describe('Lipstick at ' + width + 'px', () => {
  test.use({ viewport: { width, height: 900 } });
  test('L3_E01 named colours, gift application, prints and bath fit', async ({ page }, info) => {
    const s = await openNtr(page, fixture()), n = s.npcs[0];
    await expect(page.getByTestId('npc-sheet')).toContainText('Cherry lipstick · 4 weeks left');
    await expect(page.getByTestId('npc-sheet')).toContainText('Tsundere');
    await openBody(page); await keyActivate(page, bodyDot(page, 'Hand'));
    await expect(bodyCard(page, 'Hand')).toContainText("Mira's cherry print");
    await keyActivate(page, bodyDot(page, 'Mouth')); await expect(bodyCard(page, 'Mouth')).toContainText('Smeared cherry lipstick');
    const gift = page.getByRole('region', { name: 'Potions and books for ' + n.character.name, exact: true });
    await expect(gift.getByRole('button', { name: /^Apply .* Lipstick$/ })).toHaveCount(6);
    await expect(gift).toContainText('5 Money'); await expect(gift).toContainText('15 Money'); await expect(gift).toContainText('Cherry lipstick · 4 weeks left');
    if (width === 1280) await gift.screenshot({ path: info.outputPath('gift-1280.png') });
    await keyActivate(page, gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true }));
    await expect(gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true })).toHaveCount(0);
    await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
    const lord = page.getByRole('region', { name: 'On you now', exact: true }); await expect(lord).toContainText("Neck: Mira's cherry print");
    if (width === 1280) await lord.screenshot({ path: info.outputPath('lord-1280.png') });
    await keyActivate(page, lord.getByRole('button', { name: 'Bath (1 action point)', exact: true }));
    await expect(lord.getByRole('list')).toHaveCount(0);
    await expect(lord).not.toContainText("Mira's cherry print"); await expect(lord).toContainText('There are no lip prints to wash off.');
    await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
    const shop = page.getByRole('region', { name: 'Lipsticks', exact: true }); await expect(shop.getByRole('listitem')).toHaveCount(6);
    await expect(shop).toContainText('Blackberry Lipstick'); await expect(shop).toContainText('15 Money');
    if (width === 1280) await shop.screenshot({ path: info.outputPath('shop-1280.png') });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await keyActivate(page, shop.getByRole('button', { name: 'Buy Cherry Lipstick', exact: true }));
    expect((await exportLife(page)).player.actions.entries.at(-1)?.action).toBe('bathe');
  });
});

function sceneFixture() {
  const s = fixture(), n = s.npcs[0]; n.character.relationshipToPlayer.trust = 50;
  s.player.scene = { npcId: n.character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: 'cherry', lips: 'untouched', act: 'kissing', answer: null, view: null };
  n.ntr.lastSceneWeek = s.city.world.week; return ntrCodec(s);
}
for (const width of [1280, 375]) test.describe('Clue scenes at ' + width + 'px', () => {
  test.use({ viewport: { width, height: 900 }, hasTouch: true });
  test('L3_E02 open and answered cards survive reload; focus stays with the answer', async ({ page }, info) => {
    const s = await openNtr(page, sceneFixture()), n = s.npcs[0];
    const card = page.getByRole('region', { name: 'Clue scene', exact: true }); await expect(card).toBeVisible();
    const heading = card.getByRole('heading'); await expect(heading).not.toBeFocused();
    await go(page, 'session'); await page.getByRole('button', { name: 'Save locally', exact: true }).click(); await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible();
    await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
    await expect(card).toBeVisible(); await expect(heading).not.toBeFocused();
    await expect(card.getByRole('button')).toHaveCount(3); await expect(card.getByRole('img')).toHaveCount(0); await expect(card.locator('.frame')).toBeEmpty();
    const ask = card.getByRole('button', { name: 'Ask her: 100 % that she tells the truth', exact: true }); await expect(ask).toBeVisible();
    await page.keyboard.press('Escape'); await expect(card).toBeVisible();
    await expect(page.getByRole('button', { name: 'Talk (1 action)', exact: true })).toHaveAccessibleDescription('Answer the scene with her first.');
    if (width === 1280 || width === 375) await card.screenshot({ path: info.outputPath('scene-open-' + width + '.png') });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (width === 375) await ask.tap(); else await keyActivate(page, ask);
    const result = card.locator('[data-scene-result]'); await expect(result).toBeFocused(); await expect(result).toContainText('She tells you the truth. It was a stranger.');
    await expect(card.getByRole('button')).toHaveCount(0);
    if (width === 1280) await card.screenshot({ path: info.outputPath('scene-answered-1280.png') });
    const answered = await exportLife(page); await page.getByRole('button', { name: 'Save locally', exact: true }).click(); await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible(); await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
    await expect(card).toContainText('She tells you the truth. It was a stranger.'); await expect(heading).not.toBeFocused();
    expect(await exportLife(page)).toStrictEqual(answered);
  });
  test('L3_E03 Follow is disabled with its exact reason for refusal or no action point', async ({ page }) => {
    for (const refusal of [false, true]) {
      const s = sceneFixture(), n = s.npcs[0];
      s.player.actions.entries = Array.from({ length: refusal ? 1 : 5 }, (_, seq) => ({ seq, npcId: n.character.id, action: refusal ? 'date' as const : 'talk' as const, outcome: refusal ? 'refused' as const : 'done' as const }));
      if (refusal) s.player.actions.pending = { seq: 0, npcId: n.character.id, action: 'date', part: null, venue: 'tavern' };
      await openNtr(page, ntrCodec(s)); const card = page.getByRole('region', { name: 'Clue scene', exact: true }), follow = card.getByRole('button', { name: /^Follow in secret/ });
      await expect(follow).toHaveAttribute('aria-disabled', 'true'); await expect(follow).toHaveAccessibleDescription(refusal ? 'Answer the pending refusal first.' : 'No action points remain this week.');
      await keyActivate(page, follow); await expect(card.getByRole('button')).toHaveCount(3);
      await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
      await expect(card).toContainText('You say nothing. She waits a moment, then takes your arm.');
    }
  });
});

for (const width of [1280, 375]) test.describe('Live scene focus at ' + width + 'px', () => {
  test.use({ viewport: { width, height: 900 } });
  for (const action of ['talk', 'gift', 'orderRest', 'date'] as const) test('L3_E04 ' + action + ' moves focus to the new scene heading', async ({ page }) => {
    const s = action === 'date' ? ntrDateFixture() : fixture(), n = s.npcs[0], items = s.city.society!.items;
    n.ntr.lastSceneWeek = null; n.ntr.discovered = []; n.ntr.lanes[0].live = 75;
    if (action !== 'date') n.ntr.doorstep = { week: s.city.world.week - 1, laneId: 'strangers', colour: 'cherry' };
    const gift = { id: items.nextItemId++, defId: 'common-ring' }; items.inventory = [gift]; items.storage = [];
    if (action === 'orderRest') { s.city.tiles.find(t => t.id === 'field-1')!.building = { typeId: 'farm', level: 1, workers: 0, enabled: true }; (n.postTileId = 'field-1', Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId); }
    const fields = { npcId: n.character.id, action, ...(action === 'gift' ? { itemId: gift.id } : {}), ...(action === 'date' ? { venue: 'tavern' } : {}) };
    let found = false;
    for (let seed = 0; seed < 1000; seed++) { s.city.world.worldMetadata.worldSeed = seed; const r = executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, ...fields }); if (r.success && r.next.player.scene) { found = true; break; } }
    expect(found, 'fixture has a real L2 scene trigger').toBe(true);
    await openNtr(page, ntrCodec(s));
    await keyActivate(page, page.locator('[data-npc-action="' + action + '"]'));
    if (action === 'gift') await keyActivate(page, page.getByRole('button', { name: 'Give gift (1 action)', exact: true }));
    const card = page.getByRole('region', { name: 'Clue scene', exact: true });
    await expect(card.getByRole('heading')).toBeFocused();
    await page.keyboard.press('Escape'); await expect(card).toBeVisible();
    await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
  });
});

for (const width of [1280, 375]) test('L3_E05 another page keeps End Week available at ' + width + 'px', async ({ page }) => {
  await page.setViewportSize({ width, height: 900 }); const s = await openNtr(page, sceneFixture());
  await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  await expect(page.getByRole('region', { name: 'Clue scene', exact: true })).toHaveCount(0);
  await expect(page.getByTestId('character-' + s.npcs[0].character.id)).toHaveText(s.npcs[0].character.name + ' · Unassigned');
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
  await keyActivate(page, page.getByTestId('life-end-week'));
  await expect(page.locator('[data-life-view="reports"]')).toBeVisible();
  await expect(page.locator('[data-life-view="reports"]')).toContainText('You never asked ' + s.npcs[0].character.name + ' about the man. She noticed.');
});

test('L3_E06 moving her home preserves the scene refusal and the checkpoint', async ({ page }) => {
  const s = await openNtr(page, sceneFixture()), n = s.npcs[0]; await go(page, 'city');
  await page.getByRole('button', { name: 'Select estate-2', exact: true }).click();
  await page.getByLabel('Destination for ' + n.character.name, { exact: true }).selectOption('house-5');
  const move = page.getByRole('button', { name: 'Move', exact: true });
  await expect(move).toBeDisabled(); await expect(move).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  expect(await exportLife(page)).toStrictEqual(s);
  await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  await go(page, 'city'); await page.getByRole('button', { name: 'Select estate-2', exact: true }).click();
  await page.getByLabel('Destination for ' + n.character.name, { exact: true }).selectOption('house-5');
  await expect(move).toBeEnabled(); await expect(move).not.toHaveAccessibleDescription(core.SCENE_OPEN.message); await move.click();
  expect((await exportLife(page)).npcs.find(row => row.character.id === n.character.id)!.household.home).toBe('house-5');
});

for (const width of [1280, 375]) test.describe('Approved L3 decisions at ' + width + 'px', () => {
  test.use({ viewport: { width, height: 900 } });
  test('L3_E07 the unanswered reminder describes End Week on every page and survives reload', async ({ page }, info) => {
    const s = await openNtr(page, sceneFixture()), n = s.npcs[0];
    const line = 'A scene with ' + n.character.name + ' is unanswered. End Week counts as saying nothing.';
    const reminder = page.getByText(line, { exact: true }), end = page.getByTestId('life-end-week');
    await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
    await expect(end).toHaveAttribute('aria-disabled', 'false'); await expect(end).toBeEnabled();
    await expect(end.locator('..')).toContainText(line);
    await end.locator('..').screenshot({ path: info.outputPath('end-week-reminder-' + width + '.png') });
    await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
    await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
    await go(page, 'session'); await page.getByRole('button', { name: 'Save locally', exact: true }).click();
    await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible();
    await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click();
    await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
    await selectPerson(page, n.character.id); await selectArea(page, 'Description');
    await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
    await expect(reminder).toHaveCount(0); await expect(end).not.toHaveAttribute('aria-describedby');
    await openNtr(page, sceneFixture()); await end.click();
    await expect(page.locator('[data-life-view="reports"]')).toBeVisible(); await expect(reminder).toHaveCount(0);
    await openNtr(page, fixture()); await expect(reminder).toHaveCount(0); await expect(end).not.toHaveAttribute('aria-describedby');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
  test('L3_E08 a cherry scene smear survives Peach until End Week', async ({ page }) => {
    const initial = sceneFixture(); initial.player.scene!.lips = 'smeared';
    const s = await openNtr(page, ntrCodec(initial)), n = s.npcs[0];
    await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
    await openBody(page);
    const gift = page.getByRole('region', { name: 'Potions and books for ' + n.character.name, exact: true });
    await gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true }).click();
    await expect(page.getByTestId('npc-sheet')).toContainText('Peach lipstick · 4 weeks left');
    await openBody(page); await bodyDot(page, 'Mouth').click();
    await expect(bodyCard(page, 'Mouth')).toContainText('Smeared cherry lipstick');
    await expect(bodyCard(page, 'Mouth')).not.toContainText('Smeared peach lipstick');
    await page.getByTestId('life-end-week').click();
    await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
    await selectPerson(page, n.character.id); await selectArea(page, 'Description');
    await openBody(page); await bodyDot(page, 'Mouth').click();
    await expect(bodyCard(page, 'Mouth')).not.toContainText('Smeared');
  });
});

function controlFixture() {
  const s = sceneFixture(), n = s.npcs[0], items = s.city.society!.items;
  n.character.name = core.acquisitionNpc(s.city.world.worldMetadata.worldSeed, n.household.boughtWeek, n.household.source, 0, 0).npc.character.name;
  n.ntr.lanes.find(row => row.id === 'r1')!.live = 100;
  n.secret = { id: 'spy', sinceWeek: s.city.world.week - 1, revealed: true, answer: null };
  items.inventory = ['lace-bra', 'common-ring'].map(defId => ({ id: items.nextItemId++, defId }));
  items.equipped[n.character.id] = { panties: { id: items.nextItemId++, defId: 'lace-panties' } };
  items.storage = [{ item: { id: items.nextItemId++, defId: 'common-ring' }, expiresWeek: s.city.world.week + 2 }];
  s.city.tiles.find(row => row.id === 'field-1')!.building = { typeId: 'farm', level: 1, workers: 0, enabled: true };
  return ntrCodec(s);
}
async function deviceTab(page: Page, list: Locator, name: string, index: number, touch: boolean) {
  const target = list.getByRole('tab', { name, exact: true });
  if (touch) await target.tap();
  else { await tabTo(page, list.getByRole('tab', { selected: true })); await page.keyboard.press('Home'); for (let i = 0; i < index; i++) await page.keyboard.press('ArrowRight'); await expect(target).toBeFocused(); }
  await expect(target).toHaveAttribute('aria-selected', 'true');
}
for (const width of [1280, 375]) for (const input of ['keyboard', 'touch'] as const) test.describe('TASK-58 at ' + width + 'px with ' + input, () => {
  test.use({ viewport: { width, height: 900 }, hasTouch: true });
  for (const kind of ['relationship', 'release', 'equipment', 'secret'] as const) test('L3_F01 ' + kind + ' is blocked before press and works after Silent', async ({ page }, info) => {
    const s = await openNtr(page, controlFixture()), n = s.npcs[0], touch = input === 'touch';
    const activate = async (target: Locator, blocked = false) => { if (touch) await target.tap({ force: blocked }); else await keyActivate(page, target); };
    const profile = page.getByRole('tablist', { name: n.character.name + ' profile', exact: true });
    const area = (name: string, index: number) => deviceTab(page, profile, name, index, touch);
    const checkpoint = async () => {
      await activate(page.locator('#life-nav-session')); const pending = page.waitForEvent('download');
      await activate(page.getByRole('button', { name: 'Export checkpoint', exact: true }));
      const download = await pending, result = JSON.parse(await readFile((await download.path())!, 'utf8')).state as core.CharacterLifeSessionState;
      expect(core.isLiveCharacterLifeSessionState(result)).toBe(true); await activate(page.locator('#life-nav-characters')); return result;
    };
    let target: Locator;
    if (kind === 'relationship') {
      await deviceTab(page, page.getByRole('tablist', { name: 'NPC sheet', exact: true }), 'Relationship', 3, touch);
      target = page.getByRole('region', { name: 'Relationship for ' + n.character.name, exact: true }).getByRole('button', { name: 'Let her go', exact: true });
    } else if (kind === 'release') {
      await area('Work', 2); target = page.locator('[data-acquisition-action="RELEASE_NPC"]');
      await expect(page.getByRole('button', { name: 'Assign', exact: true })).toBeDisabled();
      await expect(page.getByRole('button', { name: 'Assign', exact: true })).toHaveAccessibleDescription(core.SCENE_OPEN.message);
    } else if (kind === 'equipment') {
      await area('Inventory', 1); const panel = page.getByRole('region', { name: 'Equipment', exact: true });
      target = panel.getByRole('article', { name: 'Lace Bra', exact: true }).getByRole('button', { name: 'Equip', exact: true });
      for (const button of await panel.getByRole('region', { name: 'Basic set', exact: true }).getByRole('button').all()) { await expect(button).toBeDisabled(); await expect(button).toHaveAccessibleDescription(core.SCENE_OPEN.message); }
      await expect(panel.getByRole('button', { name: /^Unequip/ })).toBeDisabled();
      await expect(panel.getByRole('article', { name: 'Lace Bra', exact: true }).getByRole('button', { name: 'Destroy', exact: true })).toBeEnabled();
      await activate(panel.getByRole('button', { name: 'Temporary storage', exact: true })); await expect(panel.getByRole('button', { name: 'Claim', exact: true })).toBeEnabled();
      await activate(panel.getByRole('button', { name: 'Inventory', exact: true }));
    } else target = page.getByRole('region', { name: 'Secret for ' + n.character.name, exact: true }).getByRole('button', { name: 'Accept', exact: true });
    await expect(target).toHaveAccessibleDescription(core.SCENE_OPEN.message);
    expect(await target.isDisabled() || await target.getAttribute('aria-disabled') === 'true').toBe(true);
    if (await target.getAttribute('disabled') === null) await activate(target, true);
    await expect(page.getByRole('dialog', { name: 'Let her go?', exact: true })).toHaveCount(0);
    if (input === 'keyboard' && kind === 'relationship') await page.getByRole('region', { name: 'Relationship for ' + n.character.name, exact: true }).screenshot({ path: info.outputPath('blocked-relationship-' + width + '.png') });
    if (input === 'keyboard' && kind === 'equipment') await page.getByRole('region', { name: 'Equipment', exact: true }).locator('.equipment-items').screenshot({ path: info.outputPath('blocked-equipment-' + width + '.png') });
    expect(await checkpoint()).toStrictEqual(s);
    await activate(page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }));
    await expect(target).not.toHaveAccessibleDescription(core.SCENE_OPEN.message);
    await expect(target).toBeEnabled(); await expect(target).not.toHaveAttribute('aria-disabled', 'true');
    await activate(target);
    if (kind === 'relationship') { await expect(page.getByRole('dialog', { name: 'Let her go?', exact: true })).toBeVisible(); await activate(page.getByRole('button', { name: 'Confirm let go', exact: true })); }
    const after = await checkpoint(), next = after.npcs.find(row => row.character.id === n.character.id);
    if (kind === 'release') expect(next).toBeUndefined();
    if (kind === 'relationship') expect(next!.ntr.letGo).toBe(true);
    if (kind === 'secret') expect(next!.secret!.answer).toBe('accept');
    if (kind === 'equipment') expect(after.city.society!.items.equipped[n.character.id].bra?.defId).toBe('lace-bra');
  });
});

for (const width of [1280, 375]) test.describe('TASK-58 other controls at ' + width + 'px', () => {
  test.use({ viewport: { width, height: 900 }, hasTouch: true });
  test('L3_F02 Unassign and her building Replace say why; other building controls stay usable', async ({ page }) => {
    const initial = controlFixture(), n = initial.npcs[0]; (n.postTileId = 'plain-1', Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId); initial.city.tiles.find(row => row.id === 'plain-1')!.building = { typeId: 'processor', level: 1, workers: 0, enabled: true };
    const s = await openNtr(page, ntrCodec(initial)); await selectArea(page, 'Work');
    await expect(page.getByRole('button', { name: 'Unassign', exact: true })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Unassign', exact: true })).toHaveAccessibleDescription(core.SCENE_OPEN.message);
    await go(page, 'city'); await page.getByRole('button', { name: 'Select plain-1', exact: true }).click();
    const replace = page.getByRole('button', { name: 'Replace', exact: true });
    await expect(replace).toBeDisabled(); await expect(replace).toHaveAccessibleDescription(core.SCENE_OPEN.message);
    await expect(page.getByRole('button', { name: 'Assign workers', exact: true })).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Pause', exact: true })).toBeEnabled();
    expect(await exportLife(page)).toStrictEqual(s);
    await selectPerson(page, n.character.id); await selectArea(page, 'Description');
    await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
    await go(page, 'city'); await page.getByRole('button', { name: 'Select plain-1', exact: true }).click();
    await page.getByLabel('Building type', { exact: true }).selectOption('workshop');
    await expect(replace).toBeEnabled(); await expect(replace).not.toHaveAccessibleDescription(core.SCENE_OPEN.message); await replace.click();
    expect((await exportLife(page)).city.tiles.find(row => row.id === 'plain-1')!.building!.typeId).toBe('workshop');
  });
  test('L3_F03 renew, release, accept and decline notices unblock immediately after Silent', async ({ page }) => {
    for (const [notice, choices] of [['renewal', ['renew', 'release']], ['lifelong', ['accept', 'decline']]] as const) for (const choice of choices) {
      const initial = controlFixture(), n = initial.npcs[0]; n.household.notice = notice;
      const s = await openNtr(page, ntrCodec(initial));
      const group = page.getByRole('navigation', { name: 'Character roster', exact: true }).getByRole('group', { name: 'Notice for ' + n.character.name, exact: true });
      const button = group.locator('[data-notice-choice="' + choice + '"]');
      await expect(button).toHaveAttribute('aria-disabled', 'true'); await expect(button).toHaveAccessibleDescription(core.SCENE_OPEN.message);
      if (width === 375) await button.tap({ force: true }); else await keyActivate(page, button);
      expect(await exportLife(page)).toStrictEqual(s); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
      await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
      await expect(button).toHaveAttribute('aria-disabled', 'false'); await expect(button).not.toHaveAccessibleDescription(core.SCENE_OPEN.message);
      if (width === 375) await button.tap(); else await keyActivate(page, button);
      const next = (await exportLife(page)).npcs.find(row => row.character.id === n.character.id);
      if (choice === 'release') expect(next).toBeUndefined(); else { expect(next!.household.notice).toBeNull(); if (choice === 'accept') expect(next!.household.status).toBe('lifelong'); }
    }
  });
});
