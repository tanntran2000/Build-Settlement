# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: character-life-navigation.spec.ts >> player flows at 1280px >> F2 manager assignment — keyboard
- Location: tests\e2e\character-life-navigation.spec.ts:1263:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByRole('tabpanel').locator('p')
Timeout: 5000ms
- Expected  - 1
+ Received  + 1

  Array [
    "Leader of Haven.",
-   "Player work and interactions are not available yet.",
+   "Player work is not available yet.",
  ]

Call log:
  - Expect "toHaveText" locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByRole('tabpanel').locator('p') with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByRole('tabpanel').locator('p')
    14 × locator resolved to 2 elements

```

# Page snapshot

```yaml
- main [ref=e3]:
  - complementary "Life status and navigation" [ref=e4]:
    - navigation "Main" [ref=e5]:
      - generic [ref=e6]:
        - heading "Character Life" [level=1] [ref=e7]
        - paragraph [ref=e8]: Week 1 · Year 1 · Planning
        - button "Actions 5/5" [ref=e10] [cursor=pointer]
        - paragraph [ref=e11]: Health 100 / 100 · Regen +1/week
        - generic [ref=e12]:
          - generic [ref=e13]: Gold 120
          - generic [ref=e14]: Money 0
        - button "End Week" [ref=e15] [cursor=pointer]
        - status
        - button "Information" [ref=e16] [cursor=pointer]
      - generic [ref=e17]:
        - button "Player" [ref=e18] [cursor=pointer]
        - button "Population" [ref=e19] [cursor=pointer]
      - generic [ref=e20]:
        - button "Session" [ref=e21] [cursor=pointer]
        - button "Help" [ref=e22] [cursor=pointer]
        - button "Options" [ref=e23] [cursor=pointer]
        - button "Main menu" [ref=e24] [cursor=pointer]
  - generic [ref=e25]:
    - generic [ref=e26]:
      - heading "Characters" [level=2] [ref=e27]
      - navigation "Views" [ref=e28]:
        - button "City" [ref=e29] [cursor=pointer]
        - button "Characters" [ref=e30] [cursor=pointer]
        - button "Report" [ref=e31] [cursor=pointer]
    - region "Characters" [ref=e32]:
      - navigation "Character roster" [ref=e33]:
        - button "You · Leader of Haven" [pressed] [ref=e34] [cursor=pointer]
        - button "Luriel Saffronpath · Manager — Farm (field-1)" [ref=e36] [cursor=pointer]
        - button "Bressa Willowfen · Manager — Food Processor (plain-1)" [ref=e38] [cursor=pointer]
        - button "Elsara Emberloom · Unassigned" [ref=e40] [cursor=pointer]
      - region "Character window" [ref=e41]:
        - generic [ref=e42]:
          - heading "Ana" [level=3] [ref=e43]
          - paragraph [ref=e44]: You · Leader of Haven
          - button "Previous" [disabled] [ref=e45]
          - button "Next" [ref=e46] [cursor=pointer]
        - generic [ref=e47]:
          - group "Full-body character display" [ref=e48]:
            - paragraph [ref=e49]: Character artwork unavailable.
          - tablist "Ana profile" [ref=e50]:
            - tab "Description" [ref=e51] [cursor=pointer]
            - tab "Inventory" [ref=e52] [cursor=pointer]
            - tab "Work" [active] [selected] [ref=e53] [cursor=pointer]
            - tab "Relations" [ref=e54] [cursor=pointer]
          - tabpanel "Work" [ref=e55]:
            - paragraph [ref=e56]: Leader of Haven.
            - paragraph [ref=e57]: Player work is not available yet.
```

# Test source

```ts
  1199 |       await openReportDetails(page, 'quartermaster', 'steward');
  1200 |       for (const name of ['Building activity', 'How this is calculated']) await keyActivate(page, reportRegion(page).getByText(name, { exact: true }));
  1201 |       await expect(reportRegion(page).locator('details[open]:has(> summary:text-is("Building activity")), details[open]:has(> summary:text-is("How this is calculated"))')).toHaveCount(2);
  1202 |       await expectReport(page, result.report);
  1203 |       await expect(shell).toHaveAttribute('data-revision', String(revision + 1));
  1204 |       expect(await turnStatuses(page)).toEqual(['Week 1 · Year 1 report ready.']);
  1205 |       await keyGo(page, 'city');
  1206 |       await keyActivate(page, shell.getByRole('button', { name: 'Post · ' + initial.npcs[0].character.name, exact: true }));
  1207 |       await expect(characterWindow(page).getByRole('tab', { name: 'Work', exact: true })).toBeFocused();
  1208 |       await expect(postSelect(page)).toHaveValue('plain-1'); await expect(postSelect(page)).toBeDisabled();
  1209 |       await keyGo(page, 'city'); await expect(workersInput(page)).toHaveValue('1');
  1210 |       await expect(shell.getByText('Unapplied changes (1)', { exact: true })).toBeVisible();
  1211 |       await keyGo(page, 'reports');
  1212 |       const next = page.getByRole('button', { name: 'Plan next week', exact: true });
  1213 |       await keyActivate(page, next); await page.keyboard.press('Space');
  1214 |       await expect(next).toBeFocused();
  1215 |       await expect(shell).toHaveAttribute('data-revision', String(revision + 2));
  1216 |       expect(await turnStatuses(page)).toEqual(['Week 1 · Year 1 report ready.', 'Planning Week 2 · Year 1. Previous report retained.']);
  1217 |       await expect(page.getByRole('alert', { includeHidden: true })).toHaveCount(0);
  1218 |       await keyGo(page, 'city'); await expect(page.getByTestId('trial-tile-field-1')).toHaveAttribute('aria-pressed', 'true');
  1219 |       // Export via keyboard to compare every resulting state field and verify no post assignment ran.
  1220 |       await keyGo(page, 'session');
  1221 |       const pending = page.waitForEvent('download');
  1222 |       await keyActivate(page, page.getByRole('button', { name: 'Export checkpoint', exact: true }));
  1223 |       const download = await pending;
  1224 |       const { readFile } = await import('node:fs/promises');
  1225 |       const actual = JSON.parse(await readFile((await download.path())!, 'utf8')).state;
  1226 |       const planned = executeCharacterLifeCommand(result.next, { type: 'NEXT_WEEK', expectedRevision: result.next.city.revision });
  1227 |       if (!planned.success) throw Error(planned.error.message);
  1228 |       expect(actual).toEqual(planned.next);
  1229 |       expect(actual.npcs.map((n: { postTileId: string | null }) => n.postTileId)).toEqual([null, null, null]);
  1230 |     });
  1231 | 
  1232 |     test('turn pointer repeats remain guarded', async ({ page }, info) => {
  1233 |       await page.goto('/?mode=world-life'); await importLife(page, makeLife());
  1234 |       const shell = page.getByTestId('life-shell'), revision = Number(await shell.getAttribute('data-revision'));
  1235 |       await watchTurnStatus(page);
  1236 |       const end = page.getByTestId('life-end-week');
  1237 |       await end.dblclick(); await expect(page.locator('#life-reports-heading')).toBeFocused();
  1238 |       await expect(shell).toHaveAttribute('data-revision', String(revision + 1));
  1239 |       const next = page.getByRole('button', { name: 'Plan next week', exact: true });
  1240 |       await next.scrollIntoViewIfNeeded();
  1241 |       const before = await next.boundingBox();
  1242 |       await page.evaluate(() => {
  1243 |         const clicks: unknown[] = [];
  1244 |         (window as Window & { pointerClicks: unknown[] }).pointerClicks = clicks;
  1245 |         document.addEventListener('click', event => {
  1246 |           const el = event.target as HTMLElement, box = el.getBoundingClientRect();
  1247 |           clicks.push({ tag: el.tagName, text: el.textContent?.slice(0, 50), top: box.top, bottom: box.bottom, scrollY });
  1248 |         });
  1249 |       });
  1250 |       await next.dblclick();
  1251 |       const after = await next.boundingBox();
  1252 |       const clicks = await page.evaluate(() => (window as Window & { pointerClicks: unknown[] }).pointerClicks);
  1253 |       const path = info.outputPath('pointer-repeat-geometry.json');
  1254 |       await writeFile(path, JSON.stringify({ before, after, clicks }, null, 2));
  1255 |       await info.attach('pointer-repeat-geometry', { path, contentType: 'application/json' });
  1256 |       await expect(next).toBeFocused();
  1257 |       await expect(shell).toHaveAttribute('data-revision', String(revision + 2));
  1258 |       expect(await turnStatuses(page)).toEqual(['Week 1 · Year 1 report ready.', 'Planning Week 2 · Year 1. Previous report retained.']);
  1259 |       await expect(page.getByRole('alert', { includeHidden: true })).toHaveCount(0);
  1260 |       await keyGo(page, 'city'); await expect(page.locator('#life-nav-city')).toBeFocused();
  1261 |     });
  1262 | 
  1263 |     test('F2 manager assignment — keyboard', async ({ page }) => {
  1264 |       test.setTimeout(120000);
  1265 |       const session = makeLifeWithNpcs();
  1266 |       session.city.tiles.find(t=>t.id==='spec-1')!.building=null;
  1267 |       await page.goto('/?mode=world-life'); await importLife(page, session);
  1268 |       const win = characterWindow(page), chars = charactersView(page);
  1269 |       const person = async (id: string) => { await keyGo(page, 'characters'); await keyActivate(page, chars.getByTestId(`character-${id}`)); };
  1270 |       const work = async () => {
  1271 |         await tabTo(page, characterTabs(page).locator('[role="tab"][tabindex="0"]'));
  1272 |         await page.keyboard.press('Home'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
  1273 |         await expect(win.getByRole('tab', { name: 'Work', exact: true })).toBeFocused();
  1274 |       };
  1275 |       await person(BROWSER_NPC_IDS[0]); await work(); await keyPost(page, postSelect(page), 'plain-1');
  1276 |       await keyActivate(page, win.getByRole('button', { name: 'Assign', exact: true }));
  1277 |       await expect(chars.getByTestId(`character-${BROWSER_NPC_IDS[0]}`)).toHaveText(session.npcs[0].character.name + ' · Manager — Food Processor (plain-1)');
  1278 |       await expect(win.locator('header > p')).toHaveText('Manager — Food Processor (plain-1)');
  1279 |       await keyGo(page, 'city'); await expect(page.getByTestId('trial-tile-plain-1')).toContainText(session.npcs[0].character.name);
  1280 |       await person(BROWSER_NPC_IDS[0]); await keyActivate(page, win.getByRole('button', { name: 'Unassign', exact: true }));
  1281 |       await expect(win.locator('header > p')).toHaveText('Unassigned');
  1282 |       await expect(chars.getByTestId(`character-${BROWSER_NPC_IDS[0]}`)).toHaveText(session.npcs[0].character.name + ' · Unassigned');
  1283 |       await keyGo(page, 'city'); await expect(page.getByTestId('trial-tile-plain-1')).toContainText('Unassigned');
  1284 |       await person(BROWSER_NPC_IDS[0]); await keyPost(page, postSelect(page), 'plain-1');
  1285 |       await person(BROWSER_NPC_IDS[1]); await work(); await keyPost(page, win.getByRole('combobox'), 'plain-1');
  1286 |       await keyActivate(page, win.getByRole('button', { name: 'Assign', exact: true }));
  1287 |       await person(BROWSER_NPC_IDS[0]);
  1288 |       const revision = await page.getByTestId('life-shell').getAttribute('data-revision');
  1289 |       await expect(postSelect(page)).toHaveValue('plain-1');
  1290 |       await keyActivate(page, win.getByRole('button', { name: 'Assign', exact: true }));
  1291 |       await expect(win.getByRole('alert')).toContainText('already');
  1292 |       await expect(win.getByRole('button', { name: 'Assign', exact: true })).toHaveAttribute('aria-describedby', 'life-assign-error');
  1293 |       await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', revision!);
  1294 |       await keyActivate(page, win.getByRole('button', { name: 'Assign', exact: true }));
  1295 |       await person(BROWSER_NPC_IDS[2]); await work();
  1296 |       await expect(win.getByText('No free manager post. Build a Farm, Processor, Logging Camp, Mine, Workshop or Market.', { exact: true })).toBeVisible();
  1297 |       await expect(win.getByRole('combobox')).toHaveCount(0);
  1298 |       await person('player'); await work();
> 1299 |       await expect(win.getByRole('tabpanel').locator('p')).toHaveText(['Leader of Haven.', 'Player work and interactions are not available yet.']);
       |                                                            ^ Error: expect(locator).toHaveText(expected) failed
  1300 |       await expect(win.getByRole('tabpanel').locator('button,input,select')).toHaveCount(0);
  1301 |     });
  1302 | 
  1303 |     test('F3 read people', async ({ page }) => {
  1304 |       const session = makeLifeWithNpcs();
  1305 |       for (const npc of session.npcs) {
  1306 |         npc.character.age = 30;
  1307 |         npc.life.birthWeek = session.city.world.week - 30 * 40;
  1308 |       }
  1309 |       for (const profile of session.profiles) delete profile.private;
  1310 |       session.profiles[1].appearance.measurements = { chestCm: 63, waistCm: 47, hipsCm: 169, disclosure: 'unknown' };
  1311 |       session.profiles[1].private = { intimateHistory: { value: 'some', disclosure: 'unknown' } };
  1312 |       Object.assign(session.profiles[1].traits, { attractiveness: 50, learningAptitude: 55, warmth: 78 });
  1313 |       await page.goto('/?mode=world-life'); await importLife(page, session); await go(page, 'characters');
  1314 |       const win = characterWindow(page), o = observeSheetLife(session, null);
  1315 |       await expect(win).toHaveAttribute('data-character-id', 'player');
  1316 |       const title = (key: string) => key[0].toUpperCase() + key.slice(1);
  1317 |       const numbers = (values: Record<string, number>) => Object.entries(values).map(([k, v]) => `${title(k)} ${v}`).join(' · ');
  1318 |       for (const c of [o.player, ...o.npcs]) {
  1319 |         await selectPerson(page, c.id); await expectOneCharacterWindow(page); await selectArea(page, 'Description');
  1320 |         const panel = characterPanel(page), identity = panel.locator('[data-character-identity]');
  1321 |         await expect(win.getByTestId(`profile-${c.id}-short`)).toHaveText(c.shortDescription);
  1322 |         await expect(win.getByTestId(`profile-${c.id}-long`)).toHaveText(c.longDescription);
  1323 |         await expect(identity.locator('dt')).toHaveText([...c.profileRows.map(r => r.label), ...c.traits.map(t => t.name)]);
  1324 |         await expect(identity.locator('dd')).toHaveText([...c.profileRows.map(r => r.value), ...c.traits.map(t => t.summary)]);
  1325 |         await expect(panel.locator('details details')).toHaveCount(0);
  1326 |         await expect(panel.locator('details[open]')).toHaveCount(0);
  1327 |         for (const disclosure of await panel.locator('details').all()) await disclosure.locator('summary').click();
  1328 |         const emotions = Object.fromEntries(Object.entries(c.stats.emotions).filter(([key]) => !('occupation' in c) || key !== 'stress'));
  1329 |         for (const [label, values] of [['Needs', c.stats.needs], ['Emotions', emotions]] as const) await expect(panel.getByText(`${label}: ${numbers(values)}`, { exact: true })).toBeVisible();
  1330 |         if (c.adult) {
  1331 |           await expect(panel.getByText(`Intimacy Knowledge: ${c.adult.intimacyKnowledge ?? 'Not recorded'}`, { exact: true })).toBeVisible();
  1332 |           await expect(panel.getByText(`Intimate history: ${c.adult.intimateHistory}`, { exact: true })).toBeVisible();
  1333 |         }
  1334 |         if ('occupation' in c) {
  1335 |           await expect(panel.getByText(/^Health \d/)).toHaveCount(0);
  1336 |           await expect(panel.getByText(/^Age /)).toHaveText(`Age ${c.age} · ${npcAgeTitle(c.age)} · Background: ${c.occupation} · ${c.socialClass} · ${c.legalStatus.replace('_', ' ')}`);
  1337 |         } else {
  1338 |           await expect(panel.getByText(`Health ${c.stats.health}`, { exact: true })).toBeVisible();
  1339 |           await expect(panel.getByText(`Skills: ${numbers(c.stats.skills)}`, { exact: true })).toBeVisible();
  1340 |           await expect(panel.getByText('No memories yet.', { exact: true })).toBeVisible();
  1341 |         }
  1342 |         expect(await page.content()).not.toContain('63 / 47 / 169');
  1343 |         if (c.id === BROWSER_NPC_IDS[1]) {
  1344 |           expect(await panel.evaluate(el => el.outerHTML)).not.toMatch(/\b(?:63|47|169)\b/);
  1345 |           await expect(panel.getByText(/Intimate history: (Some|None)/)).toHaveCount(0);
  1346 |         }
  1347 |         if ('occupation' in c) {
  1348 |           const skills = await selectNpcSheetTab(page, 'Skills');
  1349 |           await expect(skills.locator('dt')).toHaveText(Object.keys(c.stats.skills).map(title));
  1350 |           await expect(skills.locator('dd')).toHaveText(Object.values(c.stats.skills).map(String));
  1351 |           const history = await selectNpcSheetTab(page, 'History');
  1352 |           await expect(history.getByText('No events recorded.', { exact: true })).toBeVisible();
  1353 |         }
  1354 |         await selectArea(page, 'Relations');
  1355 |         if (c.relationship) {
  1356 |           await expect(panel.locator('dt')).toHaveText(Object.keys(c.relationship).map(title));
  1357 |           await expect(panel.locator('dd')).toHaveText(Object.values(c.relationship).map(String));
  1358 |         } else await expect(panel).toHaveText('Your own relationships are not tracked yet. Open a person to see how they regard you.');
  1359 |         await selectArea(page, 'Inventory');
  1360 |         const equipment = panel.getByRole('region', { name: 'Equipment', exact: true });
  1361 |         await expect(equipment).toBeVisible();
  1362 |         await expect(equipment.locator('[data-item-slot]')).toHaveCount(c.id === 'player' ? 8 : 11);
  1363 |         await expect(equipment.locator('[data-item-slot][data-locked="true"]')).toHaveCount(c.id === 'player' ? 0 : 3);
  1364 |         await expect(equipment.getByRole('group', { name: 'Inventory filters', exact: true }).getByRole('button')).toHaveText(['All', 'Player', 'NPC', 'This slot', 'Equipment', 'Accessory', 'Outfit']);
  1365 |         await selectPerson(page, c.id === 'player' ? BROWSER_NPC_IDS[0] : 'player');
  1366 |         await selectPerson(page, c.id); await expect(win.getByRole('tab', { name: 'Inventory', exact: true })).toHaveAttribute('aria-selected', 'true');
  1367 |         await selectArea(page, 'Description'); await expect(panel.locator('details[open]')).toHaveCount(0);
  1368 |       }
  1369 |     });
  1370 | 
  1371 |     test('F4 session reset and atomic failures', async ({ page }) => {
  1372 |       test.setTimeout(120000);
  1373 |       await seedDiagnosticHistory(page);
  1374 |       const foreign = { 'haven.tile-trial.checkpoint.v1': 'tile sentinel', 'haven.tile-population.checkpoint.v1': 'population sentinel', 'haven.world-session.checkpoint.v1': 'world sentinel', 'haven.world-npc-session.checkpoint.v1': 'npc sentinel' };
  1375 |       await page.addInitScript(values => { for (const [k, v] of Object.entries(values)) localStorage.setItem(k, v); }, foreign);
  1376 |       const saved = await prepareLoadIntent(page), text = encodedLife(saved);
  1377 |       const slot = await storedSaveText(page);
  1378 |       for (const payload of ['{', 'x'.repeat(1024 * 1024 + 1)]) {
  1379 |         const before = await lifeUiSnapshot(page); await putFile(page, payload);
  1380 |         await expect(page.getByTestId('life-shell').locator('[data-life-error][role="alert"]')).toBeVisible();
  1381 |         await expectCheckpointRejectionPreservesUi(page, before, saved.city.world.week);
  1382 |         expect(await storedSaveText(page)).toBe(slot);
  1383 |       }
  1384 |       await delayReads(page);
  1385 |       try {
  1386 |         await putFile(page, text); await putFile(page, text, 'newer.json'); await releaseRead(page, 1, '{');
  1387 |         const before = await lifeUiSnapshot(page); await releaseRead(page, 0, text);
  1388 |         expect(await lifeUiSnapshot(page)).toEqual(before);
  1389 |       } finally { await restoreReads(page); }
  1390 |       const failure = await page.getByTestId('life-shell').locator('[data-life-error][role="alert"]').textContent();
  1391 |       for (const dest of ['city', 'characters', 'reports'] as const) {
  1392 |         await go(page, dest); await expect(page.getByTestId('life-shell').locator('[data-life-error][role="alert"]')).toHaveText(failure!);
  1393 |       }
  1394 |       await go(page, 'session'); await page.getByRole('button', { name: 'Continue locally', exact: true }).click();
  1395 |       await expect(page.locator('[data-life-view="city"]')).toBeVisible();
  1396 |       await expect(workersInput(page)).toHaveValue('2');
  1397 |       await expect(page.locator('#life-assign-error,#trial-management-error,#trial-workers-error')).toHaveCount(0);
  1398 |       await expect(page.getByText(/^Unapplied changes/)).toHaveCount(0);
  1399 |       await go(page, 'reports'); await expect(reportRegion(page).getByText('No resolved week yet', { exact: true })).toBeVisible();
```