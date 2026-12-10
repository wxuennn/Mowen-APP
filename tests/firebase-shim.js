const {chromium}=require('playwright');const fs=require('fs'),http=require('http');
const REPO=require('path').resolve(__dirname,'..'),out='./';
const mock=fs.readFileSync(REPO+'/tests/mock-claude-runtime.js','utf8');
const stub=`(function(){var fake={};new Function("window",${JSON.stringify(mock)})(fake);var dbp;fake.claude.use("db").then(function(d){dbp=d});
var pres={};var t0=Date.now();
window.firebase={initializeApp:function(){},
 auth:Object.assign(function(){return{onAuthStateChanged:function(cb){window.__authcb=cb;setTimeout(function(){cb(window.__autoLogin!==false?{uid:"gu1",displayName:"G"}:null)},50)},currentUser:{uid:"gu1"},signOut:function(){window.__so=1;return Promise.resolve()},signInWithPopup:function(){setTimeout(function(){window.__authcb({uid:"gu1",displayName:"G"})},30);return Promise.resolve()}}},{GoogleAuthProvider:function(){}}),
 firestore:function(){return{settings:function(){},collection:function(p){return dbp.collection(p)},doc:function(p){return dbp.doc(p)}}},
 database:Object.assign(function(){return{ref:function(path){var r={child:function(k){return {set:function(o){pres[k]=o;return Promise.resolve()},remove:function(){delete pres[k];return Promise.resolve()},onDisconnect:function(){return{remove:function(){}}}}},on:function(ev,cb){if(path.indexOf("serverTime")>=0){cb({val:function(){return 0}});return}var f=function(){var o=Object.assign({},pres);if(window.__partner)o.p2=Object.assign({},window.__partner,{_t:Date.now()});cb({val:function(){return JSON.parse(JSON.stringify(o))}})};f();setInterval(f,200)},off:function(){}};return r}}},{ServerValue:{TIMESTAMP:1}})};window.__pres=pres})();`;
const srv=http.createServer((q,r)=>{const f=q.url.split('?')[0];const p=f=='/'?'/index.html':f;try{r.setHeader('content-type',p.endsWith('.html')?'text/html':'text/plain');r.end(fs.readFileSync(REPO+p))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='warning'||m.type()=='error')errs.push('c:'+m.text().slice(0,120))});
await p.route(/gstatic\.com/,r=>r.fulfill({contentType:'text/javascript',body:stub}));
await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);
console.log('uid',await p.evaluate("uid"),'mode',await p.evaluate("ovMode"));
await p.evaluate("LK={n:'小茉',g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0};persist()");
await p.evaluate("enter('ABC234')");await p.waitForTimeout(2500);
console.log('CODE',await p.evaluate("CODE"),'nr?',await p.evaluate("!!nr"));
await p.evaluate("window.__partner={x:400,y:500,m:0,s:'w',st:'在田里🌱',lk:{n:'阿温',g:0,sk:2,hs:1,hc:1,oc:0,ac:0,os:0,ey:0}}");await p.waitForTimeout(1500);
await p.evaluate("S.coins+=7;save(['coins']);MYJB={s:'cafe',i:0,t:Date.now(),ms:20000,g:20,n:'美式咖啡'};save(['jb']);updAct()");await p.waitForTimeout(700);
console.log('partner seen:',await p.evaluate("!!partner&&partner.st"),'pres keys',await p.evaluate("Object.keys(window.__pres).join(',')"));
console.log('pres me x:',await p.evaluate("JSON.stringify(window.__pres.gu1&&{x:window.__pres.gu1.x,st:window.__pres.gu1.st,lk:!!window.__pres.gu1.lk})"));
await p.screenshot({path:out+'shim_game.png'});
await p.evaluate("gear()");await p.waitForTimeout(300);console.log('has so button:',await p.evaluate("!!document.getElementById('so')"));
await p.click('#so');await p.waitForTimeout(500);
console.log('ERRS',JSON.stringify(errs.slice(0,6)));await b.close();srv.close()})();
