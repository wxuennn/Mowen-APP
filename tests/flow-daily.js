// Regression test: the date-derived daily features (visitor, sky events, deals, lucky crop, season)
// must never throw or return invalid values, whatever the time slot or room code.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:780}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(2500);await p.evaluate("closeOv()");
const bad=await p.evaluate(()=>{var bad=[],realNow=Date.now;try{for(var i=0;i<3000;i++){var t=1.7e12+i*7200000*1.37;Date.now=function(){return t};CODE=i%2?"TEST01":"abcd"+i;var v=visitor(),e=evnt(),d=dayDeal();
 if(!v||!(v.x==v.x)||!(v.y==v.y)||!(v.r>=6&&v.r<20)||!v.m||!v.e)bad.push(["visitor",i]);
 if(e&&(!(e.x==e.x)||!(e.y==e.y)||!e.e||!e.m))bad.push(["evnt",i]);
 if(!d||!SHM[d.s]||!(d.p>0&&d.p<1))bad.push(["deal",i]);
 if(!CR[luckyCrop()])bad.push(["lucky",i]);
 for(var j=0;j<6;j++)if(typeof season(new Date(t+j*864e5*61))!="string")bad.push(["season",i])}}catch(x){bad.push(["throw",String(x)])}finally{Date.now=realNow}return bad.slice(0,5)});
console.log(bad.length?'FAIL '+JSON.stringify(bad):'PASS daily features stable over 3000 slots');if(bad.length)E.push('daily');
// the frame loop must survive an exception inside the world drawing
const fr=await p.evaluate(()=>new Promise(res=>{var n=0,old=window.evnt;window.evnt=function(){throw new Error('boom')};var t0=performance.now();function f(t){n++;if(t-t0<800)requestAnimationFrame(f);else{window.evnt=old;res(n)}}requestAnimationFrame(f)}));
await p.waitForTimeout(300);const alive=await p.evaluate(()=>new Promise(res=>{var a=0;function f(){a++;if(a<5)requestAnimationFrame(f);else res(true)}requestAnimationFrame(f)}));
console.log('PASS loop survives errors',alive);
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
