import { expect, test } from '@playwright/test';
import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
import { go, importLife, keyActivate, makeLife } from './character-life-navigation.helpers.ts';

test('Go out loads on opening and meeting focus returns to its place button', async ({ page }) => {
  const requested: string[] = []; page.on('request', r => requested.push(r.url()));
  await page.goto('/'); await importLife(page, makeLife(42)); await go(page, 'city');
  expect(requested.some(url => /OutingPanel-.*\.js/.test(url))).toBe(false);
  await keyActivate(page, page.getByText('Go out', { exact: true }));
  const panel = page.getByRole('region', { name: 'Go out', exact: true });
  await expect(panel).toBeVisible();
  expect(requested.some(url => /OutingPanel-.*\.js/.test(url))).toBe(true);
  const place = panel.getByRole('button', { name: /^The streets/ });
  for (let i = 0; i < 4 && await panel.getByTestId('outing-meeting').count() === 0; i++) await keyActivate(page, place);
  await expect(panel.getByTestId('outing-meeting')).toBeVisible();
  await expect(panel.getByTestId('outing-meeting-heading')).toBeFocused();
  await keyActivate(page, panel.getByRole('button', { name: 'Walk on', exact: true }));
  await expect(place).toBeFocused();
});

test('a reloaded meeting remains open without taking focus', async ({ page }) => {
  let s = makeLife(42);
  for (let i = 0; i < 4 && !s.player.wander.meeting; i++) {
    const r = executeCharacterLifeCommand(s, { type: 'GO_OUT', place: 'streets', expectedRevision: s.city.revision });
    if (!r.success) throw Error(r.error.message); s = r.next;
  }
  expect(s.player.wander.meeting).not.toBeNull();
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await expect(page.getByTestId('outing-meeting')).toBeVisible();
  await expect(page.getByTestId('outing-meeting-heading')).not.toBeFocused();
});

test('a stale log gives its reason before the press and End Week repairs it', async ({ page }) => {
  const s = makeLife(); s.player.actions.week = 2;
  await page.goto('/'); await importLife(page, s); await go(page, 'city');
  await page.getByText('Go out', { exact: true }).click();
  const panel = page.getByRole('region', { name: 'Go out', exact: true });
  await expect(panel.getByRole('button', { name: /^The streets/ })).toHaveAttribute('aria-disabled', 'true');
  await expect(panel.getByText('The plan changed. Refresh the action before retrying.')).toHaveCount(3);
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
  await page.getByTestId('life-end-week').click();
  await expect(page.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
});
