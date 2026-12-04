module.exports=c=>{
 const {fs,path,git,check,delivery,run,npm,write}=c;
 const tested=JSON.parse(fs.readFileSync(path.join(delivery,'task2/committed-head.json'),'utf8'));
 const quiet=JSON.parse(fs.readFileSync(path.join(delivery,'quiet-gates-01.json'),'utf8'));
 check(c.head===tested.head&&c.tree===tested.tree&&git('status','--porcelain=v1')==='','Exact committed head/tree, clean');
 check(quiet.quiet&&quiet.head===c.head&&Date.now()-Date.parse(quiet.samples.at(-1).utc)<300000,'Fresh quiet record: mean<=10%, max<=15%, ports free');
 write('tested-head.json',JSON.stringify({head:c.head,tree:c.tree,base:'e2f4b781cde09950458cf92067aad5e317656b64',utc:c.utc()},null,2)+'\n');
 const exits=[];
 run('git',['diff','--check','origin/main...HEAD']);exits.push({gate:1,command:'git diff --check origin/main...HEAD',exit:0});
 for(const [gate,command,args]of [[2,'npm run lint',['run','lint']],[3,'npm run typecheck',['run','typecheck']],[4,'npm run check:architecture',['run','check:architecture']],[5,'npm run test:architecture',['run','test:architecture']],[6,'npm test',['test']],[7,'npm run build',['run','build']]]){
  npm(args);exits.push({gate,command,exit:0});write('gate-exits.json',JSON.stringify({head:c.head,tree:c.tree,exits},null,2)+'\n');
 }
 check(git('status','--porcelain=v1')==='','Clean after gates');
};
