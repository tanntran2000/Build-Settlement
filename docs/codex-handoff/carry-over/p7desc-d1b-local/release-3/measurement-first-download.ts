import { readdir, readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { expect, test, type Page } from '@playwright/test';
import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
import { exportLife, go, importLife, keyActivate, makeLifeWithNpcs } from './character-life-navigation.helpers.ts';

// R-033: the 250 KB budget counts the first download (owner: "Lần tải đầu").
const BUDGET = 250_000;
const failed = 'Could not load this panel.';
// The eight panels load when opened; HEADROOM-01 keeps the next-week control eager.
const PANELS = ['MansionPanel', 'MarketPanel', 'WorkshopPanel', 'NpcSheet', 'EquipmentView', 'RolePicker', 'AcquisitionPanel', 'SoloWeekReport'];
// CharacterCreation and CityFallen retain their eager recovery controls (R-033 Correction 3).
const EAGER = ['CharacterCreation', 'CityFallen'];
const chunk = (component: string) => new RegExp(`^assets/${component}-[^/]+[.]js$`);

async function firstDownload() {
  const html = await readFile('packages/ui/dist/index.html', 'utf8');
  const tags = html.match(/<(script|link)\b[^>]*>/g) ?? [];
  const files = tags.flatMap(tag => {
    const url = /\s(?:src|href)="\/(assets\/[^"]+\.(?:js|css))"/.exec(tag)?.[1];
    if (!url) return [];
    if (tag.startsWith('<script')) return /\stype="module"/.test(tag) ? [url] : [];
    return /\srel="(?:modulepreload|stylesheet)"/.test(tag) ? [url] : [];
  });
  let gzip = 0;
  for (const file of files) gzip += gzipSync(await readFile(`packages/ui/dist/${file}`)).length;
  return { files: files.sort(), gzip };
}

function watchAssets(page: Page) {
  const requested = new Set<string>();
  page.on('request', request => {
    const path = new URL(request.url()).pathname.slice(1);
    if (/^assets\/[^/]+\.(?:js|css)$/.test(path)) requested.add(path);
  });
  return requested;
}

const loaded = (requested: Set<string>, component: string) => [...requested].some(path => chunk(component).test(path));

async function startGame(page: Page) {
  const requested = watchAssets(page);
  await page.goto('/');
  await importLife(page, makeLifeWithNpcs());
  await page.waitForLoadState('networkidle');
  return requested;
}

test('the first download is under 250,000 B gzip', async () => {
  const { files, gzip } = await firstDownload();
  test.info().annotations.push({ type: 'first-download', description: `${gzip} B gzip: ${files.join(', ')}` });
  expect(files.length).toBeGreaterThan(0);
  const assets = (await readdir('packages/ui/dist/assets')).map(name => `assets/${name}`);
  for (const component of PANELS) {
    expect.soft(assets.some(path => chunk(component).test(path)), `${component} has its own file`).toBe(true);
    expect(files.some(path => chunk(component).test(path)), `${component} is not in the first download`).toBe(false);
  }
  for (const component of EAGER) expect(assets.some(path => chunk(component).test(path)), `${component} has no file of its own`).toBe(false);
  expect.soft(gzip).toBeLessThan(BUDGET);
});

test('the game screen requests no file beyond the first download until a panel opens', async ({ page }) => {
  const requested = await startGame(page);
  expect([...requested].sort()).toEqual((await firstDownload()).files);
  for (const component of PANELS) expect(loaded(requested, component), `${component} requested at start-up`).toBe(false);
});

test('opening a panel loads its own file', async ({ page }) => {
  const requested = await startGame(page);
  await go(page, 'city');
  expect(loaded(requested, 'MansionPanel')).toBe(false);
  await keyActivate(page, page.getByTestId('trial-tile-estate-1'));
  await expect(page.getByRole('region', { name: 'Mansion rooms' })).toBeVisible();
  expect(loaded(requested, 'MansionPanel')).toBe(true);
  await go(page, 'session');
  await page.getByRole('button', { name: 'Options', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Error log', exact: true })).toBeVisible();
  await expect(page.getByText(failed)).toHaveCount(0);
  expect(loaded(requested, 'SoloWeekReport')).toBe(false);
  await go(page, 'reports');
  await expect(page.getByRole('region', { name: 'Weekly city report', exact: true }).getByText('No resolved week yet', { exact: true })).toBeVisible();
  expect(loaded(requested, 'SoloWeekReport')).toBe(true);
});

test('a panel that fails to load shows a message, logs once and the game keeps working', async ({ page }) => {
  await page.route('**/assets/MansionPanel-*.js', route => route.abort());
  await startGame(page);
  await go(page, 'city');
  await keyActivate(page, page.getByTestId('trial-tile-estate-1'));
  await expect(page.getByText(failed)).toBeVisible();
  await go(page, 'session');
  await page.getByRole('button', { name: 'Options', exact: true }).click();
  const log = page.getByRole('region', { name: 'Error log', exact: true });
  const entry = log.getByRole('listitem').filter({ hasText: 'PANEL_LOAD_FAILED' });
  await expect(entry).toHaveCount(1);
  await expect(entry).toContainText(/Occurrences: 1 ·/);
  await go(page, 'reports');
  await page.getByTestId('life-end-week').click();
  await expect(page.getByRole('heading', { name: 'Week 1 · Year 1 report', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  await expect(page.getByTestId('life-end-week')).toHaveText('End Week');
});

test('a report file that fails to load logs once and leaves next week saving and End Week usable', async ({ page }) => {
  let reportRequests = 0;
  await page.route('**/assets/SoloWeekReport-*.js', async route => {
    reportRequests++;
    await route.abort();
  });
  await startGame(page);
  await go(page, 'session');
  await page.getByRole('button', { name: 'Options', exact: true }).click();
  const options = page.getByRole('dialog', { name: 'Options', exact: true });
  await options.getByLabel('Autosave', { exact: true }).uncheck();
  await expect(options.getByLabel('Autosave', { exact: true })).not.toBeChecked();
  await options.getByRole('button', { name: 'Close', exact: true }).click();
  const initial = await exportLife(page);
  const ended = executeCharacterLifeCommand(initial, {
    type: 'END_WEEK', expectedRevision: initial.city.revision, expectedWeek: initial.city.world.week,
  });
  expect(ended.success).toBe(true);
  if (!ended.success) throw Error(ended.error.message);
  await go(page, 'city');
  await keyActivate(page, page.getByTestId('life-end-week'));
  const reports = page.locator('[data-life-view="reports"]');
  await expect(reports).toBeVisible();
  await expect(reports.getByRole('alert')).toHaveText(failed);
  const firstLoadRequests = reportRequests;
  expect(firstLoadRequests).toBeGreaterThan(0);
  await expect(page.locator('#life-reports-heading')).toBeFocused();
  const nextWeek = reports.getByRole('button', { name: 'Plan next week', exact: true });
  await expect(nextWeek).toHaveAttribute('aria-disabled', 'false');
  const planned = executeCharacterLifeCommand(ended.next, {
    type: 'NEXT_WEEK', expectedRevision: ended.next.city.revision,
  });
  expect(planned.success).toBe(true);
  if (!planned.success) throw Error(planned.error.message);
  await keyActivate(page, nextWeek);
  await page.keyboard.press('Enter');
  await expect(nextWeek).toBeFocused();
  await expect(nextWeek).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByTestId('life-end-week')).toHaveText('End Week');
  expect(await exportLife(page)).toStrictEqual(planned.next);
  const checkpoints = page.getByRole('region', { name: 'Planning checkpoints', exact: true });
  const save = checkpoints.getByRole('button', { name: 'Save locally', exact: true });
  await expect(save).toBeEnabled();
  await save.click();
  await expect(checkpoints.getByRole('status')).toHaveText('Saved in this browser.');
  expect(await exportLife(page)).toStrictEqual(planned.next);
  const { version } = JSON.parse(await readFile('packages/ui/package.json', 'utf8'));
  async function expectOnePanelError() {
    const log = page.getByRole('region', { name: 'Error log', exact: true });
    await expect(log).toBeVisible();
    const entry = log.getByRole('listitem');
    await expect(entry).toHaveCount(1);
    const paragraphs = entry.locator(':scope > p');
    await expect(paragraphs).toHaveCount(5);
    await expect(paragraphs.nth(0)).toHaveText('exception · PANEL_LOAD_FAILED');
    await expect(paragraphs.nth(1)).toHaveText('A game panel could not be loaded. Reload the game or download this log for review.');
    await expect(paragraphs.nth(2)).toHaveText('weekly · RUNTIME · Week 2');
    await expect(paragraphs.nth(4)).toHaveText(`Occurrences: 1 · App version: ${version} · Build unavailable`);
    const times = paragraphs.nth(3).locator('time');
    await expect(times).toHaveCount(2);
    const timestamps = await times.allTextContents();
    expect(timestamps[0]).toBe(timestamps[1]);
    for (const [index, timestamp] of timestamps.entries()) {
      expect(Number.isFinite(Date.parse(timestamp))).toBe(true);
      expect(new Date(timestamp).toISOString()).toBe(timestamp);
      await expect(times.nth(index)).toHaveAttribute('datetime', timestamp);
    }
    await expect(paragraphs.nth(3)).toHaveText(`First UTC: ${timestamps[0]}Last UTC: ${timestamps[1]}`);
    return paragraphs.allTextContents();
  }
  await page.getByRole('button', { name: 'Options', exact: true }).click();
  const firstEntry = await expectOnePanelError();
  await options.getByRole('button', { name: 'Close', exact: true }).click();
  const secondEnd = executeCharacterLifeCommand(planned.next, {
    type: 'END_WEEK', expectedRevision: planned.next.city.revision, expectedWeek: planned.next.city.world.week,
  });
  expect(secondEnd.success).toBe(true);
  if (!secondEnd.success) throw Error(secondEnd.error.message);
  await go(page, 'city');
  await keyActivate(page, page.getByTestId('life-end-week'));
  await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', String(secondEnd.next.city.revision));
  await expect(page.locator('aside [data-life-nav-zone="top"] > p').first()).toHaveText('Week 3 · Year 1 · Report');
  await expect(nextWeek).toHaveAttribute('aria-disabled', 'false');
  await expect(reports.getByRole('alert')).toHaveText(failed);
  expect(reportRequests).toBe(firstLoadRequests);
  await go(page, 'session');
  await page.getByRole('button', { name: 'Options', exact: true }).click();
  expect(await expectOnePanelError()).toStrictEqual(firstEntry);
  await options.getByRole('button', { name: 'Close', exact: true }).click();
});

for (const [name, move, reject] of [
  ['a held report load focuses its heading after loading at 1280px', 'steady', false],
  ['a held report load keeps the next-week control focused at 1280px', 'control', false],
  ['a held report load keeps body focus after success at 1280px', 'body', false],
  ['a held report load keeps body focus after failure at 1280px', 'body', true],
] as const) {
  test(name, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await startGame(page);
    let reportRequests = 0;
    let release!: () => void;
    const held = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/assets/SoloWeekReport-*.js', async route => {
      reportRequests++;
      await held;
      if (reject) await route.abort();
      else await route.continue();
    });
    try {
      const opener = page.locator('#life-nav-report');
      await keyActivate(page, opener);
      await expect.poll(() => reportRequests).toBe(1);
      const reports = page.locator('[data-life-view="reports"]');
      const loading = reports.getByRole('status');
      const region = reports.getByRole('region', { name: 'Weekly city report', exact: true });
      const nextWeek = reports.getByRole('button', { name: 'Plan next week', exact: true });
      const heading = page.locator('#life-reports-heading');
      await expect(reports).toBeVisible();
      await expect(loading).toHaveText('Loading…');
      await expect(region).toHaveCount(0);
      await expect(nextWeek).toBeVisible();
      await expect(nextWeek).toHaveAttribute('aria-disabled', 'true');
      await expect(opener).toBeFocused();
      await expect(heading).not.toBeFocused();
      if (move === 'control') {
        await page.keyboard.press('Tab');
        await expect(nextWeek).toBeFocused();
      } else if (move === 'body') {
        await loading.click();
        expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
      }
      release();
      if (reject) await expect(reports.getByRole('alert')).toHaveText(failed);
      else {
        await expect(region.getByText('No resolved week yet', { exact: true })).toBeVisible();
        await expect(region).toBeVisible();
      }
      expect(reportRequests).toBe(1);
      if (move === 'steady') await expect(heading).toBeFocused();
      else {
        if (move === 'control') await expect(nextWeek).toBeFocused();
        else expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
        await expect(heading).not.toBeFocused();
      }
      if (reject) {
        await expect(nextWeek).toBeVisible();
        await expect(nextWeek).toHaveAttribute('aria-disabled', 'true');
      }
    } finally {
      release();
    }
  });
}

test('a held report load keeps focus inside the Information dialog at 1280px', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await startGame(page);
  let reportRequests = 0;
  let release!: () => void;
  const held = new Promise<void>(resolve => { release = resolve; });
  await page.route('**/assets/SoloWeekReport-*.js', async route => {
    reportRequests++;
    await held;
    await route.continue();
  });
  try {
    await keyActivate(page, page.locator('#life-nav-report'));
    await expect.poll(() => reportRequests).toBe(1);
    const nav = page.getByRole('navigation', { name: 'Main', exact: true });
    await keyActivate(page, nav.getByRole('button', { name: 'Information', exact: true }));
    const dialog = page.getByRole('dialog', { name: 'Information', exact: true });
    await expect(dialog).toBeVisible();
    await expect.poll(() => dialog.evaluate(node => node.contains(document.activeElement))).toBe(true);
    release();
    const reports = page.locator('[data-life-view="reports"]');
    await expect(reports.getByRole('region', { name: 'Weekly city report', exact: true })).toBeVisible();
    expect(reportRequests).toBe(1);
    await expect(dialog).toBeVisible();
    await expect.poll(() => dialog.evaluate(node => node.contains(document.activeElement))).toBe(true);
    await expect(page.locator('#life-reports-heading')).not.toBeFocused();
    await expect(page.getByText(failed, { exact: true })).toHaveCount(0);
  } finally {
    release();
  }
});

test('a held report load followed by End Week uses the resolved report and focus at 1280px', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await startGame(page);
  const initial = await exportLife(page);
  const ended = executeCharacterLifeCommand(initial, {
    type: 'END_WEEK', expectedRevision: initial.city.revision, expectedWeek: initial.city.world.week,
  });
  expect(ended.success).toBe(true);
  if (!ended.success) throw Error(ended.error.message);
  let reportRequests = 0;
  let release!: () => void;
  const held = new Promise<void>(resolve => { release = resolve; });
  await page.route('**/assets/SoloWeekReport-*.js', async route => {
    reportRequests++;
    await held;
    await route.continue();
  });
  try {
    await keyActivate(page, page.locator('#life-nav-report'));
    await expect.poll(() => reportRequests).toBe(1);
    await go(page, 'city');
    await keyActivate(page, page.getByTestId('life-end-week'));
    await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', String(ended.next.city.revision));
    release();
    const reports = page.locator('[data-life-view="reports"]');
    await expect(reports.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
    await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', String(ended.next.city.revision));
    expect(reportRequests).toBe(1);
    await expect(reports.getByRole('button', { name: 'Plan next week', exact: true })).toHaveAttribute('aria-disabled', 'false');
    await expect(page.locator('#life-reports-heading')).toBeFocused();
    await expect(page.getByText(failed, { exact: true })).toHaveCount(0);
  } finally {
    release();
  }
});
