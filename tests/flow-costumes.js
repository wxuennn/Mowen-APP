// Costumes are bought at the boutique, worn on the character, and keepsake photos are saved after films.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:780}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:'A',g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:'TEST01'}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(1800);await p.evaluate("closeOv()");
const check=(n,ok)=>console.log((ok?'PASS ':'FAIL ')+n)||(ok||E.push('failed: '+n));
check('boutique sells costumes',await p.evaluate("SHM.boutique.it.filter(function(i){return i.cs}).length>=8"));
await p.evaluate("S.coins=500;shop('boutique');var i=SHM.boutique.it.findIndex(function(x){return x.cs=='santa'});shopAct('b:'+i)");
check('buying wears the costume and spends coins',await p.evaluate("LK.ct=='santa'&&S.coins==470&&MYAC.cos.santa==1"));
await p.evaluate("var i=SHM.boutique.it.findIndex(function(x){return x.cs=='santa'});shopAct('b:'+i)");
check('tapping again takes it off',await p.evaluate("LK.ct==''"));
check('every costume draws without errors',await p.evaluate("(function(){var c=document.createElement('canvas');c.width=200;c.height=200;var og=g;g=c.getContext('2d');try{Object.keys(COS).forEach(function(id){person(100,150,Object.assign({},LK,{ct:id}),0,1,'')});return true}catch(e){return false}finally{g=og}})()"));
await p.evaluate("window.__ph=[];ref.collection=function(){return{add:function(d){window.__ph.push(d);return Promise.resolve({})}}}");
await p.evaluate("gmStart('film3',false,5)");await p.waitForTimeout(300);await p.evaluate("G.xpre&&gmGo();G.t=28");await p.waitForTimeout(600);await p.evaluate("G.t=60");await p.waitForTimeout(1200);
check('a finished film saves a polaroid to the album',await p.evaluate("window.__ph.length==1&&window.__ph[0].u.indexOf('data:image/jpeg')==0"));
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
