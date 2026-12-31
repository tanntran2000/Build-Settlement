const assert = require('node:assert/strict');
const fs = require('node:fs');
const ctx = require('./context.cjs');
const main = require('./main-engine.cjs');
const trial = require('./trial-engine.cjs');
function town(engine, seed, mode) {
  const made = engine.core.createCharacterLifeSession(seed, { ...structuredClone(engine.core.DEFAULT_PLAYER_DRAFT), currentName: 'Parity Keeper' });
  assert(made.success); const s = made.value;
  const stocks = s.city.world.settlements[s.city.world.activeSettlementId].inventory;
  for (const key of Object.keys(stocks)) stocks[key] = 100_000_000;
  s.city.goodsStock.amountMilli = 100_000_000;
  for (const key of Object.keys(s.city.society.stocksMilli)) s.city.society.stocksMilli[key] = 100_000_000;
  if (mode === 'mansion') {
    s.city.society.mansion.rooms.push({id:'room-3',typeId:'bedroom',level:1,furniture:['single-bed','single-bed']});
    s.city.society.mansion.nextRoomSeq = 4;
  }
  if (mode !== 'empty') for (let i = 0; i < 3; i++) {
    const {npc,profile} = engine.core.generateNpc(seed, 1, 'guild', i);
    npc.character.id = profile.id = 'parity-resident-' + i;
    npc.character.name = 'Parity Resident ' + i;
    if (mode === 'mansion') { npc.household.home = 'estate-1'; npc.household.room = 'room-3'; }
    s.npcs.push(npc); s.profiles.push(profile);
  }
  if (mode === 'hall') assert(s.npcs.every(n => s.city.tiles.find(t => t.id === n.household.home)?.building?.typeId === 'retainers-hall'));
  assert(engine.core.isCharacterLifeSessionState(s), 'valid starting town ' + mode);
  return s;
}
function project(result) {
  const copy = structuredClone(result), s = copy.next ?? copy;
  if (s.city) {
    s.city.society.rulesetId = 'tile-society-23';
    if (Object.hasOwn(s, 'camp')) { assert.deepEqual(s.camp.held, []); assert.equal(s.camp.plan, null); delete s.camp; }
    for (const n of s.npcs) { assert.equal(n.raiders, null); delete n.raiders; }
  }
  return JSON.stringify(copy);
}
const results = [];
for (const mode of ['empty', 'mansion', 'hall']) {
  let ticks = 0, commands = 0;
  for (let seed = 0; seed < 40; seed++) {
    ctx.verify();
    let a = town(main, seed, mode), b = town(trial, seed, mode);
    assert.equal(project(b), JSON.stringify(a));
    function action(fields) {
      const raw = {expectedRevision:a.city.revision,...fields};
      const x = main.executeCharacterLifeCommand(a,raw), y = trial.executeCharacterLifeCommand(b,raw);
      assert(x.success, JSON.stringify({mode,seed,week:a.city.world.week,fields,error:x.error}));
      assert.equal(project(y), JSON.stringify(x), JSON.stringify({mode,seed,week:a.city.world.week,type:raw.type}));
      a = x.next; b = y.next; commands++;
    }
    for (let week = 0; week < 30; week++) {
      if (a.city.society.pendingCard) action({type:'CHOOSE_CARD_OPTION',cardId:a.city.society.pendingCard.id,option:'pay'});
      if (a.player.purse.robbery) action({type:'ANSWER_ROBBERY',option:'let-go'});
      action({type:'END_WEEK',expectedWeek:a.city.world.week});
      action({type:'NEXT_WEEK'}); ticks++;
    }
  }
  results.push({mode,seeds:40,weeks:30,ticks,commands,mismatches:0});
  console.log(`${mode}: ${ticks} weeks, ${commands} commands, identical old bytes`);
}
fs.writeFileSync(`${__dirname}/switch-parity.txt`, `base 1c407ef5fab1cb376277cdc62371ad4fa2e4dcab\n${results.map(row => `${row.mode}\t${row.seeds}\t${row.weeks}\t${row.ticks}\t${row.commands}\t${row.mismatches}`).join('\n')}\nexit 0\n`);
