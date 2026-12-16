# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: goods-stock.spec.ts >> Society five-week report and navigation parity at 375px
- Location: tests\e2e\goods-stock.spec.ts:5:85

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('[data-life-view="reports"][data-life-window="report"] [aria-label="Weekly city report"]').getByText(/^Food consumed:/)

```

# Page snapshot

```yaml
- main [ref=e3]:
  - complementary "Life status and navigation" [ref=e4]:
    - navigation "Main" [ref=e5]:
      - generic [ref=e6]:
        - heading "Character Life" [level=1] [ref=e7]
        - paragraph [ref=e8]: Week 5 · Year 1 · Report
        - paragraph [ref=e9]: Health 100 / 100 · Regen +1/week
        - generic [ref=e10]:
          - generic [ref=e11]: Gold 185.292
          - generic [ref=e12]: Money 0
        - button "Report open — Plan next week in Report" [disabled] [ref=e13]
        - paragraph [ref=e14]: Week 4 · Year 1 report open. Choose Plan next week in Report before changing the plan.
        - status [ref=e15]: Week 4 · Year 1 report ready.
        - button "Information" [ref=e16] [cursor=pointer]
      - generic [ref=e17]:
        - button "Player" [ref=e18] [cursor=pointer]
        - button "Population" [ref=e19] [cursor=pointer]
      - generic [ref=e20]:
        - button "Session" [ref=e21] [cursor=pointer]
        - button "Help" [ref=e22] [cursor=pointer]
        - button "Options" [ref=e23] [cursor=pointer]
        - button "Main menu" [disabled] [ref=e24]
        - paragraph [ref=e25]: Plan next week first.
  - generic [ref=e26]:
    - generic [ref=e27]:
      - heading "Report" [level=2] [ref=e28]
      - navigation "Views" [ref=e29]:
        - button "City" [ref=e30] [cursor=pointer]
        - button "Characters" [ref=e31] [cursor=pointer]
        - button "Report" [ref=e32] [cursor=pointer]:
          - text: Report
          - generic [aria-hidden] [ref=e33]: New
    - region "Report" [ref=e34]:
      - region "Weekly city report" [ref=e35]:
        - generic [ref=e36]:
          - generic [ref=e37]:
            - heading "Week 4 · Year 1 report" [level=2] [ref=e38]
            - paragraph [aria-hidden] [ref=e39]: To the Lord of Haven
          - generic [ref=e40]:
            - generic [ref=e41]: Food 100%
            - generic [ref=e42]: Goods 100%
            - generic [ref=e43]: Happiness +2
        - generic [ref=e44]:
          - region "Your steward" [ref=e45]:
            - paragraph [ref=e46]: Your steward
            - generic [ref=e48]: News
            - heading "The treasury grew" [level=3] [ref=e49]
            - generic [ref=e50]:
              - generic [ref=e51]:
                - term [ref=e52]: Upkeep paid
                - definition [ref=e53]: −2
              - generic [ref=e54]:
                - term [ref=e55]: Household upkeep
                - definition [ref=e56]: 3 Gold paid
              - generic [ref=e57]:
                - term [ref=e58]: Mansion
                - definition [ref=e59]: Comfort 0 / 0 · Upkeep 2 Gold paid · Authority +0
              - generic [ref=e60]:
                - term [ref=e61]: Needs
                - definition [ref=e62]: Stress 17 → 16 · Arousal 0 → 0 · Lust 0 · Points 0 / 1 · Grace active
            - group [ref=e63]:
              - generic "Details" [ref=e64] [cursor=pointer]
              - region "Steward item details" [ref=e65]:
                - heading "Rewards" [level=4] [ref=e66]
                - table "Legendary rewards" [ref=e67]:
                  - caption [ref=e68]: Legendary rewards
                  - rowgroup [ref=e69]:
                    - row [ref=e70]:
                      - columnheader "Goal" [ref=e71]
                      - columnheader "Item" [ref=e72]
                  - rowgroup
                - paragraph [ref=e73]: No Legendary reward delivered this week.
                - table "Rewards waiting" [ref=e74]:
                  - caption [ref=e75]: Rewards waiting
                  - rowgroup [ref=e76]:
                    - row [ref=e77]:
                      - columnheader "Goal" [ref=e78]
                      - columnheader "Status" [ref=e79]
                  - rowgroup
                - paragraph [ref=e80]: No rewards waiting.
              - generic [ref=e81]:
                - heading "Gold and upkeep" [level=3] [ref=e82]
                - generic "Purse report" [ref=e83]:
                  - generic [ref=e84]:
                    - term [ref=e85]: Levy
                    - definition [ref=e86]: 0 Money · 0% · 0 of 0 Gold paid
                  - generic [ref=e87]:
                    - term [ref=e88]: Donation
                    - definition [ref=e89]: 0 Money · 0 Gold
                  - generic [ref=e90]:
                    - term [ref=e91]: Money after
                    - definition [ref=e92]: 0 Money
                - paragraph [ref=e93]: "Tax: 23.136 Gold. Upkeep covered: 2 Gold; unfunded: 0 Gold (no debt). Farm batch payment: 2 Gold; extra Farm upkeep: 0 Gold."
              - group [ref=e94]:
                - generic "How this is calculated" [active] [ref=e95] [cursor=pointer]
                - paragraph [ref=e96]: Stock change is closing stock minus opening stock for this resolved week. It is not gross production or a forecast.
                - paragraph [ref=e97]: "TRIAL: each class eats and uses Goods separately; the Bound eat last. Missing Food, Goods or housing lowers that class's satisfaction and stops its arrivals. Each class supplies 1 WF per 10 residents; Elites do not work."
                - paragraph [ref=e98]: "Immigration target: 90. Useful worker slots: 10. Renewable Food: 4. Reason: no-capacity."
              - region "Laws" [ref=e99]:
                - heading "Laws" [level=3] [ref=e100]
                - paragraph [ref=e101]: No laws in force.
          - region "Quartermaster" [ref=e102]:
            - paragraph [ref=e103]: Quartermaster
            - generic [ref=e105]: News
            - heading "The stores are full" [level=3] [ref=e106]
            - generic [ref=e107]:
              - generic [ref=e108]:
                - term [ref=e109]: Food eaten
                - definition [ref=e110]: 4 of 4
              - generic [ref=e111]:
                - term [ref=e112]: Goods served
                - definition [ref=e113]: 1.45 of 1.45
            - group [ref=e114]:
              - generic "Details" [ref=e115] [cursor=pointer]
              - region "Quartermaster item details" [ref=e116]:
                - heading "Items this week" [level=4] [ref=e117]
                - table "Materials this week" [ref=e118]:
                  - caption [ref=e119]: Materials this week
                  - rowgroup [ref=e120]:
                    - row [ref=e121]:
                      - columnheader "Plot" [ref=e122]
                      - columnheader "Material" [ref=e123]
                      - columnheader "Outcome" [ref=e124]
                  - rowgroup
                - paragraph [ref=e125]: No materials found.
                - table "Item found" [ref=e126]:
                  - caption [ref=e127]: Item found
                  - rowgroup [ref=e128]:
                    - row [ref=e129]:
                      - columnheader "Item" [ref=e130]
                      - columnheader "Outcome" [ref=e131]
                  - rowgroup
                - paragraph [ref=e132]: No item found.
                - table "Expired items" [ref=e133]:
                  - caption [ref=e134]: Expired items
                  - rowgroup [ref=e135]:
                    - row [ref=e136]:
                      - columnheader "Item" [ref=e137]
                  - rowgroup
                - paragraph [ref=e138]: No items expired.
                - group "Recovery this week" [ref=e139]:
                  - generic [ref=e140]:
                    - term [ref=e141]: Hospital operated
                    - definition [ref=e142]: "No"
                  - generic [ref=e143]:
                    - term [ref=e144]: Regeneration
                    - definition [ref=e145]: "+1"
              - generic [ref=e146]:
                - heading "Needs and services" [level=3] [ref=e147]
                - paragraph [ref=e148]: "Food consumed: 4 / 4 · 100%."
                - paragraph [ref=e149]: "Food unmet: 0."
                - paragraph [ref=e150]: "Goods service: 1.45 / 1.45 · 100%. Materials used once: 0 Wood, 0 Iron. Revenue: 2.755 Gold."
                - paragraph [ref=e151]: "Goods stock: opening 25.65 · produced 0 · distributed 1.45 · closing 24.2. Demand 1.45; unmet 0; capacity 2; limited by none."
                - paragraph [ref=e152]: "Goods unmet: 0."
              - region "Weekly stock ledger scroll area" [ref=e153]:
                - table "Weekly stock ledger" [ref=e154]:
                  - caption [ref=e155]: Weekly stock ledger
                  - rowgroup [ref=e156]:
                    - row [ref=e157]:
                      - columnheader "Stock" [ref=e158]
                      - columnheader "Before" [ref=e159]
                      - columnheader "Stock change" [ref=e160]
                      - columnheader "After" [ref=e161]
                  - rowgroup [ref=e162]:
                    - row [ref=e163]:
                      - rowheader "gold" [ref=e164]
                      - cell "169.401" [ref=e165]
                      - cell "15.891" [ref=e166]
                      - cell "185.292" [ref=e167]
                    - row [ref=e168]:
                      - rowheader "wheat" [ref=e169]
                      - cell "0" [ref=e170]
                      - cell "0" [ref=e171]
                      - cell "0" [ref=e172]
                    - row [ref=e173]:
                      - rowheader "food" [ref=e174]
                      - cell "40" [ref=e175]
                      - cell "0" [ref=e176]
                      - cell "40" [ref=e177]
                    - row [ref=e178]:
                      - rowheader "wood" [ref=e179]
                      - cell "8" [ref=e180]
                      - cell "0" [ref=e181]
                      - cell "8" [ref=e182]
                    - row [ref=e183]:
                      - rowheader "iron" [ref=e184]
                      - cell "4" [ref=e185]
                      - cell "0" [ref=e186]
                      - cell "4" [ref=e187]
              - group [ref=e188]:
                - generic "Building activity" [ref=e189] [cursor=pointer]
                - list [ref=e190]:
                  - listitem [ref=e191]: "field-1: Farm 2 batches; batch Gold credited against this Farm upkeep."
                  - listitem [ref=e192]: "plain-1: Food Processor 2 batches."
              - region "Outside report" [ref=e193]:
                - heading "Outside" [level=3] [ref=e194]
                - generic [ref=e195]:
                  - generic [ref=e196]:
                    - term [ref=e197]: wood produced
                    - definition [ref=e198]: "0"
                  - generic [ref=e199]:
                    - term [ref=e200]: iron produced
                    - definition [ref=e201]: "0"
                  - generic [ref=e202]:
                    - term [ref=e203]: stone produced
                    - definition [ref=e204]: "0"
                  - generic [ref=e205]:
                    - term [ref=e206]: wool produced
                    - definition [ref=e207]: "0"
                  - generic [ref=e208]:
                    - term [ref=e209]: herbs produced
                    - definition [ref=e210]: "0"
                  - generic [ref=e211]:
                    - term [ref=e212]: cloth produced
                    - definition [ref=e213]: "0"
                  - generic [ref=e214]:
                    - term [ref=e215]: stone stock before / after
                    - definition [ref=e216]: 0 / 0
                  - generic [ref=e217]:
                    - term [ref=e218]: wool stock before / after
                    - definition [ref=e219]: 0 / 0
                  - generic [ref=e220]:
                    - term [ref=e221]: cloth stock before / after
                    - definition [ref=e222]: 0 / 0
                  - generic [ref=e223]:
                    - term [ref=e224]: herbs stock before / after
                    - definition [ref=e225]: 0 / 0
          - region "Census clerk" [ref=e226]:
            - paragraph [ref=e227]: Census clerk
            - generic [ref=e229]: News
            - heading "The census is unchanged" [level=3] [ref=e230]
            - generic [ref=e231]:
              - generic [ref=e232]:
                - term [ref=e233]: Free residents
                - definition [ref=e234]: 86 → 88
              - generic [ref=e235]:
                - term [ref=e236]: Makers
                - definition [ref=e237]: 86 → 88
              - generic [ref=e238]:
                - term [ref=e239]: Luminaries
                - definition [ref=e240]: 86 → 88
              - generic [ref=e241]:
                - term [ref=e242]: Merchants
                - definition [ref=e243]: 86 → 88
            - group [ref=e244]:
              - generic "Details" [ref=e245] [cursor=pointer]
              - generic [ref=e246]:
                - heading "Population and happiness" [level=3] [ref=e247]
                - paragraph [ref=e248]: "Population: 100 → 100 · 0 arrivals · Available next week."
                - paragraph [ref=e249]: "Happiness: 86 → 88."
              - region "Society this week" [ref=e250]:
                - region "Classes this week scroll area" [ref=e251]:
                  - table "Classes this week" [ref=e252]:
                    - caption [ref=e253]: Classes this week
                    - rowgroup [ref=e254]:
                      - row [ref=e255]:
                        - columnheader "Class" [ref=e256]
                        - columnheader "Food" [ref=e257]
                        - columnheader "Goods" [ref=e258]
                        - columnheader "Luxury" [ref=e259]
                        - columnheader "Satisfaction" [ref=e260]
                        - columnheader "Arrivals" [ref=e261]
                        - columnheader "Trained" [ref=e262]
                        - columnheader "Enslaved" [ref=e263]
                    - rowgroup [ref=e264]:
                      - row [ref=e265]:
                        - rowheader "Free residents" [ref=e266]
                        - cell "100%" [ref=e267]
                        - cell "100%" [ref=e268]
                        - cell "—" [ref=e269]
                        - cell "86 → 88" [ref=e270]
                        - cell "0" [ref=e271]
                        - cell "0" [ref=e272]
                        - cell "0" [ref=e273]
                      - row [ref=e274]:
                        - rowheader "Makers" [ref=e275]
                        - cell "100%" [ref=e276]
                        - cell "100%" [ref=e277]
                        - cell "—" [ref=e278]
                        - cell "86 → 88" [ref=e279]
                        - cell "0" [ref=e280]
                        - cell "0" [ref=e281]
                        - cell "0" [ref=e282]
                      - row [ref=e283]:
                        - rowheader "Luminaries" [ref=e284]
                        - cell "100%" [ref=e285]
                        - cell "100%" [ref=e286]
                        - cell "—" [ref=e287]
                        - cell "86 → 88" [ref=e288]
                        - cell "0" [ref=e289]
                        - cell "0" [ref=e290]
                        - cell "0" [ref=e291]
                      - row [ref=e292]:
                        - rowheader "Merchants" [ref=e293]
                        - cell "100%" [ref=e294]
                        - cell "100%" [ref=e295]
                        - cell "—" [ref=e296]
                        - cell "86 → 88" [ref=e297]
                        - cell "0" [ref=e298]
                        - cell "0" [ref=e299]
                        - cell "0" [ref=e300]
                      - row [ref=e301]:
                        - rowheader "The Bound" [ref=e302]
                        - cell "100%" [ref=e303]
                        - cell "100%" [ref=e304]
                        - cell "—" [ref=e305]
                        - cell "80 → 80" [ref=e306]
                        - cell "0" [ref=e307]
                        - cell "0" [ref=e308]
                        - cell "0" [ref=e309]
                - list [ref=e310]:
                  - listitem [ref=e311]: Some Free residents had no work, so debt pressure rose.
                  - listitem [ref=e312]: Some Luminaries had no work, so debt pressure rose.
                  - listitem [ref=e313]: Some Merchants had no work, so debt pressure rose.
                - paragraph [ref=e314]: "Bound Desperation: 0 → 0"
                - paragraph [ref=e315]: "Luxury imported: 0. Training cost: 0 Gold."
          - region "Captain of the watch" [ref=e316]:
            - paragraph [ref=e317]: Captain of the watch
            - generic [ref=e319]: Watch
            - heading "Crime is creeping up" [level=3] [ref=e320]
            - generic [ref=e321]:
              - generic [ref=e322]:
                - term [ref=e323]: Security
                - definition [ref=e324]: 15 → 10
              - generic [ref=e325]:
                - term [ref=e326]: Crime
                - definition [ref=e327]: 3 → 5
              - generic [ref=e328]:
                - term [ref=e329]: Authority
                - definition [ref=e330]: 41 → 38
              - term [ref=e332]: "Authority 41: taxes −3.6%."
            - group [ref=e333]:
              - generic "Details" [ref=e334] [cursor=pointer]
          - region "Word from the streets" [ref=e335]:
            - paragraph [ref=e336]: Word from the streets
            - generic [ref=e338]: News
            - heading "The streets are calm" [level=3] [ref=e339]
            - generic [ref=e340]:
              - generic [ref=e341]:
                - term [ref=e342]: Tension
                - definition [ref=e343]: 0 → 0
              - generic [ref=e344]:
                - term [ref=e345]: Desperation
                - definition [ref=e346]: 0 → 0
            - group [ref=e347]:
              - generic "Details" [ref=e348] [cursor=pointer]
        - region "Household activity" [ref=e349]:
          - heading "Household activity" [level=3] [ref=e350]
          - list [ref=e351]:
            - listitem [ref=e352]:
              - text: Wages paid ·
              - strong [ref=e353]: 4 Gold
        - region "With your household" [ref=e354]:
          - heading "With your household" [level=3] [ref=e355]
          - generic [ref=e356]:
            - heading "Janelle Copperwell" [level=4] [ref=e357]
            - list [ref=e358]:
              - listitem [ref=e359]: "Pursued a hobby — Walking: low Stress, high Arousal, a venue is open."
          - generic [ref=e360]:
            - heading "Vessa Hearthbank" [level=4] [ref=e361]
            - list [ref=e362]:
              - listitem [ref=e363]: "Pursued a hobby — Cooking: low Stress, high Arousal, a venue is open."
          - generic [ref=e364]:
            - heading "Savel Ambertrail" [level=4] [ref=e365]
            - list [ref=e366]:
              - listitem [ref=e367]: "Pursued a hobby — Gardening: low Stress, high Arousal, a venue is open."
        - paragraph [aria-hidden] [ref=e368]: Your steward
      - button "Plan next week" [ref=e369] [cursor=pointer]
```

# Test source

```ts
  313 |   }
  314 |   const expired = (await rows(quartermaster, 'Expired items', ['Item'])).map(([name]) => definition(name));
  315 |   const legendaryRows = await rows(steward, 'Legendary rewards', ['Goal', 'Item']);
  316 |   expect(legendaryRows.length).toBeLessThanOrEqual(1);
  317 |   const legendary = legendaryRows.length ? { goal: goal(legendaryRows[0][0]), defId: definition(legendaryRows[0][1]) } : null;
  318 |   const pendingLegendary = (await rows(steward, 'Rewards waiting', ['Goal', 'Status'])).map(([label, status]) => {
  319 |     expect(status).toBe('Make room in inventory or temporary storage.');
  320 |     return goal(label);
  321 |   });
  322 |   const recovery = quartermaster.getByRole('group', { name: 'Recovery this week', exact: true });
  323 |   await expect(recovery).toBeVisible();
  324 |   await expect(recovery.locator('dt')).toHaveText(['Hospital operated', 'Regeneration']);
  325 |   const values = await recovery.locator('dd').allTextContents();
  326 |   expect(values).toHaveLength(2);
  327 |   expect(['Yes', 'No']).toContain(values[0]);
  328 |   expect(values[1]).toMatch(/^\+\d+$/);
  329 |   const result: TileTrialReport['items'] = { materials, found, expired, legendary, hospitalOperated: values[0] === 'Yes', regen: Number(values[1].slice(1)) };
  330 |   if (pendingLegendary.length) result.pendingLegendary = pendingLegendary;
  331 |   const outputTable = quartermaster.getByRole('table', { name: 'Workshop output', exact: true });
  332 |   expect(await outputTable.count()).toBeLessThanOrEqual(1);
  333 |   if (await outputTable.count()) {
  334 |     const outputRows = await rows(quartermaster, 'Workshop output', ['Plot', 'Work', 'Output', 'Destination']);
  335 |     expect(outputRows.length).toBeGreaterThan(0);
  336 |     const places = { Inventory: 'inventory', 'Potion inventory': 'consumables', 'Material stack': 'materials', 'Temporary storage': 'storage', 'Waiting for room': 'ready' } as const;
  337 |     result.crafted = outputRows.map(([tileId, work, name, destination]) => {
  338 |       const output = definition(name);
  339 |       const matches = Object.entries(RECIPES).filter(([, recipe]) => recipe.output === output);
  340 |       expect(matches).toHaveLength(1);
  341 |       const [recipeId, recipe] = matches[0];
  342 |       expect(work).toBe(recipe.kind === 'refine' ? 'Refined' : ITEM_CATALOG[output].category === 'consumable' ? 'Brewed' : 'Crafted');
  343 |       expect(Object.hasOwn(places, destination)).toBe(true);
  344 |       return { tileId, recipeId, output, place: places[destination as keyof typeof places] };
  345 |     });
  346 |   }
  347 |   const idleTable = quartermaster.getByRole('table', { name: 'Idle workshops', exact: true });
  348 |   expect(await idleTable.count()).toBeLessThanOrEqual(1);
  349 |   if (await idleTable.count()) {
  350 |     const idleRows = await rows(quartermaster, 'Idle workshops', ['Plot', 'Status']);
  351 |     expect(idleRows.length).toBeGreaterThan(0);
  352 |     result.workshopsIdle = idleRows.map(([tileId, status]) => {
  353 |       expect(status).toBe('No orders completed. Check workers, supplies and upkeep.');
  354 |       return tileId;
  355 |     });
  356 |   }
  357 |   return result;
  358 | }
  359 | 
  360 | // Read every rendered report field, including the NPC life rows.
  361 | export async function expectReport(
  362 |   page: Page, expected: Readonly<TileTrialReport>, difficulty: DifficultyId = 'normal',
  363 | ): Promise<TileTrialReport> {
  364 |   const panel = reportRegion(page), u = reportUnits;
  365 |   await expect(panel.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
  366 |   // Open base letters for visible text/table assertions; read other parity attributes while closed.
  367 |   const closedLetters = [];
  368 |   for (const details of await panel.locator('[data-letter="steward"] > details, [data-letter="quartermaster"] > details, [data-letter="census"] > details').all()) {
  369 |     if (await details.getAttribute('open') === null) {
  370 |       closedLetters.push(details);
  371 |       await details.locator(':scope > summary').click();
  372 |     }
  373 |   }
  374 |   const heading = panel.getByRole('heading', { name: /^Week .* report$/ });
  375 |   await expect(heading).toBeVisible();
  376 |   const absoluteWeek = reportWeek((await heading.textContent())!);
  377 |   expect(absoluteWeek).toBe(expected.week);
  378 |   for (const name of ['Needs and services', 'Gold and upkeep', 'Population and happiness']) await expect(panel.getByRole('heading', { name, exact: true })).toBeVisible();
  379 |   await expect(panel.getByText(`Food consumed: ${u(expected.foodConsumedMilli)} / ${u(expected.foodDemandMilli)} · ${reportFulfillment(expected.foodConsumedMilli, expected.foodDemandMilli)}.`, { exact: true })).toBeVisible();
  380 |   await expect(panel.getByText(`Food unmet: ${u(expected.foodDemandMilli - expected.foodConsumedMilli)}.`, { exact: true })).toBeVisible();
  381 |   await expect(panel.getByText(`Goods unmet: ${u(expected.goods.demandMilli - expected.goods.servedMilli)}.`, { exact: true })).toBeVisible();
  382 |   const goods = panel.getByTestId('trial-goods');
  383 |   await expect(goods).toHaveText(`Goods service: ${u(expected.goods.servedMilli)} / ${u(expected.goods.demandMilli)} · ${expected.goods.demandMilli === 0 ? 'No demand' : `${expected.goods.fulfillmentBps / 100}%`}. Materials used once: ${u(expected.goods.woodUsed)} Wood, ${u(expected.goods.ironUsed)} Iron. Revenue: ${u(expected.goods.revenueMilli)} Gold.`);
  384 |   const tax = panel.getByText(/^Tax:/);
  385 |   await expect(tax).toHaveText(`Tax: ${u(expected.taxMilli)} Gold. Upkeep covered: ${u(expected.upkeepPaidMilli)} Gold; unfunded: ${u(expected.unpaidUpkeepMilli)} Gold (no debt). Farm batch payment: ${u(expected.farmBatchGoldMilli)} Gold; extra Farm upkeep: ${u(expected.farmExtraUpkeepMilli)} Gold.`);
  386 |   await expect(tax).toBeVisible();
  387 |   const happiness = panel.getByText(/^Happiness:/);
  388 |   await expect(happiness).toHaveText(`Happiness: ${expected.happinessBefore} → ${expected.happinessAfter}.`);
  389 |   const table = panel.getByRole('table', { name: 'Weekly stock ledger', exact: true });
  390 |   await expect(table.getByRole('columnheader')).toHaveText(['Stock', 'Before', 'Stock change', 'After']);
  391 |   for (const th of await table.getByRole('columnheader').all()) await expect(th).toHaveAttribute('scope', 'col');
  392 |   const before = {} as TileTrialReport['before'], after = {} as TileTrialReport['after'];
  393 |   const milli = reportMilli;
  394 |   for (const key of WEEKLY_RESOURCE_KEYS) {
  395 |     const row = table.getByRole('row').filter({ has: page.getByRole('rowheader', { name: key, exact: true }) });
  396 |     await expect(row.getByRole('rowheader')).toHaveAttribute('scope', 'row');
  397 |     await expect(row.locator('th,td')).toHaveText([key, u(expected.before[key]), u(expected.after[key] - expected.before[key]), u(expected.after[key])]);
  398 |     const cells = await row.getByRole('cell').allTextContents();
  399 |     before[key] = milli(cells[0]); after[key] = milli(cells[2]);
  400 |     expect(milli(cells[1])).toBe(after[key] - before[key]);
  401 |   }
  402 |   const activity = panel.locator('details:has(> summary:text-is("Building activity"))');
  403 |   const calculation = panel.locator('details:has(> summary:text-is("How this is calculated"))');
  404 |   const activityOpen = await activity.getAttribute('open') !== null, calculationOpen = await calculation.getAttribute('open') !== null;
  405 |   if (!activityOpen) await activity.locator('summary').click();
  406 |   await expect(activity.locator('li')).toHaveText([...expected.activities]);
  407 |   if (!expected.activities.length) await expect(activity.getByText('No building activity recorded.', { exact: true })).toBeVisible();
  408 |   if (!calculationOpen) await calculation.locator('summary').click();
  409 |   await expect(calculation.getByText('Stock change is closing stock minus opening stock for this resolved week. It is not gross production or a forecast.', { exact: true })).toBeVisible();
  410 |   await expect(calculation.getByText(/^TRIAL: each class eats/)).toBeVisible();
  411 |   const g = (await goods.textContent())!.match(/Goods service: ([\d,]+(?:\.\d+)?) \/ ([\d,]+(?:\.\d+)?) · (No demand|[\d.]+%). Materials used once: ([\d,]+(?:\.\d+)?) Wood, ([\d,]+(?:\.\d+)?) Iron. Revenue: ([\d,]+(?:\.\d+)?) Gold\./)!;
  412 |   const t = (await tax.textContent())!.match(/[\d,]+(?:\.\d+)?(?= Gold)/g)!, h = (await happiness.textContent())!.match(/\d+(?:\.\d+)?/g)!;
> 413 |   const food = (await panel.getByText(/^Food consumed:/).textContent())!.match(/[\d,]+(?:\.\d+)?/g)!;
      |                                                          ^ Error: locator.textContent: Test timeout of 60000ms exceeded.
  414 |   if (expected.goods.demandMilli === 0) {
  415 |     expect(g[3]).toBe('No demand');
  416 |     expect(milli(g[1])).toBe(0); expect(milli(g[2])).toBe(0);
  417 |     expect(await goods.textContent()).not.toContain('%');
  418 |   }
  419 |   if (expected.foodDemandMilli === 0) {
  420 |     const foodRow = panel.getByText(/^Food consumed:/);
  421 |     await expect(foodRow).toContainText('No demand');
  422 |     expect(await foodRow.textContent()).not.toContain('%');
  423 |     expect(food.slice(0, 2).map(milli)).toEqual([0, 0]);
  424 |   }
  425 |   // Zero-demand BPS comes only from the executor, not an invented UI percentage.
  426 |   const actual: TileTrialReport = {
  427 |     week: absoluteWeek, before, after,
  428 |     items: await readItemReport(panel),
  429 |     taxMilli: milli(t[0]), upkeepPaidMilli: milli(t[1]), unpaidUpkeepMilli: milli(t[2]), farmBatchGoldMilli: milli(t[3]), farmExtraUpkeepMilli: milli(t[4]),
  430 |     foodConsumedMilli: milli(food[0]), foodDemandMilli: milli(food[1]), happinessBefore: Number(h[0]), happinessAfter: Number(h[1]),
  431 |     goods: { servedMilli: milli(g[1]), demandMilli: milli(g[2]), fulfillmentBps: expected.goods.demandMilli === 0 ? expected.goods.fulfillmentBps : milli(g[3].slice(0, -1)) / 10, woodUsed: milli(g[4]), ironUsed: milli(g[5]), revenueMilli: milli(g[6]) },
  432 |     activities: await activity.locator('li').allTextContents(),
  433 |   };
  434 |   if (expected.goodsStock) {
  435 |     const flow = panel.getByTestId('goods-stock-flow'), f = expected.goodsStock;
  436 |     await expect(flow).toHaveText(`Goods stock: opening ${u(f.openingMilli)} · produced ${u(f.producedMilli)} · distributed ${u(f.distributedMilli)} · closing ${u(f.closingMilli)}. Demand ${u(f.demandMilli)}; unmet ${u(f.unmetMilli)}; capacity ${u(f.capacityMilli)}; limited by ${f.limitedBy}.`);
  437 |     const text = (await flow.textContent())!, amounts = text.match(/[\d,]+(?:\.\d+)?/g)!.map(milli);
  438 |     actual.goodsStock = { openingMilli: amounts[0], producedMilli: amounts[1], distributedMilli: amounts[2], closingMilli: amounts[3], demandMilli: amounts[4], unmetMilli: amounts[5], capacityMilli: amounts[6], limitedBy: text.match(/limited by (none|stock|capacity)/)![1] as typeof f.limitedBy };
  439 |   } else await expect(panel.getByTestId('goods-stock-flow')).toHaveCount(0);
  440 |   if (expected.immigration) {
  441 |     const i = expected.immigration;
  442 |     const population = panel.getByTestId('trial-immigration');
  443 |     await expect(population).toHaveText(`Population: ${i.populationBefore} → ${i.populationAfter} · ${i.arrivals} arrivals · Available next week.`);
  444 |     const detail = calculation.getByText(/^Immigration target:/);
  445 |     await expect(detail).toHaveText(`Immigration target: ${i.target}. Useful worker slots: ${i.usefulWorkerSlots}. Renewable Food: ${u(i.renewableFoodMilli)}. Reason: ${i.reason}.`);
  446 |     const p = (await population.textContent())!.match(/\d+/g)!, d = (await detail.textContent())!.match(/Immigration target: (\d+). Useful worker slots: (\d+). Renewable Food: ([\d,]+(?:\.\d+)?). Reason: ([\w-]+)\./)!;
  447 |     actual.immigration = { populationBefore: Number(p[0]), populationAfter: Number(p[1]), arrivals: Number(p[2]), target: Number(d[1]), usefulWorkerSlots: Number(d[2]), renewableFoodMilli: milli(d[3]), reason: d[4] as typeof i.reason };
  448 |   } else await expect(panel.getByTestId('trial-immigration')).toHaveCount(0);
  449 |   if (!activityOpen) await activity.locator('summary').click();
  450 |   if (!calculationOpen) await calculation.locator('summary').click();
  451 |   if(expected.outside){
  452 |     const region=panel.getByRole('region',{name:'Outside report',exact:true});
  453 |     const outside:NonNullable<TileTrialReport['outside']>={producedMilli:{wood:0,iron:0,stone:0,wool:0,herbs:0,cloth:0},stocksBefore:{stone:0,wool:0,cloth:0,herbs:0},stocksAfter:{stone:0,wool:0,cloth:0,herbs:0},hospitalsIdle:[],cleared:[],researchCompleted:[],exhausted:[],spoiledMilli:{}};
  454 |     for(const good of Object.keys(outside.producedMilli) as (keyof typeof outside.producedMilli)[])outside.producedMilli[good]=reportMilli((await region.locator(`[data-outside-produced="${good}"]`).textContent())!);
  455 |     for(const good of Object.keys(outside.stocksBefore) as (keyof typeof outside.stocksBefore)[]){const [before,after]=(await region.locator(`[data-outside-stock="${good}"]`).textContent())!.split(' / ');outside.stocksBefore[good]=reportMilli(before);outside.stocksAfter[good]=reportMilli(after);}
  456 |     for(const line of await region.locator('p').allTextContents()){
  457 |       let match=line.match(/^([\d,.]+) (\w+) spoiled: storage full\.$/);
  458 |       if(match){outside.spoiledMilli[match[2].toLowerCase() as keyof typeof outside.spoiledMilli]=reportMilli(match[1]);continue;}
  459 |       match=line.match(/^(.+): deposit exhausted; the (.+) closed and the plot is now plain\.$/);
  460 |       if(match){expect(match[2]).toBe(match[1].startsWith('ore-')?'Iron Mine':'Quarry');outside.exhausted.push(match[1]);continue;}
  461 |       match=line.match(/^(.+) cleared\.$/);if(match){outside.cleared.push(match[1]);continue;}
  462 |       const researchLabels={'deep-mining':'Deep Mining','watch-patrols':'Watch Patrols','barracks-drill':'Barracks Drill'} as const;
  463 |       const topic=(Object.keys(researchLabels) as (keyof typeof researchLabels)[]).find(key=>line===`Research completed: ${researchLabels[key]}.`);
  464 |       if(topic){outside.researchCompleted.push(topic);continue;}
  465 |       match=line.match(/^(.+): Hospital idle, no Herbs\.$/);if(match){outside.hospitalsIdle.push(match[1]);continue;}
  466 |       throw Error(`Unknown Outside report line: ${line}`);
  467 |     }
  468 |     actual.outside=outside;
  469 |   }
  470 |   if(expected.order){
  471 |     const captainDetails=panel.locator('[data-letter="captain"] > details');
  472 |     const captainWasOpen=await captainDetails.getAttribute('open')!==null;
  473 |     await openReportDetails(page,'captain');
  474 |     try {
  475 |     const region=panel.getByRole('region',{name:'Order',exact:true});
  476 |     await expect(region).toBeVisible();
  477 |     const order:NonNullable<TileTrialReport['order']>={soldiers:Number(await region.getAttribute('data-order-soldiers')),garrisonSecurity:Number(await region.getAttribute('data-order-garrison-security')),before:{security:0,crime:0,authority:0},after:{security:0,crime:0,authority:0},targets:{security:0,crime:0,authority:0},theftMilli:{},tensionAdded:0,satisfactionLost:0,taxModifierBps:0,taxDeltaMilli:0,arrivalsBudgetBefore:0,arrivalsBudgetAfter:0};
  478 |     for(const key of ['security','crime','authority'] as const){
  479 |       const value=region.locator(`[data-order-value="${key}"]`);
  480 |       await expect(value).toBeVisible();
  481 |       const text=(await value.textContent())!;
  482 |       const values=text.match(/\d+/g)!.map(Number);
  483 |       [order.before[key],order.after[key],order.targets[key]]=values;
  484 |     }
  485 |     const calculation=region.locator('details:has(> summary:text-is("Order calculation"))');
  486 |     const calculationWasOpen=await calculation.getAttribute('open')!==null;
  487 |     if(!calculationWasOpen)await calculation.locator(':scope > summary').click();
  488 |     try {
  489 |     for(const value of await region.locator('[data-order-theft], [data-order-detail]').all())await expect(value).toBeVisible();
  490 |     for(const entry of await region.locator('[data-order-theft]').evaluateAll(nodes=>nodes.map(n=>({key:n.getAttribute('data-order-theft')!,text:n.textContent!}))))order.theftMilli[entry.key as keyof typeof order.theftMilli]=reportMilli(entry.text);
  491 |     for(const key of ['taxModifierBps','taxDeltaMilli','arrivalsBudgetBefore','arrivalsBudgetAfter','tensionAdded','satisfactionLost'] as const)order[key]=Number(await region.locator(`[data-order-detail="${key}"]`).textContent());
  492 |     actual.order=order;
  493 |     } finally {
  494 |       if(!calculationWasOpen)await calculation.locator(':scope > summary').click();
  495 |     }
  496 |     } finally {
  497 |       if(!captainWasOpen)await captainDetails.locator(':scope > summary').click();
  498 |     }
  499 |   }
  500 |   if(expected.crisis){
  501 |     const region=panel.getByRole('region',{name:'Crisis',exact:true,includeHidden:true});
  502 |     const fields=await region.evaluate(node=>Object.fromEntries([...node.attributes].filter(a=>a.name.startsWith('data-crisis-')).map(a=>[a.name.slice(12),a.value])));
  503 |     const c:NonNullable<TileTrialReport['crisis']>={stageBefore:fields['stage-before'] as NonNullable<TileTrialReport['crisis']>['stageBefore'],stageAfter:fields['stage-after'] as NonNullable<TileTrialReport['crisis']>['stageAfter'],hungry:fields.hungry==='true',hungerStreak:Number(fields['hunger-streak']),calmStreak:Number(fields['calm-streak']),weeksInStage:Number(fields['weeks-in-stage']),cardOpened:(fields['card-opened']||null) as NonNullable<TileTrialReport['crisis']>['cardOpened'],tensionBefore:Number(fields['tension-before']),tensionAfter:Number(fields['tension-after']),promise:null,lastChoice:null};
  504 |     const promise=region.locator('[data-crisis-promise]');
  505 |     if(await promise.count()){const p=await promise.evaluate(n=>({stage:n.getAttribute('data-crisis-stage'),result:n.getAttribute('data-crisis-result'),tensionDelta:Number(n.getAttribute('data-crisis-tension')),authorityDelta:Number(n.getAttribute('data-crisis-authority'))}));c.promise=p as NonNullable<typeof c.promise>;}
  506 |     const choice=region.locator('[data-crisis-choice]');
  507 |     if(await choice.count()){const a=await choice.evaluate(n=>({stage:n.getAttribute('data-crisis-stage'),option:n.getAttribute('data-crisis-option'),goldMilli:Number(n.getAttribute('data-crisis-gold'))}));c.lastChoice=a as NonNullable<typeof c.lastChoice>;}
  508 |     actual.crisis=c;
  509 |   }
  510 |   const crime=panel.getByRole('region',{name:'Crime',exact:true,includeHidden:true});
  511 |   if(await crime.count()){
  512 |     const f=await crime.evaluate(node=>Object.fromEntries([...node.attributes].filter(a=>a.name.startsWith('data-crime-')).map(a=>[a.name.slice(11),a.value])));
  513 |     const c:NonNullable<TileTrialReport['crimeEvent']>={standingBefore:Number(f['standing-before']),standingAfter:Number(f['standing-after']),chancePercent:Number(f['chance-percent']),lordHealthLoss:Number(f['lord-health-loss']),event:null};
```