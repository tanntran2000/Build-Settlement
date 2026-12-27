import { expect, test, type Locator } from '@playwright/test';
import { join } from 'node:path';
import { wanderNpc } from '../../packages/core/src/index.ts';
import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
import { go, importLife, keyActivate, makeLife, withBrowserNpcs } from './character-life-navigation.helpers.ts';
import { woman } from '../../packages/simulation/src/__tests__/wander-fixture.ts';

function acquaintances(cards = 0) {
  const s = makeLife(42); s.city.world.week = 2; s.player.actions.week = 2;
  s.player.wander.known = ['Aldric', 'Beren', 'Corvin'].map((name, index) => ({ ...woman(2),
    id: `npc_w1_city_${index}`, husband: { name, socialClass: 'free' as const }, affection: 91,
    suspicion: index < cards ? 100 : 0, card: index < cards }));
  s.city.tiles.find(t => t.id === 'estate-2')!.building = { typeId: 'retainers-hall', level: 1, workers: 0, enabled: true };
  return s;
}
async function picture(locator: Locator, name: string) {
  if (process.env.H2_SHOTS) await locator.screenshot({ path: join(process.env.H2_SHOTS, name + '.png') });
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
  await expect(page.locator('#life-wander-reminder')).toContainText('husbands at the gate: 1');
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
  await expect(page.locator('#life-wander-reminder')).toHaveText('Meetings: 1; husbands at the gate: 2; household scenes: 1. End Week walks on, backs off, and says nothing.');
  expect(await page.getByTestId('outing-meeting').evaluate(node => !!(node.compareDocumentPosition(document.querySelector('[data-testid="husband-card"]')!) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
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
