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

/* ---- Reach the pet from anywhere: tap any pet on the map to stroke it and see a small status card (with a details button);
   the dock also has a pet button, so nobody has to walk to the pet house. ---- */
var PCH=null,PCT=0;
function petChip(p){var i=S.pets.indexOf(p);if(i<0)return;if(!PCH){PCH=document.createElement("div");PCH.style.cssText="position:fixed;left:12px;top:calc(176px + env(safe-area-inset-top,0px));z-index:30;background:rgba(255,250,243,.97);border-radius:18px;padding:8px 12px;box-shadow:0 6px 20px rgba(120,80,60,.22);font-size:13px;color:#6b4a3a;display:none;align-items:center;gap:10px;max-width:calc(100vw - 132px)";document.body.appendChild(PCH);PCH.onclick=function(){var k=+PCH.getAttribute("data-i");PCH.style.display="none";PVI=k;pet()}}
var T=PTY[p.t]||PTY.cat,m=pMood(p);PCH.setAttribute("data-i",i);PCH.innerHTML='<span style="font-size:24px">'+T.e+'</span><span><b>'+esc(p.n)+'</b> · '+(m>.66?"😊":m>.33?"🙂":"🥺")+'<br><small>⚡体力 '+Math.round(pEn(p)*100)+'% · 🍖饱腹 '+Math.round(hunger(p)*100)+'%</small></span><span style="background:#ffd9c8;border-radius:12px;padding:6px 10px;font-weight:bold">详情 ›</span>';PCH.style.display="flex";clearTimeout(PCT);PCT=setTimeout(function(){PCH.style.display="none"},5200)}
function petTapAt(w){if(!S.pets||PRAIN())return false;var hit=null;S.pets.forEach(function(p){if(hit)return;var o=p==S.pet&&p.md!="g"?PET:PW[p.id];if(p==S.pet&&p.md=="g")o=PET;if(o&&Math.hypot(w.x-o.x,w.y-(o.y-12))<34)hit=[p,o]});if(!hit)return false;var p=hit[0],o=hit[1];
if(p==S.pet)petStroke(p);else{var now=performance.now();if(now-(o.hp||0)>600){o.hp=now;o.b={e:hunger(p)<.2?"😿":"💗",t:now};if(hunger(p)>=.2){snd("pop");p.love=(p.love||0)+1;pTouch(p);o.sn=(o.sn||0)+1;if(o.sn%3==0)save(["pet"])}}}
petChip(p);return true}
if($("ptb"))$("ptb").onclick=function(){PVI=Math.max(0,S.pets.indexOf(S.pet));pet()};
