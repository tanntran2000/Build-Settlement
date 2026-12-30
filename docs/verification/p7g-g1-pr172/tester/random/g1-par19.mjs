import * as N from './f19.mjs';import * as O from './f6.mjs';
const from=+process.argv[2],to=+process.argv[3];let steps=0,ok=0,bad=0,weeks=0,loads=0;
const strip=s=>{const c=JSON.parse(JSON.stringify(s));delete c.camp;for(const n of c.npcs)delete n.raiders;c.city.society.rulesetId='R';return JSON.stringify(c);};
const old=s=>{const c=JSON.parse(JSON.stringify(s));c.city.society.rulesetId='R';return JSON.stringify(c);};
for(let seed=from;seed<to;seed++){const r=N.bot.runGuard({seed,difficulty:seed%2?'easy':'normal',weeks:14,preparedPosts:seed%3===0},{});
 if(r.failure){console.log('BOTFAIL',seed,r.failure);bad++;continue;}
 // replay the same commands on both products from the same start
 let n=N.bot.startSession?N.bot.startSession({seed,difficulty:seed%2?'easy':'normal',weeks:14,preparedPosts:seed%3===0}):null,o=O.bot.startSession({seed,difficulty:seed%2?'easy':'normal',weeks:14,preparedPosts:seed%3===0});
 if(strip(n)!==old(o)){console.log('START',seed);bad++;continue;}
 for(const raw of r.commands){const c=raw?.command??raw;const a=N.sim.executeCharacterLifeCommand(n,c),b=O.sim.executeCharacterLifeCommand(o,c);steps++;
  if(a.success!==b.success||(!a.success&&JSON.stringify(a.error)!==JSON.stringify(b.error))){console.log('DIFF',seed,JSON.stringify(c).slice(0,150),a.error,b.error);bad++;break;}
  if(a.success){ok++;const ra=JSON.stringify(a.report??null),rb=JSON.stringify(b.report??null);if(strip(a.next)!==old(b.next)||ra!==rb){console.log('STATE',seed,JSON.stringify(c).slice(0,150),ra===rb);bad++;break;}n=a.next;o=b.next;if(c.type==='END_WEEK')weeks++;
   if(c.type==='NEXT_WEEK'){const t=O.pers.serializeCharacterLifeSave(o);const l=t.success&&N.pers.deserializeCharacterLifeSave(t.text);loads++;if(!l||!l.success||JSON.stringify(l.state)!==JSON.stringify(n)){console.log('UPGRADE',seed,t.error,l&&l.error);bad++;break;}}}}
}
console.log({steps,ok,weeks,loads,bad});
