module.exports = c => {
  const {fs,path,crypto,check,git,root,write,delivery} = c;
  check(crypto.createHash('sha256').update(fs.readFileSync(path.join(delivery,'../r026-wp.md'))).digest('hex') === '38120be671a41411bca34345186c7430e7918ac87ccd38090c68295efe3bd614', 'Correction 2 binding WP hash');
  check(c.head === 'e2f4b781cde09950458cf92067aad5e317656b64' && git('branch','--show-current') === 'perf/r026-end-week', 'Required branch and base');
  check(git('status','--porcelain=v1') === '?? packages/simulation/src/__tests__/end-week-checks.test.ts', 'Only authorized untracked baseline test');
  check(!fs.existsSync(path.join(root,'.codegraph')), 'No CodeGraph index; source fallback');
  write('step0/claude-step0-result.md', fs.readFileSync(path.join(delivery,'../claude-tester/STEP0-RESULT.md'),'utf8'));
  write('progress.md', '# SDD ledger — plan: C:/Users/Admin/.t3/local-drafts/r026/r026-wp.md\n\nRelease 2: owner "Duyệt cách B"; Correction 2 controls role split.\nStep 0: Claude completed; 96.7% Normal / 97.2% Easy checks+copies; Task 2 sole site npc-life-week.ts life clone.\nPre-flight: Task 1 produces owned cloned NPCs consumed by Task 2 internal in-place life step; retain public wrapper copy. Task 3 consumes committed tested head. No interface conflicts.\nRuling: Correction 2 overrides skill measurement workflow; Builder does no perf/profile. Independent Reviewer/Tester are orchestrated by Claude after delivery, per user handoff.\n');
};
