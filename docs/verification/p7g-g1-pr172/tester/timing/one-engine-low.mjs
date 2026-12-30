// node one-engine.mjs <engine.mjs> <0 main input | 1 G1 input> : medians per town, one engine alone in its process
import fs from 'node:fs';
const [,,file,which]=process.argv,e=await import(file),out=[];
for(const row of JSON.parse(fs.readFileSync(new URL('./towns.json',import.meta.url),'utf8'))){const input=row[1+Number(which)],a=[];
 if(!e.core.isCharacterLifeSessionState(input))throw Error('invalid town '+row[0]);
 for(let i=0;i<152;i++){const s=structuredClone(input),c={type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week},t=performance.now(),r=e.sim.executeCharacterLifeCommand(s,c),ms=performance.now()-t;if(!r.success)throw Error(JSON.stringify(r.error));if(i>=32)a.push(ms);}
 a.sort((x,y)=>x-y);out.push([(a[59]+a[60])/2,a[12]]);}
console.log(JSON.stringify(out));
