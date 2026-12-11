// Several pets: adoption price, one follower, summon, species food prices, persistence shape, roaming.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:430,height:860}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(1800);await p.evaluate("closeOv()");
const r=await p.evaluate(()=>{var o=[],ck=function(n,v){o.push((v?"PASS ":"FAIL ")+n)};
var realNeed=needOk,sent=[];window.sendEv=function(k,d){sent.push([k,d])};
window.needOk=function(t,f){f()};
function adopt(t,n){window.__adopt=1;window.__pt=t;pet();document.getElementById("pn").value=n;petAct("adopt")}
S.coins=1000;adopt("cat","A1");ck("first pet is free and follows",S.pets.length==1&&S.coins==1000&&S.pet.n=="A1"&&S.pet.md=="f");
adopt("dog","B2");ck("second pet costs 100 and roams",S.pets.length==2&&S.coins==900&&S.pets[1].md=="r"&&S.pet.n=="A1");
adopt("pan","C3");ck("third pet costs 200",S.coins==700&&S.pets.length==3);
S.coins=0;adopt("pig","D4");ck("cannot adopt without coins",S.pets.length==3);S.coins=1000;
petAct("sel:2");petAct("call:2");ck("summon swaps the follower",S.pet.n=="C3"&&S.pa==2&&S.pets[0].md=="r"&&S.pets.filter(function(x){return x==S.pet}).length==1);
petAct("sel:0");S.pets[0].fed=Date.now()-17*36e5;var c0=S.coins;S.pfs={};petAct("feed:1");ck("feeding without stock does nothing",S.coins==c0&&hunger(S.pets[0])<.5);S.pfs={"cat1":2};petAct("feed:1");ck("feeding uses one food from stock",S.pfs.cat1==1&&hunger(S.pets[0])>.5);
for(var i=0;i<90;i++)petsTick(.1);var w=PW[S.pets[0].id];ck("roaming pet has a position",w&&w.x==w.x&&w.y==w.y);
ck("every species has 3 foods",Object.keys(PTY).every(function(k){return PF2[k]&&PF2[k].length==3}));
var sv={};S.pets.forEach(function(q){sv[q.id]=1});ck("pets have unique ids",Object.keys(sv).length==3);
window.needOk=realNeed;var n0=S.pets.length;S.coins=1000;window.__adopt=1;window.__pt="duck";pet();document.getElementById("pn").value="Z9";
ck("test room has a code",!!CODE);var po=partnerOn;window.partnerOn=function(){return false};petAct("adopt");ck("no partner online: decision blocked",S.pets.length==n0&&!sent.length);
window.partnerOn=function(){return true};petAct("adopt");ck("request sent to partner, nothing done yet",S.pets.length==n0&&sent.length==1&&sent[0][0]=="cf");
var id=sent[0][1].id;cfRes({id:id,ok:0});ck("declined: nothing happens",S.pets.length==n0);
sent.length=0;petAct("adopt");id=sent[0][1].id;cfRes({id:id,ok:1});ck("approved: pet adopted",S.pets.length==n0+1);
return o});r.forEach(x=>console.log(x));if(r.some(x=>x.startsWith("FAIL")))E.push("pets");
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
