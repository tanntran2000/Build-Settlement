import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import * as core from '@haven/core';
import { characterPanel, exportLife, importLife, keyActivate, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.js';
import { bodyCard, bodyDetails, bodyDot, bodyPanel, ntrAct, ntrBodyFixture, ntrCodec, ntrMetrics, ntrSheet, openBody, openNtr, type NtrSession } from './npc-ntr.helpers.js';

const NOTICE = 'Loose clothes are now Casual and no longer raise skills.';
const DOTS = ['Mouth: Worn, level 4', 'Armpit', 'Breast: Fresh, level 1, marked', 'Belly', 'Hand: Normal, level 2', 'Ass: Faded, level 3', 'Vagina: Fresh, level 1', 'Leg'];
function fixture(change: (s: NtrSession, npc: core.WorldNpc) => void = () => {}): NtrSession {
  const s = ntrBodyFixture(), npc = s.npcs[0], { parts } = npc.condition;
  Object.assign(parts.mouth, { wear: 80, worn: 1 }); parts.hand.wear = 30; parts.ass.wear = 60;
  npc.condition.marks = [{ region: 'breast', kind: 'bruise', untilWeek: s.city.world.week + 1 }]; change(s, npc); return ntrCodec(s);
}
const hold = (s: NtrSession, ...defIds: string[]) => { const { items } = s.city.society!; for (const defId of defIds) items.consumables.push({ id: items.nextItemId++, defId }); };
function hospitals(s: NtrSession, ...ids: string[]) {
  const { classes } = s.city.society!, staff = 20 * ids.length; classes.free -= staff - classes.luminaries.common; classes.luminaries.common = staff;
  for (const id of ids) s.city.tiles.find(tile => tile.id === id)!.building = { typeId: 'hospital', level: 1, workers: 2, enabled: true };
  s.player.purse.moneyMilli = 100_000;
}
const cards = (page: Page) => bodyPanel(page).getByRole('article');
// Exporting leaves the character window, so a test that goes on opens the map again.
async function same(page: Page, s: NtrSession) { expect(await exportLife(page)).toStrictEqual(s); }

for (const width of [1280, 1600]) test.describe('D5 Body map at ' + width + 'px', () => {
  test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
  test('D5_E01 hover shows one card, a click pins it, and Escape or a second click releases it', async ({ page }) => {
    const s = await openNtr(page, fixture()); await openBody(page); await expect(cards(page)).toHaveCount(0);
    await bodyDot(page, 'Mouth').hover(); await expect(cards(page)).toHaveCount(1); await expect(bodyCard(page, 'Mouth')).toContainText('3 more weeks without rest will make this permanent.');
    await bodyDot(page, 'Hand').hover(); await expect(cards(page)).toHaveCount(1); await expect(bodyCard(page, 'Hand')).toContainText('Normal · Wear 30 / 100'); await expect(bodyCard(page, 'Hand').getByRole('button')).toHaveCount(0);
    await bodyPanel(page).getByText('Scent: ').hover(); await expect(cards(page)).toHaveCount(0);
    await bodyDot(page, 'Breast').click(); await expect(bodyCard(page, 'Breast')).toBeFocused(); await expect(bodyDot(page, 'Breast')).toHaveAttribute('aria-expanded', 'true');
    await expect(bodyCard(page, 'Breast').getByRole('list', { name: 'Marks', exact: true })).toHaveText('Bruise, through week ' + (s.city.world.week + 1));
    await bodyDot(page, 'Leg').hover(); await expect(cards(page)).toHaveCount(1); await expect(bodyCard(page, 'Breast')).toBeVisible();
    await page.keyboard.press('Escape'); await expect(bodyDot(page, 'Breast')).toBeFocused(); await expect(bodyCard(page, 'Breast')).toHaveCount(0);
    await bodyDot(page, 'Ass').click(); await expect(bodyCard(page, 'Ass')).toBeVisible(); await bodyDot(page, 'Ass').click(); await bodyPanel(page).getByText('Scent: ').hover();
    await expect(cards(page)).toHaveCount(0); await same(page, s);
  });
  test('D5_E02 Tab reaches the eight dots in order; each has its level as a number and a shape', async ({ page }) => {
    const s = await openNtr(page, fixture()); await openBody(page); await tabTo(page, bodyDot(page, 'Mouth')); const looks = new Map<string, string>();
    for (const [index, name] of DOTS.entries()) {
      if (index) await page.keyboard.press('Tab');
      const dot = bodyPanel(page).getByRole('group', { name: 'Body map', exact: true }).getByRole('button', { name, exact: true });
      await expect(dot).toBeFocused(); await expect(cards(page)).toHaveCount(1); await expect(cards(page)).toHaveAccessibleName(name.split(':')[0] + ' card');
      await expect(cards(page).getByRole('img', { name: name.startsWith('Vagina') ? 'Cover image slot' : name.split(':')[0] + ' image slot', exact: true })).toHaveText('No image');
      const level = /level (\d)/.exec(name)?.[1] ?? ''; await expect(dot).toHaveText(level);
      looks.set(level, await dot.locator('span').evaluate(node => { const css = getComputedStyle(node); return [css.borderRadius, css.transform, css.borderStyle, css.width].join(); }));
    }
    expect(looks.size).toBe(5); expect(new Set(looks.values()).size).toBe(5); await same(page, s);
  });
  test('D5_E03 Enter pins the card, and the details page returns to the map', async ({ page }) => {
    const s = await openNtr(page, fixture()); await openBody(page); await keyActivate(page, bodyDot(page, 'Vagina')); const card = bodyCard(page, 'Vagina');
    await expect(card).toBeFocused(); await expect(card.getByRole('img', { name: 'Cover image slot', exact: true })).toHaveText('No image'); await expect(card.getByRole('img')).toHaveCount(1);
    await page.keyboard.press('Escape'); await expect(bodyDot(page, 'Vagina')).toBeFocused(); await expect(cards(page)).toHaveCount(0);
    await keyActivate(page, bodyDot(page, 'Belly')); await expect(bodyCard(page, 'Belly').getByRole('button')).toHaveCount(0); await page.keyboard.press('Escape');
    const details = await bodyDetails(page, 'Mouth'); await expect(details.getByRole('button', { name: 'Back to map', exact: true })).toBeFocused(); await page.keyboard.press('Enter');
    await expect(bodyDot(page, 'Mouth')).toBeFocused(); await expect(cards(page)).toHaveCount(0); await same(page, s);
  });
  test('D5_E04 an ointment updates the open card and the last one leaves the list', async ({ page }, info) => {
    const s = await openNtr(page, fixture(state => hold(state, 'ointment-2'))), itemId = s.city.society!.items.consumables[0].id, npcId = s.npcs[0].character.id; await openBody(page);
    const card = bodyCard(page, 'Mouth'), use = card.getByRole('button', { name: 'Use Ointment II (1)', exact: true });
    await keyActivate(page, bodyDot(page, 'Mouth')); await tabTo(page, use); await ntrMetrics(page, ntrSheet(page), info); await page.keyboard.press('Enter');
    const next = ntrAct(s, 'APPLY_CARE', { itemId, npcId, part: 'mouth' }).next, { wear } = next.npcs[0].condition.parts.mouth; expect(wear).toBeLessThan(75);
    await expect(card).toContainText(`Wear ${wear} / 100`); await expect(card).toBeFocused(); await expect(use).toHaveCount(0); await expect(card).not.toContainText('permanent'); await same(page, next);
  });
  test('D5_E05 the Hospital without Herbs gives its reason and the other one operates', async ({ page }, info) => {
    const s = await openNtr(page, fixture(state => { hospitals(state, 'service-1', 'service-2'); state.city.society!.stocksMilli.herbs = 1000; })); await openBody(page); await keyActivate(page, bodyDot(page, 'Mouth'));
    const card = bodyCard(page, 'Mouth'), first = card.getByRole('button', { name: 'Surgery at service-1 · 20 Money', exact: true }), second = card.getByRole('button', { name: 'Surgery at service-2 · 20 Money', exact: true });
    await expect(second).toHaveAttribute('aria-disabled', 'true'); await expect(second).toHaveAccessibleDescription('Surgery failed: this Hospital is short of Herbs.'); await keyActivate(page, second); await ntrMetrics(page, ntrSheet(page), info);
    await expect(card).toContainText('Wear 80 / 100'); await expect(first).toHaveAttribute('aria-disabled', 'false'); await keyActivate(page, first); await expect(card).toContainText('Fresh · Wear 0 / 100');
    await expect(first).toHaveAccessibleDescription('She already had surgery this week.'); await same(page, ntrAct(s, 'SURGERY', { tileId: 'service-1', npcId: s.npcs[0].character.id, part: 'mouth' }).next);
  });
  test('D5_E06 perfume, missing clothes and the five sections about her', async ({ page }, info) => {
    const s = await openNtr(page, fixture((state, npc) => { hold(state, 'rose-perfume'); npc.condition.basics = { rags: false, bra: false, panties: false }; }));
    await expect(ntrSheet(page).getByRole('list', { name: 'Missing clothes', exact: true }).getByRole('listitem')).toHaveText(['Naked']);
    const looks = ntrSheet(page).getByRole('tabpanel', { name: 'Profile', exact: true }).getByRole('region', { name: 'Appearance', exact: true });
    await expect(looks.getByRole('heading')).toHaveText(['Figure', 'Face', 'Hair and skin', 'Outfit', 'Scent']); await expect(looks).toContainText('She wears nothing');
    await expect(characterPanel(page).locator('[data-testid$="-long"]')).toContainText('she wears nothing.');
    await openBody(page); const use = bodyPanel(page).getByRole('button', { name: 'Use Rose Perfume (1)', exact: true }); await tabTo(page, use); await ntrMetrics(page, ntrSheet(page), info); await page.keyboard.press('Enter');
    const next = ntrAct(s, 'APPLY_CARE', { itemId: s.city.society!.items.consumables[0].id, npcId: s.npcs[0].character.id, part: null }).next;
    await expect(bodyPanel(page).getByText(`(Rose perfume, through week ${next.npcs[0].condition.perfume!.untilWeek})`)).toBeFocused(); await expect(use).toHaveCount(0); await same(page, next);
  });
  test('D5_E10 every new map and care button has an unclipped keyboard focus ring with contrast at least 3', async ({ page }, info) => {
    const s = await openNtr(page, fixture(state => { hold(state, 'ointment-1', 'ointment-2', 'ointment-3', 'fresh-perfume', 'rose-perfume'); hospitals(state, 'service-1', 'service-2'); state.city.society!.stocksMilli.herbs = 1000; }));
    await openBody(page); const measured = [];
    const audit = async () => {
      await ntrMetrics(page, ntrSheet(page), info);
      const value = await page.evaluate(() => {
        const active = document.activeElement!, css = getComputedStyle(active), rect = active.getBoundingClientRect(), grow = parseFloat(css.outlineWidth) + parseFloat(css.outlineOffset);
        const rgb = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);
        const lum = (color: string) => rgb(color).slice(0, 3).map(c => c / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
        let background = 'rgb(255,255,255)'; const clips: boolean[] = [];
        for (let node = active.parentElement; node; node = node.parentElement) {
          const style = getComputedStyle(node), bounds = node.getBoundingClientRect();
          if (background === 'rgb(255,255,255)' && rgb(style.backgroundColor)[3] !== 0) background = style.backgroundColor;
          if (/^(auto|scroll|overlay|hidden|clip)$/.test(style.overflowX)) clips.push(rect.left - grow >= bounds.left + node.clientLeft && rect.right + grow <= bounds.left + node.clientLeft + node.clientWidth);
          if (/^(auto|scroll|overlay|hidden|clip)$/.test(style.overflowY)) clips.push(rect.top - grow >= bounds.top + node.clientTop && rect.bottom + grow <= bounds.top + node.clientTop + node.clientHeight);
        }
        const light = [lum(css.outlineColor), lum(background)].sort((a, b) => b - a);
        return { label: active.getAttribute('aria-label') || active.textContent, contrast: (light[0] + 0.05) / (light[1] + 0.05), inside: clips.every(Boolean), top: rect.top - grow, bottom: rect.bottom + grow, height: innerHeight };
      });
      measured.push(value); expect(value.contrast).toBeGreaterThanOrEqual(3); expect(value.inside).toBe(true); expect(value.top).toBeGreaterThanOrEqual(0); expect(value.bottom).toBeLessThanOrEqual(value.height);
    };
    for (const name of DOTS) { await tabTo(page, bodyDot(page, name.split(':')[0])); await audit(); }
    await keyActivate(page, bodyDot(page, 'Mouth'));
    for (const button of await bodyPanel(page).getByRole('button').all()) { await tabTo(page, button); await audit(); }
    await info.attach('d5-all-controls-focus', { body: JSON.stringify(measured, null, 2), contentType: 'application/json' }); await same(page, s);
  });
});

test.describe('D5 Body map by touch', () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true });
  test('D5_E07 a tap pins and a second tap releases at 375px', async ({ page }) => {
    const s = await openNtr(page, fixture()); await ntrSheet(page).getByRole('tab', { name: 'Body', exact: true }).tap();
    await bodyDot(page, 'Hand').tap(); await expect(bodyCard(page, 'Hand')).toBeFocused(); await bodyDot(page, 'Ass').tap(); await expect(cards(page)).toHaveCount(1); await expect(bodyCard(page, 'Ass')).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    await bodyDot(page, 'Ass').tap(); await expect(cards(page)).toHaveCount(0); await same(page, s);
  });
});

test('D5_E08 a save from ruleset 18 shows the Casual notice once, from the title and in the game', async ({ page }) => {
  const old = { name: 'v18.json', mimeType: 'application/json', buffer: readFileSync(new URL('../../packages/persistence/src/__tests__/fixtures/society-v18/life-5-weeks.json', import.meta.url)) };
  const status = page.locator('aside p[aria-atomic="true"]'), load = page.getByLabel('Import checkpoint', { exact: true });
  await page.goto('/?mode=world-life'); await load.setInputFiles(old); await expect(status).toHaveText(NOTICE);
  const upgraded = await exportLife(page); expect(upgraded.city.society!.rulesetId).toBe(core.SOCIETY_RULESET);
  await importLife(page, upgraded); await expect(status).not.toHaveText(NOTICE);
  await page.locator('#life-nav-session').click(); await load.setInputFiles(old); await expect(status).toHaveText(NOTICE);
  await page.goto('/?mode=world-life'); await importLife(page, upgraded); await expect(status).not.toHaveText(NOTICE);
});
test('D5_E09 an NPC in the window keeps her pinned card only for herself', async ({ page }) => {
  const s = await openNtr(page, fixture()); await openBody(page); await bodyDot(page, 'Mouth').click(); await expect(bodyCard(page, 'Mouth')).toBeVisible();
  await selectPerson(page, 'player'); await selectPerson(page, s.npcs[0].character.id); await selectArea(page, 'Description'); await ntrSheet(page).getByRole('tab', { name: 'Body', exact: true }).click();
  await expect(cards(page)).toHaveCount(0); await same(page, s);
});
test('D5_E11 the pointer and the focus keep their own preview, and the newer one shows', async ({ page }) => {
  const s = await openNtr(page, fixture()); await openBody(page); const away = () => bodyPanel(page).getByText('Scent: ').hover();
  const only = async (name: string) => { await expect(cards(page)).toHaveCount(1); await expect(bodyCard(page, name)).toBeVisible(); await expect(bodyDot(page, name)).toHaveAttribute('aria-expanded', 'true'); };
  await tabTo(page, bodyDot(page, 'Mouth')); await only('Mouth');
  await bodyDot(page, 'Hand').hover(); await only('Hand'); await away(); await expect(bodyDot(page, 'Mouth')).toBeFocused(); await only('Mouth');
  await bodyDot(page, 'Hand').hover(); await page.keyboard.press('Tab'); await expect(bodyDot(page, 'Armpit')).toBeFocused(); await only('Armpit'); await away(); await only('Armpit');
  await bodyDot(page, 'Hand').hover(); await only('Hand'); await page.keyboard.press('Escape'); await expect(cards(page)).toHaveCount(0); await away(); await expect(cards(page)).toHaveCount(0); await same(page, s);
});
test('D5_E13 Escape closes the card when the focus is outside the map, and leaves the focus there', async ({ page }) => {
  const s = await openNtr(page, fixture()); await openBody(page); const tab = ntrSheet(page).getByRole('tab', { name: 'Body', exact: true });
  const none = async () => { await expect(cards(page)).toHaveCount(0); await expect(bodyPanel(page).locator('[data-region][aria-expanded="true"]')).toHaveCount(0); };
  const closed = async () => { await page.keyboard.press('Escape'); await none(); await expect(tab).toBeFocused(); await bodyPanel(page).getByText('Scent: ').hover(); await none(); };
  await bodyDot(page, 'Hand').hover(); await expect(bodyCard(page, 'Hand')).toBeVisible(); await expect(tab).toBeFocused(); await closed();
  await tabTo(page, bodyDot(page, 'Mouth')); await bodyDot(page, 'Hand').hover(); await page.keyboard.press('Shift+Tab'); await expect(tab).toBeFocused(); await expect(bodyCard(page, 'Hand')).toBeVisible(); await closed();
  await keyActivate(page, bodyDot(page, 'Mouth')); await tabTo(page, tab); await expect(bodyCard(page, 'Mouth')).toBeVisible(); await closed();
  // A dialog in front takes its own Escape.
  await keyActivate(page, bodyDot(page, 'Mouth')); await page.getByRole('button', { name: 'Options', exact: true }).click(); const options = page.getByRole('dialog', { name: 'Options', exact: true });
  await expect(options).toBeVisible(); await page.keyboard.press('Escape'); await expect(options).toBeHidden(); await expect(bodyCard(page, 'Mouth')).toBeVisible(); await same(page, s);
});
test('D5_E12 the notice about an old save is not repeated in a window', async ({ page }) => {
  const old = { name: 'v18.json', mimeType: 'application/json', buffer: readFileSync(new URL('../../packages/persistence/src/__tests__/fixtures/society-v18/life-5-weeks.json', import.meta.url)) };
  await page.goto('/?mode=world-life'); await page.getByLabel('Import checkpoint', { exact: true }).setInputFiles(old); await expect(page.locator('aside p[aria-atomic="true"]')).toHaveText(NOTICE);
  await page.locator('#life-nav-information').click(); await expect(page.locator('#life-modal-status')).toHaveText(''); await expect(page.getByText(NOTICE)).toHaveCount(0);
});
