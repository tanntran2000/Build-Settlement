const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),e=require('./engines/camp.cjs');
const rows=['town\tdifficulty\tlevyPercent\tlevyMoney\tnetPurseAfterOtherCosts\thospital12Share\tjail2Share\tsecondRansom80Weeks'];
for(const town of ['opening','prepared'])for(const difficulty of ['normal','easy'])for(const levy of [10,20]){
 let s=e.bot.startSession({seed:42,weeks:104,difficulty,preparedCamp:town==='prepared'});s.player.purse.moneyMilli=120000;
 let r=e.executeCharacterLifeCommand(s,{type:'SET_LEVY',expectedRevision:s.city.revision,percent:levy});assert(r.success,'levy');s=r.next;
 r=e.executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:1});assert(r.success,'End Week');
 const paid=e.applyDifficulty(r.report.purse.levyPaidMilli,e.difficultyProfile(difficulty).levyMoneyBps)/1000,net=(r.next.player.purse.moneyMilli-s.player.purse.moneyMilli)/1000;
 rows.push([town,difficulty,levy,paid,net,paid?12/paid:'infinite',paid?2/paid:'infinite',paid?80/paid:'infinite'].join('\t'));
}
let s=e.bot.startSession({seed:42,weeks:104,difficulty:'normal',preparedCamp:true});
const ok=f=>{const r=e.executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...f});assert(r.success,f.type+':'+(r.success?'':r.error.code));s=r.next;};
const before=s.player.purse.moneyMilli;ok({type:'CAMP_ANSWER',answer:{kind:'ransom'}});const first=before-s.player.purse.moneyMilli;ok({type:'END_WEEK',expectedWeek:1});ok({type:'NEXT_WEEK'});
if(s.city.society.pendingCard)throw Error('unexpected crisis');if(s.player.purse.robbery)ok({type:'ANSWER_ROBBERY',option:'let-go'});
e.takeNpc(s,s.npcs[0].character.id);const before2=s.player.purse.moneyMilli,snapshot=JSON.stringify(s),secondPrice=e.NPC_CAMP.answers.ransom.moneyMilli+s.camp.ransoms*e.NPC_CAMP.answers.ransom.stepMilli;
const second=e.executeCharacterLifeCommand(s,{type:'CAMP_ANSWER',expectedRevision:s.city.revision,answer:{kind:'ransom'}});
assert.equal(first,60000);assert.equal(secondPrice,80000);assert(!second.success);assert.equal(second.error.code,'NOT_ENOUGH_MONEY');assert.equal(JSON.stringify(s),snapshot);
fs.writeFileSync(path.join(__dirname,'measurements/money.tsv'),rows.join('\n')+'\n');console.log(rows.join('\n'));console.log('actual first ransom',first,'second price',secondPrice,'purse after robbery',before2,'answer',second.error.code,'unchanged',JSON.stringify(s)===snapshot);
