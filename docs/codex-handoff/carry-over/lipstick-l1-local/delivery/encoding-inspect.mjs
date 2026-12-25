import { readFileSync, readdirSync, statSync } from 'node:fs';
import { out, git } from './edit.mjs';
const expected='Duy\u1ec7t k\u1ebf ho\u1ea1ch son m\u00f4i';
const suspect=[];
for(const name of readdirSync(out))if(statSync(out+name).isFile()&&/\.(md|mjs|txt|json)$/.test(name)) {
  const text=readFileSync(out+name,'utf8');
  if(/\uFFFD|\u00e2\u20ac|Duy\u00e1/.test(text))suspect.push(name);
}
console.log(JSON.stringify({planHasQuote:git(['show','576ca86d:docs/superpowers/plans/2026-12-25-lipstick.md']).includes(expected),progressHasQuote:readFileSync(out+'progress.md','utf8').includes(expected),suspect},null,2));
