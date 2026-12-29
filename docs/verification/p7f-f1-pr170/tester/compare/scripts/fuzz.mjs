// Random single damage to one leaf of a stored v22 / v23 checkpoint: records path vs file path, main vs new.
import * as M from './main.mjs'; import * as F from './f2.mjs'; import {dense} from './dense.mjs';
const [seed,count]=process.argv.slice(2).map(Number); let x=seed*2654435761>>>0; const rnd=()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296;};
const {s:m}=dense(3); m.npcs=m.npcs.slice(0,60); m.profiles=m.profiles.filter(p=>m.npcs.some(n=>n.character.id===p.id));m.bonds=m.bonds.filter(b=>m.npcs.some(n=>n.character.id===b.a)&&m.npcs.some(n=>n.character.id===b.b));
const wrap=(s,r)=>JSON.stringify({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-'+r,state:s});
const fil=(V,s,r)=>{const v=V.pers.deserializeCharacterLifeSave(wrap(s,r));return v.success?JSON.stringify(v.state):null;};
let why; const rec=(V,s)=>{let rows;try{rows=V.pers.sessionToRecords('s',s);}catch{return 'norows';}const b=JSON.stringify(rows);try{const o=V.pers.recordsToSession(rows);why='OK';if(JSON.stringify(rows)!==b)console.log('SOURCE CHANGED');return JSON.stringify(o);}catch(e){why=(e.ref??e.message);if(JSON.stringify(rows)!==b)console.log('SOURCE CHANGED');if(!(e.ref))why='THROW '+e.message;return null;}};
const up=JSON.parse(fil(F,m,22)); console.log('valid: main22',!!fil(M,m,22),!!rec(M,m),'new22',!!fil(F,m,22),!!rec(F,m),'new23',!!fil(F,up,23),!!rec(F,up));
const leaves=(o,p=[],out=[])=>{for(const k of Object.keys(o)){const v=o[k];if(v&&typeof v==='object'){leaves(v,[...p,k],out);if(rnd()<.2)out.push([...p,k]);}else out.push([...p,k]);}return out;};
const t={};const add=(k,d)=>{(t[k]??=[]).push(d);};
const roots=['npcs','npcs','npcs','player','profiles','bonds','city','outside'];
const base={22:m,23:up},all={};for(const r of [22,23])for(const k of new Set(roots))all[r+k]=leaves(base[r][k]);
for(let i=0;i<count;i++){const r=rnd()<.7?22:23,k=roots[Math.floor(rnd()*roots.length)],L=all[r+k],p=[k,...L[Math.floor(rnd()*L.length)]];const c=structuredClone(base[r]);let o=c;for(const q of p.slice(0,-1))o=o[q];const q=p.at(-1),old=o[q];
 const alt=typeof old==='number'?[old+1,old-1,-1,101,1e9,.5,null,'x']:typeof old==='string'?['x','','estate-1',null,base[r].npcs[Math.floor(rnd()*base[r].npcs.length)].character.name,base[r].npcs[Math.floor(rnd()*base[r].npcs.length)].postTileId,base[r].npcs[2].household.home]:typeof old==='boolean'?[!old,null]:[undefined,null,[],{}, 'x'];
 const nv=alt[Math.floor(rnd()*alt.length)]; if(nv===undefined)delete o[q];else o[q]=nv; if(o[q]===old)continue;
 const d=r+' '+p.join('.')+' '+JSON.stringify(old)?.slice(0,30)+' -> '+JSON.stringify(nv);
 const nf=fil(F,c,r),nr=rec(F,c),w=why; if(nr==='norows'){add('no rows',d);continue;}
 if(w.startsWith('THROW'))add('untyped throw in new',d+' '+w);
 add((nf?'accept':'refuse')+' file / '+(nr?'accept':'refuse')+' records',d+' '+w);
 if(nf&&nr&&nf!==nr){const a=JSON.parse(nf),b=JSON.parse(nr);const s=JSON.stringify;const diff=Object.keys(a).filter(k=>s(a[k])!==s(b[k]));add('both accept, different',d+' '+diff);}
 if(r===22){const mf=fil(M,c,22),mr=rec(M,c),mw=why;if(!!mf!==!!nf)add('file: main '+(mf?'accepts':'refuses')+', new not',d);if(!!mr!==!!nr)add('records: main '+(mr?'accepts':'refuses')+', new not',d+' '+w);if(!mr&&!nr&&mw!==w)add('records: other row named',d+' main '+mw+' new '+w);}}
for(const [k,v] of Object.entries(t))console.log(k,v.length,/accept file \/ accept|refuse file \/ refuse/.test(k)?'':'\n    '+v.slice(0,6).join('\n    '));
