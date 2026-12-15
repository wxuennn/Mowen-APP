/* ---- Costumes: bought at the stylist, worn on the map character (LK.ct is synced to the partner through presence) ---- */
var COS={
santa:{n:"圣诞帽",e:"🎅",cost:30,f:function(x,y,m,t){var hy=hyOf(y,m,t);poly(g,[[x-14,hy-8],[x+13,hy-9],[x+9,hy-34]],"#e8344a");blob(g,x,hy-8,17,5,"#fff");blob(g,x+9,hy-35,5,5,"#fff")}},
witch:{n:"魔法帽",e:"🧙",cost:40,f:function(x,y,m,t){var hy=hyOf(y,m,t);blob(g,x,hy-8,22,5,"#4a2a7a");poly(g,[[x-12,hy-9],[x+12,hy-9],[x+3,hy-42]],"#5a3a94");rr(g,x-12,hy-15,24,5,2,"#f1c54a");blob(g,x,hy-12,3,3,"#fff")}},
chef:{n:"厨师帽",e:"👨‍🍳",cost:25,f:function(x,y,m,t){var hy=hyOf(y,m,t);rr(g,x-13,hy-16,26,10,3,"#fff");blob(g,x-8,hy-24,9,9,"#fff");blob(g,x+8,hy-24,9,9,"#fff");blob(g,x,hy-28,10,9,"#fff")}},
bunny:{n:"兔耳",e:"🐰",cost:35,f:function(x,y,m,t){var hy=hyOf(y,m,t),w=Math.sin(t*3)*2;blob(g,x-8+w,hy-26,5,15,"#fff4f0");blob(g,x+8-w,hy-26,5,15,"#fff4f0");blob(g,x-8+w,hy-26,2.5,10,"#ffb3c7");blob(g,x+8-w,hy-26,2.5,10,"#ffb3c7")}},
halo:{n:"天使光环",e:"😇",cost:50,f:function(x,y,m,t){var hy=hyOf(y,m,t)+Math.sin(t*3)*2;g.strokeStyle="#ffd84a";g.lineWidth=4;g.shadowColor="#ffe98a";g.shadowBlur=10;g.beginPath();g.ellipse(x,hy-24,13,4,0,0,7);g.stroke();g.shadowBlur=0}},
cape:{n:"英雄披风",e:"🦸",cost:60,b:function(x,y,m,t){var sw=Math.sin(t*(m?11:2.4))*(m?5:2);poly(g,[[x-12,y-34],[x+12,y-34],[x+19+sw,y-4],[x-19+sw,y-4]],"#e8344a");poly(g,[[x-12,y-34],[x+12,y-34],[x+13+sw*.6,y-26],[x-13+sw*.6,y-26]],"#c01f38")}},
scarf:{n:"红围巾",e:"🧣",cost:25,f:function(x,y,m,t){var bob=bobOf(m,t);rr(g,x-11,y-30-bob,22,6,3,"#e8344a");g.fillStyle="rgba(255,255,255,.3)";g.fillRect(x-9,y-28-bob,18,1.2);rr(g,x+3,y-27-bob,6.5,15+Math.sin(t*3)*2,3,"#c01f38")}},
wings:{n:"天使翅膀",e:"🪽",cost:70,b:function(x,y,m,t){var f=Math.sin(t*(m?9:3))*3;for(var s=-1;s<=1;s+=2){g.fillStyle="#fff";g.strokeStyle="rgba(120,120,160,.35)";g.lineWidth=1.2;g.beginPath();g.moveTo(x+s*6,y-34);g.quadraticCurveTo(x+s*(34+f),y-52,x+s*(30+f),y-22);g.quadraticCurveTo(x+s*18,y-28,x+s*6,y-24);g.fill();g.stroke()}}}
};
function bobOf(m,t){return m?Math.abs(Math.sin(t*11))*4:Math.sin(t*2)*1.2}
function hyOf(y,m,t){return y-41-bobOf(m,t)}
var UMB=0;
function umbrella(x,y,m,t,k){var hy=hyOf(y,m,t),col=k&&k.g==1?"#ff7a9a":"#4f8fe0";g.strokeStyle="#6a4a3a";g.lineWidth=2;g.beginPath();g.moveTo(x+9,y-27);g.lineTo(x+4,hy-30);g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(x-30,hy-30);g.quadraticCurveTo(x,hy-62,x+30,hy-30);g.quadraticCurveTo(x+15,hy-36,x,hy-30);g.quadraticCurveTo(x-15,hy-36,x-30,hy-30);g.fill();g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=1.2;g.beginPath();g.moveTo(x,hy-30);g.lineTo(x,hy-52);g.moveTo(x,hy-30);g.lineTo(x-18,hy-44);g.moveTo(x,hy-30);g.lineTo(x+18,hy-44);g.stroke()}
function person(x,y,k,m,t,name){var c=k&&k.ct&&COS[k.ct];if(c&&c.b)c.b(x,y,m,t,k);person0(x,y,k,m,t,name);if(c&&c.f)c.f(x,y,m,t,k);if(UMB&&(k===LK||k===PL)&&!seatedK(k))umbrella(x,y,m,t,k)}
function csList(){return Object.keys(COS).map(function(id){var c=COS[id];return{n:c.n,e:c.e,cost:c.cost,cs:id}})}
function csAct(it){var own=MYAC.cos=MYAC.cos||{},id=it.cs;if(own[id]){LK.ct=LK.ct==id?"":id;persist();if(nr)nr.presence({lk:LK}).catch(function(){});toast(LK.ct?it.e+" 穿上了「"+it.n+"」，TA 也能看到":"脱下了「"+it.n+"」");return shop(curShop)}
if(S.coins<it.cost)return toast("金币不够啦");S.coins-=it.cost;own[id]=1;LK.ct=id;persist();if(nr)nr.presence({lk:LK}).catch(function(){});save(["coins","ac"]);snd("buy");qc("buy");addXP(2);pop("-"+it.cost+"🪙",innerWidth/2,innerHeight*.45);toast(it.e+" 买到了「"+it.n+"」，已经穿上啦");for(var z=0;z<4;z++)setTimeout(function(){fx(innerWidth*(.3+Math.random()*.4),innerHeight*.5)},z*120);shop(curShop)}
