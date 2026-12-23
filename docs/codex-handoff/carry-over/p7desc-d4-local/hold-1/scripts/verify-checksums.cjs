'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const root=process.argv[2];let count=0;
for(const line of fs.readFileSync(path.join(root,'SHA256SUMS.txt'),'utf8').split(/\r?\n/).filter(Boolean)){const match=/^([a-f0-9]{64})  (.+)$/.exec(line);assert(match,line);const bytes=fs.readFileSync(path.join(root,match[2]));assert.equal(createHash('sha256').update(bytes).digest('hex'),match[1],match[2]);count++;}
console.log('SHA256 read-back verified: '+count+' files.');