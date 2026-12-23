'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/fix1';
module.exports=class BodyAttachments {
 constructor(){this.cases=[];}
 onTestEnd(test,result){
  const item=result.attachments.find(row=>row.name==='d5-all-controls-focus');if(!item)return;
  const width=Number(/at (1280|1600)px/.exec(test.titlePath().join(' / '))?.[1]);assert([1280,1600].includes(width));
  const text=item.body?item.body.toString('utf8'):fs.readFileSync(item.path,'utf8'),rows=JSON.parse(text);assert.equal(rows.length,24);
  fs.writeFileSync(root+'/focus-'+width+'.json',text,'utf8');this.cases.push({width,records:rows.length,minContrast:Math.min(...rows.map(row=>row.contrast)),status:result.status});
 }
 onEnd(result){
  fs.writeFileSync(root+'/FOCUS-SUMMARY.json',JSON.stringify({status:result.status,cases:this.cases.sort((a,b)=>a.width-b.width),utc:new Date().toISOString()},null,2));
 }
};
