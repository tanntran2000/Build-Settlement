import { test, expect } from '/home/user/haven-c15/node_modules/@playwright/test/index.mjs';
import { writeFileSync } from 'node:fs';
import * as core from '/home/user/haven-c15/packages/core/src/index.ts';
import { go, selectArea, selectPerson } from '/home/user/haven-c15/tests/e2e/character-life-navigation.helpers.js';
import { ntrBodyFixture, ntrCodec, openBody, openNtr, bodyDot } from '/home/user/haven-c15/tests/e2e/npc-ntr.helpers.js';
// Lowest contrast of each visible text node against the first opaque background behind it.
const measure = (locator: any) => locator.evaluate((root: Element) => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1; const c = cv.getContext('2d', { willReadFrequently: true })!;
  const rgba = (s: string) => { c.clearRect(0, 0, 1, 1); c.fillStyle = s; c.fillRect(0, 0, 1, 1); const d = c.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const lum = (p: number[]) => p.slice(0, 3).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
  const out: any[] = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const t = w.currentNode.textContent!.trim(), e = w.currentNode.parentElement!; if (!t || !e.getClientRects().length || ['OPTION','OPTGROUP'].includes(e.tagName)) continue;
    const st = getComputedStyle(e); let bg = [255, 255, 255, 1], image = false, op = 1; const layers: number[][] = [];
    for (let p: Element | null = e; p; p = p.parentElement) { const s = getComputedStyle(p); op *= +s.opacity; if (s.backgroundImage !== 'none') image = true; const b = rgba(s.backgroundColor); if (b[3] > 0) { layers.push(b); if (b[3] === 1) break; } }
    for (const l of layers.reverse()) bg = bg.map((v, i) => i < 3 ? v * (1 - l[3]) + l[i] * l[3] : 1);
    const f = rgba(st.color), a = f[3] * op, fg = f.map((v, i) => i < 3 ? bg[i] * (1 - a) + v * a : 1), [x, y] = [lum(fg), lum(bg)].sort((m, n) => n - m);
    out.push({ text: t.slice(0, 60), ratio: Math.round((x + .05) / (y + .05) * 100) / 100, size: st.fontSize, weight: st.fontWeight, image, disabled: !!e.closest('[disabled],[aria-disabled=true]') }); }
  return out.sort((m, n) => m.ratio - n.ratio);
});
for (const [width, height] of [[1280, 900], [375, 812]]) test('contrast ' + width, async ({ browser }) => {
  test.setTimeout(120000);
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 500, baseURL: test.info().project.use.baseURL }), res: any = {};
  const s0: any = ntrBodyFixture(), npc = s0.npcs[0], items = s0.city.society.items; npc.life.mind = 20;
  for (const d of ['lust-potion', 'love-potion', 'mindbreak-potion', 'magic-book', 'condom', 'rose-quartz']) items.consumables.push({ id: items.nextItemId++, defId: d });
  items.inventory.push({ id: items.nextItemId++, defId: 'lace-bra' }); const plug = items.nextItemId++;
  items.equipped[npc.character.id] = { ...items.equipped[npc.character.id], anus: { id: plug, defId: 'buttplug' } }; npc.condition.gear.anus = { itemId: plug, weeks: 5 }; npc.condition.doses.lust = s0.city.world.week; npc.condition.lustOpen = Math.max(0, Math.trunc(npc.life.lust) - 4);
  s0.city.tiles.find((t: any) => t.id === 'slum-1').building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true }; s0.player.purse.moneyMilli = 9000;
  const s: any = await openNtr(page, ntrCodec(s0)), who = s.npcs[0].character;
  const take = async (name: string, loc: any) => { await expect(loc).toBeVisible(); res[name] = await measure(loc); await loc.screenshot({ path: '/tmp/claude-0/s/168926433196/scratchpad/c4-tester/contrast/' + name + '-' + width + '.png' }); };
  await openBody(page); await take('gifts', page.getByRole('region', { name: 'Potions and books for ' + who.name, exact: true }));
  await selectPerson(page, who.id); const eq = (await selectArea(page, 'Inventory')).getByRole('region', { name: 'Equipment', exact: true });
  await eq.getByRole('button', { name: 'Bra Empty', exact: true }).click(); await take('equipment', eq);
  await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
  await take('goods', page.getByRole('region', { name: 'Goods for NPCs', exact: true })); await take('shelf', page.getByRole('region', { name: 'Weekly shelf', exact: true })); await take('owned', page.getByRole('region', { name: 'Items for NPCs', exact: true }));
  writeFileSync('/tmp/claude-0/s/168926433196/scratchpad/c4-tester/contrast/contrast-' + width + '.json', JSON.stringify(res, null, 1));
  for (const [k, v] of Object.entries(res) as any) console.log(width, k, v.length, 'lowest', JSON.stringify(v.slice(0, 3)));
});
