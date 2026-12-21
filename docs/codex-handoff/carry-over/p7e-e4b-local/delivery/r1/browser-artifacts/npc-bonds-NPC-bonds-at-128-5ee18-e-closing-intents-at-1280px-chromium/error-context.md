# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-bonds.spec.ts >> NPC bonds at 1280px >> groups new arc band and secret events with the closing intents at 1280px
- Location: tests\e2e\npc-bonds.spec.ts:200:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('region', { name: 'Weekly city report', exact: true }).getByRole('region', { name: 'With your household', exact: true }).locator('[data-npc-id]').nth(4).getByRole('listitem')
Timeout: 5000ms
- Expected  - 1
+ Received  + 0

  Array [
-   "Someone keeps lingering near Una at the Retainers' Hall.",
    "Pursued a hobby — Stargazing: low Stress, a venue is open, high Arousal.",
  ]

Call log:
  - Expect "toHaveText" getByRole('region', { name: 'Weekly city report', exact: true }).getByRole('region', { name: 'With your household', exact: true }).locator('[data-npc-id]').nth(4).getByRole('listitem') with timeout 5000ms
  - waiting for getByRole('region', { name: 'Weekly city report', exact: true }).getByRole('region', { name: 'With your household', exact: true }).locator('[data-npc-id]').nth(4).getByRole('listitem')
    14 × locator resolved to 1 element

```

# Page snapshot

```yaml
- main [ref=e3]:
  - complementary "Life status and navigation" [ref=e4]:
    - navigation "Main" [ref=e5]:
      - generic [ref=e6]:
        - heading "Character Life" [level=1] [ref=e7]
        - paragraph [ref=e8]: Week 10 · Year 1 · Report
        - paragraph [ref=e9]: Health 100 / 100 · Regen +1/week
        - generic [ref=e10]:
          - generic [ref=e11]: Gold 1,005.755
          - generic [ref=e12]: Money 10
        - button "Report open — Plan next week in Report" [disabled] [ref=e13]
        - paragraph [ref=e14]: Week 9 · Year 1 report open. Choose Plan next week in Report before changing the plan.
        - status [ref=e15]: Week 9 · Year 1 report ready.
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
      - heading "Report" [active] [level=2] [ref=e28]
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
            - heading "Week 9 · Year 1 report" [level=2] [ref=e38]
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
                - definition [ref=e56]: 10 Gold paid
              - generic [ref=e57]:
                - term [ref=e58]: Mansion
                - definition [ref=e59]: Comfort 0 / 0 · Upkeep 6 Gold paid · Authority +0
              - generic [ref=e60]:
                - term [ref=e61]: Needs
                - definition [ref=e62]: Stress 20 → 24 · Arousal 0 → 35 · Lust 0 · Points 0 / 1 · Grace ended
            - group [ref=e63]:
              - generic "Details" [ref=e64] [cursor=pointer]
          - region "Quartermaster" [ref=e65]:
            - paragraph [ref=e66]: Quartermaster
            - generic [ref=e68]: Watch
            - heading "Some stores spoiled" [level=3] [ref=e69]
            - generic [ref=e70]:
              - generic [ref=e71]:
                - term [ref=e72]: Food eaten
                - definition [ref=e73]: 4 of 4
              - generic [ref=e74]:
                - term [ref=e75]: Goods served
                - definition [ref=e76]: 1.45 of 1.45
              - generic [ref=e77]:
                - term [ref=e78]: Spoiled
                - definition [ref=e79]: Food −960 · Wheat −960 · Wood −960 · Iron −960 · Stone −960 · Wool −960 · Cloth −960 · Herbs −960
            - group [ref=e80]:
              - generic "Details" [ref=e81] [cursor=pointer]
          - region "Census clerk" [ref=e82]:
            - paragraph [ref=e83]: Census clerk
            - generic [ref=e85]: News
            - heading "The census is unchanged" [level=3] [ref=e86]
            - generic [ref=e87]:
              - generic [ref=e88]:
                - term [ref=e89]: Free residents
                - definition [ref=e90]: 80 → 82
              - generic [ref=e91]:
                - term [ref=e92]: Makers
                - definition [ref=e93]: 80 → 82
              - generic [ref=e94]:
                - term [ref=e95]: Luminaries
                - definition [ref=e96]: 80 → 82
              - generic [ref=e97]:
                - term [ref=e98]: Merchants
                - definition [ref=e99]: 80 → 82
            - group [ref=e100]:
              - generic "Details" [ref=e101] [cursor=pointer]
          - region "Captain of the watch" [ref=e102]:
            - paragraph [ref=e103]: Captain of the watch
            - generic [ref=e105]: News
            - heading "The streets are quiet" [level=3] [ref=e106]
            - generic [ref=e107]:
              - generic [ref=e108]:
                - term [ref=e109]: Security
                - definition [ref=e110]: 30 → 25
              - generic [ref=e111]:
                - term [ref=e112]: Crime
                - definition [ref=e113]: 10 → 5
              - generic [ref=e114]:
                - term [ref=e115]: Authority
                - definition [ref=e116]: 50 → 47
              - term [ref=e118]: "Garrison: 0 soldiers, Security +0."
            - group [ref=e119]:
              - generic "Details" [ref=e120] [cursor=pointer]
          - region "Word from the streets" [ref=e121]:
            - paragraph [ref=e122]: Word from the streets
            - generic [ref=e124]: News
            - heading "The streets are calm" [level=3] [ref=e125]
            - generic [ref=e126]:
              - generic [ref=e127]:
                - term [ref=e128]: Tension
                - definition [ref=e129]: 0 → 0
              - generic [ref=e130]:
                - term [ref=e131]: Desperation
                - definition [ref=e132]: 0 → 0
            - group [ref=e133]:
              - generic "Details" [ref=e134] [cursor=pointer]
        - region "Household activity" [ref=e135]:
          - heading "Household activity" [level=3] [ref=e136]
          - list [ref=e137]:
            - listitem [ref=e138]:
              - text: Wages paid ·
              - strong [ref=e139]: 8 Gold
        - region "With your household" [ref=e140]:
          - heading "With your household" [level=3] [ref=e141]
          - generic [ref=e142]:
            - heading "Rhea" [level=4] [ref=e143]
            - list [ref=e144]:
              - listitem [ref=e145]: Retainer — now Sworn.
              - listitem [ref=e146]: was a spy for a rival house.
              - listitem [ref=e147]: "Pursued a hobby — Gardening: low Stress, a venue is open, high Arousal."
          - generic [ref=e148]:
            - heading "Sela" [level=4] [ref=e149]
            - list [ref=e150]:
              - listitem [ref=e151]: Retainer — now Stranger.
              - listitem [ref=e152]: "Pursued a hobby — Reading: low Stress, a venue is open, high Arousal."
          - generic [ref=e153]:
            - heading "Tamar" [level=4] [ref=e154]
            - list [ref=e155]:
              - listitem [ref=e156]: Nora — now Friend.
              - listitem [ref=e157]: "Pursued a hobby — Reading: low Stress, a venue is open, high Arousal."
          - generic [ref=e158]:
            - heading "Nora" [level=4] [ref=e159]
            - list [ref=e160]:
              - listitem [ref=e161]: Tamar — now Friend.
              - listitem [ref=e162]: "Pursued a hobby — Reading: low Stress, a venue is open, high Arousal."
          - generic [ref=e163]:
            - heading "Una" [level=4] [ref=e164]
            - list [ref=e165]:
              - listitem [ref=e166]: "Pursued a hobby — Stargazing: low Stress, a venue is open, high Arousal."
          - generic [ref=e167]:
            - heading "Vera" [level=4] [ref=e168]
            - list [ref=e169]:
              - listitem [ref=e170]: "Pursued a hobby — Sewing: low Stress, a venue is open, high Arousal."
          - generic [ref=e171]:
            - heading "Wren" [level=4] [ref=e172]
            - list [ref=e173]:
              - listitem [ref=e174]: "Pursued a hobby — Sewing: low Stress, a venue is open, high Arousal."
          - generic [ref=e175]:
            - heading "Ylva" [level=4] [ref=e176]
            - list [ref=e177]:
              - listitem [ref=e178]: "Pursued a hobby — Music: low Stress, a venue is open, high Arousal."
          - paragraph [ref=e179]: "Lord trait: Beloved Lord — Tier 1."
        - paragraph [aria-hidden] [ref=e180]: Your steward
      - button "Plan next week" [ref=e181] [cursor=pointer]
```

# Test source

```ts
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
  131 |     await expect(sheet(page).getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'Relationship', 'Body history', 'History']); expect(await exportLife(page)).toStrictEqual(s);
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
> 210 |     for (let i = 0; i < 8; i++) { const closing = ended.next.npcs.find(n => n.character.id === npc(s, i).character.id)!; expect(closing.intent!.week).toBe(ended.report!.week + 1); await expect(rows.nth(i).getByRole('listitem')).toHaveText([...prefixes[i], intentLine(closing)]); }
      |                                                                                                                                                                                                                                     ^ Error: expect(locator).toHaveText(expected) failed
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
  232 |     const sold = { id: bought.character.id, name: bought.character.name };
  233 |     input = act(input, 'NPC_ACTION', { npcId: released.id, action: 'talk' }).next;
  234 |     input = act(input, 'RELEASE_NPC', { npcId: released.id }).next;
  235 |     input = act(input, 'NPC_ACTION', { npcId: sold.id, action: 'talk' }).next;
  236 |     input = act(input, 'SELL_NPC', { npcId: sold.id }).next;
  237 |     const s = await boot(page, imported(input)), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week });
  238 |     expect(ended.report!.interactions!.actions).toStrictEqual([{ npcId: released.id, action: 'talk', outcome: 'done' }, { npcId: sold.id, action: 'talk', outcome: 'done' }]);
  239 |     expect(ended.next.npcs.map(n => n.character.id)).toStrictEqual([fixtureId]);
  240 |     await keyActivate(page, page.getByTestId('life-end-week')); const region = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(region.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
  241 |     const section = region.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]');
  242 |     const departed = [released, sold].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  243 |     const closing = ended.next.npcs.filter(n => n.intent?.week === ended.report!.week + 1);
  244 |     const expectedRows = [...departed, ...closing.map(n => ({ id: n.character.id, name: n.character.name }))].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  245 |     await expect(section.getByRole('heading', { level: 4 })).toHaveText(expectedRows.map(n => n.name));
  246 |     expect(await rows.evaluateAll(nodes => nodes.map(node => node.getAttribute('data-npc-id')))).toStrictEqual(expectedRows.map(n => n.id));
  247 |     for (const n of departed) await expect(section.locator('[data-npc-id="' + n.id + '"]').getByRole('listitem')).toHaveText(['Talk · Done']);
  248 |     for (const n of closing) await expect(section.locator('[data-npc-id="' + n.character.id + '"]').getByRole('listitem')).toHaveText([intentLine(n)]);
  249 |     const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
  250 |   });
  251 |   test('keeps every secret choice visible with measured keyboard contrast at ' + width + 'px', async ({ page }, info) => { // E09
  252 |     const timingStart = performance.now();
  253 |     const input = sheetFixture(); npc(input).secret = { id: 'spy', sinceWeek: 1, revealed: true, answer: null }; const s = await open(page, imported(input)), card = secretCard(page); expect(await card.count()).toBe(1);
  254 |     await expect(card.getByRole('button')).toHaveText(['Accept', 'Punish', 'Use']); for (const effect of effects.spy) await expect(card.getByText(effect, { exact: true })).toBeVisible();
  255 |     const metrics: Awaited<ReturnType<typeof measure>>[] = [];
  256 |     try {
  257 |       for (const name of ['Accept', 'Punish', 'Use']) { await tabTo(page, card.getByRole('button', { name, exact: true })); await audit(page, sheet(page), metrics); }
  258 |       await auditNtrControls(page, async root => { await audit(page, root, metrics); });
  259 |       await auditBodyDateControls(page, async root => { await audit(page, root, metrics); });
  260 |       await boot(page, s); await show(page, npc(s).character.id);
  261 |     } finally {
  262 |       const metricsPath = info.outputPath('npc-bonds-accessibility-' + width + '.json'); await writeFile(metricsPath, JSON.stringify(metrics, null, 2) + '\n'); await info.attach('accessibility', { path: metricsPath, contentType: 'application/json' });
  263 |     }
  264 |     if (width === 1280) { for (const [name, target] of [['sheet', sheet(page)], ['secret', card]] as const) { const path = info.outputPath('npc-bonds-' + name + '-1280.png'); await target.screenshot({ path, animations: 'disabled' }); await info.attach(name, { path, contentType: 'image/png' }); } }
  265 |     expect(await exportLife(page)).toStrictEqual(s);
  266 |     await writeFile(info.outputPath('npc-bonds-e09-timing-' + width + '.json'), JSON.stringify({ width, milliseconds: performance.now() - timingStart, timeout: info.timeout }, null, 2) + '\n');
  267 |   });
  268 |   test('keeps focus where the player moved it while the NPC sheet loads at ' + width + 'px', async ({ page }) => { // E11 control
  269 |     const s = await boot(page, fixture()); let release!: () => void, requested!: () => void; const held = new Promise<void>(resolve => { release = resolve; }), request = new Promise<void>(resolve => { requested = resolve; });
  270 |     await page.route('**/assets/NpcSheet-*.js', async route => { requested(); await held; await route.continue(); });
  271 |     try {
  272 |       await selectPerson(page, npc(s).character.id); await selectArea(page, 'Description'); await request;
  273 |       const control = page.getByTestId('character-player'); await tabTo(page, control); await expect(control).toBeFocused(); release(); await expect(sheet(page)).toBeVisible(); await expect(control).toBeFocused(); expect(await exportLife(page)).toStrictEqual(s);
  274 |     } finally { release(); }
  275 |   });
  276 | });
  277 | 
  278 | for (const width of [320, 375]) test('reflows bonds secret and lord trait at ' + width + 'px', async ({ page }, info) => { // E10
  279 |   await page.setViewportSize({ width, height: 812 }); const input = sheetFixture(); npc(input).secret = { id: 'debtor', sinceWeek: 1, revealed: true, answer: null }; input.player.purse.moneyMilli = 0;
  280 |   input.player.road = { light: 0, dark: 3, trait: { road: 'dark', tier: 3 } }; const s = await open(page, imported(input)); expect(await bonds(page).count()).toBe(1);
  281 |   await expect(bonds(page).locator('[data-npc-bond]')).toHaveCount(5); const card = secretCard(page); await expect(card.getByRole('button')).toHaveText(['Accept', 'Punish', 'Use']); await expect(card.getByRole('button', { name: 'Accept', exact: true })).toHaveAccessibleDescription('Not enough Money');
  282 |   const metrics = []; for (const name of ['Accept', 'Punish', 'Use']) { await tabTo(page, card.getByRole('button', { name, exact: true })); metrics.push(await audit(page, sheet(page))); }
  283 |   await selectPerson(page, 'player'); const profile = await selectArea(page, 'Description'), road = profile.getByRole('region', { name: 'Lord road', exact: true }); await expect(road).toBeVisible();
  284 |   await expect(road.getByText('Jealousy gain +150%. Praise Respect and Gift Affection −30%.', { exact: true })).toBeVisible(); const size = await road.evaluate(node => ({ width: node.clientWidth, scroll: node.scrollWidth, document: document.documentElement.scrollWidth, viewport: innerWidth })); expect(size.scroll).toBeLessThanOrEqual(size.width); expect(size.document).toBeLessThanOrEqual(size.viewport);
  285 |   const path = info.outputPath('npc-bonds-reflow-' + width + '.json'); await writeFile(path, JSON.stringify({ metrics, size }, null, 2) + '\n'); await info.attach('reflow', { path, contentType: 'application/json' }); expect(await exportLife(page)).toStrictEqual(s);
  286 | });
  287 | 
```