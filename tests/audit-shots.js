// Audit helper (not part of CI): screenshots every mini-game at start, after idle and after simulated play.
// Usage: node tests/audit-shots.js [outDir] [gameIds...]
const {chromium}=require('playwright');const fs=require('fs');
const OUT=process.argv[2]||'audit';const only=process.argv.slice(3);fs.mkdirSync(OUT,{recursive:true});
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:1,hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}));window.__partner={x:400,y:500,m:0,s:"w",lk:{n:"阿温",g:0,sk:2,hs:1,hc:1,oc:1,ac:0,os:0,ey:0}}});
await p.clock.install({time:new Date('2026-12-17T10:00:00')});await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(2000);
let ids=await p.evaluate("Object.keys(GAMES)");if(only.length)ids=ids.filter(i=>only.includes(i));
// deterministic fake clock so games advance fast
const report=[];
for(const id of ids){
 const info=await p.evaluate(id=>{const d=GAMES[id];return {n:d.n,e:d.e,st:d.st,endless:!!d.endless,scene:!!d.scene,duo:!!d.duo,dur:d.dur,desc:d.d||d.h||'',keys:Object.keys(d)}} ,id);
 let res={id,...info,err:null,ended:null,score:null};
 try{
  await p.evaluate(id=>{closeOv();try{if(G)gmClose(true)}catch(e){}S.coins=9999;gmStart(id,!!GAMES[id].duo,12345)},id);
  await p.clock.runFor(400);
  res.xpre=await p.evaluate(()=>!!(G&&G.xpre));
  await p.screenshot({path:`${OUT}/${id}_0pre.png`});
  await p.evaluate(()=>{if(G&&G.xpre==1)gmGo()});
  await p.clock.runFor(1500);await p.screenshot({path:`${OUT}/${id}_1start.png`});
  await p.clock.runFor(5000);await p.screenshot({path:`${OUT}/${id}_2idle.png`});
  // simulated play with a fake RNG for taps/drags
  await p.evaluate(()=>{let s=7;window.__R=()=>{s=(Math.imul(s,1103515245)+12345)>>>0;return s/4294967296}});
  for(let k=0;k<10;k++){
   await p.evaluate(()=>{if(!G||G.ended)return;const W=G.w,H=G.h;const x=Math.round(20+__R()*(W-40)),y=Math.round(H*(.3+__R()*.6));try{if(G.t>=0&&G.def.tap)G.def.tap(G,x,y);if(G.def.move&&__R()<.5)G.def.move(G,__R()*W,H*(.3+__R()*.6));if(G.def.up&&__R()<.1)G.def.up(G)}catch(e){window.__gexc=(window.__gexc||0)+1}});
   await p.clock.runFor(500);
  }
  await p.screenshot({path:`${OUT}/${id}_3play.png`});
  res.gexc=await p.evaluate(()=>{const v=window.__gexc||0;window.__gexc=0;return v});
  res.ended=await p.evaluate(()=>!!(G&&G.ended));res.score=await p.evaluate(()=>G?G.score:null);
 }catch(e){res.err=e.message.slice(0,150)}
 await p.evaluate(()=>{try{if(G)gmClose(true)}catch(e){}closeOv()});
 report.push(res);console.log(id,JSON.stringify({n:info.n,err:res.err,gexc:res.gexc,ended:res.ended,score:res.score,keys:info.keys.join(',')}));
}
fs.writeFileSync(OUT+'/report.json',JSON.stringify({report,errs},null,1));console.log('ERRS',JSON.stringify(errs.slice(0,5)));await b.close()})();
