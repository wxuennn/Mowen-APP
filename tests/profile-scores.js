// Score profiler: plays every solo game with idle / random taps / random drags and writes prof_<width>.json (REPS=n for more runs).
// Use it to check that idle or random play cannot reach 3 stars. Usage: node tests/profile-scores.js 390x780 [gameIds...]
const {chromium}=require('playwright');
const [VW,VH]=(process.argv[2]||'390x780').split('x').map(Number);const only=process.argv.slice(3);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:VW,height:VH},hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(2000);
let ids=await p.evaluate("Object.keys(GAMES).filter(k=>!GAMES[k].scene&&GAMES[k].st&&!/d$/.test(k)&&!GAMES[k].duo)");if(only.length)ids=ids.filter(i=>only.includes(i));
const out=[];
for(const id of ids){
 const r=await p.evaluate(async([id,REPS])=>{
  const raf=window.requestAnimationFrame;var res={id:id,st:GAMES[id].st,endless:!!GAMES[id].endless,runs:{}};
  var strategies=['idle','tapRand','dragRand','tapCenter','tapSpam'];
  for(var si=0;si<strategies.length;si++){var strat=strategies[si],scores=[],ends=[],extra=[];
   for(var rep=0;rep<(strat=='idle'?1:REPS);rep++){
    window.requestAnimationFrame=raf;try{closeOv();if(G)gmClose(true)}catch(e){}S.coins=9999;
    var seed=1000+rep*77+si;var R=function(){seed=(Math.imul(seed,1103515245)+12345)>>>0;return seed/4294967296};
    try{gmStart(id,false,seed)}catch(e){res.err='start '+e.message;break}
    if(!G){res.err='nostart';break}
    if(G.xpre)gmGo();window.requestAnimationFrame=function(){return 0};
    var dt=1/30,T=0,maxT=240,tapT=0,drag=false;
    var W=G.w,H=G.h;
    var ended=false;
    while(T<maxT&&G&&!G.ended){
      G.t+=dt;T+=dt;
      try{
       if(G.t>=0){
        if(strat=='tapRand'&&R()<.25)G.def.tap&&G.def.tap(G,R()*W,R()*H);
        else if(strat=='tapCenter'&&R()<.25)G.def.tap&&G.def.tap(G,W/2,H*.6);
        else if(strat=='tapSpam'&&G.def.tap)G.def.tap(G,R()*W,H*(.3+R()*.5));
        else if(strat=='dragRand'){if(!drag&&R()<.1){drag=true;G.def.tap&&G.def.tap(G,R()*W,R()*H)}else if(drag){G.def.move&&G.def.move(G,R()*W,R()*H);if(R()<.08){drag=false;G.def.up&&G.def.up(G)}}}
       }
       if(G&&G.def.step)G.def.step(G,dt)}catch(e){res.err='exc '+strat+' '+e.message.slice(0,60);break}
    }
    if(G){if(!G.ended){try{G.def.fin&&0}catch(e){}}
     scores.push(Math.round((G.score||0)*10)/10);ends.push(G.ended?Math.round(T):-Math.round(T));
     try{if(G.ended){}}catch(e){}
    }
    window.requestAnimationFrame=raf;try{if(G)gmClose(true)}catch(e){}closeOv();
   }
   res.runs[strat]={sc:scores,end:ends};
  }
  window.requestAnimationFrame=raf;return res},[id,+(process.env.REPS||3)]).catch(e=>({id,err:'EVAL '+e.message.slice(0,80)}));
 out.push(r);
}
require('fs').writeFileSync('prof_'+VW+'.json',JSON.stringify(out,null,1));
console.log('done',out.length,errs.slice(0,3));await b.close()})()
