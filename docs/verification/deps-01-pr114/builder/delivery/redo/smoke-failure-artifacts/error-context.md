# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: character-life-navigation-accessibility.spec.ts >> accessibility at 375px >> life shell accessibility baseline
- Location: tests\e2e\character-life-navigation-accessibility.spec.ts:252:5

# Error details

```
Test timeout of 300000ms exceeded.
```

```
Error: locator.evaluate: Test timeout of 300000ms exceeded.
Call log:
  - waiting for getByTestId('life-shell').locator(':is(button:not(:disabled),input:not(:disabled),select:not(:disabled),summary,a[href],[tabindex="0"]):visible').nth(5)
    - locator resolved to visible <button id="life-nav-help" class="ledger-plaque svelte-w9sbey">Help</button>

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
          - generic [ref=e11]: Gold 137.755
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
        - button "Help" [active] [ref=e22] [cursor=pointer]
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
                - table [ref=e67]:
                  - caption [ref=e68]: Legendary rewards
                  - rowgroup [ref=e69]:
                    - row [ref=e70]:
                      - columnheader "Goal" [ref=e71]
                      - columnheader "Item" [ref=e72]
                  - rowgroup
                - paragraph [ref=e73]: No Legendary reward delivered this week.
                - table [ref=e74]:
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
                - term [ref=e109]: Item found
                - definition [ref=e110]: Masterwork necklace · inventory
              - generic [ref=e111]:
                - term [ref=e112]: Food eaten
                - definition [ref=e113]: 4 of 4
              - generic [ref=e114]:
                - term [ref=e115]: Goods served
                - definition [ref=e116]: 1.45 of 1.45
            - group [ref=e117]:
              - generic "Details" [ref=e118] [cursor=pointer]
              - region "Quartermaster item details" [ref=e119]:
                - heading "Items this week" [level=4] [ref=e120]
                - table [ref=e121]:
                  - caption [ref=e122]: Materials this week
                  - rowgroup [ref=e123]:
                    - row [ref=e124]:
                      - columnheader "Plot" [ref=e125]
                      - columnheader "Material" [ref=e126]
                      - columnheader "Outcome" [ref=e127]
                  - rowgroup
                - paragraph [ref=e128]: No materials found.
                - table [ref=e129]:
                  - caption [ref=e130]: Item found
                  - rowgroup [ref=e131]:
                    - row [ref=e132]:
                      - columnheader "Item" [ref=e133]
                      - columnheader "Outcome" [ref=e134]
                  - rowgroup [ref=e135]:
                    - row [ref=e136]:
                      - cell "Masterwork necklace" [ref=e137]
                      - cell "Inventory" [ref=e138]
                - table [ref=e139]:
                  - caption [ref=e140]: Expired items
                  - rowgroup [ref=e141]:
                    - row [ref=e142]:
                      - columnheader "Item" [ref=e143]
                  - rowgroup
                - paragraph [ref=e144]: No items expired.
                - group "Recovery this week" [ref=e145]:
                  - generic [ref=e146]:
                    - term [ref=e147]: Hospital operated
                    - definition [ref=e148]: "No"
                  - generic [ref=e149]:
                    - term [ref=e150]: Regeneration
                    - definition [ref=e151]: "+1"
              - generic [ref=e152]:
                - heading "Needs and services" [level=3] [ref=e153]
                - paragraph [ref=e154]: "Food consumed: 4 / 4 · 100%."
                - paragraph [ref=e155]: "Food unmet: 0."
                - paragraph [ref=e156]: "Goods service: 1.45 / 1.45 · 100%. Materials used once: 0 Wood, 0 Iron. Revenue: 2.755 Gold."
                - paragraph [ref=e157]: "Goods stock: opening 30 · produced 0 · distributed 1.45 · closing 28.55. Demand 1.45; unmet 0; capacity 2; limited by none."
                - paragraph [ref=e158]: "Goods unmet: 0."
              - region "Weekly stock ledger scroll area" [ref=e159]:
                - table [ref=e160]:
                  - caption [ref=e161]: Weekly stock ledger
                  - rowgroup [ref=e162]:
                    - row [ref=e163]:
                      - columnheader "Stock" [ref=e164]
                      - columnheader "Before" [ref=e165]
                      - columnheader "Stock change" [ref=e166]
                      - columnheader "After" [ref=e167]
                  - rowgroup [ref=e168]:
                    - row [ref=e169]:
                      - rowheader "gold" [ref=e170]
                      - cell "120" [ref=e171]
                      - cell "17.755" [ref=e172]
                      - cell "137.755" [ref=e173]
                    - row [ref=e174]:
                      - rowheader "wheat" [ref=e175]
                      - cell "0" [ref=e176]
                      - cell "0" [ref=e177]
                      - cell "0" [ref=e178]
                    - row [ref=e179]:
                      - rowheader "food" [ref=e180]
                      - cell "40" [ref=e181]
                      - cell "0" [ref=e182]
                      - cell "40" [ref=e183]
                    - row [ref=e184]:
                      - rowheader "wood" [ref=e185]
                      - cell "8" [ref=e186]
                      - cell "0" [ref=e187]
                      - cell "8" [ref=e188]
                    - row [ref=e189]:
                      - rowheader "iron" [ref=e190]
                      - cell "4" [ref=e191]
                      - cell "0" [ref=e192]
                      - cell "4" [ref=e193]
              - group [ref=e194]:
                - generic "Building activity" [ref=e195] [cursor=pointer]
                - list [ref=e196]:
                  - listitem [ref=e197]: "field-1: Farm 2 batches; batch Gold credited against this Farm upkeep."
                  - listitem [ref=e198]: "plain-1: Food Processor 2 batches."
              - region "Outside report" [ref=e199]:
                - heading "Outside" [level=3] [ref=e200]
                - generic [ref=e201]:
                  - generic [ref=e202]:
                    - term [ref=e203]: wood produced
                    - definition [ref=e204]: "0"
                  - generic [ref=e205]:
                    - term [ref=e206]: iron produced
                    - definition [ref=e207]: "0"
                  - generic [ref=e208]:
                    - term [ref=e209]: stone produced
                    - definition [ref=e210]: "0"
                  - generic [ref=e211]:
                    - term [ref=e212]: wool produced
                    - definition [ref=e213]: "0"
                  - generic [ref=e214]:
                    - term [ref=e215]: herbs produced
                    - definition [ref=e216]: "0"
                  - generic [ref=e217]:
                    - term [ref=e218]: cloth produced
                    - definition [ref=e219]: "0"
                  - generic [ref=e220]:
                    - term [ref=e221]: stone stock before / after
                    - definition [ref=e222]: 0 / 0
                  - generic [ref=e223]:
                    - term [ref=e224]: wool stock before / after
                    - definition [ref=e225]: 0 / 0
                  - generic [ref=e226]:
                    - term [ref=e227]: cloth stock before / after
                    - definition [ref=e228]: 0 / 0
                  - generic [ref=e229]:
                    - term [ref=e230]: herbs stock before / after
                    - definition [ref=e231]: 0 / 0
          - region "Census clerk" [ref=e232]:
            - paragraph [ref=e233]: Census clerk
            - generic [ref=e235]: News
            - heading "The census is unchanged" [level=3] [ref=e236]
            - generic [ref=e237]:
              - generic [ref=e238]:
                - term [ref=e239]: Free residents
                - definition [ref=e240]: 80 → 82
              - generic [ref=e241]:
                - term [ref=e242]: Makers
                - definition [ref=e243]: 80 → 82
              - generic [ref=e244]:
                - term [ref=e245]: Luminaries
                - definition [ref=e246]: 80 → 82
              - generic [ref=e247]:
                - term [ref=e248]: Merchants
                - definition [ref=e249]: 80 → 82
            - group [ref=e250]:
              - generic "Details" [ref=e251] [cursor=pointer]
              - generic [ref=e252]:
                - heading "Population and happiness" [level=3] [ref=e253]
                - paragraph [ref=e254]: "Population: 100 → 100 · 0 arrivals · Available next week."
                - paragraph [ref=e255]: "Happiness: 80 → 82."
              - region "Society this week" [ref=e256]:
                - region "Classes this week scroll area" [ref=e257]:
                  - table [ref=e258]:
                    - caption [ref=e259]: Classes this week
                    - rowgroup [ref=e260]:
                      - row [ref=e261]:
                        - columnheader "Class" [ref=e262]
                        - columnheader "Food" [ref=e263]
                        - columnheader "Goods" [ref=e264]
                        - columnheader "Luxury" [ref=e265]
                        - columnheader "Satisfaction" [ref=e266]
                        - columnheader "Arrivals" [ref=e267]
                        - columnheader "Trained" [ref=e268]
                        - columnheader "Enslaved" [ref=e269]
                    - rowgroup [ref=e270]:
                      - row [ref=e271]:
                        - rowheader "Free residents" [ref=e272]
                        - cell "100%" [ref=e273]
                        - cell "100%" [ref=e274]
                        - cell "—" [ref=e275]
                        - cell "80 → 82" [ref=e276]
                        - cell "0" [ref=e277]
                        - cell "0" [ref=e278]
                        - cell "0" [ref=e279]
                      - row [ref=e280]:
                        - rowheader "Makers" [ref=e281]
                        - cell "100%" [ref=e282]
                        - cell "100%" [ref=e283]
                        - cell "—" [ref=e284]
                        - cell "80 → 82" [ref=e285]
                        - cell "0" [ref=e286]
                        - cell "0" [ref=e287]
                        - cell "0" [ref=e288]
                      - row [ref=e289]:
                        - rowheader "Luminaries" [ref=e290]
                        - cell "100%" [ref=e291]
                        - cell "100%" [ref=e292]
                        - cell "—" [ref=e293]
                        - cell "80 → 82" [ref=e294]
                        - cell "0" [ref=e295]
                        - cell "0" [ref=e296]
                        - cell "0" [ref=e297]
                      - row [ref=e298]:
                        - rowheader "Merchants" [ref=e299]
                        - cell "100%" [ref=e300]
                        - cell "100%" [ref=e301]
                        - cell "—" [ref=e302]
                        - cell "80 → 82" [ref=e303]
                        - cell "0" [ref=e304]
                        - cell "0" [ref=e305]
                        - cell "0" [ref=e306]
                      - row [ref=e307]:
                        - rowheader "The Bound" [ref=e308]
                        - cell "100%" [ref=e309]
                        - cell "100%" [ref=e310]
                        - cell "—" [ref=e311]
                        - cell "80 → 80" [ref=e312]
                        - cell "0" [ref=e313]
                        - cell "0" [ref=e314]
                        - cell "0" [ref=e315]
                - list [ref=e316]:
                  - listitem [ref=e317]: Some Free residents had no work, so debt pressure rose.
                  - listitem [ref=e318]: Some Luminaries had no work, so debt pressure rose.
                  - listitem [ref=e319]: Some Merchants had no work, so debt pressure rose.
                - paragraph [ref=e320]: "Bound Desperation: 0 → 0"
                - paragraph [ref=e321]: "Luxury imported: 0. Training cost: 0 Gold."
          - region "Captain of the watch" [ref=e322]:
            - paragraph [ref=e323]: Captain of the watch
            - generic [ref=e325]: News
            - heading "The streets are quiet" [level=3] [ref=e326]
            - generic [ref=e327]:
              - generic [ref=e328]:
                - term [ref=e329]: Security
                - definition [ref=e330]: 30 → 25
              - generic [ref=e331]:
                - term [ref=e332]: Crime
                - definition [ref=e333]: 10 → 5
              - generic [ref=e334]:
                - term [ref=e335]: Authority
                - definition [ref=e336]: 50 → 47
              - term [ref=e338]: "Garrison: 0 soldiers, Security +0."
            - group [ref=e339]:
              - generic "Details" [ref=e340] [cursor=pointer]
              - region "Order" [ref=e341]:
                - heading "Order" [level=3] [ref=e342]
                - paragraph [ref=e343]: "Garrison: 0 soldiers, Security +0."
                - paragraph [ref=e344]: Security 30 → 25 (target 10)
                - paragraph [ref=e345]: Crime 10 → 5 (target 0)
                - paragraph [ref=e346]: Authority 50 → 47 (target 40)
                - group [ref=e347]:
                  - generic "Order calculation" [ref=e348] [cursor=pointer]
                  - generic [ref=e349]:
                    - generic [ref=e350]:
                      - term [ref=e351]: taxModifierBps
                      - definition [ref=e352]: "0"
                    - generic [ref=e353]:
                      - term [ref=e354]: taxDeltaMilli
                      - definition [ref=e355]: "0"
                    - generic [ref=e356]:
                      - term [ref=e357]: arrivalsBudgetBefore
                      - definition [ref=e358]: "0"
                    - generic [ref=e359]:
                      - term [ref=e360]: arrivalsBudgetAfter
                      - definition [ref=e361]: "0"
                    - generic [ref=e362]:
                      - term [ref=e363]: tensionAdded
                      - definition [ref=e364]: "0"
                    - generic [ref=e365]:
                      - term [ref=e366]: satisfactionLost
                      - definition [ref=e367]: "0"
              - region "Crime" [ref=e368]:
                - heading "Crime" [level=3] [ref=e369]
                - paragraph [ref=e370]: A quiet week on the streets.
          - region "Word from the streets" [ref=e371]:
            - paragraph [ref=e372]: Word from the streets
            - generic [ref=e374]: News
            - heading "The streets are calm" [level=3] [ref=e375]
            - generic [ref=e376]:
              - generic [ref=e377]:
                - term [ref=e378]: Tension
                - definition [ref=e379]: 0 → 0
              - generic [ref=e380]:
                - term [ref=e381]: Desperation
                - definition [ref=e382]: 0 → 0
            - group [ref=e383]:
              - generic "Details" [ref=e384] [cursor=pointer]
              - region "Crisis" [ref=e385]:
                - heading "Crisis" [level=3] [ref=e386]
        - region "Household activity" [ref=e387]:
          - heading "Household activity" [level=3] [ref=e388]
          - list [ref=e389]:
            - listitem [ref=e390]:
              - text: Recruited ·
              - strong [ref=e391]: Luriel Saffronpath
            - listitem [ref=e392]:
              - text: Recruited ·
              - strong [ref=e393]: Bressa Willowfen
            - listitem [ref=e394]:
              - text: Recruited ·
              - strong [ref=e395]: Elsara Emberloom
            - listitem [ref=e396]:
              - text: Wages paid ·
              - strong [ref=e397]: 3 Gold
        - paragraph [aria-hidden] [ref=e398]: Your steward
        - button "Plan next week" [ref=e399] [cursor=pointer]
```

# Test source

```ts
  20  |     await keyGo(page, 'session'); await capture();
  21  |     await keyActivate(page, page.getByTestId('life-end-week'));
  22  |     for (const summary of await reportRegion(page).locator('summary').all()) await keyActivate(page, summary);
  23  |     await capture();
  24  |     const path = info.outputPath('goods-accessibility.json');
  25  |     await writeFile(path, JSON.stringify({ viewport, measurements, focus, failures }, null, 2));
  26  |     await info.attach('goods-accessibility', { path, contentType: 'application/json' });
  27  |     expect([...new Set(failures)]).toEqual([]);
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
> 120 |     const focus = await target.evaluate(el => {
      |                                ^ Error: locator.evaluate: Test timeout of 300000ms exceeded.
  121 |       const r = el.getBoundingClientRect(), css = getComputedStyle(el);
  122 |       const clips: string[] = [];
  123 |       // Include the outline, not just the content box, in scroll-container clipping checks.
  124 |       const margin = parseFloat(css.outlineWidth) + parseFloat(css.outlineOffset);
  125 |       for (let p = el.parentElement; p; p = p.parentElement) {
  126 |         const c = getComputedStyle(p), b = p.getBoundingClientRect();
  127 |         if (/auto|scroll|hidden|clip/.test(c.overflowY) && (r.top - margin < b.top - 1 || r.bottom + margin > b.bottom + 1)) clips.push(`focus clipped vertically by ${p.tagName}: ${b.top}..${b.bottom}`);
  128 |         if (/auto|scroll|hidden|clip/.test(c.overflowX) && (r.left - margin < b.left - 1 || r.right + margin > b.right + 1)) clips.push(`focus clipped horizontally by ${p.tagName}: ${b.left}..${b.right}`);
  129 |         // Native top-layer content escapes ancestor clipping; the dialog itself still clips.
  130 |         if (p.matches(':modal')) break;
  131 |       }
  132 |       const color = (s: string) => s.match(/[\d.]+/g)!.map(Number);
  133 |       let p: Element | null = el.parentElement;
  134 |       while (p && color(getComputedStyle(p).backgroundColor)[3] === 0) p = p.parentElement;
  135 |       const bg = color(p ? getComputedStyle(p).backgroundColor : 'rgb(255,255,255)'), raw = color(css.outlineColor), opacity = Number(css.opacity);
  136 |       const rendered = raw.slice(0, 3).map((c, i) => c * (raw[3] ?? 1) * opacity + bg[i] * (1 - (raw[3] ?? 1) * opacity));
  137 |       return { clips, box: { left: r.left, right: r.right, top: r.top, bottom: r.bottom }, outline: parseFloat(css.outlineWidth), color: rendered, bg,
  138 |         inViewport: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight };
  139 |     });
  140 |     failures.push(...focus.clips);
  141 |     samples.push({ label: await target.textContent(), ...focus, ratio: contrast(focus.color, focus.bg) });
  142 |     if (!focus.inViewport || focus.outline < 3 || contrast(focus.color, focus.bg) < 3) failures.push(`focus visibility/contrast: ${await target.textContent()} ${JSON.stringify(focus)}`);
  143 |   }
  144 |   return targets.length;
  145 | }
  146 | 
  147 | // Native control text (value, placeholder, select display, file button/status) with every ancestor opacity group composited.
  148 | async function measureNativeControls(page: Page, state: string) {
  149 |   return page.getByTestId('life-shell').evaluate((shell, state) => {
  150 |     const rgb = (s: string) => { const m = s.match(/[\d.]+/g)!.map(Number); return m.length === 3 ? [...m, 1] : m; };
  151 |     const over = (fg: number[], bg: number[]) => bg.map((v, i) => fg[i] * fg[3] + v * (1 - fg[3]));
  152 |     const lerp = (under: number[], c: number[], o: number) => c.map((v, i) => v * o + under[i] * (1 - o));
  153 |     const modal = document.querySelector('dialog:modal');
  154 |     const visible = (el: Element) => (!modal || modal.contains(el)) && !!el.getClientRects().length && !el.closest('[hidden]') && getComputedStyle(el).visibility !== 'hidden';
  155 |     const opacityElements = [...document.querySelectorAll('*')].filter(el => visible(el) && Number(getComputedStyle(el).opacity) < 1)
  156 |       .map(el => ({ tag: el.tagName, id: el.id, text: el.textContent?.trim().slice(0, 40), opacity: getComputedStyle(el).opacity, hasDescendants: el.children.length > 0 }));
  157 |     // local(bgUnder) returns a colour in the element's own group space; resolve groups innermost-out.
  158 |     const render = (el: Element, local: (bg: number[]) => number[], includeSelfBg: boolean) => {
  159 |       const path: Element[] = []; for (let p: Element | null = el; p; p = p.parentElement) path.unshift(p);
  160 |       let bg = [255, 255, 255]; const groups: { o: number; under: number[] }[] = [];
  161 |       for (const n of path) {
  162 |         const css = getComputedStyle(n), o = Number(css.opacity);
  163 |         if (o < 1) groups.push({ o, under: bg });
  164 |         if (n !== el || includeSelfBg) bg = over(rgb(css.backgroundColor), bg);
  165 |       }
  166 |       let c = local(bg), b = bg;
  167 |       for (const g of groups.reverse()) { c = lerp(g.under, c, g.o); b = lerp(g.under, b, g.o); }
  168 |       return { color: c, backdrop: b, opacityGroups: groups.length };
  169 |     };
  170 |     const rows: Record<string, unknown>[] = [];
  171 |     for (const el of shell.querySelectorAll<HTMLElement>('input,select,textarea')) {
  172 |       if (!visible(el)) continue;
  173 |       const css = getComputedStyle(el), inactive = el.matches(':disabled');
  174 |       const label = `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}[${(el as HTMLInputElement).type}]`;
  175 |       const text = (part: string, value: string, fgCss: string, ownBgCss?: string) => {
  176 |         const base = (bg: number[]) => ownBgCss ? over(rgb(ownBgCss), bg) : bg;
  177 |         const r = render(el, bg => over(rgb(fgCss), base(bg)), true);
  178 |         rows.push({ state, label, part, text: value.slice(0, 40), inactive, fg: r.color, bg: render(el, base, true).color, opacityGroups: r.opacityGroups, fontSize: parseFloat(css.fontSize) });
  179 |       };
  180 |       if (el instanceof HTMLSelectElement) text('select displayed option', el.selectedOptions[0]?.textContent ?? '', css.color);
  181 |       else if (el instanceof HTMLInputElement && el.type === 'file') {
  182 |         const btn = getComputedStyle(el, '::file-selector-button');
  183 |         text('::file-selector-button text', 'Choose File', btn.color, btn.backgroundColor);
  184 |         text('file status text', el.files?.length ? el.files[0].name : 'No file chosen', css.color);
  185 |         rows.push({ state, label, part: '::file-selector-button boundary', inactive, borderWidth: btn.borderTopWidth,
  186 |           border: render(el, bg => over(rgb(btn.borderTopColor), over(rgb(btn.backgroundColor), bg)), true).color,
  187 |           ownBg: render(el, bg => over(rgb(btn.backgroundColor), bg), true).color, adjacent: render(el, bg => bg, true).color });
  188 |       } else {
  189 |         const input = el as HTMLInputElement;
  190 |         if (input.value) text('value text', input.value, css.color);
  191 |         if (input.placeholder) text('::placeholder', input.placeholder, getComputedStyle(el, '::placeholder').color);
  192 |       }
  193 |       rows.push({ state, label, part: 'control boundary', inactive, borderWidth: css.borderTopWidth,
  194 |         border: render(el, bg => over(rgb(css.borderTopColor), bg), false).color, ownBg: render(el, bg => bg, true).color, adjacent: render(el, bg => bg, false).color });
  195 |     }
  196 |     // Independent nested-opacity vector: inner white/black at .5, then outer black/white at .5.
  197 |     const fixture = document.createElement('div');
  198 |     fixture.style.backgroundColor = '#fff';
  199 |     fixture.innerHTML = '<div style="opacity:.5;background:#000"><span style="opacity:.5;background:#fff;color:#000">Contrast check</span></div>';
  200 |     document.body.append(fixture);
  201 |     const nested = fixture.querySelector('span')!;
  202 |     const opacityCheck = render(nested, bg => over(rgb(getComputedStyle(nested).color), bg), true);
  203 |     fixture.remove();
  204 |     return { state, width: innerWidth, opacityElements, rows, opacityCheck };
  205 |   }, state);
  206 | }
  207 | 
  208 | 
  209 | for (const viewport of [{ width: 1600, height: 1000 }, { width: 1280, height: 900 }, { width: 375, height: 812 }, { width: 320, height: 812 }]) {
  210 |   test.describe(`accessibility at ${viewport.width}px`, () => {
  211 |     test.use({ viewport });
  212 |     test('native control text preserves active and inactive contrast', async ({ page }, info) => {
  213 |       expect(contrast([0, 0, 0], [255, 255, 255])).toBe(21);
  214 |       await page.goto('/?mode=world-life'); await importLife(page, makeLifeWithNpcs());
  215 |       const samples: Awaited<ReturnType<typeof measureNativeControls>>[] = [];
  216 |       const visit = async (phase: string) => {
  217 |         await go(page, 'city'); await page.getByTestId('trial-tile-field-1').click();
  218 |         samples.push(await measureNativeControls(page, phase + '/city'));
  219 |         await page.getByTestId('trial-tile-estate-2').click();
  220 |         samples.push(await measureNativeControls(page, phase + '/home'));
```