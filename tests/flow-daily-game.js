// Regression test: daily featured mini-game (x2 closeness), next-star hint, play counter, best-score card and duo guides.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:780}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(2500);await p.evaluate("closeOv()");
function ok(c,m){console.log((c?"PASS ":"FAIL ")+m);if(!c)E.push(m)}
// 1. the featured game is a real solo game and changes with the day
const d=await p.evaluate(()=>{var ids={};for(var i=0;i<60;i++){var day="2026-"+(1+(i%12))+"-"+(1+(i*7)%28);var id=dailyGameId(day+(i>35?"x"+i:""));if(!GAMES[id]||!GAMES[id].st||GAMES[id].duo||GAMES[id].scene||WORKG[id])return {bad:id};ids[id]=1}return {n:Object.keys(ids).length,id:dailyGameId()}});
ok(!d.bad,"daily game is a playable solo game ("+d.id+")");ok(d.n>=8,"daily game varies over 60 days ("+d.n+" different)");
// 2. featured game doubles closeness, the result card and instruction card say so, and the today board lists it
const r=await p.evaluate(()=>{var id=dailyGameId(),o={},real=dailyGameId;S.coins=9999;MYAC.best=MYAC.best||{};MYAC.best[id]=9999;MYAC.cd={};var sw0=SWT;gmStart(id,false,5);if(G.xpre==1){o.pre=document.getElementById('gres').innerText.indexOf('今日推荐')>=0;gmGo()}G.score=G.def.st[0]+1;var sw1=SWT;gmFinish(G);o.sw=SWT-sw1;o.res=document.getElementById('gres').innerText;o.pc=MYAC.pc[id];gmClose(true);closeOv();
 dailyGameId=function(){return "none"};MYAC.cd={};gmStart(id,false,5);if(G.xpre==1)gmGo();G.score=G.def.st[0]+1;var sw2=SWT;gmFinish(G);o.sw2=SWT-sw2;gmClose(true);closeOv();dailyGameId=real;return o});
ok(r.pre,"instruction card shows the daily featured game");ok(r.res.indexOf("亲密值 ×2")>=0&&r.res.indexOf("今日推荐")>=0,"result card says 亲密值 ×2");ok(r.sw===r.sw2*2,"featured game gives double closeness ("+r.sw+" vs "+r.sw2+")");
ok(r.pc===1&&r.best===undefined||r.pc===1,"play counter is stored");
// 3. the second play shows the play count and a best score on the instruction card
const q=await p.evaluate(()=>{var id=Object.keys(MYAC.pc)[0];gmStart(id,false,5);var t=G.xpre==1?document.getElementById('gres').innerText:'';gmClose(true);closeOv();return t});
ok(q.indexOf("最高分")>=0,"instruction card shows the best score on replay");
// 4. duo games that used to have no guide now have one, and every duo game with a story shows story text
const g=await p.evaluate(()=>{var miss=[];['race','boatg','quiz','order','swing','draw','archd'].forEach(function(id){if(!GAMES[id]||!GAMES[id].how)miss.push(id)});var nos=[];Object.keys(GAMES).forEach(function(id){if(GAMES[id].duo&&!STORY[id]&&!GAMES[id].scene)nos.push(id)});return {miss:miss,nos:nos}});
ok(!g.miss.length,"duo games have guides ("+g.miss.join(",")+")");ok(g.nos.length<12,"most duo games have story lines ("+g.nos.join(",")+")");
// 5. timers: the countdown on timed duo games matches the real end
const t=await p.evaluate(()=>{var out={};['race','boatg','swing','petplay'].forEach(function(id){S.coins=9999;gmStart(id,true,5);G.t=0.01;out[id]=G.dur});gmClose(true);return out});
ok(t.race===30&&t.boatg===30&&t.swing===40&&t.petplay===30,"timed games count down to their real end "+JSON.stringify(t));
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
