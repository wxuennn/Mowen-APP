// Warehouse + dock orders: harvest fills the warehouse (no coins), capacity blocks harvesting,
// orders pay coins, discarding removes goods without paying, and games never add coins.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:430,height:860}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(1800);await p.evaluate("closeOv()");
const r=await p.evaluate(()=>{var o=[],ck=function(n,v){o.push((v?"PASS ":"FAIL ")+n)};
var c0=S.coins;S.plots[0]={c:"carrot",t:1,w:0};var n=harvest(0);ck("harvest goes to warehouse, no coins",n>=1&&MYWH.carrot>=1&&S.coins==c0);
MYWH={};whAdd("padi",whCap());S.plots[1]={c:"carrot",t:1,w:0};ck("full warehouse blocks harvest",harvest(1)==-1&&S.plots[1].c=="carrot");
MYWH={};ordEnsure();ck("3 orders exist",MYOD.l.filter(Boolean).length==3);
var sl=SA.map(function(a){a.ph="moor";return a});MYOD.l[0].want={carrot:2};MYOD.l[0].pay=50;MYWH={carrot:3};var c1=S.coins;woAct("go:0");
ck("order pays and consumes goods",S.coins==c1+50&&MYWH.carrot==1&&SA[0].ph=="load"&&MYOD.l[0]==null);
whQ.carrot=1;woAct("dd:carrot");var c2=S.coins;woAct("dd:carrot");ck("discard removes goods, no coins",!MYWH.carrot&&S.coins==c2);
var a=whCap();var lv=LVL();XPT+=2000;ck("capacity grows with level",whCap()>a);
MYAC.lvc=LVL();var c3=S.coins;MYAC.cd={};var G0={id:"x",def:{fin:function(){return{title:"t",lines:[],coins:40,sweet:0}},again:0},score:0,duo:false,ended:false};G=G0;G.w=100;G.h=100;try{gmFinish()}catch(e){}ck("game gives no coins",S.coins==c3);
var c4=S.coins;MYAC.cd={};G={id:"latte",def:{fin:function(){return{title:"t",lines:[],coins:40,sweet:0}},again:0},score:0,duo:false,ended:false,w:100,h:100};try{gmFinish()}catch(e){}ck("shop-work game still pays coins",S.coins>c4);
var sw0=MYSW,x0=MYXP;MYAC.cd={};G={id:"y1",def:{fin:function(){return{title:"t",lines:[],sweet:4,xp:2}},again:0},score:0,duo:true,ended:false,w:100,h:100};try{gmFinish()}catch(e){}var dsw=MYSW-sw0,dxp=MYXP-x0;MYAC.cd={};sw0=MYSW;x0=MYXP;G={id:"y2",def:{fin:function(){return{title:"t",lines:[],sweet:4,xp:2}},again:0},score:0,duo:false,ended:false,w:100,h:100};try{gmFinish()}catch(e){}ck("duo games give double closeness and xp",dsw==(MYSW-sw0)*2&&dxp>=(MYXP-x0)*2);
var seen={};for(var i=0;i<30;i++){var og=ordGen(i%3);seen[JSON.stringify(og.want)]=1}ck("orders vary",Object.keys(seen).length>8);
return o});r.forEach(x=>console.log(x));if(r.some(x=>x.startsWith("FAIL")))E.push("orders");
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
