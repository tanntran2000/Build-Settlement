import { readFileSync, writeFileSync } from 'node:fs';
import { cwd, out, base, allowed, git } from './common.mjs';
const files=git(['diff','--name-only',base]).trim().split('\n').filter(Boolean),untracked=git(['ls-files','--others','--exclude-standard']).trim().split('\n').filter(Boolean);
const outside=[...files,...untracked].filter(f=>!allowed.includes(f));
const bom=[],eof=[];
for(const file of files) {
 const old=git(['show',base+':'+file]).replaceAll('\r\n','\n'),next=readFileSync(cwd+'/'+file,'utf8').replaceAll('\r\n','\n');
 if(old.endsWith('\n')!==next.endsWith('\n'))eof.push(file);
 if(old.charCodeAt(0)!==0xfeff&&next.includes('\uFEFF')||old.charCodeAt(0)===0xfeff&&(next.charCodeAt(0)!==0xfeff||next.slice(1).includes('\uFEFF')))bom.push(file);
}
const goldenTest='packages/simulation/src/__tests__/catalog-golden.test.ts',golden='packages/simulation/src/__tests__/fixtures/catalog-golden.json';
const goldenTestEqualsMain=git(['show','49a29409:'+goldenTest])===readFileSync(cwd+'/'+goldenTest,'utf8').replaceAll('\r\n','\n');
const goldenUntouched=git(['diff',base,'--',golden]).trim()==='';
const original=JSON.parse(readFileSync(out+'base.json','utf8'));
const refsUnchanged=git(['rev-parse','feat/lipstick-l1']).trim()===original.trial&&git(['rev-parse','feat/end-week-speed']).trim()===original.endWeek;
const scan=git(['diff',base]);
const restricted=/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(scan)||/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(scan)||/\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/.test(scan);
const result={base,files,outside,bom,eof,goldenTestEqualsMain,goldenUntouched,refsUnchanged,restrictedContent:restricted,changedStartingStates:[]};
writeFileSync(out+'scope-audit.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
if(outside.length||bom.length||eof.length||!goldenTestEqualsMain||!goldenUntouched||!refsUnchanged||restricted)throw Error('Scope/audit failure');
