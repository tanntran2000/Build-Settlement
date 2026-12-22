"use strict";
// E4b fix-2 (Claude, Orchestrator): only the Count header stays on one line; number cells may wrap again (TASK-19 P3).
// Hashes on LF-normalised text; line endings kept; refuses a second run. Usage: node e4b-fix2-css.cjs <worktree>
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const sha=s=>crypto.createHash("sha256").update(s).digest("hex");
const PLAN=[["packages/ui/src/NpcBodyHistory.svelte", "c814554cc48defd7951845d8768b84a3459350a14842db6c064a025467bfb7f6", "d5bcf943cbbb79977a7be566f5ce11ac134db635187a78470119d73ed5315ccb", [["  th:nth-child(2), td:nth-child(2) { width: calc(5ch + 16px); white-space: nowrap; }\n", "  th:nth-child(2), td:nth-child(2) { width: calc(5ch + 16px); }\n  thead th:nth-child(2) { white-space: nowrap; }\n"]]]];
const out=PLAN.map(([rel,pre,post,reps])=>{const file=path.join(process.argv[2],rel),raw=fs.readFileSync(file,"utf8"),crlf=raw.includes("\r\n");let t=raw.replace(/\r\n/g,"\n");
assert.ok(!t.includes("\r"),rel+": lone CR");assert.equal(sha(t),pre,rel+": pre-edit SHA-256");
for(const [a,b] of reps){assert.equal(t.split(a).length,2,rel+": unique anchor");t=t.replace(a,()=>b);}
assert.equal(sha(t),post,rel+": post-edit SHA-256");return {rel,file,data:crlf?t.replace(/\n/g,"\r\n"):t,crlf,pre,post};});
for(const o of out){fs.writeFileSync(o.file,o.data,"utf8");assert.equal(fs.readFileSync(o.file,"utf8"),o.data);}
console.log(JSON.stringify(out.map(o=>({file:o.rel,eol:o.crlf?"crlf":"lf",pre:o.pre,post:o.post}))));
