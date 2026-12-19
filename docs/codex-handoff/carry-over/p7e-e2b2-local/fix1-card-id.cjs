"use strict";
// E2b.2 fix-1 (Claude, Orchestrator): TASK-11 P2. A confrontation card is skipped only when a card for the same event week exists;
// its id is the first unused of ntr-<week>, ntr-<week>-2, ... (bounded: at most confrontationsMax cards). Adds E2B2_CARD_ID save/reload tests.
// Line endings kept as found; hashes on LF-normalised text. Usage: node fix1-card-id.cjs <worktree>
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const sha=s=>crypto.createHash("sha256").update(s).digest("hex");
const edits=[
 [
  "packages/simulation/src/npc-ntr-week.ts",
  "ea9800ad529fb450b792b711b2c7b56856aae3e75b4c048499d3bbde6707bf72",
  "c52ab9598890074ec3edc12844b96d09adf99e45d79a2656ba2de3b7e9ab4a4f",
  "const id = 'ntr-' + event.week;\n  if (ntr.confrontations.some(card => card.id === id)) retur",
  "if (ntr.confrontations.some(card => card.week === event.week)) return;\n  const used = new Set(ntr.confrontations.map(card => card.id));\n  let id = 'ntr-' + event.week;\n  for (let n = 2; used.has(id); n++) id = 'ntr-' + event.week + '-' + "
 ],
 [
  "packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts",
  "edb8123a4148eb6ad877de4dc99fa68c46a61ea4341ff8a45beda44cbff664d4",
  "7e6eb331b7f0db0807987192eb65b8dad543090071fcee14aaf9c82b5a010233",
  "  }).toStrictEqual({ peeked: 80, cards: 80, letGoOpen: 20 });\n});\n",
  "  }).toStrictEqual({ peeked: 80, cards: 80, letGoOpen: 20 });\n});\nit.each(['collide', 'other'] as const)('E2B2_CARD_ID an older card id (%s) never suppresses the new confrontation after save/reload', mode => {\n  const s = situation(), week = s.city.world.week;\n  const old = { id: mode === 'collide' ? 'ntr-' + week : 'old', laneId: 'strangers' as const, kind: 'harassment' as const, week: week - 1 };\n  npc(s).ntr.confrontations = [old];\n  const encoded = serializeCharacterLifeSave(s); expect(encoded.success).toBe(true); if (!encoded.success) throw Error(encoded.error.message);\n  const decoded = deserializeCharacterLifeSave(encoded.text); expect(decoded).toStrictEqual({ success: true, state: s });\n  if (!decoded.success) throw Error('E2B2_CARD_ID decode');\n  rolls({ cover: [0.999999], view: [0, 0] });\n  const { next, lines } = step(decoded.state), n = npc(next);\n  expect(n.ntr.confrontations).toStrictEqual([old, { ...card(s), id: mode === 'collide' ? 'ntr-' + week + '-2' : 'ntr-' + week }]);\n  expect(lines.filter(l => l.npcId === n.character.id && l.line === 'confrontation')).toHaveLength(1);\n});\n"
 ]
];
const plan=edits.map(([rel,pre,post,from,to])=>{const file=path.join(process.argv[2],rel),raw=fs.readFileSync(file,"utf8"),crlf=raw.includes("\r\n");let lf=raw.replace(/\r\n/g,"\n");
assert.ok(!lf.includes("\r"),rel+": lone CR");assert.equal(sha(lf),pre,rel+": pre-edit SHA-256");assert.equal(lf.split(from).length,2,rel+": unique anchor");
const next=lf.replace(from,to);assert.equal(sha(next),post,rel+": post-edit SHA-256");return {rel,file,out:crlf?next.replace(/\n/g,"\r\n"):next,crlf,pre,post};});
for(const p of plan){fs.writeFileSync(p.file,p.out,"utf8");assert.equal(fs.readFileSync(p.file,"utf8"),p.out,p.rel+": written");}
console.log(JSON.stringify(plan.map(p=>({file:p.rel,eol:p.crlf?"crlf":"lf",pre:p.pre,post:p.post}))));
