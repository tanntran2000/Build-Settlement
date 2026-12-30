// Written before the measurement (2026-12-30), after try 1 and two hours of waiting for a quiet host.
// Host noise only ever adds time, so each process gives its median and its 10th percentile (13th of 120 End Weeks).
// A try counts, for the estimate concerned, only when main and its own copy differ by at most 1.5 % in all three towns. Every try is kept.
const {execFileSync}=require('child_process'),fs=require('fs'),D=__dirname+'/../../p7f/diff/',N=+process.argv[2],raw=process.argv[3];
const v={main:[D+'f6.mjs','0'],mainCopy:[D+'f6-copy.mjs','0'],g1:[D+'f19.mjs','1']},rows={main:[],mainCopy:[],g1:[]},keys=Object.keys(v);
for(let i=0;i<N;i++)for(let k=0;k<3;k++){const n=keys[(i+k)%3],r=JSON.parse(execFileSync('node',[__dirname+'/one-engine-low.mjs',...v[n]]));rows[n].push(r);fs.appendFileSync(raw,JSON.stringify([i,n,r])+'\n');}
const med=a=>{a=[...a].sort((x,y)=>x-y);const n=a.length;return (a[(n-1)>>1]+a[n>>1])/2;};
console.log(N+' processes for each engine and all towns, order rotated, 32 warm-ups + 120 End Weeks per town. ms.');
[['median',0],['10th percentile',1]].forEach(([w,q])=>{let ok=true;['guild','city','full teams'].forEach((t,i)=>{const [m,c,g]=keys.map(k=>med(rows[k].map(r=>r[i][q])));if(Math.abs(c/m-1)>0.015)ok=false;console.log(w+' | '+t+' | main '+m.toFixed(2)+' | main copy '+c.toFixed(2)+' '+((c/m-1)*100).toFixed(1)+'% | G1 '+g.toFixed(2)+' '+((g/m-1)*100).toFixed(1)+'%');});console.log(w+': '+(ok?'COUNTS':'does not count'));});
