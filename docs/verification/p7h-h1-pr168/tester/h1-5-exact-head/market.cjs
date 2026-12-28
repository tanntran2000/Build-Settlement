const {createHash}=require('node:crypto'),fs=require('node:fs');
const bytes=n=>{const {core}=require('./'+n+'-engine.cjs'),offers=[],lots=[];
 for(let seed=0;seed<50;seed++)for(const source of ['guild','auction-house','slave-market']){
  for(let slot=0;slot<4;slot++)offers.push({seed,week:1,source,slot,value:core.generateNpc(seed,1,source,slot)});
  if(source!=='guild')lots.push({seed,week:1,source,slot:'lot',value:core.generateNpc(seed,1,source,'lot')});}
 return{offers:offers.length,lots:lots.length,buf:Buffer.from(JSON.stringify({offers,lots})+'\n')};};
const a=bytes('main'),b=bytes('trial'),r={seeds:50,offers:b.offers,lots:b.lots,byteEqual:a.buf.equals(b.buf),sha256:createHash('sha256').update(b.buf).digest('hex')};
fs.writeFileSync('market.json',JSON.stringify(r,null,2)+'\n');console.log(JSON.stringify(r));if(!r.byteEqual)process.exitCode=1;
