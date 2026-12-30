const fs=require('node:fs'),path=require('node:path');
let src=fs.readFileSync(path.join(__dirname,'balance-fed-town.cjs'),'utf8').split('// A city that feeds itself:')[0];
src=src.replace("const main = require(process.env.ENG+'/main-engine.cjs'), f1 = require(process.env.ENG+'/f1-engine.cjs');", "const main = require('./main-engine.cjs'), f1 = require('./trial-engine.cjs');\nmain.execute=main.executeCharacterLifeCommand;f1.execute=f1.executeCharacterLifeCommand;f1.persistence=f1;");
src=src.replace('f1.persistence.upgradeV22Session(s,s.city.world.week)','f1.persistence.upgradeV23Session(s,s.city.world.week)');
src+='\nmodule.exports={town,workingTown,nextCommand,stock,stats,main,trial:f1};\n';
fs.writeFileSync(path.join(__dirname,'fed-town.cjs'),src);
