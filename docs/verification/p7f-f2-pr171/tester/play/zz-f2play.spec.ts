import { test, expect } from '@playwright/test';
import { appendFileSync } from 'node:fs';
import { importLife, makeLifeWithNpcs, go, exportLife, selectPerson, selectArea } from './character-life-navigation.helpers.ts';
import * as core from '../../packages/core/src/index.ts';
const D = '/tmp/claude-0/s/168926433196/scratchpad/p7f/play2/';
const log = (k: string, v: unknown) => appendFileSync(D + 'log.txt', k + ': ' + JSON.stringify(v) + '\n');
function city() { const s = makeLifeWithNpcs(42), soc = s.city.society!; soc.wallRing = 2; soc.classes.free = 200;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count = core.societyPopulation(soc);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory, { gold: 10_000_000, food: 10_000_000, wood: 10_000_000, iron: 10_000_000 });
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'military-barracks', level: 2, workers: 0, enabled: true };
  s.city.tiles.find(t => t.id === 'service-2')!.building = { typeId: 'military-barracks', level: 1, workers: 4, enabled: true };
  s.npcs.forEach((n, i) => { n.life.stress = 0; n.postTileId = null; n.postLead = false; n.character.skills.combat = [75, 100, 55][i]; });
  if (!core.isLiveCharacterLifeSessionState(s)) throw Error('fixture'); return s; }
for (const width of [320, 1280]) test('play ' + width, async ({ page }) => { test.setTimeout(120_000);
  const errors: string[] = []; page.on('pageerror', e => errors.push(String(e))); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const w = String(width), over = async (k: string) => log(w + ' overflow ' + k, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await page.setViewportSize({ width, height: 900 }); await page.goto('/'); const s0 = city(); await importLife(page, s0);
  await go(page, 'city'); await page.getByTestId('trial-tile-service-1').click();
  const open = async () => { const d = page.locator('summary', { hasText: 'Barracks training' }); if (!await page.getByRole('region', { name: 'Barracks training', exact: true }).count()) await d.click(); return page.getByRole('region', { name: 'Barracks training', exact: true }); };
  log(w + ' card no lead', await (await open()).innerText());
  for (const [i, id] of [[0, 'service-1'], [2, 'service-1'], [1, 'service-2']] as const) { await selectPerson(page, s0.npcs[i].character.id); await selectArea(page, 'Work');
    const sel = page.locator('#npc-slot-' + s0.npcs[i].character.id); await expect(sel).toBeVisible(); log(w + ' options ' + i, await sel.locator('option').allInnerTexts()); await sel.selectOption(id);
    if (i === 2) { await page.screenshot({ path: D + w + '-work.png', fullPage: true }); await over('work'); }
    await page.getByRole('button', { name: 'Assign', exact: true }).click(); await page.waitForTimeout(150); log(w + ' focus after assign', await page.evaluate(() => document.activeElement?.textContent?.slice(0, 40))); }
  for (let k = 0; k < 5; k++) { await go(page, 'city'); await page.getByTestId('trial-tile-service-1').click(); const card = await open(); await page.waitForTimeout(100);
    log(w + ' week ' + k + ' card', (await card.innerText()).replace(/\n+/g, ' | ')); log(w + ' week ' + k + ' workers field', await page.locator('#trial-workers').inputValue()); log(w + ' draft text', await page.locator('#trial-workers-draft').count());
    await page.getByTestId('life-end-week').click(); await page.waitForTimeout(500); log(w + ' letter ' + k, (await page.locator('.weekly-report').first().innerText()).split('\n').filter(l => /volunteer|oath|yard|garrison|Garrison|Security|leads/i.test(l)));
    if (k === 3) await page.screenshot({ path: D + w + '-report.png', fullPage: true });
    await page.getByRole('button', { name: 'Plan next week', exact: true }).click(); }
  await go(page, 'city'); await page.getByTestId('trial-tile-service-1').click(); await open(); await page.locator('#trial-workers').fill('1'); log(w + ' fewer', (await (await open()).innerText()).replace(/\n+/g, ' | '));
  await page.screenshot({ path: D + w + '-fewer.png', fullPage: true }); await over('fewer');
  await page.locator('#trial-workers').fill('8');
  const pause = page.getByRole('button', { name: 'Pause', exact: true }).first(); await pause.click(); await expect(page.locator('dialog[open]')).toBeVisible(); log(w + ' question', await page.locator('dialog[open]').innerText()); log(w + ' focused', await page.evaluate(() => document.activeElement?.textContent));
  await page.keyboard.press('Escape'); await page.waitForTimeout(100); log(w + ' esc closed', await page.locator('dialog[open]').count()); log(w + ' focus back', await page.evaluate(() => document.activeElement?.textContent));
  await pause.click(); await page.waitForTimeout(100); log(w + ' reopened', await page.locator('dialog[open]').count()); await page.keyboard.press('Escape');
  const team = page.locator('summary', { hasText: 'Building team' }); await team.click(); await page.waitForTimeout(200); log(w + ' team', (await page.getByRole('region', { name: 'Building team', exact: true }).innerText()).replace(/\n+/g, ' | '));
  const saved = await exportLife(page); log(w + ' round trip live', core.isLiveCharacterLifeSessionState(saved));
  log(w + ' errors', errors); });

for (const width of [320, 1280]) test('exhausted lead ' + width, async ({ page }) => { const w = String(width);
  await page.setViewportSize({ width, height: 900 }); const s = city(); s.npcs[0].postTileId = 'service-1'; s.npcs[0].postLead = true; s.npcs[0].life.stress = 100; s.npcs[0].life.working = false; s.npcs[2].postTileId = 'service-1';
  const b = s.city.tiles.find(t => t.id === 'service-1')!.building!; b.workers = 5; s.city.society!.garrison['service-1'] = { soldiers: 2, recruits: [1, 1, 0, 0] };
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true); await page.goto('/'); await importLife(page, s); await go(page, 'city'); await page.getByTestId('trial-tile-service-1').click();
  await page.locator('summary', { hasText: 'Building team' }).click(); await page.locator('summary', { hasText: 'Barracks training' }).click(); await page.waitForTimeout(300);
  for (const n of ['Building team', 'Barracks training']) log(w + ' exhausted ' + n, (await page.getByRole('region', { name: n, exact: true }).innerText()).replace(/\n+/g, ' | '));
  log(w + ' exhausted overflow', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)); await page.screenshot({ path: D + w + '-exhausted.png', fullPage: true }); });
