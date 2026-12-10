const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:1.5,hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');await p.waitForTimeout(2000);
const steps=[["hub","hub()"],["ledger","ledger()"],["letters","letters()"],["qa","qa()"],["care","care()"],["mood","mood()"],["dateidea","dateIdea()"],["pet","pet()"],["settings","document.getElementById('gear').click()"],["creator","creator()"],["shopcafe","shop('cafe')"],["shopcinema","shop('cinema')"],["ach","typeof chal=='function'&&chal()"]];
for(const [n,c] of steps){try{await p.evaluate(c);await p.waitForTimeout(400);await p.screenshot({path:'u_'+n+'.png'});await p.evaluate("closeOv&&closeOv()")}catch(e){console.log('FAIL',n,e.message.slice(0,100))}}
console.log('ERRS',JSON.stringify(errs));await b.close()})();
