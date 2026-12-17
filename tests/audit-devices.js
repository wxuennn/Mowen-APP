// Dev helper: runs the UI on many device sizes and reports windows/elements that do not fit.
// Usage: node tests/audit-devices.js [outDir]
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const OUT=process.argv[2]||'devaudit';fs.mkdirSync(OUT,{recursive:true});
const DEV=[['se',320,568,2],['androidS',360,640,3],['iphone14',390,844,3],['promax',430,932,3],['pixel',412,915,2.6],['fold',717,512,2],['landPhone',780,360,2.5],['ipad',768,1024,2],['ipadLand',1024,768,2],['desk',1440,900,1],['narrowDesk',520,700,1]];
const MODS=[['hub','hub()'],['ledger','ledger()'],['letters','letters()'],['qa','qa()'],['care','care()'],['mood','mood()'],['dateidea','dateIdea()'],['pet','pet()'],['settings','document.getElementById("gear").click()'],['creator','creator()'],['chal','typeof chal=="function"&&chal()'],['shopcafe',"shop('cafe')"],['shopnight',"shop('night')"],['shopmahjong',"shop('mahjong')"],['shopsalon',"shop('salon')"],['shopboba',"shop('boba')"],['shopdragon',"shop('dragon')"],['shopboutique',"shop('boutique')"]];
(async()=>{const b=await chromium.launch();const report=[];
for(const [nm,W,H,DPR] of DEV){
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:DPR,hasTouch:true,isMobile:W<800});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript({path:path.join(__dirname,'mock-claude-runtime.js')});
 await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}));window.__partner={x:400,y:500,m:0,s:"w",lk:{n:"阿温",g:0,sk:2,hs:1,hc:1,oc:1,ac:0,os:0,ey:0}}});
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(1800);
 const probe=()=>{const d=document.documentElement,bx=document.getElementById('box'),ov=document.getElementById('ov');const r=bx.getBoundingClientRect();const open=ov.style.display=='flex';
  const small=[...bx.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.height>0&&q.height<30}).map(x=>x.textContent.trim().slice(0,8)+':'+Math.round(x.getBoundingClientRect().height));
  const tiny=[...bx.querySelectorAll('*')].filter(x=>x.childNodes.length&&[...x.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())&&parseFloat(getComputedStyle(x).fontSize)<10).length;
  const below=[...bx.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().bottom>innerHeight-2).map(x=>x.textContent.trim().slice(0,8));
  return {open,w:Math.round(r.width),h:Math.round(r.height),vwW:Math.round(W/H*100)/100,overX:bx.scrollWidth>bx.clientWidth+1,scrollH:bx.scrollHeight,clientH:bx.clientHeight,docOverX:d.scrollWidth>d.clientWidth,small:small.slice(0,6),tiny,below:below.slice(0,6)}};
 const base=await p.evaluate(probe);report.push({dev:nm,view:`${W}x${H}`,what:'world',base});
 await p.screenshot({path:`${OUT}/${nm}_world.png`});
 for(const [id,fn] of MODS){try{await p.evaluate(fn);await p.waitForTimeout(250);const r=await p.evaluate(probe);report.push({dev:nm,view:`${W}x${H}`,what:id,...r});await p.screenshot({path:`${OUT}/${nm}_${id}.png`});await p.evaluate('closeOv&&closeOv()');await p.waitForTimeout(80)}catch(e){report.push({dev:nm,view:`${W}x${H}`,what:id,err:e.message.slice(0,120)})}}
 // bottom-control games
 const GAMES=['boba','cakedeco','giftwrap','nails','fishfeed','order','latte','claw','ice','gsoko','bowl','hoop','piano','marsh','ktv','ludo','pairs','scratch','inflate','lostpet','puzzle','petspa','dolphin','gemcut','maze','shelve','bbq','badS','draw','puzzled'];
 for(const g of GAMES){try{await p.evaluate(g=>{closeOv();try{if(G)gmClose(true)}catch(e){}S.coins=9999;gmStart(g,false,3);if(G&&G.xpre==1)gmGo()},g);await p.waitForTimeout(700);await p.screenshot({path:`${OUT}/${nm}_g_${g}.png`});await p.evaluate(()=>{try{if(G)gmClose(true)}catch(e){}closeOv()})}catch(e){report.push({dev:nm,view:`${W}x${H}`,what:'g_'+g,err:e.message.slice(0,120)})}}
 report.push({dev:nm,view:`${W}x${H}`,what:'ERR',errs:errs.slice(0,3)});await ctx.close();console.log(nm,'done');
}
fs.writeFileSync(OUT+'/report.json',JSON.stringify(report,null,1));await b.close()})();
