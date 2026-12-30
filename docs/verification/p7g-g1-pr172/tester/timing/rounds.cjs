const {execFileSync}=require('child_process'),D=__dirname+'/../../p7f/diff/';const N=+process.argv[2];
const v={main:[D+'f6.mjs','0'],mainCopy:[D+'f6-copy.mjs','0'],g1:[D+'f19.mjs','1']},rows={main:[],mainCopy:[],g1:[]};
const keys=Object.keys(v);for(let i=0;i<N;i++)for(let k=0;k<3;k++){const n=keys[(i+k)%3];rows[n].push(JSON.parse(execFileSync('node',[__dirname+'/one-engine.mjs',...v[n]])));}
const med=a=>{a=[...a].sort((x,y)=>x-y);const n=a.length;return (a[(n-1)>>1]+a[n>>1])/2;};
console.log('One engine per process, 32 warm-ups + 120 End Weeks per town, '+N+' processes each, order rotated. Medians of the process medians, ms.');
['guild','city','full teams'].forEach((t,i)=>{const m=med(rows.main.map(r=>r[i])),c=med(rows.mainCopy.map(r=>r[i])),g=med(rows.g1.map(r=>r[i]));console.log(t,'main',m.toFixed(2),'main copy',c.toFixed(2),((c/m-1)*100).toFixed(1)+'%','G1',g.toFixed(2),((g/m-1)*100).toFixed(1)+'%');});
console.log(JSON.stringify(rows));
