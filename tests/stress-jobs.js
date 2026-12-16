const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(2500);await p.evaluate("closeOv();S.coins=300;addXP(4000)");
const res=await p.evaluate(async()=>{
 var bad=[],seed=4242;function R(){seed=(Math.imul(seed,1103515245)+12345)>>>0;return seed/4294967296}
 var ids=SH.map(h=>h.id).filter(id=>SHM[id]&&SHM[id].it.some(x=>x.ms));
 function chk(tag){if(!isFinite(S.coins)||S.coins<0)bad.push(tag+' coins '+S.coins);if(whCnt()>whCap())bad.push(tag+' cap');if(typeof MYJL!='undefined'&&MYJL.length>10)bad.push(tag+' queue '+MYJL.length)}
 var starts=0,coll=0;
 for(var it=0;it<3000;it++){
  var id=ids[Math.floor(R()*ids.length)],op=Math.floor(R()*7);
  try{
   if(op<=2){shop(id);var its=SHM[id].it,j=Math.floor(R()*its.length);var jb=MYJB&&MYJB.s,q0=MYJL.length,c0=S.coins;shopAct("b:"+j);shopAct("b:"+j);if(its[j].ms&&S.coins>c0)bad.push('job start gave coins '+id+j)}
   else if(op==3){for(var kk in MYWH)delete MYWH[kk];
     if(MYJB&&MYJB.s){MYJB.t=Date.now()-MYJB.ms-1}var c1=S.coins,g=MYJB&&MYJB.g,fin=MYJB&&MYJB.s&&Date.now()>=MYJB.t+MYJB.ms;var lv0=LVL();shopAct("collect");shopAct("collect");shopAct("collect");if(fin&&LVL()==lv0&&S.coins-c1!=g)bad.push('collect paid '+(S.coins-c1)+' vs '+g);if(!fin&&S.coins!=c1)bad.push('collect unfinished paid')}
   else if(op==4){if(MYJL.length){MYJL[0].t=Date.now()-MYJL[0].ms-1}shopAct("collectx:0");shopAct("collectx:0")}
   else if(op==5){S.coins+=Math.floor(R()*100)}
   else {closeOv()}
  }catch(e){bad.push('EXC '+op+' '+id+' '+e.message.slice(0,80))}
  chk('it'+it+'op'+op);if(bad.length>8)break}
 return {bad:bad.slice(0,8),coins:S.coins}});
console.log(JSON.stringify(res),errs.slice(0,3));await b.close()})()
