import { expect, test } from '@playwright/test';
import { exportLife, go, importLife, makeLife, makeLifeWithNpcs, reportRegion, selectPerson } from './character-life-navigation.helpers.ts';

for (const width of [1280, 1600]) {
  test('shows Player needs, grace and the exact Needs report row at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const state = makeLife(42);
    state.player.needs.graceEndsWeek = 2;
    await page.goto('/');
    await importLife(page, state);
    await go(page, 'city');
    await page.getByTestId('trial-tile-estate-1').click();
    const needs = page.getByRole('region', { name: 'Player needs', exact: true });
    await expect(needs.locator('dt')).toHaveText(['Stress', 'Lust', 'Arousal', 'Lust points']);
    await expect(needs.locator('dd')).toHaveText(['20', '0', '0', '0 / 1']);
    await expect(needs.getByText('Grace: 1 week left', { exact: true })).toBeVisible();
    await page.getByTestId('life-end-week').click();
    const steward = reportRegion(page).locator('[data-letter="steward"]');
    await expect(steward.locator('dt:text-is("Mansion") + dd')).toHaveText('Comfort 0 / 0 · Upkeep 2 Gold paid · Authority +0');
    await expect(steward.locator('dt:text-is("Needs") + dd')).toHaveText('Stress 20 → 19 · Arousal 0 → 0 · Lust 0 · Points 0 / 1 · Grace active');
    await expect(steward.locator('.letter-rows > div')).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator('[data-life-view="reports"]').getByRole('button', { name: 'Plan next week', exact: true }).click();
    await go(page, 'city');
    await page.getByTestId('trial-tile-estate-1').click();
    await expect(needs.locator('dd')).toHaveText(['19', '0', '0', '0 / 1']);
    await expect(needs.getByText(/^Grace:/)).toHaveCount(0);
  });

  test('uses the preceding tab to assign and promote a Mansion resident at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const session = makeLifeWithNpcs(42);
    const mansion = session.city.society!.mansion;
    mansion.rooms.push({ id: 'room-3', typeId: 'maids-quarters', level: 1, furniture: [] });
    mansion.nextRoomSeq = 4;
    Object.assign(session.npcs[0].household, { home: 'estate-1', room: 'room-3' });
    const id = session.npcs[0].character.id;
    await page.goto('/');
    await importLife(page, session);
    const profile = await selectPerson(page, id);
    const role = profile.getByRole('combobox', { name: 'Role', exact: true });
    const description = profile.getByRole('tab', { name: 'Description', exact: true });
    await expect(role.locator('option[value="wife"]')).toBeDisabled();
    await expect(role.locator('option[value="wife"]')).toHaveText('Wife · Master Suite · A Wife needs to be a Concubine with Affection 80 and 2 expert parts.');
    await description.click();
    await expect(description).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(role).toBeFocused();
    await page.keyboard.press('End');
    await expect(role).toHaveValue('fucktoy');
    expect((await exportLife(page)).npcs.find(npc => npc.character.id === id)?.household.role).toBe('fucktoy');
    await selectPerson(page, id);
    await description.click();
    await expect(description).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(role).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(role).toHaveValue('concubine');
    expect((await exportLife(page)).npcs.find(npc => npc.character.id === id)?.household.role).toBe('concubine');
    await go(page, 'city');
    await page.getByTestId('trial-tile-estate-1').click();
    const needs = page.getByRole('region', { name: 'Player needs', exact: true });
    await expect(needs.locator('dd')).toHaveText(['20', '0', '0', '2 / 1']);
  });
}

for (const [stress, graceEndsWeek, security, authority] of [
  [40, 1, 10, 40], [100, 2, 10, 40], [100, 1, 0, 30],
] as const) {
  test('F3 Planning Order targets with stress ' + stress + ' and grace ending W' + graceEndsWeek, async ({ page }) => {
    const state = makeLife(42);
    state.player.character.emotions.stress = stress;
    state.player.needs.graceEndsWeek = graceEndsWeek;
    await page.goto('/');
    await importLife(page, state);
    await page.locator('#life-nav-information').click();
    const info = page.getByRole('dialog', { name: 'Information', exact: true });
    await expect(info.getByTestId('trial-order-security')).toHaveText('Security 30 → ' + security + ' · Low');
    await expect(info.getByTestId('trial-order-crime')).toHaveText('Crime 10 → 0 · Low');
    await expect(info.getByTestId('trial-order-authority')).toHaveText('Authority 50 → ' + authority + ' · Fair');
  });
}
