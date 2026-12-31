import {readFileSync,readdirSync,statSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {dirname,join,relative,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const d=dirname(fileURLToPath(import.meta.url)),root=process.argv[2]?resolve(process.argv[2]):existsSync(join(d,'packet.md'))?d:join(d,'step-0');
const raw=readFileSync(join(root,'SHA256SUMS.txt'));assert(!raw.subarray(0,3).equals(Buffer.from([239,187,191])));assert(!raw.includes(13));assert.equal(raw.at(-1),10);
const rows=raw.toString('utf8').trimEnd().split('\n'),listed=new Set();
for(const line of rows){const m=/^([a-f0-9]{64})  (.+)$/.exec(line);assert(m,'checksum format');assert(!m[2].includes('..'));assert(!listed.has(m[2]));listed.add(m[2]);const bytes=readFileSync(join(root,m[2]));assert.equal(createHash('sha256').update(bytes).digest('hex'),m[1],m[2]);}
let files=0,total=0,max=0;
const walk=p=>{for(const e of readdirSync(p,{withFileTypes:true})){const q=join(p,e.name);if(e.isDirectory())walk(q);else{const name=relative(root,q).replaceAll('\\','/'),bytes=readFileSync(q);files++;total+=bytes.length;max=Math.max(max,bytes.length);assert(bytes.length<=5*1024*1024,'file size '+name);if(name!=='SHA256SUMS.txt')assert(listed.has(name),'unlisted '+name);assert(!/\.zip$|\.trace$|(?:full|playwright)-report\.json$/i.test(name),'excluded artifact '+name);if(!/\.(gz|png)$/.test(name)){const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);assert(!/(?<![A-Za-z0-9])[A-Za-z]:[\\/](?:Users|Program Files|ProgramData)[\\/]/.test(text),'local path '+name);assert(!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text),'email '+name);}}}};
walk(root);assert.equal(files,listed.size+1);const md=readFileSync(join(root,'packet.md'),'utf8');assert(md.startsWith('Base: `e7391919'));assert(md.includes('Tân'));assert(md.includes('→'));assert(md.includes('228867cb10188a49f64c48da2237c1e000d5378c'));
console.log(`Verified ${listed.size} checksums; files ${files}; bytes ${total}; largest ${max}; UTF-8, LF/noBOM sums, no local paths/email/trace/full report.`);
