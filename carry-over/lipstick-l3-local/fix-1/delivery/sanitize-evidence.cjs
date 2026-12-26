const fs=require('node:fs'),path=require('node:path');
const out=__dirname,root=process.cwd();
const replaceCI=(s,from,to)=>{let at=0,i,result='';const lower=s.toLowerCase(),needle=from.toLowerCase();while((i=lower.indexOf(needle,at))>=0){result+=s.slice(at,i)+to;at=i+from.length;}return result+s.slice(at);};
const replacements=[[root,'<worktree>'],[root.replaceAll('\\','/'),'<worktree>'],[root.replaceAll('/','\\'),'<worktree>'],[out,'<delivery>'],[out.replaceAll('\\','/'),'<delivery>'],[out.replaceAll('/','\\'),'<delivery>']];
replacements.push([['..','..','..','local-drafts','lipstick-l3','fix-1'].join(String.fromCharCode(92)),'<packet>'],[['..','..','..','local-drafts','lipstick-l3','fix-1'].join('/'),'<packet>']);
const localHome=require('node:os').homedir();
replacements.push([localHome,'<home>'],[localHome.replaceAll(String.fromCharCode(92),'/'),'<home>'],[localHome.replaceAll(String.fromCharCode(92),String.fromCharCode(92,92)),'<home>']);
const text=s=>{for(const [from,to] of replacements)s=replaceCI(s,from,to);if(/^[A-Z]:[\\/]/i.test(s))s='<local-tool-path>';return s.replace(/\x1b\[[0-9;]*m/g,'').replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'<email>');};
const deep=x=>typeof x==='string'?text(x):Array.isArray(x)?x.map(deep):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[text(k),deep(v)])):x;
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,e.name);if(e.isDirectory())walk(file);else if(/\.(?:txt|md|json|diff|patch)$/.test(e.name)&&e.name!=='SHA256SUMS.txt'){const input=fs.readFileSync(file,'utf8');fs.writeFileSync(file,e.name.endsWith('.json')?JSON.stringify(deep(JSON.parse(input)),null,input.length>500000?undefined:2)+'\n':text(input));}}}
if(process.argv.includes('--check')){if(text(root.toLowerCase())!=='<worktree>'||text(out.replaceAll('\\','/'))!=='<delivery>')throw Error('Redaction failed');console.log('Path redaction check passed.');}else{walk(out);console.log('Sanitized text evidence.');}
