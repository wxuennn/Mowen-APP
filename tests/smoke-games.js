const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:1,hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}));window.__partner={x:400,y:500,m:0,s:"w",lk:{n:"阿温",g:0,sk:2,hs:1,hc:1,oc:1,ac:0,os:0,ey:0}}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');await p.waitForTimeout(2000);
const ids=await p.evaluate("Object.keys(GAMES).map(function(k){return k+':'+(['movieR','movieC','movieA','ferris','spa','stars','fw','camp','picnic','carou','hotair','photo','flowerp','dinner','concert','quiz','archd','race','boatg'].indexOf(k)>=0?1:0)})");
console.log(ids.join(' '));
for(const it of ids){const [id,d]=it.split(':');
 try{await p.evaluate(`S.coins=99999;gmStart('${id}',${d=='1'},12345)`);await p.waitForTimeout(1800);
 await p.touchscreen.tap(195,450);await p.waitForTimeout(300);await p.touchscreen.tap(120,500);await p.waitForTimeout(700);
 await p.screenshot({path:'g_'+id+'.png'});await p.evaluate("gmClose(true)")}catch(e){console.log('FAIL',id,e.message.slice(0,120));process.exitCode=1}}
console.log('ERRS',JSON.stringify(errs.slice(0,5)));if(errs.length)process.exitCode=1;await b.close()})();
