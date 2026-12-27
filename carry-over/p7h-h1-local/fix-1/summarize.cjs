const fs=require('node:fs'),path=require('node:path'),[source,target]=process.argv.slice(2);
const raw=JSON.parse(fs.readFileSync(path.join(__dirname,source),'utf8'));
const scrub=s=>String(s).replace(/\x1b\[[0-9;]*m/g,'').replace(/\b[A-Za-z]:[\\/][^\r\n"'<>]*/g,'<local-path>');
const files=raw.testResults.map(f=>({file:f.name.replaceAll('\\','/').split('/packages/')[1],status:f.status,passed:f.assertionResults.filter(t=>t.status==='passed').length,
 failed:f.assertionResults.filter(t=>t.status==='failed').length,failures:f.assertionResults.filter(t=>t.status==='failed').map(t=>({name:t.fullName,message:scrub(t.failureMessages.join('\n')).slice(0,900)})),message:scrub(f.message??'').slice(0,900)}));
const data={total:raw.numTotalTests,passed:raw.numPassedTests,failed:raw.numFailedTests,pending:raw.numPendingTests,files};
fs.writeFileSync(path.join(__dirname,target),JSON.stringify(data,null,2)+'\n');console.log(JSON.stringify({total:data.total,passed:data.passed,failed:data.failed,pending:data.pending,files:files.length,failures:files.filter(f=>f.failed||f.status!=='passed').map(f=>({file:f.file,failed:f.failed,firstFailure:f.failures[0]?.message.slice(0,160),message:f.message.slice(0,160)}))}));
