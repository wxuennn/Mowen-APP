// Sports games: badminton hit/miss/team logic with a mocked partner, hoop and bowling run to the end screen.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:780}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:'A',g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:'TEST01'}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(2000);await p.evaluate("closeOv()");
const check=(n,ok)=>console.log((ok?'PASS ':'FAIL ')+n)||(ok||E.push('failed: '+n));
check('gym shop exists with 3 games',await p.evaluate("SHM.gym&&SHM.gym.it.length==3"));
check('bowling shop offers solo + duel',await p.evaluate("SHM.bowling.it.length==2"));
await p.evaluate("gmStart('bad',true,5)");await p.waitForTimeout(200);
await p.evaluate("G.t=0.1;window.__partner={x:1,y:1,m:0,s:'w',lk:{n:'B',g:0,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},gm:{id:'bad',x:.7,h:'',sc:0}}");
// shuttle 0: I hit it perfectly
await p.evaluate("var s=G.sh[0];G.t=s.t0+s.F-.02;G.px=s.lx;G.tx=s.lx;G.sw=.2;G.def.step(G,.016)");
check('perfect hit scores 3',await p.evaluate("G.score==3&&G.res.join('')=='1'"));
// shuttle 1: I miss, partner misses too -> team loses a life
await p.evaluate("var s=G.sh[1];G.t=s.t0+s.F+.5;G.sw=0;window.__partner.gm.h='00';G.def.step(G,.016);G.def.step(G,.016)");
check('double miss costs a team life',await p.evaluate("G.lives==4&&G.combo==0"));
// shuttle 2: I miss but partner covers it -> no life lost, combo continues
await p.evaluate("var s=G.sh[2];G.t=s.t0+s.F+.5;window.__partner.gm.h='001';G.def.step(G,.016);G.def.step(G,.016)");
check('partner cover keeps the rally',await p.evaluate("G.lives==4&&G.combo==1"));
await p.evaluate("var c=document.createElement('canvas');c.width=390;c.height=780;G.def.draw(c.getContext('2d'),390,780,1,G)");
await p.evaluate("G.ended=true;G=null;document.getElementById('gm').style.display='none'");
// hoop and bowling: auto-play until the result screen
for(const id of ['badS','hoop','bowl','bowld']){
 await p.evaluate("gmStart('"+id+"',"+(id=='bowld')+",9)");await p.waitForTimeout(200);
 const ok=await p.evaluate(async()=>{G.xpre=0;G.t=0;for(var i=0;i<9000&&G&&!G.ended;i++){G.t+=.05;G.last=performance.now();if(i%9==0&&G.def.tap)G.def.tap(G,G.w*.5,G.h*.5);G.def.step(G,.05);}return !!(G&&G.ended)});
 check(id+' reaches the end screen',ok);
 await p.evaluate("G=null;document.getElementById('gm').style.display='none'");}
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
