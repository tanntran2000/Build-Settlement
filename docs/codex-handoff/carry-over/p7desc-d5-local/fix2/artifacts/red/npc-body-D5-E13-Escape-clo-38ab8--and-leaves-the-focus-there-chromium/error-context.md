# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-body.spec.ts >> D5_E13 Escape closes the card when the focus is outside the map, and leaves the focus there
- Location: tests\e2e\npc-body.spec.ts:142:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tabpanel', { name: 'Body', exact: true }).getByRole('article')
Expected: 0
Received: 1
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tabpanel', { name: 'Body', exact: true }).getByRole('article') with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tabpanel', { name: 'Body', exact: true }).getByRole('article')
    14 × locator resolved to 1 element
       - unexpected value "1"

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
          - generic [ref=e14]: Money 10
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
            - tab "Description" [selected] [ref=e47] [cursor=pointer]
            - tab "Inventory" [ref=e48] [cursor=pointer]
            - tab "Work" [ref=e49] [cursor=pointer]
            - tab "Relations" [ref=e50] [cursor=pointer]
          - tabpanel "Description" [ref=e51]:
            - generic [ref=e52]:
              - tablist "NPC sheet" [ref=e53]:
                - tab "Profile" [ref=e54] [cursor=pointer]
                - tab "Skills" [ref=e55] [cursor=pointer]
                - tab "18+" [ref=e56] [cursor=pointer]
                - tab "Relationship" [ref=e57] [cursor=pointer]
                - tab "Body" [active] [selected] [ref=e58] [cursor=pointer]
                - tab "History" [ref=e59] [cursor=pointer]
              - tabpanel "Body" [ref=e60]:
                - region "Body of Rhea" [ref=e61]:
                  - paragraph [ref=e62]: "Scent: Alluring"
                  - generic [ref=e63]:
                    - group "Body map" [ref=e64]:
                      - img "Full body image slot" [ref=e65]
                      - 'button "Mouth: Worn, level 4" [ref=e66] [cursor=pointer]':
                        - generic [ref=e68]: "4"
                      - button "Armpit" [ref=e69] [cursor=pointer]
                      - 'button "Breast: Fresh, level 1, marked" [ref=e71] [cursor=pointer]':
                        - generic [ref=e73]: "1"
                      - button "Belly" [ref=e74] [cursor=pointer]
                      - 'button "Hand: Normal, level 2" [expanded] [ref=e76] [cursor=pointer]':
                        - generic [ref=e78]: "2"
                      - 'button "Ass: Faded, level 3" [ref=e79] [cursor=pointer]':
                        - generic [ref=e81]: "3"
                      - 'button "Vagina: Fresh, level 1" [ref=e82] [cursor=pointer]':
                        - generic [ref=e84]: "1"
                      - button "Leg" [ref=e85] [cursor=pointer]
                    - article "Hand card" [ref=e87]:
                      - heading "Hand" [level=4] [ref=e88]
                      - img "Hand image slot" [ref=e89]: No image
                      - paragraph [ref=e90]: Normal · Wear 30 / 100
                      - paragraph [ref=e91]: Her hands show light use that rest will clear.
                      - paragraph [ref=e92]: Select the mark to keep this card open.
              - region "Actions for Rhea" [ref=e93]:
                - heading "Actions" [level=4] [ref=e94]
                - paragraph [ref=e95]: Actions 5/5
                - generic [ref=e96]:
                  - generic [ref=e97]: Date venue
                  - combobox "Date venue" [ref=e98]:
                    - option "Tavern" [selected]
                  - paragraph [ref=e99]: A built Brothel is required for a Date.
                - generic [ref=e100]:
                  - button "Talk (1 action)" [ref=e102] [cursor=pointer]
                  - generic [ref=e103]:
                    - button "Gift (1 action)" [disabled] [ref=e104]
                    - paragraph [ref=e105]: Select an item in storage.
                  - generic [ref=e106]:
                    - button "Date (1 action)" [disabled] [ref=e107]
                    - paragraph [ref=e108]: An operating Tavern is required for a Date.
                    - paragraph [ref=e109]: Unlikely
                    - list [ref=e110]:
                      - listitem [ref=e111]: affection
                      - listitem [ref=e112]: resentment
                      - listitem [ref=e113]: attraction
                  - generic [ref=e114]:
                    - button "Intimacy (1 action)" [ref=e115] [cursor=pointer]
                    - paragraph [ref=e116]: Unlikely
                    - list [ref=e117]:
                      - listitem [ref=e118]: affection
                      - listitem [ref=e119]: resentment
                      - listitem [ref=e120]: attraction
                  - button "Praise (1 action)" [ref=e122] [cursor=pointer]
                  - button "Discipline (1 action)" [ref=e124] [cursor=pointer]
                  - generic [ref=e125]:
                    - button "Order rest (1 action)" [disabled] [ref=e126]
                    - paragraph [ref=e127]: This NPC has no city post.
```

# Test source

```ts
  44  |       await expect(cards(page).getByRole('img', { name: name.startsWith('Vagina') ? 'Cover image slot' : name.split(':')[0] + ' image slot', exact: true })).toHaveText('No image');
  45  |       const level = /level (\d)/.exec(name)?.[1] ?? ''; await expect(dot).toHaveText(level);
  46  |       looks.set(level, await dot.locator('span').evaluate(node => { const css = getComputedStyle(node); return [css.borderRadius, css.transform, css.borderStyle, css.width].join(); }));
  47  |     }
  48  |     expect(looks.size).toBe(5); expect(new Set(looks.values()).size).toBe(5); await same(page, s);
  49  |   });
  50  |   test('D5_E03 Enter pins the card, and the details page returns to the map', async ({ page }) => {
  51  |     const s = await openNtr(page, fixture()); await openBody(page); await keyActivate(page, bodyDot(page, 'Vagina')); const card = bodyCard(page, 'Vagina');
  52  |     await expect(card).toBeFocused(); await expect(card.getByRole('img', { name: 'Cover image slot', exact: true })).toHaveText('No image'); await expect(card.getByRole('img')).toHaveCount(1);
  53  |     await page.keyboard.press('Escape'); await expect(bodyDot(page, 'Vagina')).toBeFocused(); await expect(cards(page)).toHaveCount(0);
  54  |     await keyActivate(page, bodyDot(page, 'Belly')); await expect(bodyCard(page, 'Belly').getByRole('button')).toHaveCount(0); await page.keyboard.press('Escape');
  55  |     const details = await bodyDetails(page, 'Mouth'); await expect(details.getByRole('button', { name: 'Back to map', exact: true })).toBeFocused(); await page.keyboard.press('Enter');
  56  |     await expect(bodyDot(page, 'Mouth')).toBeFocused(); await expect(cards(page)).toHaveCount(0); await same(page, s);
  57  |   });
  58  |   test('D5_E04 an ointment updates the open card and the last one leaves the list', async ({ page }, info) => {
  59  |     const s = await openNtr(page, fixture(state => hold(state, 'ointment-2'))), itemId = s.city.society!.items.consumables[0].id, npcId = s.npcs[0].character.id; await openBody(page);
  60  |     const card = bodyCard(page, 'Mouth'), use = card.getByRole('button', { name: 'Use Ointment II (1)', exact: true });
  61  |     await keyActivate(page, bodyDot(page, 'Mouth')); await tabTo(page, use); await ntrMetrics(page, ntrSheet(page), info); await page.keyboard.press('Enter');
  62  |     const next = ntrAct(s, 'APPLY_CARE', { itemId, npcId, part: 'mouth' }).next, { wear } = next.npcs[0].condition.parts.mouth; expect(wear).toBeLessThan(75);
  63  |     await expect(card).toContainText(`Wear ${wear} / 100`); await expect(card).toBeFocused(); await expect(use).toHaveCount(0); await expect(card).not.toContainText('permanent'); await same(page, next);
  64  |   });
  65  |   test('D5_E05 the Hospital without Herbs gives its reason and the other one operates', async ({ page }, info) => {
  66  |     const s = await openNtr(page, fixture(state => { hospitals(state, 'service-1', 'service-2'); state.city.society!.stocksMilli.herbs = 1000; })); await openBody(page); await keyActivate(page, bodyDot(page, 'Mouth'));
  67  |     const card = bodyCard(page, 'Mouth'), first = card.getByRole('button', { name: 'Surgery at service-1 · 20 Money', exact: true }), second = card.getByRole('button', { name: 'Surgery at service-2 · 20 Money', exact: true });
  68  |     await expect(second).toHaveAttribute('aria-disabled', 'true'); await expect(second).toHaveAccessibleDescription('Surgery failed: this Hospital is short of Herbs.'); await keyActivate(page, second); await ntrMetrics(page, ntrSheet(page), info);
  69  |     await expect(card).toContainText('Wear 80 / 100'); await expect(first).toHaveAttribute('aria-disabled', 'false'); await keyActivate(page, first); await expect(card).toContainText('Fresh · Wear 0 / 100');
  70  |     await expect(first).toHaveAccessibleDescription('She already had surgery this week.'); await same(page, ntrAct(s, 'SURGERY', { tileId: 'service-1', npcId: s.npcs[0].character.id, part: 'mouth' }).next);
  71  |   });
  72  |   test('D5_E06 perfume, missing clothes and the five sections about her', async ({ page }, info) => {
  73  |     const s = await openNtr(page, fixture((state, npc) => { hold(state, 'rose-perfume'); npc.condition.basics = { rags: false, bra: false, panties: false }; }));
  74  |     await expect(ntrSheet(page).getByRole('list', { name: 'Missing clothes', exact: true }).getByRole('listitem')).toHaveText(['Naked']);
  75  |     const looks = ntrSheet(page).getByRole('tabpanel', { name: 'Profile', exact: true }).getByRole('region', { name: 'Appearance', exact: true });
  76  |     await expect(looks.getByRole('heading')).toHaveText(['Figure', 'Face', 'Hair and skin', 'Outfit', 'Scent']); await expect(looks).toContainText('She wears nothing');
  77  |     await expect(characterPanel(page).locator('[data-testid$="-long"]')).toContainText('she wears nothing.');
  78  |     await openBody(page); const use = bodyPanel(page).getByRole('button', { name: 'Use Rose Perfume (1)', exact: true }); await tabTo(page, use); await ntrMetrics(page, ntrSheet(page), info); await page.keyboard.press('Enter');
  79  |     const next = ntrAct(s, 'APPLY_CARE', { itemId: s.city.society!.items.consumables[0].id, npcId: s.npcs[0].character.id, part: null }).next;
  80  |     await expect(bodyPanel(page).getByText(`(Rose perfume, through week ${next.npcs[0].condition.perfume!.untilWeek})`)).toBeFocused(); await expect(use).toHaveCount(0); await same(page, next);
  81  |   });
  82  |   test('D5_E10 every new map and care button has an unclipped keyboard focus ring with contrast at least 3', async ({ page }, info) => {
  83  |     const s = await openNtr(page, fixture(state => { hold(state, 'ointment-1', 'ointment-2', 'ointment-3', 'fresh-perfume', 'rose-perfume'); hospitals(state, 'service-1', 'service-2'); state.city.society!.stocksMilli.herbs = 1000; }));
  84  |     await openBody(page); const measured = [];
  85  |     const audit = async () => {
  86  |       await ntrMetrics(page, ntrSheet(page), info);
  87  |       const value = await page.evaluate(() => {
  88  |         const active = document.activeElement!, css = getComputedStyle(active), rect = active.getBoundingClientRect(), grow = parseFloat(css.outlineWidth) + parseFloat(css.outlineOffset);
  89  |         const rgb = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);
  90  |         const lum = (color: string) => rgb(color).slice(0, 3).map(c => c / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  91  |         let background = 'rgb(255,255,255)'; const clips: boolean[] = [];
  92  |         for (let node = active.parentElement; node; node = node.parentElement) {
  93  |           const style = getComputedStyle(node), bounds = node.getBoundingClientRect();
  94  |           if (background === 'rgb(255,255,255)' && rgb(style.backgroundColor)[3] !== 0) background = style.backgroundColor;
  95  |           if (/^(auto|scroll|overlay|hidden|clip)$/.test(style.overflowX)) clips.push(rect.left - grow >= bounds.left + node.clientLeft && rect.right + grow <= bounds.left + node.clientLeft + node.clientWidth);
  96  |           if (/^(auto|scroll|overlay|hidden|clip)$/.test(style.overflowY)) clips.push(rect.top - grow >= bounds.top + node.clientTop && rect.bottom + grow <= bounds.top + node.clientTop + node.clientHeight);
  97  |         }
  98  |         const light = [lum(css.outlineColor), lum(background)].sort((a, b) => b - a);
  99  |         return { label: active.getAttribute('aria-label') || active.textContent, contrast: (light[0] + 0.05) / (light[1] + 0.05), inside: clips.every(Boolean), top: rect.top - grow, bottom: rect.bottom + grow, height: innerHeight };
  100 |       });
  101 |       measured.push(value); expect(value.contrast).toBeGreaterThanOrEqual(3); expect(value.inside).toBe(true); expect(value.top).toBeGreaterThanOrEqual(0); expect(value.bottom).toBeLessThanOrEqual(value.height);
  102 |     };
  103 |     for (const name of DOTS) { await tabTo(page, bodyDot(page, name.split(':')[0])); await audit(); }
  104 |     await keyActivate(page, bodyDot(page, 'Mouth'));
  105 |     for (const button of await bodyPanel(page).getByRole('button').all()) { await tabTo(page, button); await audit(); }
  106 |     await info.attach('d5-all-controls-focus', { body: JSON.stringify(measured, null, 2), contentType: 'application/json' }); await same(page, s);
  107 |   });
  108 | });
  109 | 
  110 | test.describe('D5 Body map by touch', () => {
  111 |   test.use({ viewport: { width: 375, height: 812 }, hasTouch: true });
  112 |   test('D5_E07 a tap pins and a second tap releases at 375px', async ({ page }) => {
  113 |     const s = await openNtr(page, fixture()); await ntrSheet(page).getByRole('tab', { name: 'Body', exact: true }).tap();
  114 |     await bodyDot(page, 'Hand').tap(); await expect(bodyCard(page, 'Hand')).toBeFocused(); await bodyDot(page, 'Ass').tap(); await expect(cards(page)).toHaveCount(1); await expect(bodyCard(page, 'Ass')).toBeFocused();
  115 |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  116 |     await bodyDot(page, 'Ass').tap(); await expect(cards(page)).toHaveCount(0); await same(page, s);
  117 |   });
  118 | });
  119 | 
  120 | test('D5_E08 a save from ruleset 18 shows the Casual notice once, from the title and in the game', async ({ page }) => {
  121 |   const old = { name: 'v18.json', mimeType: 'application/json', buffer: readFileSync(new URL('../../packages/persistence/src/__tests__/fixtures/society-v18/life-5-weeks.json', import.meta.url)) };
  122 |   const status = page.locator('aside p[aria-atomic="true"]'), load = page.getByLabel('Import checkpoint', { exact: true });
  123 |   await page.goto('/?mode=world-life'); await load.setInputFiles(old); await expect(status).toHaveText(NOTICE);
  124 |   const upgraded = await exportLife(page); expect(upgraded.city.society!.rulesetId).toBe(core.SOCIETY_RULESET);
  125 |   await importLife(page, upgraded); await expect(status).not.toHaveText(NOTICE);
  126 |   await page.locator('#life-nav-session').click(); await load.setInputFiles(old); await expect(status).toHaveText(NOTICE);
  127 |   await page.goto('/?mode=world-life'); await importLife(page, upgraded); await expect(status).not.toHaveText(NOTICE);
  128 | });
  129 | test('D5_E09 an NPC in the window keeps her pinned card only for herself', async ({ page }) => {
  130 |   const s = await openNtr(page, fixture()); await openBody(page); await bodyDot(page, 'Mouth').click(); await expect(bodyCard(page, 'Mouth')).toBeVisible();
  131 |   await selectPerson(page, 'player'); await selectPerson(page, s.npcs[0].character.id); await selectArea(page, 'Description'); await ntrSheet(page).getByRole('tab', { name: 'Body', exact: true }).click();
  132 |   await expect(cards(page)).toHaveCount(0); await same(page, s);
  133 | });
  134 | test('D5_E11 the pointer and the focus keep their own preview, and the newer one shows', async ({ page }) => {
  135 |   const s = await openNtr(page, fixture()); await openBody(page); const away = () => bodyPanel(page).getByText('Scent: ').hover();
  136 |   const only = async (name: string) => { await expect(cards(page)).toHaveCount(1); await expect(bodyCard(page, name)).toBeVisible(); await expect(bodyDot(page, name)).toHaveAttribute('aria-expanded', 'true'); };
  137 |   await tabTo(page, bodyDot(page, 'Mouth')); await only('Mouth');
  138 |   await bodyDot(page, 'Hand').hover(); await only('Hand'); await away(); await expect(bodyDot(page, 'Mouth')).toBeFocused(); await only('Mouth');
  139 |   await bodyDot(page, 'Hand').hover(); await page.keyboard.press('Tab'); await expect(bodyDot(page, 'Armpit')).toBeFocused(); await only('Armpit'); await away(); await only('Armpit');
  140 |   await bodyDot(page, 'Hand').hover(); await only('Hand'); await page.keyboard.press('Escape'); await expect(cards(page)).toHaveCount(0); await away(); await expect(cards(page)).toHaveCount(0); await same(page, s);
  141 | });
  142 | test('D5_E13 Escape closes the card when the focus is outside the map, and leaves the focus there', async ({ page }) => {
  143 |   const s = await openNtr(page, fixture()); await openBody(page); const tab = ntrSheet(page).getByRole('tab', { name: 'Body', exact: true });
> 144 |   const none = async () => { await expect(cards(page)).toHaveCount(0); await expect(bodyPanel(page).locator('[data-region][aria-expanded="true"]')).toHaveCount(0); };
      |                                                        ^ Error: expect(locator).toHaveCount(expected) failed
  145 |   const closed = async () => { await page.keyboard.press('Escape'); await none(); await expect(tab).toBeFocused(); await bodyPanel(page).getByText('Scent: ').hover(); await none(); };
  146 |   await bodyDot(page, 'Hand').hover(); await expect(bodyCard(page, 'Hand')).toBeVisible(); await expect(tab).toBeFocused(); await closed();
  147 |   await tabTo(page, bodyDot(page, 'Mouth')); await bodyDot(page, 'Hand').hover(); await page.keyboard.press('Shift+Tab'); await expect(tab).toBeFocused(); await expect(bodyCard(page, 'Hand')).toBeVisible(); await closed();
  148 |   await keyActivate(page, bodyDot(page, 'Mouth')); await tabTo(page, tab); await expect(bodyCard(page, 'Mouth')).toBeVisible(); await closed();
  149 |   // A dialog in front takes its own Escape.
  150 |   await keyActivate(page, bodyDot(page, 'Mouth')); await page.getByRole('button', { name: 'Options', exact: true }).click(); const options = page.getByRole('dialog', { name: 'Options', exact: true });
  151 |   await expect(options).toBeVisible(); await page.keyboard.press('Escape'); await expect(options).toBeHidden(); await expect(bodyCard(page, 'Mouth')).toBeVisible(); await same(page, s);
  152 | });
  153 | test('D5_E12 the notice about an old save is not repeated in a window', async ({ page }) => {
  154 |   const old = { name: 'v18.json', mimeType: 'application/json', buffer: readFileSync(new URL('../../packages/persistence/src/__tests__/fixtures/society-v18/life-5-weeks.json', import.meta.url)) };
  155 |   await page.goto('/?mode=world-life'); await page.getByLabel('Import checkpoint', { exact: true }).setInputFiles(old); await expect(page.locator('aside p[aria-atomic="true"]')).toHaveText(NOTICE);
  156 |   await page.locator('#life-nav-information').click(); await expect(page.locator('#life-modal-status')).toHaveText(''); await expect(page.getByText(NOTICE)).toHaveCount(0);
  157 | });
  158 | 
```