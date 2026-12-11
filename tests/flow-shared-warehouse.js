// Warehouse and orders are shared by the couple: legacy per-person data is merged once, shared fields win afterwards.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:780}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:'A',g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:'TEST01'}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(2500);await p.evaluate("closeOv()");
const check=(n,ok)=>console.log((ok?'PASS ':'FAIL ')+n)||(ok||E.push('failed: '+n));
const run=(d,expr)=>p.evaluate(([x,e])=>{var o={};for(var k in x)o[k.replace('UID',uid)]=x[k];onSnap.mg=0;onSnap({exists:true,metadata:{hasPendingWrites:false},data:function(){return JSON.parse(JSON.stringify(o))}});return eval(e)},[d,expr]);
check('legacy warehouses are merged',await run({wh_UID:{wheat:2},wh_other:{wheat:3,corn:1}},"(MYWH.wheat||0)==5&&(MYWH.corn||0)==1"));
check('shared warehouse overrides',await run({wh2:{wheat:1}},"MYWH.wheat==1&&!MYWH.corn"));
check('shared orders are adopted',await run({od2:{n:7,l:[null,null,null],rf:[0,0,0]}},"MYOD.n>=7"));
check('save writes shared keys',await p.evaluate("(function(){var src=save.toString();return src.indexOf('wh2')>0&&src.indexOf('od2')>0})()"));
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
