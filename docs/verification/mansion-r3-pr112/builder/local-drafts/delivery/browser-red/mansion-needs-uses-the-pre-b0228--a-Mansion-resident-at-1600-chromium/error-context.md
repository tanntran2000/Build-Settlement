# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mansion-needs.spec.ts >> uses the preceding tab to assign and promote a Mansion resident at 1600
- Location: tests\e2e\mansion-needs.spec.ts:30:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('region', { name: 'Player needs', exact: true }).locator('dd')
Timeout: 5000ms
- Expected  - 6
+ Received  + 1

- Array [
-   "20",
-   "0",
-   "0",
-   "2 / 1",
- ]
+ Array []

Call log:
  - Expect "toHaveText" getByRole('region', { name: 'Player needs', exact: true }).locator('dd') with timeout 5000ms
  - waiting for getByRole('region', { name: 'Player needs', exact: true }).locator('dd')
    14 × locator resolved to 0 elements

```

# Page snapshot

```yaml
- main [ref=e3]:
  - complementary "Life status and navigation" [ref=e4]:
    - navigation "Main" [ref=e5]:
      - generic [ref=e6]:
        - heading "Character Life" [level=1] [ref=e7]
        - paragraph [ref=e8]: Week 1 · Year 1 · Planning
        - paragraph [ref=e9]: Health 100 / 100 · Regen +2/week
        - generic [ref=e10]:
          - generic [ref=e11]: Gold 120
          - generic [ref=e12]: Money 0
        - button "End Week" [ref=e13] [cursor=pointer]
        - status
        - button "Information" [ref=e14] [cursor=pointer]
      - generic [ref=e15]:
        - button "Player" [ref=e16] [cursor=pointer]
        - button "Population" [ref=e17] [cursor=pointer]
      - generic [ref=e18]:
        - button "Session" [ref=e19] [cursor=pointer]
        - button "Help" [ref=e20] [cursor=pointer]
        - button "Options" [ref=e21] [cursor=pointer]
        - button "Main menu" [ref=e22] [cursor=pointer]
  - generic [ref=e23]:
    - generic [ref=e24]:
      - heading "City" [level=2] [ref=e25]
      - navigation "Views" [ref=e26]:
        - button "City" [ref=e27] [cursor=pointer]
        - button "Characters" [ref=e28] [cursor=pointer]
        - button "Report" [ref=e29] [cursor=pointer]
    - region "City" [ref=e30]:
      - region "City Requirements" [ref=e31]:
        - generic [ref=e32]:
          - heading "City Requirements" [level=3] [ref=e33]
          - paragraph [ref=e34]: No resolved week yet
        - generic [ref=e35]:
          - generic [ref=e36]:
            - heading "Food" [level=4] [ref=e37]
            - group [ref=e38]:
              - generic "Food requirements" [ref=e39] [cursor=pointer]
          - generic [ref=e40]:
            - heading "Goods" [level=4] [ref=e41]
            - group [ref=e42]:
              - generic "Goods requirements" [ref=e43] [cursor=pointer]
      - region "Inside City" [ref=e44]:
        - heading "Inside City" [level=3] [ref=e45]
        - paragraph [ref=e46]: "Wall: Ring 1 of 4 · 10 / 43 plots open"
        - button "Extend wall to Ring 2" [ref=e47] [cursor=pointer]
        - paragraph [ref=e48]: "Needs an operating Builders' Yard. Cost: 30 Gold, 20 Wood, 10 Iron."
        - generic [ref=e49]: Training target
        - combobox "Training target" [ref=e50]:
          - option "None" [selected]
          - option "Makers"
          - option "Luminaries"
          - option "Merchants"
        - button "Set training" [ref=e51] [cursor=pointer]
        - paragraph [ref=e52]: "Current target: None. Each operating Academy level trains up to 2 Free residents per week for 1 Gold each, while the target has housing room."
        - region "Estates" [ref=e53]:
          - heading "Estates" [level=4] [ref=e54]
          - generic [ref=e55]:
            - button "Select estate-1" [pressed] [ref=e56] [cursor=pointer]:
              - strong [ref=e57]: estate-1
              - generic [ref=e58]: Mansion
              - generic [ref=e60]: Level 1 · 0 WF · No staff
              - generic [ref=e61]: Enabled
              - generic [ref=e62]: 10 NPC beds
            - button "Select estate-2" [ref=e63] [cursor=pointer]:
              - strong [ref=e64]: estate-2
              - generic [ref=e65]: Retainers' Hall
              - generic [ref=e67]: Level 1 · 0 WF · No staff
              - generic [ref=e68]: Enabled
              - generic [ref=e69]: 25 NPC beds
        - region "Housing" [ref=e70]:
          - heading "Housing" [level=4] [ref=e71]
          - generic [ref=e72]:
            - button "Select house-1" [ref=e73] [cursor=pointer]:
              - strong [ref=e74]: house-1
              - generic [ref=e75]: Common Housing
              - generic [ref=e77]: Level 3 · 0 WF · No staff
              - generic [ref=e78]: Enabled
              - generic [ref=e79]: Houses 70 Free residents
            - button "Select house-2" [ref=e80] [cursor=pointer]:
              - strong [ref=e81]: house-2
              - generic [ref=e82]: Makers' Rowhouses
              - generic [ref=e84]: Level 2 · 0 WF · No staff
              - generic [ref=e85]: Enabled
              - generic [ref=e86]: Houses 25 Makers
            - button "Select house-3" [ref=e87] [cursor=pointer]:
              - strong [ref=e88]: house-3
              - generic [ref=e89]: Scholars' Quarters
              - generic [ref=e91]: Level 2 · 0 WF · No staff
              - generic [ref=e92]: Enabled
              - generic [ref=e93]: Houses 18 Luminaries
            - button "Select house-4" [ref=e94] [cursor=pointer]:
              - strong [ref=e95]: house-4
              - generic [ref=e96]: Merchant Townhouses
              - generic [ref=e98]: Level 1 · 0 WF · No staff
              - generic [ref=e99]: Enabled
              - generic [ref=e100]: Houses 15 Merchants
            - generic [ref=e101]:
              - strong [ref=e102]: house-5
              - paragraph [ref=e103]: Locked · opens with Ring 2
            - generic [ref=e104]:
              - strong [ref=e105]: house-6
              - paragraph [ref=e106]: Locked · opens with Ring 2
            - generic [ref=e107]:
              - strong [ref=e108]: house-7
              - paragraph [ref=e109]: Locked · opens with Ring 2
            - generic [ref=e110]:
              - strong [ref=e111]: house-8
              - paragraph [ref=e112]: Locked · opens with Ring 2
            - generic [ref=e113]:
              - strong [ref=e114]: house-9
              - paragraph [ref=e115]: Locked · opens with Ring 3
            - generic [ref=e116]:
              - strong [ref=e117]: house-10
              - paragraph [ref=e118]: Locked · opens with Ring 3
            - generic [ref=e119]:
              - strong [ref=e120]: house-11
              - paragraph [ref=e121]: Locked · opens with Ring 3
            - generic [ref=e122]:
              - strong [ref=e123]: house-12
              - paragraph [ref=e124]: Locked · opens with Ring 4
            - generic [ref=e125]:
              - strong [ref=e126]: house-13
              - paragraph [ref=e127]: Locked · opens with Ring 4
            - generic [ref=e128]:
              - strong [ref=e129]: house-14
              - paragraph [ref=e130]: Locked · opens with Ring 4
        - region "Services" [ref=e131]:
          - heading "Services" [level=4] [ref=e132]
          - generic [ref=e133]:
            - button "Select service-1" [ref=e134] [cursor=pointer]:
              - strong [ref=e135]: service-1
              - generic [ref=e136]: Empty
            - button "Select service-2" [ref=e137] [cursor=pointer]:
              - strong [ref=e138]: service-2
              - generic [ref=e139]: Empty
            - generic [ref=e140]:
              - strong [ref=e141]: service-3
              - paragraph [ref=e142]: Locked · opens with Ring 2
            - generic [ref=e143]:
              - strong [ref=e144]: service-4
              - paragraph [ref=e145]: Locked · opens with Ring 2
            - generic [ref=e146]:
              - strong [ref=e147]: service-5
              - paragraph [ref=e148]: Locked · opens with Ring 3
            - generic [ref=e149]:
              - strong [ref=e150]: service-6
              - paragraph [ref=e151]: Locked · opens with Ring 3
            - generic [ref=e152]:
              - strong [ref=e153]: service-7
              - paragraph [ref=e154]: Locked · opens with Ring 4
            - generic [ref=e155]:
              - strong [ref=e156]: service-8
              - paragraph [ref=e157]: Locked · opens with Ring 4
        - region "Specialist" [ref=e158]:
          - heading "Specialist" [level=4] [ref=e159]
          - generic [ref=e160]:
            - button "Select spec-1" [ref=e161] [cursor=pointer]:
              - strong [ref=e162]: spec-1
              - generic [ref=e163]: Market
              - generic [ref=e165]: Level 1 · 0 WF · Merchants
              - generic [ref=e166]: Enabled
              - generic [ref=e167]: Distributes up to 2 Goods per week
            - button "Select spec-2" [ref=e168] [cursor=pointer]:
              - strong [ref=e169]: spec-2
              - generic [ref=e170]: Empty
            - button "Select spec-3" [ref=e171] [cursor=pointer]:
              - strong [ref=e172]: spec-3
              - generic [ref=e173]: Empty
            - generic [ref=e174]:
              - strong [ref=e175]: spec-4
              - paragraph [ref=e176]: Locked · opens with Ring 2
            - generic [ref=e177]:
              - strong [ref=e178]: spec-5
              - paragraph [ref=e179]: Locked · opens with Ring 2
            - generic [ref=e180]:
              - strong [ref=e181]: spec-6
              - paragraph [ref=e182]: Locked · opens with Ring 2
            - generic [ref=e183]:
              - strong [ref=e184]: spec-7
              - paragraph [ref=e185]: Locked · opens with Ring 2
            - generic [ref=e186]:
              - strong [ref=e187]: spec-8
              - paragraph [ref=e188]: Locked · opens with Ring 3
            - generic [ref=e189]:
              - strong [ref=e190]: spec-9
              - paragraph [ref=e191]: Locked · opens with Ring 3
            - generic [ref=e192]:
              - strong [ref=e193]: spec-10
              - paragraph [ref=e194]: Locked · opens with Ring 3
            - generic [ref=e195]:
              - strong [ref=e196]: spec-11
              - paragraph [ref=e197]: Locked · opens with Ring 4
            - generic [ref=e198]:
              - strong [ref=e199]: spec-12
              - paragraph [ref=e200]: Locked · opens with Ring 4
        - region "Slum" [ref=e201]:
          - heading "Slum" [level=4] [ref=e202]
          - generic [ref=e203]:
            - button "Select slum-1" [ref=e204] [cursor=pointer]:
              - strong [ref=e205]: slum-1
              - generic [ref=e206]: Empty
            - generic [ref=e207]:
              - strong [ref=e208]: slum-2
              - paragraph [ref=e209]: Locked · opens with Ring 2
            - generic [ref=e210]:
              - strong [ref=e211]: slum-3
              - paragraph [ref=e212]: Locked · opens with Ring 2
            - generic [ref=e213]:
              - strong [ref=e214]: slum-4
              - paragraph [ref=e215]: Locked · opens with Ring 3
            - generic [ref=e216]:
              - strong [ref=e217]: slum-5
              - paragraph [ref=e218]: Locked · opens with Ring 3
            - generic [ref=e219]:
              - strong [ref=e220]: slum-6
              - paragraph [ref=e221]: Locked · opens with Ring 3
            - generic [ref=e222]:
              - strong [ref=e223]: slum-7
              - paragraph [ref=e224]: Locked · opens with Ring 4
            - generic [ref=e225]:
              - strong [ref=e226]: slum-8
              - paragraph [ref=e227]: Locked · opens with Ring 4
            - generic [ref=e228]:
              - strong [ref=e229]: slum-9
              - paragraph [ref=e230]: Locked · opens with Ring 4
      - region "Library" [ref=e231]:
        - heading "Library" [level=3] [ref=e232]
        - generic [ref=e233]: Research topic
        - combobox "Research topic" [ref=e234]:
          - option "None" [selected]
          - option "Deep Mining"
          - option "Watch Patrols"
          - option "Barracks Drill"
        - button "Set research" [ref=e235] [cursor=pointer]
        - paragraph [ref=e236]: "Completed topics: None"
      - generic [ref=e237]:
        - region "Outside tiles" [ref=e238]:
          - heading "Outside tiles" [level=3] [ref=e239]
          - region "Outside Ring 1" [ref=e240]:
            - heading "Ring 1" [level=4] [ref=e241]
            - generic [ref=e242]:
              - button "Select field-1" [ref=e244] [cursor=pointer]:
                - generic [ref=e245]: fertile
                - strong [ref=e246]: field-1
                - generic [ref=e247]: Farm
                - generic [ref=e248]: Level 1 · 2 WF · Enabled
                - generic [ref=e249]: Unassigned
              - button "Select plain-1" [ref=e251] [cursor=pointer]:
                - generic [ref=e252]: plain
                - strong [ref=e253]: plain-1
                - generic [ref=e254]: Food Processor
                - generic [ref=e255]: Level 1 · 2 WF · Enabled
                - generic [ref=e256]: Unassigned
              - generic [ref=e257]:
                - button "Select forest-1" [ref=e258] [cursor=pointer]:
                  - generic [ref=e259]: forest
                  - strong [ref=e260]: forest-1
                  - generic [ref=e261]: Empty
                  - generic [ref=e262]: No manager post
                - paragraph [ref=e263]: Wood 60 / 60
              - generic [ref=e264]:
                - button "Select ore-1" [ref=e265] [cursor=pointer]:
                  - generic [ref=e266]: ore
                  - strong [ref=e267]: ore-1
                  - generic [ref=e268]: Empty
                  - generic [ref=e269]: No manager post
                - paragraph [ref=e270]: Iron 80 / 80
              - button "Select plain-2" [ref=e272] [cursor=pointer]:
                - generic [ref=e273]: plain
                - strong [ref=e274]: plain-2
                - generic [ref=e275]: Empty
                - generic [ref=e276]: No manager post
              - button "Select plain-3" [ref=e278] [cursor=pointer]:
                - generic [ref=e279]: plain
                - strong [ref=e280]: plain-3
                - generic [ref=e281]: Empty
                - generic [ref=e282]: No manager post
              - generic [ref=e283]:
                - button "Select forest-2" [ref=e284] [cursor=pointer]:
                  - generic [ref=e285]: forest
                  - strong [ref=e286]: forest-2
                  - generic [ref=e287]: Empty
                  - generic [ref=e288]: No manager post
                - paragraph [ref=e289]: Wood 60 / 60
              - generic [ref=e290]:
                - button "Select ore-2" [ref=e291] [cursor=pointer]:
                  - generic [ref=e292]: ore
                  - strong [ref=e293]: ore-2
                  - generic [ref=e294]: Empty
                  - generic [ref=e295]: No manager post
                - paragraph [ref=e296]: Iron 80 / 80
              - button "Select field-2" [ref=e298] [cursor=pointer]:
                - generic [ref=e299]: fertile
                - strong [ref=e300]: field-2
                - generic [ref=e301]: Empty
                - generic [ref=e302]: No manager post
              - button "Select plain-4" [ref=e304] [cursor=pointer]:
                - generic [ref=e305]: plain
                - strong [ref=e306]: plain-4
                - generic [ref=e307]: Empty
                - generic [ref=e308]: No manager post
          - region "Outside Ring 2" [ref=e309]:
            - heading "Ring 2" [level=4] [ref=e310]
            - generic [ref=e311]:
              - generic [ref=e312]:
                - strong [ref=e313]: field-3
                - paragraph [ref=e314]: fertile
                - paragraph [ref=e315]: Locked · opens with Ring 2
              - generic [ref=e316]:
                - strong [ref=e317]: field-4
                - paragraph [ref=e318]: fertile
                - paragraph [ref=e319]: Locked · opens with Ring 2
              - generic [ref=e320]:
                - strong [ref=e321]: pasture-1
                - paragraph [ref=e322]: pasture
                - paragraph [ref=e323]: Locked · opens with Ring 2
              - generic [ref=e324]:
                - strong [ref=e325]: pasture-2
                - paragraph [ref=e326]: pasture
                - paragraph [ref=e327]: Locked · opens with Ring 2
              - generic [ref=e328]:
                - strong [ref=e329]: meadow-1
                - paragraph [ref=e330]: meadow
                - paragraph [ref=e331]: Locked · opens with Ring 2
              - generic [ref=e332]:
                - strong [ref=e333]: meadow-2
                - paragraph [ref=e334]: meadow
                - paragraph [ref=e335]: Locked · opens with Ring 2
              - generic [ref=e336]:
                - strong [ref=e337]: forest-3
                - paragraph [ref=e338]: forest
                - paragraph [ref=e339]: Locked · opens with Ring 2
              - generic [ref=e340]:
                - strong [ref=e341]: rock-1
                - paragraph [ref=e342]: rock
                - paragraph [ref=e343]: Locked · opens with Ring 2
              - generic [ref=e344]:
                - strong [ref=e345]: rock-2
                - paragraph [ref=e346]: rock
                - paragraph [ref=e347]: Locked · opens with Ring 2
              - generic [ref=e348]:
                - strong [ref=e349]: plain-5
                - paragraph [ref=e350]: plain
                - paragraph [ref=e351]: Locked · opens with Ring 2
          - region "Outside Ring 3" [ref=e352]:
            - heading "Ring 3" [level=4] [ref=e353]
            - generic [ref=e354]:
              - generic [ref=e355]:
                - strong [ref=e356]: field-5
                - paragraph [ref=e357]: fertile
                - paragraph [ref=e358]: Locked · opens with Ring 3
              - generic [ref=e359]:
                - strong [ref=e360]: pasture-3
                - paragraph [ref=e361]: pasture
                - paragraph [ref=e362]: Locked · opens with Ring 3
              - generic [ref=e363]:
                - strong [ref=e364]: meadow-3
                - paragraph [ref=e365]: meadow
                - paragraph [ref=e366]: Locked · opens with Ring 3
              - generic [ref=e367]:
                - strong [ref=e368]: forest-4
                - paragraph [ref=e369]: forest
                - paragraph [ref=e370]: Locked · opens with Ring 3
              - generic [ref=e371]:
                - strong [ref=e372]: forest-5
                - paragraph [ref=e373]: forest
                - paragraph [ref=e374]: Locked · opens with Ring 3
              - generic [ref=e375]:
                - strong [ref=e376]: ore-3
                - paragraph [ref=e377]: ore
                - paragraph [ref=e378]: Locked · opens with Ring 3
              - generic [ref=e379]:
                - strong [ref=e380]: ore-4
                - paragraph [ref=e381]: ore
                - paragraph [ref=e382]: Locked · opens with Ring 3
              - generic [ref=e383]:
                - strong [ref=e384]: rock-3
                - paragraph [ref=e385]: rock
                - paragraph [ref=e386]: Locked · opens with Ring 3
              - generic [ref=e387]:
                - strong [ref=e388]: plain-6
                - paragraph [ref=e389]: plain
                - paragraph [ref=e390]: Locked · opens with Ring 3
              - generic [ref=e391]:
                - strong [ref=e392]: plain-7
                - paragraph [ref=e393]: plain
                - paragraph [ref=e394]: Locked · opens with Ring 3
        - region "Manage tile" [ref=e395]:
          - heading "estate-1 · town" [active] [level=3] [ref=e396]
          - heading "Mansion · Level 1" [level=3] [ref=e397]
          - paragraph [ref=e398]: "Household upkeep: 2 Gold/week, paid after city operations. Skipped when Gold runs short."
          - region "Home residents" [ref=e399]:
            - paragraph [ref=e400]: "Beds used: 1 / 10"
            - list [ref=e401]:
              - listitem [ref=e402]:
                - strong [ref=e403]: Ardis Frostmere
                - generic [ref=e404]: Destination for Ardis Frostmere
                - combobox "Destination for Ardis Frostmere" [ref=e405]:
                  - option "Choose a destination home" [disabled] [selected]
                  - option "Retainers' Hall (estate-2)"
                - paragraph [ref=e406]: Choose a destination home.
                - button "Move" [disabled] [ref=e407]
          - region [ref=e408]:
            - heading "Mansion rooms" [level=3] [ref=e409]
            - region "Mansion household" [ref=e410]:
              - heading "Household summary" [level=4] [ref=e411]
              - paragraph [ref=e412]: Comfort 0 / 1
              - generic [ref=e413]:
                - generic "Weekly upkeep" [ref=e414]:
                  - generic [ref=e415]:
                    - term [ref=e416]: Mansion building
                    - definition [ref=e417]: 2 Gold
                  - generic [ref=e418]:
                    - term [ref=e419]: Comfort shortfall
                    - definition [ref=e420]: × 150%
                  - generic [ref=e421]:
                    - term [ref=e422]: Total due
                    - definition [ref=e423]: 3 Gold
                - generic "Safe amount" [ref=e424]:
                  - generic [ref=e425]:
                    - term [ref=e426]: Security and difficulty
                    - definition [ref=e427]: 22.5 Money
                  - generic [ref=e428]:
                    - term [ref=e429]: Guards
                    - definition [ref=e430]: 0 Money
                  - generic [ref=e431]:
                    - term [ref=e432]: Captain
                    - definition [ref=e433]: 0 Money
                  - generic [ref=e434]:
                    - term [ref=e435]: Vault
                    - definition [ref=e436]: 0 Money
                  - generic [ref=e437]:
                    - term [ref=e438]: Accountant
                    - definition [ref=e439]: 0 Money
                  - generic [ref=e440]:
                    - term [ref=e441]: Total safe
                    - definition [ref=e442]: 22.5 Money
            - generic [ref=e443]:
              - generic [ref=e444]: Build room type
              - combobox "Build room type" [ref=e445]:
                - option "Master Suite"
                - option "Maids' Quarters"
                - option "Guard Quarters"
                - option "Training Yard"
                - option "Vault"
                - option "Bedrooms" [selected]
                - option "Dungeon"
                - option "Throne Room"
              - paragraph [ref=e446]: Build cost · 1 Gold · 0.25 Wood · 0.1 Iron
              - button "Build room" [ref=e447] [cursor=pointer]
            - article [ref=e448]:
              - heading "Master Suite · Level 1" [level=4] [ref=e449]
              - paragraph [ref=e450]: "Beds used: 0 / 5"
              - paragraph [ref=e451]: No residents.
              - paragraph [ref=e452]: Upgrade cost · 2 Gold · 0.5 Wood · 0.2 Iron
              - button "Upgrade Master Suite" [ref=e453] [cursor=pointer]: Upgrade
            - article [ref=e454]:
              - heading "Throne Room · Level 1" [level=4] [ref=e455]
              - paragraph [ref=e456]: "Beds used: 0 / 0"
              - paragraph [ref=e457]: Upgrade cost · 2 Gold · 0.5 Wood · 0.2 Iron
              - button "Upgrade Throne Room" [ref=e458] [cursor=pointer]: Upgrade
              - button "Open Report" [ref=e459] [cursor=pointer]
            - article [ref=e460]:
              - heading "Maids' Quarters · Level 1" [level=4] [ref=e461]
              - paragraph [ref=e462]: "Beds used: 1 / 10"
              - list [ref=e463]:
                - listitem [ref=e464]:
                  - strong [ref=e465]: Ardis Frostmere
                  - generic [ref=e466]: Move to room for Ardis Frostmere
                  - combobox "Move to room for Ardis Frostmere" [ref=e467]:
                    - option "Choose a destination room" [selected]
                    - option "Master Suite · room-1"
                  - paragraph [ref=e468]: Choose a destination room.
                  - button "Move Ardis Frostmere to room" [disabled] [ref=e469]: Move to room
              - paragraph [ref=e470]: Upgrade cost · 2 Gold · 0.5 Wood · 0.2 Iron
              - button "Upgrade Maids' Quarters" [ref=e471] [cursor=pointer]: Upgrade
          - paragraph [ref=e472]: This estate is fixed. You can only upgrade its building.
          - paragraph [ref=e473]: "Upgrade cost: 20 Gold."
          - button "Upgrade" [ref=e474] [cursor=pointer]
      - group [ref=e475]:
        - generic "Planning settings" [ref=e476] [cursor=pointer]
      - region "Outside world" [ref=e477]:
        - group [ref=e478]:
          - generic "Outside world" [ref=e479] [cursor=pointer]
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | import { exportLife, go, importLife, makeLife, makeLifeWithNpcs, reportRegion, selectPerson } from './character-life-navigation.helpers.ts';
  3  | 
  4  | for (const width of [1280, 1600]) {
  5  |   test('shows Player needs, grace and the exact Needs report row at ' + width, async ({ page }) => {
  6  |     await page.setViewportSize({ width, height: 900 });
  7  |     const state = makeLife(42);
  8  |     state.player.needs.graceEndsWeek = 2;
  9  |     await page.goto('/');
  10 |     await importLife(page, state);
  11 |     await go(page, 'city');
  12 |     await page.getByTestId('trial-tile-estate-1').click();
  13 |     const needs = page.getByRole('region', { name: 'Player needs', exact: true });
  14 |     await expect(needs.locator('dt')).toHaveText(['Stress', 'Lust', 'Arousal', 'Lust points']);
  15 |     await expect(needs.locator('dd')).toHaveText(['20', '0', '0', '0 / 1']);
  16 |     await expect(needs.getByText('Grace: 1 week left', { exact: true })).toBeVisible();
  17 |     await page.getByTestId('life-end-week').click();
  18 |     const steward = reportRegion(page).locator('[data-letter="steward"]');
  19 |     await expect(steward.locator('dt:text-is("Mansion") + dd')).toHaveText('Comfort 0 / 0 · Upkeep 2 Gold paid · Authority +0');
  20 |     await expect(steward.locator('dt:text-is("Needs") + dd')).toHaveText('Stress 20 → 19 · Arousal 0 → 0 · Lust 0 · Points 0 / 1 · Grace active');
  21 |     await expect(steward.locator('.letter-rows > div')).toHaveCount(4);
  22 |     expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  23 |     await reportRegion(page).getByRole('button', { name: 'Plan next week', exact: true }).click();
  24 |     await go(page, 'city');
  25 |     await page.getByTestId('trial-tile-estate-1').click();
  26 |     await expect(needs.locator('dd')).toHaveText(['19', '0', '0', '0 / 1']);
  27 |     await expect(needs.getByText(/^Grace:/)).toHaveCount(0);
  28 |   });
  29 | 
  30 |   test('uses the preceding tab to assign and promote a Mansion resident at ' + width, async ({ page }) => {
  31 |     await page.setViewportSize({ width, height: 900 });
  32 |     const session = makeLifeWithNpcs(42);
  33 |     const mansion = session.city.society!.mansion;
  34 |     mansion.rooms.push({ id: 'room-3', typeId: 'maids-quarters', level: 1, furniture: [] });
  35 |     mansion.nextRoomSeq = 4;
  36 |     Object.assign(session.npcs[0].household, { home: 'estate-1', room: 'room-3' });
  37 |     const id = session.npcs[0].character.id;
  38 |     await page.goto('/');
  39 |     await importLife(page, session);
  40 |     const profile = await selectPerson(page, id);
  41 |     const role = profile.getByRole('combobox', { name: 'Role', exact: true });
  42 |     const description = profile.getByRole('tab', { name: 'Description', exact: true });
  43 |     await expect(role.locator('option[value="wife"]')).toBeDisabled();
  44 |     await expect(role.locator('option[value="wife"]')).toHaveText('Wife · Master Suite · A Wife needs to be a Concubine with Affection 80 and 2 expert parts.');
  45 |     await description.click();
  46 |     await expect(description).toBeFocused();
  47 |     await page.keyboard.press('Tab');
  48 |     await expect(role).toBeFocused();
  49 |     await page.keyboard.press('End');
  50 |     await expect(role).toHaveValue('fucktoy');
  51 |     expect((await exportLife(page)).npcs.find(npc => npc.character.id === id)?.household.role).toBe('fucktoy');
  52 |     await selectPerson(page, id);
  53 |     await description.click();
  54 |     await expect(description).toBeFocused();
  55 |     await page.keyboard.press('Tab');
  56 |     await expect(role).toBeFocused();
  57 |     await page.keyboard.press('ArrowDown');
  58 |     await expect(role).toHaveValue('concubine');
  59 |     expect((await exportLife(page)).npcs.find(npc => npc.character.id === id)?.household.role).toBe('concubine');
  60 |     await go(page, 'city');
  61 |     await page.getByTestId('trial-tile-estate-1').click();
  62 |     const needs = page.getByRole('region', { name: 'Player needs', exact: true });
> 63 |     await expect(needs.locator('dd')).toHaveText(['20', '0', '0', '2 / 1']);
     |                                       ^ Error: expect(locator).toHaveText(expected) failed
  64 |   });
  65 | }
  66 | 
```