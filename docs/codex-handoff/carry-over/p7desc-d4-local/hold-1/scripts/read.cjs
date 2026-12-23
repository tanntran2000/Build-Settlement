'use strict';
const fs=require('node:fs');
const [file,start='1',end='99999']=process.argv.slice(2);
console.log(fs.readFileSync(file,'utf8').split('\n').slice(Number(start)-1,Number(end)).map((s,i)=>(i+Number(start))+':'+s).join('\n'));
