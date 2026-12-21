"use strict";
// E3a GREEN testfix r1 (Claude, Orchestrator): E3A_RF2_R08 SELL_NPC input fix. The test fixture has no Slave Market,
// so SELL_NPC returned NO_BUILDING before reaching anything E3a does. The case now builds one first (SELL only).
// No assertion or expected value changes. Hashes on LF-normalised text; line endings kept as found. Refuses a second run.
// Usage: node e3a-testfix-r1.cjs <worktree>
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const sha=s=>crypto.createHash("sha256").update(s).digest("hex");
const rel="packages/simulation/src/__tests__/npc-ntr-command.test.ts",file=path.join(process.argv[2],rel);
const raw=fs.readFileSync(file,"utf8"),crlf=raw.includes("\r\n"),lf=raw.replace(/\r\n/g,"\n");
assert.ok(!lf.includes("\r"),rel+": lone CR");
assert.equal(sha(lf),"d181de174abefafe0d6f4639825f7068dc4b095b88089176ff4c60c128caa95f",rel+": pre-edit SHA-256");
const from="  const s = ready(fixture(1, true)); lane(npc(s), 75, 75);\n",to="  let s = ready(fixture(1, true)); lane(npc(s), 75, 75);\n  if (type === 'SELL_NPC') { // input fix: selling needs an enabled Slave Market (NO_BUILDING otherwise)\n    const built = executeCharacterLifeCommand(s, { type: 'BUILD', expectedRevision: s.city.revision, tileId: 'slum-1', typeId: 'slave-market' });\n    if (!built.success) throw Error(built.error.message); s = built.next;\n  }\n";
assert.equal(lf.split(from).length,2,rel+": unique anchor");
const next=lf.replace(from,to);assert.equal(sha(next),"7be64389d4e4c492b0466f3809c082430f4fc7263f99f80b956a8bfc7f2bd11f",rel+": post-edit SHA-256");
const out=crlf?next.replace(/\n/g,"\r\n"):next;fs.writeFileSync(file,out,"utf8");assert.equal(fs.readFileSync(file,"utf8"),out);
console.log(JSON.stringify({file:rel,eol:crlf?"crlf":"lf",pre:"d181de174abefafe0d6f4639825f7068dc4b095b88089176ff4c60c128caa95f",post:"7be64389d4e4c492b0466f3809c082430f4fc7263f99f80b956a8bfc7f2bd11f"}));
