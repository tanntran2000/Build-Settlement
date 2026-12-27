const fs=require('node:fs'),path=require('node:path'),out=__dirname,name=process.argv[2]||'unit-summary';
const raw=JSON.parse(fs.readFileSync(path.join(out,'unit.raw.json'),'utf8'));
const failures=raw.testResults.flatMap(file=>file.assertionResults.filter(t=>t.status==='failed').map(t=>({file:file.name.replaceAll('\\','/').split('/packages/')[1],test:t.fullName,
 message:t.failureMessages.join('\n').replace(/\x1b\[[0-9;]*m/g,'').replace(/\b[A-Za-z]:[\\/][^\r\n"'<>]*/g,'<local-path>').slice(0,1800)})));
const info={total:raw.numTotalTests,passed:raw.numPassedTests,failed:raw.numFailedTests,pending:raw.numPendingTests,files:raw.testResults.length,failures};
fs.writeFileSync(path.join(out,name+'.json'),JSON.stringify(info,null,2)+'\n');
const byFile={};for(const f of failures)byFile[f.file]=(byFile[f.file]??0)+1;
console.log(JSON.stringify({total:info.total,passed:info.passed,failed:info.failed,pending:info.pending,files:info.files,byFile}));
