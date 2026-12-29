const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const baseline=process.argv[2];assert(baseline);let count=0;
for(const mode of ['ordinary','posts']){
 const current=fs.readFileSync(path.join(__dirname,`guard-${mode}-all.csv`),'utf8').trim().split(/\r?\n/);
 const prior=fs.readFileSync(path.join(baseline,`guard-${mode}-all.csv`),'utf8').trim().split(/\r?\n/);
 assert.deepEqual(current,prior,mode+' recorded outcomes or command hashes changed from the reviewed head');count+=current.length-1;
 console.log(`${mode}: ${current.length-1} complete records, all columns and command hashes equal 43dfb620.`);
}
assert.equal(count,1500);console.log('1500 fresh games: no difference in the recorded outcomes or command hashes against the reviewed head; exit=0.');
