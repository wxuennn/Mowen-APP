/* ---- Pet care: stamina, mood and memory of the two parents.
   Stamina drains while the pet follows / wanders / plays and refills while it rests at home; at zero it goes home by itself.
   Mood drops when nobody strokes, feeds or plays with it. Every touch also raises its bond with that parent. ---- */
var EN_R={h:.30,f:-.10,r:-.08,g:-.18};
function pEn(p){var n=Date.now();if(p.en==null){p.en=1;p.enT=n}return Math.max(0,Math.min(1,p.en+(EN_R[p.md||"f"]||0)*(n-p.enT)/36e5))}
function pSnap(p){p.en=pEn(p);p.enT=Date.now()}
function pMood(p){var n=Date.now();if(p.lp==null)p.lp=n;return Math.max(0,Math.min(1,1-(n-p.lp)/(30*36e5)))}
function pTouch(p){if(!p)return;p.lp=Date.now();p.bd=p.bd||{};if(typeof uid!="undefined"&&uid)p.bd[uid]=(p.bd[uid]||0)+1}
function pNm(k){return(typeof uid!="undefined"&&k==uid)?(LK.n||"我"):((S.players&&S.players[k]&&S.players[k].n)||"TA")}
function petCareHtml(p){var e=Math.round(pEn(p)*100),m=pMood(p),face=m>.66?"😊 很开心":m>.33?"🙂 还行":"🥺 想和你们玩",bd=p.bd||{},ks=Object.keys(bd).sort(function(a,b){return bd[b]-bd[a]}),
mem=ks.length?ks.slice(0,2).map(function(k){return esc(pNm(k))+" ♥"+bd[k]}).join(" · "):"还不认识你们，多摸摸它吧";
return'<div class="card2" style="padding:6px 10px;margin-top:4px">体力 '+e+'%<div class="barbg"><div style="width:'+e+'%"></div></div><div class="sub" style="margin:2px 0 0">跟着、闲逛、玩耍会消耗体力；关在屋里休息会恢复</div></div><div class="card2" style="padding:6px 10px;margin-top:4px">心情 '+face+'<div class="barbg"><div style="width:'+Math.round(m*100)+'%"></div></div><div class="sub" style="margin:2px 0 0">摸摸它、喂它、陪它玩，心情才会好</div></div><div class="card2" style="padding:6px 10px;margin-top:4px">🧡 它记得的人：'+mem+'</div>'}
var _ps1=petStroke;petStroke=function(p){var r=_ps1(p);if(r)pTouch(p||S.pet);return r};
var _pc1=petCall;petCall=function(i){var p=S.pets[i];if(p)pSnap(p);if(S.pet)pSnap(S.pet);if(p)pTouch(p);return _pc1(i)};
var _pa1=petAct;petAct=function(v){var a=v.split(":"),p=S.pets&&S.pets[PVI];if(p){if(a[0]=="md")pSnap(p);if(a[0]=="feed"||a[0]=="gift")pTouch(p);if(a[0]=="play"){if(pEn(p)<.1)return toast(p.n+" 太累了，让它先回屋休息吧 💤");pTouch(p)}}return _pa1(v)};
var _pk=0,_pt1=petsTick;petsTick=function(dt){_pt1(dt);if(sc!="w"||!S.pets)return;_pk+=dt;if(_pk<2)return;_pk=0;var now=performance.now();
S.pets.forEach(function(p){if(p.md!="h"&&pEn(p)<=.01){pSnap(p);p.md="h";if(p==S.pet){PET.ax=null;PET.tx=null}toast("💤 "+p.n+" 累啦，自己回小屋休息了");save(["pet"]);return}
var low=pMood(p)<.3,w=p==S.pet?PET:PW[p.id];if(!w)return;
if(low&&(!w.b||now-w.b.t>9000)&&Math.random()<.25)w.b={e:"🥺",t:now};
if(p!=S.pet&&p.md=="r"&&w.m!==undefined&&typeof uid!="undefined"&&(p.bd||{})[uid]>=3&&(!w.gc||now>w.gc)&&Math.hypot(P.x-w.x,P.y-w.y)<240){w.gc=now+70000;w.tx=P.x+(Math.random()-.5)*50;w.ty=P.y+26;w.wt=0;w.b={e:"💗",t:now}}})};
