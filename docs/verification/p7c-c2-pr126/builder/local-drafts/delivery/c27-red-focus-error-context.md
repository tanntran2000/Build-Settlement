# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: acquisition.spec.ts >> acquisition loading respects focus moved to page text on resolve and reject
- Location: tests\e2e\acquisition.spec.ts:25:1

# Error details

```
Error: expect(locator).not.toBeFocused() failed

Locator:  getByRole('region', { name: 'Guild acquisitions' }).getByRole('heading', { name: 'Guild acquisitions' })
Expected: not focused
Received: focused
Timeout:  5000ms

Call log:
  - Expect "not toBeFocused" getByRole('region', { name: 'Guild acquisitions' }).getByRole('heading', { name: 'Guild acquisitions' }) with timeout 5000ms
  - waiting for getByRole('region', { name: 'Guild acquisitions' }).getByRole('heading', { name: 'Guild acquisitions' })
    14 × locator resolved to <h4 tabindex="-1" id="acquisition-panel-service-1">Guild acquisitions</h4>
       - unexpected value "focused"

```

```yaml
- heading "Guild acquisitions" [level=4]
```

# Test source

```ts
  1   | import { writeFile } from 'node:fs/promises';
  2   | import { expect, test } from '@playwright/test';
  3   | import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
  4   | import { emptyAcquisition, P7A_TRIAL, type CharacterLifeSessionState } from '../../packages/core/src/index.ts';
  5   | import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '../../packages/persistence/src/index.ts';
  6   | import { populate, town } from '../../packages/simulation/src/__tests__/acquisition-fixture.ts';
  7   | import { readStoredRecords, storedSaveText } from './storage.helpers.ts';
  8   | import { expectReport, exportLife, go, importLife, keyActivate, makeLife, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.ts';
  9   | import { seedFixtureMansionBeds } from '../../packages/core/src/__tests__/helpers/npcs.ts';
  10  | 
  11  | function act(s: CharacterLifeSessionState, type: string, fields: Record<string, unknown>) {
  12  |   const result = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
  13  |   if (!result.success) throw Error(result.error.message);
  14  |   return result;
  15  | }
  16  | function stocked() {
  17  |   let s = makeLife(42);
  18  |   seedFixtureMansionBeds(s.city);
  19  |   for (const [tileId, typeId] of [['service-1', 'guild'], ['spec-2', 'auction-house'], ['slum-1', 'slave-market']]) {
  20  |     s = act(s, 'BUILD', { tileId, typeId }).next;
  21  |   }
  22  |   return s;
  23  | }
  24  | 
  25  | test('acquisition loading respects focus moved to page text on resolve and reject', async ({ page }) => {
  26  |   await page.setViewportSize({ width: 1280, height: 900 });
  27  |   const chunk = '**/assets/AcquisitionPanel-*.js';
  28  |   for (const outcome of ['resolve', 'reject'] as const) {
  29  |     let release!: () => void;
  30  |     let requested!: () => void;
  31  |     const held = new Promise<void>(resolve => { release = resolve; });
  32  |     const seen = new Promise<void>(resolve => { requested = resolve; });
  33  |     await page.route(chunk, async route => {
  34  |       requested();
  35  |       await held;
  36  |       if (outcome === 'reject') await route.abort();
  37  |       else await route.continue();
  38  |     });
  39  |     try {
  40  |       await page.goto('/?mode=world-life');
  41  |       await importLife(page, stocked());
  42  |       await go(page, 'city');
  43  |       const tile = page.getByTestId('trial-tile-service-1');
  44  |       await keyActivate(page, tile);
  45  |       await seen;
  46  |       const inside = page.getByRole('region', { name: 'Inside City', exact: true });
  47  |       await expect(inside.getByRole('status')).toHaveText('Loading…');
  48  |       await expect(tile).toBeFocused();
  49  |       const savedFocus = await page.evaluateHandle(() => document.activeElement);
  50  |       expect(await savedFocus.evaluate(element => element?.getAttribute('data-testid'))).toBe('trial-tile-service-1');
  51  |       await inside.locator(':scope > p').first().click();
  52  |       await expect(page.locator('body')).toBeFocused();
  53  |       expect(await savedFocus.evaluate(element => element?.isConnected)).toBe(true);
  54  |       release();
  55  |       const guildHeading = page.getByRole('region', { name: 'Guild acquisitions' }).getByRole('heading', { name: 'Guild acquisitions' });
  56  |       const managementHeading = page.getByRole('region', { name: 'Manage tile' }).getByRole('heading', { name: 'service-1 · town', exact: true });
  57  |       await expect(managementHeading).toBeVisible();
  58  |       if (outcome === 'resolve') await expect(guildHeading).toBeVisible();
  59  |       else await expect(inside.getByText('Could not load this panel.', { exact: true })).toBeVisible();
  60  |       // Let the load continuation and its Svelte tick finish before checking focus.
  61  |       await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => resolve())));
> 62  |       if (outcome === 'resolve') await expect(guildHeading).not.toBeFocused();
      |                                                                 ^ Error: expect(locator).not.toBeFocused() failed
  63  |       else await expect(managementHeading).not.toBeFocused();
  64  |       await expect(page.locator('body')).toBeFocused();
  65  |       expect(await savedFocus.evaluate(element => element?.isConnected)).toBe(true);
  66  |       await savedFocus.dispose();
  67  |       test.info().annotations.push({ type: 'focus-load-outcome', description: outcome });
  68  |     } finally {
  69  |       release();
  70  |       await page.unroute(chunk);
  71  |     }
  72  |   }
  73  | });
  74  | 
  75  | for (const width of [1280, 1600]) {
  76  |   test(`acquisition panels, keyboard bids and real report rows at ${width}px`, async ({ page }, testInfo) => {
  77  |     await page.setViewportSize({ width, height: width === 1600 ? 1000 : 900 });
  78  |     await page.goto('/?mode=world-life');
  79  |     await importLife(page, stocked());
  80  |     await go(page, 'city');
  81  |     await keyActivate(page, page.getByTestId('trial-tile-service-1'));
  82  |     const guild = page.getByRole('region', { name: 'Guild acquisitions' });
  83  |     await expect(guild.getByRole('heading', { name: 'Guild acquisitions' })).toBeFocused();
  84  |     await expect(guild.getByRole('tab', { name: 'Auction' })).toHaveCount(0);
  85  |     await expect(guild.getByRole('article')).toHaveCount(4);
  86  |     const first = guild.getByRole('article').first();
  87  |     await expect(guild.getByRole('article').getByRole('heading')).toHaveText([
  88  |       'Ardis Frostmere', 'Tesrin Emberloom', 'Lethra Pearlreach', 'Maysel Waylark',
  89  |     ]);
  90  |     await expect(guild.getByRole('article').locator('p')).toHaveText([
  91  |       'Age 34 · Mature · Frontier', 'Guild · Servant', 'Medical 39 · Management 36',
  92  |       'Beauty 62 · Mind 70 · Obedience 63', '8 Gold · 2 Gold/week',
  93  |       'Age 26 · Young Adult · Scholar District', 'Guild · Servant', 'Combat 41 · Negotiation 32',
  94  |       'Beauty 65 · Mind 47 · Obedience 59', '8 Gold · 2 Gold/week',
  95  |       'Age 35 · Mature · Port Town', 'Guild · Servant', 'Negotiation 42 · Management 41',
  96  |       'Beauty 54 · Mind 36 · Obedience 60', '8 Gold · 2 Gold/week',
  97  |       'Age 42 · Mature · Caravan', 'Guild · Servant', 'Combat 30 · Technical 26',
  98  |       'Beauty 40 · Mind 35 · Obedience 56', '7 Gold · 2 Gold/week',
  99  |     ]);
  100 |     await expect(first.getByRole('combobox')).toHaveValue('estate-1');
  101 |     await keyActivate(page, first.getByRole('button', { name: 'Hire' }));
  102 |     await expect(first.getByRole('button', { name: 'Hire' })).toHaveAttribute('aria-disabled', 'true');
  103 |     await expect(first.getByRole('button', { name: 'Hire' })).toHaveAccessibleDescription('That offer is no longer available.');
  104 | 
  105 |     await keyActivate(page, page.getByTestId('trial-tile-slum-1'));
  106 |     await expect(page.getByRole('region', { name: 'Slave Market acquisitions' }).getByRole('article')).toHaveCount(4);
  107 |     await keyActivate(page, page.getByTestId('trial-tile-spec-2'));
  108 |     const auction = page.getByRole('region', { name: 'Auction House acquisitions' });
  109 |     await expect(auction.getByRole('article')).toHaveCount(4);
  110 |     if (width === 1280) await auction.screenshot({ path: testInfo.outputPath('acquisition-for-sale-1280.png') });
  111 |     await auction.getByRole('tab', { name: 'For sale' }).focus();
  112 |     await page.keyboard.press('ArrowRight');
  113 |     await expect(auction.getByRole('tab', { name: 'Auction' })).toBeFocused();
  114 |     await expect(auction.getByRole('tab', { name: 'Auction' })).toHaveAttribute('aria-selected', 'true');
  115 |     const lot = auction.getByRole('tabpanel', { name: 'Auction' }).getByRole('article');
  116 |     await expect(lot.getByRole('heading', { name: 'Fennel Oatbridge', exact: true })).toBeVisible();
  117 |     await expect(lot.locator(':scope > p')).toHaveText([
  118 |       'Age 39 · Mature · Farming Village', 'Auction House · Slave', 'Negotiation 78 · Medical 72',
  119 |       'Beauty 72 · Mind 7 · Obedience 65', 'Opening 45 Gold · Current 45 Gold · Leader No bidder', 'No bids yet.',
  120 |     ]);
  121 |     const rivals = auction.getByRole('list', { name: 'Rival bidders' });
  122 |     await expect(rivals.getByRole('listitem')).toHaveText([
  123 |       'Thesara Reedmark · Cautious · In', 'Edris Thornwold · Keen · In', 'Ivrayne Copperfen · Steady · In',
  124 |     ]);
  125 |     await expect(auction.getByRole('button', { name: '+25 Gold', exact: true })).toBeVisible();
  126 |     await expect(auction.getByRole('button', { name: 'Withdraw', exact: true })).toBeVisible();
  127 |     await keyActivate(page, auction.getByRole('button', { name: '+5 Gold', exact: true }));
  128 |     await expect(lot.getByText('Opening 45 Gold · Current 55 Gold · Leader Edris Thornwold', { exact: true })).toBeVisible();
  129 |     await expect(rivals.getByRole('listitem')).toHaveText([
  130 |       'Thesara Reedmark · Cautious · Out', 'Edris Thornwold · Keen · In', 'Ivrayne Copperfen · Steady · In',
  131 |     ]);
  132 |     const bidLog = auction.getByRole('list', { name: 'Bid log' });
  133 |     await expect(bidLog.getByRole('listitem')).toHaveText([
  134 |       'You bid 50 Gold.', 'Thesara Reedmark drops out at 50.', 'Edris Thornwold bids 55 Gold.',
  135 |     ]);
  136 |     const markers = await Promise.all([rivals, bidLog].map(list =>
  137 |       list.evaluate(element => getComputedStyle(element).listStylePosition)));
  138 |     if (width === 1280) await auction.screenshot({ path: testInfo.outputPath('acquisition-auction-1280.png') });
  139 |     expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  140 | 
  141 |     const before = await exportLife(page), result = act(before, 'END_WEEK', { expectedWeek: before.city.world.week });
  142 |     await keyActivate(page, page.getByTestId('life-end-week'));
  143 |     await expectReport(page, result.report!);
  144 |     await expect(page.getByRole('region', { name: 'Household activity' }).getByRole('listitem')).toHaveText([
  145 |       'Recruited · Ardis Frostmere', 'Lot sold to a rival · Auction House · 55 Gold', 'Lot sold to a rival · Slave Market · 45 Gold', 'Wages paid · 2 Gold',
  146 |     ]);
  147 |     expect(markers).toStrictEqual(['inside', 'inside']);
  148 |   });
  149 | }
  150 | test('sells a market slave and releases a servant from the roster with exact weekly rows', async ({ page }) => {
  151 |   const s = stocked();
  152 |   const bought = act(s, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-2' }).next;
  153 |   const hired = act(bought, 'BUY_NPC', { source: 'guild', slot: 0, homeTileId: 'estate-2' }).next;
  154 |   const [slave, servant] = hired.npcs;
  155 |   await page.goto('/?mode=world-life');
  156 |   await importLife(page, hired);
  157 |   await go(page, 'city');
  158 |   await keyActivate(page, page.getByTestId('trial-tile-slum-1'));
  159 |   const panel = page.getByRole('region', { name: 'Slave Market acquisitions' });
  160 |   await expect(panel.getByRole('button', { name: 'Sell ' + servant.character.name })).toHaveAccessibleDescription('Only slaves can be sold.');
  161 |   await keyActivate(page, panel.getByRole('button', { name: 'Sell ' + slave.character.name }));
  162 |   const sold = act(hired, 'SELL_NPC', { npcId: slave.character.id }).next;
```