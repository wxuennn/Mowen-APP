const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:1.5,hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push('C:'+m.text())});
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}));window.__partner={x:420,y:520,m:0,s:"w",lk:{n:"阿温",g:0,sk:2,hs:1,hc:1,oc:1,ac:0,os:0,ey:0}}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');await p.waitForTimeout(2500);await p.evaluate("closeOv()");
const E=(c)=>p.evaluate(c);
// harvest flow
await E("S.coins=500;plantCrop(0,'padi');plantCrop(1,'carrot')");
await E("S.plots[0].t=Date.now()-100000;S.plots[1].t=Date.now()-100000");
console.log('prog0',await E("prog(S.plots[0])"));
await E("doAct('p0');doAct('p1')");await p.waitForTimeout(500);
console.log('after harvest coins',await E("S.coins"),'xp',await E("MYXP"),'lvl',await E("LVL()"));
// shop job
await E("curShop='cafe';shopAct('go:0')");console.log('job',await E("JSON.stringify(MYJB)"));
await E("MYJB.t=Date.now()-60000;shopAct('collect')");console.log('coins',await E("S.coins"),'job',await E("JSON.stringify(MYJB)"));
// buy
await E("curShop='ice';");
// partner request
await E("db.doc('couples/TEST01').update({ev_u2:{id:'x1',k:'req',d:{k:'hug',n:'阿温'},t:Date.now()}})");
await p.evaluate("__store");await p.waitForTimeout(1200);
await p.screenshot({path:'/tmp/r1.png'});
console.log('rq display',await E("document.getElementById('rq').style.display"),await E("document.getElementById('rq').innerText"));
// ledger add + letter
await E("ledger()");await p.waitForTimeout(300);
await E("document.getElementById('ov').style.display");
console.log('ERRS',JSON.stringify(errs));if(errs.length)process.exitCode=1;await b.close()})();
