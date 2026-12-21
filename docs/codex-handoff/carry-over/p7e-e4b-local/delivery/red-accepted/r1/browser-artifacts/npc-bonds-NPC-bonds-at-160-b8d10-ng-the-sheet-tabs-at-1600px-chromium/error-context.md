# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-bonds.spec.ts >> NPC bonds at 1600px >> shows the stored intent and next arc gate without changing the sheet tabs at 1600px
- Location: tests\e2e\npc-bonds.spec.ts:125:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')
Timeout: 5000ms
- Expected  - 1
+ Received  + 0

  Array [
    "Profile",
    "Skills",
    "18+",
    "Relationship",
-   "Body history",
    "History",
  ]

Call log:
  - Expect "toHaveText" locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab') with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')
    14 × locator resolved to 5 elements

```

# Page snapshot

```yaml
- main [ref=e3]:
  - complementary "Life status and navigation" [ref=e4]:
    - navigation "Main" [ref=e5]:
      - generic [ref=e6]:
        - heading "Character Life" [level=1] [ref=e7]
        - paragraph [ref=e8]: Week 7 · Year 1 · Planning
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
        - button "Sela · Unassigned" [ref=e38] [cursor=pointer]
        - button "Tamar · Unassigned" [ref=e40] [cursor=pointer]
        - button "Nora · Unassigned" [ref=e42] [cursor=pointer]
        - button "Una · Unassigned" [ref=e44] [cursor=pointer]
        - button "Vera · Unassigned" [ref=e46] [cursor=pointer]
      - region "Character window" [ref=e47]:
        - generic [ref=e48]:
          - heading "Rhea" [level=3] [ref=e49]
          - paragraph [ref=e50]: Unassigned
          - button "Previous" [ref=e51] [cursor=pointer]
          - button "Next" [ref=e52] [cursor=pointer]
        - generic [ref=e53]:
          - group "Full-body character display" [ref=e54]:
            - paragraph [ref=e55]: Character artwork unavailable.
          - tablist "Rhea profile" [ref=e56]:
            - tab "Description" [active] [selected] [ref=e57] [cursor=pointer]
            - tab "Inventory" [ref=e58] [cursor=pointer]
            - tab "Work" [ref=e59] [cursor=pointer]
            - tab "Relations" [ref=e60] [cursor=pointer]
          - tabpanel "Description" [ref=e61]:
            - generic [ref=e62]:
              - tablist "NPC sheet" [ref=e63]:
                - tab "Profile" [selected] [ref=e64] [cursor=pointer]
                - tab "Skills" [ref=e65] [cursor=pointer]
                - tab "18+" [ref=e66] [cursor=pointer]
                - tab "Relationship" [ref=e67] [cursor=pointer]
                - tab "History" [ref=e68] [cursor=pointer]
              - tabpanel "Profile" [ref=e69]:
                - generic [ref=e70]:
                  - generic [ref=e71]:
                    - term [ref=e72]: Life origin
                    - definition [ref=e73]: Frontier
                  - generic [ref=e74]:
                    - term [ref=e75]: Hobbies
                    - definition [ref=e76]: Gardening · Board Games
                  - generic [ref=e77]:
                    - term [ref=e78]: Affection
                    - definition [ref=e79]: "50"
                  - generic [ref=e80]:
                    - term [ref=e81]: Jealousy
                    - definition [ref=e82]: 0 · Low
                  - generic [ref=e83]:
                    - term [ref=e84]: Status
                    - definition [ref=e85]: Servant
                  - generic [ref=e86]:
                    - term [ref=e87]: Home
                    - definition [ref=e88]: Retainers' Hall (estate-2)
                  - generic [ref=e89]:
                    - term [ref=e90]: Weeks left
                    - definition [ref=e91]: "100"
                  - generic [ref=e92]:
                    - term [ref=e93]: Weekly wage
                    - definition [ref=e94]: 1 Gold
                  - generic [ref=e95]:
                    - term [ref=e96]: Obedience
                    - definition [ref=e97]: 40 · Willful lover
                  - generic [ref=e98]:
                    - term [ref=e99]: Preference
                    - definition [ref=e100]: Privacy · 0
                  - generic [ref=e101]:
                    - term [ref=e102]: Flaw
                    - definition [ref=e103]: Impatient · 0
                - paragraph [ref=e104]: "Weeks without your attention: 0"
                - region "Bonds for Rhea" [ref=e105]:
                  - paragraph [ref=e106]: "This week: Hobby — Music"
                  - list [ref=e107]:
                    - listitem [ref=e108]: low Stress
                    - listitem [ref=e109]: a venue is open
                    - listitem [ref=e110]: high Arousal
                  - paragraph [ref=e111]: "Bond arc: Retainer — Stranger (1/5) · Road: None"
                  - paragraph [ref=e112]: "Next: trust 30 or obedience 40; 1 more week"
                  - heading "Bonds" [level=4] [ref=e113]
                  - list [ref=e114]:
                    - listitem [ref=e115]: Sela — Close friend · Closeness 64 · Rivalry 0
                    - listitem [ref=e116]: Tamar — Rival · Closeness 0 · Rivalry 61
                    - listitem [ref=e117]: Nora — Acquaintance · Closeness 10 · Rivalry 0
                    - listitem [ref=e118]: Una — Friend and rival · Closeness 50 · Rivalry 60
                    - listitem [ref=e119]: Vera — Lover · Closeness 80 · Rivalry 0
                - paragraph [ref=e120]:
                  - strong [ref=e121]: Rhea · 34 · Worker from Northreach · average height, average build · light olive skin · shoulder-length brown hair · green eyes · attractive · steady learner · friendly
                - paragraph [ref=e122]: Rhea, 34, grew up on the frontier in Northreach. She is of average height with an average build, light olive skin and shoulder-length brown hair. Her oval face has high cheekbones; she wears plain practical clothes. She is attractive, a steady learner and friendly toward most people. Trained as a worker, she currently holds no post.
                - heading "Identity and appearance" [level=4] [ref=e123]
                - paragraph [ref=e124]: "Age 34 · Mature · Background: worker · common · contract bound"
                - generic [ref=e125]:
                  - generic [ref=e126]:
                    - term [ref=e127]: Name
                    - definition [ref=e128]: Rhea
                  - generic [ref=e129]:
                    - term [ref=e130]: Age
                    - definition [ref=e131]: "34"
                  - generic [ref=e132]:
                    - term [ref=e133]: Profession
                    - definition [ref=e134]: Worker
                  - generic [ref=e135]:
                    - term [ref=e136]: Current post
                    - definition [ref=e137]: None
                  - generic [ref=e138]:
                    - term [ref=e139]: Birthplace
                    - definition [ref=e140]: Kestrel Ford
                  - generic [ref=e141]:
                    - term [ref=e142]: Origin
                    - definition [ref=e143]: Northreach (frontier)
                  - generic [ref=e144]:
                    - term [ref=e145]: Current location
                    - definition [ref=e146]: Haven
                  - generic [ref=e147]:
                    - term [ref=e148]: Height
                    - definition [ref=e149]: 168 cm
                  - generic [ref=e150]:
                    - term [ref=e151]: Weight
                    - definition [ref=e152]: 55 kg
                  - generic [ref=e153]:
                    - term [ref=e154]: Build
                    - definition [ref=e155]: average
                  - generic [ref=e156]:
                    - term [ref=e157]: Skin
                    - definition [ref=e158]: light olive
                  - generic [ref=e159]:
                    - term [ref=e160]: Hair
                    - definition [ref=e161]: shoulder-length brown
                  - generic [ref=e162]:
                    - term [ref=e163]: Eyes
                    - definition [ref=e164]: green
                  - generic [ref=e165]:
                    - term [ref=e166]: Face
                    - definition [ref=e167]: oval, high cheekbones
                  - generic [ref=e168]:
                    - term [ref=e169]: Measurements
                    - definition [ref=e170]: Unknown
                  - generic [ref=e171]:
                    - term [ref=e172]: Attractiveness
                    - definition [ref=e173]: 62 (attractive)
                  - generic [ref=e174]:
                    - term [ref=e175]: Learning Aptitude
                    - definition [ref=e176]: 33 (steady learner)
                  - generic [ref=e177]:
                    - term [ref=e178]: Warmth
                    - definition [ref=e179]: 61 (friendly)
                  - generic [ref=e180]:
                    - term [ref=e181]: Steady Hands
                    - definition [ref=e182]: "Calm, precise hands. Intended: better medical work. (effect not active yet)"
                - group [ref=e183]:
                  - generic "Attributes" [ref=e184] [cursor=pointer]
                - group [ref=e185]:
                  - generic "Private (adult)" [ref=e186] [cursor=pointer]
              - region "Actions for Rhea" [ref=e187]:
                - heading "Actions" [level=4] [ref=e188]
                - paragraph [ref=e189]: Actions 5/5
                - generic [ref=e190]:
                  - button "Talk (1 action)" [ref=e192] [cursor=pointer]
                  - generic [ref=e193]:
                    - button "Gift (1 action)" [disabled] [ref=e194]
                    - paragraph [ref=e195]: Select an item in storage.
                  - generic [ref=e196]:
                    - button "Date (1 action)" [disabled] [ref=e197]
                    - paragraph [ref=e198]: An operating Tavern is required for a Date.
                    - paragraph [ref=e199]: Unlikely
                    - list [ref=e200]:
                      - listitem [ref=e201]: affection
                      - listitem [ref=e202]: resentment
                      - listitem [ref=e203]: attraction
                  - generic [ref=e204]:
                    - button "Intimacy (1 action)" [ref=e205] [cursor=pointer]
                    - paragraph [ref=e206]: Unlikely
                    - list [ref=e207]:
                      - listitem [ref=e208]: affection
                      - listitem [ref=e209]: resentment
                      - listitem [ref=e210]: attraction
                  - button "Praise (1 action)" [ref=e212] [cursor=pointer]
                  - button "Discipline (1 action)" [ref=e214] [cursor=pointer]
                  - generic [ref=e215]:
                    - button "Order rest (1 action)" [disabled] [ref=e216]
                    - paragraph [ref=e217]: This NPC has no city post.
```

# Test source

```ts
  31  |   const s = town(42); populate(s, Array<string>(count).fill('estate-2'));
  32  |   Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
  33  |   s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
  34  |   s.player.actions = { week: s.city.world.week, entries: [], pending: null }; s.player.road = { light: 0, dark: 0, trait: null };
  35  |   s.player.purse.moneyMilli = 10000; s.player.purse.robbery = null;
  36  |   s.npcs.forEach((n, i) => {
  37  |     n.character.name = names[i]; Object.assign(n.household, { status: 'servant', home: 'estate-2', room: null, role: null, training: null, notice: null, obedience: 40 });
  38  |     n.household.contract = { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
  39  |     n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
  40  |     for (const key of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[key] = 50;
  41  |     for (const key of core.REQUIRED_EMOTIONS) n.character.emotions[key] = 0;
  42  |     Object.assign(n.character.needs, { intimacy: 100, recognition: 100 }); Object.assign(n.life, { mind: 50, stress: 20, working: true, lust: 0, arousal: 0 });
  43  |     n.life.history = { counters: {}, recent: [] }; n.postTileId = null; n.interaction = core.createNpcInteraction();
  44  |     n.intent = null; n.arc = { stage: 0, stageWeek: s.city.world.week, road: null }; n.secret = null;
  45  |   }); s.bonds = []; return imported(s);
  46  | }
  47  | function cardFixture(id: core.SecretId = 'spy') { const s = fixture(); npc(s).secret = { id, sinceWeek: 1, revealed: true, answer: null }; return imported(s); }
  48  | function sheetFixture() {
  49  |   const s = fixture(6); npc(s).intent = { id: 'hobby', week: 7, hobby: 'music', factors: ['low Stress', 'a venue is open', 'high Arousal'] }; npc(s).arc = { stage: 1, stageWeek: 5, road: null };
  50  |   s.bonds = [[64, 0, false], [0, 61, false], [10, 0, false], [50, 60, false], [80, 0, true]].map(([closeness, rivalry, lovers], i) => ({ a: npc(s).character.id, b: npc(s, i + 1).character.id, closeness: closeness as number, rivalry: rivalry as number, lovers: lovers as boolean, since: 7 })).reverse();
  51  |   return imported(s);
  52  | }
  53  | const sheet = (page: Page) => characterWindow(page).getByTestId('npc-sheet');
  54  | const bonds = (page: Page) => sheet(page).getByRole('region', { name: 'Bonds for Rhea', exact: true });
  55  | const secretCard = (page: Page, name = 'Rhea') => sheet(page).getByRole('region', { name: 'Secret for ' + name, exact: true });
  56  | async function show(page: Page, id: string) { await selectPerson(page, id); await selectArea(page, 'Description'); await expect(sheet(page)).toBeVisible(); await expect(sheet(page).getByRole('tabpanel', { name: 'Profile', exact: true })).toBeVisible(); }
  57  | async function boot(page: Page, s: S) { await page.goto('/?mode=world-life'); await importLife(page, imported(s)); const baseline = await exportLife(page); expect(baseline).toStrictEqual(s); return baseline; }
  58  | async function open(page: Page, s: S, index = 0) { const baseline = await boot(page, s); await show(page, npc(baseline, index).character.id); return baseline; }
  59  | function intentLine(n: core.WorldNpc): string {
  60  |   const i = n.intent!; const prefix = { rest: 'Rested', hobby: i.hobby ? 'Pursued a hobby — ' + core.NPC_HOBBIES[i.hobby].name : 'Pursued a hobby', seekPlayer: 'Wanted you', socialise: 'Socialised', seekNpcPartner: 'Sought her NPC partner', seekMan: 'Sought a man in the city' }[i.id];
  61  |   return prefix + ': ' + i.factors.join(', ') + '.';
  62  | }
  63  | function reportFixture() {
  64  |   const s = fixture(8);
  65  |   for (const n of s.npcs) { n.character.relationshipToPlayer.familiarity = 0; n.household.obedience = 0; }
  66  |   npc(s).arc = { stage: 4, stageWeek: 4, road: 'light' }; npc(s).life.mind = 0; npc(s).character.relationshipToPlayer.affection = 100; npc(s).secret = { id: 'spy', sinceWeek: 1, revealed: false, answer: null };
  67  |   npc(s, 1).arc = { stage: 0, stageWeek: 8, road: null }; npc(s, 1).character.relationshipToPlayer.familiarity = 20;
  68  |   npc(s, 2).life.hobbies = ['reading', 'gardening']; npc(s, 3).life.hobbies = ['reading', 'gardening'];
  69  |   s.bonds = [{ a: npc(s, 2).character.id, b: npc(s, 3).character.id, closeness: 39, rivalry: 0, lovers: false, since: 1 }]; return imported(s);
  70  | }
  71  | function unaskedFixture() {
  72  |   const s = fixture(4); for (const n of s.npcs) {
  73  |     Object.assign(n.character.relationshipToPlayer, { familiarity: 0, affection: 100, attraction: 100, fear: 0, resentment: 0 }); n.household.obedience = 0;
  74  |     Object.assign(n.life, { stress: 0, arousal: 100, lust: 0, working: true }); Object.assign(n.character.needs, { intimacy: 0, recognition: 100 });
  75  |   } return imported(s);
  76  | }
  77  | async function home(page: Page) { await go(page, 'city'); await keyActivate(page, page.getByTestId('trial-tile-estate-2')); const region = page.getByRole('region', { name: 'Home residents', exact: true }); await expect(region).toBeVisible(); return region; }
  78  | async function measure(root: Locator) {
  79  |   return root.evaluate(element => {
  80  |     const rgb = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);
  81  |     const lum = (values: number[]) => values.slice(0, 3).map(c => c / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
  82  |     const contrast = (a: string, b: string) => { const values = [lum(rgb(a)), lum(rgb(b))].sort((x, y) => y - x); return (values[0] + 0.05) / (values[1] + 0.05); };
  83  |     const bg = (node: Element | null): string => { for (let p = node; p; p = p.parentElement) { const color = getComputedStyle(p).backgroundColor; if (rgb(color)[3] !== 0) return color; } return 'rgb(255,255,255)'; };
  84  |     const texts: { label: string; ratio: number }[] = [], walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  85  |     for (let node = walker.nextNode(); node; node = walker.nextNode()) {
  86  |       const parent = node.parentElement, label = node.textContent?.trim(); if (!parent || !label || parent.closest('[hidden],[aria-hidden="true"]')) continue;
  87  |       const range = document.createRange(); range.selectNodeContents(node); const rect = range.getBoundingClientRect(); if (rect.width && rect.height) texts.push({ label, ratio: contrast(getComputedStyle(parent).color, bg(parent)) });
  88  |     }
  89  |     const controls = [...element.querySelectorAll('button,select')].filter(n => n.getClientRects().length > 0).map(n => { const rect = n.getBoundingClientRect(), css = getComputedStyle(n); return { label: n.textContent, width: rect.width, height: rect.height, borderWidth: parseFloat(css.borderTopWidth), boundary: contrast(css.borderTopColor, bg(n.parentElement)) }; });
  90  |     const focused = document.activeElement!, css = getComputedStyle(focused), rect = focused.getBoundingClientRect();
  91  |     const outlineWidth = parseFloat(css.outlineWidth), outlineOffset = parseFloat(css.outlineOffset), grow = outlineWidth + outlineOffset;
  92  |     const button = { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
  93  |     const grown = { left: rect.left - grow, right: rect.right + grow, top: rect.top - grow, bottom: rect.bottom + grow };
  94  |     const viewport = { left: 0, right: innerWidth, top: 0, bottom: innerHeight };
  95  |     const ancestors = [];
  96  |     for (let ancestor = focused.parentElement; ancestor; ancestor = ancestor.parentElement) {
  97  |       const style = getComputedStyle(ancestor), overflowX = style.overflowX, overflowY = style.overflowY;
  98  |       const clipsX = /^(auto|scroll|overlay|hidden|clip)$/.test(overflowX), clipsY = /^(auto|scroll|overlay|hidden|clip)$/.test(overflowY);
  99  |       if (!clipsX && !clipsY) continue;
  100 |       const bounds = ancestor.getBoundingClientRect(), left = bounds.left + ancestor.clientLeft, top = bounds.top + ancestor.clientTop;
  101 |       const client = { left, right: left + ancestor.clientWidth, top, bottom: top + ancestor.clientHeight };
  102 |       ancestors.push({ tag: ancestor.tagName, id: ancestor.id, role: ancestor.getAttribute('role'), overflowX, overflowY,
  103 |         scrolling: /^(auto|scroll|overlay)$/.test(overflowX) || /^(auto|scroll|overlay)$/.test(overflowY), clipsX, clipsY,
  104 |         client, clientLeft: ancestor.clientLeft, clientTop: ancestor.clientTop, clientWidth: ancestor.clientWidth, clientHeight: ancestor.clientHeight,
  105 |         scrollWidth: ancestor.scrollWidth, scrollHeight: ancestor.scrollHeight, scrollLeft: ancestor.scrollLeft, scrollTop: ancestor.scrollTop,
  106 |         insideX: !clipsX || (grown.left >= client.left && grown.right <= client.right), insideY: !clipsY || (grown.top >= client.top && grown.bottom <= client.bottom) });
  107 |     }
  108 |     return { texts, controls, overflow: document.documentElement.scrollWidth > innerWidth,
  109 |       focus: { label: focused.textContent, hidden: !!focused.closest('[hidden],[aria-hidden="true"]'), outline: outlineWidth, outlineOffset, grow, button, grown, viewport, ancestors,
  110 |         contrast: contrast(css.outlineColor, bg(focused.parentElement)), insideViewport: grown.left >= viewport.left && grown.right <= viewport.right && grown.top >= viewport.top && grown.bottom <= viewport.bottom,
  111 |         insideAncestors: ancestors.every(ancestor => ancestor.insideX && ancestor.insideY) }, width: element.clientWidth, scroll: element.scrollWidth };
  112 |   });
  113 | }
  114 | async function audit(page: Page, root: Locator, recorded?: Awaited<ReturnType<typeof measure>>[]) {
  115 |   const m = await measure(root); recorded?.push(m); expect(m.overflow).toBe(false); expect(m.scroll).toBeLessThanOrEqual(m.width);
  116 |   expect(m.focus.hidden).toBe(false); expect(m.focus.insideViewport).toBe(true); expect(m.focus.outline).toBeGreaterThanOrEqual(3); expect(m.focus.contrast).toBeGreaterThanOrEqual(3);
  117 |   expect(Number.isFinite(m.focus.outline)).toBe(true); expect(Number.isFinite(m.focus.outlineOffset)).toBe(true); expect(m.focus.insideAncestors).toBe(true);
  118 |   for (const ancestor of m.focus.ancestors) { expect(ancestor.insideX, ancestor.tag + '#' + ancestor.id + ' x').toBe(true); expect(ancestor.insideY, ancestor.tag + '#' + ancestor.id + ' y').toBe(true); }
  119 |   for (const t of m.texts) expect(t.ratio, t.label).toBeGreaterThanOrEqual(4.5);
  120 |   for (const c of m.controls) { expect(c.width, c.label ?? '').toBeGreaterThanOrEqual(44); expect(c.height, c.label ?? '').toBeGreaterThanOrEqual(44); expect(c.borderWidth).toBeGreaterThan(0); expect(c.boundary).toBeGreaterThanOrEqual(3); } return m;
  121 | }
  122 | 
  123 | for (const width of [1280, 1600]) test.describe('NPC bonds at ' + width + 'px', () => {
  124 |   test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
  125 |   test('shows the stored intent and next arc gate without changing the sheet tabs at ' + width + 'px', async ({ page }) => { // E01
  126 |     const s = await open(page, sheetFixture()); expect(await bonds(page).count()).toBe(1);
  127 |     await expect(bonds(page).getByText('This week: Hobby — Music', { exact: true })).toBeVisible();
  128 |     await expect(bonds(page).locator('[data-intent-factors] li')).toHaveText(['low Stress', 'a venue is open', 'high Arousal']);
  129 |     await expect(bonds(page).getByText('Bond arc: Retainer — Stranger (1/5) · Road: None', { exact: true })).toBeVisible();
  130 |     await expect(bonds(page).getByText('Next: trust 30 or obedience 40; 1 more week', { exact: true })).toBeVisible();
> 131 |     await expect(sheet(page).getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'Relationship', 'Body history', 'History']); expect(await exportLife(page)).toStrictEqual(s);
      |                                                                                                         ^ Error: expect(locator).toHaveText(expected) failed
  132 |   });
  133 |   test('shows all five bond bands with exact numbers and id order at ' + width + 'px', async ({ page }) => { // E02
  134 |     const s = await open(page, sheetFixture()), rows = bonds(page).locator('[data-npc-bond]'); expect(await rows.count()).toBe(5);
  135 |     await expect(rows).toHaveText(['Sela — Close friend · Closeness 64 · Rivalry 0', 'Tamar — Rival · Closeness 0 · Rivalry 61', 'Nora — Acquaintance · Closeness 10 · Rivalry 0', 'Una — Friend and rival · Closeness 50 · Rivalry 60', 'Vera — Lover · Closeness 80 · Rivalry 0']); expect(await exportLife(page)).toStrictEqual(s);
  136 |   });
  137 |   test('keeps an unrevealed secret absent from sheet and Homes at ' + width + 'px', async ({ page }) => { // E03 control
  138 |     for (const id of secrets) {
  139 |       const input = cardFixture(id); npc(input).secret!.revealed = false; const s = await open(page, imported(input));
  140 |       await expect(secretCard(page)).toHaveCount(0); await expect(sheet(page).getByText(core.NPC_BONDS.secrets.reveal[id], { exact: true })).toHaveCount(0);
  141 |       for (const name of ['Accept', 'Punish', 'Use']) await expect(sheet(page).getByRole('button', { name, exact: true })).toHaveCount(0);
  142 |       const residents = await home(page); await expect(residents.getByText('Secret unanswered', { exact: true })).toHaveCount(0); expect(await exportLife(page)).toStrictEqual(s);
  143 |     }
  144 |   });
  145 |   for (const id of secrets) for (const answer of answers) test('answers ' + id + ' with ' + answer + ' once through the command boundary at ' + width + 'px', async ({ page }) => { // E04 x12
  146 |     const s = await open(page, cardFixture(id)), card = secretCard(page); expect(await card.count()).toBe(1);
  147 |     await expect(card.getByRole('heading', { name: 'Secret revealed', exact: true })).toBeVisible(); await expect(card.getByText(core.NPC_BONDS.secrets.reveal[id], { exact: true })).toBeVisible();
  148 |     await expect(card.getByRole('button')).toHaveText(['Accept', 'Punish', 'Use']); for (const effect of effects[id]) await expect(card.getByText(effect, { exact: true })).toBeVisible();
  149 |     const expected = act(s, 'ANSWER_SECRET', { npcId: npc(s).character.id, answer }).next, delta = deltas[id][answer];
  150 |     const relationship = { ...npc(s).character.relationshipToPlayer }; for (const [key, amount] of Object.entries(delta.relationship ?? {}) as [keyof typeof relationship, number][]) relationship[key] += amount;
  151 |     expect(npc(expected).character.relationshipToPlayer).toStrictEqual(relationship); expect(npc(expected).life.mind).toBe(50 + (delta.mind ?? 0)); expect(npc(expected).household.obedience).toBe(40 + (delta.obedience ?? 0)); expect(expected.player.purse.moneyMilli).toBe(10000 + (delta.money ?? 0));
  152 |     expect(npc(expected).life.history.counters).toStrictEqual({ ...npc(s).life.history.counters, ['secret.' + answer]: 1 }); expect(expected.city.revision).toBe(s.city.revision + 1); expect(expected.player.actions).toStrictEqual(s.player.actions);
  153 |     const name = { accept: 'Accept', punish: 'Punish', use: 'Use' }[answer]; await keyActivate(page, card.getByRole('button', { name, exact: true }));
  154 |     const sentence = 'Secret: ' + id + ' — you ' + { accept: 'accepted it', punish: 'punished her', use: 'used it' }[answer] + '.';
  155 |     const status = card.getByRole('status'); await expect(status).toHaveText(sentence); await expect(status).toBeFocused(); await expect(card.getByRole('button')).toHaveCount(0);
  156 |     await page.keyboard.press('Enter'); const after = await exportLife(page); expect(after).toStrictEqual(expected); expect(npc(after).secret).toStrictEqual({ id, sinceWeek: 1, revealed: true, answer });
  157 |     const beforeSecond = bytes(after); expect(executeCharacterLifeCommand(after, { type: 'ANSWER_SECRET', expectedRevision: after.city.revision, npcId: npc(after).character.id, answer })).toStrictEqual({ success: false, error: { code: 'ALREADY_ANSWERED', message: 'This secret has already been answered.' } }); expect(bytes(after)).toBe(beforeSecond);
  158 |   });
  159 |   test('keeps debtor Accept discoverable while Money cannot pay at ' + width + 'px', async ({ page }) => { // E05
  160 |     const input = cardFixture('debtor'); input.player.purse.moneyMilli = 0; let s = await open(page, imported(input)); const card = secretCard(page); expect(await card.count()).toBe(1);
  161 |     const accept = card.getByRole('button', { name: 'Accept', exact: true }); await expect(accept).toHaveAttribute('aria-disabled', 'true'); expect(await accept.evaluate(node => (node as HTMLButtonElement).disabled)).toBe(false); await expect(accept).toHaveAccessibleDescription('Not enough Money');
  162 |     for (const name of ['Punish', 'Use']) await expect(card.getByRole('button', { name, exact: true })).toHaveAttribute('aria-disabled', 'false');
  163 |     for (const trigger of ['Enter', 'Space', 'click']) {
  164 |       await tabTo(page, accept); await expect(accept).toBeFocused(); if (trigger === 'click') await accept.click({ force: true }); else await page.keyboard.press(trigger);
  165 |       expect(await exportLife(page)).toStrictEqual(s); await show(page, npc(s).character.id);
  166 |     }
  167 |     const affordable = structuredClone(s); affordable.player.purse.moneyMilli = 6000; await importLife(page, affordable); const reloaded = await exportLife(page);
  168 |     expect(reloaded).toStrictEqual({ ...affordable, city: { ...affordable.city, revision: affordable.city.revision + 1 } }); s = reloaded; await show(page, npc(s).character.id);
  169 |     await expect(accept).toHaveAttribute('aria-disabled', 'false'); const expected = act(s, 'ANSWER_SECRET', { npcId: npc(s).character.id, answer: 'accept' }).next;
  170 |     expect(expected.player.purse.moneyMilli).toBe(0); expect(npc(expected).character.relationshipToPlayer.trust).toBe(65); expect(npc(expected).character.relationshipToPlayer.affection).toBe(55);
  171 |     await keyActivate(page, accept); expect(await exportLife(page)).toStrictEqual(expected);
  172 |   });
  173 |   test('marks only a revealed unanswered secret in Homes and refreshes after answering at ' + width + 'px', async ({ page }) => { // E06
  174 |     const input = fixture(3); npc(input).secret = { id: 'spy', sinceWeek: 1, revealed: false, answer: null }; npc(input, 1).secret = { id: 'debtor', sinceWeek: 1, revealed: true, answer: null }; npc(input, 2).secret = { id: 'thief', sinceWeek: 1, revealed: true, answer: 'use' };
  175 |     const s = await boot(page, imported(input)), residents = await home(page); await expect(residents.getByRole('listitem')).toHaveCount(3);
  176 |     const marker = residents.getByText('Secret unanswered', { exact: true }); expect(await marker.count()).toBe(1);
  177 |     const sela = residents.getByRole('listitem').filter({ has: page.getByText('Sela', { exact: true }) }); await expect(sela.getByText('Secret unanswered', { exact: true })).toBeVisible(); await expect(marker.locator('..').locator('[aria-hidden="true"]')).toHaveCount(1);
  178 |     await expect(residents.locator('li > strong')).toHaveText(['Rhea', 'Sela', 'Tamar']); await show(page, npc(s, 1).character.id);
  179 |     const expected = act(s, 'ANSWER_SECRET', { npcId: npc(s, 1).character.id, answer: 'use' }).next; await keyActivate(page, secretCard(page, 'Sela').getByRole('button', { name: 'Use', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  180 |     const afterHome = await home(page); await expect(afterHome.getByText('Secret unanswered', { exact: true })).toHaveCount(0); await expect(afterHome.getByRole('listitem')).toHaveCount(3); expect(await exportLife(page)).toStrictEqual(expected);
  181 |   });
  182 |   test('shows the stored lord trait tier benefits downsides and road counts at ' + width + 'px', async ({ page }) => { // E07
  183 |     let baseline = await boot(page, fixture()); await selectPerson(page, 'player'); let panel = await selectArea(page, 'Description'); const region = panel.getByRole('region', { name: 'Lord road', exact: true }); expect(await region.count()).toBe(1);
  184 |     await expect(region.locator('p')).toHaveText(['Lord trait: None', 'Road completions: Light 0 · Dark 0.']);
  185 |     const identity = { dt: await panel.locator('[data-character-identity] dt').allTextContents(), dd: await panel.locator('[data-character-identity] dd').allTextContents() }; expect(await exportLife(page)).toStrictEqual(baseline);
  186 |     for (const [road, tier, benefit, downside] of [
  187 |       ['light', 1, 'New NPCs: Trust +5 · Affection +5.', 'Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +2.'],
  188 |       ['light', 3, 'New NPCs: Trust +15 · Affection +15. Neglect rises on even weeks only.', 'Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +6.'],
  189 |       ['dark', 1, 'Slaves: Consent +5 · Obedience +1/week.', 'Jealousy gain +50%. Praise Respect and Gift Affection −10%.'],
  190 |       ['dark', 3, 'Slaves: Consent +15 · Obedience +3/week.', 'Jealousy gain +150%. Praise Respect and Gift Affection −30%.'],
  191 |     ] as const) {
  192 |       const incoming = fixture(); incoming.city.revision = baseline.city.revision; incoming.player.road = { light: road === 'light' ? tier : 0, dark: road === 'dark' ? tier : 0, trait: { road, tier } };
  193 |       await importLife(page, imported(incoming)); baseline = await exportLife(page); expect(baseline).toStrictEqual({ ...incoming, city: { ...incoming.city, revision: incoming.city.revision + 1 } });
  194 |       await selectPerson(page, 'player'); panel = await selectArea(page, 'Description');
  195 |       await expect(region.locator('p')).toHaveText(['Lord trait: ' + (road === 'light' ? 'Beloved Lord' : 'Feared Master'), 'Tier ' + tier, benefit, downside, 'Road completions: Light ' + incoming.player.road.light + ' · Dark ' + incoming.player.road.dark + '.']);
  196 |       expect({ dt: await panel.locator('[data-character-identity] dt').allTextContents(), dd: await panel.locator('[data-character-identity] dd').allTextContents() }).toStrictEqual(identity); expect(await exportLife(page)).toStrictEqual(baseline);
  197 |     }
  198 |     await show(page, npc(baseline).character.id); await expect(characterWindow(page).getByRole('region', { name: 'Lord road', exact: true })).toHaveCount(0); expect(await exportLife(page)).toStrictEqual(baseline);
  199 |   });
  200 |   test('groups new arc band and secret events with the closing intents at ' + width + 'px', async ({ page }) => { // E08a
  201 |     const s = await boot(page, reportFixture()), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week }); expect(core.isLiveCharacterLifeSessionState(ended.next)).toBe(true);
  202 |     const interactions = ended.report!.interactions!;
  203 |     expect(interactions.arcs).toStrictEqual([{ npcId: npc(s).character.id, stage: 5, road: 'light' }, { npcId: npc(s, 1).character.id, stage: 1, road: null }]);
  204 |     expect(interactions.bonds).toStrictEqual([{ a: npc(s, 2).character.id, b: npc(s, 3).character.id, kind: 'friend' }]); expect(interactions.secrets).toStrictEqual([npc(s).character.id]); expect(interactions.trait).toStrictEqual({ road: 'light', tier: 1 });
  205 |     await keyActivate(page, page.getByTestId('life-end-week')); const reportRegion = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(reportRegion.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
  206 |     const section = reportRegion.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]'); expect(await rows.count()).toBe(8);
  207 |     await expect(section.getByRole('heading', { level: 4 })).toHaveText(names); expect(await rows.evaluateAll(nodes => nodes.map(node => node.getAttribute('data-npc-id')))).toStrictEqual(s.npcs.map(n => n.character.id).sort());
  208 |     expect(interactions.ntr!.filter(row => row.npcId === npc(s, 4).character.id)).toStrictEqual([{ npcId: npc(s, 4).character.id, line: 'warning', text: "Someone keeps lingering near Una at the Retainers' Hall." }]);
  209 |     const prefixes = [['Retainer — now Sworn.', 'was a spy for a rival house.'], ['Retainer — now Stranger.'], ['Nora — now Friend.'], ['Tamar — now Friend.'], ["Someone keeps lingering near Una at the Retainers' Hall."], [], [], []];
  210 |     for (let i = 0; i < 8; i++) { const closing = ended.next.npcs.find(n => n.character.id === npc(s, i).character.id)!; expect(closing.intent!.week).toBe(ended.report!.week + 1); await expect(rows.nth(i).getByRole('listitem')).toHaveText([...prefixes[i], intentLine(closing)]); }
  211 |     await expect(section.getByText('Lord trait: Beloved Lord — Tier 1.', { exact: true })).toBeVisible(); await expect(rows.getByText('Lord trait: Beloved Lord — Tier 1.', { exact: true })).toHaveCount(0);
  212 |     const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
  213 |   });
  214 |   test('distinguishes requests from the NPC who wanted you but did not ask at ' + width + 'px', async ({ page }) => { // E08b
  215 |     const s = await boot(page, unaskedFixture()), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week }); const ids = s.npcs.map(n => n.character.id).sort();
  216 |     expect(ended.report!.interactions!.requests).toStrictEqual(ids.slice(0, 3)); expect(ended.report!.interactions!.unasked).toStrictEqual([ids[3]]);
  217 |     for (const n of ended.next.npcs) expect(n.intent).toStrictEqual({ id: 'seekPlayer', week: ended.next.city.world.week, hobby: null, factors: ['high Arousal', 'fond of you', 'longs for closeness'] });
  218 |     await keyActivate(page, page.getByTestId('life-end-week')); const region = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(region.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
  219 |     const section = region.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]'); expect(await rows.count()).toBe(4);
  220 |     await expect(section.getByRole('heading', { level: 4 })).toHaveText(names.slice(0, 4));
  221 |     for (let i = 0; i < 4; i++) await expect(rows.nth(i).getByRole('listitem')).toHaveText([i < 3 ? 'Request made' : 'Wanted you; did not ask.', 'Wanted you: high Arousal, fond of you, longs for closeness.']);
  222 |     const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
  223 |   });
  224 |   test('keeps departed NPC names and action order after Release and Sell at ' + width + 'px', async ({ page }) => { // E08c
  225 |     let input = act(fixture(), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
  226 |     const fixtureId = npc(input).character.id;
  227 |     input = act(input, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-1' }).next;
  228 |     const firstBuy = input.npcs[input.npcs.length - 1];
  229 |     const released = { id: firstBuy.character.id, name: firstBuy.character.name };
  230 |     input = act(input, 'BUY_NPC', { source: 'slave-market', slot: 1, homeTileId: 'estate-1' }).next;
  231 |     const bought = input.npcs[input.npcs.length - 1];
```