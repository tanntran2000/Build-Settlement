import {spawnSync} from 'node:child_process';
import {readdirSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const d=dirname(fileURLToPath(import.meta.url)),files=readdirSync(d).filter(f=>/\.(mjs|cjs)$/.test(f));
for(const f of files){const r=spawnSync(process.execPath,['--check',join(d,f)],{shell:false,encoding:'utf8'});assert.equal(r.status,0,f+' '+r.stderr);}
console.log('Syntax checked '+files.length+' measurement/packet drivers; no product edits.');
