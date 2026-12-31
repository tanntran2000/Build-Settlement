import e from '../../engines/camp.cjs';
export const {core,sim,pers,bot,props,tnpc,fx,sv,pv,hw,ls,iv}=e;
export const cm={...e.cm,drawCommand:(s,r)=>e.cm.drawCommand(s,r,false,true)};
