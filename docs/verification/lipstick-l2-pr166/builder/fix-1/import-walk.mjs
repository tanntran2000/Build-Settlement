import { createRequire } from 'node:module';
import { posix } from 'node:path';
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const repo = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const require = createRequire(repo + '/package.json'), ts = require('typescript');
const [ref, expectation, label] = process.argv.slice(2), root = 'packages/core/src/lipstick/rules.ts';
function git(...args) { const result = spawnSync('git', args, { cwd: repo, shell: false, encoding: 'utf8' }); if (result.status !== 0) throw Error(result.stderr); return result.stdout.trim(); }
const files = git('ls-tree', '-r', '--name-only', ref, '--', 'packages/core/src').split('\n').filter(path => path.endsWith('.ts') && !path.endsWith('.d.ts') && !path.includes('/__tests__/'));
const names = new Set(files), graph = new Map();
function runtime(node) {
  if (ts.isImportDeclaration(node)) {
    const clause = node.importClause;
    return !clause?.isTypeOnly && !(clause && !clause.name && clause.namedBindings && ts.isNamedImports(clause.namedBindings) && clause.namedBindings.elements.length && clause.namedBindings.elements.every(part => part.isTypeOnly));
  }
  return !node.isTypeOnly && !(node.exportClause && ts.isNamedExports(node.exportClause) && node.exportClause.elements.length && node.exportClause.elements.every(part => part.isTypeOnly));
}
for (const file of files) {
  const source = ts.createSourceFile(file, git('show', ref + ':' + file), ts.ScriptTarget.Latest, true), edges = [];
  if (source.parseDiagnostics.length) throw Error('Parse failure: ' + file);
  function edge(specifier) {
    if (!specifier.startsWith('.')) return;
    const path = posix.normalize(posix.join(posix.dirname(file), specifier)), target = path.replace(/\.js$/, '.ts');
    if (names.has(target)) edges.push(target);
    else if (names.has(path + '.ts')) edges.push(path + '.ts');
    else if (names.has(path + '/index.ts')) edges.push(path + '/index.ts');
    else if (!path.endsWith('.json')) throw Error('Unresolved runtime edge: ' + file + ' -> ' + specifier);
  }
  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier) && runtime(node)) edge(node.moduleSpecifier.text);
    if (ts.isCallExpression(node) && (node.expression.kind === ts.SyntaxKind.ImportKeyword || ts.isIdentifier(node.expression) && node.expression.text === 'require')) {
      if (node.arguments.length !== 1 || !ts.isStringLiteral(node.arguments[0])) throw Error('Computed runtime edge: ' + file);
      edge(node.arguments[0].text);
    }
    ts.forEachChild(node, visit);
  }
  visit(source); graph.set(file, [...new Set(edges)].sort());
}
const index = new Map(), low = new Map(), stack = [], active = new Set(), cycles = []; let next = 0;
function walk(file) {
  index.set(file, next); low.set(file, next++); stack.push(file); active.add(file);
  for (const target of graph.get(file)) {
    if (!index.has(target)) { walk(target); low.set(file, Math.min(low.get(file), low.get(target))); }
    else if (active.has(target)) low.set(file, Math.min(low.get(file), index.get(target)));
  }
  if (low.get(file) === index.get(file)) {
    const group = []; let target;
    do { target = stack.pop(); active.delete(target); group.push(target); } while (target !== file);
    if (group.length > 1 || graph.get(file).includes(file)) cycles.push(group.sort());
  }
}
for (const file of files) if (!index.has(file)) walk(file);
const result = { ref: git('rev-parse', ref), tree: git('rev-parse', ref + '^{tree}'), files: files.length, edges: [...graph.values()].reduce((sum, row) => sum + row.length, 0), typeOnlyImportsExcluded: true, rootPresent: names.has(root), lipstickInCycle: cycles.some(group => group.includes(root)), cycles: cycles.sort((a, b) => a[0].localeCompare(b[0])) };
writeFileSync('C:/Users/ADMIN/.t3/local-drafts/lipstick-l2-fix1/delivery/' + label + '.json', JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result));
if (expectation === 'clean' && result.lipstickInCycle || expectation === 'legacy' && (result.lipstickInCycle || cycles.length !== 1 || cycles[0].length !== 9)) process.exitCode = 1;
