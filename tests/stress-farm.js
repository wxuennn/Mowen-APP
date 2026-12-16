const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push('C '+m.text().slice(0,80))});
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(2500);await p.evaluate("closeOv();S.coins=300");
const res=await p.evaluate(async()=>{
 var bad=[],seed=777;function R(){seed=(Math.imul(seed,1103515245)+12345)>>>0;return seed/4294967296}
 var ks=Object.keys(CR);var maxLv=0;
 function chk(tag){if(!isFinite(S.coins)||S.coins<0)bad.push(tag+' coins '+S.coins);if(S.plots.length!=12)bad.push(tag+' plots');S.plots.forEach(function(q,i){if(q.c&&!CR[q.c])bad.push(tag+' badcrop '+q.c);if((q.w|0)>2)bad.push(tag+' water>2 p'+i+'='+q.w);if(!q.c&&(q.t||q.w))bad.push(tag+' empty plot has t/w p'+i)});if(whCnt()>whCap())bad.push(tag+' cap')}
 var harv=0,planted=0;
 for(var it=0;it<8000;it++){
  var op=Math.floor(R()*10),i=Math.floor(R()*12),pl=S.plots[i];
  try{
   if(op<=2){var l0=LVL(),c0=S.coins,had=!!pl.c;var k=ks[Math.floor(R()*ks.length)];plantCrop(i,k);if(!had&&pl.c){planted++;if(S.coins>c0&&LVL()==l0)bad.push('plant gained coins')}if(had&&S.coins!=c0)bad.push('plant over existing changed coins')}
   else if(op==3||op==4){var w0=pl.w|0,c1=S.coins;water(i);if((pl.w|0)>w0&&c1-S.coins!=3)bad.push('water cost '+(c1-S.coins));if(!pl.c&&(pl.w|0)!=0)bad.push('water empty')}
   else if(op==5){if(pl.c){pl.t=Date.now()-CR[pl.c].ms*1.01}}
   else if(op==6){if(pl.c&&prog(pl)>=1){var n=harvest(i);if(n>0)harv++}else if(pl.c){/* harvesting unripe must be blocked by callers */}}
   else if(op==7){S.coins+=Math.floor(R()*200)}
   else if(op==8){addXP(Math.floor(R()*400))}
   else {try{cropMenu(i);closeCM();plotInfo(i);closeCM()}catch(e){bad.push('menu '+e.message)}}
  }catch(e){bad.push('EXC op'+op+' '+e.message)}
  chk('it'+it+'op'+op);if(bad.length>8)break}
 return {bad:bad.slice(0,8),harv,planted,lv:LVL(),coins:S.coins}});
console.log(JSON.stringify(res),errs.slice(0,3));await b.close()})()
