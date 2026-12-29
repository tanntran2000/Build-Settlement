const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const source=spawnSync('git',['show','eae47dcff9cb8abbda554b73312e632430d06b51:docs/verification/p7f-f1-pr170/tester/balance/balance-fed-town.txt'],{shell:false,encoding:'utf8'});assert.equal(source.status,0);
const rows=text=>text.split(/\r?\n/).filter(l=>l.startsWith('{"seed"')).map(l=>JSON.parse(l));
const got=rows(fs.readFileSync(path.join(__dirname,fs.existsSync(path.join(__dirname,'complete-balance-f1.txt'))?'complete-balance-f1.txt':'balance-f1-run.txt'),'utf8')),expected=rows(source.stdout);assert.equal(got.length,10);assert.deepEqual(got,expected);
console.log('F1 replay: all 10 fed-town rows exactly equal the Tester evidence at eae47dcf; exit=0');
