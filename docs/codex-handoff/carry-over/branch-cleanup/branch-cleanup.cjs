"use strict";
// Branch cleanup for tanntran2000/Build-Settlement (owner Tân, 2026-12-21: "tiến hành xóa các branches ko xài tới đi ưu tiên xóa tối đã chỉ đề các branches quan trọng thôi").
// Kept: main, docs/codex-handoff, docs/p7-npc-design, docs/codex-orchestrator-handoff, docs/playtest-risk-register, the Dependabot branch of open PR #147.
// "delete": the branch tip is already contained in main. "archive-then-delete": the tip is not in main, so it is first kept as tag archive/<branch>.
// Every delete uses --force-with-lease on the expected SHA, so a branch that moved since the plan is skipped, never lost.
// Usage (run from a clone whose remote "origin" is the repo): node branch-cleanup.cjs          -> dry run, changes nothing
//                                                             node branch-cleanup.cjs --apply  -> archive tags, then deletes
const {execFileSync}=require("node:child_process");
const PLAN=[
{
"branch": "chore/deps-01-cross-spawn",
"sha": "34db76e2e20773d311e8976fbf29a429a62159d4",
"action": "delete"
},
{
"branch": "chore/deps-02-minimatch",
"sha": "a0b8f2729b27fc4df44a9fb9a1c576f60056b07b",
"action": "delete"
},
{
"branch": "chore/deps-02b-drop-minimatch-override",
"sha": "1687631768e9840e8c696a0bd6015447d07ee210",
"action": "delete"
},
{
"branch": "chore/deps-04-semver",
"sha": "004cd4a6bc83751d5c6fc198a4a495e35390f0af",
"action": "delete"
},
{
"branch": "ci/deps-03-dependabot",
"sha": "55b1985c09a33e5c7fbbd19202f88b6987b9f187",
"action": "delete"
},
{
"branch": "claude/admiring-maxwell-3xkr2h",
"sha": "bb99d39295b22c4b4567b782bb62c4eec229dffa",
"action": "delete"
},
{
"branch": "claude/loving-gauss-7fdbbr",
"sha": "f58f6cc3fffa64959e1e174696790395a54baae4",
"action": "archive-then-delete"
},
{
"branch": "docs/a1-guard-bot",
"sha": "25431d909942a2d9c02aca9961933a159fffb209",
"action": "archive-then-delete"
},
{
"branch": "docs/agents-g5-cloud-merge",
"sha": "ed2050e0504fcd780b86b2958170675f4f40b7e8",
"action": "delete"
},
{
"branch": "docs/agents-g5-cloud-merge-evidence",
"sha": "85209c8cef1609f9fb1b8c45ee390908947ef715",
"action": "archive-then-delete"
},
{
"branch": "docs/dependabot-pr121",
"sha": "31ecff9464c306004899649f0469e62164f59d54",
"action": "archive-then-delete"
},
{
"branch": "docs/dependabot-pr122",
"sha": "1bfa472fd5b490088aae06e21b076dc1134d2aa6",
"action": "archive-then-delete"
},
{
"branch": "docs/deps-01",
"sha": "c70d9b8434eef8bf9f99fa6a56c7325c3dae149c",
"action": "archive-then-delete"
},
{
"branch": "docs/deps-02",
"sha": "d6122dba3c879a87d263a424bf8e70a8dfd69360",
"action": "archive-then-delete"
},
{
"branch": "docs/deps-02b",
"sha": "4a7db80d81efbb8333bb6607e87ce2eb307577f9",
"action": "archive-then-delete"
},
{
"branch": "docs/deps-03",
"sha": "f38ce8b5b31e095647ad4650dc8e54e3c9f983d3",
"action": "archive-then-delete"
},
{
"branch": "docs/deps-04",
"sha": "8eac83fdfae05d49dcf70a567f9bd0daee01d04a",
"action": "archive-then-delete"
},
{
"branch": "docs/headroom-01",
"sha": "037ea4792e55cb32ee8a9ff9f8958150311e2d29",
"action": "archive-then-delete"
},
{
"branch": "docs/maint-01",
"sha": "67e5893da6fa58236644300d2498b2293b7aecbc",
"action": "archive-then-delete"
},
{
"branch": "docs/mansion-design",
"sha": "444a420e078ca67b17b8796bf3dfb8a0542010a4",
"action": "archive-then-delete"
},
{
"branch": "docs/money-difficulty-design",
"sha": "3ad239f44326b0786d2e8b0bacba95b009e65a6f",
"action": "archive-then-delete"
},
{
"branch": "docs/p6a-items-design",
"sha": "058f8150848dadf44d532e4e4b89b1d45fe8c6e3",
"action": "archive-then-delete"
},
{
"branch": "docs/p6b-crafting-design",
"sha": "0f581e46e0f9feeb0f40548728eed36a9ffa7bcb",
"action": "archive-then-delete"
},
{
"branch": "docs/p8a-city-order-design",
"sha": "5a2eca4c634b91ba9eafd89f96dc8b6cb91f0f88",
"action": "archive-then-delete"
},
{
"branch": "docs/p8b1-tension-crisis-design",
"sha": "df3c323bf1c6c704fb79d26b1e7fd272610e9ed0",
"action": "archive-then-delete"
},
{
"branch": "docs/p8b2-crime-events-design",
"sha": "bddced8dcbb4878d52a0ac98557a32399cd8a635",
"action": "archive-then-delete"
},
{
"branch": "docs/p8c-town-hall-laws-design",
"sha": "9b99df34e6207c4eafca9e9bbc90d832734bc4fc",
"action": "archive-then-delete"
},
{
"branch": "docs/r026-perf",
"sha": "cd13b3e6084b2ae5f31cfffcc9b73814a1317f1b",
"action": "archive-then-delete"
},
{
"branch": "docs/r032",
"sha": "4403969ea7a4737bfc492cd1ee3660d8e84e259f",
"action": "archive-then-delete"
},
{
"branch": "docs/r033-code-split",
"sha": "61bf996f90171a8b5b80489e542741daa9e09466",
"action": "archive-then-delete"
},
{
"branch": "docs/r033-p3",
"sha": "6a2f08c6660b6c8bfae2b7f9b4d6a426dd995132",
"action": "archive-then-delete"
},
{
"branch": "docs/r037-test-waits",
"sha": "4e2f6883a4e657d4bbbc5025a2307b3dcc924cd6",
"action": "archive-then-delete"
},
{
"branch": "docs/roadmap-01",
"sha": "675b921ada452afa15a8f0007cffe1658ead8582",
"action": "archive-then-delete"
},
{
"branch": "docs/roadmap-02",
"sha": "4b7d1fd77f89f210e48f4f61e2526bff77bebbc0",
"action": "delete"
},
{
"branch": "docs/roadmap-02-evidence",
"sha": "2c455863cb6c22608f49451120b02d5c946dba28",
"action": "archive-then-delete"
},
{
"branch": "docs/roadmap-03",
"sha": "049f96e55c7ebd44022f12bbc84a897c5e97255a",
"action": "delete"
},
{
"branch": "docs/roadmap-03-evidence",
"sha": "42e8bfc41ea0457dca7ce9c26508ecd0a468e8b6",
"action": "archive-then-delete"
},
{
"branch": "docs/roadmap-2026-12",
"sha": "33b7fb3cf022a25b7ebb0a60a6c2b294682eed90",
"action": "delete"
},
{
"branch": "docs/soldier-garrison-design",
"sha": "6a961ef05b32e9ad107f94eb9c48813bb7c5b1d1",
"action": "archive-then-delete"
},
{
"branch": "docs/ui-ledger-redesign",
"sha": "b3a1c06c12a55fbb0508a77df485568357f57266",
"action": "archive-then-delete"
},
{
"branch": "evidence/p7e-e2a-c15-tuf",
"sha": "8c213b080ea4ab4e620cbc90595d35e597af9bec",
"action": "archive-then-delete"
},
{
"branch": "feat/a1-guard-bot",
"sha": "32472f79965eb969d0637e22821e7e745ca4879c",
"action": "delete"
},
{
"branch": "feat/headroom-01-report-on-demand",
"sha": "83b409a0aec21b1e4501a2ff71b5e33678da5e3a",
"action": "delete"
},
{
"branch": "feat/maint-01",
"sha": "ae7576a783e3ffd71c91983acf4a1b8d163d6e6e",
"action": "delete"
},
{
"branch": "feat/mansion-furniture",
"sha": "11f68138d4a0985565c35b30d129e5c272d455c7",
"action": "delete"
},
{
"branch": "feat/mansion-needs",
"sha": "238712456afa98c4cb9aff5925f264162e59ca58",
"action": "delete"
},
{
"branch": "feat/mansion-roles",
"sha": "bded79d6ccd0e4e97c11d3e98f22370485e827fd",
"action": "delete"
},
{
"branch": "feat/mansion-rooms",
"sha": "02246aaef51ebe45c5c0508fdd3ef09764ed64ef",
"action": "delete"
},
{
"branch": "feat/money-difficulty",
"sha": "21956b639f0f4a302968008f01bbea0654ed5438",
"action": "delete"
},
{
"branch": "feat/money-purse",
"sha": "f97b5be31afbc3de02190a38c6c4075eb56d6194",
"action": "delete"
},
{
"branch": "feat/money-robbery",
"sha": "772e98305c0efbe4fe107ca2c5245d7529c47559",
"action": "delete"
},
{
"branch": "feat/p7a-npc-life-week",
"sha": "b94d3083dd71722f329b1bf444fa9dec9b0fd309",
"action": "delete"
},
{
"branch": "feat/p7a-npc-sheet",
"sha": "952985c4fafaffeee44a4eb8932c178858659a40",
"action": "delete"
},
{
"branch": "feat/p7b-acquisition-market",
"sha": "15f8c0224b4e398df3220c533bee404a08ca5fb3",
"action": "delete"
},
{
"branch": "feat/p7b-map-estates",
"sha": "7e1aca45e35be17772ff770c3a4595c8213b0d3b",
"action": "delete"
},
{
"branch": "feat/p7b-npc-generator",
"sha": "7ac9ad0a15d9d0247879b718d464f0813de149dc",
"action": "delete"
},
{
"branch": "feat/p7b-servants-wages",
"sha": "90519b682846de9ad336c30db53f4b0b07afb2a2",
"action": "delete"
},
{
"branch": "feat/p7c-c1-action-points",
"sha": "00e8edb0d5f0e84c6b043b4a942591ae782cd33f",
"action": "delete"
},
{
"branch": "feat/p7c-c2-consent",
"sha": "df56612e630f5e49e1471806ba42562b7d160c40",
"action": "delete"
},
{
"branch": "feat/p7c-c3-ui",
"sha": "e0cfcd5f9de16131b82af63aa49c3ba90d79da8e",
"action": "delete"
},
{
"branch": "feat/p7d-d1-bonds-state",
"sha": "74dc666888f7eb9bc3a11a1429eadef0ec72db9d",
"action": "delete"
},
{
"branch": "feat/p7d-d2-intents-bonds",
"sha": "1b8937452382ab28d7166ec3144a0761be33b111",
"action": "delete"
},
{
"branch": "feat/p7d-d3-arcs-secrets",
"sha": "79fca36ea2cfe7266427bc8f782d59cbc6be96c9",
"action": "delete"
},
{
"branch": "feat/p7d-d4-ui",
"sha": "b992e1b3630fe3a45c537469210d536daa4740cc",
"action": "delete"
},
{
"branch": "feat/p7e-e1-ntr-state",
"sha": "0b47ce4481e83d96a7af7a8eb988fb042a55e136",
"action": "delete"
},
{
"branch": "feat/p7e-e2a-ntr-week",
"sha": "8975226fd3f960b596375a576acec263fcd46045",
"action": "delete"
},
{
"branch": "feat/p7e-e2b1-long-contact",
"sha": "055042c113aaed3fa5ed33a409dda91c1851e0d3",
"action": "delete"
},
{
"branch": "feat/p7e-e2b2-ntr-behaviour",
"sha": "cba2b674e709cfb26cd7ca76d80d25b40fe41375",
"action": "delete"
},
{
"branch": "fix/import-alert-copy",
"sha": "d1753a41e3c9c8ddcb12b651edc861de30290067",
"action": "delete"
},
{
"branch": "fix/r032-report-order-forecast",
"sha": "9cb99e2ca5a72f3eb702042d6cc39c4100ac1650",
"action": "delete"
},
{
"branch": "perf/r026-end-week",
"sha": "afcfa575c063930f110f1a918e04097bd1d7745d",
"action": "delete"
},
{
"branch": "perf/r033-first-download",
"sha": "1b2c5bda39ae3a4a9bb41be84099e2da90c071e9",
"action": "delete"
},
{
"branch": "test/r033-p3-precision",
"sha": "edb9af6a19a9d19f699362f6964be3a6b6d8f7a7",
"action": "delete"
},
{
"branch": "test/r037-lazy-report-waits",
"sha": "bc6d1e324bdc537e65184795d948f2b841503972",
"action": "delete"
},
{
"branch": "wip/p7e-e2a-c15-8975226",
"sha": "8975226fd3f960b596375a576acec263fcd46045",
"action": "delete"
}
];
const apply=process.argv.includes("--apply");
const git=(...a)=>execFileSync("git",a,{encoding:"utf8",stdio:["ignore","pipe","pipe"]});
const heads=new Map(git("ls-remote","--heads","origin").trim().split("\n").filter(Boolean).map(l=>{const[s,r]=l.split("\t");return[r.slice(11),s];}));
const tags=new Map(git("ls-remote","--tags","origin").trim().split("\n").filter(Boolean).map(l=>{const[s,r]=l.split("\t");return[r.slice(10),s];}));
const res={deleted:[],archived:[],skipped:[],gone:[],failed:[]};
for(const p of PLAN){
  const now=heads.get(p.branch);
  if(now===undefined){res.gone.push(p.branch);continue;}
  if(now!==p.sha){res.skipped.push(p.branch+" (moved: "+now.slice(0,8)+" != "+p.sha.slice(0,8)+")");continue;}
  try{
    if(p.action==="archive-then-delete"){
      const tag="archive/"+p.branch, have=tags.get(tag);
      if(have!==undefined&&have!==p.sha){res.skipped.push(p.branch+" (tag "+tag+" exists at "+have.slice(0,8)+")");continue;}
      if(apply&&have===undefined)git("push","origin",p.sha+":refs/tags/"+tag);
      res.archived.push(tag+" -> "+p.sha.slice(0,8));
    }
    if(apply)git("push","--force-with-lease=refs/heads/"+p.branch+":"+p.sha,"origin",":refs/heads/"+p.branch);
    res.deleted.push(p.branch);
  }catch(e){res.failed.push(p.branch+": "+String(e.stderr||e.message).trim().split("\n").pop());}
}
if(apply){const after=git("ls-remote","--heads","origin").trim().split("\n").filter(Boolean).map(l=>l.split("\t")[1].slice(11));res.remaining=after;}
console.log(JSON.stringify({mode:apply?"apply":"dry-run",planned:PLAN.length,counts:Object.fromEntries(Object.entries(res).map(([k,v])=>[k,v.length])),...res},null,1));
if(res.failed.length)process.exitCode=1;
