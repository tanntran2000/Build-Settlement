import { readFileSync } from 'node:fs';
const [S,b]=process.argv.slice(2),B=await import(S+'/'+b),W0='/home/user/haven-c15/packages/',J=p=>JSON.parse(readFileSync(W0+p,'utf8'));
const v20=J('persistence/src/__tests__/fixtures/society-v20/life-5-weeks.json'),v21=J('persistence/src/__tests__/fixtures/society-v21/life-5-weeks.json');
const l=B.des(JSON.stringify({...v20,state:J('core/src/lipstick/__tests__/fixtures/occupied-v20.json')}));if(!l.success)throw Error(l.error.code);const st=l.state,W=st.city.world.week;
const P=(colour,u)=>({from:'departed',name:'Mira',colour,region:'hand',untilWeek:u});
const run=(n,f)=>{const s=structuredClone(st);f(s);let rows='refused';try{B.recordsToSession(B.sessionToRecords('x',s));rows='ACCEPTED'}catch(e){rows+=' '+e.message.split(': ')[1]}
 console.log(n.padEnd(30),'guard',B.ok?String(B.ok(s)).padEnd(5):'-','| import',B.des(JSON.stringify({...v21,state:s})).success?'ACCEPTED':'refused ','| rows',rows)};
const ds=[-1,0,1,2,3,4,500];
for(const c of['cherry','lychee','grape','blackberry','strawberry','peach'])for(const d of ds){run(`lord print ${c} W${d<0?d:'+'+d}`,s=>s.player.prints.push(P(c,W+d)));run(`npc print ${c} W${d<0?d:'+'+d}`,s=>s.npcs[0].condition.prints.push(P(c,W+d)));run(`worn ${c} W${d<0?d:'+'+d}`,s=>s.npcs[0].condition.lipstick={colour:c,untilWeek:W+d})}
run('action clock behind, expired',s=>{s.player.actions.week=W-1;s.player.prints=[P('cherry',W-1)]});
