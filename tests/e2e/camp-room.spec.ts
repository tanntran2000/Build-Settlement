import { readFile, readdir } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { societyPopulation } from '../../packages/core/src/index.ts';
import { go, importLife, keyActivate, makeLifeWithNpcs, selectArea, selectPerson } from './character-life-navigation.helpers.ts';

const panels = ['CharacterProfile', 'PotionPanel'];
test('G2 room: character and potion panels have separate deferred files', async () => {
  const html = await readFile('packages/ui/dist/index.html', 'utf8');
  const files = await readdir('packages/ui/dist/assets');
  for (const name of panels) {
    const file = files.find(file => file.startsWith(`${name}-`) && file.endsWith('.js'));
    expect(file, `${name} owns a deferred chunk`).toBeDefined();
    expect(html).not.toContain(file);
  }
});

test('G2 room: delayed character load keeps keyboard focus and the selected area survives navigation', async ({ page }) => {
  const s = makeLifeWithNpcs();
  await page.goto('/');
  await importLife(page, s);
  let release!: () => void;
  const held = new Promise<void>(resolve => { release = resolve; });
  let requests = 0;
  await page.route('**/assets/CharacterProfile-*.js', async route => { requests++; await held; await route.continue(); });
  try {
    await keyActivate(page, page.locator('#life-nav-characters'));
    await expect.poll(() => requests).toBe(1);
    await expect(page.locator('#life-nav-characters')).toBeFocused();
    release();
    await expect(page.getByRole('tab', { name: 'Description', exact: true })).toBeVisible();
    await expect(page.locator('#life-nav-characters')).toBeFocused();
    await selectPerson(page, s.npcs[0].character.id);
    await selectArea(page, 'Work');
    await go(page, 'city');
    await go(page, 'characters');
    await expect(page.getByRole('tab', { name: 'Work', exact: true })).toHaveAttribute('aria-selected', 'true');
    expect(requests).toBe(1);
  } finally { release(); }
});

test('G2 room: potion services load on opening and Brew survives a view switch', async ({ page }) => {
  const s = makeLifeWithNpcs();
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'hospital', level: 1, workers: 0, enabled: true };
  let requests = 0;
  page.on('request', request => { if (/\/PotionPanel-[^/]+\.js$/.test(request.url())) requests++; });
  await page.goto('/');
  await importLife(page, s);
  expect(requests).toBe(0);
  await go(page, 'city');
  await keyActivate(page, page.getByRole('button', { name: 'Select service-1', exact: true }));
  await expect(page.getByRole('tab', { name: 'Buy', exact: true })).toBeVisible();
  expect(requests).toBe(1);
  await keyActivate(page, page.getByRole('tab', { name: 'Buy', exact: true }));
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Brew', exact: true })).toBeFocused();
  await go(page, 'characters');
  await go(page, 'city');
  await expect(page.getByRole('tab', { name: 'Brew', exact: true })).toHaveAttribute('aria-selected', 'true');
});
test('G2 room: a potion brewed while Reports is open waits for City', async ({ page }) => {
  const s = makeLifeWithNpcs();
  s.city.society!.classes.luminaries.common = 20;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count = societyPopulation(s.city.society!);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory, { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'hospital', level: 1, workers: 2, enabled: true };
  s.city.society!.stocksMilli.herbs = 10000; s.city.society!.items.materials['green-leaf'] = 6; s.player.purse.moneyMilli = 12000;
  const { executeCharacterLifeCommand } = await import('../../packages/simulation/src/character-life-command.ts');
  const ordered = executeCharacterLifeCommand(s, { type: 'PLACE_CRAFT_ORDER', expectedRevision: s.city.revision, tileId: 'service-1', recipeId: 'brew-heal-potion-1' });
  expect(ordered.success).toBe(true); if (!ordered.success) throw Error(ordered.error.code);
  let requests = 0;
  page.on('request', request => { if (/\/PotionPanel-[^/]+\.js$/.test(request.url())) requests++; });
  await page.goto('/'); await importLife(page, ordered.next); await go(page, 'reports');
  await page.getByTestId('life-end-week').click();
  await expect(page.getByRole('heading', { name: 'Week 1 · Year 1 report', exact: true })).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(requests).toBe(0);
  await go(page, 'city');
  await expect(page.getByRole('region', { name: 'Potion inventory', exact: true })).toBeVisible();
  expect(requests).toBe(1);
});

for (const name of panels) test(`G2 room: failed ${name} offers retry`, async ({ page }) => {
  const s = makeLifeWithNpcs();
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'hospital', level: 1, workers: 0, enabled: true };
  await page.route(`**/assets/${name}-*.js`, route => route.abort());
  await page.goto('/');
  await importLife(page, s);
  if (name === 'CharacterProfile') await go(page, 'characters');
  else { await go(page, 'city'); await page.getByRole('button', { name: 'Select service-1', exact: true }).click(); }
  await expect(page.getByRole('alert').filter({ hasText: 'Could not load this panel.' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Try again', exact: true })).toBeVisible();
});
