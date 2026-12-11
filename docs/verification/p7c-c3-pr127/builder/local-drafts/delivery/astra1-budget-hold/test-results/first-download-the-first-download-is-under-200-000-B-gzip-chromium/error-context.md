# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: first-download.spec.ts >> the first download is under 200,000 B gzip
- Location: tests\e2e\first-download.spec.ts:48:1

# Error details

```
Error: expect(received).toBeLessThan(expected)

Expected: < 200000
Received:   200123
```

# Test source

```ts
  1  | import { readdir, readFile } from 'node:fs/promises';
  2  | import { gzipSync } from 'node:zlib';
  3  | import { expect, test, type Page } from '@playwright/test';
  4  | import { go, importLife, keyActivate, makeLifeWithNpcs } from './character-life-navigation.helpers.ts';
  5  | 
  6  | // R-033: the 200 KB budget counts the first download (owner: "Lần tải đầu").
  7  | const BUDGET = 200_000;
  8  | const failed = 'Could not load this panel.';
  9  | // The seven panels that load when opened (WP D2 after Corrections 1–3, plus C2.4 AcquisitionPanel).
  10 | const PANELS = ['MansionPanel', 'MarketPanel', 'WorkshopPanel', 'NpcSheet', 'EquipmentView', 'RolePicker', 'AcquisitionPanel'];
  11 | // Screens a failed load would trap the player on: they stay in the first download (Correction 3).
  12 | const EAGER = ['SoloWeekReport', 'CharacterCreation', 'CityFallen'];
  13 | const chunk = (component: string) => new RegExp(`^assets/${component}-[^/]+[.]js$`);
  14 | 
  15 | async function firstDownload() {
  16 |   const html = await readFile('packages/ui/dist/index.html', 'utf8');
  17 |   const tags = html.match(/<(script|link)\b[^>]*>/g) ?? [];
  18 |   const files = tags.flatMap(tag => {
  19 |     const url = /\s(?:src|href)="\/(assets\/[^"]+\.(?:js|css))"/.exec(tag)?.[1];
  20 |     if (!url) return [];
  21 |     if (tag.startsWith('<script')) return /\stype="module"/.test(tag) ? [url] : [];
  22 |     return /\srel="(?:modulepreload|stylesheet)"/.test(tag) ? [url] : [];
  23 |   });
  24 |   let gzip = 0;
  25 |   for (const file of files) gzip += gzipSync(await readFile(`packages/ui/dist/${file}`)).length;
  26 |   return { files: files.sort(), gzip };
  27 | }
  28 | 
  29 | function watchAssets(page: Page) {
  30 |   const requested = new Set<string>();
  31 |   page.on('request', request => {
  32 |     const path = new URL(request.url()).pathname.slice(1);
  33 |     if (/^assets\/[^/]+\.(?:js|css)$/.test(path)) requested.add(path);
  34 |   });
  35 |   return requested;
  36 | }
  37 | 
  38 | const loaded = (requested: Set<string>, component: string) => [...requested].some(path => chunk(component).test(path));
  39 | 
  40 | async function startGame(page: Page) {
  41 |   const requested = watchAssets(page);
  42 |   await page.goto('/');
  43 |   await importLife(page, makeLifeWithNpcs());
  44 |   await page.waitForLoadState('networkidle');
  45 |   return requested;
  46 | }
  47 | 
  48 | test('the first download is under 200,000 B gzip', async () => {
  49 |   const { files, gzip } = await firstDownload();
  50 |   test.info().annotations.push({ type: 'first-download', description: `${gzip} B gzip: ${files.join(', ')}` });
  51 |   expect(files.length).toBeGreaterThan(0);
  52 |   const assets = (await readdir('packages/ui/dist/assets')).map(name => `assets/${name}`);
  53 |   for (const component of PANELS) {
  54 |     expect(assets.some(path => chunk(component).test(path)), `${component} has its own file`).toBe(true);
  55 |     expect(files.some(path => chunk(component).test(path)), `${component} is not in the first download`).toBe(false);
  56 |   }
  57 |   for (const component of EAGER) expect(assets.some(path => chunk(component).test(path)), `${component} has no file of its own`).toBe(false);
> 58 |   expect(gzip).toBeLessThan(BUDGET);
     |                ^ Error: expect(received).toBeLessThan(expected)
  59 | });
  60 | 
  61 | test('the game screen requests no file beyond the first download until a panel opens', async ({ page }) => {
  62 |   const requested = await startGame(page);
  63 |   expect([...requested].sort()).toEqual((await firstDownload()).files);
  64 |   for (const component of PANELS) expect(loaded(requested, component), `${component} requested at start-up`).toBe(false);
  65 | });
  66 | 
  67 | test('opening a panel loads its own file', async ({ page }) => {
  68 |   const requested = await startGame(page);
  69 |   await go(page, 'city');
  70 |   expect(loaded(requested, 'MansionPanel')).toBe(false);
  71 |   await keyActivate(page, page.getByTestId('trial-tile-estate-1'));
  72 |   await expect(page.getByRole('region', { name: 'Mansion rooms' })).toBeVisible();
  73 |   expect(loaded(requested, 'MansionPanel')).toBe(true);
  74 |   await go(page, 'session');
  75 |   await page.getByRole('button', { name: 'Options', exact: true }).click();
  76 |   await expect(page.getByRole('region', { name: 'Error log', exact: true })).toBeVisible();
  77 |   await expect(page.getByText(failed)).toHaveCount(0);
  78 | });
  79 | 
  80 | test('a panel that fails to load shows a message, logs once and the game keeps working', async ({ page }) => {
  81 |   await page.route('**/assets/MansionPanel-*.js', route => route.abort());
  82 |   await startGame(page);
  83 |   await go(page, 'city');
  84 |   await keyActivate(page, page.getByTestId('trial-tile-estate-1'));
  85 |   await expect(page.getByText(failed)).toBeVisible();
  86 |   await go(page, 'session');
  87 |   await page.getByRole('button', { name: 'Options', exact: true }).click();
  88 |   const log = page.getByRole('region', { name: 'Error log', exact: true });
  89 |   const entry = log.getByRole('listitem').filter({ hasText: 'PANEL_LOAD_FAILED' });
  90 |   await expect(entry).toHaveCount(1);
  91 |   await expect(entry).toContainText(/Occurrences: 1 ·/);
  92 |   await go(page, 'reports');
  93 |   await page.getByTestId('life-end-week').click();
  94 |   await expect(page.getByRole('heading', { name: 'Week 1 · Year 1 report', exact: true })).toBeVisible();
  95 |   await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  96 |   await expect(page.getByTestId('life-end-week')).toHaveText('End Week');
  97 | });
  98 | 
```