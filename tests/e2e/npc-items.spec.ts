import { expect, test, type Page } from '@playwright/test';
import * as core from '@haven/core';
import { exportLife, go, importLife, keyActivate, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.js';
import { town } from '../../packages/simulation/src/__tests__/acquisition-fixture.js';
import { prepareCharacterLifeLoad } from '../../packages/ui/src/character-life-session.js';
import { bodyCard, bodyDot, bodyPanel, ntrAct, ntrBodyFixture, ntrCodec, ntrSheet, openBody, openNtr, type NtrSession } from './npc-ntr.helpers.js';

const SLOTS = ['Nipple', 'Vagina', 'Anus', 'Mouth', 'Bra', 'Panties'];
const give = (s: NtrSession, ...defIds: string[]) => { const { items } = s.city.society!; for (const defId of defIds) items.inventory.push({ id: items.nextItemId++, defId }); };
const hold = (s: NtrSession, ...defIds: string[]) => { const { items } = s.city.society!; for (const defId of defIds) items.consumables.push({ id: items.nextItemId++, defId }); };
function fixture(change: (s: NtrSession, npc: core.WorldNpc) => void = () => {}): NtrSession {
  const s = ntrBodyFixture(), npc = s.npcs[0]; npc.life.mind = 20; npc.household.obedience = 50; change(s, npc); return ntrCodec(s);
}
async function equipment(page: Page, id: string) {
  await selectPerson(page, id); return (await selectArea(page, 'Inventory')).getByRole('region', { name: 'Equipment', exact: true });
}

for (const [width, height] of [[1280, 900], [1600, 1000]] as const) test.describe('C4 worn items at ' + width + 'px', () => {
  test.use({ viewport: { width, height } });
  test('C4_E01 the keyboard reaches six intimate slots, and a piece shows its weekly effect before and after', async ({ page }) => {
    const s = await openNtr(page, fixture(state => give(state, 'buttplug', 'lace-bra'))), { name, id } = s.npcs[0].character, panel = await equipment(page, id);
    const group = panel.getByRole('group', { name: 'Intimate', exact: true }); await expect(group.getByRole('button')).toHaveCount(6);
    for (const slot of SLOTS) await tabTo(page, group.getByRole('button', { name: slot + ' Empty', exact: true }));
    await keyActivate(page, group.getByRole('button', { name: 'Anus Empty', exact: true })); await expect(panel.getByRole('article')).toHaveCount(1);
    const card = panel.getByRole('article', { name: 'Buttplug', exact: true }), effect = `Alone on ${name}: Arousal +1 a week · Stress +2 a week · may take it off (about 25%)`;
    await expect(card).toContainText('Toy · Arousal 2 a week'); await expect(card.getByText(effect, { exact: true })).toBeVisible(); await expect(card).not.toContainText('Before → After');
    await keyActivate(page, card.getByRole('button', { name: 'Equip', exact: true })); await expect(group.getByRole('button', { name: 'Anus Buttplug', exact: true })).toBeVisible();
    const worn = panel.getByRole('region', { name: 'Effective skills', exact: true });
    await expect(worn.getByText(`Alone on ${name}: Arousal +1 a week · Stress +2 a week`, { exact: true })).toBeVisible();
    await expect(worn.getByText(`All intimate pieces on ${name}: Arousal +1 a week · Stress +2 a week · may take one piece off (about 25%)`, { exact: true })).toBeVisible();
    const itemId = s.city.society!.items.inventory[0].id; expect(await exportLife(page)).toStrictEqual(ntrAct(s, 'EQUIP_ITEM', { characterId: id, itemId }).next);
  });
  test('C4_E02 the Player has no intimate slots', async ({ page }) => {
    const s = await openNtr(page, fixture()), panel = await equipment(page, s.player.character.id);
    await expect(panel.getByRole('group', { name: 'Intimate', exact: true })).toHaveCount(0); await expect(panel.locator('[data-item-slot]')).toHaveCount(8);
  });
  test('C4_E03 the region card names the piece and warns before it starts to wear the part', async ({ page }) => {
    await openNtr(page, fixture((state, npc) => {
      const { items } = state.city.society!, itemId = items.nextItemId++; items.equipped[npc.character.id] = { ...items.equipped[npc.character.id], anus: { id: itemId, defId: 'buttplug' } }; npc.condition.gear.anus = { itemId, weeks: 2 };
    })); await openBody(page); await keyActivate(page, bodyDot(page, 'Ass'));
    await expect(bodyCard(page, 'Ass')).toContainText('Worn here: Buttplug'); await expect(bodyCard(page, 'Ass')).toContainText('Another week will start to wear this part.');
  });
  test('C4_E05 potions and books show their effect and the refusal of the game, and the focus stays in the panel', async ({ page }) => {
    const s = await openNtr(page, fixture(state => hold(state, 'mindbreak-potion', 'lust-potion', 'lust-potion', 'magic-book'))), npc = s.npcs[0], npcId = npc.character.id; await openBody(page);
    const panel = page.getByRole('region', { name: 'Potions and books for ' + npc.character.name, exact: true }), button = (name: string) => panel.getByRole('button', { name: 'Give ' + name, exact: true });
    await expect(panel).toContainText('Mindbreak Potion (1) · Obedience +20 · Mind +15 · Trust −15 · Resentment +10 · Stress +20'); await expect(button('Mindbreak Potion')).toHaveAccessibleDescription(/Obedience \+20 .* Stress \+20/);
    await expect(button('Magic Book')).toHaveAttribute('aria-disabled', 'true'); await expect(button('Magic Book')).toHaveAccessibleDescription(/Choose a skill first\.$/);
    await panel.getByLabel('Skill to learn', { exact: true }).selectOption('combat'); await keyActivate(page, button('Magic Book')); await expect(button('Magic Book')).toHaveCount(0); await expect(panel.getByRole('heading', { name: 'Potions and books', exact: true })).toBeFocused();
    await keyActivate(page, button('Lust Potion')); await expect(button('Lust Potion')).toHaveAttribute('aria-disabled', 'true'); await expect(button('Lust Potion')).toHaveAccessibleDescription(/She already drank this potion this week\.$/); await keyActivate(page, button('Lust Potion'));
    const [, lust, , book] = s.city.society!.items.consumables.slice(-4); let next = ntrAct(s, 'GIVE_ITEM', { itemId: book.id, npcId, skill: 'combat' }).next; next = ntrAct(next, 'GIVE_ITEM', { itemId: lust.id, npcId }).next;
    expect(await exportLife(page)).toStrictEqual(next);
  });
  test('C4_E06 Intimacy and a request offer "No condom" first and use the chosen one', async ({ page }) => {
    let s = await openNtr(page, fixture(state => hold(state, 'condom', 'condom'))), npc = s.npcs[0]; const [{ id: condom }] = s.city.society!.items.consumables.slice(-2);
    const actions = page.getByRole('region', { name: 'Actions for ' + npc.character.name, exact: true }); await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
    const choose = actions.getByLabel('Condom', { exact: true }); await expect(choose.locator('option')).toHaveText(['No condom', 'Condom (2)']); await expect(choose).toHaveValue('');
    await choose.selectOption(String(condom)); await keyActivate(page, actions.getByRole('button', { name: 'Continue (1 action)', exact: true }));
    expect(await exportLife(page)).toStrictEqual(ntrAct(s, 'NPC_ACTION', { npcId: npc.character.id, action: 'intimacy', part: 'hand', condom }).next);
    s = await openNtr(page, fixture((state, row) => { hold(state, 'condom'); row.household.notice = 'request'; })); npc = s.npcs[0]; const item = s.city.society!.items.consumables.at(-1)!.id;
    const notice = ntrSheet(page).getByRole('group', { name: 'Notice for ' + npc.character.name, exact: true }), select = notice.getByLabel('Condom', { exact: true }); await expect(select).toHaveValue('');
    await select.selectOption(String(item)); await keyActivate(page, notice.getByRole('button', { name: 'Accept (1 action)', exact: true }));
    expect(await exportLife(page)).toStrictEqual(ntrAct(s, 'ANSWER_NOTICE', { npcId: npc.character.id, choice: 'accept', part: 'hand', condom: item }).next);
  });
  test('C4_E07 the Drug Store sells its goods and its shelf, and items for NPCs have no Use button', async ({ page }) => {
    const s = await openNtr(page, fixture(state => {
      state.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true }; state.player.purse.moneyMilli = 100_000;
    })), offers = s.city.society!.items.drugShelf; expect(offers.length).toBeGreaterThan(1); await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click(); const goods = page.getByRole('region', { name: 'Goods for NPCs', exact: true }), shelf = page.getByRole('region', { name: 'Weekly shelf', exact: true });
    await expect(goods.getByRole('listitem')).toHaveCount(core.NPC_CONDITION.drugStore.always.length); await expect(shelf.getByRole('heading')).toHaveText(`Weekly shelf · ${offers.length} remaining`);
    await keyActivate(page, goods.getByRole('button', { name: 'Buy Condom', exact: true })); const owned = page.getByRole('region', { name: 'Items for NPCs', exact: true }); await expect(owned.getByRole('listitem')).toHaveText([/^Condom\s*One Intimacy without wear$/]); await expect(owned.getByRole('button')).toHaveCount(0);
    await keyActivate(page, shelf.getByRole('button', { name: 'Buy ' + core.ITEM_CATALOG[offers[0].defId].name, exact: true }).first()); await expect(shelf.getByRole('heading')).toHaveText(`Weekly shelf · ${offers.length - 1} remaining`); await expect(shelf.getByRole('heading')).toBeFocused();
    await expect(page.getByRole('region', { name: 'Potion inventory', exact: true })).toHaveCount(0);
    let next = ntrAct(s, 'BUY_DRUG', { tileId: 'slum-1', defId: 'condom' }).next; next = ntrAct(next, 'BUY_SHELF', { tileId: 'slum-1', offerIndex: 0 }).next; expect(await exportLife(page)).toStrictEqual(next);
  });
  test('C4_E08 one Escape closes the Actions tip first and the body card second', async ({ page }) => {
    await openNtr(page, fixture()); await openBody(page); await keyActivate(page, bodyDot(page, 'Hand')); const card = bodyCard(page, 'Hand'), counter = page.getByRole('button', { name: 'Actions 5/5', exact: true }), tip = page.getByRole('tooltip');
    await counter.focus(); await expect(tip).toBeVisible(); await expect(card).toBeVisible(); await page.keyboard.press('Escape'); await expect(tip).toBeHidden(); await expect(card).toBeVisible();
    await page.keyboard.press('Escape'); await expect(card).toHaveCount(0); await expect(counter).toBeFocused();
  });
  test('C4_E09 the sheet names the rise of her Lust and why she smells of desire', async ({ page }) => {
    await openNtr(page, fixture((state, npc) => { npc.life.lust = 46; npc.condition.lustOpen = 40; npc.condition.pheromoneUntil = state.city.world.week; })); await openBody(page);
    await expect(bodyPanel(page)).toContainText('Scent: Alluring: her Lust rose fast'); await ntrSheet(page).getByRole('tab', { name: '18+', exact: true }).click(); await expect(ntrSheet(page)).toContainText('46, up 6 this week');
  });
  test('C4_E10 Mouth repeats the gag refusal for an action and a request', async ({ page }) => {
    const s = await openNtr(page, fixture((state, npc) => {
      const items = state.city.society!.items;
      items.equipped[npc.character.id] = { ...items.equipped[npc.character.id], mouth: { id: items.nextItemId++, defId: 'mouth-gag' } };
      npc.household.notice = 'request';
    })), npc = s.npcs[0], actions = page.getByRole('region', { name: 'Actions for ' + npc.character.name, exact: true });
    await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
    await actions.getByLabel('Intimacy part', { exact: true }).selectOption('mouth');
    const next = actions.getByRole('button', { name: 'Continue (1 action)', exact: true });
    await expect(next).toHaveAttribute('aria-disabled', 'true'); await expect(next).toHaveAccessibleDescription('She cannot answer with the gag on.');
    await keyActivate(page, next);
    const notice = ntrSheet(page).getByRole('group', { name: 'Notice for ' + npc.character.name, exact: true });
    await notice.getByLabel('Part', { exact: true }).selectOption('mouth');
    const accept = notice.getByRole('button', { name: 'Accept (1 action)', exact: true });
    await expect(accept).toHaveAttribute('aria-disabled', 'true'); await expect(accept).toHaveAccessibleDescription('She cannot answer with the gag on.');
    await keyActivate(page, accept); expect(await exportLife(page)).toStrictEqual(s);
  });
  test('C4_E11 a request forgets a condom consumed by another action', async ({ page }) => {
    const ready = fixture((state, npc) => {
      hold(state, 'condom', 'condom'); npc.household.notice = 'request'; npc.ntr = core.emptyNtr();
      Object.assign(npc.character.relationshipToPlayer, { affection: 100, attraction: 100, resentment: 0 });
      Object.assign(npc.life, { lust: 100, stress: 0 }); npc.household.obedience = 100;
    }), [condom, remaining] = ready.city.society!.items.consumables.slice(-2);
    const expected = ntrAct(ready, 'NPC_ACTION', { npcId: ready.npcs[0].character.id, action: 'intimacy', part: 'hand', condom: condom.id }).next;
    expect(expected.player.actions.entries.at(-1)?.outcome).toBe('done'); expect(expected.player.actions.pending).toBeNull();
    expect(ready.city.society!.items.consumables.filter(item => item.defId === 'condom')).toHaveLength(2);
    expect(expected.city.society!.items.consumables.filter(item => item.defId === 'condom')).toHaveLength(1);
    expect(expected.city.society!.items.consumables.some(item => item.id === condom.id)).toBe(false);
    const s = await openNtr(page, ready), npc = s.npcs[0], notice = ntrSheet(page).getByRole('group', { name: 'Notice for ' + npc.character.name, exact: true });
    await notice.getByLabel('Condom', { exact: true }).selectOption(String(condom.id));
    const actions = page.getByRole('region', { name: 'Actions for ' + npc.character.name, exact: true });
    await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
    await actions.getByLabel('Condom', { exact: true }).selectOption(String(condom.id));
    await keyActivate(page, actions.getByRole('button', { name: 'Continue (1 action)', exact: true }));
    await expect(notice.getByLabel('Condom', { exact: true }).locator('option')).toHaveText(['No condom', 'Condom (1)']);
    expect(await notice.getByLabel('Condom', { exact: true }).locator('option').evaluateAll(nodes => nodes.map(node => (node as HTMLOptionElement).value))).toEqual(['', String(remaining.id)]);
    await expect(notice.getByLabel('Condom', { exact: true })).toHaveValue('');
    expect(await exportLife(page)).toStrictEqual(expected);
  });
  test('C4_E12 the Magic Book shows a used-book refusal before a skill is chosen', async ({ page }) => {
    const s = await openNtr(page, fixture((state, npc) => { hold(state, 'magic-book'); npc.condition.bookWeek = state.city.world.week; }));
    await openBody(page);
    const panel = page.getByRole('region', { name: 'Potions and books for ' + s.npcs[0].character.name, exact: true }), button = panel.getByRole('button', { name: 'Give Magic Book', exact: true });
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).toHaveAccessibleDescription(/She already read a book this week\.$/);
    await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(s);
  });
  test('C4_E13 a shelf double click buys exactly one offer and leaves a Sold row', async ({ page }) => {
    const s = await openNtr(page, fixture(state => {
      state.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true }; state.player.purse.moneyMilli = 100_000;
    })), offers = s.city.society!.items.drugShelf;
    expect(offers.length).toBeGreaterThan(1); expect(s.player.purse.moneyMilli).toBeGreaterThan(offers.reduce((sum, offer) => sum + offer.priceMilli, 0));
    await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
    const shelf = page.getByRole('region', { name: 'Weekly shelf', exact: true }), first = shelf.getByRole('listitem').first(), button = first.getByRole('button', { name: 'Buy ' + core.ITEM_CATALOG[offers[0].defId].name, exact: true });
    await button.dblclick();
    await expect(shelf.getByRole('heading')).toHaveText(`Weekly shelf · ${offers.length - 1} remaining`);
    await expect(shelf.getByRole('listitem')).toHaveCount(offers.length); await expect(button).toHaveAttribute('aria-disabled', 'true'); await expect(button).toHaveAccessibleDescription('Sold');
    await expect(shelf.getByRole('heading')).toBeFocused();
    const exported = await exportLife(page), expected = ntrAct(s, 'BUY_SHELF', { tileId: 'slum-1', offerIndex: 0 }).next;
    expect(exported.city.society!.items.drugShelf).toHaveLength(offers.length - 1); expect(exported.player.purse.moneyMilli).toBe(s.player.purse.moneyMilli - offers[0].priceMilli);
    expect(exported).toStrictEqual(expected);
  });
  test('C4_E14 hovered Actions tip closes before the pinned body card with focus inside', async ({ page }) => {
    await openNtr(page, fixture()); await openBody(page); await keyActivate(page, bodyDot(page, 'Hand'));
    const card = bodyCard(page, 'Hand'), counter = page.getByRole('button', { name: 'Actions 5/5', exact: true }), tip = page.getByRole('tooltip');
    await card.focus(); await counter.hover(); await expect(card).toBeFocused(); await expect(tip).toBeVisible();
    await page.keyboard.press('Escape'); await expect(tip).toBeHidden(); await expect(card).toBeVisible(); await expect(card).toBeFocused();
    await page.keyboard.press('Escape'); await expect(card).toHaveCount(0); await expect(tip).toBeHidden();
  });
  test('C4_E15 a refused Buy describes both the game refusal and held Money', async ({ page }) => {
    const s = await openNtr(page, fixture(state => {
      state.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
      state.player.purse.moneyMilli = 4_000; state.player.purse.robbery = { id: `home-robbery-w${state.city.world.week}`, week: state.city.world.week, excessMilli: 4_000 };
    }));
    await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
    const button = page.getByRole('region', { name: 'Goods for NPCs', exact: true }).getByRole('button', { name: 'Buy Condom', exact: true });
    await expect(button).toHaveAttribute('aria-disabled', 'true'); await expect(button).toHaveAccessibleDescription('Not enough Money. 4 Money is held until the robbery is answered.');
    await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(s);
  });
  test('C4_E16 a sold shelf offer omits the held Money note while an unaffordable offer keeps it', async ({ page }) => {
    const s = await openNtr(page, fixture(state => {
      state.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
      state.player.purse.moneyMilli = 23_000; state.player.purse.robbery = { id: `home-robbery-w${state.city.world.week}`, week: state.city.world.week, excessMilli: 4_000 };
    })), offers = s.city.society!.items.drugShelf, offerIndex = offers.findIndex(offer => core.ITEM_CATALOG[offer.defId].name === 'Maiden Pearl'), expensive = offers.find(offer => offer.priceMilli === 40_000);
    expect(offers[offerIndex]?.priceMilli).toBe(15_000); expect(expensive).toBeDefined();
    await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
    const shelf = page.getByRole('region', { name: 'Weekly shelf', exact: true }), bought = shelf.getByRole('button', { name: 'Buy Maiden Pearl', exact: true }), refused = shelf.getByRole('button', { name: 'Buy ' + core.ITEM_CATALOG[expensive!.defId].name, exact: true });
    await keyActivate(page, bought); await expect(shelf.getByRole('heading')).toHaveText(`Weekly shelf · ${offers.length - 1} remaining`);
    await expect(bought).toHaveAttribute('aria-disabled', 'true'); await expect(bought).toHaveAccessibleDescription('Sold');
    await expect(refused).toHaveAttribute('aria-disabled', 'true'); await expect(refused).toHaveAccessibleDescription('Not enough Money. 4 Money is held until the robbery is answered.');
    const exported = await exportLife(page); expect(exported.player.purse.moneyMilli).toBe(8_000); expect(exported.player.purse.robbery?.excessMilli).toBe(4_000);
    expect(exported).toStrictEqual(ntrAct(s, 'BUY_SHELF', { tileId: 'slum-1', offerIndex }).next);
  });
  test('C4_E17 loading another world clears the previous shelf Sold rows', async ({ page }) => {
    const saves = [42, 109].map(seed => {
      const s = town(seed); s.player.purse.moneyMilli = 100_000;
      s.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
      expect(s.city.world.week).toBe(1); expect(s.city.society!.items.drugShelf).toHaveLength(4); return ntrCodec(s);
    });
    let second = saves[1]; for (let count = 0; count < 4; count++) second = ntrAct(second, 'BUY_SHELF', { tileId: 'slum-1', offerIndex: 0 }).next;
    expect(second.city.society!.items.drugShelf).toEqual([]);
    expect(saves[0].city.world.worldMetadata.worldSeed).not.toBe(second.city.world.worldMetadata.worldSeed);
    await page.goto('/?mode=world-life'); await importLife(page, saves[0]); await go(page, 'city');
    await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
    const shelf = page.getByRole('region', { name: 'Weekly shelf', exact: true });
    for (let index = 0; index < 4; index++) {
      await keyActivate(page, shelf.getByRole('listitem').nth(index).getByRole('button'));
      await expect(shelf.getByRole('heading')).toHaveText(`Weekly shelf · ${3 - index} remaining`);
    }
    await expect(shelf.getByText('Sold', { exact: true })).toHaveCount(4);
    const live = await exportLife(page), loaded = prepareCharacterLifeLoad(live, second, live.city.revision);
    expect(loaded.success).toBe(true); if (!loaded.success) throw Error(loaded.error.message);
    await importLife(page, ntrCodec(second)); await go(page, 'city'); await expect(shelf).toBeVisible();
    await expect(shelf.getByText('The shelf is empty. Return after End Week.', { exact: true })).toBeVisible();
    await expect(shelf.getByText('Sold', { exact: true })).toHaveCount(0); await expect(shelf.getByRole('listitem')).toHaveCount(0);
    expect(await exportLife(page)).toStrictEqual(JSON.parse(JSON.stringify(loaded.next)));
  });
});
test.describe('C4 worn items by touch at 375px', () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true });
  test('C4_E04 every intimate slot is a target of 44 px inside the page', async ({ page }) => {
    const s = await openNtr(page, fixture(state => give(state, 'nipple-ring'))), panel = await equipment(page, s.npcs[0].character.id), group = panel.getByRole('group', { name: 'Intimate', exact: true });
    for (const slot of SLOTS) {
      const button = group.getByRole('button', { name: slot + ' Empty', exact: true }); await button.tap(); await expect(button).toHaveAttribute('aria-pressed', 'true');
      const box = (await button.boundingBox())!; expect(box.height).toBeGreaterThanOrEqual(44); expect(box.width).toBeGreaterThanOrEqual(44); expect(box.x).toBeGreaterThanOrEqual(0); expect(box.x + box.width).toBeLessThanOrEqual(375);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
});
