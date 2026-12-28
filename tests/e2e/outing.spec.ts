import { expect, test, type Locator, type Page } from '@playwright/test';
import { join } from 'node:path';
import { homeBeds, ITEM_CATALOG, wanderNpc } from '../../packages/core/src/index.ts';
import { seedFixtureMansionBeds, withNpcs } from '../../packages/core/src/__tests__/helpers/npcs.ts';
import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
import { recruitmentSpace } from '../../packages/simulation/src/npc-acquisition.ts';
import { exportLife, go, importLife, keyActivate, makeLife, selectArea, selectPerson, withBrowserNpcs } from './character-life-navigation.helpers.ts';
import { woman } from '../../packages/simulation/src/__tests__/wander-fixture.ts';

function acquaintances(cards = 0, seed = 42) {
  const s = makeLife(seed); s.city.world.week = 2; s.player.actions.week = 2;
  s.player.wander.known = ['Aldric', 'Beren', 'Corvin'].map((name, index) => ({ ...woman(2),
    id: `npc_w1_city_${index}`, husband: { name, socialClass: 'free' as const }, affection: 91,
    suspicion: index < cards ? 100 : 0, card: index < cards }));
  s.city.tiles.find(t => t.id === 'estate-2')!.building = { typeId: 'retainers-hall', level: 1, workers: 0, enabled: true };
  return s;
}
async function picture(locator: Locator, name: string) {
  if (process.env.H2_SHOTS) await locator.screenshot({ path: join(process.env.H2_SHOTS, name + '.png') });
}
async function deliveryPicture(locator: Locator, name: string) {
  if (process.env.H2_DELIVERY_SHOTS) await locator.screenshot({ path: join(process.env.H2_DELIVERY_SHOTS, name + '.png') });
}
function reminderState(kind: string) {
  let s = kind === 'meeting' ? makeLife(42) : acquaintances(kind === 'two husbands' || kind === 'all' ? 2 : 1);
  if (kind === 'scene') s.player.wander.known.forEach(row => { row.card = false; row.suspicion = 0; });
  if (kind === 'all') s.player.wander.known.pop();
  if (kind === 'two matters') s.player.wander.known = s.player.wander.known.slice(0, 1);
  let scene = '';
  if (kind === 'scene' || kind === 'all') {
    s = withBrowserNpcs(s);
    const npc = s.npcs[0], week = s.city.world.week;
    npc.ntr.lanes[0].live = 30; npc.ntr.lastSceneWeek = week;
    s.player.scene = { npcId: npc.character.id, kind: 'away', laneId: 'strangers', week, mood: 'middle', colour: null, lips: null, act: 'kissing', answer: null, view: null };
    scene = `A scene with ${npc.character.name} is unanswered. End Week counts as saying nothing.`;
  }
  if (kind === 'meeting' || kind === 'all' || kind === 'two matters') {
    for (let i = 0; i < 4 && !s.player.wander.meeting; i++) {
      const r = executeCharacterLifeCommand(s, { type: 'GO_OUT', place: 'streets', expectedRevision: s.city.revision });
      if (!r.success) throw Error(r.error.message); s = r.next;
    }
    expect(s.player.wander.meeting).not.toBeNull();
  }
  return { s, scene };
}

test('Go out loads on opening and meeting focus returns to its place button', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const requested: string[] = []; page.on('request', r => requested.push(r.url()));
  await page.goto('/'); await importLife(page, makeLife(42)); await go(page, 'city');
  await expect(page.locator('[data-life-view="city"] > :first-child')).toContainText('Go out');
  expect(requested.some(url => /OutingPanel-.*\.js/.test(url))).toBe(false);
  await keyActivate(page, page.getByText('Go out', { exact: true }));
  const panel = page.getByRole('region', { name: 'Go out', exact: true });
  await expect(panel).toBeVisible();
  if (process.env.H2_SHOTS) await page.screenshot({ path: join(process.env.H2_SHOTS, '01-city-go-out-1280.png') });
  expect(requested.some(url => /OutingPanel-.*\.js/.test(url))).toBe(true);
  const place = panel.getByRole('button', { name: /^The streets/ });
  for (let i = 0; i < 4 && await panel.getByTestId('outing-meeting').count() === 0; i++) await keyActivate(page, place);
  await expect(panel.getByTestId('outing-meeting')).toBeVisible();
  await expect(panel.getByTestId('outing-meeting-heading')).toBeFocused();
  await picture(panel.getByTestId('outing-meeting'), '02-meeting-1280');
  await keyActivate(page, panel.getByRole('button', { name: 'Walk on', exact: true }));
  await expect(place).toBeFocused();
});

test('a reloaded meeting remains open without taking focus', async ({ page }) => {
  let s = makeLife(42);
  for (let i = 0; i < 4 && !s.player.wander.meeting; i++) {
    const r = executeCharacterLifeCommand(s, { type: 'GO_OUT', place: 'streets', expectedRevision: s.city.revision });
    if (!r.success) throw Error(r.error.message); s = r.next;
  }
  expect(s.player.wander.meeting).not.toBeNull();
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await expect(page.getByTestId('outing-meeting')).toBeVisible();
  await expect(page.getByTestId('outing-meeting-heading')).not.toBeFocused();
  await keyActivate(page, page.getByRole('button', { name: 'Walk on', exact: true }));
  await expect(page.getByRole('button', { name: /^The streets/ })).toBeFocused();
});

for (const width of [1280, 375]) test('three acquaintances and two husbands fit at ' + width, async ({ page }) => {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/'); await importLife(page, acquaintances(2)); await go(page, 'city');
  await expect(page.getByTestId('acquaintance-card')).toHaveCount(2);
  await expect(page.getByTestId('husband-card')).toHaveCount(2);
  for (const card of await page.getByTestId('acquaintance-card').all()) {
    await expect(card.getByRole('button', { name: /^Talk/ })).toHaveAttribute('aria-disabled', 'true');
    await expect(card.getByText('Answer her husband first.')).toHaveCount(5);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const contrast = await page.getByTestId('acquaintance-card').first().evaluate(node => {
    const luminance = (colour: string) => {
      const channels = colour.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(value => {
        const s = value / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };
    return Math.min(...[...node.querySelectorAll('p, button, label')].map(element => {
      const foreground = luminance(getComputedStyle(element).color);
      let ancestor: Element | null = element;
      while (ancestor && ['rgba(0, 0, 0, 0)', 'transparent'].includes(getComputedStyle(ancestor).backgroundColor)) ancestor = ancestor.parentElement;
      const background = luminance(getComputedStyle(ancestor!).backgroundColor);
      return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
    }));
  });
  console.log('H2_SCREEN_METRICS', JSON.stringify({ width, horizontalOverflow: false, minimumTextContrast: contrast }));
  expect(contrast).toBeGreaterThanOrEqual(4.5);
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
  if (width === 1280) await picture(page.getByTestId('husband-card').first(), '04-husband-1280');
  if (width === 375) {
    await picture(page.getByTestId('husband-card').first(), '08-husband-375');
    await page.locator('[data-acquaintance-summary]').last().click();
    await expect(page.getByTestId('acquaintance-card')).toHaveCount(3);
    await picture(page.getByTestId('acquaintance-card').last(), '07-acquaintance-375');
    await deliveryPicture(page.getByTestId('acquaintance-card').last(), '06-acquaintance-375');
  }
});

test('a visit result and a husband answer keep focus inside their card', async ({ page }) => {
  await page.goto('/'); await importLife(page, acquaintances(1)); await go(page, 'city');
  const card = page.getByTestId('acquaintance-card').first();
  await keyActivate(page, card.getByRole('button', { name: /^Threaten him/ }));
  await expect(card.locator('[data-visit-result]')).toBeFocused();
  await keyActivate(page, card.getByRole('button', { name: /^Talk/ }));
  await expect(card.locator('[data-visit-result]')).toBeFocused();
  await expect(card.getByRole('progressbar')).toHaveCount(3);
});

test('a repeated husband answer keeps the shared refusal instead of an unknown failure', async ({ page }) => {
  await page.goto('/'); await importLife(page, acquaintances(1)); await go(page, 'city');
  const button = page.getByTestId('husband-card').getByRole('button', { name: /^Threaten him/ });
  await button.evaluate(element => { (element as HTMLButtonElement).click(); (element as HTMLButtonElement).click(); });
  await expect(page.getByTestId('life-shell').locator('[data-life-error][role="alert"]')).toHaveText('Her husband is not at your gate.');
});

test('Persuade names a free home and records its result once in the report', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/'); await importLife(page, acquaintances()); await go(page, 'city');
  await page.getByText('Go out', { exact: true }).click();
  const summary = page.locator('[data-acquaintance-summary]').first(); await summary.click();
  const card = page.getByTestId('acquaintance-card').first();
  await card.getByLabel(/^Home for/).selectOption('estate-2');
  await picture(card, '03-acquaintance-1280');
  await picture(card.locator('[data-persuade]'), '05-persuade-1280');
  await expect(card.getByRole('button', { name: /^Persuade/ })).toContainText('30%');
  await keyActivate(page, card.getByRole('button', { name: /^Persuade/ }));
  await expect(page.locator('[data-outing-result]')).toBeFocused();
  await page.getByTestId('life-end-week').click();
  const report = page.getByRole('region', { name: 'From the city', exact: true });
  await expect(report).toBeVisible();
  await expect(report.getByText(/^Persuade ·/)).toHaveCount(1);
  await picture(report, '06-report-1280');
});

test('a saved husband card returns without taking focus after reload', async ({ page }) => {
  await page.goto('/'); await importLife(page, acquaintances(1)); await go(page, 'session');
  await page.getByRole('button', { name: 'Save locally', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible();
  await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page.getByTestId('husband-card')).toHaveCount(1);
  await expect(page.getByTestId('husband-card').getByRole('heading')).not.toBeFocused();
});

for (const alreadyOpened of [false, true]) test('a new husband card takes focus on returning to the city; panel opened: ' + alreadyOpened, async ({ page }) => {
  const s = acquaintances();
  s.player.wander.known[0].suspicion = 100;
  s.player.actions.entries = [{ seq: 0, npcId: s.player.wander.known[0].id, action: 'visit', outcome: 'done' }];
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  if (alreadyOpened) await page.getByText('Go out', { exact: true }).click();
  await page.getByTestId('life-end-week').click();
  await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  await go(page, 'city');
  await expect(page.getByTestId('husband-card').getByRole('heading')).toBeFocused();
  await expect(page.locator('#life-wander-reminder')).toHaveText('A husband is at your gate. End Week counts as backing off.');
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
});

test('meeting and husbands stand before the map while one reminder counts the household scene too', async ({ page }) => {
  let s = acquaintances(2); s.player.wander.known.pop(); s = withBrowserNpcs(s);
  const npc = s.npcs[0], week = s.city.world.week;
  npc.ntr.lanes[0].live = 30; npc.ntr.lastSceneWeek = week;
  s.player.scene = { npcId: npc.character.id, kind: 'away', laneId: 'strangers', week, mood: 'middle', colour: null, lips: null, act: 'kissing', answer: null, view: null };
  for (let i = 0; i < 4 && !s.player.wander.meeting; i++) {
    const r = executeCharacterLifeCommand(s, { type: 'GO_OUT', place: 'streets', expectedRevision: s.city.revision });
    if (!r.success) throw Error(r.error.message); s = r.next;
  }
  expect(s.player.wander.meeting).not.toBeNull();
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await expect(page.getByTestId('outing-meeting')).toBeVisible();
  await expect(page.getByTestId('husband-card')).toHaveCount(2);
  await expect(page.locator('#life-wander-reminder')).toHaveText('A woman in the city waits for your answer. End Week counts as walking on. 2 husbands are at your gate. End Week counts as backing off. ' + `A scene with ${npc.character.name} is unanswered. End Week counts as saying nothing.`);
  expect(await page.getByTestId('outing-meeting').evaluate(node => !!(node.compareDocumentPosition(document.querySelector('[data-testid="husband-card"]')!) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
});

for (const kind of ['meeting', 'husband', 'two husbands', 'two matters', 'all', 'scene']) test('P32 reminder describes only open matters: ' + kind, async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const { s, scene } = reminderState(kind);
  const meeting = 'A woman in the city waits for your answer. End Week counts as walking on.';
  const husband = 'A husband is at your gate. End Week counts as backing off.';
  const husbands = '2 husbands are at your gate. End Week counts as backing off.';
  const expected = kind === 'meeting' ? meeting : kind === 'husband' ? husband : kind === 'two husbands' ? husbands
    : kind === 'two matters' ? meeting + ' ' + husband : kind === 'all' ? meeting + ' ' + husbands + ' ' + scene : scene;
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await expect(page.locator('#life-wander-reminder,#life-scene-reminder')).toHaveText(expected);
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
  if (kind === 'meeting') await deliveryPicture(page.getByTestId('outing-meeting'), '01-meeting-1280');
  if (kind === 'husband') await deliveryPicture(page.getByTestId('husband-card').first(), '03-husband-1280');
  if (kind === 'two matters') await deliveryPicture(page.locator('[data-life-nav-zone="top"]'), '04-end-week-two-matters-1280');
});

for (const full of [false, true]) test('P29 home selection and its reason agree; all beds taken: ' + full, async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  let s = acquaintances();
  if (full) {
    s.city.world.week = 10; s.player.actions.week = 10;
    s.player.wander.known.forEach(row => { row.lastMetWeek = 10; });
    s = withNpcs(s, Array.from({ length: homeBeds(s.city, 'estate-2') }, (_, index) => ({ week: 1 + Math.floor(index / 3), source: 'guild' as const, slot: index % 3 })));
    expect(recruitmentSpace(s, 'estate-2').free).toBe(0);
  }
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await page.getByText('Go out', { exact: true }).click(); await page.locator('[data-acquaintance-summary]').first().click();
  const card = page.getByTestId('acquaintance-card').first(), home = card.getByLabel(/^Home for/), persuade = card.getByRole('button', { name: /^Persuade/ });
  await expect(home).toHaveValue(full ? 'estate-1' : 'estate-2');
  await expect(persuade).toHaveAttribute('aria-disabled', String(full));
  if (full) await expect(card.getByText('That home has no free bed.', { exact: true })).toBeVisible();
  else {
    await deliveryPicture(card, '02-acquaintance-1280');
    await home.selectOption('estate-1');
    await expect(home).toHaveValue('estate-1');
    await expect(persuade).toHaveAttribute('aria-disabled', 'true');
    await expect(card.getByText('That home has no free bed.', { exact: true })).toBeVisible();
    await home.selectOption('estate-2');
    await expect(persuade).toHaveAttribute('aria-disabled', 'false');
  }
});

for (const remaining of [1, 0]) test('P34 a gift resets its selector with ' + remaining + ' items remaining', async ({ page }) => {
  const s = acquaintances(), items = s.city.society!.items;
  const given = items.nextItemId++;
  items.consumables.push({ id: given, defId: 'cherry-lipstick' });
  if (remaining) items.consumables.push({ id: items.nextItemId++, defId: 'peach-lipstick' });
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await page.getByText('Go out', { exact: true }).click(); await page.locator('[data-acquaintance-summary]').first().click();
  const card = page.getByTestId('acquaintance-card').first(), select = card.getByLabel(/^Gift for/);
  await select.selectOption(String(given));
  await keyActivate(page, card.getByRole('button', { name: /^Gift/ }));
  await expect(card.locator('[data-visit-result]')).toBeFocused();
  await expect(select.locator('option:checked')).toHaveText('Choose an item');
  await expect(select.locator('option')).toHaveCount(remaining + 1);
  await expect(card.getByRole('button', { name: /^Gift/ })).toHaveAttribute('aria-disabled', 'true');
});

test('P33 four outings have one counted line and no outcome', async ({ page }) => {
  const s = acquaintances();
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await page.getByText('Go out', { exact: true }).click();
  const place = page.getByRole('region', { name: 'Go out', exact: true }).getByRole('button', { name: /^The streets/ });
  for (let i = 0; i < 4; i++) await keyActivate(page, place);
  await page.getByTestId('life-end-week').click();
  const report = page.getByRole('region', { name: 'From the city', exact: true });
  await expect(report.getByText(/^Go out/)).toHaveText('Go out · 4 times');
});

test('P33 the city letter counts equal outings and visits once', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const s = acquaintances(), row = s.player.wander.known[0], name = wanderNpc(s.city.world.worldMetadata.worldSeed, row).npc.character.name;
  s.player.actions.entries = [
    { seq: 0, action: 'goOut', npcId: null, outcome: 'done' }, { seq: 1, action: 'goOut', npcId: null, outcome: 'done' },
    { seq: 2, action: 'visit', npcId: row.id, outcome: 'done' }, { seq: 3, action: 'visit', npcId: row.id, outcome: 'done' },
  ];
  await page.goto('/'); await importLife(page, s); await page.getByTestId('life-end-week').click();
  const report = page.getByRole('region', { name: 'From the city', exact: true });
  await expect(report.locator('p')).toHaveText(['Go out · 2 times', 'Visit · ' + name + ' · Done · 2 times']);
  await deliveryPicture(report, '05-report-counted-1280');
});

test('the Lord keeps her stored name on a print after she has gone', async ({ page }) => {
  const s = acquaintances(), row = s.player.wander.known[0];
  const name = wanderNpc(s.city.world.worldMetadata.worldSeed, row).npc.character.name;
  s.player.wander.known = [];
  s.player.prints = [{ from: row.id, name, colour: 'cherry', region: 'hand', untilWeek: 2 }];
  await page.goto('/'); await importLife(page, s); await go(page, 'characters');
  await expect(page.getByRole('region', { name: 'On you now', exact: true })).toContainText(name + "'s cherry print");
});

test('a stale log gives its reason before the press and End Week repairs it', async ({ page }) => {
  const s = makeLife(); s.player.actions.week = 2;
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await page.getByText('Go out', { exact: true }).click();
  const panel = page.getByRole('region', { name: 'Go out', exact: true });
  await expect(panel.getByRole('button', { name: /^The streets/ })).toHaveAttribute('aria-disabled', 'true');
  await expect(panel.getByText('The plan changed. Refresh the action before retrying.')).toHaveCount(3);
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
  await page.getByTestId('life-end-week').click();
  await expect(page.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
});

for (const mansionFree of [false, true]) test('fix-1 every home option agrees with its reason and the dispatched home; mansion free: ' + mansionFree, async ({ page }) => {
  const s = acquaintances(0, 123456);
  if (mansionFree) seedFixtureMansionBeds(s.city);
  const probe = executeCharacterLifeCommand(s, { type: 'PERSUADE', id: s.player.wander.known[0].id, homeTileId: 'estate-2', expectedRevision: s.city.revision });
  expect(probe.success && probe.next.npcs.some(npc => npc.character.id === s.player.wander.known[0].id)).toBe(true);
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await page.getByText('Go out', { exact: true }).click(); await page.locator('[data-acquaintance-summary]').first().click();
  const home = page.getByTestId('acquaintance-card').first().getByLabel(/^Home for/);
  await expect(home).toBeVisible();
  const options = await home.locator('option').evaluateAll(nodes => nodes.map(node => (node as HTMLOptionElement).value));
  expect(options).toEqual(['estate-1', 'estate-2']);
  for (const selected of options) {
    await importLife(page, s); await go(page, 'city');
    if (!await page.getByRole('region', { name: 'Go out', exact: true }).isVisible()) await page.getByText('Go out', { exact: true }).click();
    if (!await page.getByTestId('acquaintance-card').first().isVisible()) await page.locator('[data-acquaintance-summary]').first().click();
    const card = page.getByTestId('acquaintance-card').first(), box = card.getByLabel(/^Home for/), persuade = card.getByRole('button', { name: /^Persuade/ });
    await box.selectOption(selected);
    const full = selected === 'estate-1' && !mansionFree;
    await expect(box.locator('option:checked')).toHaveText(selected === 'estate-1'
      ? `Mansion (estate-1) · ${mansionFree ? 10 : 0} free beds` : "Retainers' Hall (estate-2) · 25 free beds");
    await expect(persuade).toHaveAttribute('aria-disabled', String(full));
    if (full) {
      await expect(card.getByText('That home has no free bed.', { exact: true })).toBeVisible();
      const before = await exportLife(page);
      await go(page, 'city');
      await keyActivate(page, persuade);
      expect(await exportLife(page)).toEqual(before);
    } else {
      await expect(card.getByText('That home has no free bed.', { exact: true })).toHaveCount(0);
      await persuade.click();
      const after = await exportLife(page);
      expect(after.npcs.find(npc => npc.character.id === s.player.wander.known[0].id)?.household.home).toBe(selected);
    }
  }
});

async function runtimeCodes(page: Page): Promise<string[]> {
  return page.evaluate(() => JSON.parse(localStorage.getItem('haven.runtime-errors.v1') ?? '{"entries":[]}').entries.map((entry: { code: string }) => entry.code));
}

test('fix-1 failed reminder text is caught and retries on the next session change', async ({ page }) => {
  let blocked = true, requests = 0;
  const errors: string[] = [];
  page.on('pageerror', error => { errors.push(error.name); });
  await page.route('**/assets/outing-text-*', route => { requests++; return blocked ? route.abort() : route.continue(); });
  await page.goto('/'); await importLife(page, acquaintances(1));
  await expect.poll(() => requests).toBeGreaterThan(0);
  await expect.poll(() => runtimeCodes(page).then(codes => codes.length)).toBeGreaterThan(0);
  await expect(page.locator('#life-wander-reminder')).toHaveCount(0);
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
  const failedRequests = requests; blocked = false;
  await page.locator('#life-nav-player').click();
  await page.getByRole('button', { name: 'Increase weekly levy', exact: true }).click();
  await page.getByRole('dialog', { name: 'Player', exact: true }).getByRole('button', { name: 'Close', exact: true }).click();
  await expect(page.locator('#life-wander-reminder')).toHaveText('A husband is at your gate. End Week counts as backing off.');
  expect(requests).toBeGreaterThan(failedRequests);
  expect(errors).toEqual([]);
  expect(await runtimeCodes(page)).toContain('PANEL_LOAD_FAILED');
  expect(await runtimeCodes(page)).not.toContain('UNHANDLED_REJECTION');
  await page.getByTestId('life-end-week').click();
  await expect(page.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
});

test('fix-1 failed city-letter text is caught and retries after planning the next week', async ({ page }) => {
  let blocked = true, requests = 0;
  const errors: string[] = [];
  page.on('pageerror', error => { errors.push(error.name); });
  await page.route('**/assets/outing-text-*', route => { requests++; return blocked ? route.abort() : route.continue(); });
  const s = acquaintances(); s.player.actions.entries = [{ seq: 0, action: 'goOut', npcId: null, outcome: 'done' }];
  await page.goto('/'); await importLife(page, s); await page.getByTestId('life-end-week').click();
  await expect.poll(() => requests).toBeGreaterThan(0);
  await expect.poll(() => runtimeCodes(page).then(codes => codes.length)).toBeGreaterThan(0);
  await expect(page.getByRole('region', { name: 'From the city', exact: true })).toHaveCount(0);
  const next = page.getByRole('button', { name: 'Plan next week', exact: true });
  await expect(next).toHaveAttribute('aria-disabled', 'false');
  const failedRequests = requests; blocked = false;
  await next.click();
  await expect(page.getByRole('region', { name: 'From the city', exact: true }).getByText('Go out', { exact: true })).toBeVisible();
  expect(requests).toBeGreaterThan(failedRequests);
  expect(errors).toEqual([]);
  expect(await runtimeCodes(page)).toContain('PANEL_LOAD_FAILED');
  expect(await runtimeCodes(page)).not.toContain('UNHANDLED_REJECTION');
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
});

const outingDetails = (page: Page) => page.locator('[data-life-view="city"] > details').first();
const acquaintanceDetails = (page: Page, index: number) => page.locator('[data-acquaintance-summary]').nth(index).locator('..');
const acquaintanceCard = (page: Page, index: number) => acquaintanceDetails(page, index).getByTestId('acquaintance-card');
async function openFix2Women(page: Page, count = 2) {
  await go(page, 'city');
  if (!await outingDetails(page).evaluate(node => (node as HTMLDetailsElement).open)) await outingDetails(page).locator(':scope > summary').click();
  await expect(page.getByRole('region', { name: 'Go out', exact: true })).toBeVisible();
  for (let index = 0; index < count; index++) {
    if (!await acquaintanceDetails(page, index).evaluate(node => (node as HTMLDetailsElement).open)) await page.locator('[data-acquaintance-summary]').nth(index).click();
    await expect(acquaintanceCard(page, index)).toBeVisible();
  }
}
async function increaseFix2Levy(page: Page) {
  await page.locator('#life-nav-player').click();
  await page.getByRole('button', { name: 'Increase weekly levy', exact: true }).click();
  await page.getByRole('dialog', { name: 'Player', exact: true }).getByRole('button', { name: 'Close', exact: true }).click();
}
async function nextFix2Week(page: Page) {
  await page.getByTestId('life-end-week').click();
  await expect(page.getByRole('button', { name: 'Plan next week', exact: true })).toHaveAttribute('aria-disabled', 'false');
  await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  await go(page, 'city');
}
async function expectFix2GiftReset(card: Locator, reason = 'Select an item in storage.') {
  await expect(card.getByLabel(/^Gift for/).locator('option:checked')).toHaveText('Choose an item');
  const gift = card.getByRole('button', { name: /^Gift/ });
  await expect(gift).toHaveAttribute('aria-disabled', 'true');
  await expect(card.locator(`[id="${await gift.getAttribute('aria-describedby')}"]`)).toContainText(reason);
}

for (const count of [2, 3]) for (const opened of [true, false]) test(`fix-2 P1 opens all ${count} new husbands; panel open before End Week: ${opened}`, async ({ page }) => {
  const s = acquaintances();
  s.player.wander.known.slice(0, count).forEach(row => { row.suspicion = 100; });
  s.player.actions.entries = s.player.wander.known.slice(0, count).map((row, seq) => ({ seq, npcId: row.id, action: 'visit', outcome: 'done' }));
  await page.goto('/'); await importLife(page, s); await openFix2Women(page, 0);
  if (!opened) await outingDetails(page).locator(':scope > summary').click();
  await nextFix2Week(page);
  const shown = page.locator('[data-testid="husband-card"]:visible');
  await expect(shown).toHaveCount(count);
  await expect(shown.first().getByRole('heading')).toBeFocused();
  for (let left = count; left > 0; left--) {
    await expect(page.locator('#life-wander-reminder')).toHaveText(left === 1
      ? 'A husband is at your gate. End Week counts as backing off.' : `${left} husbands are at your gate. End Week counts as backing off.`);
    await shown.first().getByRole('button', { name: /^Threaten him/ }).click();
    await expect(shown).toHaveCount(left - 1);
  }
  await expect(page.locator('#life-wander-reminder')).toHaveCount(0);
});

for (const action of ['threaten', 'talk', 'empty', 'persuade'] as const) test('fix-2 P2 clears the previous week’s ' + action + ' result and keeps disclosure/home/part', async ({ page }) => {
  const s = acquaintances(action === 'threaten' ? 1 : 0); seedFixtureMansionBeds(s.city);
  if (action === 'persuade') {
    const probe = executeCharacterLifeCommand(s, { type: 'PERSUADE', id: s.player.wander.known[0].id, homeTileId: 'estate-2', expectedRevision: s.city.revision });
    expect(probe.success && probe.next.player.actions.entries.at(-1)?.outcome).toBe('refused');
  }
  await page.goto('/'); await importLife(page, s); await openFix2Women(page);
  const card = acquaintanceCard(page, 0);
  await card.getByLabel(/^Home for/).selectOption('estate-2'); await card.getByLabel(/^Intimacy with/).selectOption('mouth');
  if (action === 'empty') await page.getByRole('region', { name: 'Go out', exact: true }).getByRole('button', { name: /^The streets/ }).click();
  else await card.getByRole('button', { name: action === 'threaten' ? /^Threaten him/ : action === 'talk' ? /^Talk/ : /^Persuade/ }).click();
  await expect(page.locator(action === 'threaten' || action === 'talk' ? '[data-visit-result]' : '[data-outing-result]')).toBeVisible();
  await page.getByTestId('life-end-week').click();
  const letter = page.getByRole('region', { name: 'From the city', exact: true });
  let lines: string[] = [];
  if (action !== 'threaten') { await expect(letter).toBeVisible(); lines = await letter.locator('p').allTextContents(); expect(lines.length).toBeGreaterThan(0); }
  await page.getByRole('button', { name: 'Plan next week', exact: true }).click(); await go(page, 'city');
  await expect(page.locator('[data-outing-result],[data-visit-result]')).toHaveCount(0);
  await expect(acquaintanceDetails(page, 0)).toHaveJSProperty('open', true); await expect(acquaintanceDetails(page, 1)).toHaveJSProperty('open', true);
  await expect(acquaintanceDetails(page, 2)).toHaveJSProperty('open', false);
  await expect(acquaintanceCard(page, 0).getByLabel(/^Home for/)).toHaveValue('estate-2');
  await expect(acquaintanceCard(page, 0).getByLabel(/^Intimacy with/)).toHaveValue('mouth');
  if (lines.length) { await go(page, 'reports'); await expect(letter.locator('p')).toHaveText(lines); }
});

for (const matter of ['husband', 'meeting'] as const) test('fix-2 P3 manual closures survive levy with an older ' + matter, async ({ page }) => {
  const s = matter === 'husband' ? acquaintances(2) : reminderState('meeting').s;
  if (matter === 'husband') seedFixtureMansionBeds(s.city);
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  if (matter === 'husband') {
    const card = acquaintanceCard(page, 0);
    await card.getByLabel(/^Home for/).selectOption('estate-2'); await card.getByLabel(/^Intimacy with/).selectOption('mouth');
    await page.locator('[data-acquaintance-summary]').first().click();
  }
  await outingDetails(page).locator(':scope > summary').click(); await increaseFix2Levy(page);
  await expect(outingDetails(page)).toHaveJSProperty('open', false);
  await outingDetails(page).locator(':scope > summary').click();
  if (matter === 'husband') {
    await expect(acquaintanceDetails(page, 0)).toHaveJSProperty('open', false);
    await expect(acquaintanceDetails(page, 1)).toHaveJSProperty('open', true);
    await page.locator('[data-acquaintance-summary]').first().click();
    await expect(acquaintanceCard(page, 0).getByLabel(/^Home for/)).toHaveValue('estate-2');
    await expect(acquaintanceCard(page, 0).getByLabel(/^Intimacy with/)).toHaveValue('mouth');
  } else await expect(page.getByTestId('outing-meeting-heading')).not.toBeFocused();
});

for (const transition of ['matter-quiet', 'quiet-matter', 'matter-matter'] as const) test('fix-2 P3 Import resets the old save’s disclosure/focus/result: ' + transition, async ({ page }) => {
  const old = acquaintances(transition === 'quiet-matter' ? 0 : 2);
  const oldItem = old.city.society!.items.nextItemId++;
  old.city.society!.items.consumables.push({ id: oldItem, defId: 'cherry-lipstick' });
  await page.goto('/'); await importLife(page, old); await openFix2Women(page);
  const name = wanderNpc(old.city.world.worldMetadata.worldSeed, old.player.wander.known[0]).npc.character.name;
  const card = page.getByTestId('acquaintance-card').filter({ has: page.getByRole('heading', { level: 3, name: new RegExp('^' + name + ' · ') }) });
  if (transition !== 'quiet-matter') await card.getByRole('button', { name: /^Threaten him/ }).click();
  await card.getByRole('button', { name: /^Talk/ }).click();
  await card.getByLabel(/^Gift for/).selectOption(String(oldItem));
  const incoming = transition === 'matter-quiet' ? makeLife(42) : acquaintances(1, 123456);
  if (transition !== 'matter-quiet') incoming.city.society!.items.consumables.push({ id: incoming.city.society!.items.nextItemId++, defId: 'cherry-lipstick' });
  await importLife(page, incoming);
  await expect(outingDetails(page)).toHaveJSProperty('open', transition !== 'matter-quiet');
  await expect(page.locator('[data-outing-result],[data-visit-result]')).toHaveCount(0);
  if (transition !== 'matter-quiet') {
    await expect(page.locator('[data-testid="husband-card"]:visible')).toHaveCount(1);
    await expect(page.getByTestId('husband-card').getByRole('heading')).not.toBeFocused();
    await expectFix2GiftReset(acquaintanceCard(page, 0), 'Answer her husband first.');
    await outingDetails(page).locator(':scope > summary').click(); await increaseFix2Levy(page);
    await expect(outingDetails(page)).toHaveJSProperty('open', false);
  }
});

test('fix-2 P3 Import discards an arrival focus request made while Report was open', async ({ page }) => {
  const s = acquaintances(); s.player.wander.known[0].suspicion = 100;
  s.player.actions.entries = [{ seq: 0, action: 'visit', npcId: s.player.wander.known[0].id, outcome: 'done' }];
  await page.goto('/'); await importLife(page, s); await openFix2Women(page, 0);
  await page.getByTestId('life-end-week').click(); await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  await importLife(page, acquaintances(1, 123456));
  await expect(page.getByTestId('husband-card')).toBeVisible();
  await expect(page.getByTestId('husband-card').getByRole('heading')).not.toBeFocused();
  await expect(page.locator('[data-outing-result],[data-visit-result]')).toHaveCount(0);
});

test('fix-2 P4 spending a shared chosen gift resets both cards', async ({ page }) => {
  const s = acquaintances(), items = s.city.society!.items, id = items.nextItemId++;
  items.consumables.push({ id, defId: 'cherry-lipstick' }, { id: items.nextItemId++, defId: 'peach-lipstick' });
  await page.goto('/'); await importLife(page, s); await openFix2Women(page);
  for (let index = 0; index < 2; index++) await acquaintanceCard(page, index).getByLabel(/^Gift for/).selectOption(String(id));
  await acquaintanceCard(page, 0).getByRole('button', { name: /^Gift/ }).click();
  for (let index = 0; index < 2; index++) await expectFix2GiftReset(acquaintanceCard(page, index));
});

test('fix-2 P4 a stored gift that is equipped and returned stays unselected', async ({ page }) => {
  const s = acquaintances(), items = s.city.society!.items, id = items.nextItemId++;
  const [defId, definition] = Object.entries(ITEM_CATALOG).find(([, item]) => item.kind === 'player' && item.slot === 'weapon' && item.rarity === 'common')!;
  items.storage.push({ item: { id, defId }, expiresWeek: 4 });
  await page.goto('/'); await importLife(page, s); await openFix2Women(page);
  for (let index = 0; index < 2; index++) await acquaintanceCard(page, index).getByLabel(/^Gift for/).selectOption(String(id));
  await selectPerson(page, 'player');
  const equipment = (await selectArea(page, 'Inventory')).getByRole('region', { name: 'Equipment', exact: true });
  await equipment.getByRole('button', { name: 'Temporary storage', exact: true }).click();
  await equipment.getByRole('article', { name: definition.name, exact: true }).getByRole('button', { name: 'Claim', exact: true }).click();
  await equipment.getByRole('group', { name: 'Item sections', exact: true }).getByRole('button', { name: 'Inventory', exact: true }).click();
  await equipment.getByRole('article', { name: definition.name, exact: true }).getByRole('button', { name: 'Equip', exact: true }).click();
  await go(page, 'city');
  for (let index = 0; index < 2; index++) await expectFix2GiftReset(acquaintanceCard(page, index));
  await selectPerson(page, 'player'); await selectArea(page, 'Inventory');
  await equipment.getByRole('button', { name: /^Unequip / }).click();
  await go(page, 'city');
  for (let index = 0; index < 2; index++) {
    await expect(acquaintanceCard(page, index).getByLabel(/^Gift for/).locator(`option[value="${id}"]`)).toHaveCount(1);
    await expectFix2GiftReset(acquaintanceCard(page, index));
  }
});

for (const chunk of ['OutingPanel', 'AcquaintanceCard', 'outing-text']) for (const nextWeek of [false, true]) test(`fix-3 retries ${chunk} after closing; next week: ${nextWeek}`, async ({ page }) => {
  let blocked = true, requests = 0;
  const errors: string[] = [];
  page.on('pageerror', error => { errors.push(error.name); });
  await page.route(`**/assets/${chunk}-*.js`, route => { requests++; return blocked ? route.abort() : route.continue(); });
  const s = acquaintances(1);
  if (nextWeek) {
    s.player.wander.known[1].suspicion = 100;
    s.player.actions.entries = [{ seq: 0, action: 'visit', npcId: s.player.wander.known[1].id, outcome: 'done' }];
  }
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await expect(page.getByRole('alert').filter({ hasText: 'Could not load this panel.' }).first()).toBeVisible();
  await expect.poll(() => requests).toBeGreaterThan(0);
  const failedRequests = requests; blocked = false;
  if (nextWeek) await nextFix2Week(page);
  const disclosure = chunk === 'AcquaintanceCard' ? acquaintanceDetails(page, 0) : outingDetails(page);
  if (await disclosure.evaluate(node => (node as HTMLDetailsElement).open)) await disclosure.locator(':scope > summary').click();
  await expect(disclosure).toHaveJSProperty('open', false);
  await disclosure.locator(':scope > summary').click();
  const husband = page.getByTestId('husband-card');
  await expect(husband).toBeVisible();
  expect(requests).toBeGreaterThan(failedRequests);
  await husband.getByRole('button', { name: /^Threaten him/ }).click();
  await expect(page.getByTestId('husband-card')).toHaveCount(0);
  await expect(page.locator('#life-wander-reminder')).toHaveCount(0);
  expect(errors).toEqual([]);
  expect(await runtimeCodes(page)).toContain('PANEL_LOAD_FAILED');
  expect(await runtimeCodes(page)).not.toContain('UNHANDLED_REJECTION');
});

for (const part of ['panel', 'card'] as const) test('fix-3 closing the ' + part + ' removes every control without changing the save', async ({ page }) => {
  await page.goto('/'); await importLife(page, acquaintances(1)); await go(page, 'city');
  await expect(page.getByTestId('husband-card')).toBeVisible();
  const before = await exportLife(page); await go(page, 'city');
  const disclosure = part === 'panel' ? outingDetails(page) : acquaintanceDetails(page, 0);
  await disclosure.locator(':scope > summary').click();
  await expect(disclosure).toHaveJSProperty('open', false);
  await expect(disclosure.locator('button,select,input,textarea')).toHaveCount(0);
  await disclosure.evaluate(node => { node.querySelectorAll('button').forEach(button => button.click()); });
  expect(await exportLife(page)).toEqual(before); await go(page, 'city');
  await disclosure.locator(':scope > summary').click();
  await page.getByTestId('husband-card').getByRole('button', { name: /^Threaten him/ }).click();
  await expect(page.getByTestId('husband-card')).toHaveCount(0);
  expect((await exportLife(page)).player.wander.known[0].card).toBe(false);
});

for (const part of ['panel', 'card'] as const) test('fix-3 closing the ' + part + ' retains home and part but discards gift and result', async ({ page }) => {
  const s = acquaintances(), items = s.city.society!.items, gift = items.nextItemId++;
  seedFixtureMansionBeds(s.city);
  items.consumables.push({ id: gift, defId: 'cherry-lipstick' }, { id: items.nextItemId++, defId: 'peach-lipstick' });
  await page.goto('/'); await importLife(page, s); await openFix2Women(page);
  const card = acquaintanceCard(page, 0);
  await card.getByLabel(/^Home for/).selectOption('estate-2'); await card.getByLabel(/^Intimacy with/).selectOption('mouth');
  await card.getByRole('button', { name: /^Talk/ }).click();
  await expect(card.locator('[data-visit-result]')).toBeVisible();
  await card.getByLabel(/^Gift for/).selectOption(String(gift));
  const disclosure = part === 'panel' ? outingDetails(page) : acquaintanceDetails(page, 0);
  await disclosure.locator(':scope > summary').click(); await expect(disclosure).toHaveJSProperty('open', false);
  await disclosure.locator(':scope > summary').click(); await expect(card).toBeVisible();
  await expect(acquaintanceDetails(page, 1)).toHaveJSProperty('open', true);
  await expect(acquaintanceDetails(page, 2)).toHaveJSProperty('open', false);
  await expect(card.getByLabel(/^Home for/)).toHaveValue('estate-2');
  await expect(card.getByLabel(/^Intimacy with/)).toHaveValue('mouth');
  await expectFix2GiftReset(card);
  await expect(page.locator('[data-outing-result],[data-visit-result]')).toHaveCount(0);
  await card.getByRole('button', { name: /^Talk/ }).click();
  await expect(card.locator('[data-visit-result]')).toBeFocused();
});

test('fix-3 a new week discards the chosen gift while retaining home and part', async ({ page }) => {
  const s = acquaintances(), items = s.city.society!.items, gift = items.nextItemId++;
  seedFixtureMansionBeds(s.city); items.consumables.push({ id: gift, defId: 'cherry-lipstick' });
  await page.goto('/'); await importLife(page, s); await openFix2Women(page, 1);
  const card = acquaintanceCard(page, 0);
  await card.getByLabel(/^Home for/).selectOption('estate-2'); await card.getByLabel(/^Intimacy with/).selectOption('mouth');
  await card.getByLabel(/^Gift for/).selectOption(String(gift));
  await nextFix2Week(page);
  await expectFix2GiftReset(card);
  await expect(card.getByLabel(/^Home for/)).toHaveValue('estate-2');
  await expect(card.getByLabel(/^Intimacy with/)).toHaveValue('mouth');
});

for (const action of ['empty', 'persuade'] as const) test('fix-3 closing Go out discards its ' + action + ' panel result', async ({ page }) => {
  const s = acquaintances(); seedFixtureMansionBeds(s.city);
  await page.goto('/'); await importLife(page, s); await openFix2Women(page, 1);
  if (action === 'empty') await page.getByRole('region', { name: 'Go out', exact: true }).getByRole('button', { name: /^The streets/ }).click();
  else {
    await acquaintanceCard(page, 0).getByLabel(/^Home for/).selectOption('estate-2');
    await acquaintanceCard(page, 0).getByRole('button', { name: /^Persuade/ }).click();
  }
  await expect(page.locator('[data-outing-result]')).toBeVisible();
  await outingDetails(page).locator(':scope > summary').click(); await expect(outingDetails(page)).toHaveJSProperty('open', false);
  await outingDetails(page).locator(':scope > summary').click();
  await expect(page.getByRole('region', { name: 'Go out', exact: true })).toBeVisible();
  await expect(page.locator('[data-outing-result]')).toHaveCount(0);
});
