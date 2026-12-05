import { readdir, readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { expect, test, type Page } from '@playwright/test';
import { go, importLife, keyActivate, makeLifeWithNpcs } from './character-life-navigation.helpers.ts';

// R-033: the 200 KB budget counts the first download (owner: "Lần tải đầu").
const BUDGET = 200_000;
const failed = 'Could not load this panel.';
// The nine panels that load when opened (WP D2 after Corrections 1 and 2).
const PANELS = ['SoloWeekReport', 'MansionPanel', 'MarketPanel', 'WorkshopPanel', 'NpcSheet', 'EquipmentView', 'RolePicker', 'CharacterCreation', 'CityFallen'];
const chunk = (component: string) => new RegExp(`^assets/${component}-[^/]+\\.js$`);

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

// Fails the first request for a panel file, then lets later requests through.
async function failOnce(page: Page, component: string) {
  let calls = 0;
  await page.route(`**/assets/${component}-*.js`, route => (calls++ === 0 ? route.abort() : route.continue()));
}

async function errorLog(page: Page) {
  await go(page, 'session');
  await page.getByRole('button', { name: 'Options', exact: true }).click();
  return page.getByRole('region', { name: 'Error log', exact: true });
}

test('the first download is under 200,000 B gzip', async () => {
  const { files, gzip } = await firstDownload();
  test.info().annotations.push({ type: 'first-download', description: `${gzip} B gzip: ${files.join(', ')}` });
  expect(files.length).toBeGreaterThan(0);
  expect(gzip).toBeLessThan(BUDGET);
  const assets = (await readdir('packages/ui/dist/assets')).map(name => `assets/${name}`);
  for (const component of PANELS) {
    expect(assets.some(path => chunk(component).test(path)), `${component} has its own file`).toBe(true);
    expect(files.some(path => chunk(component).test(path)), `${component} is not in the first download`).toBe(false);
  }
});

test('the game screen requests no file beyond the first download until a panel opens', async ({ page }) => {
  const requested = await startGame(page);
  expect([...requested].sort()).toEqual((await firstDownload()).files);
  for (const component of PANELS) expect(loaded(requested, component), `${component} requested at start-up`).toBe(false);
});

test('opening a panel loads its own file', async ({ page }) => {
  const requested = await startGame(page);
  expect(loaded(requested, 'SoloWeekReport')).toBe(false);
  await go(page, 'reports');
  await expect.poll(() => loaded(requested, 'SoloWeekReport')).toBe(true);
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

test('New Game loads Character Creation when pressed', async ({ page }) => {
  const requested = watchAssets(page);
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(loaded(requested, 'CharacterCreation')).toBe(false);
  await page.getByRole('button', { name: 'New Game', exact: true }).click();
  await expect.poll(() => loaded(requested, 'CharacterCreation')).toBe(true);
  await expect(page.getByRole('heading', { name: 'Character Creation', exact: true })).toBeVisible();
  await expect(page.getByText(failed)).toHaveCount(0);
});

test('a panel that fails to load shows a message, logs once and the game keeps working', async ({ page }) => {
  await page.route('**/assets/MansionPanel-*.js', route => route.abort());
  await startGame(page);
  await go(page, 'city');
  await keyActivate(page, page.getByTestId('trial-tile-estate-1'));
  await expect(page.getByText(failed)).toBeVisible();
  const log = await errorLog(page);
  await expect(log).toContainText('PANEL_LOAD_FAILED');
  await expect(log).toContainText('Occurrences: 1');
  await go(page, 'reports');
  await page.getByTestId('life-end-week').click();
  await expect(page.getByRole('heading', { name: 'Week 1 · Year 1 report', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  await expect(page.getByTestId('life-end-week')).toHaveText('End Week');
});

test('a Report that failed to load opens with Try again after End Week, and the next week can be planned', async ({ page }) => {
  await failOnce(page, 'SoloWeekReport');
  await startGame(page);
  await go(page, 'reports');
  await expect(page.getByText(failed)).toBeVisible();
  await page.getByTestId('life-end-week').click();
  await go(page, 'city');
  await go(page, 'reports');
  await expect(page.getByText(failed)).toBeVisible();
  await page.getByRole('button', { name: 'Try again', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Week 1 · Year 1 report', exact: true })).toBeVisible();
  await expect(page.getByText(failed)).toHaveCount(0);
  await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  await expect(page.getByTestId('life-end-week')).toHaveText('End Week');
  const log = await errorLog(page);
  await expect(log).toContainText('PANEL_LOAD_FAILED');
  await expect(log).toContainText('Occurrences: 1');
});

test('Character Creation that failed to load opens with Try again', async ({ page }) => {
  await failOnce(page, 'CharacterCreation');
  await page.goto('/');
  await page.getByRole('button', { name: 'New Game', exact: true }).click();
  await expect(page.getByText(failed)).toBeVisible();
  await page.getByRole('button', { name: 'Try again', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Character Creation', exact: true })).toBeVisible();
  await expect(page.getByText(failed)).toHaveCount(0);
});
