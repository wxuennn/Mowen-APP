const {chromium}=require('playwright');(async()=>{const VW=+(process.argv[2]||390),VH=+(process.argv[3]||780);const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:VW,height:VH},hasTouch:VW<700,isMobile:VW<700});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(2500);await p.evaluate("closeOv();S.coins=99999");
const ids=await p.evaluate("Object.keys(GAMES).filter(k=>!GAMES[k].scene)");let seed=99;const R=()=>{seed=(Math.imul(seed,1103515245)+12345)>>>0;return seed/4294967296};
const bad=[];
for(let n=0;n<160;n++){
 const id=ids[Math.floor(R()*ids.length)],duo=R()<.3;
 const op=Math.floor(R()*8);
 try{
  await p.evaluate(`try{gmStart('${id}',${duo},${Math.floor(R()*1e6)})}catch(e){window.__e=(window.__e||'')+e.message}`);
  await p.waitForTimeout(80+R()*500);
  // random user-ish interactions
  const W=VW,H=VH;
  for(let k=0;k<4;k++){const x=Math.floor(R()*W),y=Math.floor(R()*H);const m=Math.floor(R()*5);
   if(m==0)await p.mouse.click(x,y);else if(m==1){await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(Math.floor(R()*W),Math.floor(R()*H),{steps:3});await p.mouse.up()}
   else if(m==2)await p.keyboard.press(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Escape','Enter'][Math.floor(R()*7)]);
   else if(m==3)await p.mouse.dblclick(x,y);else await p.evaluate("document.dispatchEvent(new Event('visibilitychange'))")}
  if(op==0)await p.setViewportSize({width:VH>VW?VH:VW,height:VH>VW?VW:VH}); else if(op==1)await p.setViewportSize({width:VW,height:VH});
  if(op==2)await p.evaluate("try{gmFinish(G)}catch(e){}");
  if(op==3)await p.evaluate("try{gearOpen&&1;gear()}catch(e){}");
  if(op==4)await p.evaluate("try{gmClose(true)}catch(e){}");
  if(op==5){await p.click('#gx',{timeout:500}).catch(()=>{});await p.waitForTimeout(150);await p.click('#gx',{timeout:300}).catch(()=>{})}
  await p.waitForTimeout(150);
  const st=await p.evaluate(()=>({G:!!G,gm:$("gm").style.display,ov:$("ov").style.display,cm:$("cm").style.display,coins:S.coins}));
  if(!isFinite(st.coins)||st.coins<0)bad.push(id+' coins '+st.coins);
  if(st.ov=='flex'&&st.gm!='none'&&!st.G)bad.push(id+' gm layer shown w/o G');
  await p.evaluate("try{if(G)gmClose(true)}catch(e){}closeOv();$('gres').style.display='none'");
  const after=await p.evaluate(()=>({G:!!G,gm:$("gm").style.display,ov:$("ov").style.display}));
  if(after.G||after.gm!='none')bad.push(id+' not clean after close '+JSON.stringify(after));
 }catch(e){bad.push(id+' EXC '+e.message.slice(0,80))}
 if(bad.length>10)break}
await p.setViewportSize({width:VW,height:VH});
console.log('BAD',JSON.stringify(bad.slice(0,10)),'ERRS',JSON.stringify([...new Set(errs)].slice(0,6)),'swallowed',await p.evaluate("window.__e||''"));await b.close()})()
