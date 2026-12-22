const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const W='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b';
const patch=fs.readFileSync(path.join(__dirname,'cloud-fix.patch'),'utf8').replace(/\r\n/g,'\n');
const changes=[];
for(const section of patch.split(/(?=^diff --git )/m).filter(s=>s.startsWith('diff --git '))){
  const file=section.match(/^\+\+\+ b\/(.*)$/m)[1],raw=fs.readFileSync(path.join(W,file),'utf8');let text=raw.replace(/\r\n/g,'\n');
  for(const hunk of section.split(/^@@[^\n]*@@[^\n]*\n/m).slice(1)){
    const lines=hunk.split('\n'),a=lines.filter(s=>s.startsWith(' ')||s.startsWith('-')).map(s=>s.slice(1)).join('\n')+'\n';
    const b=lines.filter(s=>s.startsWith(' ')||s.startsWith('+')).map(s=>s.slice(1)).join('\n')+'\n';
    assert.equal(text.split(a).length,2,'Patch hunk mismatch: '+file);text=text.replace(a,b);
  }
  changes.push({file,raw,text});
}
assert.equal(changes.length,5);
for(const {file,raw,text}of changes)fs.writeFileSync(path.join(W,file),raw.includes('\r\n')?text.replace(/\n/g,'\r\n'):text,'utf8');
console.log('Applied five released test-only files; original line endings retained.');
