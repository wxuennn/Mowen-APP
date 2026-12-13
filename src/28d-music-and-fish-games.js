/* ---- KTV rhythm duet (solo or duo team) and aquarium fish feeding ---- */
(function(){
function lerp(a,b,k){return a+(b-a)*k}
var LY=["♪","♫","♬","❤"],LC=["#ff7a9a","#ffb347","#6fc8e8","#b79af0"];
var KL="今晚的月亮很温柔，风把我们的歌吹向远方，不管天会不会亮，都想和你一直唱下去。";
function mkKtv(duo){return{n:duo?"KTV 对唱":"KTV 独唱",e:"🎤",again:duo?0:1,st:[160,300],
how:["音符条会从右往左飘过来，条越高代表音越高","用手指上下拖动，让话筒跟着音符条的高度走","跟上了会得分、观众越来越嗨；跑调太久观众会冷场，冷场到底这首歌就结束了"],
init:function(G){G.nt=[];var t=2,y=.5;for(var i=0;i<46;i++){var d=.7+G.rnd()*.7;y=Math.max(.08,Math.min(.92,y+(G.rnd()-.5)*(.42+i/46*.25)));G.nt.push({t:t,d:d,y:y,c:KL[i%KL.length]});t+=d+.12+G.rnd()*.12}G.dur=t+1;G.acc=0;G.cb=0;G.bc=0;G.mood=1;G.fy=G.h*.45;G.my=G.h*.45;G.on=0},
tap:function(G,x,y){G.fy=y},move:function(G,x,y){G.fy=y},
rng:function(G){return{a:128,b:G.h*.66}},
step:function(G,dt){if(G.t<0)return;var r=GAMES[G.id].rng(G);G.my+=(Math.max(r.a,Math.min(r.b,G.fy))-G.my)*Math.min(1,dt*14);var cur=null;for(var i=0;i<G.nt.length;i++){var n=G.nt[i];if(G.t>=n.t&&G.t<=n.t+n.d){cur=n;break}}G.cur=cur;G.on=0;if(cur){var ty=r.a+(1-cur.y)*(r.b-r.a),dy=Math.abs(G.my-ty),band=Math.max(22,44-G.t*.25);if(dy<band*.45){G.on=2;G.acc+=dt*12;G.cb+=dt;G.mood=Math.min(1,G.mood+dt*.18)}else if(dy<band){G.on=1;G.acc+=dt*7;G.cb+=dt;G.mood=Math.min(1,G.mood+dt*.08)}else{G.cb=0;G.mood-=dt*.16}G.bc=Math.max(G.bc,G.cb)}else G.mood=Math.min(1,G.mood+dt*.05);var ns=Math.floor(G.acc);if(ns>G.score)G.score=ns;if(G.mood<=0&&!G.fe){G.fe=1;G.pops.push({t:G.t,x:G.w/2,y:G.h*.4,s:"观众走神了…"});setTimeout(function(){if(G&&!G.ended)gmFinish(G)},900)}if(G.t>G.dur&&!G.fe){G.fe=1;gmFinish(G)}},
draw:function(c,w,h,t,G){dsky(c,w,h,[30,14,60],[112,36,110]);var i,r=GAMES[G.id].rng(G),mx=w*.26,SP=170;
for(i=0;i<5;i++){var a=t*.6+i*1.3;c.fillStyle="hsla("+((i*70+t*30)%360)+",90%,65%,"+(.1+.1*(G.on?1:0))+")";c.beginPath();c.moveTo(w*(.1+i*.2),0);c.lineTo(w*(.1+i*.2)+Math.sin(a)*100-46,h*.74);c.lineTo(w*(.1+i*.2)+Math.sin(a)*100+46,h*.74);c.closePath();c.fill()}
rr(c,0,h*.72,w,h*.28,0,"#1a0f2e");c.fillStyle="rgba(255,255,255,.06)";c.fillRect(0,h*.72,w,3);
/* staff lines */
c.strokeStyle="rgba(255,255,255,.12)";c.lineWidth=1;for(i=0;i<=5;i++){var yy=r.a+(r.b-r.a)*i/5;c.beginPath();c.moveTo(0,yy);c.lineTo(w,yy);c.stroke()}
c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=2;c.beginPath();c.moveTo(mx,r.a-18);c.lineTo(mx,r.b+18);c.stroke();
/* note bars */
G.nt.forEach(function(n){var x1=mx+(n.t-G.t)*SP,x2=x1+n.d*SP;if(x2<-20||x1>w+20)return;var y=r.a+(1-n.y)*(r.b-r.a),act=G.cur===n;var gr=c.createLinearGradient(x1,0,x2,0);gr.addColorStop(0,act&&G.on?"#ffe27a":"#ff8fc0");gr.addColorStop(1,act&&G.on?"#ffb347":"#b79af0");c.shadowColor=act&&G.on?"#ffe27a":"transparent";c.shadowBlur=act&&G.on?18:0;rr(c,x1,y-15,Math.max(24,x2-x1),30,15,gr);c.shadowBlur=0;c.fillStyle="rgba(255,255,255,.55)";rr(c,x1+4,y-11,Math.max(16,x2-x1-8),6,3,"rgba(255,255,255,.5)");c.fillStyle="#fff";c.font="bold 15px sans-serif";c.textAlign="left";c.fillText(n.c,x1+10,y+6)});
/* the microphone */
c.shadowColor=G.on?"#fff6a8":"transparent";c.shadowBlur=G.on?22:0;blob(c,mx,G.my,20,20,G.on==2?"#fff6a8":G.on?"#ffd0e0":"#e8e0f0");c.shadowBlur=0;c.font="24px serif";c.textAlign="center";c.fillText("🎤",mx,G.my+9);if(G.on)for(i=0;i<3;i++){var rp=((t*1.4+i/3)%1);c.strokeStyle="rgba(255,255,255,"+(.5-rp*.5)+")";c.lineWidth=2;c.beginPath();c.arc(mx,G.my,22+rp*26,0,7);c.stroke()}
/* audience */
for(i=0;i<12;i++){var ax=(i+.5)*w/12,ay=h*.9+(i%2)*6,hop=G.mood>.45?Math.abs(Math.sin(t*5+i))*7*(G.on?1.3:.5):0;blob(c,ax,ay-hop,17,15,"#2a1c44");if(G.mood>.2){c.strokeStyle=["#ff7a9a","#ffd36e","#6fc8e8","#b79af0"][i%4];c.lineWidth=3;c.beginPath();c.moveTo(ax+10,ay-hop);c.lineTo(ax+16+Math.sin(t*6+i)*5,ay-hop-26);c.stroke();blob(c,ax+16+Math.sin(t*6+i)*5,ay-hop-27,3,3,c.strokeStyle)}}
/* mood meter */
rr(c,w*.18,h*.8,w*.64,12,6,"rgba(255,255,255,.18)");rr(c,w*.18,h*.8,Math.max(6,w*.64*Math.max(0,G.mood)),12,6,G.mood>.5?"#7be39a":G.mood>.25?"#ffd36e":"#ff6a6a");c.fillStyle="#fff";c.font="bold 11px sans-serif";c.textAlign="center";c.fillText("观众热情",w/2,h*.8-5);
var pg=duo?pgm():null,ps=pg?pg.sc||0:0;ghud(c,G,duo?"我 "+G.score+" · TA "+ps:"分数 "+G.score,"连续在调 "+Math.floor(G.cb)+"s")},
fin:function(G){if(duo){var p=pgm(),ps=p?p.sc||0:0;return{title:"🎤 对唱结束",lines:["队伍总分 "+(G.score+ps)+"（你 "+G.score+" · TA "+ps+"）","最长连续在调 "+Math.floor(G.bc)+" 秒"],coins:Math.min(48,Math.round((G.score+ps)/6))+8,sweet:6,xp:3}}return{title:G.mood<=0?"🎤 观众走神了":"🎤 唱完啦",lines:["总分 "+G.score+" · 最长连续在调 "+Math.floor(G.bc)+" 秒"],coins:Math.min(60,Math.round(G.score/5)),sweet:0,xp:2}}}}
GAMES.ktv=mkKtv(0);GAMES.ktvd=mkKtv(1);
/* ===== aquarium: tap to drop fish food, fish swim up and eat it ===== */
function drawFish(c,f,t,mouth){var k=f.gold?"gold":f.k,s=k=="🐡"?1.05:k=="🐬"?1.35:k=="gold"?1.25:1,dir=f.v>0?1:-1,wag=Math.sin(t*9+f.ph)*(mouth?.3:.18);c.save();c.translate(f.x,f.y);c.scale(dir*s,s);var body,fin,stripe=null;
if(k=="🐠"){body=["#ffb04a","#ff7a1a"];fin="#ff6a10";stripe="#fff"}else if(k=="🐟"){body=["#7fc4ff","#2f7fe0"];fin="#1f4fb0";stripe="#ffe45a"}else if(k=="🐡"){body=["#ffe08a","#e9b84a"];fin="#d9a83a"}else if(k=="🐬"){body=["#ff9fb8","#e0608a"];fin="#c94a78"}else{body=["#ffe27a","#f0a820"];fin="#e89a10";c.shadowColor="#ffd36e";c.shadowBlur=16}
c.fillStyle=fin;c.beginPath();c.moveTo(-18,0);c.quadraticCurveTo(-34,-14+wag*40,-38,-10+wag*30);c.quadraticCurveTo(-30,0,-38,10+wag*30);c.quadraticCurveTo(-34,14+wag*40,-18,0);c.fill();
c.beginPath();c.moveTo(-6,-12);c.quadraticCurveTo(2,-26,12,-12);c.fill();c.beginPath();c.moveTo(-2,10);c.quadraticCurveTo(0,20,8,10);c.fill();
var g=c.createRadialGradient(4,-6,2,0,0,24);g.addColorStop(0,body[0]);g.addColorStop(1,body[1]);c.fillStyle=g;c.beginPath();c.ellipse(0,0,k=="🐡"?19:22,k=="🐡"?16:13,0,0,7);c.fill();
if(stripe){c.fillStyle=stripe;c.fillRect(-7,-12,4,24);c.fillRect(7,-10,3,20)}
if(k=="🐡"){c.fillStyle="#b8862a";for(var q=0;q<7;q++){var an=-2.7+q*.45;c.beginPath();c.moveTo(Math.cos(an)*17,Math.sin(an)*14);c.lineTo(Math.cos(an)*24,Math.sin(an)*21);c.lineTo(Math.cos(an+.12)*17,Math.sin(an+.12)*14);c.fill()}c.fillStyle="#fff7e0";c.beginPath();c.ellipse(2,7,13,6,0,0,Math.PI);c.fill()}
c.fillStyle="rgba(255,255,255,.4)";c.beginPath();c.ellipse(-2,-7,10,3.4,-.1,0,7);c.fill();
c.fillStyle="#fff";c.beginPath();c.arc(12,-3,4.2,0,7);c.fill();c.fillStyle="#1a2a3a";c.beginPath();c.arc(13,-3,2.2,0,7);c.fill();c.fillStyle="#fff";c.beginPath();c.arc(13.8,-3.8,.8,0,7);c.fill();
c.strokeStyle="rgba(120,40,30,.7)";c.lineWidth=1.6;c.beginPath();if(mouth){c.ellipse(21,3,2.6,3,0,0,7)}else{c.moveTo(19,4);c.quadraticCurveTo(22,6,23,3)}c.stroke();
if(k=="🐡"){c.fillStyle="#ff5a5a";c.font="bold 12px sans-serif";c.textAlign="center";c.scale(dir,1);c.fillText("✕",0,-22)}c.restore()}
GAMES.fishfeed={n:"喂小鱼",e:"🐠",again:1,st:[30,60],how:["点水面任意位置，撒下一粒鱼食","小鱼会游过来吃，吃到越多分越高","金色的鱼很稀有，喂到它加 5 分；别喂河豚！"],
init:function(G){G.fs=[];for(var i=0;i<9;i++)G.fs.push({x:G.rnd()*G.w,y:G.h*(.25+G.rnd()*.5),v:(30+G.rnd()*40)*(G.rnd()<.5?-1:1),k:i==0?"🐠":i==1?"🐟":i==2?"🐡":i==3?"🐟":i==4?"🐠":i==5?"🐟":i==6?"🐡":i==7?"🐬":"🐟",gold:i==3,ph:G.rnd()*6});G.fd=[];G.left=18;G.dur=40},
tap:function(G,x,y){if(G.left<=0)return;G.left--;G.fd.push({x:x,y:Math.max(110,y),vy:0,t:G.t});snd("harvest")},
step:function(G,dt){if(G.t<0)return;G.fs.forEach(function(f){var tg=null,bd=1e9;G.fd.forEach(function(d){var q=Math.hypot(d.x-f.x,d.y-f.y);if(q<bd&&q<220){bd=q;tg=d}});if(tg&&f.k!="🐡"){var dx=tg.x-f.x,dy=tg.y-f.y,l=Math.hypot(dx,dy)||1;f.x+=dx/l*105*dt;f.y+=dy/l*105*dt;f.v=dx>0?Math.abs(f.v):-Math.abs(f.v)}else{f.x+=f.v*dt;f.y+=Math.sin(G.t*1.2+f.ph)*18*dt;f.y=Math.max(G.h*.2,Math.min(G.h*.85,f.y))}if(f.x<-40)f.x=G.w+40;if(f.x>G.w+40)f.x=-40});
G.fd=G.fd.filter(function(d){d.vy=Math.min(60,d.vy+80*dt);d.y+=d.vy*dt;for(var i=0;i<G.fs.length;i++){var f=G.fs[i];if(Math.hypot(f.x-d.x,f.y-d.y)<28){var p=f.gold?5:f.k=="🐡"?-2:f.k=="🐬"?3:1;G.score=Math.max(0,G.score+p);G.pops.push({t:G.t,x:f.x,y:f.y-20,s:(p>0?"+":"")+p});fxp(G,f.x,f.y,p>0?"#fff":"#ff7a8a",6);snd(p>0?"coin":"err");return false}}return d.y<G.h*.92});
if(G.left<=0&&!G.fd.length){G.et=(G.et||0)+dt;if(G.et>.8)gmFinish(G)}},
draw:function(c,w,h,t,G){var g2=c.createLinearGradient(0,0,0,h);g2.addColorStop(0,"#7fd0ec");g2.addColorStop(1,"#1f5a9a");c.fillStyle=g2;c.fillRect(0,0,w,h);c.fillStyle="rgba(255,255,255,.1)";for(var i=0;i<5;i++){c.beginPath();c.moveTo(30+i*w/5,0);c.lineTo(60+i*w/5,0);c.lineTo(20+i*w/5+Math.sin(t+i)*14,h);c.lineTo(-10+i*w/5,h);c.closePath();c.fill()}c.fillStyle="#f0dcaa";c.beginPath();c.moveTo(0,h*.95);for(i=0;i<=w;i+=12)c.lineTo(i,h*.93+Math.sin(i/22)*4);c.lineTo(w,h);c.lineTo(0,h);c.fill();c.font="34px serif";c.textAlign="center";c.fillText("🪸",w*.12,h*.94);c.fillText("🪸",w*.86,h*.95);c.fillText("🌿",w*.3,h*.95);
G.fs.forEach(function(f){var near=G.fd.some(function(d){return Math.hypot(d.x-f.x,d.y-f.y)<60});drawFish(c,f,t,near)});G.fd.forEach(function(d){blob(c,d.x,d.y,5,5,"#ffb347");blob(c,d.x-1.5,d.y-1.5,1.8,1.8,"rgba(255,255,255,.8)")});for(i=0;i<8;i++){var p=(t*.2+i/8)%1;c.strokeStyle="rgba(255,255,255,"+(.5-p*.5)+")";c.lineWidth=1.3;c.beginPath();c.arc((i*53)%w,h-p*h,3+(i%3)*2,0,7);c.stroke()}ghud(c,G,"分数 "+G.score,"鱼食 "+G.left)},
fin:function(G){return{title:"🐠 喂完啦",lines:["小鱼们吃饱了，总分 "+G.score],coins:Math.min(60,G.score*2),sweet:0,xp:2}}};
})();
