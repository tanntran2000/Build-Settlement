# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: character-life-navigation-accessibility.spec.ts >> accessibility at 1280px >> life shell accessibility baseline
- Location: tests\e2e\character-life-navigation-accessibility.spec.ts:252:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "control boundary below 3: Actions 5/5",
+ ]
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
          - generic [ref=e13]: Gold 137.755
          - generic [ref=e14]: Money 0
        - button "End Week" [ref=e15] [cursor=pointer]
        - status [ref=e16]: Planning Week 2 · Year 1. Previous report retained.
        - button "Information" [ref=e17] [cursor=pointer]
      - generic [ref=e18]:
        - button "Player" [ref=e19] [cursor=pointer]
        - button "Population" [ref=e20] [cursor=pointer]
      - generic [ref=e21]:
        - button "Session" [ref=e22] [cursor=pointer]
        - button "Help" [ref=e23] [cursor=pointer]
        - button "Options" [ref=e24] [cursor=pointer]
        - button "Main menu" [ref=e25] [cursor=pointer]
  - generic [ref=e26]:
    - generic [ref=e27]:
      - heading "Report" [level=2] [ref=e28]
      - navigation "Views" [ref=e29]:
        - button "City" [ref=e30] [cursor=pointer]
        - button "Characters" [ref=e31] [cursor=pointer]
        - button "Report" [ref=e32] [cursor=pointer]
    - region "Report" [ref=e33]:
      - region "Weekly city report" [ref=e34]:
        - generic [ref=e35]:
          - generic [ref=e36]:
            - heading "Week 1 · Year 1 report" [level=2] [ref=e37]
            - paragraph [aria-hidden] [ref=e38]: To the Lord of Haven
          - generic [ref=e39]:
            - generic [ref=e40]: Food 100%
            - generic [ref=e41]: Goods 100%
            - generic [ref=e42]: Happiness +2
        - paragraph [ref=e43]: Previous report · Planning is active.
        - paragraph [ref=e44]: Planning Week 2 · Year 1.
        - generic [ref=e45]:
          - region "Your steward" [ref=e46]:
            - paragraph [ref=e47]: Your steward
            - generic [ref=e49]: News
            - heading "The treasury grew" [level=3] [ref=e50]
            - generic [ref=e51]:
              - generic [ref=e52]:
                - term [ref=e53]: Upkeep paid
                - definition [ref=e54]: −2
              - generic [ref=e55]:
                - term [ref=e56]: Household upkeep
                - definition [ref=e57]: 3 Gold paid
              - generic [ref=e58]:
                - term [ref=e59]: Mansion
                - definition [ref=e60]: Comfort 0 / 0 · Upkeep 2 Gold paid · Authority +0
              - generic [ref=e61]:
                - term [ref=e62]: Needs
                - definition [ref=e63]: Stress 20 → 19 · Arousal 0 → 0 · Lust 0 · Points 0 / 1 · Grace active
            - group [ref=e64]:
              - generic "Details" [ref=e65] [cursor=pointer]
              - region "Steward item details" [ref=e66]:
                - heading "Rewards" [level=4] [ref=e67]
                - table "Legendary rewards" [ref=e68]:
                  - caption [ref=e69]: Legendary rewards
                  - rowgroup [ref=e70]:
                    - row [ref=e71]:
                      - columnheader "Goal" [ref=e72]
                      - columnheader "Item" [ref=e73]
                  - rowgroup
                - paragraph [ref=e74]: No Legendary reward delivered this week.
                - table "Rewards waiting" [ref=e75]:
                  - caption [ref=e76]: Rewards waiting
                  - rowgroup [ref=e77]:
                    - row [ref=e78]:
                      - columnheader "Goal" [ref=e79]
                      - columnheader "Status" [ref=e80]
                  - rowgroup
                - paragraph [ref=e81]: No rewards waiting.
              - generic [ref=e82]:
                - heading "Gold and upkeep" [level=3] [ref=e83]
                - generic "Purse report" [ref=e84]:
                  - generic [ref=e85]:
                    - term [ref=e86]: Levy
                    - definition [ref=e87]: 0 Money · 0% · 0 of 0 Gold paid
                  - generic [ref=e88]:
                    - term [ref=e89]: Donation
                    - definition [ref=e90]: 0 Money · 0 Gold
                  - generic [ref=e91]:
                    - term [ref=e92]: Money after
                    - definition [ref=e93]: 0 Money
                - paragraph [ref=e94]: "Tax: 24 Gold. Upkeep covered: 2 Gold; unfunded: 0 Gold (no debt). Farm batch payment: 2 Gold; extra Farm upkeep: 0 Gold."
              - group [ref=e95]:
                - generic "How this is calculated" [ref=e96] [cursor=pointer]
                - paragraph [ref=e97]: Stock change is closing stock minus opening stock for this resolved week. It is not gross production or a forecast.
                - paragraph [ref=e98]: "TRIAL: each class eats and uses Goods separately; the Bound eat last. Missing Food, Goods or housing lowers that class's satisfaction and stops its arrivals. Each class supplies 1 WF per 10 residents; Elites do not work."
                - paragraph [ref=e99]: "Immigration target: 90. Useful worker slots: 10. Renewable Food: 4. Reason: no-capacity."
              - region "Laws" [ref=e100]:
                - heading "Laws" [level=3] [ref=e101]
                - paragraph [ref=e102]: No laws in force.
          - region "Quartermaster" [ref=e103]:
            - paragraph [ref=e104]: Quartermaster
            - generic [ref=e106]: News
            - heading "The stores are full" [level=3] [ref=e107]
            - generic [ref=e108]:
              - generic [ref=e109]:
                - term [ref=e110]: Item found
                - definition [ref=e111]: Masterwork necklace · inventory
              - generic [ref=e112]:
                - term [ref=e113]: Food eaten
                - definition [ref=e114]: 4 of 4
              - generic [ref=e115]:
                - term [ref=e116]: Goods served
                - definition [ref=e117]: 1.45 of 1.45
            - group [ref=e118]:
              - generic "Details" [ref=e119] [cursor=pointer]
              - region "Quartermaster item details" [ref=e120]:
                - heading "Items this week" [level=4] [ref=e121]
                - table "Materials this week" [ref=e122]:
                  - caption [ref=e123]: Materials this week
                  - rowgroup [ref=e124]:
                    - row [ref=e125]:
                      - columnheader "Plot" [ref=e126]
                      - columnheader "Material" [ref=e127]
                      - columnheader "Outcome" [ref=e128]
                  - rowgroup
                - paragraph [ref=e129]: No materials found.
                - table "Item found" [ref=e130]:
                  - caption [ref=e131]: Item found
                  - rowgroup [ref=e132]:
                    - row [ref=e133]:
                      - columnheader "Item" [ref=e134]
                      - columnheader "Outcome" [ref=e135]
                  - rowgroup [ref=e136]:
                    - row [ref=e137]:
                      - cell "Masterwork necklace" [ref=e138]
                      - cell "Inventory" [ref=e139]
                - table "Expired items" [ref=e140]:
                  - caption [ref=e141]: Expired items
                  - rowgroup [ref=e142]:
                    - row [ref=e143]:
                      - columnheader "Item" [ref=e144]
                  - rowgroup
                - paragraph [ref=e145]: No items expired.
                - group "Recovery this week" [ref=e146]:
                  - generic [ref=e147]:
                    - term [ref=e148]: Hospital operated
                    - definition [ref=e149]: "No"
                  - generic [ref=e150]:
                    - term [ref=e151]: Regeneration
                    - definition [ref=e152]: "+1"
              - generic [ref=e153]:
                - heading "Needs and services" [level=3] [ref=e154]
                - paragraph [ref=e155]: "Food consumed: 4 / 4 · 100%."
                - paragraph [ref=e156]: "Food unmet: 0."
                - paragraph [ref=e157]: "Goods service: 1.45 / 1.45 · 100%. Materials used once: 0 Wood, 0 Iron. Revenue: 2.755 Gold."
                - paragraph [ref=e158]: "Goods stock: opening 30 · produced 0 · distributed 1.45 · closing 28.55. Demand 1.45; unmet 0; capacity 2; limited by none."
                - paragraph [ref=e159]: "Goods unmet: 0."
              - region "Weekly stock ledger scroll area" [ref=e160]:
                - table "Weekly stock ledger" [ref=e161]:
                  - caption [ref=e162]: Weekly stock ledger
                  - rowgroup [ref=e163]:
                    - row [ref=e164]:
                      - columnheader "Stock" [ref=e165]
                      - columnheader "Before" [ref=e166]
                      - columnheader "Stock change" [ref=e167]
                      - columnheader "After" [ref=e168]
                  - rowgroup [ref=e169]:
                    - row [ref=e170]:
                      - rowheader "gold" [ref=e171]
                      - cell "120" [ref=e172]
                      - cell "17.755" [ref=e173]
                      - cell "137.755" [ref=e174]
                    - row [ref=e175]:
                      - rowheader "wheat" [ref=e176]
                      - cell "0" [ref=e177]
                      - cell "0" [ref=e178]
                      - cell "0" [ref=e179]
                    - row [ref=e180]:
                      - rowheader "food" [ref=e181]
                      - cell "40" [ref=e182]
                      - cell "0" [ref=e183]
                      - cell "40" [ref=e184]
                    - row [ref=e185]:
                      - rowheader "wood" [ref=e186]
                      - cell "8" [ref=e187]
                      - cell "0" [ref=e188]
                      - cell "8" [ref=e189]
                    - row [ref=e190]:
                      - rowheader "iron" [ref=e191]
                      - cell "4" [ref=e192]
                      - cell "0" [ref=e193]
                      - cell "4" [ref=e194]
              - group [ref=e195]:
                - generic "Building activity" [ref=e196] [cursor=pointer]
                - list [ref=e197]:
                  - listitem [ref=e198]: "field-1: Farm 2 batches; batch Gold credited against this Farm upkeep."
                  - listitem [ref=e199]: "plain-1: Food Processor 2 batches."
              - region "Outside report" [ref=e200]:
                - heading "Outside" [level=3] [ref=e201]
                - generic [ref=e202]:
                  - generic [ref=e203]:
                    - term [ref=e204]: wood produced
                    - definition [ref=e205]: "0"
                  - generic [ref=e206]:
                    - term [ref=e207]: iron produced
                    - definition [ref=e208]: "0"
                  - generic [ref=e209]:
                    - term [ref=e210]: stone produced
                    - definition [ref=e211]: "0"
                  - generic [ref=e212]:
                    - term [ref=e213]: wool produced
                    - definition [ref=e214]: "0"
                  - generic [ref=e215]:
                    - term [ref=e216]: herbs produced
                    - definition [ref=e217]: "0"
                  - generic [ref=e218]:
                    - term [ref=e219]: cloth produced
                    - definition [ref=e220]: "0"
                  - generic [ref=e221]:
                    - term [ref=e222]: stone stock before / after
                    - definition [ref=e223]: 0 / 0
                  - generic [ref=e224]:
                    - term [ref=e225]: wool stock before / after
                    - definition [ref=e226]: 0 / 0
                  - generic [ref=e227]:
                    - term [ref=e228]: cloth stock before / after
                    - definition [ref=e229]: 0 / 0
                  - generic [ref=e230]:
                    - term [ref=e231]: herbs stock before / after
                    - definition [ref=e232]: 0 / 0
          - region "Census clerk" [ref=e233]:
            - paragraph [ref=e234]: Census clerk
            - generic [ref=e236]: News
            - heading "The census is unchanged" [level=3] [ref=e237]
            - generic [ref=e238]:
              - generic [ref=e239]:
                - term [ref=e240]: Free residents
                - definition [ref=e241]: 80 → 82
              - generic [ref=e242]:
                - term [ref=e243]: Makers
                - definition [ref=e244]: 80 → 82
              - generic [ref=e245]:
                - term [ref=e246]: Luminaries
                - definition [ref=e247]: 80 → 82
              - generic [ref=e248]:
                - term [ref=e249]: Merchants
                - definition [ref=e250]: 80 → 82
            - group [ref=e251]:
              - generic "Details" [ref=e252] [cursor=pointer]
              - generic [ref=e253]:
                - heading "Population and happiness" [level=3] [ref=e254]
                - paragraph [ref=e255]: "Population: 100 → 100 · 0 arrivals · Available next week."
                - paragraph [ref=e256]: "Happiness: 80 → 82."
              - region "Society this week" [ref=e257]:
                - region "Classes this week scroll area" [ref=e258]:
                  - table "Classes this week" [ref=e259]:
                    - caption [ref=e260]: Classes this week
                    - rowgroup [ref=e261]:
                      - row [ref=e262]:
                        - columnheader "Class" [ref=e263]
                        - columnheader "Food" [ref=e264]
                        - columnheader "Goods" [ref=e265]
                        - columnheader "Luxury" [ref=e266]
                        - columnheader "Satisfaction" [ref=e267]
                        - columnheader "Arrivals" [ref=e268]
                        - columnheader "Trained" [ref=e269]
                        - columnheader "Enslaved" [ref=e270]
                    - rowgroup [ref=e271]:
                      - row [ref=e272]:
                        - rowheader "Free residents" [ref=e273]
                        - cell "100%" [ref=e274]
                        - cell "100%" [ref=e275]
                        - cell "—" [ref=e276]
                        - cell "80 → 82" [ref=e277]
                        - cell "0" [ref=e278]
                        - cell "0" [ref=e279]
                        - cell "0" [ref=e280]
                      - row [ref=e281]:
                        - rowheader "Makers" [ref=e282]
                        - cell "100%" [ref=e283]
                        - cell "100%" [ref=e284]
                        - cell "—" [ref=e285]
                        - cell "80 → 82" [ref=e286]
                        - cell "0" [ref=e287]
                        - cell "0" [ref=e288]
                        - cell "0" [ref=e289]
                      - row [ref=e290]:
                        - rowheader "Luminaries" [ref=e291]
                        - cell "100%" [ref=e292]
                        - cell "100%" [ref=e293]
                        - cell "—" [ref=e294]
                        - cell "80 → 82" [ref=e295]
                        - cell "0" [ref=e296]
                        - cell "0" [ref=e297]
                        - cell "0" [ref=e298]
                      - row [ref=e299]:
                        - rowheader "Merchants" [ref=e300]
                        - cell "100%" [ref=e301]
                        - cell "100%" [ref=e302]
                        - cell "—" [ref=e303]
                        - cell "80 → 82" [ref=e304]
                        - cell "0" [ref=e305]
                        - cell "0" [ref=e306]
                        - cell "0" [ref=e307]
                      - row [ref=e308]:
                        - rowheader "The Bound" [ref=e309]
                        - cell "100%" [ref=e310]
                        - cell "100%" [ref=e311]
                        - cell "—" [ref=e312]
                        - cell "80 → 80" [ref=e313]
                        - cell "0" [ref=e314]
                        - cell "0" [ref=e315]
                        - cell "0" [ref=e316]
                - list [ref=e317]:
                  - listitem [ref=e318]: Some Free residents had no work, so debt pressure rose.
                  - listitem [ref=e319]: Some Luminaries had no work, so debt pressure rose.
                  - listitem [ref=e320]: Some Merchants had no work, so debt pressure rose.
                - paragraph [ref=e321]: "Bound Desperation: 0 → 0"
                - paragraph [ref=e322]: "Luxury imported: 0. Training cost: 0 Gold."
          - region "Captain of the watch" [ref=e323]:
            - paragraph [ref=e324]: Captain of the watch
            - generic [ref=e326]: News
            - heading "The streets are quiet" [level=3] [ref=e327]
            - generic [ref=e328]:
              - generic [ref=e329]:
                - term [ref=e330]: Security
                - definition [ref=e331]: 30 → 25
              - generic [ref=e332]:
                - term [ref=e333]: Crime
                - definition [ref=e334]: 10 → 5
              - generic [ref=e335]:
                - term [ref=e336]: Authority
                - definition [ref=e337]: 50 → 47
              - term [ref=e339]: "Garrison: 0 soldiers, Security +0."
            - group [ref=e340]:
              - generic "Details" [ref=e341] [cursor=pointer]
              - region "Order" [ref=e342]:
                - heading "Order" [level=3] [ref=e343]
                - paragraph [ref=e344]: "Garrison: 0 soldiers, Security +0."
                - paragraph [ref=e345]: Security 30 → 25 (target 10)
                - paragraph [ref=e346]: Crime 10 → 5 (target 0)
                - paragraph [ref=e347]: Authority 50 → 47 (target 40)
                - group [ref=e348]:
                  - generic "Order calculation" [ref=e349] [cursor=pointer]
                  - generic [ref=e350]:
                    - generic [ref=e351]:
                      - term [ref=e352]: taxModifierBps
                      - definition [ref=e353]: "0"
                    - generic [ref=e354]:
                      - term [ref=e355]: taxDeltaMilli
                      - definition [ref=e356]: "0"
                    - generic [ref=e357]:
                      - term [ref=e358]: arrivalsBudgetBefore
                      - definition [ref=e359]: "0"
                    - generic [ref=e360]:
                      - term [ref=e361]: arrivalsBudgetAfter
                      - definition [ref=e362]: "0"
                    - generic [ref=e363]:
                      - term [ref=e364]: tensionAdded
                      - definition [ref=e365]: "0"
                    - generic [ref=e366]:
                      - term [ref=e367]: satisfactionLost
                      - definition [ref=e368]: "0"
              - region "Crime" [ref=e369]:
                - heading "Crime" [level=3] [ref=e370]
                - paragraph [ref=e371]: A quiet week on the streets.
          - region "Word from the streets" [ref=e372]:
            - paragraph [ref=e373]: Word from the streets
            - generic [ref=e375]: News
            - heading "The streets are calm" [level=3] [ref=e376]
            - generic [ref=e377]:
              - generic [ref=e378]:
                - term [ref=e379]: Tension
                - definition [ref=e380]: 0 → 0
              - generic [ref=e381]:
                - term [ref=e382]: Desperation
                - definition [ref=e383]: 0 → 0
            - group [ref=e384]:
              - generic "Details" [ref=e385] [cursor=pointer]
              - region "Crisis" [ref=e386]:
                - heading "Crisis" [level=3] [ref=e387]
        - region "Household activity" [ref=e388]:
          - heading "Household activity" [level=3] [ref=e389]
          - list [ref=e390]:
            - listitem [ref=e391]:
              - text: Recruited ·
              - strong [ref=e392]: Luriel Saffronpath
            - listitem [ref=e393]:
              - text: Recruited ·
              - strong [ref=e394]: Bressa Willowfen
            - listitem [ref=e395]:
              - text: Recruited ·
              - strong [ref=e396]: Elsara Emberloom
            - listitem [ref=e397]:
              - text: Wages paid ·
              - strong [ref=e398]: 3 Gold
        - paragraph [aria-hidden] [ref=e399]: Your steward
        - button "Plan next week" [disabled] [active] [ref=e400]
```

# Test source

```ts
  228 |       await expect(page.getByLabel('Import checkpoint', { exact: true })).toBeDisabled();
  229 |       const failures: string[] = [];
  230 |       let fileLabels = 0;
  231 |       for (const sample of samples) {
  232 |         expect(sample.opacityCheck).toEqual({ color: [127.5, 127.5, 127.5], backdrop: [191.25, 191.25, 191.25], opacityGroups: 2 });
  233 |         for (const row of sample.rows as { part: string; label: string; inactive: boolean; text?: string; fg?: number[]; bg?: number[]; border?: number[]; adjacent?: number[]; ownBg?: number[] }[]) {
  234 |           if (row.fg) {
  235 |             const ratio = contrast(row.fg, row.bg!); Object.assign(row, { ratio });
  236 |             if (row.part === '::file-selector-button text') { expect(row.text).toBe('Choose File'); fileLabels++; }
  237 |             if (ratio < (row.inactive ? 3 : 4.5)) failures.push(sample.state + ' ' + row.label + ' ' + row.part + ' ' + ratio.toFixed(3));
  238 |           }
  239 |           if (row.border) {
  240 |             const ratio = Math.max(contrast(row.border, row.adjacent!), contrast(row.ownBg!, row.adjacent!)); Object.assign(row, { boundaryRatio: ratio });
  241 |             if (ratio < 3) failures.push(sample.state + ' ' + row.label + ' ' + row.part + ' boundary ' + ratio.toFixed(3));
  242 |           }
  243 |         }
  244 |       }
  245 |       expect(fileLabels).toBe(2);
  246 |       const path = info.outputPath('native-controls.json');
  247 |       await writeFile(path, JSON.stringify({ viewport, method: 'Native text/pseudo styles; ancestor opacity groups composited innermost-out; CSS widths only', samples, failures }, null, 2));
  248 |       await info.attach('native-controls', { path, contentType: 'application/json' });
  249 |       expect(failures).toEqual([]);
  250 |     });
  251 | 
  252 |     test('life shell accessibility baseline', async ({ page }, info) => {
  253 |       test.setTimeout(300000);
  254 |       expect(contrast([0, 0, 0], [255, 255, 255])).toBe(21);
  255 |       expect(contrast([42, 42, 42], [42, 42, 42])).toBe(1);
  256 |       await page.goto('/?mode=world-life'); await importLife(page, makeLifeWithNpcs());
  257 |       const failures: string[] = [], measurements: Measurement[] = [], tabCounts: number[] = [], focus: unknown[] = [];
  258 |       const capture = async () => { const m = await measure(page.getByTestId('life-shell')); measurements.push(m); audit(m, failures); tabCounts.push(await auditTabOrder(page, failures, focus)); };
  259 |       await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  260 |       const nav = page.getByRole('navigation', { name: 'Main', exact: true });
  261 |       const shell = page.getByTestId('life-shell');
  262 |       await expect(shell).toHaveCSS('font-size', '16px');
  263 |       await expect(shell.locator('aside')).toHaveCSS('position', viewport.width > 750 ? 'sticky' : 'static');
  264 |       await expect(shell.locator('aside')).toHaveCSS('overflow-y', viewport.width > 750 ? 'auto' : 'visible');
  265 |       await expect(shell.locator('.content')).toHaveCSS('overflow-y', viewport.width > 750 ? 'auto' : 'visible');
  266 |       await expect(nav).toHaveCSS('flex-direction', viewport.width > 750 ? 'column' : 'row');
  267 |       if (viewport.width <= 750) await expect(nav).toHaveCSS('flex-wrap', 'wrap');
  268 |       await expect(nav.locator('[id^="life-nav-"]')).toHaveText(['Information', 'Player', 'Population', 'Session', 'Help', 'Options', 'Main menu']);
  269 |       for (const name of ['Information', 'Player', 'Population']) {
  270 |         await keyActivate(page, nav.getByRole('button', { name, exact: true }));
  271 |         await capture();
  272 |         await keyActivate(page, page.getByRole('dialog', { name, exact: true }).getByRole('button', { name: 'Close', exact: true }));
  273 |       }
  274 |       for (const dest of ['city', 'characters', 'reports', 'session', 'help'] as const) {
  275 |         await keyGo(page, dest);
  276 |         await expect(page.locator(`[data-life-view="${dest}"]`)).toBeVisible();
  277 |         await expect(shell.locator('nav[aria-label="Main"] [aria-current="page"], nav[aria-label="Views"] [aria-current="page"]')).toHaveText(dest === 'reports' ? 'Report' : dest[0].toUpperCase() + dest.slice(1));
  278 |         for (const hidden of await shell.locator('[data-life-view][hidden]').all()) await expect(hidden).toHaveCSS('display', 'none');
  279 |         if (dest === 'city') {
  280 |           await keyActivate(page, page.getByText('Food requirements', { exact: true }));
  281 |           await expect(page.getByRole('region', { name: 'City Requirements', exact: true }).getByRole('heading', { name: 'Current inventory', exact: true }).first()).toBeVisible();
  282 |           await capture();
  283 |           await keyActivate(page, page.getByTestId('trial-tile-field-1'));
  284 |           await keyActivate(page, page.getByRole('region', { name: 'Outside world', exact: true }).locator('summary'));
  285 |           await expect(page.getByRole('region', { name: 'Outside world', exact: true }).getByText('Exploration is not available yet.', { exact: true })).toBeVisible();
  286 |         }
  287 |         if (dest === 'session') await keyActivate(page, page.getByText('About checkpoints', { exact: true }));
  288 |         if (dest === 'help') {
  289 |           const help = page.locator('[data-life-view="help"]');
  290 |           await expect(help.locator('summary')).toHaveText(['Getting started', 'Weekly rules', 'About this build']);
  291 |           for (const summary of await help.locator('summary').all()) await keyActivate(page, summary);
  292 |           await expect(help.locator('details').nth(0).locator('p')).toHaveText("Your 100 residents are Free residents, Makers, Luminaries and Merchants, each with their own housing. Farm and Food Processor start with 2 WF each; the Market on spec-1 distributes stored Goods. Build inside the walls on plots of the matching tier, and extend the wall to open more plots.");
  293 |           await expect(help.locator('details').nth(1).locator('p')).toHaveText("TRIAL: each class eats and uses Goods separately; the Bound eat last. Missing Food, Goods or housing lowers that class's satisfaction and stops its arrivals. Each class supplies 1 WF per 10 residents; Elites do not work.");
  294 |           await expect(help.locator('details').nth(2).locator('p')).toHaveText('Balance and building policies are TRIAL. Character profiles are TRIAL content. NPC life events appear in History when they occur. Household interactions are available in the NPC sheet.');
  295 |           await expect(help.getByRole('link')).toHaveCount(0);
  296 |         }
  297 |         await capture();
  298 |         if (dest === 'characters') {
  299 |           for (const id of ['player', BROWSER_NPC_IDS[0]]) {
  300 |             await keyActivate(page, charactersView(page).getByTestId(`character-${id}`));
  301 |             const win = characterWindow(page), tabs = characterTabs(page), panel = characterPanel(page);
  302 |             await expect(tabs.getByRole('tab')).toHaveText(['Description', 'Inventory', 'Work', 'Relations']);
  303 |             await tabTo(page, tabs.locator('[role="tab"][tabindex="0"]')); await page.keyboard.press('Home');
  304 |             for (const name of ['Description', 'Inventory', 'Work', 'Relations']) {
  305 |               const tab = tabs.getByRole('tab', { name, exact: true });
  306 |               await expect(tab).toBeFocused(); await expect(tab).toHaveAttribute('aria-selected', 'true');
  307 |               await expect(panel).toHaveAttribute('aria-labelledby', (await tab.getAttribute('id'))!);
  308 |               await expect(panel).toHaveCount(1);
  309 |               if (name === 'Description') for (const summary of await win.locator('summary').all()) await keyActivate(page, summary);
  310 |               await capture();
  311 |               await tabTo(page, tabs.locator('[role="tab"][tabindex="0"]')); await page.keyboard.press('ArrowRight');
  312 |             }
  313 |             await page.keyboard.press('End'); await expect(tabs.getByRole('tab', { name: 'Relations', exact: true })).toBeFocused();
  314 |             await page.keyboard.press('Home'); await page.keyboard.press('ArrowLeft'); await expect(tabs.getByRole('tab', { name: 'Relations', exact: true })).toBeFocused();
  315 |           }
  316 |         }
  317 |       }
  318 |       await watchTurnStatus(page); await keyActivate(page, page.getByTestId('life-end-week')); await capture();
  319 |       for (const summary of await reportRegion(page).locator('summary').all()) await keyActivate(page, summary);
  320 |       await capture();
  321 |       await keyGo(page, 'city'); await capture(); await keyGo(page, 'characters'); await capture();
  322 |       await keyGo(page, 'session'); await capture(); await keyGo(page, 'reports');
  323 |       await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); await capture();
  324 |       expect(await turnStatuses(page)).toEqual(['Week 1 · Year 1 report ready.', 'Planning Week 2 · Year 1. Previous report retained.']);
  325 |       const path = info.outputPath('measurements.json');
  326 |       await writeFile(path, JSON.stringify({ method: 'CSS viewport widths; no calibrated zoom or screen-reader claim', measurements, tabCounts, focus, failures }, null, 2));
  327 |       await info.attach('measurements', { path, contentType: 'application/json' });
> 328 |       expect([...new Set(failures)]).toEqual([]);
      |                                      ^ Error: expect(received).toEqual(expected) // deep equality
  329 |     });
  330 | 
  331 |     test('long character and report content reflows', async ({ page }, info) => {
  332 |       test.setTimeout(180000);
  333 |       const session = reportFixture('precision');
  334 |       session.city.world.week += 1;
  335 |       session.city.society!.acquisition = emptyAcquisition();
  336 |       session.player.character.name = 'W'.repeat(64); session.npcs[0].character.name = 'M'.repeat(64);
  337 |       for (const profile of [session.player.profile, ...session.profiles]) {
  338 |         profile.identity.label = 'L'.repeat(40); profile.identity.biography = 'B'.repeat(1000);
  339 |       }
  340 |       const inventory = session.city.world.settlements[session.city.world.activeSettlementId!].inventory;
  341 |       inventory.wood = Number.MAX_SAFE_INTEGER - 1000000; inventory.iron = Number.MAX_SAFE_INTEGER - 1000000;
  342 |       await page.goto('/?mode=world-life'); await importLife(page, session);
  343 |       const failures: string[] = [], measurements: Measurement[] = [];
  344 |       const capture = async () => { const m = await measure(page.getByTestId('life-shell')); measurements.push(m); audit(m, failures); };
  345 |       for (const name of ['Information', 'Player', 'Population']) {
  346 |         await keyActivate(page, page.getByRole('navigation', { name: 'Main', exact: true }).getByRole('button', { name, exact: true }));
  347 |         const dialog = page.getByRole('dialog', { name, exact: true });
  348 |         await expect(dialog).toBeVisible();
  349 |         await capture();
  350 |         await keyActivate(page, dialog.getByRole('button', { name: 'Close', exact: true }));
  351 |       }
  352 |       for (const dest of ['city', 'characters', 'reports', 'session', 'help'] as const) {
  353 |         await go(page, dest);
  354 |         if (dest !== 'characters' && dest !== 'reports') for (const summary of await page.locator(`[data-life-view="${dest}"] summary`).all()) await summary.click();
  355 |         await capture();
  356 |         if (dest === 'characters') for (const id of ['player', ...session.npcs.map(n => n.character.id)]) {
  357 |           await selectPerson(page, id);
  358 |           for (const area of ['Description', 'Inventory', 'Work', 'Relations']) {
  359 |             await selectArea(page, area);
  360 |             if (area === 'Description') for (const summary of await characterWindow(page).locator('summary').all()) await summary.click();
  361 |             await capture();
  362 |           }
  363 |         }
  364 |       }
  365 |       await page.getByTestId('life-end-week').click();
  366 |       const result = executeCharacterLifeCommand(session, { type: 'END_WEEK', expectedRevision: session.city.revision, expectedWeek: session.city.world.week });
  367 |       if (!result.success || !result.report) throw Error('Long report oracle failed');
  368 |       await expectReport(page, result.report);
  369 |       for (const summary of await reportRegion(page).locator('summary').all()) await summary.click();
  370 |       await capture();
  371 |       const ledger = reportRegion(page).getByRole('region', { name: 'Weekly stock ledger scroll area', exact: true });
  372 |       await tabTo(page, ledger);
  373 |       const sizes = await ledger.evaluate(el => ({ client: el.clientWidth, scroll: el.scrollWidth }));
  374 |       if (viewport.width <= 375) expect(sizes.scroll).toBeGreaterThan(sizes.client);
  375 |       const columns: unknown[] = [];
  376 |       for (let column = 0; column < 4; column++) {
  377 |         await page.keyboard.press('Home');
  378 |         for (let i = 0; i < 80; i++) {
  379 |           const boxes = await ledger.evaluate((el, column) => {
  380 |             const b = el.getBoundingClientRect(), cells = [...el.querySelectorAll('tr')].map(row => row.children[column]);
  381 |             return cells.map(cell => { const range = document.createRange(); range.selectNodeContents(cell); const r = range.getBoundingClientRect(); return { left: r.left - b.left, right: r.right - b.left, width: el.clientWidth }; });
  382 |           }, column);
  383 |           if (boxes.every(b => b.left >= -1 && b.right <= b.width + 1)) { columns.push({ column, boxes }); break; }
  384 |           await page.keyboard.press('ArrowRight');
  385 |           await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  386 |         }
  387 |         expect(columns.length, `ledger column ${column} reachable unclipped`).toBe(column + 1);
  388 |       }
  389 |       await go(page, 'city');
  390 |       const requirements = page.getByRole('region', { name: 'City Requirements', exact: true });
  391 |       await expect(requirements).toBeVisible();
  392 |       await expect(requirements.getByText(/^Last resolved week:/)).toBeVisible();
  393 |       await expect(requirements.getByTestId('trial-stock-food')).toBeVisible();
  394 |       await capture();
  395 |       const path = info.outputPath('reflow.json');
  396 |       await writeFile(path, JSON.stringify({ measurements, sizes, columns, failures }, null, 2));
  397 |       await info.attach('reflow', { path, contentType: 'application/json' });
  398 |       expect([...new Set(failures)]).toEqual([]);
  399 |     });
  400 |   });
  401 | }
  402 | 
  403 | 
  404 | test('ledger font family at 1280px', async ({ page }) => {
  405 |   await page.setViewportSize({ width: 1280, height: 900 });
  406 |   await page.goto('/?mode=world-life'); await importLife(page, makeLife());
  407 |   await expect(page.locator('#life-nav-information')).toHaveCSS('font-family', /^"Pixelify Sans"/);
  408 | });
  409 | 
  410 | test('ledger fonts blocked reflows at 375px with 44px buttons', async ({ page }) => {
  411 |   await page.route('**/*.ttf', route => route.abort());
  412 |   await page.setViewportSize({ width: 375, height: 812 });
  413 |   await page.goto('/?mode=world-life'); await importLife(page, makeLife());
  414 |   const shell = page.getByTestId('life-shell');
  415 |   expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  416 |   for (const button of await shell.locator('button:visible').all()) {
  417 |     const box = await button.boundingBox();
  418 |     expect(box!.width).toBeGreaterThanOrEqual(44); expect(box!.height).toBeGreaterThanOrEqual(44);
  419 |   }
  420 | });
  421 | 
```