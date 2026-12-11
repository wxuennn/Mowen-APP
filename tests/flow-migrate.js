// Room code upgrade: a 6-character room is copied into a random 8-character room without anyone leaving;
// the partner follows through the "mig" field. Local keys (nickname, encryption key) move with it.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:780}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(2200);await p.evaluate("closeOv()");
const check=(n,ok)=>console.log((ok?'PASS ':'FAIL ')+n)||(ok||E.push('failed: '+n));
// 1. lead member (smaller uid) migrates
const r=await p.evaluate(async()=>{var o={};var pl={};pl[uid]={n:"A"};pl["~~partner"]={n:"B"};
await db.doc("couples/abc234").set({players:pl,coins:5,anniv:"2026-01-01"});
await db.doc("couples/abc234/chat/m1").set({t:"hi",f:uid});await db.doc("couples/abc234/album/p1").set({u:"x",d:"2026-01-02"});await db.doc("couples/abc234/qa/q1").set({a:1});
localStorage.setItem("kgnick_abc234","小可爱");localStorage.setItem("kgenc_abc234","KEY");
await enter("abc234");await migCheck();o.code=CODE;
var nd=await db.doc("couples/"+CODE).get(),od=await db.doc("couples/abc234").get();
o.coins=nd.data().coins;o.mig=od.data().mig;
o.chat=(await db.doc("couples/"+CODE+"/chat/m1").get()).exists;o.album=(await db.doc("couples/"+CODE+"/album/p1").get()).exists;o.qa=(await db.doc("couples/"+CODE+"/qa/q1").get()).exists;
o.nick=localStorage.getItem("kgnick_"+CODE);o.enc=localStorage.getItem("kgenc_"+CODE);o.uid=uid;return o});
check('migrated to 8 characters',r.code&&r.code.length==8&&r.code!="abc234");
check('main document copied',r.coins==5);check('old room points to the new one',r.mig==r.code);
check('sub-collections copied',r.chat&&r.album&&r.qa);check('nickname and encryption key moved',r.nick=="小可爱"&&r.enc=="KEY");
// 2. follower: waits, then follows when the old room carries "mig"
const r2=await p.evaluate(async()=>{var o={};var pl={};pl["000lead"]={n:"B"};pl[uid]={n:"A"};
await db.doc("couples/xyz789").set({players:pl,coins:1});await db.doc("couples/nw8chars").set({players:pl,coins:1});localStorage.setItem("kgnick_xyz789","N2");
await enter("xyz789");await migCheck();o.waited=CODE;
await db.doc("couples/xyz789").update({mig:"nw8chars"});await migCheck();o.after=CODE;o.nick=localStorage.getItem("kgnick_nw8chars");return o});
check('follower does not copy before the lead',r2.waited=="xyz789");check('follower switches to the new code',r2.after=="nw8chars"&&r2.nick=="N2");
// 3. joining with an old code that was upgraded lands in the new room
console.log('ERRS',JSON.stringify(E));await b.close();process.exit(E.length?1:0)})();
