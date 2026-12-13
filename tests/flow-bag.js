// Bag, pet food stock and walk-to buttons.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:430,height:860}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:""}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(1800);await p.evaluate("closeOv()");
const r=await p.evaluate(()=>{var o=[],ck=function(n,v){o.push((v?"PASS ":"FAIL ")+n)};
S.pets=[{id:"p1",t:"dog",n:"旺旺",fed:Date.now()-16*36e5,md:"f",love:0}];S.pa=0;petFix();S.pfs={};S.coins=100;
ck("pet shop lists the owned species' foods",SHM.petshop.it.length==3&&SHM.petshop.it[0].pf=="dog0");
ck("hungry pet without food is flagged",petNeedFood().length==1);
curShop="petshop";shopAct("b:1");ck("buying food adds stock and takes coins",S.pfs.dog1==1&&S.coins<100&&S.coins>=100-PFP[1]);
ck("stock now covers the pet",petNeedFood().length==0&&pfCount("dog")==1);
bagUI();ck("bag opens with the pet and its stock",$("box").textContent.indexOf("旺旺")>=0&&$("box").textContent.indexOf("× 1")>=0);
closeOv();var h=SHM.petshop;goShop("petshop");ck("go-to button sets a walking target at the shop",tgt&&tgt.a=="s:petshop"&&tgt.x==h.x&&tgt.y==h.y+70);
SHM.petshop.it;S.pets=[];S.pet=null;petFix();ck("no pets: shop shows adoption hint",SHM.petshop.it[0].pf=="none");return o.join("\n")});
console.log(r);console.log("ERRS",JSON.stringify(E));await b.close();process.exit(/FAIL/.test(r)||E.length?1:0)})();
