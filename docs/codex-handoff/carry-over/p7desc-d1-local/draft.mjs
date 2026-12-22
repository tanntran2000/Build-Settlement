// Prepare the requested Step 0 documents from pinned source evidence.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
const base='2d9baa377966e9c58cd86803076b909b25f4686d';
const repo='C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const git=(...a)=>{const r=spawnSync('git',a,{cwd:repo,maxBuffer:40_000_000});if(r.status!==0)throw Error(r.stderr.toString());return r.stdout;};
const read=p=>git('show',base+':'+p).toString();
const put=(p,s)=>{const b=Buffer.from(s.replace(/\r\n/g,'\n').trimEnd());if(b.length>=5_000_000)throw Error(p);fs.mkdirSync(path.dirname(path.join(dir,p)),{recursive:true});fs.writeFileSync(path.join(dir,p),b);};
const products=[
 'packages/core/src/data/npc-condition.json','packages/core/src/data/validate.ts','packages/core/src/data/tuning.json','packages/core/src/data/npc-generator.json',
 ...['catalog','types','invariants','rules'].map(s=>'packages/core/src/condition/'+s+'.ts'),
 ...['types','body','invariants'].map(s=>'packages/core/src/ntr/'+s+'.ts'),
 'packages/core/src/world/npc.ts','packages/core/src/world/npc-generator.ts','packages/core/src/trial/society.ts','packages/core/src/index.ts',
 ...['upgrade-v18','upgrade-v17','session-records','character-life-save','world-session-save','index'].map(s=>'packages/persistence/src/'+s+'.ts'),
 ...['character-life-session','world-npc-session','world-session'].map(s=>'packages/ui/src/'+s+'.ts'),
];
// Use full Git output for classification; compact display evidence must never decide coverage.
const search=git('grep','-n','-I','-F','tile-society-18',base,'--','packages','tests/e2e','scripts').toString().split('\n');
const parse=s=>{const m=s.match(/^[0-9a-f]{40}:([^:]+):(\d+):(.*)$/);return m?{path:m[1],line:+m[2],text:m[3]}:null;};
const literal=search.map(parse).filter(Boolean).filter(r=>r.text.includes('tile-society-18')&&!r.path.includes('/fixtures/')&&(/\.(ts|svelte)$/.test(r.path)||r.path==='packages/core/src/data/tuning.json'));
const versionTests=[...new Set(literal.filter(r=>/\.(test|spec)\.ts$/.test(r.path)).map(r=>r.path))];
const shapeTests=[
 'packages/core/src/__tests__/catalog-data.test.ts',
 'packages/core/src/bonds/__tests__/npc-bonds-state.test.ts','packages/core/src/ntr/__tests__/npc-ntr-state.test.ts',
 'packages/core/src/interaction/__tests__/npc-interaction-data.test.ts','packages/core/src/world/__tests__/npc-life.test.ts',
 'packages/core/src/world/__tests__/npc-generator.test.ts','packages/persistence/src/__tests__/session-records.test.ts',
 'packages/persistence/src/__tests__/item-records.test.ts','packages/simulation/src/__tests__/npc-ntr-imports.test.ts',
 'packages/simulation/src/__tests__/guard-bot/properties.ts','packages/simulation/src/__tests__/guard-bot-self.test.ts',
 'packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts','packages/simulation/src/__tests__/crisis-fixtures.test.ts','packages/simulation/src/__tests__/law-fixture.test.ts',
];
const newTests=[
 'packages/core/src/condition/__tests__/npc-condition-data.test.ts','packages/core/src/condition/__tests__/npc-condition-state.test.ts',
 'packages/core/src/condition/__tests__/capture-generator-v18.test.ts','packages/persistence/src/__tests__/upgrade-v18.test.ts','packages/ui/src/__tests__/v18-load.test.ts',
 'packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.ts',
];
const names=JSON.parse(fs.readFileSync(path.join(dir,'evidence/society-v18-manifest.json'),'utf8')).map(f=>path.basename(f.path));
const fixtures=[...names.map(s=>'packages/persistence/src/__tests__/fixtures/society-v19/'+s),
 'packages/core/src/condition/__tests__/fixtures/generator-v18.json','packages/core/src/condition/__tests__/fixtures/generator-v18.manifest.json',
 'packages/persistence/src/__tests__/fixtures/society-v19/manifest.json',
 'packages/simulation/src/__tests__/fixtures/catalog-golden.json',
 'packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.txt','packages/simulation/src/__tests__/fixtures/p7desc-d1-manifest.json'];
// Do not place manifest.json inside society-v19: existing directory walkers assume all files are save envelopes.
fixtures.splice(fixtures.indexOf('packages/persistence/src/__tests__/fixtures/society-v19/manifest.json'),1);
const allow=[...new Set([...products,...versionTests,...shapeTests,...newTests,...fixtures])].sort();
put('allowlist.json',JSON.stringify(allow,null,2));
put('p7desc-d1-run.json',JSON.stringify({quietMeanMax:30,quietPeakMax:50,quietRounds:12,quietIntervalSec:300,worktree:'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b',branch:'feat/p7desc-d1',delivery:'C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery/runner',base,allowlist:allow},null,2));
const esc=s=>s.replaceAll('|','\\|').replaceAll('`','\\`');
let before='# D1 before -> after, pinned source and complete release inventory\n\nBase `'+base+'`; design `db1086da6a9446aff92db232d40a4dd134e49d1f`. This is a proposed edit inventory, not an applied patch. Every existing source line below comes from that base. Missing new paths are absent at base; proposed declarations are in CONTRACTS.md. Historical fixture bytes, old path-diff reports and old generator oracles remain frozen.\n\n## All current ruleset literal pins\n\nThese lines describe live factories, current envelopes or final upgrade output: every displayed literal18 becomes literal19. A historical source version (v14–v17) does not change. New v18 source cases are added separately, never by relabelling v19 as v18.\n\n| File:line | Exact current text | After |\n|---|---|---|\n';
for(const r of literal)before+='| '+r.path+':'+r.line+' | `'+esc(r.text)+'` | `'+esc(r.text.replaceAll('tile-society-18','tile-society-19'))+'` |\n';
before+='\n## Appearance data: exact catalog-backed lists\n\nPresentation remains feminine; numeric height/weight/measurement choices stay unchanged. The following lists expand without changing draw calls. Outfit expansion is explicitly included in owner decision4.\n\n| File:line / field | Current parsed JSON value | Proposed exact value |\n|---|---|---|\n';
const generator=JSON.parse(read('packages/core/src/data/npc-generator.json'));
const cat=read('packages/core/src/character/catalog.ts');
const ids=name=>{const declaration=cat.slice(cat.indexOf('export const '+name));const block=declaration.slice(0,declaration.indexOf('\n]);'));return [...block.matchAll(/id: '([^']+)'/g)].map(m=>m[1]);};
const looks=[['skinTone','SKIN_TONES'],['eyeColor','EYE_COLORS'],['hair.color','HAIR_COLORS'],['hair.length','HAIR_LENGTHS'],['hair.texture','HAIR_TEXTURES'],['hair.style','HAIR_STYLES'],['face.shape','FACE_SHAPES'],['face.features','FACE_FEATURES'],['build','BUILDS'],['outfit','OUTFITS']];
const glines=read('packages/core/src/data/npc-generator.json').split('\n');
for(const [field,catalog]of looks){const keys=field.split('.'),old=keys.reduce((o,k)=>o[k],generator.appearance);let next=ids(catalog);if(field==='face.features')next=next.map(id=>[id]);if(field==='outfit')next=['role_default',...next];const key=keys.at(-1);const line=glines.findIndex(s=>s.trim()==='"'+key+'": [')+1;before+='| packages/core/src/data/npc-generator.json:'+line+' '+field+' | `'+JSON.stringify(old)+'` | `'+JSON.stringify(next)+'` |\n';}
before+='\n## Other precise source transformations\n\n| File:line at base | Current text / contract | Before -> after / reason |\n|---|---|---|\n';
const pins=JSON.parse(fs.readFileSync(path.join(dir,'evidence/source-pins.json'),'utf8'));
const rows=[];
for(const f of pins)for(const h of f.hits){let after=null;
 if(/NPC_KEYS =|Object.keys\((npc|made.npc|next.npcs\[0\]|first)\)/.test(h.text)&&h.text.includes("'ntr', 'body'"))after=h.text.replace("'ntr', 'body'","'ntr', 'body', 'condition'");
 if(h.text.includes("lastTier: 'pure'")&&/(__tests__|ntr\/body)/.test(f.path))after=h.text.replace("lastTier: 'pure'","lastTier: 'pure', strayed: false");
 if(h.text.includes("['intent', 'arc', 'secret', 'ntr', 'body']"))after=h.text.replace("['intent', 'arc', 'secret', 'ntr', 'body']","['intent', 'arc', 'secret', 'ntr', 'body', 'condition']");
 if(/(?:delete npc\.body|deleteProperty\(.+, 'body'\))/.test(h.text))after=h.text+' + remove condition in the same historical source/restoration loop';
 if(h.text.includes('const {')&&h.text.includes('ntr')&&h.text.includes('body'))after=h.text+' + exclude condition, and handle appearance only through pinned base witness (generator tests)';
 if(after&&allow.includes(f.path))rows.push([f.path+':'+h.line,h.text,after]);}
for(const r of rows)before+='| '+r[0]+' | `'+esc(r[1])+'` | `'+esc(r[2])+'` |\n';
before+='\nSome transformations add surrounding assertions rather than replacing one line. The following bounded changes are also part of decision1:\n\n| File:line | Current text | Before -> after |\n|---|---|---|\n';
const semantic=[
 ['packages/core/src/ntr/__tests__/npc-ntr-state.test.ts',21,'The local Ntr test interface also appends strayed:boolean; its live ZERO literal appends false. Frozen historical input types stay separate.'],
 ['packages/core/src/world/npc.ts',26,'WorldNpc ends in body -> append condition: NpcCondition as final key.'],
 ['packages/core/src/world/npc.ts',73,"Live keys stop at body -> append condition; historical keys remain unchanged."],
 ['packages/core/src/world/npc.ts',79,'isNpcNtr and isNpcBody -> additionally isNpcCondition(npc.condition, city.world.week). Planned gate at84-85 unchanged.'],
 ['packages/core/src/ntr/types.ts',17,'Append strayed: boolean after lastTier.'],
 ['packages/core/src/ntr/invariants.ts',25,"Append strayed to exact key list; at28 additionally require typeof raw.strayed === 'boolean'."],
 ['packages/core/src/world/npc-generator.ts',147,'Return the same body and conditionFromBody(body); append condition after body, consume no draw.'],
 ['packages/persistence/src/upgrade-v17.ts',15,"SOCIETY_RULESET -> literal 'tile-society-18'; do not validate this intermediate against live v19."],
 ['packages/persistence/src/upgrade-v17.ts',23,'Live emptyNtr -> private frozen v18 zero constructor with no strayed. No condition is added at this stage.'],
 ['packages/persistence/src/upgrade-v17.ts',26,'convert predicate -> finish callback returning T|null, through matching upgradeV18* exports.'],
 ['packages/persistence/src/session-records.ts',78,'Add V18 to usesDetachedItems; preserve detached item row checks.'],
 ['packages/persistence/src/session-records.ts',103,'World bonds row inclusion current||V17 -> current||V18||V17.'],
 ['packages/persistence/src/session-records.ts',190,'Player validator current||v17 -> current||v18||v17.'],
 ['packages/persistence/src/session-records.ts',199,'Add strict historical v18 candidate upgrade path; preserve recovered returned roster at final upgrade.'],
 ['packages/persistence/src/session-records.ts',230,'Read bonds for v18; add v18 full-session upgrader at231-234.'],
 ['packages/persistence/src/character-life-save.ts',64,'Supported historical versions V14..V17 -> V14..V18, dispatch corresponding life upgrader. Extend malformed envelope classification at61.'],
 ['packages/persistence/src/world-session-save.ts',66,'Supported World versions V14..V17 -> V14..V18 including the upgrade branch at70.'],
 ['packages/ui/src/character-life-session.ts',50,'Add V18 branch in prepareCharacterLifeLoad.'],
 ['packages/ui/src/character-life-session.ts',98,'Add !identifiesRuleset(records,V18_RULESET); an upgraded old slot must not be rewritten by migration bookkeeping.'],
 ['packages/ui/src/character-life-session.ts',109,'Add V18 to BOTH envelope and nested-state legacy version lists.'],
 ['packages/ui/src/world-npc-session.ts',13,'Add V18_RULESET -> upgradeV18NpcWorldSession branch.'],
 ['packages/ui/src/world-session.ts',12,'Add V18_RULESET -> upgradeV18WorldSession branch.'],
 ['packages/core/src/bonds/__tests__/npc-bonds-state.test.ts',75,'Compare legacy exact JSON except appearance against immutable v16 witness; append condition to strip list; independently assert new condition/strayed and new appearance.'],
 ['packages/core/src/bonds/__tests__/npc-bonds-state.test.ts',76,'Whole profile equality -> all profile fields except appearance equal old fixture, actual appearance checked by D206/D207.'],
 ['packages/core/src/ntr/__tests__/npc-ntr-state.test.ts',68,'Strip condition as well; compare all other fields except appearance; assert exact new defaults/starting wear independently.'],
 ['packages/core/src/world/__tests__/npc-generator.test.ts',61,'Exclude condition; use pinned main appearance witness to retain four ORIGINAL sample hash strings at24-27.'],
 ['packages/persistence/src/__tests__/session-records.test.ts',17,'v14..v17 upgraded family -> v14..v18; current case line27 becomes society-v19.'],
 ['packages/persistence/src/__tests__/session-records.test.ts',81,'Historical NPC destructuring also excludes condition.'],
 ['packages/persistence/src/__tests__/upgrade-v17.test.ts',43,'Final expected NPC adds new condition and false strayed; historical ZERO in the frozen bridge remains separate.'],
 ['packages/persistence/src/__tests__/upgrade-v17.test.ts',186,'encode(next,18) -> encode(next,19) for malformed CURRENT state tests; same exact INVALID error.'],
 ['packages/persistence/src/__tests__/upgrade-v17.test.ts',272,'Current control encode(state,18) ->19; every current malformed encode at276/278 likewise19.'],
 ['packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts',100,'Promote frozen initial v18 through upgradeV18Session; do not feed v18 to live dispatcher.'],
 ['packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts',102,'Compare v18 projection with exact frozen row.input, not raw v19 text.'],
 ['packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts',104,'Compare projected result with exact row.result; only ruleset, condition and strayed normalized; assert additions separately. Oracle hash at119 stays unchanged.'],
 ['packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts',234,'Full manually assigned NTR -> append strayed:false; no change to lane/behavior values.'],
 ['packages/simulation/src/__tests__/guard-bot/properties.ts',61,'Check condition alongside existing independent ntr/body oracle, preserving old rules and failure property.'],
 ['tests/e2e/mansion-rooms.spec.ts',149,'Historical NPC builder removes condition as well as interaction/ntr/body; old input version remains the version under test.'],
];
for(const [p,l,after]of semantic){const current=read(p).split('\n')[l-1];before+='| '+p+':'+l+' | `'+esc(current??'<line unavailable>')+'` | '+esc(after)+' |\n';}
before+='\n## Current fixture routes -> new v19 fixture routes\n\nOnly live factory/byte-equivalence tests move to society-v19; all v14–v18 upgrade inputs stay frozen.\n\n| File | Current exact line(s) | Before -> after |\n|---|---|---|\n';
for(const p of allow.filter(p=>/\.(test|spec)\.ts$/.test(p))){const hits=readExisting(p)?.split('\n').flatMap((s,i)=>s.includes('society-v18')?[`${i+1}: ${s}`]:[])??[];if(hits.length)before+='| '+p+' | '+hits.map(s=>'`'+esc(s)+'`').join('<br>')+' | current-fixture references society-v18 -> society-v19; v18 coverage retained by D301–D310 |\n';}
function readExisting(p){const r=spawnSync('git',['show',base+':'+p],{cwd:repo,maxBuffer:5_000_000});return r.status===0?r.stdout.toString():null;}
before+='\n## Every allowed path and its reason\n\nDecision1 releases this exact list. No globs, directory-wide grants, new dependency, package manifest or lockfile edit. New paths have no current line; before is absent. Product paths all expand the plan D1 row, and the additional test/fixture routes require this Step0 release.\n\n| Exact path | Plan row / owner decision | Reason |\n|---|---|---|\n';
for(const p of allow){let reason=products.includes(p)?'Plan D1 product path; implement data/state/version/loader contracts only':newTests.includes(p)?'Decision1: new acceptance/capture/path-diff test support':fixtures.includes(p)?'Decision1: new v19/snapshot/proof fixture, or once-refreshed golden with restricted diff':versionTests.includes(p)?'Decision1: exact current ruleset/envelope assertion follows ruleset19':'Decision1: closed schema, historical builder, frozen oracle adapter, or independent condition guard regression';before+='| '+p+' | '+(products.includes(p)?'Plan D1':'Owner decision1')+' | '+reason+' |\n';}
before+='\n## Frozen pins and negative impact findings\n\n| Pin | Current evidence | D1 disposition |\n|---|---|---|\n| society-v18 ten files | Every file line1 has ruleset18; nine life saves have npcs:[]; exact bytes/blobs in evidence/society-v18-manifest.json | Preserve every source byte. New v19 siblings change the two version fields only; occupied migration tested separately. No extra manifest inside either family directory (walkers assume saves). |\n| catalog-golden.json | Three rows, each session string has envelope/state ruleset18; generator make-catalog-golden.ts:10–56 owns zero NPCs | Once refresh to19; allowed diff only both version paths for each row, all 60-week results and counts fixed. |\n| p7e-e2-main-baseline.json | Immutable source e762c9d0, 4 scenarios /28 complete results; helper :11–13, :97–105, :119 | Preserve blob and SHA256; adapt execution/projection as above; never recapture. |\n| generator-v16.json, generator-v17.json | Core bonds :59 and ntr :55; 150 rows each | Preserve exact blobs; narrow explicit appearance/addition projection in consumers, keep other fields and hashes exact. |\n| Original samplePins hashes | npc-generator.test.ts:24–27 | Preserve all four expected hashes via captured base appearance witness; price/id/name/age/origin assertions unchanged. |\n| SOCIETY_TRIAL catalog hash | catalog-data.test.ts:142 is ffb8fb8c36a4de3ec4f4102bc400a38f1e1be9bf46dd37f3c9f6b70339f522be | Only rulesetId changes18->19. New hash is calculated from JSON and recorded below; every other catalog hash unchanged. |\n| v14–v17 upgrade path diffs | Existing upgrade tests and p7e-e1-path-diff.ts:9,23,63,91 | Update final CURRENT expected shape, restore old bytes by stripping condition too. Old standalone path-diff scripts/reports remain historical and are not rerun against v19. Add a D1-specific proof. |\n| Replay checkpoint hashes | guard-bot/properties.ts:14–15, replay.ts and replay-checkpoint.test.ts | Same-head computed hashes naturally include added fields. No numeric hash replacement or committed replay regeneration; old v18 replay inputs use upgrade before dispatch. |\n| Other hashes/snapshots | Search all packages/tests/e2e/scripts, evidence/search-pins.txt | Items/recipes/report-only/city-normalized hashes and historical v12 raw bytes do not contain new generated fields; preserve. No .snap files or toMatchSnapshot tests were found in this bounded tree. |\n| E2e generated appearance | Full search for skin/hair/build and NPC description consumers | No hardcoded generated NPC skin/hair/build assertion found. character-life.spec.ts:139 checks Player preview shoulder-length wavy red hair and stays unchanged. npc-sheet/NTR views derive from imported profile; rerun full smoke unchanged. Historical inline old-game appearance text in society.spec.ts:85 is frozen. |\n| Test helper withNpcs | core/__tests__/helpers/npcs.ts:54,66–72 | Uses live generateNpc and appends its whole result, so receives condition automatically; no helper product-style patch needed. It must not be used to synthesize an old save without removing condition/strayed explicitly. |\n| Stock/lot/rivals/replay product routes | acquisition.ts:56–66, acquisition-replay.ts:10–35, npc-acquisition.ts:62 | No implementation edit; generated value ignores appearance/condition, so existing prices/rivals/raises remain exact. Add regression coverage. |\n';
const tuning=JSON.parse(read('packages/core/src/data/tuning.json'));tuning.SOCIETY_TRIAL.rulesetId='tile-society-19';
before+='\nCalculated (not a product run): SOCIETY_TRIAL after only rulesetId18->19 canonical JSON SHA256 = `'+createHash('sha256').update(JSON.stringify(tuning.SOCIETY_TRIAL)).digest('hex')+'`. Before input is the exact parsed tuning JSON at base; no other property changed.\n';
put('BEFORE-AFTER.md',before);
for(const [name,message]of Object.entries({'data':'feat(core): npc condition data and validator','state':'feat(core): npc condition state and wider looks','upgrade':'feat: ruleset 19 with npc condition upgrade'}))put('commit-message-d1-'+name+'.txt',message);
put('evidence/allowlist-counts.json',JSON.stringify({product:products.length,existingTests:allow.filter(p=>!products.includes(p)&&!newTests.includes(p)&&!fixtures.includes(p)).length,newTestSupport:newTests.length,fixtures:fixtures.length,total:allow.length,paths:allow},null,2));
console.log(JSON.stringify({paths:allow.length,products:products.length,versionTests:versionTests.length,shapeTests:shapeTests.length,newTests:newTests.length,fixtures:fixtures.length}));
