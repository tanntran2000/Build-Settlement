import { readFileSync, writeFileSync } from 'node:fs';
import { out } from './common.mjs';
const file=out+'report.mjs';
let text=readFileSync(file,'utf8');
text=text.replace('No fix attempt failed after GREEN; no HOLD or unanswered rule question remains.', 'One permitted test-typing correction followed the first gate-3 failure: the new core array now retains the hand literal type, with the same data and assertions. [Attempt-1 gate-3 output](attempt-1-gate-3.txt) is preserved; all seven gates were restarted at the corrected commit. No product fix failed, and no HOLD or unanswered rule question remains.');
writeFileSync(file,text);
const read=out+'read-authority.mjs';
writeFileSync(read,readFileSync(read,'utf8').replace("plan.slice(plan.indexOf('3. **'),plan.indexOf('5. **'))", "plan.slice(plan.indexOf('## Decisions'),plan.indexOf('## File allowlist'))"));
