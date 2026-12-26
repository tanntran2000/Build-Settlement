# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lipstick.spec.ts >> L3_E06 moving her home preserves the scene refusal and the checkpoint
- Location: tests\e2e\lipstick.spec.ts:122:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Answer the scene with her first.', { exact: true })
Expected: visible
Error: strict mode violation: getByText('Answer the scene with her first.', { exact: true }) resolved to 7 elements:
    1) <p class="svelte-bms1wb" id="action-npc_w1_guild_0-talk">Answer the scene with her first.</p> aka locator('#action-npc_w1_guild_0-talk')
    2) <p class="svelte-bms1wb" id="action-npc_w1_guild_0-gift">Answer the scene with her first.</p> aka locator('#action-npc_w1_guild_0-gift')
    3) <p class="svelte-bms1wb" id="action-npc_w1_guild_0-date">Answer the scene with her first.</p> aka locator('#action-npc_w1_guild_0-date')
    4) <p class="svelte-bms1wb" id="action-npc_w1_guild_0-intimacy">Answer the scene with her first.</p> aka locator('#action-npc_w1_guild_0-intimacy')
    5) <p class="svelte-bms1wb" id="action-npc_w1_guild_0-praise">Answer the scene with her first.</p> aka locator('#action-npc_w1_guild_0-praise')
    6) <p class="svelte-bms1wb" id="action-npc_w1_guild_0-discipline">Answer the scene with her first.</p> aka locator('#action-npc_w1_guild_0-discipline')
    7) <p class="svelte-bms1wb" id="action-npc_w1_guild_0-orderRest">Answer the scene with her first.</p> aka locator('#action-npc_w1_guild_0-orderRest')

Call log:
  - Expect "toBeVisible" getByText('Answer the scene with her first.', { exact: true }) with timeout 5000ms
  - waiting for getByText('Answer the scene with her first.', { exact: true })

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
          - generic [ref=e14]: Money 100
        - button "End Week" [ref=e15] [cursor=pointer]
        - status
        - alert [ref=e16]: The action failed. Download the error log for review.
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
      - heading "City" [level=2] [ref=e28]
      - navigation "Views" [ref=e29]:
        - button "City" [ref=e30] [cursor=pointer]
        - button "Characters" [ref=e31] [cursor=pointer]
        - button "Report" [ref=e32] [cursor=pointer]
    - region "City" [ref=e33]:
      - region "City Requirements" [ref=e34]:
        - generic [ref=e35]:
          - heading "City Requirements" [level=3] [ref=e36]
          - paragraph [ref=e37]: No resolved week yet
        - generic [ref=e38]:
          - generic [ref=e39]:
            - heading "Food" [level=4] [ref=e40]
            - group [ref=e41]:
              - generic "Food requirements" [ref=e42] [cursor=pointer]
          - generic [ref=e43]:
            - heading "Goods" [level=4] [ref=e44]
            - group [ref=e45]:
              - generic "Goods requirements" [ref=e46] [cursor=pointer]
      - region "Inside City" [ref=e47]:
        - heading "Inside City" [level=3] [ref=e48]
        - paragraph [ref=e49]: "Wall: Ring 2 of 4 · 22 / 43 plots open"
        - button "Extend wall to Ring 3" [ref=e50] [cursor=pointer]
        - paragraph [ref=e51]: "Needs an operating Town Hall. Cost: 60 Gold, 40 Wood, 20 Iron, 30 Stone."
        - generic [ref=e52]: Training target
        - combobox "Training target" [ref=e53]:
          - option "None" [selected]
          - option "Makers"
          - option "Luminaries"
          - option "Merchants"
        - button "Set training" [ref=e54] [cursor=pointer]
        - paragraph [ref=e55]: "Current target: None. Each operating Academy level trains up to 2 Free residents per week for 1 Gold each, while the target has housing room."
        - region "Estates" [ref=e56]:
          - heading "Estates" [level=4] [ref=e57]
          - generic [ref=e58]:
            - button "Select estate-1" [ref=e59] [cursor=pointer]:
              - strong [ref=e60]: estate-1
              - generic [ref=e61]: Mansion
              - generic [ref=e63]: Level 3 · 0 WF · No staff
              - generic [ref=e64]: Enabled
              - generic [ref=e65]: 30 NPC beds
            - button "Select estate-2" [pressed] [ref=e66] [cursor=pointer]:
              - strong [ref=e67]: estate-2
              - generic [ref=e68]: Retainers' Hall
              - generic [ref=e70]: Level 2 · 0 WF · No staff
              - generic [ref=e71]: Enabled
              - generic [ref=e72]: 50 NPC beds
        - region "Housing" [ref=e73]:
          - heading "Housing" [level=4] [ref=e74]
          - generic [ref=e75]:
            - button "Select house-1" [ref=e76] [cursor=pointer]:
              - strong [ref=e77]: house-1
              - generic [ref=e78]: Common Housing
              - generic [ref=e80]: Level 3 · 0 WF · No staff
              - generic [ref=e81]: Enabled
              - generic [ref=e82]: Houses 70 Free residents
            - button "Select house-2" [ref=e83] [cursor=pointer]:
              - strong [ref=e84]: house-2
              - generic [ref=e85]: Makers' Rowhouses
              - generic [ref=e87]: Level 2 · 0 WF · No staff
              - generic [ref=e88]: Enabled
              - generic [ref=e89]: Houses 25 Makers
            - button "Select house-3" [ref=e90] [cursor=pointer]:
              - strong [ref=e91]: house-3
              - generic [ref=e92]: Scholars' Quarters
              - generic [ref=e94]: Level 2 · 0 WF · No staff
              - generic [ref=e95]: Enabled
              - generic [ref=e96]: Houses 18 Luminaries
            - button "Select house-4" [ref=e97] [cursor=pointer]:
              - strong [ref=e98]: house-4
              - generic [ref=e99]: Merchant Townhouses
              - generic [ref=e101]: Level 1 · 0 WF · No staff
              - generic [ref=e102]: Enabled
              - generic [ref=e103]: Houses 15 Merchants
            - button "Select house-5" [ref=e104] [cursor=pointer]:
              - strong [ref=e105]: house-5
              - generic [ref=e106]: Retainers' Hall
              - generic [ref=e108]: Level 2 · 0 WF · No staff
              - generic [ref=e109]: Enabled
              - generic [ref=e110]: 50 NPC beds
            - button "Select house-6" [ref=e111] [cursor=pointer]:
              - strong [ref=e112]: house-6
              - generic [ref=e113]: Empty
            - button "Select house-7" [ref=e114] [cursor=pointer]:
              - strong [ref=e115]: house-7
              - generic [ref=e116]: Empty
            - button "Select house-8" [ref=e117] [cursor=pointer]:
              - strong [ref=e118]: house-8
              - generic [ref=e119]: Empty
            - generic [ref=e120]:
              - strong [ref=e121]: house-9
              - paragraph [ref=e122]: Locked · opens with Ring 3
            - generic [ref=e123]:
              - strong [ref=e124]: house-10
              - paragraph [ref=e125]: Locked · opens with Ring 3
            - generic [ref=e126]:
              - strong [ref=e127]: house-11
              - paragraph [ref=e128]: Locked · opens with Ring 3
            - generic [ref=e129]:
              - strong [ref=e130]: house-12
              - paragraph [ref=e131]: Locked · opens with Ring 4
            - generic [ref=e132]:
              - strong [ref=e133]: house-13
              - paragraph [ref=e134]: Locked · opens with Ring 4
            - generic [ref=e135]:
              - strong [ref=e136]: house-14
              - paragraph [ref=e137]: Locked · opens with Ring 4
        - region "Services" [ref=e138]:
          - heading "Services" [level=4] [ref=e139]
          - generic [ref=e140]:
            - button "Select service-1" [ref=e141] [cursor=pointer]:
              - strong [ref=e142]: service-1
              - generic [ref=e143]: Empty
            - button "Select service-2" [ref=e144] [cursor=pointer]:
              - strong [ref=e145]: service-2
              - generic [ref=e146]: Empty
            - button "Select service-3" [ref=e147] [cursor=pointer]:
              - strong [ref=e148]: service-3
              - generic [ref=e149]: Empty
            - button "Select service-4" [ref=e150] [cursor=pointer]:
              - strong [ref=e151]: service-4
              - generic [ref=e152]: Empty
            - generic [ref=e153]:
              - strong [ref=e154]: service-5
              - paragraph [ref=e155]: Locked · opens with Ring 3
            - generic [ref=e156]:
              - strong [ref=e157]: service-6
              - paragraph [ref=e158]: Locked · opens with Ring 3
            - generic [ref=e159]:
              - strong [ref=e160]: service-7
              - paragraph [ref=e161]: Locked · opens with Ring 4
            - generic [ref=e162]:
              - strong [ref=e163]: service-8
              - paragraph [ref=e164]: Locked · opens with Ring 4
        - region "Specialist" [ref=e165]:
          - heading "Specialist" [level=4] [ref=e166]
          - generic [ref=e167]:
            - button "Select spec-1" [ref=e168] [cursor=pointer]:
              - strong [ref=e169]: spec-1
              - generic [ref=e170]: Market
              - generic [ref=e172]: Level 1 · 0 WF · Merchants
              - generic [ref=e173]: Enabled
              - generic [ref=e174]: Distributes up to 2 Goods per week
            - button "Select spec-2" [ref=e175] [cursor=pointer]:
              - strong [ref=e176]: spec-2
              - generic [ref=e177]: Empty
            - button "Select spec-3" [ref=e178] [cursor=pointer]:
              - strong [ref=e179]: spec-3
              - generic [ref=e180]: Empty
            - button "Select spec-4" [ref=e181] [cursor=pointer]:
              - strong [ref=e182]: spec-4
              - generic [ref=e183]: Empty
            - button "Select spec-5" [ref=e184] [cursor=pointer]:
              - strong [ref=e185]: spec-5
              - generic [ref=e186]: Empty
            - button "Select spec-6" [ref=e187] [cursor=pointer]:
              - strong [ref=e188]: spec-6
              - generic [ref=e189]: Empty
            - button "Select spec-7" [ref=e190] [cursor=pointer]:
              - strong [ref=e191]: spec-7
              - generic [ref=e192]: Empty
            - generic [ref=e193]:
              - strong [ref=e194]: spec-8
              - paragraph [ref=e195]: Locked · opens with Ring 3
            - generic [ref=e196]:
              - strong [ref=e197]: spec-9
              - paragraph [ref=e198]: Locked · opens with Ring 3
            - generic [ref=e199]:
              - strong [ref=e200]: spec-10
              - paragraph [ref=e201]: Locked · opens with Ring 3
            - generic [ref=e202]:
              - strong [ref=e203]: spec-11
              - paragraph [ref=e204]: Locked · opens with Ring 4
            - generic [ref=e205]:
              - strong [ref=e206]: spec-12
              - paragraph [ref=e207]: Locked · opens with Ring 4
        - region "Slum" [ref=e208]:
          - heading "Slum" [level=4] [ref=e209]
          - generic [ref=e210]:
            - button "Select slum-1" [ref=e211] [cursor=pointer]:
              - strong [ref=e212]: slum-1
              - generic [ref=e213]: Drug Store
              - generic [ref=e215]: Level 1 · 0 WF · No staff
              - generic [ref=e216]: Enabled
            - button "Select slum-2" [ref=e217] [cursor=pointer]:
              - strong [ref=e218]: slum-2
              - generic [ref=e219]: Empty
            - button "Select slum-3" [ref=e220] [cursor=pointer]:
              - strong [ref=e221]: slum-3
              - generic [ref=e222]: Empty
            - generic [ref=e223]:
              - strong [ref=e224]: slum-4
              - paragraph [ref=e225]: Locked · opens with Ring 3
            - generic [ref=e226]:
              - strong [ref=e227]: slum-5
              - paragraph [ref=e228]: Locked · opens with Ring 3
            - generic [ref=e229]:
              - strong [ref=e230]: slum-6
              - paragraph [ref=e231]: Locked · opens with Ring 3
            - generic [ref=e232]:
              - strong [ref=e233]: slum-7
              - paragraph [ref=e234]: Locked · opens with Ring 4
            - generic [ref=e235]:
              - strong [ref=e236]: slum-8
              - paragraph [ref=e237]: Locked · opens with Ring 4
            - generic [ref=e238]:
              - strong [ref=e239]: slum-9
              - paragraph [ref=e240]: Locked · opens with Ring 4
        - region "Items for NPCs" [ref=e241]:
          - heading "Items for NPCs" [level=4] [ref=e242]
          - paragraph [ref=e243]: Give potions and books on her Body tab, stones as a gift, and choose a condom with Intimacy.
          - list [ref=e244]:
            - listitem [ref=e245]:
              - strong [ref=e246]: Lychee Lipstick
              - generic [ref=e247]: Closeness +1 a week · Planned event Live +1, at most once a week · 4 weeks
            - listitem [ref=e248]:
              - strong [ref=e249]: Cherry Lipstick
              - generic [ref=e250]: Date consent +5 · Harassment chance +5 points · 4 weeks
            - listitem [ref=e251]:
              - strong [ref=e252]: Strawberry Lipstick
              - generic [ref=e253]: Talk and Gift affection +1 · 2 weeks
            - listitem [ref=e254]:
              - strong [ref=e255]: Peach Lipstick
              - generic [ref=e256]: Stress −2 a week · Prints last 2 weeks · 4 weeks
            - listitem [ref=e257]:
              - strong [ref=e258]: Grape Lipstick
              - generic [ref=e259]: Lust +1 a week · Light NPC Stress +2 a week · 4 weeks
            - listitem [ref=e260]:
              - strong [ref=e261]: Blackberry Lipstick
              - generic [ref=e262]: Obedience +1 a week · Talk and Date affection −1, never below 0 · 4 weeks
      - region "Library" [ref=e263]:
        - heading "Library" [level=3] [ref=e264]
        - generic [ref=e265]: Research topic
        - combobox "Research topic" [ref=e266]:
          - option "None" [selected]
          - option "Deep Mining"
          - option "Watch Patrols"
          - option "Barracks Drill"
        - button "Set research" [ref=e267] [cursor=pointer]
        - paragraph [ref=e268]: "Completed topics: None"
      - generic [ref=e269]:
        - region "Outside tiles" [ref=e270]:
          - heading "Outside tiles" [level=3] [ref=e271]
          - region "Outside Ring 1" [ref=e272]:
            - heading "Ring 1" [level=4] [ref=e273]
            - generic [ref=e274]:
              - button "Select field-1" [ref=e276] [cursor=pointer]:
                - generic [ref=e277]: fertile
                - strong [ref=e278]: field-1
                - generic [ref=e279]: Farm
                - generic [ref=e280]: Level 1 · 2 WF · Enabled
                - generic [ref=e281]: Unassigned
              - button "Select plain-1" [ref=e283] [cursor=pointer]:
                - generic [ref=e284]: plain
                - strong [ref=e285]: plain-1
                - generic [ref=e286]: Food Processor
                - generic [ref=e287]: Level 1 · 2 WF · Enabled
                - generic [ref=e288]: Unassigned
              - generic [ref=e289]:
                - button "Select forest-1" [ref=e290] [cursor=pointer]:
                  - generic [ref=e291]: forest
                  - strong [ref=e292]: forest-1
                  - generic [ref=e293]: Empty
                  - generic [ref=e294]: No manager post
                - paragraph [ref=e295]: Wood 60 / 60
              - generic [ref=e296]:
                - button "Select ore-1" [ref=e297] [cursor=pointer]:
                  - generic [ref=e298]: ore
                  - strong [ref=e299]: ore-1
                  - generic [ref=e300]: Empty
                  - generic [ref=e301]: No manager post
                - paragraph [ref=e302]: Iron 80 / 80
              - button "Select plain-2" [ref=e304] [cursor=pointer]:
                - generic [ref=e305]: plain
                - strong [ref=e306]: plain-2
                - generic [ref=e307]: Empty
                - generic [ref=e308]: No manager post
              - button "Select plain-3" [ref=e310] [cursor=pointer]:
                - generic [ref=e311]: plain
                - strong [ref=e312]: plain-3
                - generic [ref=e313]: Empty
                - generic [ref=e314]: No manager post
              - generic [ref=e315]:
                - button "Select forest-2" [ref=e316] [cursor=pointer]:
                  - generic [ref=e317]: forest
                  - strong [ref=e318]: forest-2
                  - generic [ref=e319]: Empty
                  - generic [ref=e320]: No manager post
                - paragraph [ref=e321]: Wood 60 / 60
              - generic [ref=e322]:
                - button "Select ore-2" [ref=e323] [cursor=pointer]:
                  - generic [ref=e324]: ore
                  - strong [ref=e325]: ore-2
                  - generic [ref=e326]: Empty
                  - generic [ref=e327]: No manager post
                - paragraph [ref=e328]: Iron 80 / 80
              - button "Select field-2" [ref=e330] [cursor=pointer]:
                - generic [ref=e331]: fertile
                - strong [ref=e332]: field-2
                - generic [ref=e333]: Empty
                - generic [ref=e334]: No manager post
              - button "Select plain-4" [ref=e336] [cursor=pointer]:
                - generic [ref=e337]: plain
                - strong [ref=e338]: plain-4
                - generic [ref=e339]: Empty
                - generic [ref=e340]: No manager post
          - region "Outside Ring 2" [ref=e341]:
            - heading "Ring 2" [level=4] [ref=e342]
            - generic [ref=e343]:
              - generic [ref=e344]:
                - button "Select field-3" [ref=e345] [cursor=pointer]:
                  - generic [ref=e346]: fertile
                  - strong [ref=e347]: field-3
                  - generic [ref=e348]: Empty
                  - generic [ref=e349]: No manager post
                - paragraph [ref=e350]: Clearing 0 / 4
                - generic [ref=e351]: Clearing workers (WF)
                - textbox "Clearing workers (WF)" [ref=e352]: "0"
                - button "Clear" [ref=e353] [cursor=pointer]
              - generic [ref=e354]:
                - button "Select field-4" [ref=e355] [cursor=pointer]:
                  - generic [ref=e356]: fertile
                  - strong [ref=e357]: field-4
                  - generic [ref=e358]: Empty
                  - generic [ref=e359]: No manager post
                - paragraph [ref=e360]: Clearing 0 / 4
                - generic [ref=e361]: Clearing workers (WF)
                - textbox "Clearing workers (WF)" [ref=e362]: "0"
                - button "Clear" [ref=e363] [cursor=pointer]
              - generic [ref=e364]:
                - button "Select pasture-1" [ref=e365] [cursor=pointer]:
                  - generic [ref=e366]: pasture
                  - strong [ref=e367]: pasture-1
                  - generic [ref=e368]: Empty
                  - generic [ref=e369]: No manager post
                - paragraph [ref=e370]: Clearing 0 / 4
                - generic [ref=e371]: Clearing workers (WF)
                - textbox "Clearing workers (WF)" [ref=e372]: "0"
                - button "Clear" [ref=e373] [cursor=pointer]
              - generic [ref=e374]:
                - button "Select pasture-2" [ref=e375] [cursor=pointer]:
                  - generic [ref=e376]: pasture
                  - strong [ref=e377]: pasture-2
                  - generic [ref=e378]: Empty
                  - generic [ref=e379]: No manager post
                - paragraph [ref=e380]: Clearing 0 / 4
                - generic [ref=e381]: Clearing workers (WF)
                - textbox "Clearing workers (WF)" [ref=e382]: "0"
                - button "Clear" [ref=e383] [cursor=pointer]
              - generic [ref=e384]:
                - button "Select meadow-1" [ref=e385] [cursor=pointer]:
                  - generic [ref=e386]: meadow
                  - strong [ref=e387]: meadow-1
                  - generic [ref=e388]: Empty
                  - generic [ref=e389]: No manager post
                - paragraph [ref=e390]: Clearing 0 / 4
                - generic [ref=e391]: Clearing workers (WF)
                - textbox "Clearing workers (WF)" [ref=e392]: "0"
                - button "Clear" [ref=e393] [cursor=pointer]
              - generic [ref=e394]:
                - button "Select meadow-2" [ref=e395] [cursor=pointer]:
                  - generic [ref=e396]: meadow
                  - strong [ref=e397]: meadow-2
                  - generic [ref=e398]: Empty
                  - generic [ref=e399]: No manager post
                - paragraph [ref=e400]: Clearing 0 / 4
                - generic [ref=e401]: Clearing workers (WF)
                - textbox "Clearing workers (WF)" [ref=e402]: "0"
                - button "Clear" [ref=e403] [cursor=pointer]
              - generic [ref=e404]:
                - button "Select forest-3" [ref=e405] [cursor=pointer]:
                  - generic [ref=e406]: forest
                  - strong [ref=e407]: forest-3
                  - generic [ref=e408]: Empty
                  - generic [ref=e409]: No manager post
                - paragraph [ref=e410]: Clearing 0 / 6
                - generic [ref=e411]: Clearing workers (WF)
                - textbox "Clearing workers (WF)" [ref=e412]: "0"
                - button "Clear" [ref=e413] [cursor=pointer]
                - paragraph [ref=e414]: Wood 60 / 60
              - generic [ref=e415]:
                - button "Select rock-1" [ref=e416] [cursor=pointer]:
                  - generic [ref=e417]: rock
                  - strong [ref=e418]: rock-1
                  - generic [ref=e419]: Empty
                  - generic [ref=e420]: No manager post
                - paragraph [ref=e421]: Clearing 0 / 8
                - generic [ref=e422]: Clearing workers (WF)
                - textbox "Clearing workers (WF)" [ref=e423]: "0"
                - button "Clear" [ref=e424] [cursor=pointer]
                - paragraph [ref=e425]: Stone 100 / 100
              - generic [ref=e426]:
                - button "Select rock-2" [ref=e427] [cursor=pointer]:
                  - generic [ref=e428]: rock
                  - strong [ref=e429]: rock-2
                  - generic [ref=e430]: Empty
                  - generic [ref=e431]: No manager post
                - paragraph [ref=e432]: Clearing 0 / 8
                - generic [ref=e433]: Clearing workers (WF)
                - textbox "Clearing workers (WF)" [ref=e434]: "0"
                - button "Clear" [ref=e435] [cursor=pointer]
                - paragraph [ref=e436]: Stone 100 / 100
              - generic [ref=e437]:
                - button "Select plain-5" [ref=e438] [cursor=pointer]:
                  - generic [ref=e439]: plain
                  - strong [ref=e440]: plain-5
                  - generic [ref=e441]: Empty
                  - generic [ref=e442]: No manager post
                - paragraph [ref=e443]: Clearing 0 / 4
                - generic [ref=e444]: Clearing workers (WF)
                - textbox "Clearing workers (WF)" [ref=e445]: "0"
                - button "Clear" [ref=e446] [cursor=pointer]
          - region "Outside Ring 3" [ref=e447]:
            - heading "Ring 3" [level=4] [ref=e448]
            - generic [ref=e449]:
              - generic [ref=e450]:
                - strong [ref=e451]: field-5
                - paragraph [ref=e452]: fertile
                - paragraph [ref=e453]: Locked · opens with Ring 3
              - generic [ref=e454]:
                - strong [ref=e455]: pasture-3
                - paragraph [ref=e456]: pasture
                - paragraph [ref=e457]: Locked · opens with Ring 3
              - generic [ref=e458]:
                - strong [ref=e459]: meadow-3
                - paragraph [ref=e460]: meadow
                - paragraph [ref=e461]: Locked · opens with Ring 3
              - generic [ref=e462]:
                - strong [ref=e463]: forest-4
                - paragraph [ref=e464]: forest
                - paragraph [ref=e465]: Locked · opens with Ring 3
              - generic [ref=e466]:
                - strong [ref=e467]: forest-5
                - paragraph [ref=e468]: forest
                - paragraph [ref=e469]: Locked · opens with Ring 3
              - generic [ref=e470]:
                - strong [ref=e471]: ore-3
                - paragraph [ref=e472]: ore
                - paragraph [ref=e473]: Locked · opens with Ring 3
              - generic [ref=e474]:
                - strong [ref=e475]: ore-4
                - paragraph [ref=e476]: ore
                - paragraph [ref=e477]: Locked · opens with Ring 3
              - generic [ref=e478]:
                - strong [ref=e479]: rock-3
                - paragraph [ref=e480]: rock
                - paragraph [ref=e481]: Locked · opens with Ring 3
              - generic [ref=e482]:
                - strong [ref=e483]: plain-6
                - paragraph [ref=e484]: plain
                - paragraph [ref=e485]: Locked · opens with Ring 3
              - generic [ref=e486]:
                - strong [ref=e487]: plain-7
                - paragraph [ref=e488]: plain
                - paragraph [ref=e489]: Locked · opens with Ring 3
        - region "Manage tile" [ref=e490]:
          - heading "estate-2 · town" [level=3] [ref=e491]
          - heading "Retainers' Hall · Level 2" [level=3] [ref=e492]
          - paragraph [ref=e493]: "Household upkeep: 2 Gold/week, paid after city operations. Skipped when Gold runs short."
          - region "Home residents" [ref=e494]:
            - paragraph [ref=e495]: "Beds used: 1 / 50"
            - list [ref=e496]:
              - listitem [ref=e497]:
                - strong [ref=e498]: Rhea
                - generic [ref=e499]: Destination for Rhea
                - combobox "Destination for Rhea" [ref=e500]:
                  - option "Choose a destination home" [disabled]
                  - option "Retainers' Hall (house-5)" [selected]
                  - option "Mansion (estate-1)"
                - button "Move" [active] [ref=e501] [cursor=pointer]
          - paragraph [ref=e502]: This estate is fixed. You can only upgrade its building.
          - paragraph [ref=e503]: Maximum trial level.
      - group [ref=e504]:
        - generic "Planning settings" [ref=e505] [cursor=pointer]
      - region "Outside world" [ref=e506]:
        - group [ref=e507]:
          - generic "Outside world" [ref=e508] [cursor=pointer]
```

# Test source

```ts
  27  |     await expect(gift.getByRole('button', { name: /^Apply .* Lipstick$/ })).toHaveCount(6);
  28  |     await expect(gift).toContainText('5 Money'); await expect(gift).toContainText('15 Money'); await expect(gift).toContainText('Cherry lipstick · 4 weeks left');
  29  |     if (width === 1280) await gift.screenshot({ path: info.outputPath('gift-1280.png') });
  30  |     await keyActivate(page, gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true }));
  31  |     await expect(gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true })).toHaveCount(0);
  32  |     await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  33  |     const lord = page.getByRole('region', { name: 'On you now', exact: true }); await expect(lord).toContainText("Neck: Mira's cherry print");
  34  |     if (width === 1280) await lord.screenshot({ path: info.outputPath('lord-1280.png') });
  35  |     await keyActivate(page, lord.getByRole('button', { name: 'Bath (1 action point)', exact: true }));
  36  |     await expect(lord).not.toContainText("Mira's cherry print"); await expect(lord).toContainText('There are no lip prints to wash off.');
  37  |     await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
  38  |     const shop = page.getByRole('region', { name: 'Lipsticks', exact: true }); await expect(shop.getByRole('listitem')).toHaveCount(6);
  39  |     await expect(shop).toContainText('Blackberry Lipstick'); await expect(shop).toContainText('15 Money');
  40  |     if (width === 1280) await shop.screenshot({ path: info.outputPath('shop-1280.png') });
  41  |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  42  |     await keyActivate(page, shop.getByRole('button', { name: 'Buy Cherry Lipstick', exact: true }));
  43  |     expect((await exportLife(page)).player.actions.entries.at(-1)?.action).toBe('bathe');
  44  |   });
  45  | });
  46  | 
  47  | function sceneFixture() {
  48  |   const s = fixture(), n = s.npcs[0]; n.character.relationshipToPlayer.trust = 50;
  49  |   s.player.scene = { npcId: n.character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: 'cherry', lips: 'untouched', act: 'kissing', answer: null, view: null };
  50  |   n.ntr.lastSceneWeek = s.city.world.week; return ntrCodec(s);
  51  | }
  52  | for (const width of [1280, 375]) test.describe('Clue scenes at ' + width + 'px', () => {
  53  |   test.use({ viewport: { width, height: 900 }, hasTouch: true });
  54  |   test('L3_E02 open and answered cards survive reload; focus stays with the answer', async ({ page }, info) => {
  55  |     const s = await openNtr(page, sceneFixture()), n = s.npcs[0];
  56  |     const card = page.getByRole('region', { name: 'Clue scene', exact: true }); await expect(card).toBeVisible();
  57  |     const heading = card.getByRole('heading'); await expect(heading).not.toBeFocused();
  58  |     await go(page, 'session'); await page.getByRole('button', { name: 'Save locally', exact: true }).click(); await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible();
  59  |     await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  60  |     await expect(card).toBeVisible(); await expect(heading).not.toBeFocused();
  61  |     await expect(card.getByRole('button')).toHaveCount(3); await expect(card.getByRole('img')).toHaveCount(0); await expect(card.locator('.frame')).toBeEmpty();
  62  |     const ask = card.getByRole('button', { name: 'Ask her: 100 % that she tells the truth', exact: true }); await expect(ask).toBeVisible();
  63  |     await page.keyboard.press('Escape'); await expect(card).toBeVisible();
  64  |     await expect(page.getByRole('button', { name: 'Talk (1 action)', exact: true })).toHaveAccessibleDescription('Answer the scene with her first.');
  65  |     if (width === 1280 || width === 375) await card.screenshot({ path: info.outputPath('scene-open-' + width + '.png') });
  66  |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  67  |     if (width === 375) await ask.tap(); else await keyActivate(page, ask);
  68  |     const result = card.locator('[data-scene-result]'); await expect(result).toBeFocused(); await expect(result).toContainText('She tells you the truth. It was a stranger.');
  69  |     await expect(card.getByRole('button')).toHaveCount(0);
  70  |     if (width === 1280) await card.screenshot({ path: info.outputPath('scene-answered-1280.png') });
  71  |     const answered = await exportLife(page); await page.getByRole('button', { name: 'Save locally', exact: true }).click(); await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible(); await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  72  |     await expect(card).toContainText('She tells you the truth. It was a stranger.'); await expect(heading).not.toBeFocused();
  73  |     expect(await exportLife(page)).toStrictEqual(answered);
  74  |   });
  75  |   test('L3_E03 Follow is disabled with its exact reason for refusal or no action point', async ({ page }) => {
  76  |     for (const refusal of [false, true]) {
  77  |       const s = sceneFixture(), n = s.npcs[0];
  78  |       s.player.actions.entries = Array.from({ length: refusal ? 1 : 5 }, (_, seq) => ({ seq, npcId: n.character.id, action: refusal ? 'date' as const : 'talk' as const, outcome: refusal ? 'refused' as const : 'done' as const }));
  79  |       if (refusal) s.player.actions.pending = { seq: 0, npcId: n.character.id, action: 'date', part: null, venue: 'tavern' };
  80  |       await openNtr(page, ntrCodec(s)); const card = page.getByRole('region', { name: 'Clue scene', exact: true }), follow = card.getByRole('button', { name: /^Follow in secret/ });
  81  |       await expect(follow).toHaveAttribute('aria-disabled', 'true'); await expect(follow).toHaveAccessibleDescription(refusal ? 'Answer the pending refusal first.' : 'No action points remain this week.');
  82  |       await keyActivate(page, follow); await expect(card.getByRole('button')).toHaveCount(3);
  83  |       await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
  84  |       await expect(card).toContainText('You say nothing. She waits a moment, then takes your arm.');
  85  |     }
  86  |   });
  87  | });
  88  | 
  89  | for (const width of [1280, 375]) test.describe('Live scene focus at ' + width + 'px', () => {
  90  |   test.use({ viewport: { width, height: 900 } });
  91  |   for (const action of ['talk', 'gift', 'orderRest', 'date'] as const) test('L3_E04 ' + action + ' moves focus to the new scene heading', async ({ page }) => {
  92  |     const s = action === 'date' ? ntrDateFixture() : fixture(), n = s.npcs[0], items = s.city.society!.items;
  93  |     n.ntr.lastSceneWeek = null; n.ntr.discovered = []; n.ntr.lanes[0].live = 75;
  94  |     if (action !== 'date') n.ntr.doorstep = { week: s.city.world.week - 1, laneId: 'strangers', colour: 'cherry' };
  95  |     const gift = { id: items.nextItemId++, defId: 'common-ring' }; items.inventory = [gift]; items.storage = [];
  96  |     if (action === 'orderRest') { s.city.tiles.find(t => t.id === 'field-1')!.building = { typeId: 'farm', level: 1, workers: 0, enabled: true }; n.postTileId = 'field-1'; }
  97  |     const fields = { npcId: n.character.id, action, ...(action === 'gift' ? { itemId: gift.id } : {}), ...(action === 'date' ? { venue: 'tavern' } : {}) };
  98  |     let found = false;
  99  |     for (let seed = 0; seed < 1000; seed++) { s.city.world.worldMetadata.worldSeed = seed; const r = executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, ...fields }); if (r.success && r.next.player.scene) { found = true; break; } }
  100 |     expect(found, 'fixture has a real L2 scene trigger').toBe(true);
  101 |     await openNtr(page, ntrCodec(s));
  102 |     await keyActivate(page, page.locator('[data-npc-action="' + action + '"]'));
  103 |     if (action === 'gift') await keyActivate(page, page.getByRole('button', { name: 'Give gift (1 action)', exact: true }));
  104 |     const card = page.getByRole('region', { name: 'Clue scene', exact: true });
  105 |     await expect(card.getByRole('heading')).toBeFocused();
  106 |     await page.keyboard.press('Escape'); await expect(card).toBeVisible();
  107 |     await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
  108 |   });
  109 | });
  110 | 
  111 | for (const width of [1280, 375]) test('L3_E05 another page keeps End Week available at ' + width + 'px', async ({ page }) => {
  112 |   await page.setViewportSize({ width, height: 900 }); const s = await openNtr(page, sceneFixture());
  113 |   await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  114 |   await expect(page.getByRole('region', { name: 'Clue scene', exact: true })).toHaveCount(0);
  115 |   await expect(page.getByTestId('character-' + s.npcs[0].character.id)).toHaveText(s.npcs[0].character.name + ' · Unassigned');
  116 |   await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
  117 |   await keyActivate(page, page.getByTestId('life-end-week'));
  118 |   await expect(page.locator('[data-life-view="reports"]')).toBeVisible();
  119 |   await expect(page.locator('[data-life-view="reports"]')).toContainText('You never asked ' + s.npcs[0].character.name + ' about the man. She noticed.');
  120 | });
  121 | 
  122 | test('L3_E06 moving her home preserves the scene refusal and the checkpoint', async ({ page }) => {
  123 |   const s = await openNtr(page, sceneFixture()), n = s.npcs[0]; await go(page, 'city');
  124 |   await page.getByRole('button', { name: 'Select estate-2', exact: true }).click();
  125 |   await page.getByLabel('Destination for ' + n.character.name, { exact: true }).selectOption('house-5');
  126 |   await page.getByRole('button', { name: 'Move', exact: true }).click();
> 127 |   await expect(page.getByText('Answer the scene with her first.', { exact: true })).toBeVisible();
      |                                                                                     ^ Error: expect(locator).toBeVisible() failed
  128 |   expect(await exportLife(page)).toStrictEqual(s);
  129 | });
  130 | 
```