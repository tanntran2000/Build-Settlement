'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5';
module.exports=class FocusReporter {
  constructor(){this.cases=[];}
  onTestEnd(test,result){
    const name=test.titlePath().join(' / '),width=Number(/at (1280|1600)px/.exec(name)?.[1]);
    assert.equal(result.status,'passed',name);
    const attachment=result.attachments.find(row=>row.name==='d5-all-controls-focus');assert(attachment,name+' raw focus attachment');
    const raw=attachment.body?attachment.body.toString('utf8'):fs.readFileSync(attachment.path,'utf8'),rows=JSON.parse(raw);
    assert([1280,1600].includes(width));assert.equal(rows.length,24);
    fs.writeFileSync(root+'/focus-'+width+'.json',raw,'utf8');
    const minContrast=Math.min(...rows.map(row=>row.contrast));assert(minContrast>=3);assert(rows.every(row=>row.inside&&row.top>=0&&row.bottom<=row.height));
    this.cases.push({width,records:rows.length,minContrast,status:result.status});console.log('Captured '+width+' px: '+rows.length+' raw control-focus records.');
  }
  onEnd(result){
    assert.equal(result.status,'passed');assert.equal(this.cases.length,2);
    fs.writeFileSync(root+'/FOCUS-CAPTURE.json',JSON.stringify({status:result.status,cases:this.cases.sort((a,b)=>a.width-b.width),utc:new Date().toISOString()},null,2));
    console.log('Focus evidence capture: 2/2 unchanged D5_E10 cases passed.');
  }
};
