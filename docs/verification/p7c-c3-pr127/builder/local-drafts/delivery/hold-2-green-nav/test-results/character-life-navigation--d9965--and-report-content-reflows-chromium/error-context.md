# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: character-life-navigation-accessibility.spec.ts >> accessibility at 1600px >> long character and report content reflows
- Location: tests\e2e\character-life-navigation-accessibility.spec.ts:331:5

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
        - paragraph [ref=e8]: Week 3 · Year 1 · Report
        - paragraph [ref=e9]: Health 100 / 100 · Regen +1/week
        - generic [ref=e10]:
          - generic [ref=e11]: Gold 112.669
          - generic [ref=e12]: Money 0
        - button "Report open — Plan next week in Report" [disabled] [ref=e13]
        - paragraph [ref=e14]: Week 2 · Year 1 report open. Choose Plan next week in Report before changing the plan.
        - status [ref=e15]: Week 2 · Year 1 report ready.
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
      - heading "City" [level=2] [ref=e28]
      - navigation "Views" [ref=e29]:
        - button "City" [active] [ref=e30] [cursor=pointer]
        - button "Characters" [ref=e31] [cursor=pointer]
        - button "Report" [ref=e32] [cursor=pointer]:
          - text: Report
          - generic [aria-hidden] [ref=e33]: New
    - region "City" [ref=e34]:
      - region "City Requirements" [ref=e35]:
        - generic [ref=e36]:
          - heading "City Requirements" [level=3] [ref=e37]
          - paragraph [ref=e38]: "Last resolved week: Week 2 · Year 1"
        - generic [ref=e39]:
          - generic [ref=e40]:
            - generic [ref=e41]:
              - heading "Food" [level=4] [ref=e42]
              - paragraph [ref=e43]: 2.001 / 4 · 50.02%
            - group [ref=e46]:
              - generic "Food requirements" [ref=e47] [cursor=pointer]
              - heading "Current inventory" [level=3] [ref=e48]
              - generic [ref=e50]:
                - term [ref=e51]: Food stock
                - definition [ref=e52]: "0"
          - generic [ref=e53]:
            - generic [ref=e54]:
              - heading "Goods" [level=4] [ref=e55]
              - paragraph [ref=e56]: 1.45 / 1.45 · 100%
            - group [ref=e59]:
              - generic "Goods requirements" [ref=e60] [cursor=pointer]
              - heading "Current inventory" [level=3] [ref=e61]
              - generic [ref=e63]:
                - term [ref=e64]: Goods stock
                - definition [ref=e65]: "28.55"
      - region "Inside City" [ref=e66]:
        - heading "Inside City" [level=3] [ref=e67]
        - paragraph [ref=e68]: "Wall: Ring 1 of 4 · 10 / 43 plots open"
        - button "Extend wall to Ring 2" [disabled] [ref=e69]
        - paragraph [ref=e70]: "Needs an operating Builders' Yard. Cost: 30 Gold, 20 Wood, 10 Iron."
        - paragraph [ref=e71]: Plan next week to extend the wall.
        - generic [ref=e72]: Training target
        - combobox "Training target" [disabled] [ref=e73]:
          - option "None" [selected]
          - option "Makers"
          - option "Luminaries"
          - option "Merchants"
        - button "Set training" [disabled] [ref=e74]
        - paragraph [ref=e75]: "Current target: None. Each operating Academy level trains up to 2 Free residents per week for 1 Gold each, while the target has housing room."
        - region "Estates" [ref=e76]:
          - heading "Estates" [level=4] [ref=e77]
          - generic [ref=e78]:
            - button "Select estate-1" [ref=e79] [cursor=pointer]:
              - strong [ref=e80]: estate-1
              - generic [ref=e81]: Mansion
              - generic [ref=e83]: Level 1 · 0 WF · No staff
              - generic [ref=e84]: Enabled
              - generic [ref=e85]: 10 NPC beds
            - button "Select estate-2" [ref=e86] [cursor=pointer]:
              - strong [ref=e87]: estate-2
              - generic [ref=e88]: Retainers' Hall
              - generic [ref=e90]: Level 1 · 0 WF · No staff
              - generic [ref=e91]: Enabled
              - generic [ref=e92]: 25 NPC beds
        - region "Housing" [ref=e93]:
          - heading "Housing" [level=4] [ref=e94]
          - generic [ref=e95]:
            - button "Select house-1" [ref=e96] [cursor=pointer]:
              - strong [ref=e97]: house-1
              - generic [ref=e98]: Common Housing
              - generic [ref=e100]: Level 3 · 0 WF · No staff
              - generic [ref=e101]: Enabled
              - generic [ref=e102]: Houses 70 Free residents
            - button "Select house-2" [ref=e103] [cursor=pointer]:
              - strong [ref=e104]: house-2
              - generic [ref=e105]: Makers' Rowhouses
              - generic [ref=e107]: Level 2 · 0 WF · No staff
              - generic [ref=e108]: Enabled
              - generic [ref=e109]: Houses 25 Makers
            - button "Select house-3" [ref=e110] [cursor=pointer]:
              - strong [ref=e111]: house-3
              - generic [ref=e112]: Scholars' Quarters
              - generic [ref=e114]: Level 2 · 0 WF · No staff
              - generic [ref=e115]: Enabled
              - generic [ref=e116]: Houses 18 Luminaries
            - button "Select house-4" [ref=e117] [cursor=pointer]:
              - strong [ref=e118]: house-4
              - generic [ref=e119]: Merchant Townhouses
              - generic [ref=e121]: Level 1 · 0 WF · No staff
              - generic [ref=e122]: Enabled
              - generic [ref=e123]: Houses 15 Merchants
            - generic [ref=e124]:
              - strong [ref=e125]: house-5
              - paragraph [ref=e126]: Locked · opens with Ring 2
            - generic [ref=e127]:
              - strong [ref=e128]: house-6
              - paragraph [ref=e129]: Locked · opens with Ring 2
            - generic [ref=e130]:
              - strong [ref=e131]: house-7
              - paragraph [ref=e132]: Locked · opens with Ring 2
            - generic [ref=e133]:
              - strong [ref=e134]: house-8
              - paragraph [ref=e135]: Locked · opens with Ring 2
            - generic [ref=e136]:
              - strong [ref=e137]: house-9
              - paragraph [ref=e138]: Locked · opens with Ring 3
            - generic [ref=e139]:
              - strong [ref=e140]: house-10
              - paragraph [ref=e141]: Locked · opens with Ring 3
            - generic [ref=e142]:
              - strong [ref=e143]: house-11
              - paragraph [ref=e144]: Locked · opens with Ring 3
            - generic [ref=e145]:
              - strong [ref=e146]: house-12
              - paragraph [ref=e147]: Locked · opens with Ring 4
            - generic [ref=e148]:
              - strong [ref=e149]: house-13
              - paragraph [ref=e150]: Locked · opens with Ring 4
            - generic [ref=e151]:
              - strong [ref=e152]: house-14
              - paragraph [ref=e153]: Locked · opens with Ring 4
        - region "Services" [ref=e154]:
          - heading "Services" [level=4] [ref=e155]
          - generic [ref=e156]:
            - button "Select service-1" [ref=e157] [cursor=pointer]:
              - strong [ref=e158]: service-1
              - generic [ref=e159]: Empty
            - button "Select service-2" [ref=e160] [cursor=pointer]:
              - strong [ref=e161]: service-2
              - generic [ref=e162]: Empty
            - generic [ref=e163]:
              - strong [ref=e164]: service-3
              - paragraph [ref=e165]: Locked · opens with Ring 2
            - generic [ref=e166]:
              - strong [ref=e167]: service-4
              - paragraph [ref=e168]: Locked · opens with Ring 2
            - generic [ref=e169]:
              - strong [ref=e170]: service-5
              - paragraph [ref=e171]: Locked · opens with Ring 3
            - generic [ref=e172]:
              - strong [ref=e173]: service-6
              - paragraph [ref=e174]: Locked · opens with Ring 3
            - generic [ref=e175]:
              - strong [ref=e176]: service-7
              - paragraph [ref=e177]: Locked · opens with Ring 4
            - generic [ref=e178]:
              - strong [ref=e179]: service-8
              - paragraph [ref=e180]: Locked · opens with Ring 4
        - region "Specialist" [ref=e181]:
          - heading "Specialist" [level=4] [ref=e182]
          - generic [ref=e183]:
            - button "Select spec-1" [ref=e184] [cursor=pointer]:
              - strong [ref=e185]: spec-1
              - generic [ref=e186]: Market
              - generic [ref=e188]: Level 1 · 0 WF · Merchants
              - generic [ref=e189]: Enabled
              - generic [ref=e190]: Distributes up to 2 Goods per week
            - button "Select spec-2" [ref=e191] [cursor=pointer]:
              - strong [ref=e192]: spec-2
              - generic [ref=e193]: Empty
            - button "Select spec-3" [ref=e194] [cursor=pointer]:
              - strong [ref=e195]: spec-3
              - generic [ref=e196]: Empty
            - generic [ref=e197]:
              - strong [ref=e198]: spec-4
              - paragraph [ref=e199]: Locked · opens with Ring 2
            - generic [ref=e200]:
              - strong [ref=e201]: spec-5
              - paragraph [ref=e202]: Locked · opens with Ring 2
            - generic [ref=e203]:
              - strong [ref=e204]: spec-6
              - paragraph [ref=e205]: Locked · opens with Ring 2
            - generic [ref=e206]:
              - strong [ref=e207]: spec-7
              - paragraph [ref=e208]: Locked · opens with Ring 2
            - generic [ref=e209]:
              - strong [ref=e210]: spec-8
              - paragraph [ref=e211]: Locked · opens with Ring 3
            - generic [ref=e212]:
              - strong [ref=e213]: spec-9
              - paragraph [ref=e214]: Locked · opens with Ring 3
            - generic [ref=e215]:
              - strong [ref=e216]: spec-10
              - paragraph [ref=e217]: Locked · opens with Ring 3
            - generic [ref=e218]:
              - strong [ref=e219]: spec-11
              - paragraph [ref=e220]: Locked · opens with Ring 4
            - generic [ref=e221]:
              - strong [ref=e222]: spec-12
              - paragraph [ref=e223]: Locked · opens with Ring 4
        - region "Slum" [ref=e224]:
          - heading "Slum" [level=4] [ref=e225]
          - generic [ref=e226]:
            - button "Select slum-1" [ref=e227] [cursor=pointer]:
              - strong [ref=e228]: slum-1
              - generic [ref=e229]: Empty
            - generic [ref=e230]:
              - strong [ref=e231]: slum-2
              - paragraph [ref=e232]: Locked · opens with Ring 2
            - generic [ref=e233]:
              - strong [ref=e234]: slum-3
              - paragraph [ref=e235]: Locked · opens with Ring 2
            - generic [ref=e236]:
              - strong [ref=e237]: slum-4
              - paragraph [ref=e238]: Locked · opens with Ring 3
            - generic [ref=e239]:
              - strong [ref=e240]: slum-5
              - paragraph [ref=e241]: Locked · opens with Ring 3
            - generic [ref=e242]:
              - strong [ref=e243]: slum-6
              - paragraph [ref=e244]: Locked · opens with Ring 3
            - generic [ref=e245]:
              - strong [ref=e246]: slum-7
              - paragraph [ref=e247]: Locked · opens with Ring 4
            - generic [ref=e248]:
              - strong [ref=e249]: slum-8
              - paragraph [ref=e250]: Locked · opens with Ring 4
            - generic [ref=e251]:
              - strong [ref=e252]: slum-9
              - paragraph [ref=e253]: Locked · opens with Ring 4
      - region "Library" [ref=e254]:
        - heading "Library" [level=3] [ref=e255]
        - generic [ref=e256]: Research topic
        - combobox "Research topic" [disabled] [ref=e257]:
          - option "None" [selected]
          - option "Deep Mining"
          - option "Watch Patrols"
          - option "Barracks Drill"
        - button "Set research" [disabled] [ref=e258]
        - paragraph [ref=e259]: "Completed topics: None"
      - generic [ref=e260]:
        - region "Outside tiles" [ref=e261]:
          - heading "Outside tiles" [level=3] [ref=e262]
          - region "Outside Ring 1" [ref=e263]:
            - heading "Ring 1" [level=4] [ref=e264]
            - generic [ref=e265]:
              - button "Select field-1" [ref=e267] [cursor=pointer]:
                - generic [ref=e268]: fertile
                - strong [ref=e269]: field-1
                - generic [ref=e270]: Farm
                - generic [ref=e271]: Level 1 · 0 WF · Enabled
                - generic [ref=e272]: Unassigned
              - button "Select plain-1" [ref=e274] [cursor=pointer]:
                - generic [ref=e275]: plain
                - strong [ref=e276]: plain-1
                - generic [ref=e277]: Food Processor
                - generic [ref=e278]: Level 1 · 1 WF · Enabled
                - generic [ref=e279]: Unassigned
              - generic [ref=e280]:
                - button "Select forest-1" [pressed] [ref=e281] [cursor=pointer]:
                  - generic [ref=e282]: forest
                  - strong [ref=e283]: forest-1
                  - generic [ref=e284]: Empty
                  - generic [ref=e285]: No manager post
                - paragraph [ref=e286]: Wood 60 / 60
              - generic [ref=e287]:
                - button "Select ore-1" [ref=e288] [cursor=pointer]:
                  - generic [ref=e289]: ore
                  - strong [ref=e290]: ore-1
                  - generic [ref=e291]: Empty
                  - generic [ref=e292]: No manager post
                - paragraph [ref=e293]: Iron 80 / 80
              - button "Select plain-2" [ref=e295] [cursor=pointer]:
                - generic [ref=e296]: plain
                - strong [ref=e297]: plain-2
                - generic [ref=e298]: Empty
                - generic [ref=e299]: No manager post
              - button "Select plain-3" [ref=e301] [cursor=pointer]:
                - generic [ref=e302]: plain
                - strong [ref=e303]: plain-3
                - generic [ref=e304]: Empty
                - generic [ref=e305]: No manager post
              - generic [ref=e306]:
                - button "Select forest-2" [ref=e307] [cursor=pointer]:
                  - generic [ref=e308]: forest
                  - strong [ref=e309]: forest-2
                  - generic [ref=e310]: Empty
                  - generic [ref=e311]: No manager post
                - paragraph [ref=e312]: Wood 60 / 60
              - generic [ref=e313]:
                - button "Select ore-2" [ref=e314] [cursor=pointer]:
                  - generic [ref=e315]: ore
                  - strong [ref=e316]: ore-2
                  - generic [ref=e317]: Empty
                  - generic [ref=e318]: No manager post
                - paragraph [ref=e319]: Iron 80 / 80
              - button "Select field-2" [ref=e321] [cursor=pointer]:
                - generic [ref=e322]: fertile
                - strong [ref=e323]: field-2
                - generic [ref=e324]: Empty
                - generic [ref=e325]: No manager post
              - button "Select plain-4" [ref=e327] [cursor=pointer]:
                - generic [ref=e328]: plain
                - strong [ref=e329]: plain-4
                - generic [ref=e330]: Empty
                - generic [ref=e331]: No manager post
          - region "Outside Ring 2" [ref=e332]:
            - heading "Ring 2" [level=4] [ref=e333]
            - generic [ref=e334]:
              - generic [ref=e335]:
                - strong [ref=e336]: field-3
                - paragraph [ref=e337]: fertile
                - paragraph [ref=e338]: Locked · opens with Ring 2
              - generic [ref=e339]:
                - strong [ref=e340]: field-4
                - paragraph [ref=e341]: fertile
                - paragraph [ref=e342]: Locked · opens with Ring 2
              - generic [ref=e343]:
                - strong [ref=e344]: pasture-1
                - paragraph [ref=e345]: pasture
                - paragraph [ref=e346]: Locked · opens with Ring 2
              - generic [ref=e347]:
                - strong [ref=e348]: pasture-2
                - paragraph [ref=e349]: pasture
                - paragraph [ref=e350]: Locked · opens with Ring 2
              - generic [ref=e351]:
                - strong [ref=e352]: meadow-1
                - paragraph [ref=e353]: meadow
                - paragraph [ref=e354]: Locked · opens with Ring 2
              - generic [ref=e355]:
                - strong [ref=e356]: meadow-2
                - paragraph [ref=e357]: meadow
                - paragraph [ref=e358]: Locked · opens with Ring 2
              - generic [ref=e359]:
                - strong [ref=e360]: forest-3
                - paragraph [ref=e361]: forest
                - paragraph [ref=e362]: Locked · opens with Ring 2
              - generic [ref=e363]:
                - strong [ref=e364]: rock-1
                - paragraph [ref=e365]: rock
                - paragraph [ref=e366]: Locked · opens with Ring 2
              - generic [ref=e367]:
                - strong [ref=e368]: rock-2
                - paragraph [ref=e369]: rock
                - paragraph [ref=e370]: Locked · opens with Ring 2
              - generic [ref=e371]:
                - strong [ref=e372]: plain-5
                - paragraph [ref=e373]: plain
                - paragraph [ref=e374]: Locked · opens with Ring 2
          - region "Outside Ring 3" [ref=e375]:
            - heading "Ring 3" [level=4] [ref=e376]
            - generic [ref=e377]:
              - generic [ref=e378]:
                - strong [ref=e379]: field-5
                - paragraph [ref=e380]: fertile
                - paragraph [ref=e381]: Locked · opens with Ring 3
              - generic [ref=e382]:
                - strong [ref=e383]: pasture-3
                - paragraph [ref=e384]: pasture
                - paragraph [ref=e385]: Locked · opens with Ring 3
              - generic [ref=e386]:
                - strong [ref=e387]: meadow-3
                - paragraph [ref=e388]: meadow
                - paragraph [ref=e389]: Locked · opens with Ring 3
              - generic [ref=e390]:
                - strong [ref=e391]: forest-4
                - paragraph [ref=e392]: forest
                - paragraph [ref=e393]: Locked · opens with Ring 3
              - generic [ref=e394]:
                - strong [ref=e395]: forest-5
                - paragraph [ref=e396]: forest
                - paragraph [ref=e397]: Locked · opens with Ring 3
              - generic [ref=e398]:
                - strong [ref=e399]: ore-3
                - paragraph [ref=e400]: ore
                - paragraph [ref=e401]: Locked · opens with Ring 3
              - generic [ref=e402]:
                - strong [ref=e403]: ore-4
                - paragraph [ref=e404]: ore
                - paragraph [ref=e405]: Locked · opens with Ring 3
              - generic [ref=e406]:
                - strong [ref=e407]: rock-3
                - paragraph [ref=e408]: rock
                - paragraph [ref=e409]: Locked · opens with Ring 3
              - generic [ref=e410]:
                - strong [ref=e411]: plain-6
                - paragraph [ref=e412]: plain
                - paragraph [ref=e413]: Locked · opens with Ring 3
              - generic [ref=e414]:
                - strong [ref=e415]: plain-7
                - paragraph [ref=e416]: plain
                - paragraph [ref=e417]: Locked · opens with Ring 3
        - region "Manage tile" [ref=e418]:
          - heading "forest-1 · forest" [level=3] [ref=e419]
          - paragraph [ref=e420]: Empty tile. Choose a compatible building.
          - paragraph [ref=e421]: Replace pays full cost and resets level and workers; no refund
          - generic [ref=e422]: Building type
          - combobox "Building type" [disabled] [ref=e423]:
            - option "Sheep Pasture"
            - option "Herb Garden"
            - option "Quarry"
            - option "Weaver"
            - option "Farm"
            - option "Food Processor"
            - option "Logging Camp" [selected]
            - option "Iron Mine"
            - option "Goods Workshop"
          - paragraph [ref=e424]: "Requires forest terrain. Cost: 2 Gold, 0 Wood, 0 Iron. Upkeep: 7.5 Gold/week at level 1."
          - button "Build" [disabled] [ref=e425]
      - group [ref=e426]:
        - generic "Planning settings" [ref=e427] [cursor=pointer]
        - paragraph [ref=e428]: Enabled is a planning setting, not proof of operation last week. Assigned workforce and capacity are planning values, not work completed.
      - region "Outside world" [ref=e429]:
        - group [ref=e430]:
          - generic "Outside world" [ref=e431] [cursor=pointer]
          - paragraph [ref=e432]: "Outside tiles: 90 · Yours: 0 · Held by other factions: 10 · Neutral: 80 · Explored by you: 0"
          - paragraph [ref=e433]: Exploration is not available yet.
```

# Test source

```ts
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
  328 |       expect([...new Set(failures)]).toEqual([]);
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
> 398 |       expect([...new Set(failures)]).toEqual([]);
      |                                      ^ Error: expect(received).toEqual(expected) // deep equality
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