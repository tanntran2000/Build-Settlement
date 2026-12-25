# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-items.spec.ts >> C4 worn items at 1600px >> C4_E16 a sold shelf offer omits the held Money note while an unaffordable offer keeps it
- Location: tests\e2e\npc-items.spec.ts:160:3

# Error details

```
Error: expect(locator).toHaveAccessibleDescription(expected) failed

Locator:  getByRole('region', { name: 'Weekly shelf', exact: true }).getByRole('button', { name: 'Buy Maiden Pearl', exact: true })
Expected: "Sold"
Received: "Sold 4 Money is held until the robbery is answered."
Timeout:  5000ms

Call log:
  - Expect "toHaveAccessibleDescription" getByRole('region', { name: 'Weekly shelf', exact: true }).getByRole('button', { name: 'Buy Maiden Pearl', exact: true }) with timeout 5000ms
  - waiting for getByRole('region', { name: 'Weekly shelf', exact: true }).getByRole('button', { name: 'Buy Maiden Pearl', exact: true })
    14 × locator resolved to <button type="button" aria-disabled="true" class="svelte-olmjh8" aria-describedby="c2-shelf-2">Buy Maiden Pearl</button>
       - unexpected value "Sold 4 Money is held until the robbery is answered."

```

```yaml
- button "Buy Maiden Pearl" [disabled]
```

# Test source

```ts
  69  |     await expect(page.getByRole('region', { name: 'Potion inventory', exact: true })).toHaveCount(0);
  70  |     let next = ntrAct(s, 'BUY_DRUG', { tileId: 'slum-1', defId: 'condom' }).next; next = ntrAct(next, 'BUY_SHELF', { tileId: 'slum-1', offerIndex: 0 }).next; expect(await exportLife(page)).toStrictEqual(next);
  71  |   });
  72  |   test('C4_E08 one Escape closes the Actions tip first and the body card second', async ({ page }) => {
  73  |     await openNtr(page, fixture()); await openBody(page); await keyActivate(page, bodyDot(page, 'Hand')); const card = bodyCard(page, 'Hand'), counter = page.getByRole('button', { name: 'Actions 5/5', exact: true }), tip = page.getByRole('tooltip');
  74  |     await counter.focus(); await expect(tip).toBeVisible(); await expect(card).toBeVisible(); await page.keyboard.press('Escape'); await expect(tip).toBeHidden(); await expect(card).toBeVisible();
  75  |     await page.keyboard.press('Escape'); await expect(card).toHaveCount(0); await expect(counter).toBeFocused();
  76  |   });
  77  |   test('C4_E09 the sheet names the rise of her Lust and why she smells of desire', async ({ page }) => {
  78  |     await openNtr(page, fixture((state, npc) => { npc.life.lust = 46; npc.condition.lustOpen = 40; npc.condition.pheromoneUntil = state.city.world.week; })); await openBody(page);
  79  |     await expect(bodyPanel(page)).toContainText('Scent: Alluring: her Lust rose fast'); await ntrSheet(page).getByRole('tab', { name: '18+', exact: true }).click(); await expect(ntrSheet(page)).toContainText('46, up 6 this week');
  80  |   });
  81  |   test('C4_E10 Mouth repeats the gag refusal for an action and a request', async ({ page }) => {
  82  |     const s = await openNtr(page, fixture((state, npc) => {
  83  |       const items = state.city.society!.items;
  84  |       items.equipped[npc.character.id] = { ...items.equipped[npc.character.id], mouth: { id: items.nextItemId++, defId: 'mouth-gag' } };
  85  |       npc.household.notice = 'request';
  86  |     })), npc = s.npcs[0], actions = page.getByRole('region', { name: 'Actions for ' + npc.character.name, exact: true });
  87  |     await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
  88  |     await actions.getByLabel('Intimacy part', { exact: true }).selectOption('mouth');
  89  |     const next = actions.getByRole('button', { name: 'Continue (1 action)', exact: true });
  90  |     await expect(next).toHaveAttribute('aria-disabled', 'true'); await expect(next).toHaveAccessibleDescription('She cannot answer with the gag on.');
  91  |     await keyActivate(page, next);
  92  |     const notice = ntrSheet(page).getByRole('group', { name: 'Notice for ' + npc.character.name, exact: true });
  93  |     await notice.getByLabel('Part', { exact: true }).selectOption('mouth');
  94  |     const accept = notice.getByRole('button', { name: 'Accept (1 action)', exact: true });
  95  |     await expect(accept).toHaveAttribute('aria-disabled', 'true'); await expect(accept).toHaveAccessibleDescription('She cannot answer with the gag on.');
  96  |     await keyActivate(page, accept); expect(await exportLife(page)).toStrictEqual(s);
  97  |   });
  98  |   test('C4_E11 a request forgets a condom consumed by another action', async ({ page }) => {
  99  |     const ready = fixture((state, npc) => {
  100 |       hold(state, 'condom', 'condom'); npc.household.notice = 'request'; npc.ntr = core.emptyNtr();
  101 |       Object.assign(npc.character.relationshipToPlayer, { affection: 100, attraction: 100, resentment: 0 });
  102 |       Object.assign(npc.life, { lust: 100, stress: 0 }); npc.household.obedience = 100;
  103 |     }), [condom, remaining] = ready.city.society!.items.consumables.slice(-2);
  104 |     const expected = ntrAct(ready, 'NPC_ACTION', { npcId: ready.npcs[0].character.id, action: 'intimacy', part: 'hand', condom: condom.id }).next;
  105 |     expect(expected.player.actions.entries.at(-1)?.outcome).toBe('done'); expect(expected.player.actions.pending).toBeNull();
  106 |     expect(ready.city.society!.items.consumables.filter(item => item.defId === 'condom')).toHaveLength(2);
  107 |     expect(expected.city.society!.items.consumables.filter(item => item.defId === 'condom')).toHaveLength(1);
  108 |     expect(expected.city.society!.items.consumables.some(item => item.id === condom.id)).toBe(false);
  109 |     const s = await openNtr(page, ready), npc = s.npcs[0], notice = ntrSheet(page).getByRole('group', { name: 'Notice for ' + npc.character.name, exact: true });
  110 |     await notice.getByLabel('Condom', { exact: true }).selectOption(String(condom.id));
  111 |     const actions = page.getByRole('region', { name: 'Actions for ' + npc.character.name, exact: true });
  112 |     await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
  113 |     await actions.getByLabel('Condom', { exact: true }).selectOption(String(condom.id));
  114 |     await keyActivate(page, actions.getByRole('button', { name: 'Continue (1 action)', exact: true }));
  115 |     await expect(notice.getByLabel('Condom', { exact: true }).locator('option')).toHaveText(['No condom', 'Condom (1)']);
  116 |     expect(await notice.getByLabel('Condom', { exact: true }).locator('option').evaluateAll(nodes => nodes.map(node => (node as HTMLOptionElement).value))).toEqual(['', String(remaining.id)]);
  117 |     await expect(notice.getByLabel('Condom', { exact: true })).toHaveValue('');
  118 |     expect(await exportLife(page)).toStrictEqual(expected);
  119 |   });
  120 |   test('C4_E12 the Magic Book shows a used-book refusal before a skill is chosen', async ({ page }) => {
  121 |     const s = await openNtr(page, fixture((state, npc) => { hold(state, 'magic-book'); npc.condition.bookWeek = state.city.world.week; }));
  122 |     await openBody(page);
  123 |     const panel = page.getByRole('region', { name: 'Potions and books for ' + s.npcs[0].character.name, exact: true }), button = panel.getByRole('button', { name: 'Give Magic Book', exact: true });
  124 |     await expect(button).toHaveAttribute('aria-disabled', 'true');
  125 |     await expect(button).toHaveAccessibleDescription(/She already read a book this week\.$/);
  126 |     await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(s);
  127 |   });
  128 |   test('C4_E13 a shelf double click buys exactly one offer and leaves a Sold row', async ({ page }) => {
  129 |     const s = await openNtr(page, fixture(state => {
  130 |       state.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true }; state.player.purse.moneyMilli = 100_000;
  131 |     })), offers = s.city.society!.items.drugShelf;
  132 |     expect(offers.length).toBeGreaterThan(1); expect(s.player.purse.moneyMilli).toBeGreaterThan(offers.reduce((sum, offer) => sum + offer.priceMilli, 0));
  133 |     await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
  134 |     const shelf = page.getByRole('region', { name: 'Weekly shelf', exact: true }), first = shelf.getByRole('listitem').first(), button = first.getByRole('button', { name: 'Buy ' + core.ITEM_CATALOG[offers[0].defId].name, exact: true });
  135 |     await button.dblclick();
  136 |     await expect(shelf.getByRole('heading')).toHaveText(`Weekly shelf · ${offers.length - 1} remaining`);
  137 |     await expect(shelf.getByRole('listitem')).toHaveCount(offers.length); await expect(button).toHaveAttribute('aria-disabled', 'true'); await expect(button).toHaveAccessibleDescription('Sold');
  138 |     await expect(shelf.getByRole('heading')).toBeFocused();
  139 |     const exported = await exportLife(page), expected = ntrAct(s, 'BUY_SHELF', { tileId: 'slum-1', offerIndex: 0 }).next;
  140 |     expect(exported.city.society!.items.drugShelf).toHaveLength(offers.length - 1); expect(exported.player.purse.moneyMilli).toBe(s.player.purse.moneyMilli - offers[0].priceMilli);
  141 |     expect(exported).toStrictEqual(expected);
  142 |   });
  143 |   test('C4_E14 hovered Actions tip closes before the pinned body card with focus inside', async ({ page }) => {
  144 |     await openNtr(page, fixture()); await openBody(page); await keyActivate(page, bodyDot(page, 'Hand'));
  145 |     const card = bodyCard(page, 'Hand'), counter = page.getByRole('button', { name: 'Actions 5/5', exact: true }), tip = page.getByRole('tooltip');
  146 |     await card.focus(); await counter.hover(); await expect(card).toBeFocused(); await expect(tip).toBeVisible();
  147 |     await page.keyboard.press('Escape'); await expect(tip).toBeHidden(); await expect(card).toBeVisible(); await expect(card).toBeFocused();
  148 |     await page.keyboard.press('Escape'); await expect(card).toHaveCount(0); await expect(tip).toBeHidden();
  149 |   });
  150 |   test('C4_E15 a refused Buy describes both the game refusal and held Money', async ({ page }) => {
  151 |     const s = await openNtr(page, fixture(state => {
  152 |       state.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  153 |       state.player.purse.moneyMilli = 4_000; state.player.purse.robbery = { id: `home-robbery-w${state.city.world.week}`, week: state.city.world.week, excessMilli: 4_000 };
  154 |     }));
  155 |     await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
  156 |     const button = page.getByRole('region', { name: 'Goods for NPCs', exact: true }).getByRole('button', { name: 'Buy Condom', exact: true });
  157 |     await expect(button).toHaveAttribute('aria-disabled', 'true'); await expect(button).toHaveAccessibleDescription('Not enough Money. 4 Money is held until the robbery is answered.');
  158 |     await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(s);
  159 |   });
  160 |   test('C4_E16 a sold shelf offer omits the held Money note while an unaffordable offer keeps it', async ({ page }) => {
  161 |     const s = await openNtr(page, fixture(state => {
  162 |       state.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  163 |       state.player.purse.moneyMilli = 23_000; state.player.purse.robbery = { id: `home-robbery-w${state.city.world.week}`, week: state.city.world.week, excessMilli: 4_000 };
  164 |     })), offers = s.city.society!.items.drugShelf, offerIndex = offers.findIndex(offer => core.ITEM_CATALOG[offer.defId].name === 'Maiden Pearl'), expensive = offers.find(offer => offer.priceMilli === 40_000);
  165 |     expect(offers[offerIndex]?.priceMilli).toBe(15_000); expect(expensive).toBeDefined();
  166 |     await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
  167 |     const shelf = page.getByRole('region', { name: 'Weekly shelf', exact: true }), bought = shelf.getByRole('button', { name: 'Buy Maiden Pearl', exact: true }), refused = shelf.getByRole('button', { name: 'Buy ' + core.ITEM_CATALOG[expensive!.defId].name, exact: true });
  168 |     await keyActivate(page, bought); await expect(shelf.getByRole('heading')).toHaveText(`Weekly shelf · ${offers.length - 1} remaining`);
> 169 |     await expect(bought).toHaveAttribute('aria-disabled', 'true'); await expect(bought).toHaveAccessibleDescription('Sold');
      |                                                                                         ^ Error: expect(locator).toHaveAccessibleDescription(expected) failed
  170 |     await expect(refused).toHaveAttribute('aria-disabled', 'true'); await expect(refused).toHaveAccessibleDescription('Not enough Money. 4 Money is held until the robbery is answered.');
  171 |     const exported = await exportLife(page); expect(exported.player.purse.moneyMilli).toBe(8_000); expect(exported.player.purse.robbery?.excessMilli).toBe(4_000);
  172 |     expect(exported).toStrictEqual(ntrAct(s, 'BUY_SHELF', { tileId: 'slum-1', offerIndex }).next);
  173 |   });
  174 | });
  175 | test.describe('C4 worn items by touch at 375px', () => {
  176 |   test.use({ viewport: { width: 375, height: 812 }, hasTouch: true });
  177 |   test('C4_E04 every intimate slot is a target of 44 px inside the page', async ({ page }) => {
  178 |     const s = await openNtr(page, fixture(state => give(state, 'nipple-ring'))), panel = await equipment(page, s.npcs[0].character.id), group = panel.getByRole('group', { name: 'Intimate', exact: true });
  179 |     for (const slot of SLOTS) {
  180 |       const button = group.getByRole('button', { name: slot + ' Empty', exact: true }); await button.tap(); await expect(button).toHaveAttribute('aria-pressed', 'true');
  181 |       const box = (await button.boundingBox())!; expect(box.height).toBeGreaterThanOrEqual(44); expect(box.width).toBeGreaterThanOrEqual(44); expect(box.x).toBeGreaterThanOrEqual(0); expect(box.x + box.width).toBeLessThanOrEqual(375);
  182 |     }
  183 |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  184 |   });
  185 | });
  186 | 
```