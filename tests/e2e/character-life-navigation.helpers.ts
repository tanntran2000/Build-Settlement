import { expect,type Locator,type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { createCharacterLifeSession,DEFAULT_PLAYER_DRAFT,ITEM_CATALOG,RECIPES,isCharacterLifeSessionState,TRIAL_BUILDINGS,WEEKLY_RESOURCE_KEYS,type CharacterLifeSessionState,type DifficultyId,type TileTrialReport } from '../../packages/core/src/index.ts';
import { withNpcs } from '../../packages/core/src/__tests__/helpers/npcs.ts';
import { generateNpc } from '../../packages/core/src/world/npc-generator.ts';
import { serializeCharacterLifeSave } from '../../packages/persistence/src/character-life-save.ts';
import { observeCharacterLife } from '../../packages/simulation/src/character-life-observation.ts';
import type { LifeDestination } from '../../packages/ui/src/character-life-navigation.ts';

export function makeLife(seed = 12345): CharacterLifeSessionState {
  const result = createCharacterLifeSession(seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
  expect(result.success).toBe(true);
  if (!result.success) throw new Error(result.error.message);
  expect(isCharacterLifeSessionState(result.value)).toBe(true);
  return result.value;
}

export const BROWSER_NPC_KEYS = [
  { week: 1, source: 'guild', slot: 0 },
  { week: 1, source: 'guild', slot: 1 },
  { week: 1, source: 'guild', slot: 2 },
] as const;
export const BROWSER_NPC_IDS = ['npc_w1_guild_0', 'npc_w1_guild_1', 'npc_w1_guild_2'] as const;

export function withBrowserNpcs(session: CharacterLifeSessionState): CharacterLifeSessionState {
  return withNpcs(session, BROWSER_NPC_KEYS);
}

export function makeLifeWithNpcs(seed = 12345): CharacterLifeSessionState {
  return withBrowserNpcs(makeLife(seed));
}

export function withOnePlaceLeft(session: CharacterLifeSessionState, ...tileIds: string[]): CharacterLifeSessionState {
  const next = structuredClone(session);
  for (const [index, tileId] of tileIds.entries()) {
    const resident = generateNpc(next.outside.seed, next.city.world.week, 'guild', index, 3);
    const id = `browser-resident-${tileId}`;
    resident.npc.character.id = id;
    resident.npc.character.name = `Resident ${tileId}`;
    resident.profile.id = id;
    resident.npc.household.home = 'estate-2';
    resident.npc.postTileId = tileId;
    resident.npc.postLead = true;
    next.npcs.push(resident.npc);
    next.profiles.push(resident.profile);
  }
  expect(isCharacterLifeSessionState(next)).toBe(true);
  return next;
}

export async function seedBrowserNpcs(page: Page, prepare: (session: CharacterLifeSessionState) => void = () => {}): Promise<void> {
  const before = await exportLife(page);
  const session = withBrowserNpcs(before);
  prepare(session);
  await importLife(page, session);
}

export const charactersView = (page: Page) => page.locator('[data-life-view="characters"]');
export const characterWindow = (page: Page) => charactersView(page).getByRole('region', { name: 'Character window', exact: true });
export const characterTabs = (page: Page) => characterWindow(page).locator('.profile > [role="tablist"]');
export const characterPanel = (page: Page) => characterWindow(page).locator('.profile > [role="tabpanel"]');
export const npcSheetTabs = (page: Page) => characterPanel(page).getByRole('tablist', { name: 'NPC sheet', exact: true });

export function observeSheetLife(session: CharacterLifeSessionState, report: Readonly<TileTrialReport> | null) {
  const week = session.city.world.week;
  const npcs = session.npcs.map(npc => ({
    ...npc,
    character: { ...npc.character, age: Math.floor((week - npc.life.birthWeek) / 40) },
  }));
  return observeCharacterLife({ ...session, npcs }, report);
}

// Traverse the real tab order; never manufacture focus or skip hidden-view checks.
export async function tabTo(page: Page, target: Locator) {
  await expect(target).toBeVisible();
  for (let step = 0; step < 160; step++) {
    if (await target.evaluate(node => node === document.activeElement)) return;
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('[hidden], [aria-hidden="true"]'))).toBe(false);
  }
  throw Error(`Control unreachable after 160 Tabs: ${await target.getAttribute('id') ?? await target.textContent()}`);
}

export async function keyActivate(page: Page, target: Locator) {
  await tabTo(page, target); await page.keyboard.press('Enter');
}

export async function keyGo(page: Page, destination: LifeDestination) {
  if (await page.locator('dialog:modal').count()) await keyActivate(page, page.getByRole('dialog').getByRole('button', { name: 'Close', exact: true }));
  await keyActivate(page, page.locator(`#life-nav-${destination === 'reports' ? 'report' : destination}`));
  await expect(page.locator(`[data-life-view="${destination}"]`)).toBeVisible();
}

export async function keyText(page: Page, target: Locator, value: string) {
  await tabTo(page, target); await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.type(value);
}

export async function keyPost(page: Page, target: Locator, value: string) {
  await tabTo(page, target);
  const values = await target.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value));
  expect(values).toContain(value);
  await page.keyboard.press('Home');
  for (let i = 0; i < values.indexOf(value); i++) await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Tab');
  await expect(target).toHaveValue(value);
}

export async function watchTurnStatus(page: Page) {
  await page.locator('aside p[aria-atomic="true"]').evaluate(node => {
    const texts: string[] = [];
    const modal: boolean[] = [];
    const watched = node as HTMLElement & { mutations: string[]; modalAtMutation: boolean[] };
    watched.mutations = texts; watched.modalAtMutation = modal;
    new MutationObserver(() => { texts.push(node.textContent ?? ''); modal.push(!!node.closest('dialog:modal')); }).observe(node, { childList: true, characterData: true, subtree: true });
  });
}

export async function turnStatuses(page: Page) {
  return page.locator('aside p[aria-atomic="true"]').evaluate(node => (node as HTMLElement & { mutations: string[] }).mutations);
}
export async function selectPerson(page: Page, id: string) {
  await go(page, 'characters');
  await charactersView(page).getByTestId(`character-${id}`).click();
  await expect(characterWindow(page)).toHaveAttribute('data-character-id', id);
  return characterWindow(page);
}

export async function selectArea(page: Page, name: string) {
  const tab = characterTabs(page).getByRole('tab', { name, exact: true });
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  return characterPanel(page);
}

export async function selectNpcSheetTab(page: Page, name: string) {
  const tab = npcSheetTabs(page).getByRole('tab', { name, exact: true });
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  const panel = characterPanel(page).getByRole('tabpanel', { name, exact: true });
  await expect(panel).toBeVisible();
  return panel;
}

export async function expectOneCharacterWindow(page: Page) {
  const characters = charactersView(page), window = characterWindow(page);
  const tabs = characterTabs(page), panel = characterPanel(page);
  await expect(window).toHaveCount(1);
  await expect(tabs).toHaveCount(1);
  await expect(tabs.getByRole('tab')).toHaveText(['Description', 'Inventory', 'Work', 'Relations']);
  await expect(panel).toHaveCount(1);
  const hasSheet = await window.getAttribute('data-character-id') !== 'player' &&
    await tabs.getByRole('tab', { name: 'Description', exact: true, selected: true }).count() === 1;
  await expect(characters.getByRole('tablist')).toHaveCount(hasSheet ? 2 : 1);
  await expect(characters.getByRole('tabpanel')).toHaveCount(hasSheet ? 2 : 1);
  expect(await characters.locator('[role=tabpanel]').count()).toBe(hasSheet ? 7 : 1);
  if (hasSheet) await expect(npcSheetTabs(page).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'Relationship', 'Body', 'History']);
}

export async function go(page: Page, destination: LifeDestination): Promise<void> {
  if (await page.locator('dialog:modal').count()) await page.getByRole('dialog').getByRole('button', { name: 'Close', exact: true }).click();
  await page.locator(`#life-nav-${destination === 'reports' ? 'report' : destination}`).click();
  await expect(page.locator(`[data-life-view="${destination}"]`)).toBeVisible();
}

export async function importLife(page: Page, session: CharacterLifeSessionState): Promise<void> {
  const encoded = serializeCharacterLifeSave(session);
  expect(encoded.success).toBe(true);
  if (!encoded.success) throw new Error(encoded.error.message);
  const inGame = await page.getByTestId('life-shell').count() > 0;
  if (inGame) await go(page, 'session');
  await page.getByLabel('Import checkpoint', { exact: true }).setInputFiles({ name: 'life.json', mimeType: 'application/json', buffer: Buffer.from(encoded.text) });
  await expect(page.getByTestId('life-shell')).toBeVisible();
  if (inGame) await expect(page.locator('[aria-label="Planning checkpoints"] [role="status"]')).toHaveText('Checkpoint imported. Planning restored.');
}

export async function exportLife(page: Page): Promise<CharacterLifeSessionState> {
  await go(page, 'session');
  const button = page.getByRole('button', { name: 'Export checkpoint', exact: true });
  await expect(button).toBeEnabled();
  const pending = page.waitForEvent('download');
  await button.click();
  const download = await pending;
  expect(download.suggestedFilename()).toMatch(/^haven-world-life-week-\d+\.json$/);
  const state = JSON.parse(await readFile((await download.path())!, 'utf8')).state;
  expect(isCharacterLifeSessionState(state)).toBe(true);
  expect(download.suggestedFilename()).toBe(`haven-world-life-week-${state.city.world.week}.json`);
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled',
    state.city.society?.pendingCard || state.player.purse.robbery ? 'true' : 'false');
  return state;
}

// Independent integer formatter: report expectations must not share the production formatter.
export function reportUnits(value: number): string {
  expect(Number.isSafeInteger(value)).toBe(true);
  const milli = BigInt(Math.abs(value));
  const fraction = String(milli % 1000n).padStart(3, '0').replace(/0+$/, '');
  return `${value < 0 || Object.is(value, -0) ? '-' : ''}${(milli / 1000n).toLocaleString('en-US')}${fraction ? `.${fraction}` : ''}`;
}

export function reportMilli(text: string): number {
  expect(text).toMatch(/^-?(?:0|[1-9]\d{0,2}(?:,\d{3})*)(?:\.\d{1,3})?$/);
  const [whole, fraction = ''] = text.replace(/^-/, '').replaceAll(',', '').split('.');
  const milli = BigInt(whole) * 1000n + BigInt(fraction.padEnd(3, '0'));
  expect(milli <= BigInt(Number.MAX_SAFE_INTEGER)).toBe(true);
  return (text.startsWith('-') ? -1 : 1) * Number(milli);
}

// Independent UI oracles; never import the production calendar or fulfillment projection.
export function reportWeek(text: string): number {
  const match = text.match(/^Week (\d+) · Year (\d+) report$/);
  expect(match).not.toBeNull();
  const weekOfYear = Number(match![1]), year = Number(match![2]);
  expect(Number.isSafeInteger(year) && year >= 1).toBe(true);
  expect(Number.isInteger(weekOfYear) && weekOfYear >= 1 && weekOfYear <= 40).toBe(true);
  const absolute = (year - 1) * 40 + weekOfYear;
  expect(Number.isSafeInteger(absolute)).toBe(true);
  return absolute;
}

export function reportFulfillment(supplied: number, demand: number): string {
  if (demand === 0) return 'No demand';
  return `${Number(BigInt(supplied) * 10000n / BigInt(demand)) / 100}%`;
}

export const requirementsRegion = (page: Page) => page.getByRole('region', { name: 'City Requirements', exact: true });

export async function expectRequirements(page: Page, report: Readonly<TileTrialReport> | null) {
  const strip = requirementsRegion(page);
  await expect(strip).toBeVisible();
  if (!report) {
    await expect(strip.getByText('No resolved week yet', { exact: true })).toBeVisible();
    expect(await strip.textContent()).not.toContain('%');
    await expect(strip.locator('[data-fulfillment-track]')).toHaveCount(0);
    return;
  }
  const label = strip.getByText(/^Last resolved week:/);
  expect(reportWeek((await label.textContent())!.replace('Last resolved week: ', '') + ' report')).toBe(report.week);
  for (const [key, supplied, demand] of [['food', report.foodConsumedMilli, report.foodDemandMilli], ['goods', report.goods.servedMilli, report.goods.demandMilli]] as const) {
    const row = strip.getByTestId(`life-requirement-${key}`);
    await expect(row).toHaveText(`${reportUnits(supplied)} / ${reportUnits(demand)} · ${reportFulfillment(supplied, demand)}`);
    const track = strip.locator(`[data-fulfillment-track="${key}"]`);
    if (demand === 0) {
      expect(await row.textContent()).not.toContain('%');
      await expect(track).toHaveCount(0);
    } else {
      await expect(track).toHaveAttribute('aria-hidden', 'true');
      await expect(track).toHaveCSS('height', '8px');
      expect(await track.locator('span').evaluate(node => node.style.width)).toBe(reportFulfillment(supplied, demand));
    }
  }
}

// Selectively adapted from QOL 8c8505f: fixture data only, no historical verdicts.
export function reportFixture(kind: 'shortage' | 'zero' | 'precision' | 'service' | 'empty'): CharacterLifeSessionState {
  const s = makeLifeWithNpcs(), settlement = s.city.world.settlements[s.city.world.activeSettlementId!];
  if (kind === 'shortage') {
    settlement.inventory.food = 0; settlement.inventory.wheat = 0;
    for (const tile of s.city.tiles) if (tile.building) tile.building.workers = 0;
  } else if (kind === 'zero') {
    for (const cohort of settlement.cohorts) cohort.count = 0;
    for (const tile of s.city.tiles) if (tile.building) tile.building.workers = 0;
    Object.assign(s.city.society!.classes,{free:0,makers:{common:0,elite:0},luminaries:{common:0,elite:0},merchants:{common:0,elite:0},bound:{free:0,makers:0,luminaries:0,merchants:0}});
    settlement.inventory.gold = 0;
  } else if (kind === 'precision') {
    settlement.inventory.gold = 100001; settlement.inventory.wheat = 100001;
    settlement.inventory.food = 1;
    settlement.inventory.wood = 1000001;
    s.city.tiles.find(t => t.id === 'field-1')!.building!.workers = 0;
    s.city.tiles.find(t => t.id === 'plain-1')!.building!.workers = 1;
  } else if (kind === 'service') {
    s.city.tiles.find(t=>t.id==='plain-1')!.building!.workers=1;
    for (const [id, operation, workers] of [['forest-1', 'logging', 2], ['ore-1', 'mine', 1], ['plain-2', 'goods', 1]] as const) {
      const typeId = Object.entries(TRIAL_BUILDINGS).find(([, d]) => d.operation === operation)![0];
      s.city.tiles.find(t => t.id === id)!.building = { typeId, level: 1, workers, enabled: true };
    }
  } else {
    for (const tile of s.city.tiles) if (tile.building && !tile.id.startsWith('estate-')) Object.assign(tile.building, { enabled: false, workers: 0 });
  }
  expect(isCharacterLifeSessionState(s)).toBe(true);
  return s;
}

export const reportRegion = (page: Page) => page.locator('[data-life-view="reports"][data-life-window="report"] [aria-label="Weekly city report"]');

export async function openReportDetails(page: Page, ...ids: string[]): Promise<void> {
  for (const id of ids) {
    const details = reportRegion(page).locator(`[data-letter="${id}"] > details`);
    if (await details.getAttribute('open') === null) await details.locator(':scope > summary').click();
  }
}

// Read visible tables inside the existing Steward/Quartermaster Details disclosures.
// Read visible cell text; never copy expected.items or a JSON parity payload.
async function readItemReport(panel: Locator): Promise<TileTrialReport['items']> {
  const quartermaster = panel.getByRole('region', { name: 'Quartermaster item details', exact: true });
  const steward = panel.getByRole('region', { name: 'Steward item details', exact: true });
  await expect(quartermaster).toBeVisible();
  await expect(steward).toBeVisible();
  async function rows(region: Locator, name: string, columns: string[]): Promise<string[][]> {
    const table = region.getByRole('table', { name, exact: true });
    await expect(table).toBeVisible();
    await expect(table.getByRole('columnheader')).toHaveText(columns);
    const values: string[][] = [];
    for (const row of await table.locator('tbody > tr').all()) {
      const cells = await row.locator('th,td').allTextContents();
      expect(cells).toHaveLength(columns.length);
      values.push(cells.map(value => value.trim()));
    }
    return values;
  }
  function definition(name: string): string {
    const matches = Object.entries(ITEM_CATALOG).filter(([, item]) => item.name === name);
    expect(matches).toHaveLength(1);
    return matches[0][0];
  }
  function goal(label: string): NonNullable<TileTrialReport['items']['legendary']>['goal'] {
    const goals = { 'Calm city': 'calm', 'Authority 90+ for 4 weeks': 'authority', 'Week 52': 'week52', 'Research complete': 'research' } as const;
    expect(Object.hasOwn(goals, label)).toBe(true);
    return goals[label as keyof typeof goals];
  }
  const materials = (await rows(quartermaster, 'Materials this week', ['Plot', 'Material', 'Outcome'])).map(([tileId, name, outcome]) => {
    expect(['Kept', 'Lost: stack full (999)']).toContain(outcome);
    return { tileId, materialId: definition(name), lost: outcome === 'Lost: stack full (999)' };
  });
  const foundRows = await rows(quartermaster, 'Item found', ['Item', 'Outcome']);
  expect(foundRows.length).toBeLessThanOrEqual(1);
  let found: TileTrialReport['items']['found'] = null;
  if (foundRows.length) {
    const [name, outcome] = foundRows[0];
    expect(['Inventory', 'Temporary storage', 'Lost: inventory and temporary storage full']).toContain(outcome);
    found = { defId: definition(name), stored: outcome === 'Temporary storage', lost: outcome === 'Lost: inventory and temporary storage full' };
  }
  const expired = (await rows(quartermaster, 'Expired items', ['Item'])).map(([name]) => definition(name));
  const legendaryRows = await rows(steward, 'Legendary rewards', ['Goal', 'Item']);
  expect(legendaryRows.length).toBeLessThanOrEqual(1);
  const legendary = legendaryRows.length ? { goal: goal(legendaryRows[0][0]), defId: definition(legendaryRows[0][1]) } : null;
  const pendingLegendary = (await rows(steward, 'Rewards waiting', ['Goal', 'Status'])).map(([label, status]) => {
    expect(status).toBe('Make room in inventory or temporary storage.');
    return goal(label);
  });
  const recovery = quartermaster.getByRole('group', { name: 'Recovery this week', exact: true });
  await expect(recovery).toBeVisible();
  await expect(recovery.locator('dt')).toHaveText(['Hospital operated', 'Regeneration']);
  const values = await recovery.locator('dd').allTextContents();
  expect(values).toHaveLength(2);
  expect(['Yes', 'No']).toContain(values[0]);
  expect(values[1]).toMatch(/^\+\d+$/);
  const result: TileTrialReport['items'] = { materials, found, expired, legendary, hospitalOperated: values[0] === 'Yes', regen: Number(values[1].slice(1)) };
  if (pendingLegendary.length) result.pendingLegendary = pendingLegendary;
  const outputTable = quartermaster.getByRole('table', { name: 'Workshop output', exact: true });
  expect(await outputTable.count()).toBeLessThanOrEqual(1);
  if (await outputTable.count()) {
    const outputRows = await rows(quartermaster, 'Workshop output', ['Plot', 'Work', 'Output', 'Destination']);
    expect(outputRows.length).toBeGreaterThan(0);
    const places = { Inventory: 'inventory', 'Potion inventory': 'consumables', 'Material stack': 'materials', 'Temporary storage': 'storage', 'Waiting for room': 'ready' } as const;
    result.crafted = outputRows.map(([tileId, work, name, destination]) => {
      const output = definition(name);
      const matches = Object.entries(RECIPES).filter(([, recipe]) => recipe.output === output);
      expect(matches).toHaveLength(1);
      const [recipeId, recipe] = matches[0];
      expect(work).toBe(recipe.kind === 'refine' ? 'Refined' : ITEM_CATALOG[output].category === 'consumable' ? 'Brewed' : 'Crafted');
      expect(Object.hasOwn(places, destination)).toBe(true);
      return { tileId, recipeId, output, place: places[destination as keyof typeof places] };
    });
  }
  const idleTable = quartermaster.getByRole('table', { name: 'Idle workshops', exact: true });
  expect(await idleTable.count()).toBeLessThanOrEqual(1);
  if (await idleTable.count()) {
    const idleRows = await rows(quartermaster, 'Idle workshops', ['Plot', 'Status']);
    expect(idleRows.length).toBeGreaterThan(0);
    result.workshopsIdle = idleRows.map(([tileId, status]) => {
      expect(status).toBe('No orders completed. Check workers, supplies and upkeep.');
      return tileId;
    });
  }
  return result;
}

// Read every rendered report field, including the NPC life rows.
export async function expectReport(
  page: Page, expected: Readonly<TileTrialReport>, difficulty: DifficultyId = 'normal',
): Promise<TileTrialReport> {
  const panel = reportRegion(page), u = reportUnits;
  await expect(panel.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
  // Open base letters for visible text/table assertions; read other parity attributes while closed.
  const closedLetters = [];
  for (const details of await panel.locator('[data-letter="steward"] > details, [data-letter="quartermaster"] > details, [data-letter="census"] > details').all()) {
    if (await details.getAttribute('open') === null) {
      closedLetters.push(details);
      await details.locator(':scope > summary').click();
    }
  }
  const heading = panel.getByRole('heading', { name: /^Week .* report$/ });
  await expect(heading).toBeVisible();
  const absoluteWeek = reportWeek((await heading.textContent())!);
  expect(absoluteWeek).toBe(expected.week);
  for (const name of ['Needs and services', 'Gold and upkeep', 'Population and happiness']) await expect(panel.getByRole('heading', { name, exact: true })).toBeVisible();
  await expect(panel.getByText(`Food consumed: ${u(expected.foodConsumedMilli)} / ${u(expected.foodDemandMilli)} · ${reportFulfillment(expected.foodConsumedMilli, expected.foodDemandMilli)}.`, { exact: true })).toBeVisible();
  await expect(panel.getByText(`Food unmet: ${u(expected.foodDemandMilli - expected.foodConsumedMilli)}.`, { exact: true })).toBeVisible();
  await expect(panel.getByText(`Goods unmet: ${u(expected.goods.demandMilli - expected.goods.servedMilli)}.`, { exact: true })).toBeVisible();
  const goods = panel.getByTestId('trial-goods');
  await expect(goods).toHaveText(`Goods service: ${u(expected.goods.servedMilli)} / ${u(expected.goods.demandMilli)} · ${expected.goods.demandMilli === 0 ? 'No demand' : `${expected.goods.fulfillmentBps / 100}%`}. Materials used once: ${u(expected.goods.woodUsed)} Wood, ${u(expected.goods.ironUsed)} Iron. Revenue: ${u(expected.goods.revenueMilli)} Gold.`);
  const tax = panel.getByText(/^Tax:/);
  await expect(tax).toHaveText(`Tax: ${u(expected.taxMilli)} Gold. Upkeep covered: ${u(expected.upkeepPaidMilli)} Gold; unfunded: ${u(expected.unpaidUpkeepMilli)} Gold (no debt). Farm batch payment: ${u(expected.farmBatchGoldMilli)} Gold; extra Farm upkeep: ${u(expected.farmExtraUpkeepMilli)} Gold.`);
  await expect(tax).toBeVisible();
  const happiness = panel.getByText(/^Happiness:/);
  await expect(happiness).toHaveText(`Happiness: ${expected.happinessBefore} → ${expected.happinessAfter}.`);
  const table = panel.getByRole('table', { name: 'Weekly stock ledger', exact: true });
  await expect(table.getByRole('columnheader')).toHaveText(['Stock', 'Before', 'Stock change', 'After']);
  for (const th of await table.getByRole('columnheader').all()) await expect(th).toHaveAttribute('scope', 'col');
  const before = {} as TileTrialReport['before'], after = {} as TileTrialReport['after'];
  const milli = reportMilli;
  for (const key of WEEKLY_RESOURCE_KEYS) {
    const row = table.getByRole('row').filter({ has: page.getByRole('rowheader', { name: key, exact: true }) });
    await expect(row.getByRole('rowheader')).toHaveAttribute('scope', 'row');
    await expect(row.locator('th,td')).toHaveText([key, u(expected.before[key]), u(expected.after[key] - expected.before[key]), u(expected.after[key])]);
    const cells = await row.getByRole('cell').allTextContents();
    before[key] = milli(cells[0]); after[key] = milli(cells[2]);
    expect(milli(cells[1])).toBe(after[key] - before[key]);
  }
  const activity = panel.locator('details:has(> summary:text-is("Building activity"))');
  const calculation = panel.locator('details:has(> summary:text-is("How this is calculated"))');
  const activityOpen = await activity.getAttribute('open') !== null, calculationOpen = await calculation.getAttribute('open') !== null;
  if (!activityOpen) await activity.locator('summary').click();
  await expect(activity.locator('li')).toHaveText([...expected.activities]);
  if (!expected.activities.length) await expect(activity.getByText('No building activity recorded.', { exact: true })).toBeVisible();
  if (!calculationOpen) await calculation.locator('summary').click();
  await expect(calculation.getByText('Stock change is closing stock minus opening stock for this resolved week. It is not gross production or a forecast.', { exact: true })).toBeVisible();
  await expect(calculation.getByText(/^TRIAL: each class eats/)).toBeVisible();
  const g = (await goods.textContent())!.match(/Goods service: ([\d,]+(?:\.\d+)?) \/ ([\d,]+(?:\.\d+)?) · (No demand|[\d.]+%). Materials used once: ([\d,]+(?:\.\d+)?) Wood, ([\d,]+(?:\.\d+)?) Iron. Revenue: ([\d,]+(?:\.\d+)?) Gold\./)!;
  const t = (await tax.textContent())!.match(/[\d,]+(?:\.\d+)?(?= Gold)/g)!, h = (await happiness.textContent())!.match(/\d+(?:\.\d+)?/g)!;
  const food = (await panel.getByText(/^Food consumed:/).textContent())!.match(/[\d,]+(?:\.\d+)?/g)!;
  if (expected.goods.demandMilli === 0) {
    expect(g[3]).toBe('No demand');
    expect(milli(g[1])).toBe(0); expect(milli(g[2])).toBe(0);
    expect(await goods.textContent()).not.toContain('%');
  }
  if (expected.foodDemandMilli === 0) {
    const foodRow = panel.getByText(/^Food consumed:/);
    await expect(foodRow).toContainText('No demand');
    expect(await foodRow.textContent()).not.toContain('%');
    expect(food.slice(0, 2).map(milli)).toEqual([0, 0]);
  }
  // Zero-demand BPS comes only from the executor, not an invented UI percentage.
  const actual: TileTrialReport = {
    week: absoluteWeek, before, after,
    items: await readItemReport(panel),
    taxMilli: milli(t[0]), upkeepPaidMilli: milli(t[1]), unpaidUpkeepMilli: milli(t[2]), farmBatchGoldMilli: milli(t[3]), farmExtraUpkeepMilli: milli(t[4]),
    foodConsumedMilli: milli(food[0]), foodDemandMilli: milli(food[1]), happinessBefore: Number(h[0]), happinessAfter: Number(h[1]),
    goods: { servedMilli: milli(g[1]), demandMilli: milli(g[2]), fulfillmentBps: expected.goods.demandMilli === 0 ? expected.goods.fulfillmentBps : milli(g[3].slice(0, -1)) / 10, woodUsed: milli(g[4]), ironUsed: milli(g[5]), revenueMilli: milli(g[6]) },
    activities: await activity.locator('li').allTextContents(),
  };
  if (expected.goodsStock) {
    const flow = panel.getByTestId('goods-stock-flow'), f = expected.goodsStock;
    await expect(flow).toHaveText(`Goods stock: opening ${u(f.openingMilli)} · produced ${u(f.producedMilli)} · distributed ${u(f.distributedMilli)} · closing ${u(f.closingMilli)}. Demand ${u(f.demandMilli)}; unmet ${u(f.unmetMilli)}; capacity ${u(f.capacityMilli)}; limited by ${f.limitedBy}.`);
    const text = (await flow.textContent())!, amounts = text.match(/[\d,]+(?:\.\d+)?/g)!.map(milli);
    actual.goodsStock = { openingMilli: amounts[0], producedMilli: amounts[1], distributedMilli: amounts[2], closingMilli: amounts[3], demandMilli: amounts[4], unmetMilli: amounts[5], capacityMilli: amounts[6], limitedBy: text.match(/limited by (none|stock|capacity)/)![1] as typeof f.limitedBy };
  } else await expect(panel.getByTestId('goods-stock-flow')).toHaveCount(0);
  if (expected.immigration) {
    const i = expected.immigration;
    const population = panel.getByTestId('trial-immigration');
    await expect(population).toHaveText(`Population: ${i.populationBefore} → ${i.populationAfter} · ${i.arrivals} arrivals · Available next week.`);
    const detail = calculation.getByText(/^Immigration target:/);
    await expect(detail).toHaveText(`Immigration target: ${i.target}. Useful worker slots: ${i.usefulWorkerSlots}. Renewable Food: ${u(i.renewableFoodMilli)}. Reason: ${i.reason}.`);
    const p = (await population.textContent())!.match(/\d+/g)!, d = (await detail.textContent())!.match(/Immigration target: (\d+). Useful worker slots: (\d+). Renewable Food: ([\d,]+(?:\.\d+)?). Reason: ([\w-]+)\./)!;
    actual.immigration = { populationBefore: Number(p[0]), populationAfter: Number(p[1]), arrivals: Number(p[2]), target: Number(d[1]), usefulWorkerSlots: Number(d[2]), renewableFoodMilli: milli(d[3]), reason: d[4] as typeof i.reason };
  } else await expect(panel.getByTestId('trial-immigration')).toHaveCount(0);
  if (!activityOpen) await activity.locator('summary').click();
  if (!calculationOpen) await calculation.locator('summary').click();
  if(expected.outside){
    const region=panel.getByRole('region',{name:'Outside report',exact:true});
    const outside:NonNullable<TileTrialReport['outside']>={producedMilli:{wood:0,iron:0,stone:0,wool:0,herbs:0,cloth:0},stocksBefore:{stone:0,wool:0,cloth:0,herbs:0},stocksAfter:{stone:0,wool:0,cloth:0,herbs:0},hospitalsIdle:[],cleared:[],researchCompleted:[],exhausted:[],spoiledMilli:{}};
    for(const good of Object.keys(outside.producedMilli) as (keyof typeof outside.producedMilli)[])outside.producedMilli[good]=reportMilli((await region.locator(`[data-outside-produced="${good}"]`).textContent())!);
    for(const good of Object.keys(outside.stocksBefore) as (keyof typeof outside.stocksBefore)[]){const [before,after]=(await region.locator(`[data-outside-stock="${good}"]`).textContent())!.split(' / ');outside.stocksBefore[good]=reportMilli(before);outside.stocksAfter[good]=reportMilli(after);}
    for(const line of await region.locator('p').allTextContents()){
      let match=line.match(/^([\d,.]+) (\w+) spoiled: storage full\.$/);
      if(match){outside.spoiledMilli[match[2].toLowerCase() as keyof typeof outside.spoiledMilli]=reportMilli(match[1]);continue;}
      match=line.match(/^(.+): deposit exhausted; the (.+) closed and the plot is now plain\.$/);
      if(match){expect(match[2]).toBe(match[1].startsWith('ore-')?'Iron Mine':'Quarry');outside.exhausted.push(match[1]);continue;}
      match=line.match(/^(.+) cleared\.$/);if(match){outside.cleared.push(match[1]);continue;}
      const researchLabels={'deep-mining':'Deep Mining','watch-patrols':'Watch Patrols','barracks-drill':'Barracks Drill'} as const;
      const topic=(Object.keys(researchLabels) as (keyof typeof researchLabels)[]).find(key=>line===`Research completed: ${researchLabels[key]}.`);
      if(topic){outside.researchCompleted.push(topic);continue;}
      match=line.match(/^(.+): Hospital idle, no Herbs\.$/);if(match){outside.hospitalsIdle.push(match[1]);continue;}
      throw Error(`Unknown Outside report line: ${line}`);
    }
    actual.outside=outside;
  }
  if(expected.order){
    const captainDetails=panel.locator('[data-letter="captain"] > details');
    const captainWasOpen=await captainDetails.getAttribute('open')!==null;
    await openReportDetails(page,'captain');
    try {
    const region=panel.getByRole('region',{name:'Order',exact:true});
    await expect(region).toBeVisible();
    const order:NonNullable<TileTrialReport['order']>={soldiers:Number(await region.getAttribute('data-order-soldiers')),garrisonSecurity:Number(await region.getAttribute('data-order-garrison-security')),before:{security:0,crime:0,authority:0},after:{security:0,crime:0,authority:0},targets:{security:0,crime:0,authority:0},theftMilli:{},tensionAdded:0,satisfactionLost:0,taxModifierBps:0,taxDeltaMilli:0,arrivalsBudgetBefore:0,arrivalsBudgetAfter:0};
    for(const key of ['security','crime','authority'] as const){
      const value=region.locator(`[data-order-value="${key}"]`);
      await expect(value).toBeVisible();
      const text=(await value.textContent())!;
      const values=text.match(/\d+/g)!.map(Number);
      [order.before[key],order.after[key],order.targets[key]]=values;
    }
    const calculation=region.locator('details:has(> summary:text-is("Order calculation"))');
    const calculationWasOpen=await calculation.getAttribute('open')!==null;
    if(!calculationWasOpen)await calculation.locator(':scope > summary').click();
    try {
    for(const value of await region.locator('[data-order-theft], [data-order-detail]').all())await expect(value).toBeVisible();
    for(const entry of await region.locator('[data-order-theft]').evaluateAll(nodes=>nodes.map(n=>({key:n.getAttribute('data-order-theft')!,text:n.textContent!}))))order.theftMilli[entry.key as keyof typeof order.theftMilli]=reportMilli(entry.text);
    for(const key of ['taxModifierBps','taxDeltaMilli','arrivalsBudgetBefore','arrivalsBudgetAfter','tensionAdded','satisfactionLost'] as const)order[key]=Number(await region.locator(`[data-order-detail="${key}"]`).textContent());
    actual.order=order;
    } finally {
      if(!calculationWasOpen)await calculation.locator(':scope > summary').click();
    }
    } finally {
      if(!captainWasOpen)await captainDetails.locator(':scope > summary').click();
    }
  }
  if(expected.crisis){
    const region=panel.getByRole('region',{name:'Crisis',exact:true,includeHidden:true});
    const fields=await region.evaluate(node=>Object.fromEntries([...node.attributes].filter(a=>a.name.startsWith('data-crisis-')).map(a=>[a.name.slice(12),a.value])));
    const c:NonNullable<TileTrialReport['crisis']>={stageBefore:fields['stage-before'] as NonNullable<TileTrialReport['crisis']>['stageBefore'],stageAfter:fields['stage-after'] as NonNullable<TileTrialReport['crisis']>['stageAfter'],hungry:fields.hungry==='true',hungerStreak:Number(fields['hunger-streak']),calmStreak:Number(fields['calm-streak']),weeksInStage:Number(fields['weeks-in-stage']),cardOpened:(fields['card-opened']||null) as NonNullable<TileTrialReport['crisis']>['cardOpened'],tensionBefore:Number(fields['tension-before']),tensionAfter:Number(fields['tension-after']),promise:null,lastChoice:null};
    const promise=region.locator('[data-crisis-promise]');
    if(await promise.count()){const p=await promise.evaluate(n=>({stage:n.getAttribute('data-crisis-stage'),result:n.getAttribute('data-crisis-result'),tensionDelta:Number(n.getAttribute('data-crisis-tension')),authorityDelta:Number(n.getAttribute('data-crisis-authority'))}));c.promise=p as NonNullable<typeof c.promise>;}
    const choice=region.locator('[data-crisis-choice]');
    if(await choice.count()){const a=await choice.evaluate(n=>({stage:n.getAttribute('data-crisis-stage'),option:n.getAttribute('data-crisis-option'),goldMilli:Number(n.getAttribute('data-crisis-gold'))}));c.lastChoice=a as NonNullable<typeof c.lastChoice>;}
    actual.crisis=c;
  }
  const crime=panel.getByRole('region',{name:'Crime',exact:true,includeHidden:true});
  if(await crime.count()){
    const f=await crime.evaluate(node=>Object.fromEntries([...node.attributes].filter(a=>a.name.startsWith('data-crime-')).map(a=>[a.name.slice(11),a.value])));
    const c:NonNullable<TileTrialReport['crimeEvent']>={standingBefore:Number(f['standing-before']),standingAfter:Number(f['standing-after']),chancePercent:Number(f['chance-percent']),lordHealthLoss:Number(f['lord-health-loss']),event:null};
    if(f.kind){
      const e:NonNullable<typeof c.event>={kind:f.kind as NonNullable<typeof c.event>['kind'],severity:f.severity as NonNullable<typeof c.event>['severity']};
      if(f.target)e.target=f.target as typeof e.target;
      if(f.outcome)e.outcome=f.outcome as typeof e.outcome;
      for(const [attr,key] of [['loss-milli','lossMilli'],['soldiers-killed','soldiersKilled'],['standing-loss','standingLoss'],['authority-loss','authorityLoss']] as const)if(f[attr]!=='')e[key]=Number(f[attr]);
      c.event=e;
    }
    actual.crimeEvent=c;
  }
  const laws=panel.getByRole('region',{name:'Laws',exact:true,includeHidden:true});
  if(await laws.count()) actual.laws=await laws.evaluate(node=>({inForce:JSON.parse(node.getAttribute('data-laws-in-force')!),costs:JSON.parse(node.getAttribute('data-laws-costs')!),unfunded:JSON.parse(node.getAttribute('data-laws-unfunded')!),incomeMilli:Number(node.getAttribute('data-laws-income-milli')),promise:JSON.parse(node.getAttribute('data-laws-promise')!)}));
  const notes = panel.getByRole('region', { name: 'NPC life', exact: true, includeHidden: true });
  if (await notes.count()) {
    await expect(notes).toBeVisible();
    const npcLife: NonNullable<TileTrialReport['npcLife']> = { exhausted: [], recovered: [], birthdays: [] };
    const labels = { exhausted: 'Exhausted', recovered: 'Recovered', birthdays: 'Birthday' };
    const rows = notes.getByRole('listitem', { includeHidden: true });
    await expect(rows).not.toHaveCount(0);
    for (const row of await rows.all()) {
      const kind = await row.getAttribute('data-npc-life-kind');
      const id = await row.getAttribute('data-npc-id');
      if ((kind !== 'exhausted' && kind !== 'recovered' && kind !== 'birthdays') || !id) {
        throw Error('Invalid NPC life report row.');
      }
      const name = row.locator('strong');
      await expect(row).toBeVisible();
      await expect(name).toBeVisible();
      await expect(name).toHaveText(/\S/);
      await expect(row).toHaveText(`${labels[kind]} · ${(await name.innerText()).trim()}`);
      npcLife[kind].push(id);
    }
    actual.npcLife = npcLife;
  }
  const householdUpkeep = panel.locator('[data-letter="steward"] .letter-rows dt:text-is("Household upkeep") + dd');
  if (await householdUpkeep.count()) {
    const amounts = (await householdUpkeep.textContent())?.match(/^([\d,.]+) Gold paid(?: · ([\d,.]+) Gold unpaid)?$/);
    if (!amounts) throw Error('Invalid Household upkeep ledger value.');
    const [, paid, unpaid] = amounts;
    actual.householdUpkeep = { paidMilli: milli(paid), unpaidMilli: unpaid === undefined ? 0 : milli(unpaid) };
  }
  const householdRows = panel.locator('[data-household-kind]');
  if (await householdRows.count()) {
    const household: NonNullable<TileTrialReport['household']> = {
      bought: [], sold: [], released: [], left: [], lotsToRivals: [], wagesPaidMilli: 0, unpaid: [], notices: [],
    };
    for (const row of await householdRows.all()) {
      const kind = await row.getAttribute('data-household-kind');
      const value = (await row.locator('strong').innerText()).trim();
      await expect(row).toBeVisible();
      if (kind === 'lotsToRivals') {
        const match = /^(Auction House|Slave Market) · ([\d,.]+) Gold$/.exec(value);
        if (!match) throw Error('Invalid household auction row.');
        await expect(row).toHaveText(`Lot sold to a rival · ${value}`);
        household.lotsToRivals.push({ source: match[1] === 'Auction House' ? 'auction-house' : 'slave-market', priceMilli: milli(match[2]) });
      } else if (kind === 'wagesPaidMilli') {
        const match = /^([\d,.]+) Gold$/.exec(value);
        if (!match) throw Error('Invalid household wage row.');
        await expect(row).toHaveText('Wages paid · ' + value);
        household.wagesPaidMilli = milli(match[1]);
      } else if (kind === 'bought' || kind === 'sold' || kind === 'released' || kind === 'left' || kind === 'unpaid' || kind === 'notices') {
        const labels = { bought: 'Recruited', sold: 'Sold', released: 'Released', left: 'Left', unpaid: 'Wage unpaid', notices: 'Contract notice' };
        if (!value) throw Error('Missing household row name.');
        await expect(row).toHaveText(`${labels[kind]} · ${value}`);
        household[kind].push(value);
      } else throw Error('Unknown household row.');
    }
    actual.household = household;
  }
  const purse = panel.getByTestId('purse-report');
  if (expected.purse) {
    await expect(purse).toBeVisible();
    const amounts = await purse.locator('dd').allTextContents();
    const levy = /^([+\d,.]+) Money · (\d+)% · ([\d,.]+) of ([\d,.]+) Gold paid(?: · ([\d,.]+) Gold shortfall)?$/.exec(amounts[0]);
    const donated = /^(?:−([\d,.]+)|0) Money · (?:\+([\d,.]+)|0) Gold$/.exec(amounts[1]);
    const balance = /^([\d,.]+) Money$/.exec(amounts[2]);
    if (!levy || !donated || !balance) throw Error('Invalid purse report rows.');
    const credit = expected.purse.levyPaidMilli * (difficulty === 'easy' ? 2 : 1);
    expect(levy[1]).toBe(credit === 0 ? '0' : `+${u(credit)}`);
    const robbery = expected.purse.robbery;
    await expect(purse.locator('dt')).toHaveText(['Levy', 'Donation', 'Money after', ...(robbery ? ['Robbery'] : [])]);
    actual.purse = {
      levyPercent: Number(levy[2]), levyDueMilli: milli(levy[4]), levyPaidMilli: milli(levy[3]),
      donationsMilli: donated[1] ? milli(donated[1]) : 0,
      donationGoldMilli: donated[2] ? milli(donated[2]) : 0, moneyAfterMilli: milli(balance[1]),
    };
    if (robbery) {
      const atRisk = u(robbery.excessMilli) + ' Money at risk';
      const labels = { pay: 'Paid', 'chase-success': 'Chase succeeded', 'chase-failure': 'Chase failed', 'let-go': 'Let go' };
      const row = purse.locator('dt:text-is("Robbery") + dd');
      const loss = robbery.outcome === 'pending' ? '' : robbery.lossMilli ? '−' + u(robbery.lossMilli) : '0';
      await expect(row).toHaveText(robbery.outcome === 'pending'
        ? 'Awaiting answer · ' + atRisk : labels[robbery.outcome] + ' · ' + loss + ' Money · ' + atRisk);
      const parsed = (await row.textContent())!.split(' · ');
      const excessMilli = milli(parsed.at(-1)!.replace(' Money at risk', ''));
      if (parsed[0] === 'Awaiting answer') actual.purse.robbery = { outcome: 'pending', excessMilli };
      else {
        const entry = Object.entries(labels).find(([, label]) => label === parsed[0]);
        if (!entry) throw Error('Invalid Robbery report outcome.');
        actual.purse.robbery = { outcome: entry[0] as keyof typeof labels, excessMilli,
          lossMilli: milli(parsed[1].replace(/^−/, '').replace(' Money', '')) };
      }
      expect(actual.purse.robbery).toStrictEqual(robbery);
    }
    const shortfall = actual.purse.levyDueMilli - actual.purse.levyPaidMilli;
    expect(levy[5] ? milli(levy[5]) : 0).toBe(shortfall);
  } else await expect(purse).toHaveCount(0);
  const mansion = panel.locator('[data-letter="steward"] .letter-rows dt:text-is("Mansion") + dd');
  const needs = panel.locator('[data-letter="steward"] .letter-rows dt:text-is("Needs") + dd');
  await expect(mansion).toHaveCount(expected.mansion ? 1 : 0);
  await expect(needs).toHaveCount(expected.mansion ? 1 : 0);
  if (expected.mansion) {
    const value = (await mansion.textContent()) ?? '';
    const parts = /^Comfort ([\d,]+) \/ ([\d,]+) · Upkeep ([\d,.]+) Gold (paid|unpaid) · Authority \+([\d,]+)$/.exec(value);
    if (!parts) throw Error('Invalid Mansion row: ' + value);
    const needsValue = (await needs.textContent()) ?? '';
    const number = '(\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?)';
    const needsParts = new RegExp(
      '^Stress ' + number + ' → ' + number + ' · Arousal ' + number + ' → ' + number +
      ' · Lust ' + number + ' · Points (\\d+) / (\\d+) · Grace (active|ended)$',
    ).exec(needsValue);
    if (!needsParts) throw Error('Invalid Needs row: ' + needsValue);
    expect(expected.mansion!.training).toEqual([]);
    actual.mansion = {
      comfortSupply: Number(parts[1].replaceAll(',', '')),
      comfortNeed: Number(parts[2].replaceAll(',', '')),
      upkeepMilli: milli(parts[3]),
      upkeepPaid: parts[4] === 'paid',
      authority: Number(parts[5].replaceAll(',', '')),
      stress: { before: Number(needsParts[1]), after: Number(needsParts[2]) },
      arousal: { before: Number(needsParts[3]), after: Number(needsParts[4]) },
      lust: Number(needsParts[5]),
      lustRequirement: Number(needsParts[7]),
      lustPoints: Number(needsParts[6]),
      graceActive: needsParts[8] === 'active',
      training: [],
    };
  }
  const { society, luxuryImportedMilli, trainingGoldMilli, ...baseReport } = expected;
  expect(actual).toEqual(baseReport);
  if (society) {
    const labels = { free: 'Free residents', makers: 'Makers', luminaries: 'Luminaries', merchants: 'Merchants', bound: 'The Bound' };
    const classes = panel.getByRole('table', { name: 'Classes this week', exact: true });
    await expect(classes.getByRole('columnheader')).toHaveText(['Class', 'Food', 'Goods', 'Luxury', 'Satisfaction', 'Arrivals', 'Trained', 'Enslaved']);
    for (const id of Object.keys(labels) as (keyof typeof labels)[]) {
      const row = society.classes[id];
      await expect(classes.getByTestId(`society-report-${id}`).locator('th,td')).toHaveText([
        labels[id], `${row.foodBps / 100}%`, `${row.goodsBps / 100}%`, row.luxuryBps === null ? '—' : `${row.luxuryBps / 100}%`,
        `${row.satisfactionBefore} → ${row.satisfactionAfter}`, String(row.arrivals), String(row.trained), String(row.enslaved),
      ]);
    }
    await expect(panel.getByText(`Bound Desperation: ${society.desperationBefore} → ${society.desperationAfter}`, { exact: true })).toBeVisible();
    await expect(panel.getByText(`Luxury imported: ${(luxuryImportedMilli ?? 0) / 1000}. Training cost: ${(trainingGoldMilli ?? 0) / 1000} Gold.`, { exact: true })).toBeVisible();
  }
  for (const details of closedLetters.reverse()) await details.locator(':scope > summary').click();
  return actual;
}

// Include hidden destinations, live controls and the entire diagnostic region.
export async function lifeUiSnapshot(page: Page) {
  await expect(page.locator('[aria-label="Error log"] [role="status"]').filter({ hasText: /^Saving recent errors/ })).toHaveCount(0);
  return page.getByTestId('life-shell').evaluate(shell => {
    const copy = shell.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('[data-life-error], [aria-label="Planning checkpoints"] [role="status"]').forEach(node => node.remove());
    const acquisition = [...shell.querySelectorAll('[data-acquisition-action], [data-acquisition-panel] [role="tab"], [data-household-kind], [data-household-notice], [data-notice-choice]')].map(node => ({
      text: node.textContent, selected: node.getAttribute('aria-selected'), disabled: node.getAttribute('aria-disabled'),
      reason: node.getAttribute('aria-describedby'),
    }));
    return {
      ...(acquisition.length ? { acquisition } : {}),
      markup: copy.outerHTML,
      controls: [...shell.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input:not([type="file"]),select')].map(node => ({
        id: node.id, value: node.value, disabled: node.disabled,
      })),
    };
  });
}

// A current rejection may log exactly one RUNTIME/INVALID_COMMAND; superseded reads get no exception.
export async function expectCheckpointRejectionPreservesUi(page: Page, before: Awaited<ReturnType<typeof lifeUiSnapshot>>, expectedAbsoluteWeek: number) {
  const after = await lifeUiSnapshot(page);
  const { version } = JSON.parse(await readFile(new URL('../../packages/ui/package.json', import.meta.url), 'utf8'));
  const normalized = await page.evaluate(({ before, after, version, expectedAbsoluteWeek }) => {
    const prior = document.createElement('div'), current = document.createElement('div');
    prior.innerHTML = before; current.innerHTML = after;
    const oldLog = prior.querySelector('[aria-label="Error log"]')!, newLog = current.querySelector('[aria-label="Error log"]')!;
    const check = (condition: boolean, message: string) => { if (!condition) throw new Error(`Unexpected diagnostic delta: ${message}`); };
    const canonical = (element: Element) => {
      const copy = element.cloneNode(true);
      const trim = (node: Node) => { for (const child of [...node.childNodes]) {
        if (child.nodeType === Node.COMMENT_NODE || child.nodeType === Node.TEXT_NODE && !child.textContent?.trim()) child.remove(); else trim(child);
      } };
      trim(copy); return (copy as Element).outerHTML;
    };
    const oldEntries = [...oldLog.querySelectorAll('ol > li')], newEntries = [...newLog.querySelectorAll('ol > li')];
    const last = newEntries.at(-1)!;
    check(!!last, 'missing checkpoint entry');
    const paragraphs = [...last.children];
    check(paragraphs.length === 5 && paragraphs.every(node => node.tagName === 'P'), 'entry structure');
    const heading = 'validation · INVALID_COMMAND', message = 'The action input was rejected. Check the form and try again.', context = `weekly · RUNTIME · Week ${expectedAbsoluteWeek}`;
    check(paragraphs[0].textContent === heading && paragraphs[1].textContent === message && paragraphs[2].textContent === context, 'checkpoint code/message/context');
    const times = [...last.querySelectorAll('time')];
    check(times.length === 2 && times.every(node => node.textContent === node.getAttribute('datetime')), 'UTC representation');
    const first = times[0].textContent!, latest = times[1].textContent!;
    check(Number.isFinite(Date.parse(latest)) && new Date(latest).toISOString() === latest && Date.now() - Date.parse(latest) >= 0 && Date.now() - Date.parse(latest) < 10000, 'checkpoint UTC');
    const oldLast = oldEntries.at(-1), oldParagraphs = oldLast ? [...oldLast.children] : [];
    const coalesced = !!oldLast && oldParagraphs[0].textContent === heading && oldParagraphs[2].textContent === context && oldParagraphs[4].textContent!.endsWith(` · App version: ${version} · Build unavailable`);
    const oldCount = coalesced ? Number(oldParagraphs[4].textContent!.match(/^Occurrences: (\d+)/)![1]) : 0;
    const count = Math.min(Number.MAX_SAFE_INTEGER, oldCount + 1);
    check(paragraphs[4].textContent === `Occurrences: ${count} · App version: ${version} · Build unavailable`, 'occurrence/version');
    const history = coalesced ? oldEntries.slice(0, -1) : oldEntries.slice(-4);
    check(newEntries.length === history.length + 1, 'extra/missing diagnostic group');
    history.forEach((entry, index) => check(canonical(entry) === canonical(newEntries[index]), 'pre-existing history'));
    if (coalesced) {
      const expected = oldLast!.cloneNode(true) as Element;
      const lastTime = expected.querySelectorAll('time')[1];
      lastTime.textContent = latest; lastTime.setAttribute('datetime', latest);
      expected.children[4].textContent = `Occurrences: ${count} · App version: ${version} · Build unavailable`;
      check(canonical(expected) === canonical(last), 'coalesced entry changed beyond last UTC/count');
    } else {
      check(first === latest, 'new entry UTC');
      check(paragraphs[0].children.length === 1 && paragraphs[0].firstElementChild?.tagName === 'STRONG' && paragraphs[1].children.length === 0 && paragraphs[2].children.length === 0 && paragraphs[4].children.length === 0, 'new entry content');
      check([...paragraphs[3].children].map(node => node.tagName).join(',') === 'TIME,BR,TIME' && paragraphs[3].textContent === `First UTC: ${first}Last UTC: ${latest}`, 'new entry dates');
    }
    const oldFrame = oldLog.cloneNode(true) as Element, newFrame = newLog.cloneNode(true) as Element;
    const paragraph = (frame: Element, text: string) => [...frame.children].find(node => node.tagName === 'P' && node.textContent === text);
    const records = newFrame.querySelector('ol')!;
    check(records.getAttribute('aria-label') === 'Recorded errors', 'records label');
    const oldRecords = oldFrame.querySelector('ol');
    if (oldRecords) oldRecords.replaceChildren();
    else {
      const empty = paragraph(oldFrame, 'No errors recorded.'); check(!!empty, 'empty records');
      empty!.replaceWith(records.cloneNode(false));
    }
    records.replaceChildren();
    if (!oldEntries.length) (oldFrame.querySelector('button') as HTMLButtonElement).disabled = false;
    if (!paragraph(oldFrame, 'Saved locally in this browser.') && !paragraph(oldFrame, 'Not saved — this tab only. Download before closing.')) {
      const saved = paragraph(newFrame, 'Saved locally in this browser.'); check(!!saved, 'persistence transition'); saved!.remove();
    }
    for (const text of ['Download requested.', 'Unable to request download. Your error log is unchanged.']) {
      check(!paragraph(newFrame, text), 'new checkpoint must clear previous download feedback');
      paragraph(oldFrame, text)?.remove();
    }
    check(canonical(oldFrame) === canonical(newFrame), 'diagnostic status/control/frame');
    // Replace only after independently verifying every permitted log change and all unrelated history/UI.
    newLog.replaceWith(oldLog.cloneNode(true));
    return current.firstElementChild!.outerHTML;
  }, { before: before.markup, after: after.markup, version, expectedAbsoluteWeek });
  expect({ ...after, markup: normalized }).toEqual(before);
}
