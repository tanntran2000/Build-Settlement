'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/fix2',phase=process.env.P7DESC_FIX2_PHASE;assert(['red','green'].includes(phase));
module.exports=class BodyAttachments {
 constructor(){this.cases=[];this.tests=[];}
 onTestEnd(test,result){
  this.tests.push({title:test.title,status:result.status});const item=result.attachments.find(row=>row.name==='d5-all-controls-focus');if(!item)return;const width=Number(/at (1280|1600)px/.exec(test.titlePath().join(' / '))?.[1]);assert([1280,1600].includes(width));
  const text=item.body?item.body.toString('utf8'):fs.readFileSync(item.path,'utf8'),rows=JSON.parse(text);assert.equal(rows.length,24);fs.writeFileSync(root+'/'+phase+'-focus-'+width+'.json',text,'utf8');this.cases.push({width,records:rows.length,minContrast:Math.min(...rows.map(row=>row.contrast)),status:result.status});
 }
 onEnd(result){fs.writeFileSync(root+'/FOCUS-'+phase+'.json',JSON.stringify({phase,status:result.status,cases:this.cases.sort((a,b)=>a.width-b.width),tests:this.tests,utc:new Date().toISOString()},null,2));}
};
