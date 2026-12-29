const {core}=require('./earlier-head-9661b2f9/f1-engine.cjs');
const random=core.itemRandom(1,1,'material');
console.log(JSON.stringify({seed:1,week:1,stream:'material',draws:[random(),random(),random()]}));
