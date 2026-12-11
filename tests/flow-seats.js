// Regression test: tapping a bench sits the player down without leaving the map, tapping the ground stands up,
// and a walk target in the sea gives up at the shore instead of walking forever.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:780},hasTouch:true,isMobile:true})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(1800);
const hide=()=>p.evaluate(()=>{document.getElementById('ov').style.display='none'});
await p.evaluate(()=>{P.x=700;P.y=700;camFree=null});await hide();await p.waitForTimeout(800);await hide();
const sp=await p.evaluate(()=>{var s=SEATS[0];return{x:(s.x-cam.x)*Z,y:(s.y-8-cam.y)*Z}});
await p.touchscreen.tap(sp.x,sp.y);await p.waitForTimeout(3000);
const sat=await p.evaluate(()=>!!P.sit&&sc=="w");console.log(sat?'PASS sits on the bench':'FAIL did not sit');if(!sat)E.push('sit');
await p.evaluate(()=>{MYW="rain"});await p.waitForTimeout(400);const um=await p.evaluate(()=>seatedK(LK)&&seatCover()=="rain");console.log(um?'PASS rain cover + no own umbrella while seated':'FAIL cover');if(!um)E.push('cover');
await p.waitForTimeout(500);const chip=await p.evaluate(()=>document.getElementById('sunb').style.display=="block");console.log(chip?'PASS sunset chip shown':'FAIL chip');if(!chip)E.push('chip');
await p.evaluate(()=>{["sun","cloud","rain","storm"].forEach(w=>{MYW=w;bsunInit();gmStart("bench",false,5);for(var i=0;i<30;i++){G.t=i*.6;GAMES.bench.draw(gx,G.w,G.h,G.t,G)}gmClose()})});console.log('PASS sunset scene draws for 4 weathers');
await p.evaluate(()=>{QT=10;MYQ={d:today(),n:3,got:0};checkQ()});await p.waitForTimeout(1600);const gd=await p.evaluate(()=>ovMode=="goal");console.log(gd?'PASS goal popup':'FAIL goal popup');if(!gd)E.push('goal');
await p.evaluate(()=>hubAct("gl:ph"));await p.waitForTimeout(300);const ph=await p.evaluate(()=>!!GPH&&GPH.u.length>5000&&GPH.f.length>GPH.u.length*.8);console.log(ph?'PASS group photo made':'FAIL photo');if(!ph)E.push('photo');
await p.screenshot({path:process.env.SHOT||'/tmp/goal.png'});
await p.evaluate(()=>closeOv());
await p.touchscreen.tap(60,600);await p.waitForTimeout(500);const up=await p.evaluate(()=>!P.sit);console.log(up?'PASS stands up':'FAIL still sitting');if(!up)E.push('stand');
await p.evaluate(()=>{P.x=300;P.y=1100;tgt={x:300,y:1550,a:null}});await p.waitForTimeout(3500);const ended=await p.evaluate(()=>!tgt);console.log(ended?'PASS sea target gives up':'FAIL keeps walking');if(!ended)E.push('sea');
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
