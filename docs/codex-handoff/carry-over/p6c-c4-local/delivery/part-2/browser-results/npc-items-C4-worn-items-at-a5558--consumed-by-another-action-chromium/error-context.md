# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-items.spec.ts >> C4 worn items at 1600px >> C4_E11 a request forgets a condom consumed by another action
- Location: tests\e2e\npc-items.spec.ts:96:3

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('group', { name: 'Notice for Rhea', exact: true }).getByLabel('Condom', { exact: true })
Expected: ""
Received: "1"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('group', { name: 'Notice for Rhea', exact: true }).getByLabel('Condom', { exact: true }) with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('group', { name: 'Notice for Rhea', exact: true }).getByLabel('Condom', { exact: true })
    14 × locator resolved to <select id="c3-condom" aria-disabled="true" class="svelte-4fb0ho" aria-describedby="c3-accept">…</select>
       - unexpected value "1"

```

```yaml
- combobox "Condom" [disabled]:
  - option "No condom" [disabled]
  - option "Condom (2)" [disabled] [selected]
```

# Test source

```ts
  4   | import { bodyCard, bodyDot, bodyPanel, ntrAct, ntrBodyFixture, ntrCodec, ntrSheet, openBody, openNtr, type NtrSession } from './npc-ntr.helpers.js';
  5   | 
  6   | const SLOTS = ['Nipple', 'Vagina', 'Anus', 'Mouth', 'Bra', 'Panties'];
  7   | const give = (s: NtrSession, ...defIds: string[]) => { const { items } = s.city.society!; for (const defId of defIds) items.inventory.push({ id: items.nextItemId++, defId }); };
  8   | const hold = (s: NtrSession, ...defIds: string[]) => { const { items } = s.city.society!; for (const defId of defIds) items.consumables.push({ id: items.nextItemId++, defId }); };
  9   | function fixture(change: (s: NtrSession, npc: core.WorldNpc) => void = () => {}): NtrSession {
  10  |   const s = ntrBodyFixture(), npc = s.npcs[0]; npc.life.mind = 20; npc.household.obedience = 50; change(s, npc); return ntrCodec(s);
  11  | }
  12  | async function equipment(page: Page, id: string) {
  13  |   await selectPerson(page, id); return (await selectArea(page, 'Inventory')).getByRole('region', { name: 'Equipment', exact: true });
  14  | }
  15  | 
  16  | for (const [width, height] of [[1280, 900], [1600, 1000]] as const) test.describe('C4 worn items at ' + width + 'px', () => {
  17  |   test.use({ viewport: { width, height } });
  18  |   test('C4_E01 the keyboard reaches six intimate slots, and a piece shows its weekly effect before and after', async ({ page }) => {
  19  |     const s = await openNtr(page, fixture(state => give(state, 'buttplug', 'lace-bra'))), { name, id } = s.npcs[0].character, panel = await equipment(page, id);
  20  |     const group = panel.getByRole('group', { name: 'Intimate', exact: true }); await expect(group.getByRole('button')).toHaveCount(6);
  21  |     for (const slot of SLOTS) await tabTo(page, group.getByRole('button', { name: slot + ' Empty', exact: true }));
  22  |     await keyActivate(page, group.getByRole('button', { name: 'Anus Empty', exact: true })); await expect(panel.getByRole('article')).toHaveCount(1);
  23  |     const card = panel.getByRole('article', { name: 'Buttplug', exact: true }), effect = `On ${name}: Arousal +1 a week · Stress +2 a week · may take it off (25%)`;
  24  |     await expect(card).toContainText('Toy · Arousal 2 a week'); await expect(card.getByText(effect, { exact: true })).toBeVisible(); await expect(card).not.toContainText('Before → After');
  25  |     await keyActivate(page, card.getByRole('button', { name: 'Equip', exact: true })); await expect(group.getByRole('button', { name: 'Anus Buttplug', exact: true })).toBeVisible();
  26  |     await expect(panel.getByRole('region', { name: 'Effective skills', exact: true }).getByText(effect, { exact: true })).toBeVisible();
  27  |     const itemId = s.city.society!.items.inventory[0].id; expect(await exportLife(page)).toStrictEqual(ntrAct(s, 'EQUIP_ITEM', { characterId: id, itemId }).next);
  28  |   });
  29  |   test('C4_E02 the Player has no intimate slots', async ({ page }) => {
  30  |     const s = await openNtr(page, fixture()), panel = await equipment(page, s.player.character.id);
  31  |     await expect(panel.getByRole('group', { name: 'Intimate', exact: true })).toHaveCount(0); await expect(panel.locator('[data-item-slot]')).toHaveCount(8);
  32  |   });
  33  |   test('C4_E03 the region card names the piece and warns before it starts to wear the part', async ({ page }) => {
  34  |     await openNtr(page, fixture((state, npc) => {
  35  |       const { items } = state.city.society!, itemId = items.nextItemId++; items.equipped[npc.character.id] = { ...items.equipped[npc.character.id], anus: { id: itemId, defId: 'buttplug' } }; npc.condition.gear.anus = { itemId, weeks: 2 };
  36  |     })); await openBody(page); await keyActivate(page, bodyDot(page, 'Ass'));
  37  |     await expect(bodyCard(page, 'Ass')).toContainText('Worn here: Buttplug'); await expect(bodyCard(page, 'Ass')).toContainText('Another week will start to wear this part.');
  38  |   });
  39  |   test('C4_E05 potions and books show their effect and the refusal of the game, and the focus stays in the panel', async ({ page }) => {
  40  |     const s = await openNtr(page, fixture(state => hold(state, 'mindbreak-potion', 'lust-potion', 'lust-potion', 'magic-book'))), npc = s.npcs[0], npcId = npc.character.id; await openBody(page);
  41  |     const panel = page.getByRole('region', { name: 'Potions and books for ' + npc.character.name, exact: true }), button = (name: string) => panel.getByRole('button', { name: 'Give ' + name, exact: true });
  42  |     await expect(panel).toContainText('Mindbreak Potion (1) · Obedience +20 · Mind +15 · Trust −15 · Resentment +10 · Stress +20'); await expect(button('Mindbreak Potion')).toHaveAccessibleDescription(/Obedience \+20 .* Stress \+20/);
  43  |     await expect(button('Magic Book')).toHaveAttribute('aria-disabled', 'true'); await expect(button('Magic Book')).toHaveAccessibleDescription(/Choose a skill first\.$/);
  44  |     await panel.getByLabel('Skill to learn', { exact: true }).selectOption('combat'); await keyActivate(page, button('Magic Book')); await expect(button('Magic Book')).toHaveCount(0); await expect(panel.getByRole('heading', { name: 'Potions and books', exact: true })).toBeFocused();
  45  |     await keyActivate(page, button('Lust Potion')); await expect(button('Lust Potion')).toHaveAttribute('aria-disabled', 'true'); await expect(button('Lust Potion')).toHaveAccessibleDescription(/She already drank this potion this week\.$/); await keyActivate(page, button('Lust Potion'));
  46  |     const [, lust, , book] = s.city.society!.items.consumables.slice(-4); let next = ntrAct(s, 'GIVE_ITEM', { itemId: book.id, npcId, skill: 'combat' }).next; next = ntrAct(next, 'GIVE_ITEM', { itemId: lust.id, npcId }).next;
  47  |     expect(await exportLife(page)).toStrictEqual(next);
  48  |   });
  49  |   test('C4_E06 Intimacy and a request offer "No condom" first and use the chosen one', async ({ page }) => {
  50  |     let s = await openNtr(page, fixture(state => hold(state, 'condom', 'condom'))), npc = s.npcs[0]; const [{ id: condom }] = s.city.society!.items.consumables.slice(-2);
  51  |     const actions = page.getByRole('region', { name: 'Actions for ' + npc.character.name, exact: true }); await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
  52  |     const choose = actions.getByLabel('Condom', { exact: true }); await expect(choose.locator('option')).toHaveText(['No condom', 'Condom (2)']); await expect(choose).toHaveValue('');
  53  |     await choose.selectOption(String(condom)); await keyActivate(page, actions.getByRole('button', { name: 'Continue (1 action)', exact: true }));
  54  |     expect(await exportLife(page)).toStrictEqual(ntrAct(s, 'NPC_ACTION', { npcId: npc.character.id, action: 'intimacy', part: 'hand', condom }).next);
  55  |     s = await openNtr(page, fixture((state, row) => { hold(state, 'condom'); row.household.notice = 'request'; })); npc = s.npcs[0]; const item = s.city.society!.items.consumables.at(-1)!.id;
  56  |     const notice = ntrSheet(page).getByRole('group', { name: 'Notice for ' + npc.character.name, exact: true }), select = notice.getByLabel('Condom', { exact: true }); await expect(select).toHaveValue('');
  57  |     await select.selectOption(String(item)); await keyActivate(page, notice.getByRole('button', { name: 'Accept (1 action)', exact: true }));
  58  |     expect(await exportLife(page)).toStrictEqual(ntrAct(s, 'ANSWER_NOTICE', { npcId: npc.character.id, choice: 'accept', part: 'hand', condom: item }).next);
  59  |   });
  60  |   test('C4_E07 the Drug Store sells its goods and its shelf, and items for NPCs have no Use button', async ({ page }) => {
  61  |     const s = await openNtr(page, fixture(state => {
  62  |       state.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true }; state.player.purse.moneyMilli = 100_000;
  63  |     })), offers = s.city.society!.items.drugShelf; expect(offers.length).toBeGreaterThan(1); await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click(); const goods = page.getByRole('region', { name: 'Goods for NPCs', exact: true }), shelf = page.getByRole('region', { name: 'Weekly shelf', exact: true });
  64  |     await expect(goods.getByRole('listitem')).toHaveCount(core.NPC_CONDITION.drugStore.always.length); await expect(shelf.getByRole('heading')).toHaveText(`Weekly shelf · ${offers.length} remaining`);
  65  |     await keyActivate(page, goods.getByRole('button', { name: 'Buy Condom', exact: true })); const owned = page.getByRole('region', { name: 'Items for NPCs', exact: true }); await expect(owned.getByRole('listitem')).toHaveText([/^Condom\s*One Intimacy without wear$/]); await expect(owned.getByRole('button')).toHaveCount(0);
  66  |     await keyActivate(page, shelf.getByRole('button', { name: 'Buy ' + core.ITEM_CATALOG[offers[0].defId].name, exact: true }).first()); await expect(shelf.getByRole('heading')).toHaveText(`Weekly shelf · ${offers.length - 1} remaining`); await expect(shelf.getByRole('heading')).toBeFocused();
  67  |     await expect(page.getByRole('region', { name: 'Potion inventory', exact: true })).toHaveCount(0);
  68  |     let next = ntrAct(s, 'BUY_DRUG', { tileId: 'slum-1', defId: 'condom' }).next; next = ntrAct(next, 'BUY_SHELF', { tileId: 'slum-1', offerIndex: 0 }).next; expect(await exportLife(page)).toStrictEqual(next);
  69  |   });
  70  |   test('C4_E08 one Escape closes the Actions tip first and the body card second', async ({ page }) => {
  71  |     await openNtr(page, fixture()); await openBody(page); await keyActivate(page, bodyDot(page, 'Hand')); const card = bodyCard(page, 'Hand'), counter = page.getByRole('button', { name: 'Actions 5/5', exact: true }), tip = page.getByRole('tooltip');
  72  |     await counter.focus(); await expect(tip).toBeVisible(); await expect(card).toBeVisible(); await page.keyboard.press('Escape'); await expect(tip).toBeHidden(); await expect(card).toBeVisible();
  73  |     await page.keyboard.press('Escape'); await expect(card).toHaveCount(0); await expect(counter).toBeFocused();
  74  |   });
  75  |   test('C4_E09 the sheet names the rise of her Lust and why she smells of desire', async ({ page }) => {
  76  |     await openNtr(page, fixture((state, npc) => { npc.life.lust = 46; npc.condition.lustOpen = 40; npc.condition.pheromoneUntil = state.city.world.week; })); await openBody(page);
  77  |     await expect(bodyPanel(page)).toContainText('Scent: Alluring: her Lust rose fast'); await ntrSheet(page).getByRole('tab', { name: '18+', exact: true }).click(); await expect(ntrSheet(page)).toContainText('46, up 6 this week');
  78  |   });
  79  |   test('C4_E10 Mouth repeats the gag refusal for an action and a request', async ({ page }) => {
  80  |     const s = await openNtr(page, fixture((state, npc) => {
  81  |       const items = state.city.society!.items;
  82  |       items.equipped[npc.character.id] = { ...items.equipped[npc.character.id], mouth: { id: items.nextItemId++, defId: 'mouth-gag' } };
  83  |       npc.household.notice = 'request';
  84  |     })), npc = s.npcs[0], actions = page.getByRole('region', { name: 'Actions for ' + npc.character.name, exact: true });
  85  |     await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
  86  |     await actions.getByLabel('Intimacy part', { exact: true }).selectOption('mouth');
  87  |     const next = actions.getByRole('button', { name: 'Continue (1 action)', exact: true });
  88  |     await expect(next).toHaveAttribute('aria-disabled', 'true'); await expect(next).toHaveAccessibleDescription('She cannot answer with the gag on.');
  89  |     await keyActivate(page, next);
  90  |     const notice = ntrSheet(page).getByRole('group', { name: 'Notice for ' + npc.character.name, exact: true });
  91  |     await notice.getByLabel('Part', { exact: true }).selectOption('mouth');
  92  |     const accept = notice.getByRole('button', { name: 'Accept (1 action)', exact: true });
  93  |     await expect(accept).toHaveAttribute('aria-disabled', 'true'); await expect(accept).toHaveAccessibleDescription('She cannot answer with the gag on.');
  94  |     await keyActivate(page, accept); expect(await exportLife(page)).toStrictEqual(s);
  95  |   });
  96  |   test('C4_E11 a request forgets a condom consumed by another action', async ({ page }) => {
  97  |     const s = await openNtr(page, fixture((state, npc) => { hold(state, 'condom', 'condom'); npc.household.notice = 'request'; })), npc = s.npcs[0];
  98  |     const [condom, remaining] = s.city.society!.items.consumables.slice(-2), notice = ntrSheet(page).getByRole('group', { name: 'Notice for ' + npc.character.name, exact: true });
  99  |     await notice.getByLabel('Condom', { exact: true }).selectOption(String(condom.id));
  100 |     const actions = page.getByRole('region', { name: 'Actions for ' + npc.character.name, exact: true });
  101 |     await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
  102 |     await actions.getByLabel('Condom', { exact: true }).selectOption(String(condom.id));
  103 |     await keyActivate(page, actions.getByRole('button', { name: 'Continue (1 action)', exact: true }));
> 104 |     await expect(notice.getByLabel('Condom', { exact: true })).toHaveValue('');
      |                                                                ^ Error: expect(locator).toHaveValue(expected) failed
  105 |     expect(await notice.getByLabel('Condom', { exact: true }).locator('option').evaluateAll(nodes => nodes.map(node => (node as HTMLOptionElement).value))).toEqual(['', String(remaining.id)]);
  106 |     expect(await exportLife(page)).toStrictEqual(ntrAct(s, 'NPC_ACTION', { npcId: npc.character.id, action: 'intimacy', part: 'hand', condom: condom.id }).next);
  107 |   });
  108 |   test('C4_E12 the Magic Book shows a used-book refusal before a skill is chosen', async ({ page }) => {
  109 |     const s = await openNtr(page, fixture((state, npc) => { hold(state, 'magic-book'); npc.condition.bookWeek = state.city.world.week; }));
  110 |     await openBody(page);
  111 |     const panel = page.getByRole('region', { name: 'Potions and books for ' + s.npcs[0].character.name, exact: true }), button = panel.getByRole('button', { name: 'Give Magic Book', exact: true });
  112 |     await expect(button).toHaveAttribute('aria-disabled', 'true');
  113 |     await expect(button).toHaveAccessibleDescription(/She already read a book this week\.$/);
  114 |     await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(s);
  115 |   });
  116 | });
  117 | test.describe('C4 worn items by touch at 375px', () => {
  118 |   test.use({ viewport: { width: 375, height: 812 }, hasTouch: true });
  119 |   test('C4_E04 every intimate slot is a target of 44 px inside the page', async ({ page }) => {
  120 |     const s = await openNtr(page, fixture(state => give(state, 'nipple-ring'))), panel = await equipment(page, s.npcs[0].character.id), group = panel.getByRole('group', { name: 'Intimate', exact: true });
  121 |     for (const slot of SLOTS) {
  122 |       const button = group.getByRole('button', { name: slot + ' Empty', exact: true }); await button.tap(); await expect(button).toHaveAttribute('aria-pressed', 'true');
  123 |       const box = (await button.boundingBox())!; expect(box.height).toBeGreaterThanOrEqual(44); expect(box.width).toBeGreaterThanOrEqual(44); expect(box.x).toBeGreaterThanOrEqual(0); expect(box.x + box.width).toBeLessThanOrEqual(375);
  124 |     }
  125 |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  126 |   });
  127 | });
  128 | 
```