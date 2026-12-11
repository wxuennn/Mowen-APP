/* ---- KTV rhythm duet (solo or duo team) and aquarium fish feeding ---- */
(function(){
function lerp(a,b,k){return a+(b-a)*k}
var LY=["♪","♫","♬","❤"],LC=["#ff7a9a","#ffb347","#6fc8e8","#b79af0"];
function mkKtv(duo){return{n:duo?"KTV 对唱":"KTV 独唱",e:"🎤",again:duo?0:1,st:[40,80],
how:["歌词音符会从上往下掉","落到底部亮线时，点它所在的那一列","点得准分数更高，连续命中还有连击加分"],
init:function(G){G.nt=[];var t=1.6;for(var i=0;i<60;i++){G.nt.push({t:t,l:Math.floor(G.rnd()*4),g:0,m:0,s:LY[Math.floor(G.rnd()*4)]});t+=.62-.18*i/60+G.rnd()*.12}G.cb=0;G.bc=0;G.mis=0;G.dur=t},
tap:function(G,x,y){var l=Math.max(0,Math.min(3,Math.floor(x/(G.w/4)))),best=null,bd=9;G.nt.forEach(function(n){if(n.g||n.m)return;var d=Math.abs(G.t-n.t);if(n.l==l&&d<.34&&d<bd){best=n;bd=d}});if(!best){G.cb=0;G.pops.push({t:G.t,x:(l+.5)*G.w/4,y:G.h*.74,s:"×"});return}best.g=1;G.cb++;G.bc=Math.max(G.bc,G.cb);var p=bd<.09?3:bd<.2?2:1;if(G.cb>=8)p++;G.score+=p;G.pops.push({t:G.t,x:(l+.5)*G.w/4,y:G.h*.74,s:(p>=3?"完美 ":"")+"+"+p});fxp(G,(l+.5)*G.w/4,G.h*.78,LC[l],6);snd(p>=3?"coin":"harvest");buz()},
step:function(G,dt){if(G.t<0)return;G.nt.forEach(function(n){if(!n.g&&!n.m&&G.t>n.t+.34){n.m=1;G.cb=0;G.mis++}});if(G.t>G.dur+1)gmFinish(G)},
draw:function(c,w,h,t,G){dsky(c,w,h,[36,18,66],[104,40,110]);var i;for(i=0;i<5;i++){var a=t*.5+i*1.3;c.fillStyle="hsla("+(i*70+t*20)%360+",90%,65%,.14)";c.beginPath();c.moveTo(w*(.1+i*.2),0);c.lineTo(w*(.1+i*.2)+Math.sin(a)*90-50,h);c.lineTo(w*(.1+i*.2)+Math.sin(a)*90+50,h);c.closePath();c.fill()}
for(i=0;i<4;i++){c.fillStyle="rgba(255,255,255,"+(i%2?.05:.09)+")";c.fillRect(i*w/4,0,w/4,h)}var ly=h*.78;rr(c,0,ly-4,w,8,4,"rgba(255,255,255,.85)");
G.nt.forEach(function(n){if(n.g)return;var k=(G.t-(n.t-1.5))/1.5;if(k<0||k>1.25)return;var y=lerp(90,ly,k),x=(n.l+.5)*w/4;c.globalAlpha=n.m?.3:1;blob(c,x,y,24,24,LC[n.l]);c.fillStyle="#fff";c.font="bold 22px sans-serif";c.textAlign="center";c.fillText(n.s,x,y+8);c.globalAlpha=1});
for(i=0;i<4;i++){rr(c,i*w/4+6,ly+14,w/4-12,46,14,LC[i]+"66")}c.font="30px serif";c.textAlign="center";c.fillText("🎤",w/2-34,h*.92);c.fillText("🎤",w/2+34,h*.92);
var pg=duo?pgm():null,ps=pg?pg.sc||0:0;ghud(c,G,duo?"我 "+G.score+" · TA "+ps:"分数 "+G.score,"连击 "+G.cb)},
fin:function(G){if(duo){var p=pgm(),ps=p?p.sc||0:0;return{title:"🎤 对唱结束",lines:["队伍总分 "+(G.score+ps)+"（你 "+G.score+" · TA "+ps+"）","最长连击 "+G.bc],coins:Math.min(48,Math.round((G.score+ps)/2))+8,sweet:6,xp:3}}return{title:"🎤 唱完啦",lines:["总分 "+G.score+" · 最长连击 "+G.bc],coins:Math.min(60,G.score),sweet:0,xp:2}}}}
GAMES.ktv=mkKtv(0);GAMES.ktvd=mkKtv(1);
/* ===== aquarium: tap to drop fish food, fish swim up and eat it ===== */
GAMES.fishfeed={n:"喂小鱼",e:"🐠",again:1,st:[30,60],how:["点水面任意位置，撒下一粒鱼食","小鱼会游过来吃，吃到越多分越高","金色的鱼很稀有，喂到它加 5 分；别喂河豚！"],
init:function(G){G.fs=[];for(var i=0;i<9;i++)G.fs.push({x:G.rnd()*G.w,y:G.h*(.25+G.rnd()*.5),v:(30+G.rnd()*40)*(G.rnd()<.5?-1:1),k:i==0?"🐠":i==1?"🐟":i==2?"🐡":i==3?"🐟":i==4?"🐠":i==5?"🐟":i==6?"🐡":i==7?"🐬":"🐟",gold:i==3,ph:G.rnd()*6});G.fd=[];G.left=18;G.dur=40},
tap:function(G,x,y){if(G.left<=0)return;G.left--;G.fd.push({x:x,y:Math.max(110,y),vy:0,t:G.t});snd("harvest")},
step:function(G,dt){if(G.t<0)return;G.fs.forEach(function(f){var tg=null,bd=1e9;G.fd.forEach(function(d){var q=Math.hypot(d.x-f.x,d.y-f.y);if(q<bd){bd=q;tg=d}});if(tg&&f.k!="🐡"){var dx=tg.x-f.x,dy=tg.y-f.y,l=Math.hypot(dx,dy)||1;f.x+=dx/l*130*dt;f.y+=dy/l*130*dt;f.v=dx>0?Math.abs(f.v):-Math.abs(f.v)}else{f.x+=f.v*dt;f.y+=Math.sin(G.t*1.2+f.ph)*12*dt}if(f.x<-40)f.x=G.w+40;if(f.x>G.w+40)f.x=-40});
G.fd=G.fd.filter(function(d){d.vy=Math.min(60,d.vy+80*dt);d.y+=d.vy*dt;for(var i=0;i<G.fs.length;i++){var f=G.fs[i];if(Math.hypot(f.x-d.x,f.y-d.y)<28){var p=f.gold?5:f.k=="🐡"?-2:f.k=="🐬"?3:1;G.score=Math.max(0,G.score+p);G.pops.push({t:G.t,x:f.x,y:f.y-20,s:(p>0?"+":"")+p});fxp(G,f.x,f.y,p>0?"#fff":"#ff7a8a",6);snd(p>0?"coin":"err");return false}}return d.y<G.h*.92});
if(G.left<=0&&!G.fd.length){G.et=(G.et||0)+dt;if(G.et>.8)gmFinish(G)}},
draw:function(c,w,h,t,G){var g2=c.createLinearGradient(0,0,0,h);g2.addColorStop(0,"#7fd0ec");g2.addColorStop(1,"#1f5a9a");c.fillStyle=g2;c.fillRect(0,0,w,h);c.fillStyle="rgba(255,255,255,.1)";for(var i=0;i<5;i++){c.beginPath();c.moveTo(30+i*w/5,0);c.lineTo(60+i*w/5,0);c.lineTo(20+i*w/5+Math.sin(t+i)*14,h);c.lineTo(-10+i*w/5,h);c.closePath();c.fill()}c.fillStyle="#f0dcaa";c.beginPath();c.moveTo(0,h*.95);for(i=0;i<=w;i+=12)c.lineTo(i,h*.93+Math.sin(i/22)*4);c.lineTo(w,h);c.lineTo(0,h);c.fill();c.font="34px serif";c.textAlign="center";c.fillText("🪸",w*.12,h*.94);c.fillText("🪸",w*.86,h*.95);c.fillText("🌿",w*.3,h*.95);
G.fs.forEach(function(f){c.save();c.translate(f.x,f.y);if(f.v>0)c.scale(-1,1);if(f.gold){c.shadowColor="#ffd36e";c.shadowBlur=14}c.font=(f.k=="🐬"?44:f.gold?38:32)+"px serif";c.textAlign="center";c.fillText(f.k,0,10);c.restore()});G.fd.forEach(function(d){blob(c,d.x,d.y,5,5,"#ffb347")});for(i=0;i<8;i++){var p=(t*.2+i/8)%1;c.strokeStyle="rgba(255,255,255,"+(.5-p*.5)+")";c.lineWidth=1.3;c.beginPath();c.arc((i*53)%w,h-p*h,3+(i%3)*2,0,7);c.stroke()}ghud(c,G,"分数 "+G.score,"鱼食 "+G.left)},
fin:function(G){return{title:"🐠 喂完啦",lines:["小鱼们吃饱了，总分 "+G.score],coins:Math.min(60,G.score*2),sweet:0,xp:2}}};
})();
