const a=require('./main.cjs'),b=require('./head.cjs');let n=0,leaves=0,diff=[],thaw=[];
const isFn=x=>typeof x==='function';
function walk(x,y,p){if(isFn(x)&&isFn(y))return;if(x===null||typeof x!=='object'){leaves++;if(!Object.is(x,y))diff.push(p);return;}
 if(y===null||typeof y!=='object'){diff.push(p);return;}const k=Object.keys(x),l=Object.keys(y);if(k.join('\0')!==l.join('\0')){diff.push(p+' keys '+k.length+'/'+l.length);}
 if(Object.isFrozen(x)&&!Object.isFrozen(y))thaw.push(p);for(const q of k)walk(x[q],y[q],p+'.'+q);}
const only=(p,q)=>Object.keys(p).filter(k=>!(k in q));console.log('only main',only(a,b),'only head',only(b,a));
for(const k of Object.keys(a)){if(k in b&&!isFn(a[k])){n++;if(/^(cat|trial|c|w)_/.test(k)){for(const q of Object.keys(a[k])){if(!(q in b[k])){diff.push(k+'.'+q+' missing');continue}walk(a[k][q],b[k][q],k+'.'+q)}}else walk(a[k],b[k],k)}}
console.log(JSON.stringify({exports:n,leaves,different:diff.slice(0,20),noLongerFrozen:thaw.slice(0,20)}));
