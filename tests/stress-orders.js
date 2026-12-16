const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(2500);await p.evaluate("closeOv();S.coins=300");
const res=await p.evaluate(async()=>{
 var bad=[],seed=12345;function R(){seed=(Math.imul(seed,1103515245)+12345)>>>0;return seed/4294967296}
 var keys=Object.keys(MYWH||{}).length?Object.keys(MYWH):[];var items=[];try{for(var k in CR)items.push(CR[k].c||k)}catch(e){}
 function chk(tag){var cap=whCap(),n=whCnt();if(!isFinite(S.coins)||S.coins<0)bad.push(tag+' coins '+S.coins);for(var k in MYWH){if(!(MYWH[k]>0)||!isFinite(MYWH[k]))bad.push(tag+' wh '+k+'='+MYWH[k])}if(n>cap)bad.push(tag+' cap '+n+'>'+cap)}
 var coinsGain=0,ships=0;
 for(var it=0;it<6000;it++){
  var op=Math.floor(R()*9);
  try{
   if(op==0){ordEnsure();var o=MYOD.l[Math.floor(R()*3)];if(o)for(var k in o.want){var add=Math.floor(R()*o.want[k]*1.5);if(add>0)whAdd(k,add)} }
   else if(op==1){var i=Math.floor(R()*3);if(SA[i])SA[i].ph="moor"}
   else if(op==2){var l0=LVL(),c0=S.coins,o2=MYOD.l[Math.floor(R()*3)];var i2=Math.floor(R()*3);var ob=MYOD.l[i2];var had=ob&&ordHave(ob),pay=ob&&ob.pay;woAct("go:"+i2);woAct("go:"+i2);woAct("go:"+i2);var d=S.coins-c0;if(ob&&had&&SA[i2].ph=="load"){ships++;if(LVL()==l0&&d!=pay)bad.push('go pay '+d+' vs '+pay)}else if(d!=0&&!(ob&&had))bad.push('go gained without goods '+d)}
   else if(op==3){woAct("rf:"+Math.floor(R()*3))}
   else if(op==4){var ks=Object.keys(MYWH);if(ks.length){var k4=ks[Math.floor(R()*ks.length)];woAct("dq:"+k4+":"+["-1","1","10","all"][Math.floor(R()*4)]);woAct("dd:"+k4);if(R()<.5)woAct("dd:"+k4)}}
   else if(op==5){whAdd(items[Math.floor(R()*items.length)]||"carrot",Math.floor(R()*30))}
   else if(op==6){whUI(R()<.5?"o":"w")}
   else if(op==7){S.coins=Math.max(0,S.coins-Math.floor(R()*50))}
   else {closeOv()}
  }catch(e){bad.push('EXC op'+op+' '+e.message)}
  chk('it'+it+'op'+op);if(bad.length>8)break}
 return {bad:bad.slice(0,8),ships}});
console.log(JSON.stringify(res),errs.slice(0,3));await b.close()})()
