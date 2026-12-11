# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: character-life-navigation-accessibility.spec.ts >> Goods stock accessibility at 1280px
- Location: tests\e2e\character-life-navigation-accessibility.spec.ts:8:3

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
        - paragraph [ref=e8]: Week 2 · Year 1 · Report
        - paragraph [ref=e9]: Health 100 / 100 · Regen +1/week
        - generic [ref=e10]:
          - generic [ref=e11]: Gold 140.755
          - generic [ref=e12]: Money 0
        - button "Report open — Plan next week in Report" [disabled] [ref=e13]
        - paragraph [ref=e14]: Week 1 · Year 1 report open. Choose Plan next week in Report before changing the plan.
        - status [ref=e15]: Week 1 · Year 1 report ready.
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
            - heading "Week 1 · Year 1 report" [level=2] [ref=e38]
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
                - definition [ref=e62]: Stress 20 → 19 · Arousal 0 → 0 · Lust 0 · Points 0 / 1 · Grace active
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
                - paragraph [ref=e93]: "Tax: 24 Gold. Upkeep covered: 2 Gold; unfunded: 0 Gold (no debt). Farm batch payment: 2 Gold; extra Farm upkeep: 0 Gold."
              - group [ref=e94]:
                - generic "How this is calculated" [ref=e95] [cursor=pointer]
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
                - paragraph [ref=e151]: "Goods stock: opening 30 · produced 0 · distributed 1.45 · closing 28.55. Demand 1.45; unmet 0; capacity 2; limited by none."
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
                      - cell "120" [ref=e165]
                      - cell "20.755" [ref=e166]
                      - cell "140.755" [ref=e167]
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
                - definition [ref=e234]: 80 → 82
              - generic [ref=e235]:
                - term [ref=e236]: Makers
                - definition [ref=e237]: 80 → 82
              - generic [ref=e238]:
                - term [ref=e239]: Luminaries
                - definition [ref=e240]: 80 → 82
              - generic [ref=e241]:
                - term [ref=e242]: Merchants
                - definition [ref=e243]: 80 → 82
            - group [ref=e244]:
              - generic "Details" [ref=e245] [cursor=pointer]
              - generic [ref=e246]:
                - heading "Population and happiness" [level=3] [ref=e247]
                - paragraph [ref=e248]: "Population: 100 → 100 · 0 arrivals · Available next week."
                - paragraph [ref=e249]: "Happiness: 80 → 82."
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
                        - cell "80 → 82" [ref=e270]
                        - cell "0" [ref=e271]
                        - cell "0" [ref=e272]
                        - cell "0" [ref=e273]
                      - row [ref=e274]:
                        - rowheader "Makers" [ref=e275]
                        - cell "100%" [ref=e276]
                        - cell "100%" [ref=e277]
                        - cell "—" [ref=e278]
                        - cell "80 → 82" [ref=e279]
                        - cell "0" [ref=e280]
                        - cell "0" [ref=e281]
                        - cell "0" [ref=e282]
                      - row [ref=e283]:
                        - rowheader "Luminaries" [ref=e284]
                        - cell "100%" [ref=e285]
                        - cell "100%" [ref=e286]
                        - cell "—" [ref=e287]
                        - cell "80 → 82" [ref=e288]
                        - cell "0" [ref=e289]
                        - cell "0" [ref=e290]
                        - cell "0" [ref=e291]
                      - row [ref=e292]:
                        - rowheader "Merchants" [ref=e293]
                        - cell "100%" [ref=e294]
                        - cell "100%" [ref=e295]
                        - cell "—" [ref=e296]
                        - cell "80 → 82" [ref=e297]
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
            - generic [ref=e319]: News
            - heading "The streets are quiet" [level=3] [ref=e320]
            - generic [ref=e321]:
              - generic [ref=e322]:
                - term [ref=e323]: Security
                - definition [ref=e324]: 30 → 25
              - generic [ref=e325]:
                - term [ref=e326]: Crime
                - definition [ref=e327]: 10 → 5
              - generic [ref=e328]:
                - term [ref=e329]: Authority
                - definition [ref=e330]: 50 → 47
              - term [ref=e332]: "Garrison: 0 soldiers, Security +0."
            - group [ref=e333]:
              - generic "Details" [ref=e334] [cursor=pointer]
              - region "Order" [ref=e335]:
                - heading "Order" [level=3] [ref=e336]
                - paragraph [ref=e337]: "Garrison: 0 soldiers, Security +0."
                - paragraph [ref=e338]: Security 30 → 25 (target 10)
                - paragraph [ref=e339]: Crime 10 → 5 (target 0)
                - paragraph [ref=e340]: Authority 50 → 47 (target 40)
                - group [ref=e341]:
                  - generic "Order calculation" [ref=e342] [cursor=pointer]
                  - generic [ref=e343]:
                    - generic [ref=e344]:
                      - term [ref=e345]: taxModifierBps
                      - definition [ref=e346]: "0"
                    - generic [ref=e347]:
                      - term [ref=e348]: taxDeltaMilli
                      - definition [ref=e349]: "0"
                    - generic [ref=e350]:
                      - term [ref=e351]: arrivalsBudgetBefore
                      - definition [ref=e352]: "0"
                    - generic [ref=e353]:
                      - term [ref=e354]: arrivalsBudgetAfter
                      - definition [ref=e355]: "0"
                    - generic [ref=e356]:
                      - term [ref=e357]: tensionAdded
                      - definition [ref=e358]: "0"
                    - generic [ref=e359]:
                      - term [ref=e360]: satisfactionLost
                      - definition [ref=e361]: "0"
              - region "Crime" [ref=e362]:
                - heading "Crime" [level=3] [ref=e363]
                - paragraph [ref=e364]: A quiet week on the streets.
          - region "Word from the streets" [ref=e365]:
            - paragraph [ref=e366]: Word from the streets
            - generic [ref=e368]: News
            - heading "The streets are calm" [level=3] [ref=e369]
            - generic [ref=e370]:
              - generic [ref=e371]:
                - term [ref=e372]: Tension
                - definition [ref=e373]: 0 → 0
              - generic [ref=e374]:
                - term [ref=e375]: Desperation
                - definition [ref=e376]: 0 → 0
            - group [ref=e377]:
              - generic "Details" [ref=e378] [cursor=pointer]
              - region "Crisis" [ref=e379]:
                - heading "Crisis" [level=3] [ref=e380]
        - paragraph [aria-hidden] [ref=e381]: Your steward
        - button "Plan next week" [active] [ref=e382] [cursor=pointer]
```

# Test source

```ts
  1   | import { expect, test, type Locator, type Page } from '@playwright/test';
  2   | import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
  3   | import { writeFile } from 'node:fs/promises';
  4   | import { emptyAcquisition, SOCIETY_RULESET } from '../../packages/core/src/index.ts';
  5   | import { BROWSER_NPC_IDS, makeLifeWithNpcs, characterPanel, characterTabs, characterWindow, charactersView, expectReport, go, importLife, keyActivate, keyGo, makeLife, reportFixture, reportRegion, selectArea, selectPerson, tabTo, turnStatuses, watchTurnStatus } from './character-life-navigation.helpers.ts';
  6   | 
  7   | for (const viewport of [{ width: 375, height: 812 }, { width: 1280, height: 900 }]) {
  8   |   test(`Goods stock accessibility at ${viewport.width}px`, async ({ page }, info) => {
  9   |     test.setTimeout(120000);
  10  |     await page.setViewportSize(viewport); await page.goto('/?mode=world-life');
  11  |     await importLife(page, makeLife(20261028));
  12  |     const failures: string[] = [], measurements: Measurement[] = [], focus: unknown[] = [];
  13  |     const capture = async () => { const m = await measure(page.getByTestId('life-shell')); measurements.push(m); audit(m, failures); await auditTabOrder(page, failures, focus); };
  14  |     await keyActivate(page, page.getByText('Food requirements', { exact: true }));
  15  |     await keyActivate(page, page.getByText('Goods requirements', { exact: true }));
  16  |     await capture();
  17  |     await keyGo(page, 'help');
  18  |     for (const summary of await page.locator('[data-life-view="help"] summary').all()) await keyActivate(page, summary);
  19  |     await capture();
  20  |     await keyGo(page, 'session'); await capture();
  21  |     await keyActivate(page, page.getByTestId('life-end-week'));
  22  |     for (const summary of await reportRegion(page).locator('summary').all()) await keyActivate(page, summary);
  23  |     await capture();
  24  |     const path = info.outputPath('goods-accessibility.json');
  25  |     await writeFile(path, JSON.stringify({ viewport, measurements, focus, failures }, null, 2));
  26  |     await info.attach('goods-accessibility', { path, contentType: 'application/json' });
> 27  |     expect([...new Set(failures)]).toEqual([]);
      |                                    ^ Error: expect(received).toEqual(expected) // deep equality
  28  |   });
  29  | }
  30  | 
  31  | function contrast(a: number[], b: number[]) {
  32  |   const luminance = (rgb: number[]) => rgb.reduce((sum, c, i) => {
  33  |     const s = c / 255;
  34  |     return sum + (s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4) * [.2126, .7152, .0722][i];
  35  |   }, 0);
  36  |   const [x, y] = [luminance(a), luminance(b)];
  37  |   return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
  38  | }
  39  | 
  40  | // Measure actual rendered text, alpha/opacity composites and panel/control geometry.
  41  | async function measure(root: Locator) {
  42  |   return root.evaluate(root => {
  43  |     const rgb = (s: string) => s.match(/[\d.]+/g)!.map(Number);
  44  |     const over = (fg: number[], bg: number[]) => fg.slice(0, 3).map((v, i) => v * (fg[3] ?? 1) + bg[i] * (1 - (fg[3] ?? 1)));
  45  |     const colors = (el: Element) => {
  46  |       const ancestors: Element[] = [];
  47  |       for (let p = el.parentElement; p; p = p.parentElement) ancestors.unshift(p);
  48  |       let adjacent = [255, 255, 255];
  49  |       for (const p of ancestors) adjacent = over(rgb(getComputedStyle(p).backgroundColor), adjacent);
  50  |       const css = getComputedStyle(el), opacity = Number(css.opacity), bg = over(rgb(css.backgroundColor), adjacent);
  51  |       const composite = (color: string, backdrop: number[]) => over([...over(rgb(color), bg), opacity], backdrop);
  52  |       return { fg: composite(css.color, adjacent), bg: over([...bg, opacity], adjacent), adjacent,
  53  |         border: composite(css.borderTopColor, adjacent), outline: over([...over(rgb(css.outlineColor), adjacent), opacity], adjacent) };
  54  |     };
  55  |     const modal = document.querySelector('dialog:modal');
  56  |     const visible = (el: Element) => (!modal || modal.contains(el)) && !!el.getClientRects().length && !el.closest('[hidden]') && getComputedStyle(el).visibility !== 'hidden';
  57  |     const clipping: string[] = [], texts = [];
  58  |     const viewport = document.documentElement.clientWidth;
  59  |     const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  60  |     let rangeCount = 0;
  61  |     for (let node = walker.nextNode(); node; node = walker.nextNode()) {
  62  |       const el = node.parentElement!;
  63  |       if (!node.textContent?.trim() || !visible(el) || el.closest('option,script,style')) continue;
  64  |       const range = document.createRange(); range.selectNodeContents(node);
  65  |       const rects = [...range.getClientRects()].filter(r => r.width && r.height);
  66  |       if (!rects.length) continue;
  67  |       const ledger = el.closest('.ledger, .table-scroll');
  68  |       const panel = el.closest('.card') ?? root;
  69  |       const panelBox = panel.getBoundingClientRect();
  70  |       texts.push({ label: node.textContent.trim().slice(0, 50), ...colors(el), inactive: !!el.closest(':disabled,[aria-disabled="true"]'), size: parseFloat(getComputedStyle(el).fontSize),
  71  |         rects: rects.map(r => ({ left: r.left, right: r.right, top: r.top, bottom: r.bottom })), panel: { left: panelBox.left, right: panelBox.right } });
  72  |       for (const r of rects) {
  73  |         rangeCount++;
  74  |         if (!ledger && (r.left < -1 || r.right > viewport + 1 || r.left < panelBox.left - 1 || r.right > panelBox.right + 1)) clipping.push(`text outside panel/viewport: ${node.textContent.trim().slice(0, 45)}`);
  75  |         for (let p = el; p; p = p.parentElement!) {
  76  |           const c = getComputedStyle(p), b = p.getBoundingClientRect();
  77  |           if (!ledger && /hidden|clip|auto|scroll/.test(c.overflowX) && (r.left < b.left - 1 || r.right > b.right + 1)) clipping.push(`text clipped x: ${node.textContent.trim().slice(0, 45)}`);
  78  |           if (/hidden|clip/.test(c.overflowY) && (r.top < b.top - 1 || r.bottom > b.bottom + 1)) clipping.push('text clipped y');
  79  |           if (p.matches(':modal')) break;
  80  |         }
  81  |       }
  82  |     }
  83  |     const controls = [...root.querySelectorAll<HTMLElement>('button,input,select,summary,a[href],[tabindex="0"]')].filter(visible).map(el => {
  84  |       const css = getComputedStyle(el), r = el.getBoundingClientRect(), panel = (el.closest('.card') ?? root).getBoundingClientRect();
  85  |       if (r.left < -1 || r.right > viewport + 1 || r.left < panel.left - 1 || r.right > panel.right + 1) clipping.push(`control clipped: ${el.id || el.textContent?.slice(0, 40)}`);
  86  |       return { label: el.id || el.textContent?.trim().slice(0, 50) || el.tagName, width: r.width, height: r.height,
  87  |         tag: el.tagName, boundary: el.matches('button,input,select'), inactive: el.matches(':disabled,[aria-disabled="true"]'),
  88  |         selected: el.matches('[aria-pressed="true"],[aria-selected="true"],[aria-current="page"]'),
  89  |         fontWeight: Number(css.fontWeight), borderWidth: parseFloat(css.borderTopWidth), ...colors(el) };
  90  |     });
  91  |     return { width: innerWidth, rangeCount, clipping, texts, controls,
  92  |       animation: [...root.querySelectorAll('*')].filter(visible).filter(el => { const css = getComputedStyle(el); return css.animationName !== 'none' || css.scrollBehavior === 'smooth'; }).length };
  93  |   });
  94  | }
  95  | 
  96  | type Measurement = Awaited<ReturnType<typeof measure>>;
  97  | function audit(m: Measurement, failures: string[]) {
  98  |   failures.push(...m.clipping);
  99  |   if (m.animation) failures.push('animation or smooth scrolling');
  100 |   for (const t of m.texts) {
  101 |     const ratio = contrast(t.fg, t.bg);
  102 |     if (ratio < (t.inactive ? 3 : 4.5)) failures.push(`text contrast ${ratio.toFixed(3)}: ${t.label}`);
  103 |     if (t.size < 14) failures.push(`text below 14px: ${t.label}`);
  104 |   }
  105 |   for (const c of m.controls) {
  106 |     const turn = c.label === 'life-end-week' || c.label === 'Plan next week';
  107 |     if (c.width < (turn ? 44 : 24) || c.height < (turn ? 44 : 24)) failures.push(`target ${c.width}x${c.height}: ${c.label}`);
  108 |     if (c.boundary && Math.max(contrast(c.border, c.adjacent), contrast(c.bg, c.adjacent)) < 3) failures.push(`control boundary below 3: ${c.label}`);
  109 |     if (c.selected && c.fontWeight < 600 && c.borderWidth < 3) failures.push(`selected only by color: ${c.label}`);
  110 |   }
  111 | }
  112 | 
  113 | async function auditTabOrder(page: Page, failures: string[], samples: unknown[]) {
  114 |   const controls = page.getByTestId('life-shell').locator(':is(button:not(:disabled),input:not(:disabled),select:not(:disabled),summary,a[href],[tabindex="0"]):visible');
  115 |   const targets = await controls.all();
  116 |   for (const target of targets) {
  117 |     if (!await target.isVisible() || await target.getAttribute('tabindex') === '-1') continue;
  118 |     if (!await target.evaluate(node => { const modal = document.querySelector('dialog:modal'); return !modal || modal.contains(node); })) continue;
  119 |     await tabTo(page, target);
  120 |     const focus = await target.evaluate(el => {
  121 |       const r = el.getBoundingClientRect(), css = getComputedStyle(el);
  122 |       const clips: string[] = [];
  123 |       // Include the outline, not just the content box, in scroll-container clipping checks.
  124 |       const margin = parseFloat(css.outlineWidth) + parseFloat(css.outlineOffset);
  125 |       for (let p = el.parentElement; p; p = p.parentElement) {
  126 |         const c = getComputedStyle(p), b = p.getBoundingClientRect();
  127 |         if (/auto|scroll|hidden|clip/.test(c.overflowY) && (r.top - margin < b.top - 1 || r.bottom + margin > b.bottom + 1)) clips.push(`focus clipped vertically by ${p.tagName}: ${b.top}..${b.bottom}`);
```