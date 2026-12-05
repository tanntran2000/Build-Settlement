# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: acquisition.spec.ts >> acquisition panels, keyboard bids and real report rows at 1280px
- Location: tests\e2e\acquisition.spec.ts:26:3

# Error details

```
Error: expect(locator).toBeFocused() failed

Locator:  getByRole('region', { name: 'Guild acquisitions' }).getByRole('heading', { name: 'Guild acquisitions' })
Expected: focused
Received: inactive
Timeout:  5000ms

Call log:
  - Expect "toBeFocused" getByRole('region', { name: 'Guild acquisitions' }).getByRole('heading', { name: 'Guild acquisitions' }) with timeout 5000ms
  - waiting for getByRole('region', { name: 'Guild acquisitions' }).getByRole('heading', { name: 'Guild acquisitions' })
    14 × locator resolved to <h4 tabindex="-1" id="acquisition-panel-service-1">Guild acquisitions</h4>
       - unexpected value "inactive"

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
  25  | for (const width of [1280, 1600]) {
  26  |   test(`acquisition panels, keyboard bids and real report rows at ${width}px`, async ({ page }, testInfo) => {
  27  |     await page.setViewportSize({ width, height: width === 1600 ? 1000 : 900 });
  28  |     await page.goto('/?mode=world-life');
  29  |     await importLife(page, stocked());
  30  |     await go(page, 'city');
  31  |     await keyActivate(page, page.getByTestId('trial-tile-service-1'));
  32  |     const guild = page.getByRole('region', { name: 'Guild acquisitions' });
> 33  |     await expect(guild.getByRole('heading', { name: 'Guild acquisitions' })).toBeFocused();
      |                                                                              ^ Error: expect(locator).toBeFocused() failed
  34  |     await expect(guild.getByRole('tab', { name: 'Auction' })).toHaveCount(0);
  35  |     await expect(guild.getByRole('article')).toHaveCount(4);
  36  |     const first = guild.getByRole('article').first();
  37  |     await expect(guild.getByRole('article').getByRole('heading')).toHaveText([
  38  |       'Ardis Frostmere', 'Tesrin Emberloom', 'Lethra Pearlreach', 'Maysel Waylark',
  39  |     ]);
  40  |     await expect(guild.getByRole('article').locator('p')).toHaveText([
  41  |       'Age 34 · Mature · Frontier', 'Guild · Servant', 'Medical 39 · Management 36',
  42  |       'Beauty 62 · Mind 70 · Obedience 63', '8 Gold · 2 Gold/week',
  43  |       'Age 26 · Young Adult · Scholar District', 'Guild · Servant', 'Combat 41 · Negotiation 32',
  44  |       'Beauty 65 · Mind 47 · Obedience 59', '8 Gold · 2 Gold/week',
  45  |       'Age 35 · Mature · Port Town', 'Guild · Servant', 'Negotiation 42 · Management 41',
  46  |       'Beauty 54 · Mind 36 · Obedience 60', '8 Gold · 2 Gold/week',
  47  |       'Age 42 · Mature · Caravan', 'Guild · Servant', 'Combat 30 · Technical 26',
  48  |       'Beauty 40 · Mind 35 · Obedience 56', '7 Gold · 2 Gold/week',
  49  |     ]);
  50  |     await expect(first.getByRole('combobox')).toHaveValue('estate-1');
  51  |     await keyActivate(page, first.getByRole('button', { name: 'Hire' }));
  52  |     await expect(first.getByRole('button', { name: 'Hire' })).toHaveAttribute('aria-disabled', 'true');
  53  |     await expect(first.getByRole('button', { name: 'Hire' })).toHaveAccessibleDescription('That offer is no longer available.');
  54  | 
  55  |     await keyActivate(page, page.getByTestId('trial-tile-slum-1'));
  56  |     await expect(page.getByRole('region', { name: 'Slave Market acquisitions' }).getByRole('article')).toHaveCount(4);
  57  |     await keyActivate(page, page.getByTestId('trial-tile-spec-2'));
  58  |     const auction = page.getByRole('region', { name: 'Auction House acquisitions' });
  59  |     await expect(auction.getByRole('article')).toHaveCount(4);
  60  |     if (width === 1280) await auction.screenshot({ path: testInfo.outputPath('acquisition-for-sale-1280.png') });
  61  |     await auction.getByRole('tab', { name: 'For sale' }).focus();
  62  |     await page.keyboard.press('ArrowRight');
  63  |     await expect(auction.getByRole('tab', { name: 'Auction' })).toBeFocused();
  64  |     await expect(auction.getByRole('tab', { name: 'Auction' })).toHaveAttribute('aria-selected', 'true');
  65  |     const lot = auction.getByRole('tabpanel', { name: 'Auction' }).getByRole('article');
  66  |     await expect(lot.getByRole('heading', { name: 'Fennel Oatbridge', exact: true })).toBeVisible();
  67  |     await expect(lot.locator(':scope > p')).toHaveText([
  68  |       'Age 39 · Mature · Farming Village', 'Auction House · Slave', 'Negotiation 78 · Medical 72',
  69  |       'Beauty 72 · Mind 7 · Obedience 65', 'Opening 45 Gold · Current 45 Gold · Leader No bidder', 'No bids yet.',
  70  |     ]);
  71  |     const rivals = auction.getByRole('list', { name: 'Rival bidders' });
  72  |     await expect(rivals.getByRole('listitem')).toHaveText([
  73  |       'Thesara Reedmark · Cautious · In', 'Edris Thornwold · Keen · In', 'Ivrayne Copperfen · Steady · In',
  74  |     ]);
  75  |     await expect(auction.getByRole('button', { name: '+25 Gold', exact: true })).toBeVisible();
  76  |     await expect(auction.getByRole('button', { name: 'Withdraw', exact: true })).toBeVisible();
  77  |     await keyActivate(page, auction.getByRole('button', { name: '+5 Gold', exact: true }));
  78  |     await expect(lot.getByText('Opening 45 Gold · Current 55 Gold · Leader Edris Thornwold', { exact: true })).toBeVisible();
  79  |     await expect(rivals.getByRole('listitem')).toHaveText([
  80  |       'Thesara Reedmark · Cautious · Out', 'Edris Thornwold · Keen · In', 'Ivrayne Copperfen · Steady · In',
  81  |     ]);
  82  |     const bidLog = auction.getByRole('list', { name: 'Bid log' });
  83  |     await expect(bidLog.getByRole('listitem')).toHaveText([
  84  |       'You bid 50 Gold.', 'Thesara Reedmark drops out at 50.', 'Edris Thornwold bids 55 Gold.',
  85  |     ]);
  86  |     const markers = await Promise.all([rivals, bidLog].map(list =>
  87  |       list.evaluate(element => getComputedStyle(element).listStylePosition)));
  88  |     if (width === 1280) await auction.screenshot({ path: testInfo.outputPath('acquisition-auction-1280.png') });
  89  |     expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  90  | 
  91  |     const before = await exportLife(page), result = act(before, 'END_WEEK', { expectedWeek: before.city.world.week });
  92  |     await keyActivate(page, page.getByTestId('life-end-week'));
  93  |     await expectReport(page, result.report!);
  94  |     await expect(page.getByRole('region', { name: 'Household activity' }).getByRole('listitem')).toHaveText([
  95  |       'Recruited · Ardis Frostmere', 'Lot sold to a rival · Auction House · 55 Gold', 'Lot sold to a rival · Slave Market · 45 Gold', 'Wages paid · 2 Gold',
  96  |     ]);
  97  |     expect(markers).toStrictEqual(['inside', 'inside']);
  98  |   });
  99  | }
  100 | test('sells a market slave and releases a servant from the roster with exact weekly rows', async ({ page }) => {
  101 |   const s = stocked();
  102 |   const bought = act(s, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-2' }).next;
  103 |   const hired = act(bought, 'BUY_NPC', { source: 'guild', slot: 0, homeTileId: 'estate-2' }).next;
  104 |   const [slave, servant] = hired.npcs;
  105 |   await page.goto('/?mode=world-life');
  106 |   await importLife(page, hired);
  107 |   await go(page, 'city');
  108 |   await keyActivate(page, page.getByTestId('trial-tile-slum-1'));
  109 |   const panel = page.getByRole('region', { name: 'Slave Market acquisitions' });
  110 |   await expect(panel.getByRole('button', { name: 'Sell ' + servant.character.name })).toHaveAccessibleDescription('Only slaves can be sold.');
  111 |   await keyActivate(page, panel.getByRole('button', { name: 'Sell ' + slave.character.name }));
  112 |   const sold = act(hired, 'SELL_NPC', { npcId: slave.character.id }).next;
  113 |   expect(await exportLife(page)).toStrictEqual(sold);
  114 |   await go(page, 'characters');
  115 |   await selectPerson(page, servant.character.id);
  116 |   await selectArea(page, 'Work');
  117 |   await keyActivate(page, page.getByRole('button', { name: 'Release', exact: true }));
  118 |   const released = act(sold, 'RELEASE_NPC', { npcId: servant.character.id }).next;
  119 |   await expect(page.getByTestId('character-player')).toBeFocused();
  120 |   expect(await exportLife(page)).toStrictEqual(released);
  121 |   await keyActivate(page, page.getByTestId('life-end-week'));
  122 |   const result = act(released, 'END_WEEK', { expectedWeek: released.city.world.week });
  123 |   await expectReport(page, result.report!);
  124 |   const household = page.getByRole('region', { name: 'Household activity' });
  125 |   await expect(household.getByText('Sold · ' + slave.character.name)).toBeVisible();
  126 |   await expect(household.getByText('Released · ' + servant.character.name)).toBeVisible();
  127 |   await expect(household.getByRole('listitem')).toHaveText([
  128 |     'Recruited · Ardis Frostmere', 'Recruited · Alwen Barleyfold', 'Sold · Alwen Barleyfold', 'Released · Ardis Frostmere',
  129 |     'Lot sold to a rival · Auction House · 45 Gold', 'Lot sold to a rival · Slave Market · 45 Gold',
  130 |   ]);
  131 | });
  132 | 
  133 | test('round-trips the largest representative 100-NPC market checkpoint through IndexedDB and JSON', async ({ page }, testInfo) => {
```