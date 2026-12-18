import { test, expect, type Page } from '@playwright/test';
import { ITEM_CATALOG, ITEM_TRIAL, type CharacterLifeSessionState } from '../../packages/core/src/index.ts';
import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
import { mkdir, writeFile } from 'node:fs/promises';
import { evidencePath } from './evidence.helpers.ts';
import { makeLifeWithNpcs, importLife, exportLife, go, selectPerson, selectArea, keyActivate, tabTo, expectOneCharacterWindow, expectReport, openReportDetails, reportRegion } from './character-life-navigation.helpers.ts';

function act(s: CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
  const r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
  if (!r.success) throw Error(`${type}: ${r.error.code} ${r.error.message}`);
  return r.next;
}
function supplied(buildSmithy = true) {
  const s = makeLifeWithNpcs(42), stock = s.city.world.settlements[s.city.world.activeSettlementId!].inventory;
  s.player.purse.moneyMilli = 12000;
  Object.assign(stock, { gold: 1000000, food: 1000000, wood: 1000000, iron: 1000000 });
  s.city.society!.classes.free = 37; s.city.society!.classes.makers.common = 30; s.city.society!.classes.luminaries.common = 20;
  s.city.society!.stocksMilli.herbs = 10000;
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'hospital', level: 1, workers: 2, enabled: true };
  s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  if (buildSmithy) s.city.tiles.find(t => t.id === 'spec-2')!.building = { typeId: 'smithy', level: 1, workers: 1, enabled: true };
  const items = s.city.society!.items;
  items.materials = { iron: 12, nitrate: 2, 'green-leaf': 6 };
  items.inventory.push({ id: items.nextItemId++, defId: 'common-ring' });
  return s;
}
const smithy = (page: Page) => page.getByRole('region', { name: 'Smithy workshop', exact: true });
const recipe = (page: Page, id: string) => page.locator(`[data-craft-recipe="${id}"]`);
async function selectPlot(page: Page, id: string) { await go(page, 'city'); await page.getByRole('button', { name: `Select ${id}`, exact: true }).click(); }
async function place(page: Page, id: string) { await recipe(page, id).getByRole('button', { name: /^Place / }).click(); }

test.beforeEach(async ({ page }) => { await page.setViewportSize({ width: 1280, height: 900 }); await page.goto('/?mode=world-life'); });

test('C1 1280 builds a Smithy, refines 2 Iron, upgrades a Player ring, cancels, brews and receives outputs', async ({ page }) => {
  let s = supplied(false); s.npcs[0].character.skills.technical = 80;
  await importLife(page, s); await selectPlot(page, 'spec-2');
  await page.getByLabel('Building type', { exact: true }).selectOption('smithy');
  await page.getByRole('region', { name: 'Manage tile', exact: true }).getByRole('button', { name: 'Build', exact: true }).click();
  s = act(s, 'BUILD', { tileId: 'spec-2', typeId: 'smithy' });
  await expect(smithy(page)).toBeVisible();
  await page.getByLabel('Assigned workers (WF)', { exact: true }).fill('1');
  await page.getByRole('button', { name: 'Assign workers', exact: true }).click(); s = act(s, 'SET_WORKERS', { tileId: 'spec-2', workers: 1 });
  await selectPerson(page, s.npcs[0].character.id); const work = await selectArea(page, 'Work');
  await work.getByLabel(`Manager post for ${s.npcs[0].character.name}`, { exact: true }).selectOption('spec-2');
  await work.getByRole('button', { name: 'Assign', exact: true }).click(); s = act(s, 'ASSIGN_NPC', { npcId: s.npcs[0].character.id, tileId: 'spec-2' });
  await selectPlot(page, 'spec-2');
  await expect(smithy(page).getByRole('heading', { name: 'Refine', exact: true })).toBeVisible();
  await expect(smithy(page).getByRole('heading', { name: 'Upgrade', exact: true })).toBeVisible();
  await expect(recipe(page, 'upgrade-rare-ring-player').getByRole('article')).toHaveCount(2);
  await expect(recipe(page, 'upgrade-rare-ring-player')).toContainText('Before → After');
  await expect(recipe(page, 'refine-silver')).toContainText('2 Iron');
  await expect(recipe(page, 'refine-silver')).toContainText('Fee: 1 Money');
  await expect(smithy(page).locator('input')).toHaveCount(0);
  await place(page, 'refine-silver'); s = act(s, 'PLACE_CRAFT_ORDER', { tileId: 'spec-2', recipeId: 'refine-silver' });
  await place(page, 'upgrade-rare-ring-player'); s = act(s, 'PLACE_CRAFT_ORDER', { tileId: 'spec-2', recipeId: 'upgrade-rare-ring-player', itemId: 1 });
  await expect(smithy(page)).toContainText('2 of 3 this week');
  await place(page, 'refine-silver'); s = act(s, 'PLACE_CRAFT_ORDER', { tileId: 'spec-2', recipeId: 'refine-silver' });
  await smithy(page).getByRole('button', { name: 'Cancel order 3', exact: true }).click(); s = act(s, 'CANCEL_CRAFT_ORDER', { tileId: 'spec-2', index: 2 });
  await selectPlot(page, 'service-1'); await page.getByRole('tab', { name: 'Brew', exact: true }).click();
  await place(page, 'brew-heal-potion-1'); s = act(s, 'PLACE_CRAFT_ORDER', { tileId: 'service-1', recipeId: 'brew-heal-potion-1' });
  expect(await exportLife(page)).toEqual(s);
  const result = executeCharacterLifeCommand(s, { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
  if (!result.success || !result.report) throw Error('End Week');
  expect(result.report.items.crafted?.map(c => c.output).sort()).toEqual(['heal-potion-1', 'rare-ring-player', 'silver']);
  await page.getByTestId('life-end-week').click();
  await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  const expected = act(result.next, 'NEXT_WEEK'); expect(await exportLife(page)).toEqual(expected);
  await selectPerson(page, 'player'); const inventory = await selectArea(page, 'Inventory');
  await expect(inventory.getByRole('article', { name: ITEM_CATALOG['rare-ring-player'].name, exact: true })).toBeVisible();
  await inventory.getByRole('button', { name: 'Materials', exact: true }).click();
  await expect(inventory.getByRole('row', { name: 'Silver Rare 1', exact: true })).toBeVisible();
  await selectPlot(page, 'service-1');
  await expect(page.getByRole('region', { name: 'Potion inventory', exact: true })).toContainText('Heal Potion I');
});

test('C1 keyboard Place and Cancel keep surviving focus, and hidden Brew never enters Characters tab order', async ({ page }) => {
  const s = supplied(); s.city.society!.items.materials.iron = 2;
  await importLife(page, s); await selectPlot(page, 'spec-2');
  await keyActivate(page, recipe(page, 'refine-silver').getByRole('button', { name: /^Place / }));
  await expect(recipe(page, 'refine-silver')).toHaveCount(0);
  expect(await page.evaluate(() => document.activeElement?.isConnected && document.activeElement?.tagName === 'BUTTON')).toBe(true);
  const cancel = smithy(page).getByRole('button', { name: 'Cancel order 1', exact: true });
  await keyActivate(page, cancel); await expect(cancel).toHaveCount(0);
  expect(await page.evaluate(() => document.activeElement?.isConnected && document.activeElement?.tagName === 'BUTTON')).toBe(true);
  await expect(recipe(page, 'refine-silver').getByRole('button', { name: /^Place / })).toBeVisible();
  await selectPlot(page, 'service-1'); await tabTo(page, page.getByRole('tab', { name: 'Buy', exact: true }));
  await page.keyboard.press('ArrowRight'); await expect(page.getByRole('tab', { name: 'Brew', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('tabpanel', { name: 'Brew', exact: true })).toBeVisible();
  await selectPerson(page, 'player'); await expectOneCharacterWindow(page);
  for (let i = 0; i < 35; i++) { await page.keyboard.press('Tab'); expect(await page.evaluate(() => !!document.activeElement?.closest('[hidden], [aria-hidden="true"]'))).toBe(false); }
});

test('C1 Hospital and Drug Store Brew tabs permit unstaffed orders and preserve the default Buy path', async ({ page }) => {
  let s = supplied(); s.city.tiles.find(t => t.id === 'service-1')!.building!.workers = 0; s.city.society!.stocksMilli.herbs = 0;
  await importLife(page, s);
  for (const [tileId, region] of [['service-1', 'Hospital brewing'], ['slum-1', 'Drug Store brewing']]) {
    await selectPlot(page, tileId);
    await expect(page.getByRole('tab', { name: 'Buy', exact: true })).toHaveAttribute('aria-selected', 'true');
    await page.getByRole('tab', { name: 'Brew', exact: true }).click();
    await expect(page.getByRole('region', { name: region, exact: true })).toBeVisible();
    await expect(page.getByRole('tabpanel', { name: 'Brew', exact: true }).locator('input')).toHaveCount(0);
    await place(page, 'brew-heal-potion-1'); s = act(s, 'PLACE_CRAFT_ORDER', { tileId, recipeId: 'brew-heal-potion-1' });
  }
  expect(await exportLife(page)).toEqual(s);
});

test('C1 queue holds inputs/Money, shows ready outputs, and failed cancel stays atomic with a panel error', async ({ page }) => {
  let s = act(supplied(), 'PLACE_CRAFT_ORDER', { tileId: 'spec-2', recipeId: 'upgrade-rare-ring-player', itemId: 1 });
  const items = s.city.society!.items;
  for (let i = 0; i < ITEM_TRIAL.inventoryCap; i++) items.inventory.push({ id: items.nextItemId++, defId: 'common-weapon' });
  items.workshops!['spec-2'].ready = [{ item: { id: items.nextItemId++, defId: 'rare-ring-player' } }, { material: 'silver', count: 1 }];
  await importLife(page, s); await selectPlot(page, 'spec-2');
  await expect(smithy(page)).toContainText('Ready outputs · Waiting for room');
  await expect(smithy(page).getByTestId('workshop-ready')).toContainText(ITEM_CATALOG['rare-ring-player'].name);
  await expect(smithy(page).getByTestId('workshop-ready')).toContainText('1 Silver');
  await expect(smithy(page)).toContainText('Held fee: 3 Money');
  await smithy(page).getByRole('button', { name: 'Cancel order 1', exact: true }).click();
  await expect(smithy(page).getByRole('alert')).toHaveText('There is no room in the inventory.');
  expect(await exportLife(page)).toEqual(s);
});

test('F1 no-Herbs Hospital forecast agrees with End Week and explains why the queue waits', async ({ page }) => {
  let s = supplied(); s.city.society!.stocksMilli.herbs = 0;
  s = act(s, 'PLACE_CRAFT_ORDER', { tileId: 'service-1', recipeId: 'brew-heal-potion-1' });
  const result = executeCharacterLifeCommand(s, { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
  if (!result.success || !result.report) throw Error('No-Herbs fixture');
  const completed = result.report.items.crafted?.filter(row => row.tileId === 'service-1').length ?? 0;
  expect(completed).toBe(0); expect(result.report.items.workshopsIdle).toContain('service-1');
  await importLife(page, s); await selectPlot(page, 'service-1'); await page.getByRole('tab', { name: 'Brew', exact: true }).click();
  const workshop = page.getByRole('region', { name: 'Hospital brewing', exact: true });
  await expect(workshop).toContainText(`${completed} of 0 this week`);
  await expect(workshop.getByText('Idle this week: not enough Herbs.', { exact: true })).toBeVisible();
  expect(await exportLife(page)).toEqual(s);
  await page.getByTestId('life-end-week').click(); await expectReport(page, result.report);
  await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  expect(await exportLife(page)).toEqual(act(result.next, 'NEXT_WEEK'));
});

function reportSession() {
  let s = supplied();
  s.npcs[0].character.skills.technical = 80;
  s = act(s, 'ASSIGN_NPC', { npcId: s.npcs[0].character.id, tileId: 'spec-2' });
  s.city.society!.items.materials.linen = 2; s.city.society!.items.materials.wool = 999;
  for (const recipeId of ['refine-silver', 'upgrade-rare-ring-player', 'refine-wool']) s = act(s, 'PLACE_CRAFT_ORDER', { tileId: 'spec-2', recipeId, ...(recipeId.startsWith('upgrade') ? { itemId: 1 } : {}) });
  for (const tileId of ['service-1', 'slum-1']) s = act(s, 'PLACE_CRAFT_ORDER', { tileId, recipeId: 'brew-heal-potion-1' });
  return act(s, 'SET_ENABLED', { tileId: 'slum-1', enabled: false });
}
async function resolveReport(page: Page) {
  const s = reportSession(), result = executeCharacterLifeCommand(s, { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
  if (!result.success || !result.report) throw Error('Report fixture');
  await importLife(page, s); await page.getByTestId('life-end-week').click();
  await openReportDetails(page, 'quartermaster', 'steward');
  return result.report;
}

test('C2 Common/Rare cards name the Smithy material; Epic and Legendary cards have no upgrade hint', async ({ page }) => {
  const s = supplied(), items = s.city.society!.items;
  const epic = Object.keys(ITEM_CATALOG).find(id => ITEM_CATALOG[id].kind === 'player' && ITEM_CATALOG[id].slot === 'ring' && ITEM_CATALOG[id].rarity === 'epic')!;
  for (const defId of ['rare-ring-player', epic, 'wardens-oath']) items.inventory.push({ id: items.nextItemId++, defId });
  await importLife(page, s); await selectPerson(page, 'player'); const panel = await selectArea(page, 'Inventory');
  await expect(panel.getByRole('article', { name: 'Plain Ring', exact: true }).getByText('Can upgrade at the Smithy · Needs 1 Nitrate (Rare).', { exact: true })).toBeVisible();
  await expect(panel.getByRole('article', { name: "Lord's Fine Ring", exact: true }).getByText('Can upgrade at the Smithy · Needs 1 Amethyst (Epic).', { exact: true })).toBeVisible();
  for (const id of [epic, 'wardens-oath']) await expect(panel.getByRole('article', { name: ITEM_CATALOG[id].name, exact: true }).getByText(/Can upgrade at the Smithy/)).toHaveCount(0);
});

test('C2 Quartermaster visible tables reconstruct every craft event, waiting output and idle workshop', async ({ page }) => {
  const report = await resolveReport(page);
  expect(report.items.crafted).toHaveLength(4); expect(report.items.workshopsIdle).toEqual(['slum-1']);
  expect(report.items.crafted?.some(c => c.output === 'wool' && c.place === 'ready')).toBe(true);
  const details = page.getByRole('region', { name: 'Quartermaster item details', exact: true });
  await expect(details.getByRole('table', { name: 'Workshop output', exact: true }).getByRole('row')).toHaveCount(5);
  await expect(details.getByRole('table', { name: 'Workshop output', exact: true })).toContainText('Waiting for room');
  await expect(details.getByRole('table', { name: 'Idle workshops', exact: true })).toContainText('slum-1');
  await expectReport(page, report);
  for (const letter of await reportRegion(page).locator('[data-letter]').all()) expect(await letter.locator(':scope > dl > div').count()).toBeLessThanOrEqual(4);
});

// Independent measured accessibility oracle: visible rendered text/controls only.
async function auditPanel(page: Page, root: ReturnType<Page['locator']>, name: string, width: number) {
  const measured = await root.evaluate(root => {
    const rgba = (s: string) => s.match(/[\d.]+/g)!.map(Number);
    const light = (rgb: number[]) => rgb.slice(0, 3).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }).reduce((n, v, i) => n + v * [.2126, .7152, .0722][i], 0);
    function background(el: Element | null): number[] { for (; el; el = el.parentElement) { const c = rgba(getComputedStyle(el).backgroundColor); if (c.length === 3 || c[3] === 1) return c; } return [255, 255, 255]; }
    const texts: { text: string; ratio: number; required: number; size: number }[] = [], clipped: string[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let node;
    while ((node = walker.nextNode())) {
      if (!node.textContent?.trim() || !node.parentElement) continue;
      const range = document.createRange(); range.selectNodeContents(node);
      if (!range.getClientRects().length) continue;
      const style = getComputedStyle(node.parentElement), foreground = light(rgba(style.color)), back = light(background(node.parentElement));
      texts.push({ text: node.textContent.trim(), ratio: (Math.max(foreground, back) + .05) / (Math.min(foreground, back) + .05), required: node.parentElement.closest(':disabled,[aria-disabled="true"]') ? 3 : 4.5, size: parseFloat(style.fontSize) });
      for (const box of range.getClientRects()) if (box.left < -.5 || box.right > innerWidth + .5) clipped.push(node.textContent.trim());
    }
    const controls = [...root.querySelectorAll('button,input,select,summary')].filter(el => el.getClientRects().length).map(el => { const box = el.getBoundingClientRect(); return { text: el.textContent?.trim(), width: box.width, height: box.height, left: box.left, right: box.right }; });
    return { viewport: innerWidth, texts, clipped, controls, overflow: document.documentElement.scrollWidth > innerWidth };
  });
  await mkdir(evidencePath('p6b-prC', 'accessibility'), { recursive: true });
  await writeFile(evidencePath('p6b-prC', 'accessibility', `${name}-${width}.json`), JSON.stringify(measured, null, 2) + '\n', 'utf8');
  expect(measured.overflow).toBe(false); expect(measured.clipped).toEqual([]);
  expect(measured.texts.filter(t => t.ratio + .01 < t.required || t.size < 14)).toEqual([]);
  expect(measured.controls.filter(c => c.width < 24 || c.height < 24 || c.left < -.5 || c.right > width + .5)).toEqual([]);
  // Establish keyboard modality even if the selected tab was just clicked.
  await page.keyboard.press('Tab');
  for (const control of await root.locator('button:not(:disabled):not([tabindex="-1"]),input:not(:disabled),select:not(:disabled)').all()) {
    if (!await control.isVisible()) continue; await tabTo(page, control); await expect(control).toBeFocused();
    const focus = await control.evaluate(el => { const s = getComputedStyle(el); return { style: s.outlineStyle, width: parseFloat(s.outlineWidth), hidden: !!el.closest('[hidden], [aria-hidden="true"]') }; });
    expect(focus.hidden).toBe(false); expect(focus.style, `keyboard outline: ${await control.textContent()}`).not.toBe('none'); expect(focus.width).toBeGreaterThanOrEqual(2);
  }
  if (width === 1280) {
    await mkdir(evidencePath('p6b-prC', 'screenshots'), { recursive: true });
    const reveal = (node: HTMLElement | SVGElement) => { node.scrollIntoView({ block: 'start' }); for (let p = node.parentElement; p; p = p.parentElement) if (p.scrollHeight > p.clientHeight && /auto|scroll/.test(getComputedStyle(p).overflowY)) p.scrollTop = Math.max(0, p.scrollTop - 140); };
    await root.evaluate(reveal); await page.screenshot({ path: evidencePath('p6b-prC', 'screenshots', `${name}-1280.png`) });
    if (name === 'quartermaster-rows') { await reportRegion(page).locator('.letters-grid').evaluate(reveal); await page.screenshot({ path: evidencePath('p6b-prC', 'screenshots', 'steward-quartermaster-1280.png') }); }
  }
}

for (const width of [1280, 1600]) for (const panel of ['smithy-queue', 'brew-tab', 'drug-store-brew', 'quartermaster-rows']) {
  test(`C2 accessibility ${panel} at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    let root;
    if (panel === 'quartermaster-rows') {
      const report = await resolveReport(page); await expectReport(page, report);
      root = page.getByRole('region', { name: 'Quartermaster item details', exact: true });
      const destination = root.getByRole('table', { name: 'Workshop output', exact: true }).getByRole('columnheader', { name: 'Destination', exact: true });
      expect(await destination.evaluate(el => { const range = document.createRange(); range.selectNodeContents(el); return range.getClientRects().length; })).toBe(1);
    } else {
      const s = act(supplied(), 'PLACE_CRAFT_ORDER', { tileId: 'spec-2', recipeId: 'upgrade-rare-ring-player', itemId: 1 });
      await importLife(page, s); await selectPlot(page, panel === 'smithy-queue' ? 'spec-2' : panel === 'brew-tab' ? 'service-1' : 'slum-1');
      if (panel !== 'smithy-queue') await page.getByRole('tab', { name: 'Brew', exact: true }).click();
      root = panel === 'smithy-queue' ? smithy(page) : page.getByRole('region', { name: 'Potion services', exact: true });
    }
    await auditPanel(page, root, panel, width);
  });
}

for (const width of [320, 375]) test(`C2 new workshops and report reflow at ${width}`, async ({ page }) => {
  await page.setViewportSize({ width, height: 812 });
  await importLife(page, supplied()); await selectPlot(page, 'spec-2'); await auditPanel(page, smithy(page), 'smithy-reflow', width);
  await selectPlot(page, 'service-1'); await page.getByRole('tab', { name: 'Brew', exact: true }).click();
  await auditPanel(page, page.getByRole('region', { name: 'Potion services', exact: true }), 'brew-reflow', width);
  const report = await resolveReport(page); await expectReport(page, report);
  await auditPanel(page, page.getByRole('region', { name: 'Quartermaster item details', exact: true }), 'report-reflow', width);
});
