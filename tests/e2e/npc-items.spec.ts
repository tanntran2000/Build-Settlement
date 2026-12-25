import { expect, test, type Page } from '@playwright/test';
import * as core from '@haven/core';
import { exportLife, keyActivate, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.js';
import { bodyCard, bodyDot, ntrAct, ntrBodyFixture, ntrCodec, openBody, openNtr, type NtrSession } from './npc-ntr.helpers.js';

const SLOTS = ['Nipple', 'Vagina', 'Anus', 'Mouth', 'Bra', 'Panties'];
const give = (s: NtrSession, ...defIds: string[]) => { const { items } = s.city.society!; for (const defId of defIds) items.inventory.push({ id: items.nextItemId++, defId }); };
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
    const card = panel.getByRole('article', { name: 'Buttplug', exact: true }), effect = `On ${name}: Arousal +1 a week · Stress +2 a week · may take it off (25%)`;
    await expect(card).toContainText('Toy · Arousal 2 a week'); await expect(card.getByText(effect, { exact: true })).toBeVisible(); await expect(card).not.toContainText('Before → After');
    await keyActivate(page, card.getByRole('button', { name: 'Equip', exact: true })); await expect(group.getByRole('button', { name: 'Anus Buttplug', exact: true })).toBeVisible();
    await expect(panel.getByRole('region', { name: 'Effective skills', exact: true }).getByText(effect, { exact: true })).toBeVisible();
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
