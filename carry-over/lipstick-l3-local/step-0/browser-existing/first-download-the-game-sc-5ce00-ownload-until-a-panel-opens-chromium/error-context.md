# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: first-download.spec.ts >> the game screen requests no file beyond the first download until a panel opens
- Location: tests\e2e\first-download.spec.ts:62:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 2

  Array [
+   "assets/LordPrints-Be7tUGEN.js",
+   "assets/LordPrints-CRwiVJHo.css",
    "assets/index-DDW0Pugz.js",
    "assets/index-DoJjWli4.css",
  ]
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
      - heading "City" [level=2] [ref=e27]
      - navigation "Views" [ref=e28]:
        - button "City" [ref=e29] [cursor=pointer]
        - button "Characters" [ref=e30] [cursor=pointer]
        - button "Report" [ref=e31] [cursor=pointer]
    - region "City" [ref=e32]:
      - region "City Requirements" [ref=e33]:
        - generic [ref=e34]:
          - heading "City Requirements" [level=3] [ref=e35]
          - paragraph [ref=e36]: No resolved week yet
        - generic [ref=e37]:
          - generic [ref=e38]:
            - heading "Food" [level=4] [ref=e39]
            - group [ref=e40]:
              - generic "Food requirements" [ref=e41] [cursor=pointer]
          - generic [ref=e42]:
            - heading "Goods" [level=4] [ref=e43]
            - group [ref=e44]:
              - generic "Goods requirements" [ref=e45] [cursor=pointer]
      - region "Inside City" [ref=e46]:
        - heading "Inside City" [level=3] [ref=e47]
        - paragraph [ref=e48]: "Wall: Ring 1 of 4 · 10 / 43 plots open"
        - button "Extend wall to Ring 2" [ref=e49] [cursor=pointer]
        - paragraph [ref=e50]: "Needs an operating Builders' Yard. Cost: 30 Gold, 20 Wood, 10 Iron."
        - generic [ref=e51]: Training target
        - combobox "Training target" [ref=e52]:
          - option "None" [selected]
          - option "Makers"
          - option "Luminaries"
          - option "Merchants"
        - button "Set training" [ref=e53] [cursor=pointer]
        - paragraph [ref=e54]: "Current target: None. Each operating Academy level trains up to 2 Free residents per week for 1 Gold each, while the target has housing room."
        - region "Estates" [ref=e55]:
          - heading "Estates" [level=4] [ref=e56]
          - generic [ref=e57]:
            - button "Select estate-1" [ref=e58] [cursor=pointer]:
              - strong [ref=e59]: estate-1
              - generic [ref=e60]: Mansion
              - generic [ref=e62]: Level 1 · 0 WF · No staff
              - generic [ref=e63]: Enabled
              - generic [ref=e64]: 10 NPC beds
            - button "Select estate-2" [ref=e65] [cursor=pointer]:
              - strong [ref=e66]: estate-2
              - generic [ref=e67]: Retainers' Hall
              - generic [ref=e69]: Level 1 · 0 WF · No staff
              - generic [ref=e70]: Enabled
              - generic [ref=e71]: 25 NPC beds
        - region "Housing" [ref=e72]:
          - heading "Housing" [level=4] [ref=e73]
          - generic [ref=e74]:
            - button "Select house-1" [ref=e75] [cursor=pointer]:
              - strong [ref=e76]: house-1
              - generic [ref=e77]: Common Housing
              - generic [ref=e79]: Level 3 · 0 WF · No staff
              - generic [ref=e80]: Enabled
              - generic [ref=e81]: Houses 70 Free residents
            - button "Select house-2" [ref=e82] [cursor=pointer]:
              - strong [ref=e83]: house-2
              - generic [ref=e84]: Makers' Rowhouses
              - generic [ref=e86]: Level 2 · 0 WF · No staff
              - generic [ref=e87]: Enabled
              - generic [ref=e88]: Houses 25 Makers
            - button "Select house-3" [ref=e89] [cursor=pointer]:
              - strong [ref=e90]: house-3
              - generic [ref=e91]: Scholars' Quarters
              - generic [ref=e93]: Level 2 · 0 WF · No staff
              - generic [ref=e94]: Enabled
              - generic [ref=e95]: Houses 18 Luminaries
            - button "Select house-4" [ref=e96] [cursor=pointer]:
              - strong [ref=e97]: house-4
              - generic [ref=e98]: Merchant Townhouses
              - generic [ref=e100]: Level 1 · 0 WF · No staff
              - generic [ref=e101]: Enabled
              - generic [ref=e102]: Houses 15 Merchants
            - generic [ref=e103]:
              - strong [ref=e104]: house-5
              - paragraph [ref=e105]: Locked · opens with Ring 2
            - generic [ref=e106]:
              - strong [ref=e107]: house-6
              - paragraph [ref=e108]: Locked · opens with Ring 2
            - generic [ref=e109]:
              - strong [ref=e110]: house-7
              - paragraph [ref=e111]: Locked · opens with Ring 2
            - generic [ref=e112]:
              - strong [ref=e113]: house-8
              - paragraph [ref=e114]: Locked · opens with Ring 2
            - generic [ref=e115]:
              - strong [ref=e116]: house-9
              - paragraph [ref=e117]: Locked · opens with Ring 3
            - generic [ref=e118]:
              - strong [ref=e119]: house-10
              - paragraph [ref=e120]: Locked · opens with Ring 3
            - generic [ref=e121]:
              - strong [ref=e122]: house-11
              - paragraph [ref=e123]: Locked · opens with Ring 3
            - generic [ref=e124]:
              - strong [ref=e125]: house-12
              - paragraph [ref=e126]: Locked · opens with Ring 4
            - generic [ref=e127]:
              - strong [ref=e128]: house-13
              - paragraph [ref=e129]: Locked · opens with Ring 4
            - generic [ref=e130]:
              - strong [ref=e131]: house-14
              - paragraph [ref=e132]: Locked · opens with Ring 4
        - region "Services" [ref=e133]:
          - heading "Services" [level=4] [ref=e134]
          - generic [ref=e135]:
            - button "Select service-1" [ref=e136] [cursor=pointer]:
              - strong [ref=e137]: service-1
              - generic [ref=e138]: Empty
            - button "Select service-2" [ref=e139] [cursor=pointer]:
              - strong [ref=e140]: service-2
              - generic [ref=e141]: Empty
            - generic [ref=e142]:
              - strong [ref=e143]: service-3
              - paragraph [ref=e144]: Locked · opens with Ring 2
            - generic [ref=e145]:
              - strong [ref=e146]: service-4
              - paragraph [ref=e147]: Locked · opens with Ring 2
            - generic [ref=e148]:
              - strong [ref=e149]: service-5
              - paragraph [ref=e150]: Locked · opens with Ring 3
            - generic [ref=e151]:
              - strong [ref=e152]: service-6
              - paragraph [ref=e153]: Locked · opens with Ring 3
            - generic [ref=e154]:
              - strong [ref=e155]: service-7
              - paragraph [ref=e156]: Locked · opens with Ring 4
            - generic [ref=e157]:
              - strong [ref=e158]: service-8
              - paragraph [ref=e159]: Locked · opens with Ring 4
        - region "Specialist" [ref=e160]:
          - heading "Specialist" [level=4] [ref=e161]
          - generic [ref=e162]:
            - button "Select spec-1" [ref=e163] [cursor=pointer]:
              - strong [ref=e164]: spec-1
              - generic [ref=e165]: Market
              - generic [ref=e167]: Level 1 · 0 WF · Merchants
              - generic [ref=e168]: Enabled
              - generic [ref=e169]: Distributes up to 2 Goods per week
            - button "Select spec-2" [ref=e170] [cursor=pointer]:
              - strong [ref=e171]: spec-2
              - generic [ref=e172]: Empty
            - button "Select spec-3" [ref=e173] [cursor=pointer]:
              - strong [ref=e174]: spec-3
              - generic [ref=e175]: Empty
            - generic [ref=e176]:
              - strong [ref=e177]: spec-4
              - paragraph [ref=e178]: Locked · opens with Ring 2
            - generic [ref=e179]:
              - strong [ref=e180]: spec-5
              - paragraph [ref=e181]: Locked · opens with Ring 2
            - generic [ref=e182]:
              - strong [ref=e183]: spec-6
              - paragraph [ref=e184]: Locked · opens with Ring 2
            - generic [ref=e185]:
              - strong [ref=e186]: spec-7
              - paragraph [ref=e187]: Locked · opens with Ring 2
            - generic [ref=e188]:
              - strong [ref=e189]: spec-8
              - paragraph [ref=e190]: Locked · opens with Ring 3
            - generic [ref=e191]:
              - strong [ref=e192]: spec-9
              - paragraph [ref=e193]: Locked · opens with Ring 3
            - generic [ref=e194]:
              - strong [ref=e195]: spec-10
              - paragraph [ref=e196]: Locked · opens with Ring 3
            - generic [ref=e197]:
              - strong [ref=e198]: spec-11
              - paragraph [ref=e199]: Locked · opens with Ring 4
            - generic [ref=e200]:
              - strong [ref=e201]: spec-12
              - paragraph [ref=e202]: Locked · opens with Ring 4
        - region "Slum" [ref=e203]:
          - heading "Slum" [level=4] [ref=e204]
          - generic [ref=e205]:
            - button "Select slum-1" [ref=e206] [cursor=pointer]:
              - strong [ref=e207]: slum-1
              - generic [ref=e208]: Empty
            - generic [ref=e209]:
              - strong [ref=e210]: slum-2
              - paragraph [ref=e211]: Locked · opens with Ring 2
            - generic [ref=e212]:
              - strong [ref=e213]: slum-3
              - paragraph [ref=e214]: Locked · opens with Ring 2
            - generic [ref=e215]:
              - strong [ref=e216]: slum-4
              - paragraph [ref=e217]: Locked · opens with Ring 3
            - generic [ref=e218]:
              - strong [ref=e219]: slum-5
              - paragraph [ref=e220]: Locked · opens with Ring 3
            - generic [ref=e221]:
              - strong [ref=e222]: slum-6
              - paragraph [ref=e223]: Locked · opens with Ring 3
            - generic [ref=e224]:
              - strong [ref=e225]: slum-7
              - paragraph [ref=e226]: Locked · opens with Ring 4
            - generic [ref=e227]:
              - strong [ref=e228]: slum-8
              - paragraph [ref=e229]: Locked · opens with Ring 4
            - generic [ref=e230]:
              - strong [ref=e231]: slum-9
              - paragraph [ref=e232]: Locked · opens with Ring 4
      - region "Library" [ref=e233]:
        - heading "Library" [level=3] [ref=e234]
        - generic [ref=e235]: Research topic
        - combobox "Research topic" [ref=e236]:
          - option "None" [selected]
          - option "Deep Mining"
          - option "Watch Patrols"
          - option "Barracks Drill"
        - button "Set research" [ref=e237] [cursor=pointer]
        - paragraph [ref=e238]: "Completed topics: None"
      - generic [ref=e239]:
        - region "Outside tiles" [ref=e240]:
          - heading "Outside tiles" [level=3] [ref=e241]
          - region "Outside Ring 1" [ref=e242]:
            - heading "Ring 1" [level=4] [ref=e243]
            - generic [ref=e244]:
              - button "Select field-1" [ref=e246] [cursor=pointer]:
                - generic [ref=e247]: fertile
                - strong [ref=e248]: field-1
                - generic [ref=e249]: Farm
                - generic [ref=e250]: Level 1 · 2 WF · Enabled
                - generic [ref=e251]: Unassigned
              - button "Select plain-1" [ref=e253] [cursor=pointer]:
                - generic [ref=e254]: plain
                - strong [ref=e255]: plain-1
                - generic [ref=e256]: Food Processor
                - generic [ref=e257]: Level 1 · 2 WF · Enabled
                - generic [ref=e258]: Unassigned
              - generic [ref=e259]:
                - button "Select forest-1" [pressed] [ref=e260] [cursor=pointer]:
                  - generic [ref=e261]: forest
                  - strong [ref=e262]: forest-1
                  - generic [ref=e263]: Empty
                  - generic [ref=e264]: No manager post
                - paragraph [ref=e265]: Wood 60 / 60
              - generic [ref=e266]:
                - button "Select ore-1" [ref=e267] [cursor=pointer]:
                  - generic [ref=e268]: ore
                  - strong [ref=e269]: ore-1
                  - generic [ref=e270]: Empty
                  - generic [ref=e271]: No manager post
                - paragraph [ref=e272]: Iron 80 / 80
              - button "Select plain-2" [ref=e274] [cursor=pointer]:
                - generic [ref=e275]: plain
                - strong [ref=e276]: plain-2
                - generic [ref=e277]: Empty
                - generic [ref=e278]: No manager post
              - button "Select plain-3" [ref=e280] [cursor=pointer]:
                - generic [ref=e281]: plain
                - strong [ref=e282]: plain-3
                - generic [ref=e283]: Empty
                - generic [ref=e284]: No manager post
              - generic [ref=e285]:
                - button "Select forest-2" [ref=e286] [cursor=pointer]:
                  - generic [ref=e287]: forest
                  - strong [ref=e288]: forest-2
                  - generic [ref=e289]: Empty
                  - generic [ref=e290]: No manager post
                - paragraph [ref=e291]: Wood 60 / 60
              - generic [ref=e292]:
                - button "Select ore-2" [ref=e293] [cursor=pointer]:
                  - generic [ref=e294]: ore
                  - strong [ref=e295]: ore-2
                  - generic [ref=e296]: Empty
                  - generic [ref=e297]: No manager post
                - paragraph [ref=e298]: Iron 80 / 80
              - button "Select field-2" [ref=e300] [cursor=pointer]:
                - generic [ref=e301]: fertile
                - strong [ref=e302]: field-2
                - generic [ref=e303]: Empty
                - generic [ref=e304]: No manager post
              - button "Select plain-4" [ref=e306] [cursor=pointer]:
                - generic [ref=e307]: plain
                - strong [ref=e308]: plain-4
                - generic [ref=e309]: Empty
                - generic [ref=e310]: No manager post
          - region "Outside Ring 2" [ref=e311]:
            - heading "Ring 2" [level=4] [ref=e312]
            - generic [ref=e313]:
              - generic [ref=e314]:
                - strong [ref=e315]: field-3
                - paragraph [ref=e316]: fertile
                - paragraph [ref=e317]: Locked · opens with Ring 2
              - generic [ref=e318]:
                - strong [ref=e319]: field-4
                - paragraph [ref=e320]: fertile
                - paragraph [ref=e321]: Locked · opens with Ring 2
              - generic [ref=e322]:
                - strong [ref=e323]: pasture-1
                - paragraph [ref=e324]: pasture
                - paragraph [ref=e325]: Locked · opens with Ring 2
              - generic [ref=e326]:
                - strong [ref=e327]: pasture-2
                - paragraph [ref=e328]: pasture
                - paragraph [ref=e329]: Locked · opens with Ring 2
              - generic [ref=e330]:
                - strong [ref=e331]: meadow-1
                - paragraph [ref=e332]: meadow
                - paragraph [ref=e333]: Locked · opens with Ring 2
              - generic [ref=e334]:
                - strong [ref=e335]: meadow-2
                - paragraph [ref=e336]: meadow
                - paragraph [ref=e337]: Locked · opens with Ring 2
              - generic [ref=e338]:
                - strong [ref=e339]: forest-3
                - paragraph [ref=e340]: forest
                - paragraph [ref=e341]: Locked · opens with Ring 2
              - generic [ref=e342]:
                - strong [ref=e343]: rock-1
                - paragraph [ref=e344]: rock
                - paragraph [ref=e345]: Locked · opens with Ring 2
              - generic [ref=e346]:
                - strong [ref=e347]: rock-2
                - paragraph [ref=e348]: rock
                - paragraph [ref=e349]: Locked · opens with Ring 2
              - generic [ref=e350]:
                - strong [ref=e351]: plain-5
                - paragraph [ref=e352]: plain
                - paragraph [ref=e353]: Locked · opens with Ring 2
          - region "Outside Ring 3" [ref=e354]:
            - heading "Ring 3" [level=4] [ref=e355]
            - generic [ref=e356]:
              - generic [ref=e357]:
                - strong [ref=e358]: field-5
                - paragraph [ref=e359]: fertile
                - paragraph [ref=e360]: Locked · opens with Ring 3
              - generic [ref=e361]:
                - strong [ref=e362]: pasture-3
                - paragraph [ref=e363]: pasture
                - paragraph [ref=e364]: Locked · opens with Ring 3
              - generic [ref=e365]:
                - strong [ref=e366]: meadow-3
                - paragraph [ref=e367]: meadow
                - paragraph [ref=e368]: Locked · opens with Ring 3
              - generic [ref=e369]:
                - strong [ref=e370]: forest-4
                - paragraph [ref=e371]: forest
                - paragraph [ref=e372]: Locked · opens with Ring 3
              - generic [ref=e373]:
                - strong [ref=e374]: forest-5
                - paragraph [ref=e375]: forest
                - paragraph [ref=e376]: Locked · opens with Ring 3
              - generic [ref=e377]:
                - strong [ref=e378]: ore-3
                - paragraph [ref=e379]: ore
                - paragraph [ref=e380]: Locked · opens with Ring 3
              - generic [ref=e381]:
                - strong [ref=e382]: ore-4
                - paragraph [ref=e383]: ore
                - paragraph [ref=e384]: Locked · opens with Ring 3
              - generic [ref=e385]:
                - strong [ref=e386]: rock-3
                - paragraph [ref=e387]: rock
                - paragraph [ref=e388]: Locked · opens with Ring 3
              - generic [ref=e389]:
                - strong [ref=e390]: plain-6
                - paragraph [ref=e391]: plain
                - paragraph [ref=e392]: Locked · opens with Ring 3
              - generic [ref=e393]:
                - strong [ref=e394]: plain-7
                - paragraph [ref=e395]: plain
                - paragraph [ref=e396]: Locked · opens with Ring 3
        - region "Manage tile" [ref=e397]:
          - heading "forest-1 · forest" [level=3] [ref=e398]
          - paragraph [ref=e399]: Empty tile. Choose a compatible building.
          - paragraph [ref=e400]: Replace pays full cost and resets level and workers; no refund
          - generic [ref=e401]: Building type
          - combobox "Building type" [ref=e402]:
            - option "Sheep Pasture"
            - option "Herb Garden"
            - option "Quarry"
            - option "Weaver"
            - option "Farm"
            - option "Food Processor"
            - option "Logging Camp" [selected]
            - option "Iron Mine"
            - option "Goods Workshop"
          - paragraph [ref=e403]: "Requires forest terrain. Cost: 2 Gold, 0 Wood, 0 Iron. Upkeep: 7.5 Gold/week at level 1."
          - button "Build" [ref=e404] [cursor=pointer]
      - group [ref=e405]:
        - generic "Planning settings" [ref=e406] [cursor=pointer]
      - region "Outside world" [ref=e407]:
        - group [ref=e408]:
          - generic "Outside world" [ref=e409] [cursor=pointer]
```

# Test source

```ts
  1   | import { readdir, readFile } from 'node:fs/promises';
  2   | import { gzipSync } from 'node:zlib';
  3   | import { expect, test, type Page } from '@playwright/test';
  4   | import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
  5   | import { exportLife, go, importLife, keyActivate, makeLifeWithNpcs } from './character-life-navigation.helpers.ts';
  6   | 
  7   | // R-033: the 250 KB budget counts the first download (owner: "Lần tải đầu").
  8   | const BUDGET = 250_000;
  9   | const failed = 'Could not load this panel.';
  10  | // The eight panels load when opened; HEADROOM-01 keeps the next-week control eager.
  11  | const PANELS = ['MansionPanel', 'MarketPanel', 'WorkshopPanel', 'NpcSheet', 'EquipmentView', 'RolePicker', 'AcquisitionPanel', 'SoloWeekReport'];
  12  | // CharacterCreation and CityFallen retain their eager recovery controls (R-033 Correction 3).
  13  | const EAGER = ['CharacterCreation', 'CityFallen'];
  14  | const chunk = (component: string) => new RegExp(`^assets/${component}-[^/]+[.]js$`);
  15  | 
  16  | async function firstDownload() {
  17  |   const html = await readFile('packages/ui/dist/index.html', 'utf8');
  18  |   const tags = html.match(/<(script|link)\b[^>]*>/g) ?? [];
  19  |   const files = tags.flatMap(tag => {
  20  |     const url = /\s(?:src|href)="\/(assets\/[^"]+\.(?:js|css))"/.exec(tag)?.[1];
  21  |     if (!url) return [];
  22  |     if (tag.startsWith('<script')) return /\stype="module"/.test(tag) ? [url] : [];
  23  |     return /\srel="(?:modulepreload|stylesheet)"/.test(tag) ? [url] : [];
  24  |   });
  25  |   let gzip = 0;
  26  |   for (const file of files) gzip += gzipSync(await readFile(`packages/ui/dist/${file}`)).length;
  27  |   return { files: files.sort(), gzip };
  28  | }
  29  | 
  30  | function watchAssets(page: Page) {
  31  |   const requested = new Set<string>();
  32  |   page.on('request', request => {
  33  |     const path = new URL(request.url()).pathname.slice(1);
  34  |     if (/^assets\/[^/]+\.(?:js|css)$/.test(path)) requested.add(path);
  35  |   });
  36  |   return requested;
  37  | }
  38  | 
  39  | const loaded = (requested: Set<string>, component: string) => [...requested].some(path => chunk(component).test(path));
  40  | 
  41  | async function startGame(page: Page) {
  42  |   const requested = watchAssets(page);
  43  |   await page.goto('/');
  44  |   await importLife(page, makeLifeWithNpcs());
  45  |   await page.waitForLoadState('networkidle');
  46  |   return requested;
  47  | }
  48  | 
  49  | test('the first download is under 250,000 B gzip', async () => {
  50  |   const { files, gzip } = await firstDownload();
  51  |   test.info().annotations.push({ type: 'first-download', description: `${gzip} B gzip: ${files.join(', ')}` });
  52  |   expect(files.length).toBeGreaterThan(0);
  53  |   const assets = (await readdir('packages/ui/dist/assets')).map(name => `assets/${name}`);
  54  |   for (const component of PANELS) {
  55  |     expect.soft(assets.some(path => chunk(component).test(path)), `${component} has its own file`).toBe(true);
  56  |     expect(files.some(path => chunk(component).test(path)), `${component} is not in the first download`).toBe(false);
  57  |   }
  58  |   for (const component of EAGER) expect(assets.some(path => chunk(component).test(path)), `${component} has no file of its own`).toBe(false);
  59  |   expect.soft(gzip).toBeLessThan(BUDGET);
  60  | });
  61  | 
  62  | test('the game screen requests no file beyond the first download until a panel opens', async ({ page }) => {
  63  |   const requested = await startGame(page);
> 64  |   expect([...requested].sort()).toEqual((await firstDownload()).files);
      |                                 ^ Error: expect(received).toEqual(expected) // deep equality
  65  |   for (const component of PANELS) expect(loaded(requested, component), `${component} requested at start-up`).toBe(false);
  66  | });
  67  | 
  68  | test('opening a panel loads its own file', async ({ page }) => {
  69  |   const requested = await startGame(page);
  70  |   await go(page, 'city');
  71  |   expect(loaded(requested, 'MansionPanel')).toBe(false);
  72  |   await keyActivate(page, page.getByTestId('trial-tile-estate-1'));
  73  |   await expect(page.getByRole('region', { name: 'Mansion rooms' })).toBeVisible();
  74  |   expect(loaded(requested, 'MansionPanel')).toBe(true);
  75  |   await go(page, 'session');
  76  |   await page.getByRole('button', { name: 'Options', exact: true }).click();
  77  |   await expect(page.getByRole('region', { name: 'Error log', exact: true })).toBeVisible();
  78  |   await expect(page.getByText(failed)).toHaveCount(0);
  79  |   expect(loaded(requested, 'SoloWeekReport')).toBe(false);
  80  |   await go(page, 'reports');
  81  |   await expect(page.getByRole('region', { name: 'Weekly city report', exact: true }).getByText('No resolved week yet', { exact: true })).toBeVisible();
  82  |   expect(loaded(requested, 'SoloWeekReport')).toBe(true);
  83  | });
  84  | 
  85  | test('a panel that fails to load shows a message, logs once and the game keeps working', async ({ page }) => {
  86  |   await page.route('**/assets/MansionPanel-*.js', route => route.abort());
  87  |   await startGame(page);
  88  |   await go(page, 'city');
  89  |   await keyActivate(page, page.getByTestId('trial-tile-estate-1'));
  90  |   await expect(page.getByText(failed)).toBeVisible();
  91  |   await go(page, 'session');
  92  |   await page.getByRole('button', { name: 'Options', exact: true }).click();
  93  |   const log = page.getByRole('region', { name: 'Error log', exact: true });
  94  |   const entry = log.getByRole('listitem').filter({ hasText: 'PANEL_LOAD_FAILED' });
  95  |   await expect(entry).toHaveCount(1);
  96  |   await expect(entry).toContainText(/Occurrences: 1 ·/);
  97  |   await go(page, 'reports');
  98  |   await page.getByTestId('life-end-week').click();
  99  |   await expect(page.getByRole('heading', { name: 'Week 1 · Year 1 report', exact: true })).toBeVisible();
  100 |   await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  101 |   await expect(page.getByTestId('life-end-week')).toHaveText('End Week');
  102 | });
  103 | 
  104 | test('a report file that fails to load logs once and leaves next week saving and End Week usable', async ({ page }) => {
  105 |   let reportRequests = 0;
  106 |   await page.route('**/assets/SoloWeekReport-*.js', async route => {
  107 |     reportRequests++;
  108 |     await route.abort();
  109 |   });
  110 |   await startGame(page);
  111 |   await go(page, 'session');
  112 |   await page.getByRole('button', { name: 'Options', exact: true }).click();
  113 |   const options = page.getByRole('dialog', { name: 'Options', exact: true });
  114 |   await options.getByLabel('Autosave', { exact: true }).uncheck();
  115 |   await expect(options.getByLabel('Autosave', { exact: true })).not.toBeChecked();
  116 |   await options.getByRole('button', { name: 'Close', exact: true }).click();
  117 |   const initial = await exportLife(page);
  118 |   const ended = executeCharacterLifeCommand(initial, {
  119 |     type: 'END_WEEK', expectedRevision: initial.city.revision, expectedWeek: initial.city.world.week,
  120 |   });
  121 |   expect(ended.success).toBe(true);
  122 |   if (!ended.success) throw Error(ended.error.message);
  123 |   await go(page, 'city');
  124 |   await keyActivate(page, page.getByTestId('life-end-week'));
  125 |   const reports = page.locator('[data-life-view="reports"]');
  126 |   await expect(reports).toBeVisible();
  127 |   await expect(reports.getByRole('alert')).toHaveText(failed);
  128 |   const firstLoadRequests = reportRequests;
  129 |   expect(firstLoadRequests).toBeGreaterThan(0);
  130 |   await expect(page.locator('#life-reports-heading')).toBeFocused();
  131 |   const nextWeek = reports.getByRole('button', { name: 'Plan next week', exact: true });
  132 |   await expect(nextWeek).toHaveAttribute('aria-disabled', 'false');
  133 |   const planned = executeCharacterLifeCommand(ended.next, {
  134 |     type: 'NEXT_WEEK', expectedRevision: ended.next.city.revision,
  135 |   });
  136 |   expect(planned.success).toBe(true);
  137 |   if (!planned.success) throw Error(planned.error.message);
  138 |   await keyActivate(page, nextWeek);
  139 |   await page.keyboard.press('Enter');
  140 |   await expect(nextWeek).toBeFocused();
  141 |   await expect(nextWeek).toHaveAttribute('aria-disabled', 'true');
  142 |   await expect(page.getByTestId('life-end-week')).toHaveText('End Week');
  143 |   expect(await exportLife(page)).toStrictEqual(planned.next);
  144 |   const checkpoints = page.getByRole('region', { name: 'Planning checkpoints', exact: true });
  145 |   const save = checkpoints.getByRole('button', { name: 'Save locally', exact: true });
  146 |   await expect(save).toBeEnabled();
  147 |   await save.click();
  148 |   await expect(checkpoints.getByRole('status')).toHaveText('Saved in this browser.');
  149 |   expect(await exportLife(page)).toStrictEqual(planned.next);
  150 |   const { version } = JSON.parse(await readFile('packages/ui/package.json', 'utf8'));
  151 |   async function expectOnePanelError() {
  152 |     const log = page.getByRole('region', { name: 'Error log', exact: true });
  153 |     await expect(log).toBeVisible();
  154 |     const entry = log.getByRole('listitem');
  155 |     await expect(entry).toHaveCount(1);
  156 |     const paragraphs = entry.locator(':scope > p');
  157 |     await expect(paragraphs).toHaveCount(5);
  158 |     await expect(paragraphs.nth(0)).toHaveText('exception · PANEL_LOAD_FAILED');
  159 |     await expect(paragraphs.nth(1)).toHaveText('A game panel could not be loaded. Reload the game or download this log for review.');
  160 |     await expect(paragraphs.nth(2)).toHaveText('weekly · RUNTIME · Week 2');
  161 |     await expect(paragraphs.nth(4)).toHaveText(`Occurrences: 1 · App version: ${version} · Build unavailable`);
  162 |     const times = paragraphs.nth(3).locator('time');
  163 |     await expect(times).toHaveCount(2);
  164 |     const timestamps = await times.allTextContents();
```