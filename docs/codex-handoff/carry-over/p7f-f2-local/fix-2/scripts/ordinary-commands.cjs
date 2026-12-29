const a=require('./f1-engine.cjs'),b=require('./f2-engine.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const rows=['seed,difficulty,weeks,F1_commands,F2_commands,commands_sha256,equal'];
for(let seed=1;seed<=5;seed++)for(const difficulty of ['normal','easy']){
 const run={seed,difficulty,weeks:104,preparedPosts:false},x=a.runGuard(run,{execute:a.execute}),y=b.runGuard(run,{execute:b.execute});
 assert.equal(x.failure,null);assert.equal(y.failure,null);assert.deepEqual(y.commands,x.commands,`ordinary seed ${seed} ${difficulty}`);
 const digest=createHash('sha256').update(JSON.stringify(x.commands)).digest('hex');rows.push([seed,difficulty,x.weeksPlayed,x.commands.length,y.commands.length,digest,true].join(','));console.log(rows.at(-1));
}
fs.writeFileSync(path.join(__dirname,'ordinary-commands.csv'),rows.join('\n')+'\n');console.log('5 seeds x 2 difficulties, target104 weeks: exact ordinary command equality; exit=0');
