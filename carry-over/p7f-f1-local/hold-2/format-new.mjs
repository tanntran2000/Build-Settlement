import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(path.join(process.cwd(),'package.json'));
const ts=require('typescript');
const files=[
 'packages/core/src/posts/catalog.ts', 'packages/core/src/posts/invariants.ts', 'packages/core/src/posts/rules.ts',
 'packages/core/src/posts/__tests__/catalog.test.ts', 'packages/core/src/posts/__tests__/invariants.test.ts',
 'packages/persistence/src/upgrade-v22.ts', 'packages/persistence/src/__tests__/upgrade-v22.test.ts',
 'packages/simulation/src/__tests__/post-leads.test.ts', 'packages/simulation/src/__tests__/post-teams.test.ts',
];
const printer=ts.createPrinter({newLine:ts.NewLineKind.LineFeed});
for(const file of files){
 let input=fs.readFileSync(file,'utf8');
 const original=ts.createSourceFile(file,input,ts.ScriptTarget.Latest,true);
 const breaks=new Set();
 const separate=node=>{
   if(ts.isBlock(node)) { breaks.add(node.getStart(original)+1); breaks.add(node.getEnd()-1); }
   if(ts.isStatement(node))breaks.add(node.getStart(original));
   ts.forEachChild(node,separate);
 };
 separate(original);
 for(const pos of [...breaks].sort((a,b)=>b-a))input=input.slice(0,pos)+'\n'+input.slice(pos);
 const source=ts.createSourceFile(file,input,ts.ScriptTarget.Latest,true);
 let output=printer.printFile(source).split('\n').map(line=>line.replace(/^(?: {4})+/g,m=>' '.repeat(m.length/2))).join('\n');
 // Wrap at token boundaries only; no literal, assertion or expression changes.
 let parsed=ts.createSourceFile(file,output,ts.ScriptTarget.Latest,true);
 const edits=[];
 const visit=node=>{
   if((ts.isArrayLiteralExpression(node)||ts.isObjectLiteralExpression(node))&&node.getText(parsed).length>150&&!node.getText(parsed).includes('\n')){
     const parts=ts.isArrayLiteralExpression(node)?node.elements:node.properties;
     const lineStart=output.lastIndexOf('\n',node.getStart(parsed))+1;
     const indent=output.slice(lineStart).match(/^ */)[0]+'  ';
     for(let i=0;i<parts.length;i++)edits.push([parts[i].getStart(parsed),i===0?'\n'+indent:'\n'+indent]);
     edits.push([node.getEnd()-1,'\n'+indent.slice(0,-2)]);
   }
   ts.forEachChild(node,visit);
 };
 visit(parsed);
 for(const [pos,text] of edits.sort((a,b)=>b[0]-a[0]))output=output.slice(0,pos)+text+output.slice(pos);
 fs.writeFileSync(file,output);
 console.log(file+': '+output.split('\n').length+' lines; max '+Math.max(...output.split('\n').map(l=>l.length)));
}
const json='packages/core/src/data/npc-posts.json';
fs.writeFileSync(json,JSON.stringify(JSON.parse(fs.readFileSync(json,'utf8')),null,2)+'\n');
