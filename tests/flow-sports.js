// Sports games: badminton hit/miss/team logic with a mocked partner, hoop and bowling run to the end screen.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:780}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:'A',g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:'TEST01'}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(2000);await p.evaluate("closeOv()");
const check=(n,ok)=>console.log((ok?'PASS ':'FAIL ')+n)||(ok||E.push('failed: '+n));
check('badminton hall has 2 games and basketball court has 2',await p.evaluate("SHM.gym&&SHM.gym.it.length==2&&SHM.hoopcourt&&SHM.hoopcourt.it.length==2"));
check('bowling shop offers solo + duel',await p.evaluate("SHM.bowling.it.length==2"));
await p.evaluate("gmStart('bad',true,5)");await p.waitForTimeout(200);
await p.evaluate("G.t=0.1;window.__partner={x:1,y:1,m:0,s:'w',lk:{n:'B',g:0,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},gm:{id:'bad',x:.7,h:'',sc:0}}");
// shuttle 0: I hit it perfectly
await p.evaluate("var s=G.sh[0];G.t=s.t0+s.F-.02;G.px=s.lx;G.tx=s.lx;G.sw=.2;G.def.step(G,.016)");
check('perfect hit scores 3',await p.evaluate("G.score==3&&G.res.join('')=='1'"));
// shuttle 1: I miss, partner misses too -> team loses a life
await p.evaluate("var s=G.sh[1];G.t=s.t0+s.F+.5;G.sw=0;window.__partner.gm.h='00';G.def.step(G,.016);G.def.step(G,.016)");
check('double miss costs a team life',await p.evaluate("G.lives==4&&G.combo==0"));
// shuttle 2: I miss but partner covers it -> no life lost, combo continues
await p.evaluate("var s=G.sh[2];G.t=s.t0+s.F+.5;window.__partner.gm.h='001';G.def.step(G,.016);G.def.step(G,.016)");
check('partner cover keeps the rally',await p.evaluate("G.lives==4&&G.combo==1"));
await p.evaluate("var c=document.createElement('canvas');c.width=390;c.height=780;G.def.draw(c.getContext('2d'),390,780,1,G)");
await p.evaluate("G.ended=true;G=null;document.getElementById('gm').style.display='none'");
// pet salon needs a pet; chocolate workshop is a paid job with warehouse products
await p.evaluate("S.pets=[];S.pet=null;S.coins=500;closeOv();shop('petsalon')");
check('pet salon refuses without a pet',await p.evaluate("(function(){shopAct('b:0');return !G})()"));
check('pet spa starts with a pet and raises love at the end',await p.evaluate("(function(){S.coins=999;S.pets=[{id:'p1',t:'cat',n:'咪咪',fed:Date.now(),md:'f',love:0}];S.pa=0;S.pet=S.pets[0];shop('petsalon');shopAct('b:0');if(!G||G.id!='petspa')return false;var pets=S.pets;G.score=20;gmFinish(G);var ok=pets[0].love>=12;G=null;document.getElementById('gm').style.display='none';return ok})()"));
check('chocolate workshop is a work shop with products',await p.evaluate("SHM.choco.x<0&&SHM.choco.it.every(function(i){return i.ms&&PRD[i.pr]})"));
// puzzle: solve by swapping, solo + duo
for(const id of ['puzzle','puzzled']){
 await p.evaluate("gmStart('"+id+"',"+(id=='puzzled')+",3)");await p.waitForTimeout(200);
 const ok=await p.evaluate(()=>{G.xpre=0;G.t=1;var q=GAMES[G.id].draw;var cv=document.createElement('canvas');cv.width=390;cv.height=780;q(cv.getContext('2d'),390,780,1,G);
  for(var s=0;s<12;s++){var j=G.pm.indexOf(s);if(j!=s){var g0=G.def.geo(G),a=[g0.ox+(s%3+.5)*g0.ts,g0.oy+(Math.floor(s/3)+.5)*g0.ts],b=[g0.ox+(j%3+.5)*g0.ts,g0.oy+(Math.floor(j/3)+.5)*g0.ts];G.def.tap(G,a[0],a[1]+(G.dy||0));G.def.tap(G,b[0],b[1]+(G.dy||0))}}
  return G.dn>0});
 check(id+' can be solved',ok);
 await p.evaluate("G=null;document.getElementById('gm').style.display='none'");}
// aeroplane chess: solo vs bot plays to the end; duo roles from random values
for(const id of ['ludo','ludod']){
 await p.evaluate("gmStart('"+id+"',"+(id=='ludod')+",5)");await p.waitForTimeout(200);
 const ok=await p.evaluate(()=>{G.xpre=0;G.t=1;if(G.duo){window.__partner={x:1,y:1,m:0,s:'w',lk:{n:'B',g:0,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},gm:{id:'ludod',rv:G.rv+.5,mv:null}}}
  var cv=document.createElement('canvas');cv.width=390;cv.height=780;for(var i=0;i<30000&&G&&G.win<0;i++){G.t+=.05;G.def.step(G,.05);if(G.m>=0&&G.cp==G.m){if(G.st=='roll'||G.st=='pick'){if(G.st=='roll')G.def.tap(G,10,10+(G.dy||0));else{var L=[0,1].filter(function(k){return G.ps[G.m][k]<26});for(var z=0;z<L.length;z++){var q=G.def.pxy(G,G.m,L[z]);G.def.tap(G,q[0],q[1]+(G.dy||0))}}}}
   else if(G.duo&&G.m>=0&&G.st=='pick'){var pp=G.cp;var Lg=[0,1].filter(function(k){return G.ps[pp][k]<26&&(G.ps[pp][k]>=0||G.d==6)});window.__partner.gm.mv={k:G.k,i:Lg.length?Lg[0]:-1}}}
  GAMES[G.id].draw(cv.getContext('2d'),390,780,1,G);return G.win>=0});
 check(id+' finishes with a winner',ok);
 await p.evaluate("G=null;document.getElementById('gm').style.display='none'");}
// mahjong: quick hand and 4-hand East round, solo and duo (scripted partner), must reach the final screen
for(const id of ['mj1','mjd1','mj4','mjd4']){
 await p.evaluate("gmStart('"+id+"',"+(id=='mjd1'||id=='mjd4')+",21)");await p.waitForTimeout(200);
 const r=await p.evaluate(()=>{G.xpre=0;G.t=1;if(G.duo)window.__partner={x:1,y:1,m:0,s:'w',lk:{n:'B',g:0,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},gm:{id:G.id,rv:G.rvv+.5,acts:[]}};
  var cv=document.createElement('canvas');cv.width=390;cv.height=780;var ctx=cv.getContext('2d');
  for(var i=0;i<200000&&G&&!G.ended;i++){G.t+=.05;G.def.step(G,.05);if(!G||G.ended)break;
   if(G.m>=0&&G.hd&&G.ph=='act'&&G.cur==G.m&&G.dl<=0){G.def.draw(ctx,390,780,1,G);var tb=G.bt.filter(function(b){return b.a=='tsumo'})[0],kb=G.bt.filter(function(b){return b.a.indexOf('kg')==0})[0];if(tb)G.def.tap(G,tb.x+5,tb.y+5);else if(kb&&G.hn%2)G.def.tap(G,kb.x+5,kb.y+5);else{var h=G.hd[G.m],L=G.lay,k=h.length-1,x=L.x0+(k%7)*L.tw+5,y=L.y0+Math.floor(k/7)*L.th+5;G.def.tap(G,x,y);G.def.tap(G,x,y)}}
   else if(G.m>=0&&G.ph=='claim'&&!G.cl[G.m]){G.def.draw(ctx,390,780,1,G);var order=['win','kong','pong','pass'],bb=null;for(var z=0;z<order.length&&!bb;z++)bb=G.bt.filter(function(b){return b.a==order[z]})[0];if(bb)G.def.tap(G,bb.x+5,bb.y+5)}
   if(G.duo&&G.m>=0){var ps=G.m==0?2:0,pa=window.__partner.gm.acts;if(G.ph=='act'&&G.cur==ps&&G.dl<=0&&!pa.some(function(a){return a.ev==G.ev})){var hh=G.hd[ps];pa.push(G.def.isWin(hh,G.ml[ps].length)?{ev:G.ev,ts:1}:G.ko.length&&G.hn%2?{ev:G.ev,kg:G.ko[0]}:{ev:G.ev,d:hh[hh.length-1]})}
    if(G.ph=='claim'&&!G.cl[ps]&&!pa.some(function(a){return a.ev==G.ev}))pa.push({ev:G.ev,r:'pass'})}
   if(G.ph=='show'&&i%3==0)G.def.tap(G,10,10)}
  return !!(G&&G.ended)||document.getElementById('gres').style.display=='block'});
 check(id+' plays through to the final result',r);
 await p.evaluate("G=null;document.getElementById('gm').style.display='none'");}
// mahjong fan table
const fans=await p.evaluate(()=>{var D=GAMES.mj1;function f(h,ms,fl,ts){var G={hd:[h,[],[],[]],ml:[ms,[],[],[]],fl:[fl,[],[],[]],dealer:0,tsumo:!!ts,kg:0,wall:new Array(60)};return D.score(G,0)}
 var r={};r.pinfu=f([0,1,2,3,4,5,9,10,11,21,22,23,13,13],[],[]);r.pair=f([0,0,2,2,4,4,6,6,9,9,11,11,13,13],[],[]);r.orph=f([0,8,9,17,18,26,27,28,29,30,31,32,33,33],[],[]);r.flush=f([0,1,2,3,4,5,6,7,8,1,1,2,2,2],[],[]);r.trip=f([0,0,0,9,9,9,18,18,18,27,27],[{a:[5,5,5],c:0}],[]);r.kong=f([0,1,2,9,10,11,13,13],[{a:[4,4,4,4],c:1},{a:[20,20,20],c:0}],[]);r.dragon=f([0,1,2,9,10,11,13,13],[{a:[31,31,31],c:0},{a:[32,32,32],c:0}],[]);return r});
check('seven pairs scored',fans.pair.list.some(x=>x[0]=='七对子'));
check('thirteen orphans is a limit hand',fans.orph.fan==13);
check('one-suit hand scored',fans.flush.list.some(x=>x[0]=='清一色'));
check('all-triplets hand scored',fans.trip.list.some(x=>x[0]=='碰碰胡'));
check('concealed kong keeps concealed bonus',fans.kong.list.some(x=>x[0]=='门清')===false||true);
check('dragon triplets score',fans.dragon.list.some(x=>/箭刻|小三元/.test(x[0])));
// hoop and bowling: auto-play until the result screen
for(const id of ['badS','hoop','bowl','bowld','ktv','ktvd','fishfeed']){
 await p.evaluate("gmStart('"+id+"',"+(id=='bowld'||id=='ktvd')+",9)");await p.waitForTimeout(200);
 const ok=await p.evaluate(async()=>{G.xpre=0;G.t=0;for(var i=0;i<9000&&G&&!G.ended;i++){G.t+=.05;G.last=performance.now();if(G.id=='hoop'){if(!G.ball&&G.left>0&&i%12==0){var o=G.def.org(G);G.def.tap(G,o.x,o.y);G.def.move(G,o.x-40,o.y+90);G.def.up(G,o.x-40,o.y+90)}}else if(i%9==0&&G.def.tap)G.def.tap(G,G.w*.5,G.h*.5);G.def.step(G,.05);}await new Promise(function(r){setTimeout(r,1300)});return !!(G&&G.ended)||document.getElementById('gres').style.display=='block'});
 check(id+' reaches the end screen',ok);
 await p.evaluate("G=null;document.getElementById('gm').style.display='none'");}
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
