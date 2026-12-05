// P3-2: the old chunk() regex lost its backslash inside the template literal; the new one uses [.]
const oldChunk = c => new RegExp(`^assets/${c}-[^/]+\.js$`);
const newChunk = c => new RegExp(`^assets/${c}-[^/]+[.]js$`);
const cases = [['assets/RolePicker-DkxxnyMD.js', true], ['assets/RolePicker-abcXjs', false], ['assets/RolePicker-DkxxnyMD.css', false]];
let bad = 0;
for (const [p, want] of cases) {
  const o = oldChunk('RolePicker').test(p), n = newChunk('RolePicker').test(p);
  console.log(`${p}: old=${o} new=${n} want=${want}`);
  if (n !== want) bad++;
}
console.log(`old regex source: ${oldChunk('X').source}`); console.log(`new regex source: ${newChunk('X').source}`);
process.exit(bad);
