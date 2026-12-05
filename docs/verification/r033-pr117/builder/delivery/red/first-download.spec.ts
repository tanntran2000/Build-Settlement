import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { expect, test, type Page } from '@playwright/test';
import { go, importLife, keyActivate, makeLifeWithNpcs } from './character-life-navigation.helpers.ts';

// R-033: the 200 KB budget counts the first download (owner: "Lần tải đầu").
const BUDGET = 200_000;
const failed = 'Could not load this panel.';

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

const loaded = (requested: Set<string>, component: string) =>
  [...requested].some(path => new RegExp(`^assets/${component}-[^/]+\\.js$`).test(path));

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
  expect(gzip).toBeLessThan(BUDGET);
});

test('the game screen requests no file beyond the first download until a panel opens', async ({ page }) => {
  const requested = await startGame(page);
  expect([...requested].sort()).toEqual((await firstDownload()).files);
});

test('opening a panel loads its own file', async ({ page }) => {
  const requested = await startGame(page);
  await go(page, 'reports');
  await expect.poll(() => loaded(requested, 'SoloWeekReport')).toBe(true);
  await go(page, 'city');
  await keyActivate(page, page.getByTestId('trial-tile-estate-1'));
  await expect(page.getByRole('region', { name: 'Mansion rooms' })).toBeVisible();
  expect(loaded(requested, 'MansionPanel')).toBe(true);
  await go(page, 'session');
  await page.getByRole('button', { name: 'Options', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Error log', exact: true })).toBeVisible();
  expect(loaded(requested, 'OptionsDialog')).toBe(true);
  await expect(page.getByText(failed)).toHaveCount(0);
});

test('New Game loads Character Creation when pressed', async ({ page }) => {
  const requested = watchAssets(page);
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(loaded(requested, 'CharacterCreation')).toBe(false);
  await page.getByRole('button', { name: 'New Game', exact: true }).click();
  await expect.poll(() => loaded(requested, 'CharacterCreation')).toBe(true);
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
  await expect(log).toContainText('PANEL_LOAD_FAILED');
  await expect(log).toContainText('Occurrences: 1');
  await go(page, 'reports');
  await page.getByTestId('life-end-week').click();
  await expect(page.getByRole('button', { name: 'Plan next week', exact: true })).toBeVisible();
});
