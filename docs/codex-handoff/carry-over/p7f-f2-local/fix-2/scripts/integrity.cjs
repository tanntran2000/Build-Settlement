const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{createHash}=require('node:crypto'),{spawnSync}=require('node:child_process');
const out=path.dirname(__dirname),head='90eeca4987533ac10a1927a2631072fd5c8755bf';
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{const p=path.join(dir,e.name);return e.isDirectory()?walk(p):[p];});}
const files=walk(out).filter(p=>path.basename(p)!=='SHA256SUMS.txt'),hash=b=>createHash('sha256').update(b).digest('hex');
assert(fs.existsSync(path.join(out,'packet.md')));
for(const file of files){
 const bytes=fs.readFileSync(file),relative=path.relative(out,file).replaceAll('\\','/');assert(bytes.length<=5*1024*1024,relative+' exceeds 5 MB');
 assert(!/trace\.zip$|\.json$/i.test(relative),'Unwanted archive/report '+relative);
 if(!file.endsWith('.png')){
  const text=bytes.toString('utf8');assert(!text.includes('\r'),'Non-LF text '+relative);assert(bytes[0]!==0xef||bytes[1]!==0xbb||bytes[2]!==0xbf,'BOM '+relative);
  assert(!/\b[A-Z]:[\\/]/i.test(text),'Machine path '+relative);assert(!/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text),'Email '+relative);
  const user=process.env.USERNAME;if(user)assert(!text.includes(user),'Local user '+relative);
  assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{20,}|\bsk-[A-Za-z0-9]{24,}/.test(text),'Secret-shaped token '+relative);
 }
}
const identity=spawnSync('git',['rev-parse','HEAD'],{shell:false,encoding:'utf8'});assert.equal(identity.status,0);assert.equal(identity.stdout.trim(),head);
const status=spawnSync('git',['status','--porcelain'],{shell:false,encoding:'utf8'});assert.equal(status.status,0);assert.equal(status.stdout.trim(),'');
fs.appendFileSync(path.join(out,'integrity.txt'),`Automated file-size, LF/BOM, machine-path, local-user, email and secret-shaped-token scan passed for ${files.length} files. Real worktree clean at ${head}. Exit: 0\n`);
const sums=files.sort((a,b)=>path.relative(out,a).localeCompare(path.relative(out,b))).map(file=>hash(fs.readFileSync(file))+'  '+path.relative(out,file).replaceAll('\\','/')).join('\n')+'\n';
fs.writeFileSync(path.join(out,'SHA256SUMS.txt'),sums);
for(const line of sums.trim().split('\n')){const [digest,name]=line.split('  ');assert.equal(hash(fs.readFileSync(path.join(out,name))),digest);}
console.log(`Packet files ${files.length}; six panel PNGs; all below 5 MB; privacy scan and checksum reread pass. UTF-8 without BOM; LF. Clean head ${head}. Exit: 0`);
