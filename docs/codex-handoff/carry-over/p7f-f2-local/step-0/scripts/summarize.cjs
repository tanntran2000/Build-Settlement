const fs=require('node:fs'),path=require('node:path');
const dir=__dirname,read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const rows=read('security.txt').trim().split(/\r?\n/).slice(1).filter(x=>/^\d+,/.test(x)).map(x=>x.split(',').map(Number));
const out=['level,combat,drill,first_all_soldiers,Security_week1,Security_week5,Security_week7,Security_week8,Security_week12,Security_week52,Crime_week52,Security_target_week52,trained_week52,not_working_weeks,raid_dead'];
for(const level of [1,2])for(const combat of [0,50,70])for(const drill of [0,1]){
 const r=rows.filter(x=>x[0]===level&&x[1]===combat&&x[2]===drill),at=w=>r.find(x=>x[3]===w),last=at(52);
 out.push([level,combat,drill,r.find(x=>x[7]===level*4)?.[3]??'none',...[1,5,7,8,12,52].map(w=>at(w)[4]),last[5],last[6],last[7],r.filter(x=>!x[9]).length,r.reduce((n,x)=>n+x[10],0)].join(','));
}
fs.writeFileSync(path.join(dir,'security-summary.csv'),out.join('\n')+'\n');console.log(out.join('\n'));
const jsonRows=n=>read(n).split(/\r?\n/).filter(x=>x.startsWith('{"seed"')).map(x=>JSON.parse(x));
const balance=[];
for(const [version,file] of [['F1','complete-balance-f1.txt'],['F2','complete-balance.txt']])for(const layout of ['one each','teams']){
 if(!fs.existsSync(path.join(dir,file)))continue;const r=jsonRows(file).filter(x=>x.layout===layout),mean=k=>r.reduce((n,x)=>n+x[k],0)/r.length;
 balance.push({version,layout,priceShare:mean('priceShare'),discount:100*(1-mean('priceShare')),security:mean('security'),gold:mean('goldGained'),goodsRevenue:mean('goodsRevenue'),goodsServed:mean('goodsServed'),materials:Object.fromEntries(Object.keys(r[0].net).map(k=>[k,r.reduce((n,x)=>n+x.net[k],0)/r.length]))});
}
fs.writeFileSync(path.join(dir,'balance-summary.csv'),['version,layout,priceShare,discountPercent,Security,Gold,goodsRevenue,goodsServed,wheat,food,wood,iron,stone,wool,cloth,herbs',...balance.map(r=>[r.version,r.layout,r.priceShare,r.discount,r.security,r.gold,r.goodsRevenue,r.goodsServed,...Object.values(r.materials)].join(','))].join('\n')+'\n');
console.log(balance);
