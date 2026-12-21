"use strict";
// E4a GREEN r1 product fix (Claude, Orchestrator): explicit Tab / Shift+Tab containment in the Let go dialog (E4A_E06).
// Applies to the Builder's GREEN NpcRelationshipTab.svelte. Hashes on LF-normalised text; line endings kept; refuses a second run.
// Usage: node e4a-dialogfix-r1.cjs <worktree>
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const sha=s=>crypto.createHash("sha256").update(s).digest("hex");
const PLAN=[["packages/ui/src/NpcRelationshipTab.svelte", "b00f973a4c0d8337566934aa0f8f969bad853250ba439e89e61f2de5f2376f6f", "e3d1d774daa5d516e8df47c8a0df2a0955a424c054c6d0f501b303bd6041b129", [["  function confirmLetGo() {\n", "  function trapFocus(event: KeyboardEvent) {\n    if (event.key !== 'Tab') return;\n    const items = [...dialog.querySelectorAll<HTMLElement>('button')];\n    const first = items[0], last = items[items.length - 1];\n    if (!first || !last) return;\n    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }\n    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }\n  }\n  function confirmLetGo() {\n"], ["      oncancel={event => { event.preventDefault(); void closeLetGo(); }}>", "      oncancel={event => { event.preventDefault(); void closeLetGo(); }} onkeydown={trapFocus}>"]]]];
const out=PLAN.map(([rel,pre,post,reps])=>{const file=path.join(process.argv[2],rel),raw=fs.readFileSync(file,"utf8"),crlf=raw.includes("\r\n");let t=raw.replace(/\r\n/g,"\n");
assert.ok(!t.includes("\r"),rel+": lone CR");assert.equal(sha(t),pre,rel+": pre-edit SHA-256");
for(const [a,b] of reps){assert.equal(t.split(a).length,2,rel+": unique anchor");t=t.replace(a,b);}
assert.equal(sha(t),post,rel+": post-edit SHA-256");return {rel,file,data:crlf?t.replace(/\n/g,"\r\n"):t,crlf,pre,post};});
for(const o of out){fs.writeFileSync(o.file,o.data,"utf8");assert.equal(fs.readFileSync(o.file,"utf8"),o.data);}
console.log(JSON.stringify(out.map(o=>({file:o.rel,eol:o.crlf?"crlf":"lf",pre:o.pre,post:o.post}))));
