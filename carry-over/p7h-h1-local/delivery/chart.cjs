const fs=require('node:fs'),path=require('node:path'),out=__dirname;
const read=name=>JSON.parse(fs.readFileSync(path.join(out,name+'.json'),'utf8'));
const known=read('timing'),city=read('timing-city'),rush=read('pace-rush'),careful=read('pace-careful');
function bars(title,rows,max,unit,footer){return `<section><h3>${title}</h3>${rows.map(([name,value,color])=>`<div class="row"><span>${name}</span><div class="track"><i style="width:${Math.min(100,value/max*100)}%;background:var(${color})"></i></div><b>${value.toFixed(unit==='ms'?2:0)} ${unit}</b></div>`).join('')}<p>${footer}</p></section>`;}
const html=`<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;font:13px var(--font-sans);color:var(--foreground)}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}section{padding:16px;background:var(--card);border-radius:var(--radius)}h3{margin:0 0 14px;font-size:13px;font-weight:650}.row{display:grid;grid-template-columns:44px 1fr 72px;gap:8px;align-items:center;margin:9px 0}.track{height:14px;background:var(--secondary);border-radius:3px;overflow:hidden}i{display:block;height:100%}b{text-align:right;font:11px var(--font-mono);font-weight:600}p{margin:12px 0 0;font-size:11px;line-height:1.45;color:var(--muted-foreground)}.flag{color:var(--warning);font-weight:600}@media(max-width:500px){.grid{grid-template-columns:1fr}.row{grid-template-columns:42px 1fr 76px}}
</style></head><body><div class="grid">
${bars('End Week · 100 NPC + 3 known', [['main',known.stats.main.median,'--chart-1'],['H1',known.stats.trial.median,'--chart-2']],50,'ms','Median · 200 alternating pairs · 50 ms budget')}
${bars('End Week · 100 city NPC', [['main',city.stats.main.median,'--chart-1'],['H1',city.stats.trial.median,'--chart-2']],50,'ms','Main uses compatible source/ids; resident stats match.')}
${bars('Pace rush · median weeks', [['Spec',14,'--chart-1'],['Engine',rush.measured.weeks.median,'--chart-2']],Math.max(23,rush.measured.weeks.median,careful.measured.weeks.median)+3,'wk','200 courtships · no TRIAL values changed')}
${bars('Pace careful · median weeks', [['Spec',23,'--chart-1'],['Engine',careful.measured.weeks.median,'--warning']],Math.max(23,rush.measured.weeks.median,careful.measured.weeks.median)+3,'wk','<span class="flag">−39.1% from the small model · reported for owner review</span>')}
</div></body></html>`;
fs.writeFileSync(path.join(out,'metrics.html'),html);console.log('Wrote self-contained measured comparison chart.');
