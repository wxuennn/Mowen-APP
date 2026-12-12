// Regression: tapping the map with a pet present must not throw (it once referenced an undefined `editing`).
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:780}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(1500);
await p.evaluate("closeOv();S.pets=[{id:'p1',t:'cat',n:'A',fed:Date.now(),gift:0,md:'f',love:0}];S.pa=0;S.pet=S.pets[0];petFix();PET.x=P.x+40;PET.y=P.y");await p.waitForTimeout(300);
await p.mouse.click(300,500);await p.waitForTimeout(300);
const t=await p.evaluate("tgt");console.log(!t?'PASS tapping empty ground does not walk':'FAIL walked to empty ground');console.log('ERRS',JSON.stringify(E));await b.close()})();
