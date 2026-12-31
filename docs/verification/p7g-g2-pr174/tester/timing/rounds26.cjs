const {execFileSync}=require('child_process'),fs=require('fs'),D=__dirname+'/../../p7f/diff/',N=+process.argv[2],raw=process.argv[3];
const v={main:D+'f19.mjs',mainCopy:D+'f19-copy.mjs',g2:D+'f26.mjs'},rows={main:[],mainCopy:[],g2:[]},keys=Object.keys(v);
for(let i=0;i<N;i++)for(let k=0;k<3;k++){const n=keys[(i+k)%3],r=JSON.parse(execFileSync('node',[__dirname+'/one-engine-20.mjs',v[n]]));rows[n].push(r);fs.appendFileSync(raw,JSON.stringify([i,n,r])+'\n');}
const med=a=>{a=[...a].sort((x,y)=>x-y);const n=a.length;return (a[(n-1)>>1]+a[n>>1])/2;};
[['median',0],['10th percentile',1]].forEach(([w,q])=>{let ok=true;['guild','city','full teams','camp+patients+call'].forEach((t,i)=>{const [m,c,g]=keys.map(k=>med(rows[k].map(r=>r[i][q])));if(Math.abs(c/m-1)>0.015)ok=false;console.log(w+' | '+t+' | main '+m.toFixed(2)+' | copy '+((c/m-1)*100).toFixed(1)+'% | G2 '+g.toFixed(2)+' '+((g/m-1)*100).toFixed(1)+'%');});console.log(w+': '+(ok?'COUNTS':'does not count'));});
