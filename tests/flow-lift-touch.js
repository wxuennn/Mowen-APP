// Real pointer taps must land on the right control under the game lift, in portrait and landscape.
// Cake decorating: tap the ingredient the order asks for and expect the score to rise.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];let bad=0;
for(const [W,H] of [[390,780],[360,640],[844,390],[1280,720]]){
 const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<700});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
 await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"T",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
 await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2000);
 await p.evaluate("S.coins=999;gmStart('cakedeco',false,777)");await p.waitForTimeout(400);await p.evaluate("if(G.xpre)gmGo()");await p.waitForTimeout(2400);
 const r=await p.evaluate(()=>{var L=innerHeight<560?0:Math.max(0,Math.min(112,Math.round(innerHeight*.125)));return{s:(innerHeight-L)/innerHeight,dy:G.dy||0,py:G.h-118,k:G.ods[G.oi%12][G.st]}});
 const bw=(W-24)/5;await p.mouse.click((12+bw*(r.k+.5))*r.s,(r.py+r.dy+40)*r.s);await p.waitForTimeout(200);
 const sc=await p.evaluate("G.score");if(sc<1){bad++;console.log('FAIL tap not registered at',W+'x'+H)}else console.log('ok',W+'x'+H);
 await ctx.close()}
console.log('ERRS',JSON.stringify(errs));if(bad)process.exitCode=1;await b.close()})()
