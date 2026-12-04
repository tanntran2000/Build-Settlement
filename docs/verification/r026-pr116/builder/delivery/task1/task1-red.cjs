module.exports = c => {
  c.fs.copyFileSync(c.path.join(c.root,'packages/simulation/src/__tests__/end-week-checks.test.ts'), c.path.join(c.delivery,'task1/red-test.ts.txt'));
  c.append('Expected RED prescribed by Task 1: only the two count tests fail on main; four behavior tests pass. Exit 1 is the prescribed RED observation.\n');
  c.npx(['vitest','run','packages/simulation/src/__tests__/end-week-checks.test.ts'], { expectedExit: 1 });
};
