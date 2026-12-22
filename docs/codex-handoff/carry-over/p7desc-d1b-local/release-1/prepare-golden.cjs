// Preserve the old golden outside the worktree so the repo's exclusive-create generator can refresh it once.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const W='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b',relative='packages/simulation/src/__tests__/fixtures/catalog-golden.json';
const source=path.resolve(W,relative),destination=path.resolve(__dirname,'base-catalog-golden.json');
assert(source.startsWith(path.resolve(W)+path.sep));assert(destination.startsWith(path.resolve(__dirname)+path.sep));
assert(!fs.existsSync(destination));
const r=cp.spawnSync('git',['show','118ab4ff6ac91b7fc6c10ddea3069debed41632e:'+relative],{cwd:W,maxBuffer:5000000});assert.equal(r.status,0);
assert.equal(fs.readFileSync(source,'utf8').replace(/\r\n/g,'\n'),r.stdout.toString('utf8'));
fs.renameSync(source,destination);console.log('Preserved exact base catalog-golden.json; repository generator may exclusive-create its approved replacement.');
