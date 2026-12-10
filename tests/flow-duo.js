// Duo flows with a mocked partner: draw-and-guess sync, werewolf guest rendering/actions, optional encryption.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},hasTouch:true,isMobile:true});const p=await ctx.newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(2500);await p.evaluate("closeOv()");
const check=(n,ok)=>console.log((ok?'PASS ':'FAIL ')+n)||(ok||E.push('failed: '+n));
// 1. draw-and-guess: we are the guesser in round 0, partner draws and later reports a correct guess
await p.evaluate("gmStart('guess',true,11)");await p.waitForTimeout(300);
await p.evaluate("G.t=1;G.hs=false;window.__partner={x:1,y:1,m:0,s:'w',lk:{n:'B',g:0,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},gm:{id:'guess',r:0,s:[{i:1,c:0,w:6,p:[100,100,300,300]}],n:1,ok:0,pt:0,rm:[]}}");
await p.waitForTimeout(600);await p.evaluate("G.def.step(G,.1)");
check('guesser receives partner strokes',await p.evaluate("G.sk.some(s=>s.o==2)"));
await p.evaluate("window.__partner.gm.ok=1;window.__partner.gm.pt=9");await p.waitForTimeout(400);await p.evaluate("G.def.step(G,.1)");
check('guesser sees round solved',await p.evaluate("G.ok==1&&G.score==9"));
await p.evaluate("G.ended=true;G=null;document.getElementById('gm').style.display='none'");
// 2. werewolf as guest: render partner-published state and send an action
await p.evaluate("window.__partner.gm=null;gmStart('wolf',true,5)");await p.waitForTimeout(300);
await p.evaluate("G.t=1;G.hh=false;G.me=1;var s=JSON.parse(JSON.stringify(G.S));s.ph='night';s.pn=7;s.ro=[0,1,1,0,2,3];s.hm=[1,1,0,0,0,0];window.__partner.gm={id:'wolf',w:s}");
await p.waitForTimeout(500);await p.evaluate("G.def.step(G,.1)");
check('guest adopts host state',await p.evaluate("G.S.pn==7"));
await p.evaluate("var D=G.def;var c=document.createElement('canvas');c.width=390;c.height=780;D.draw(c.getContext('2d'),390,780,1,G)");
await p.evaluate("var r=G.def.cd(G,3);G.def.tap(G,r.x+5,r.y+5)");
check('guest night action queued',await p.evaluate("G.ac&&G.ac.t==3&&G.ac.n==7"));
await p.evaluate("G.ended=true;G=null;document.getElementById('gm').style.display='none'");
// 3. encryption round trip
await p.evaluate("encUI()");await p.fill('#encpw','duo-test-pass');await p.click('#encok');await p.waitForTimeout(2500);
await p.evaluate("chSend('secret hello')");await p.waitForTimeout(800);
check('chat decrypts for the owner',await p.evaluate("CHT.some(m=>m.x=='secret hello')"));
check('chat stored encrypted',await p.evaluate(()=>new Promise(r=>{var u=db.doc('couples/TEST01').collection('chat').onSnapshot(sn=>{r(sn.docs.some(d=>String(d.data().x).indexOf('enc1:')==0));try{u()}catch(e){}})})));
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
