import { readdir, readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { expect, test, type Page } from '@playwright/test';
import { go, importLife, keyActivate, makeLifeWithNpcs } from './character-life-navigation.helpers.ts';

// R-033: the 200 KB budget counts the first download (owner: "Lần tải đầu").
const BUDGET = 200_000;
const failed = 'Could not load this panel.';
// The seven panels that load when opened (WP D2 after Corrections 1–3, plus C2.4 AcquisitionPanel).
const PANELS = ['MansionPanel', 'MarketPanel', 'WorkshopPanel', 'NpcSheet', 'EquipmentView', 'RolePicker', 'AcquisitionPanel'];
// Screens a failed load would trap the player on: they stay in the first download (Correction 3).
const EAGER = ['SoloWeekReport', 'CharacterCreation', 'CityFallen'];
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

test('the first download is under 200,000 B gzip', async () => {
  const { files, gzip } = await firstDownload();
  test.info().annotations.push({ type: 'first-download', description: `${gzip} B gzip: ${files.join(', ')}` });
  expect(files.length).toBeGreaterThan(0);
  const assets = (await readdir('packages/ui/dist/assets')).map(name => `assets/${name}`);
  for (const component of PANELS) {
    expect(assets.some(path => chunk(component).test(path)), `${component} has its own file`).toBe(true);
    expect(files.some(path => chunk(component).test(path)), `${component} is not in the first download`).toBe(false);
  }
  for (const component of EAGER) expect(assets.some(path => chunk(component).test(path)), `${component} has no file of its own`).toBe(false);
  expect(gzip).toBeLessThan(BUDGET);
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
