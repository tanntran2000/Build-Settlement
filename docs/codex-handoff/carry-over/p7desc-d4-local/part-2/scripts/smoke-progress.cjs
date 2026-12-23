'use strict';
const fs=require('node:fs'),path=require('node:path');
const dir='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4-r2-smoke-artifacts',now=new Date();
const rows=fs.existsSync(dir)?fs.readdirSync(dir,{withFileTypes:true}).map(d=>{const file=path.join(dir,d.name),s=fs.statSync(file);return {name:d.name,directory:d.isDirectory(),modified:s.mtime.toISOString()};}).sort((a,b)=>b.modified.localeCompare(a.modified)):[];
console.log(JSON.stringify({utc:now.toISOString(),elapsedSeconds:Math.round((now-new Date('2026-12-23T03:33:02.898Z'))/1000),artifactEntries:rows.length,latest:rows.slice(0,5)},null,2));
