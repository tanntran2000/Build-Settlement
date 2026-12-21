"use strict";
// E4b GREEN r1 (Correction 20, owner "Duyệt thêm file"): tests/e2e/household.spec.ts:37 matches only the exact History tab,
// because the new "Body history" tab also matches a non-exact name. No assertion or expected value change.
// Hashes on LF-normalised text; line endings kept; refuses a second run. Usage: node e4b-household-r1.cjs <worktree>
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const sha=s=>crypto.createHash("sha256").update(s).digest("hex");
const PLAN=[["tests/e2e/household.spec.ts", "f4e5c813a02cdc1755661476af9c80e087d3ada0673aaad25d3a35c8dfdeabd1", "326bdb61d2720aa74b36d26ceb129c6fe9ec97e028ab2266ede414ebdf3802fe", [["    await expect(sheet.getByRole('tab', { name: 'History' })).toBeFocused();\n", "    await expect(sheet.getByRole('tab', { name: 'History', exact: true })).toBeFocused();\n"]]]];
const out=PLAN.map(([rel,pre,post,reps])=>{const file=path.join(process.argv[2],rel),raw=fs.readFileSync(file,"utf8"),crlf=raw.includes("\r\n");let t=raw.replace(/\r\n/g,"\n");
assert.ok(!t.includes("\r"),rel+": lone CR");assert.equal(sha(t),pre,rel+": pre-edit SHA-256");
for(const [a,b] of reps){assert.equal(t.split(a).length,2,rel+": unique anchor");t=t.replace(a,b);}
assert.equal(sha(t),post,rel+": post-edit SHA-256");return {rel,file,data:crlf?t.replace(/\n/g,"\r\n"):t,crlf,pre,post};});
for(const o of out){fs.writeFileSync(o.file,o.data,"utf8");assert.equal(fs.readFileSync(o.file,"utf8"),o.data);}
console.log(JSON.stringify(out.map(o=>({file:o.rel,eol:o.crlf?"crlf":"lf",pre:o.pre,post:o.post}))));
