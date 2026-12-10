const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:1.5,hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}));});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');await p.waitForTimeout(3500);
await p.waitForTimeout(1500);console.log('ov',await p.evaluate("document.getElementById('ov').style.display"));await p.evaluate("closeOv()");await p.waitForTimeout(4500);await p.evaluate("closeOv()");await p.waitForTimeout(1500);console.log("ov2",await p.evaluate("document.getElementById('ov').style.display"));
const sp=async(wx,wy)=>p.evaluate(`(function(){return {x:(${wx}-cam.x)*Z,y:(${wy}-cam.y)*Z}})()`);
let q=await sp(210,770);console.log('plot0',JSON.stringify(q));
await p.touchscreen.tap(q.x,q.y);await p.waitForTimeout(3500);await p.screenshot({path:'/tmp/h1.png'});
console.log('cm',await p.evaluate("document.getElementById('cm').style.display"));
// choose first crop button
const cb=await p.$$('#cm .cmb');console.log('crops',cb.length);if(cb.length){await cb[0].tap();await p.waitForTimeout(600)}
console.log(await p.evaluate("JSON.stringify(S.plots[0])"));
// tap door
await p.waitForTimeout(3000);q=await sp(300,380);await p.touchscreen.tap(q.x,q.y);await p.waitForTimeout(3000);await p.screenshot({path:'/tmp/h2.png'});
console.log('sc',await p.evaluate("sc"));
console.log('ERRS',JSON.stringify(errs));if(errs.length)process.exitCode=1;await b.close()})();
