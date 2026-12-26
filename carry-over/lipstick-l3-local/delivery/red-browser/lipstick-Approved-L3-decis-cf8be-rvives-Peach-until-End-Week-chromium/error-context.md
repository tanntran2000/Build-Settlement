# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lipstick.spec.ts >> Approved L3 decisions at 1280px >> L3_E08 a cherry scene smear survives Peach until End Week
- Location: tests\e2e\lipstick.spec.ts:157:3

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ })

```

# Page snapshot

```yaml
- main [ref=e3]:
  - complementary "Life status and navigation" [ref=e4]:
    - navigation "Main" [ref=e5]:
      - generic [ref=e6]:
        - heading "Character Life" [level=1] [ref=e7]
        - paragraph [ref=e8]: Week 2 · Year 1 · Planning
        - button "Actions 5/5" [ref=e10] [cursor=pointer]
        - paragraph [ref=e11]: Health 100 / 100 · Regen +1/week
        - generic [ref=e12]:
          - generic [ref=e13]: Gold 1,000
          - generic [ref=e14]: Money 100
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
        - button "You · Leader of Haven" [ref=e34] [cursor=pointer]
        - button "Rhea · Unassigned" [pressed] [ref=e36] [cursor=pointer]
      - region "Character window" [ref=e37]:
        - generic [ref=e38]:
          - heading "Rhea" [level=3] [ref=e39]
          - paragraph [ref=e40]: Unassigned
          - button "Previous" [ref=e41] [cursor=pointer]
          - button "Next" [disabled] [ref=e42]
        - generic [ref=e43]:
          - group "Full-body character display" [ref=e44]:
            - paragraph [ref=e45]: Character artwork unavailable.
          - tablist "Rhea profile" [ref=e46]:
            - tab "Description" [active] [selected] [ref=e47] [cursor=pointer]
            - tab "Inventory" [ref=e48] [cursor=pointer]
            - tab "Work" [ref=e49] [cursor=pointer]
            - tab "Relations" [ref=e50] [cursor=pointer]
          - tabpanel "Description" [ref=e51]:
            - generic [ref=e52]:
              - tablist "NPC sheet" [ref=e53]:
                - tab "Profile" [selected] [ref=e54] [cursor=pointer]
                - tab "Skills" [ref=e55] [cursor=pointer]
                - tab "18+" [ref=e56] [cursor=pointer]
                - tab "Relationship" [ref=e57] [cursor=pointer]
                - tab "Body" [ref=e58] [cursor=pointer]
                - tab "History" [ref=e59] [cursor=pointer]
              - tabpanel "Profile" [ref=e60]:
                - generic [ref=e61]:
                  - generic [ref=e62]:
                    - term [ref=e63]: Life origin
                    - definition [ref=e64]: Frontier
                  - generic [ref=e65]:
                    - term [ref=e66]: Hobbies
                    - definition [ref=e67]: Gardening · Board Games
                  - generic [ref=e68]:
                    - term [ref=e69]: Affection
                    - definition [ref=e70]: "80"
                  - generic [ref=e71]:
                    - term [ref=e72]: Jealousy
                    - definition [ref=e73]: 0 · Low
                  - generic [ref=e74]:
                    - term [ref=e75]: Status
                    - definition [ref=e76]: Servant
                  - generic [ref=e77]:
                    - term [ref=e78]: Home
                    - definition [ref=e79]: Retainers' Hall (estate-2)
                  - generic [ref=e80]:
                    - term [ref=e81]: Weeks left
                    - definition [ref=e82]: "100"
                  - generic [ref=e83]:
                    - term [ref=e84]: Weekly wage
                    - definition [ref=e85]: 1 Gold
                  - generic [ref=e86]:
                    - term [ref=e87]: Obedience
                    - definition [ref=e88]: 40 · Willful lover
                  - generic [ref=e89]:
                    - term [ref=e90]: Preference
                    - definition [ref=e91]: Privacy · 0
                  - generic [ref=e92]:
                    - term [ref=e93]: Flaw
                    - definition [ref=e94]: Impatient · 0
                - paragraph [ref=e95]: "Weeks without your attention: 0"
                - region "Bonds for Rhea" [ref=e96]:
                  - paragraph [ref=e97]: "Bond arc: Retainer — Not started (0/5) · Road: None"
                  - paragraph [ref=e98]: "Next: familiarity 20; 1 more week"
                  - heading "Bonds" [level=4] [ref=e99]
                  - paragraph [ref=e100]: No bonds yet.
                - region "Appearance" [ref=e101]:
                  - heading "Figure" [level=4] [ref=e102]
                  - paragraph [ref=e103]: She has a heavy-set build and is of average height, with a small bust and narrow hips.
                  - heading "Face" [level=4] [ref=e104]
                  - paragraph [ref=e105]: Her oval face has a strong jaw. Her eyes are amber.
                  - heading "Hair and skin" [level=4] [ref=e106]
                  - paragraph [ref=e107]: She has porcelain skin. Her short wavy black hair is worn tied back.
                  - heading "Outfit" [level=4] [ref=e108]
                  - paragraph [ref=e109]: She wears rags. The cloth is thin and has been mended often.
                  - heading "Scent" [level=4] [ref=e110]
                  - paragraph [ref=e111]: Something in her scent makes people turn their heads.
                - paragraph [ref=e112]:
                  - strong [ref=e113]: Rhea · 34 · Worker from Northreach · average height, heavy-set · porcelain skin · short wavy black hair · amber eyes · attractive · steady learner · friendly
                - paragraph [ref=e114]: Rhea, 34, grew up on the frontier in Northreach. She is of average height with a heavy-set build, porcelain skin and short wavy black hair tied back. Her oval face has a strong jaw; she wears rags. She is attractive, a steady learner and friendly toward most people. Trained as a worker, she currently holds no post.
                - heading "Identity and appearance" [level=4] [ref=e115]
                - paragraph [ref=e116]: "Age 34 · Mature · Background: worker · common · contract bound"
                - generic [ref=e117]:
                  - generic [ref=e118]:
                    - term [ref=e119]: Name
                    - definition [ref=e120]: Rhea
                  - generic [ref=e121]:
                    - term [ref=e122]: Age
                    - definition [ref=e123]: "34"
                  - generic [ref=e124]:
                    - term [ref=e125]: Profession
                    - definition [ref=e126]: Worker
                  - generic [ref=e127]:
                    - term [ref=e128]: Current post
                    - definition [ref=e129]: None
                  - generic [ref=e130]:
                    - term [ref=e131]: Birthplace
                    - definition [ref=e132]: Kestrel Ford
                  - generic [ref=e133]:
                    - term [ref=e134]: Origin
                    - definition [ref=e135]: Northreach (frontier)
                  - generic [ref=e136]:
                    - term [ref=e137]: Current location
                    - definition [ref=e138]: Haven
                  - generic [ref=e139]:
                    - term [ref=e140]: Height
                    - definition [ref=e141]: 162 cm
                  - generic [ref=e142]:
                    - term [ref=e143]: Weight
                    - definition [ref=e144]: 89 kg
                  - generic [ref=e145]:
                    - term [ref=e146]: Build
                    - definition [ref=e147]: heavy-set
                  - generic [ref=e148]:
                    - term [ref=e149]: Skin
                    - definition [ref=e150]: porcelain
                  - generic [ref=e151]:
                    - term [ref=e152]: Hair
                    - definition [ref=e153]: short wavy black, tied back
                  - generic [ref=e154]:
                    - term [ref=e155]: Eyes
                    - definition [ref=e156]: amber
                  - generic [ref=e157]:
                    - term [ref=e158]: Face
                    - definition [ref=e159]: oval, strong jaw
                  - generic [ref=e160]:
                    - term [ref=e161]: Measurements
                    - definition [ref=e162]: Unknown
                  - generic [ref=e163]:
                    - term [ref=e164]: Attractiveness
                    - definition [ref=e165]: 62 (attractive)
                  - generic [ref=e166]:
                    - term [ref=e167]: Learning Aptitude
                    - definition [ref=e168]: 33 (steady learner)
                  - generic [ref=e169]:
                    - term [ref=e170]: Warmth
                    - definition [ref=e171]: 61 (friendly)
                  - generic [ref=e172]:
                    - term [ref=e173]: Steady Hands
                    - definition [ref=e174]: "Calm, precise hands. Intended: better medical work. (effect not active yet)"
                - group [ref=e175]:
                  - generic "Attributes" [ref=e176] [cursor=pointer]
                - group [ref=e177]:
                  - generic "Private (adult)" [ref=e178] [cursor=pointer]
              - region "Actions for Rhea" [ref=e179]:
                - heading "Actions" [level=4] [ref=e180]
                - paragraph [ref=e181]: Actions 5/5
                - generic [ref=e182]:
                  - generic [ref=e183]: Date venue
                  - combobox "Date venue" [ref=e184]:
                    - option "Tavern" [selected]
                  - paragraph [ref=e185]: A built Brothel is required for a Date.
                - generic [ref=e186]:
                  - generic [ref=e187]:
                    - button "Talk (1 action)" [disabled] [ref=e188]
                    - paragraph [ref=e189]: Answer the scene with her first.
                  - generic [ref=e190]:
                    - button "Gift (1 action)" [disabled] [ref=e191]
                    - paragraph [ref=e192]: Answer the scene with her first.
                  - generic [ref=e193]:
                    - button "Date (1 action)" [disabled] [ref=e194]
                    - paragraph [ref=e195]: Answer the scene with her first.
                    - paragraph [ref=e196]: Unlikely
                    - list [ref=e197]:
                      - listitem [ref=e198]: affection
                      - listitem [ref=e199]: resentment
                      - listitem [ref=e200]: attraction
                  - generic [ref=e201]:
                    - button "Intimacy (1 action)" [disabled] [ref=e202]
                    - paragraph [ref=e203]: Answer the scene with her first.
                    - paragraph [ref=e204]: Unlikely
                    - list [ref=e205]:
                      - listitem [ref=e206]: affection
                      - listitem [ref=e207]: resentment
                      - listitem [ref=e208]: attraction
                  - generic [ref=e209]:
                    - button "Praise (1 action)" [disabled] [ref=e210]
                    - paragraph [ref=e211]: Answer the scene with her first.
                  - generic [ref=e212]:
                    - button "Discipline (1 action)" [disabled] [ref=e213]
                    - paragraph [ref=e214]: Answer the scene with her first.
                  - generic [ref=e215]:
                    - button "Order rest (1 action)" [disabled] [ref=e216]
                    - paragraph [ref=e217]: Answer the scene with her first.
```

# Test source

```ts
  60  |     await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  61  |     await expect(card).toBeVisible(); await expect(heading).not.toBeFocused();
  62  |     await expect(card.getByRole('button')).toHaveCount(3); await expect(card.getByRole('img')).toHaveCount(0); await expect(card.locator('.frame')).toBeEmpty();
  63  |     const ask = card.getByRole('button', { name: 'Ask her: 100 % that she tells the truth', exact: true }); await expect(ask).toBeVisible();
  64  |     await page.keyboard.press('Escape'); await expect(card).toBeVisible();
  65  |     await expect(page.getByRole('button', { name: 'Talk (1 action)', exact: true })).toHaveAccessibleDescription('Answer the scene with her first.');
  66  |     if (width === 1280 || width === 375) await card.screenshot({ path: info.outputPath('scene-open-' + width + '.png') });
  67  |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  68  |     if (width === 375) await ask.tap(); else await keyActivate(page, ask);
  69  |     const result = card.locator('[data-scene-result]'); await expect(result).toBeFocused(); await expect(result).toContainText('She tells you the truth. It was a stranger.');
  70  |     await expect(card.getByRole('button')).toHaveCount(0);
  71  |     if (width === 1280) await card.screenshot({ path: info.outputPath('scene-answered-1280.png') });
  72  |     const answered = await exportLife(page); await page.getByRole('button', { name: 'Save locally', exact: true }).click(); await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible(); await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  73  |     await expect(card).toContainText('She tells you the truth. It was a stranger.'); await expect(heading).not.toBeFocused();
  74  |     expect(await exportLife(page)).toStrictEqual(answered);
  75  |   });
  76  |   test('L3_E03 Follow is disabled with its exact reason for refusal or no action point', async ({ page }) => {
  77  |     for (const refusal of [false, true]) {
  78  |       const s = sceneFixture(), n = s.npcs[0];
  79  |       s.player.actions.entries = Array.from({ length: refusal ? 1 : 5 }, (_, seq) => ({ seq, npcId: n.character.id, action: refusal ? 'date' as const : 'talk' as const, outcome: refusal ? 'refused' as const : 'done' as const }));
  80  |       if (refusal) s.player.actions.pending = { seq: 0, npcId: n.character.id, action: 'date', part: null, venue: 'tavern' };
  81  |       await openNtr(page, ntrCodec(s)); const card = page.getByRole('region', { name: 'Clue scene', exact: true }), follow = card.getByRole('button', { name: /^Follow in secret/ });
  82  |       await expect(follow).toHaveAttribute('aria-disabled', 'true'); await expect(follow).toHaveAccessibleDescription(refusal ? 'Answer the pending refusal first.' : 'No action points remain this week.');
  83  |       await keyActivate(page, follow); await expect(card.getByRole('button')).toHaveCount(3);
  84  |       await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
  85  |       await expect(card).toContainText('You say nothing. She waits a moment, then takes your arm.');
  86  |     }
  87  |   });
  88  | });
  89  | 
  90  | for (const width of [1280, 375]) test.describe('Live scene focus at ' + width + 'px', () => {
  91  |   test.use({ viewport: { width, height: 900 } });
  92  |   for (const action of ['talk', 'gift', 'orderRest', 'date'] as const) test('L3_E04 ' + action + ' moves focus to the new scene heading', async ({ page }) => {
  93  |     const s = action === 'date' ? ntrDateFixture() : fixture(), n = s.npcs[0], items = s.city.society!.items;
  94  |     n.ntr.lastSceneWeek = null; n.ntr.discovered = []; n.ntr.lanes[0].live = 75;
  95  |     if (action !== 'date') n.ntr.doorstep = { week: s.city.world.week - 1, laneId: 'strangers', colour: 'cherry' };
  96  |     const gift = { id: items.nextItemId++, defId: 'common-ring' }; items.inventory = [gift]; items.storage = [];
  97  |     if (action === 'orderRest') { s.city.tiles.find(t => t.id === 'field-1')!.building = { typeId: 'farm', level: 1, workers: 0, enabled: true }; n.postTileId = 'field-1'; }
  98  |     const fields = { npcId: n.character.id, action, ...(action === 'gift' ? { itemId: gift.id } : {}), ...(action === 'date' ? { venue: 'tavern' } : {}) };
  99  |     let found = false;
  100 |     for (let seed = 0; seed < 1000; seed++) { s.city.world.worldMetadata.worldSeed = seed; const r = executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, ...fields }); if (r.success && r.next.player.scene) { found = true; break; } }
  101 |     expect(found, 'fixture has a real L2 scene trigger').toBe(true);
  102 |     await openNtr(page, ntrCodec(s));
  103 |     await keyActivate(page, page.locator('[data-npc-action="' + action + '"]'));
  104 |     if (action === 'gift') await keyActivate(page, page.getByRole('button', { name: 'Give gift (1 action)', exact: true }));
  105 |     const card = page.getByRole('region', { name: 'Clue scene', exact: true });
  106 |     await expect(card.getByRole('heading')).toBeFocused();
  107 |     await page.keyboard.press('Escape'); await expect(card).toBeVisible();
  108 |     await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
  109 |   });
  110 | });
  111 | 
  112 | for (const width of [1280, 375]) test('L3_E05 another page keeps End Week available at ' + width + 'px', async ({ page }) => {
  113 |   await page.setViewportSize({ width, height: 900 }); const s = await openNtr(page, sceneFixture());
  114 |   await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  115 |   await expect(page.getByRole('region', { name: 'Clue scene', exact: true })).toHaveCount(0);
  116 |   await expect(page.getByTestId('character-' + s.npcs[0].character.id)).toHaveText(s.npcs[0].character.name + ' · Unassigned');
  117 |   await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
  118 |   await keyActivate(page, page.getByTestId('life-end-week'));
  119 |   await expect(page.locator('[data-life-view="reports"]')).toBeVisible();
  120 |   await expect(page.locator('[data-life-view="reports"]')).toContainText('You never asked ' + s.npcs[0].character.name + ' about the man. She noticed.');
  121 | });
  122 | 
  123 | test('L3_E06 moving her home preserves the scene refusal and the checkpoint', async ({ page }) => {
  124 |   const s = await openNtr(page, sceneFixture()), n = s.npcs[0]; await go(page, 'city');
  125 |   await page.getByRole('button', { name: 'Select estate-2', exact: true }).click();
  126 |   await page.getByLabel('Destination for ' + n.character.name, { exact: true }).selectOption('house-5');
  127 |   await page.getByRole('button', { name: 'Move', exact: true }).click();
  128 |   await expect(page.locator('#trial-management-error')).toHaveText(core.SCENE_OPEN.message);
  129 |   await expect(page.locator('#trial-management-error')).toBeVisible();
  130 |   expect(await exportLife(page)).toStrictEqual(s);
  131 | });
  132 | 
  133 | for (const width of [1280, 375]) test.describe('Approved L3 decisions at ' + width + 'px', () => {
  134 |   test.use({ viewport: { width, height: 900 } });
  135 |   test('L3_E07 the unanswered reminder describes End Week on every page and survives reload', async ({ page }, info) => {
  136 |     const s = await openNtr(page, sceneFixture()), n = s.npcs[0];
  137 |     const line = 'A scene with ' + n.character.name + ' is unanswered. End Week counts as saying nothing.';
  138 |     const reminder = page.getByText(line, { exact: true }), end = page.getByTestId('life-end-week');
  139 |     await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
  140 |     await expect(end).toHaveAttribute('aria-disabled', 'false'); await expect(end).toBeEnabled();
  141 |     await expect(end.locator('..')).toContainText(line);
  142 |     await end.locator('..').screenshot({ path: info.outputPath('end-week-reminder-' + width + '.png') });
  143 |     await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  144 |     await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
  145 |     await go(page, 'session'); await page.getByRole('button', { name: 'Save locally', exact: true }).click();
  146 |     await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible();
  147 |     await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click();
  148 |     await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
  149 |     await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  150 |     await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  151 |     await expect(reminder).toHaveCount(0); await expect(end).not.toHaveAttribute('aria-describedby');
  152 |     await openNtr(page, sceneFixture()); await end.click();
  153 |     await expect(page.locator('[data-life-view="reports"]')).toBeVisible(); await expect(reminder).toHaveCount(0);
  154 |     await openNtr(page, fixture()); await expect(reminder).toHaveCount(0); await expect(end).not.toHaveAttribute('aria-describedby');
  155 |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  156 |   });
  157 |   test('L3_E08 a cherry scene smear survives Peach until End Week', async ({ page }) => {
  158 |     const initial = sceneFixture(); initial.player.scene!.lips = 'smeared';
  159 |     const s = await openNtr(page, ntrCodec(initial)), n = s.npcs[0];
> 160 |     await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
      |                                                                                                                       ^ Error: locator.click: Test timeout of 60000ms exceeded.
  161 |     const gift = page.getByRole('region', { name: 'Potions and books for ' + n.character.name, exact: true });
  162 |     await gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true }).click();
  163 |     await expect(page.getByTestId('npc-sheet')).toContainText('Peach lipstick · 4 weeks left');
  164 |     await openBody(page); await bodyDot(page, 'Mouth').click();
  165 |     await expect(bodyCard(page, 'Mouth')).toContainText('Smeared cherry lipstick');
  166 |     await expect(bodyCard(page, 'Mouth')).not.toContainText('Smeared peach lipstick');
  167 |     await page.getByTestId('life-end-week').click();
  168 |     await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  169 |     await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  170 |     await openBody(page); await bodyDot(page, 'Mouth').click();
  171 |     await expect(bodyCard(page, 'Mouth')).not.toContainText('Smeared');
  172 |   });
  173 | });
  174 | 
```