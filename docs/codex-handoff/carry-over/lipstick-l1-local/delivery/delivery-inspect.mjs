import { readdirSync, statSync, readFileSync } from 'node:fs';
import { git, out } from './edit.mjs';
const files=readdirSync(out).filter(name=>statSync(out+name).isFile()).map(name=>({name,bytes:statSync(out+name).size}));
console.log(JSON.stringify({files:files.length,over5MB:files.filter(file=>file.bytes>5*1024*1024),largest:files.sort((a,b)=>b.bytes-a.bytes).slice(0,5),fixtures:JSON.parse(readFileSync(out+'fixture-comparison.json','utf8')),saved:JSON.parse(readFileSync(out+'save-size.json','utf8'))},null,2));
console.log(git(['log','49a29409..HEAD','--format=%H %s']));
