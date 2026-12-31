const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const main=require('./engines/main-trace.cjs'),trial=require('./engines/trial-trace.cjs');
const lines=['mode\tseeds\tweeks\tticks\tcommands\tcrimeDraws\tmismatches'];
function town(e,seed,mode){const r=e.core.createCharacterLifeSession(seed,{...e.core.DEFAULT_PLAYER_DRAFT,currentName:'Parity Keeper'});assert(r.success);let s=r.value;
 const stock=s.city.world.settlements[s.city.world.activeSettlementId].inventory;for(const k of Object.keys(stock))stock[k]=100000000;
 for(const k of Object.keys(s.city.society.stocksMilli))s.city.society.stocksMilli[k]=100000000;s.city.goodsStock.amountMilli=100000000;
 if(mode!=='empty')s=e.withNpcs(s,e.NPC_TEST_KEYS);
 if(mode==='mansion'){const rooms=e.seedFixtureMansionBeds(s.city,3);s.npcs.forEach((n,i)=>{n.household.home='estate-1';n.household.room=rooms[i];});}
 assert(e.isCharacterLifeSessionState(s));assert(s.npcs.every(n=>n.raiders===null));return s;}
for(const mode of ['empty','hall','mansion']){let ticks=0,commands=0,crimeDraws=0;
 for(let seed=0;seed<40;seed++){let a=town(main,seed,mode),b=town(trial,seed,mode);assert.deepEqual(b,a);
  const act=fields=>{const raw={expectedRevision:a.city.revision,...fields};globalThis.__g2CrimeDraws=[];const x=main.executeCharacterLifeCommand(a,raw),draws=globalThis.__g2CrimeDraws;
   globalThis.__g2CrimeDraws=[];const y=trial.executeCharacterLifeCommand(b,raw);assert.deepEqual(globalThis.__g2CrimeDraws,draws,`${mode} seed${seed} ${raw.type} crime draws`);crimeDraws+=draws.length;
   assert(x.success,`${mode} seed${seed} ${raw.type} ${x.error?.code}`);assert.deepEqual(y,x,`${mode} seed${seed} week${a.city.world.week} ${raw.type}`);a=x.next;b=y.next;commands++;};
  for(let w=0;w<30;w++){if(a.city.society.pendingCard){const c=a.city.society.pendingCard;const stocks=a.city.world.settlements[a.city.world.activeSettlementId].inventory;
    const option=main.crisisOptions(c.kind,{population:main.societyPopulation(a.city.society),goldMilli:stocks.gold,security:a.city.society.order.security,promisePending:a.city.society.crisis.promise!==null}).find(o=>o.available);assert(option);act({type:'CHOOSE_CARD_OPTION',cardId:c.id,option:option.option});}
   if(a.player.purse.robbery)act({type:'ANSWER_ROBBERY',option:'let-go'});act({type:'END_WEEK',expectedWeek:a.city.world.week});act({type:'NEXT_WEEK'});ticks++;}
 }
 lines.push([mode,40,30,ticks,commands,crimeDraws,0].join('\t'));console.log(lines.at(-1));
}
fs.writeFileSync(path.join(__dirname,'measurements','parity.tsv'),lines.join('\n')+'\n');
