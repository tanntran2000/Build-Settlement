import path from 'node:path';
import { spawnSync } from 'node:child_process';
const root=process.cwd(),ref='43dfb620c3aff27c9b2b1299ff56af4525931fea';
const products=new Set(['packages/simulation/src/character-life-command.ts',...['society-view.ts','items-view.ts','posts-view.ts','PostTeam.svelte','posts-text.json'].map(p=>'packages/ui/src/'+p)]);
export default {
 root,
 plugins:[{name:'reviewed-product-negative-control',enforce:'pre',load(id){
  const relative=path.relative(root,id.split('?')[0]).replaceAll('\\','/');if(!products.has(relative))return null;
  const old=spawnSync('git',['show',ref+':'+relative],{shell:false,encoding:'utf8',maxBuffer:4*1024*1024});if(old.status!==0)throw Error('Cannot read reviewed product source: '+relative);
  console.log('OLD_PRODUCT '+ref+' '+relative);return old.stdout;
 }}],
 test:{include:['packages/ui/src/__tests__/posts-view.test.ts','packages/ui/src/__tests__/barracks-view.test.ts'],exclude:['node_modules/**','dist/**']}
};
