import { test, expect } from '/home/user/haven-c15/node_modules/@playwright/test/index.mjs';
import { writeFileSync } from 'node:fs';
import * as core from '/home/user/haven-c15/packages/core/src/index.ts';
import { go, selectArea, selectPerson } from '/home/user/haven-c15/tests/e2e/character-life-navigation.helpers.js';
import { ntrBodyFixture, ntrCodec, openBody, openNtr, bodyDot } from '/home/user/haven-c15/tests/e2e/npc-ntr.helpers.js';
const shop = (money: number, excess = 0) => { const s: any = ntrBodyFixture(); s.city.tiles.find((t: any) => t.id === 'slum-1').building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true }; s.player.purse.moneyMilli = money; if (excess) s.player.purse.robbery = { id: 'robbery-' + s.city.world.week, week: s.city.world.week, excessMilli: excess }; return ntrCodec(s); };
const open = async (page: any, s: any) => { const o = await openNtr(page, s); await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click(); return o; };
test('double click on the first shelf offer', async ({ page }) => {
  await open(page, shop(500000)); const shelf = page.getByRole('region', { name: 'Weekly shelf', exact: true }), h = shelf.getByRole('heading');
  const before = await h.textContent(); await shelf.getByRole('button').first().dblclick(); console.log('DBL', before, '->', await h.textContent());
});
test('hover tip and Escape', async ({ page }) => {
  await openNtr(page, ntrCodec(ntrBodyFixture())); await openBody(page); await bodyDot(page, 'Hand').click();
  const counter = page.getByRole('button', { name: 'Actions 5/5', exact: true }), tip = page.getByRole('tooltip'), card = page.getByRole('region', { name: /Hand/ });
  await counter.hover(); console.log('HOVER tip', await tip.isVisible()); await page.keyboard.press('Escape'); console.log('ESC1 tip', await tip.isVisible(), 'pinned', await page.locator('[aria-expanded=true],[aria-pressed=true]').filter({ hasText: /Hand/ }).count()); 
});
test('sold rows and held Money', async ({ page }) => {
  await open(page, shop(23000, 4000)); const shelf = page.getByRole('region', { name: 'Weekly shelf', exact: true });
  await page.setViewportSize({ width: 375, height: 900 });
  const n = await shelf.getByRole('button').count(); for (let i = n - 1; i >= 0; i--) { const b = shelf.getByRole('button').nth(i); if (await b.getAttribute('aria-disabled')) continue; await b.click({ timeout: 3000 }); await page.waitForTimeout(400); }
  console.log('SHELF', JSON.stringify(await shelf.getByRole('listitem').allTextContents()), await shelf.getByRole('heading').textContent());
  await shelf.screenshot({ path: '/tmp/claude-0/s/168926433196/scratchpad/c4-tester/review/sold-375.png' });
});
