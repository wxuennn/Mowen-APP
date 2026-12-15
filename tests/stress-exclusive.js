const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(2500);await p.evaluate("closeOv();S.coins=500");
const lay=()=>p.evaluate(()=>['ov','cm','em','dp','gm'].filter(function(i){var e=document.getElementById(i);return e&&getComputedStyle(e).display!='none'}).join('+'));
const res=[];
const btns=await p.evaluate("[].slice.call(document.querySelectorAll('#dock button,#top button,#top .chip,#gear,#emb,#cbt,#qk,#ptb,#gob,#bgb,#whb,#dyb,#gdb,#rpb,#bld,#lvp,#swp,#who,#jchips *')).filter(function(e){var r=e.getBoundingClientRect();return r.width>8&&r.height>8&&getComputedStyle(e).display!='none'}).map(function(e){return e.id||e.className||e.tagName}).slice(0,40)");
console.log('buttons',btns.join(','));
// A: popup first then UI button
for(const sel of ['#gear','#emb','#cbt','#qk','#ptb','#gob','#bgb','#whb','#dyb','#gdb','#rpb','#lvp','#swp','#who']){
 await p.evaluate("closeOv();closeCM();cropMenu(0)");await p.waitForTimeout(100);const l0=await lay();
 const el=await p.$(sel);if(!el){continue}const vis=await el.isVisible();if(!vis)continue;await el.click({force:true,timeout:2000}).catch(()=>{});await p.waitForTimeout(250);const l1=await lay();res.push(sel+' cm-first: '+l0+' -> '+l1+(l1.includes('+')?'  <== BAD':''));}
// B: modal first then late popup call
for(const fn of ['cropMenu(1)','plotInfo(2)']){await p.evaluate("closeOv();closeCM();S.plots[2]={c:'carrot',t:Date.now(),w:0};document.getElementById('gear').click()");await p.waitForTimeout(250);await p.evaluate(fn);await p.waitForTimeout(150);const l=await lay();res.push('modal then '+fn+': '+l+(l.includes('+')?'  <== BAD':''))}
console.log(res.join('\n'));console.log('ERRS',errs);await b.close()})()
