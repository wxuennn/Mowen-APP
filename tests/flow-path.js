// Regression test: tap-to-walk routes around shop buildings (never steps inside a building footprint).
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:780},hasTouch:true,isMobile:true})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{document.getElementById('ov').style.display='none'});
const r=await p.evaluate(async()=>{var h=SH.filter(s=>s.y<1100&&s.x>800)[0],R=shopRects()[SH.indexOf(h)];P.x=h.x-6;P.y=R.y0-70;camFree=null;tgt={x:h.x+4,y:R.y1+60,a:null};var inside=0,fin=0;for(var i=0;i<400;i++){await new Promise(r=>setTimeout(r,25));if(P.x>R.x0+4&&P.x<R.x1-4&&P.y>R.y0+4&&P.y<R.y1-4)inside++;if(!tgt){fin=1;break}}return{inside,fin,sh:h.id}});
console.log(r.inside==0?'PASS never inside '+r.sh:'FAIL walked through '+r.sh+' x'+r.inside);if(r.inside)E.push('through');console.log(r.fin?'PASS arrived':'FAIL no arrival');if(!r.fin)E.push('arrive');
const r2=await p.evaluate(async()=>{var R=shopRects()[SH.length];P.x=300;P.y=R.y0-40;camFree=null;tgt={x:300,y:R.y1+60,a:null};var inside=0,fin=0;for(var i=0;i<500;i++){await new Promise(r=>setTimeout(r,25));if(P.x>R.x0+4&&P.x<R.x1-4&&P.y>R.y0+4&&P.y<R.y1-4)inside++;if(!tgt){fin=1;break}}return{inside,fin}});
console.log(r2.inside==0&&r2.fin?'PASS walks around the home':'FAIL home '+JSON.stringify(r2));if(r2.inside||!r2.fin)E.push('home');
const r3=await p.evaluate(async()=>{closeOv();var F=shopRects().slice(SH.length+2);P.x=2560;P.y=800;camFree=null;tgt={x:2700,y:1010,a:null};var inside=0,fin=0;for(var i=0;i<1200;i++){await new Promise(r=>setTimeout(r,25));if(F.some(function(r){return P.x>r.x0+2&&P.x<r.x1-2&&P.y>r.y0+2&&P.y<r.y1-2}))inside++;if(!tgt){fin=1;break}}return{inside,fin,x:P.x|0,y:P.y|0}});
console.log(r3.inside==0&&r3.fin?'PASS enters the pasture through the gate only':'FAIL fence '+JSON.stringify(r3));if(r3.inside||!r3.fin)E.push('fence');
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
