import { expect, test } from '@playwright/test';
import * as core from '@haven/core';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { ntrFixture, ntrDateFixture, ntrCodec, openNtr, openBody, bodyDot, bodyCard } from './npc-ntr.helpers.js';
import { go, selectPerson, selectArea, keyActivate, exportLife } from './character-life-navigation.helpers.js';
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
    if (action === 'orderRest') { s.city.tiles.find(t => t.id === 'field-1')!.building = { typeId: 'farm', level: 1, workers: 0, enabled: true }; n.postTileId = 'field-1'; }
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
  await page.getByRole('button', { name: 'Move', exact: true }).click();
  await expect(page.locator('#trial-management-error')).toHaveText(core.SCENE_OPEN.message);
  await expect(page.locator('#trial-management-error')).toBeVisible();
  expect(await exportLife(page)).toStrictEqual(s);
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
