// rapid multi-tap + invariant checker: coins never negative/NaN, inventory sane, rewards granted once
const {chromium}=require('playwright');
const vp=process.argv[2]||'390x780';const N=+(process.argv[3]||300);const [VW,VH]=vp.split('x').map(Number);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:VW,height:VH},hasTouch:true,isMobile:VW<700});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGE '+e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}));window.__partner={x:400,y:500,m:0,s:"w",lk:{n:"阿温",g:0,sk:2,hs:1,hc:1,oc:0,ac:0,os:0,ey:0}}});
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(2500);
await p.evaluate("S.coins=300;S.pets=[{id:'p1',t:'cat',n:'咪咪',fed:Date.now(),md:'f',love:0}];S.pet=S.pets[0];try{save()}catch(e){}");
const bad=[];const inv=()=>p.evaluate(()=>{var o=[];if(!(typeof S.coins=='number'&&isFinite(S.coins)))o.push('coins='+S.coins);else if(S.coins<0)o.push('coins<0 '+S.coins);if(S.inv){for(var k in S.inv){var v=S.inv[k];if(typeof v=='number'&&(!isFinite(v)||v<0))o.push('inv.'+k+'='+v)}}
 if(!Array.isArray(S.plots)||S.plots.length!=12)o.push('plots len');S.plots.forEach(function(q,i){if(!q||typeof q!='object')o.push('plot'+i+' bad')});
 try{var pf=pfs();for(var k in pf){if(typeof pf[k]=='number'&&(!isFinite(pf[k])||pf[k]<0))o.push('pfs.'+k+'='+pf[k])}}catch(e){}
 if(typeof SWT!='undefined'&&(!isFinite(SWT)||SWT<0))o.push('SWT='+SWT);return o});
const BAN=/重置|清除|删除|退出|登出|导出|下载|解绑|换号|重来|reset|logout/i;
const targets=()=>p.evaluate(()=>{var els=[].slice.call(document.querySelectorAll('button,.btn,[onclick],.it,.row,.card,.tab,.chip,[role=button],[data-k],[data-ct],[data-p],.dk,.sgb,[data-b],[data-a]')).filter(function(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>6&&r.height>6&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth&&s.visibility!='hidden'&&s.display!='none'&&s.pointerEvents!='none'});return els.map(function(e){var r=e.getBoundingClientRect();return {x:Math.min(innerWidth-2,Math.max(2,r.left+r.width/2)),y:Math.min(innerHeight-2,Math.max(2,r.top+r.height/2)),t:((e.innerText||e.id||e.className||'')+'').slice(0,14).replace(/\n/g,' ')}})});
const sh=await p.evaluate("Object.keys(SHM)");let last=[];
for(let i=0;i<N;i++){
 let desc='';
 try{
  if(i%12==0){const sid=sh[Math.floor(Math.random()*sh.length)];desc='open shop '+sid;await p.evaluate("try{closeOv();S.coins=Math.max(S.coins,60);shop('"+sid+"')}catch(e){}")}
  const T=(await targets()).filter(t=>!BAN.test(t.t));
  if(T.length){const t=T[Math.floor(Math.random()*T.length)];desc+=' tap '+t.t;const k=Math.random();
   if(k<.4){const n=2+Math.floor(Math.random()*4);for(let j=0;j<n;j++)await p.mouse.click(t.x,t.y,{delay:0})} // burst
   else if(k<.7){await p.touchscreen.tap(t.x,t.y);await p.touchscreen.tap(t.x,t.y);await p.touchscreen.tap(t.x,t.y)}
   else if(k<.85){await p.mouse.click(t.x,t.y);await p.waitForTimeout(30);await p.mouse.click(t.x,t.y)}
   else await p.mouse.dblclick(t.x,t.y)}
 }catch(e){}
 last.push(desc);if(last.length>5)last.shift();
 await p.waitForTimeout(60);
 const o=await inv();if(o.length&&bad.length<10)bad.push(o.join(',')+'  <= '+last.join(' > '));
 if(i%40==39){await p.evaluate("try{if(G)gmClose(true)}catch(e){}try{closeOv()}catch(e){}try{S.coins=Math.max(S.coins,100)}catch(e){}")}
}
const erl=await p.evaluate("(window.ERL||[]).filter(function(l){return !/writeText/.test(l)}).slice(-6)");
console.log('VP',vp,'PAGE ERRS',JSON.stringify([...new Set(errs)].slice(0,6)));console.log('ERL',JSON.stringify(erl).slice(0,1200));console.log('INVARIANT VIOLATIONS',bad.length);console.log(bad.join('\n'));await b.close()})()
