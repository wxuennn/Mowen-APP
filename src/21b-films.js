/* ---- Cinema: real short films with a story (scenes, characters, dialogue, music) drawn in code.
   Every film is a list of scenes; the engine plays them on a 360x420 virtual screen with camera moves,
   dialogue subtitles, title / end cards and a little audience in the seats. ---- */
(function(){
var VW=360,VH=420,GY=332;
function grd(c,a,b){var g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-60,-60,VW+120,VH+120)}
function stars(c,t,n){for(var i=0;i<n;i++){c.fillStyle="rgba(255,250,225,"+(.3+.6*Math.abs(Math.sin(t*1.5+i)))+")";c.beginPath();c.arc((i*97)%VW,(i*53)%250,.8+(i%3)*.5,0,7);c.fill()}}
function gnd(c,y,a,b){var g=c.createLinearGradient(0,y,0,VH);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-60,y,VW+120,VH);c.fillStyle="rgba(255,255,255,.18)";c.fillRect(-60,y,VW+120,2)}
function cloud(c,x,y,s,a){c.fillStyle="rgba(255,255,255,"+(a||.9)+")";c.beginPath();c.ellipse(x,y,30*s,11*s,0,0,7);c.ellipse(x-18*s,y+3*s,18*s,9*s,0,0,7);c.ellipse(x+20*s,y+3*s,20*s,9*s,0,0,7);c.fill()}
function tree(c,x,y,s,tr,lf){rr(c,x-5*s,y-40*s,10*s,42*s,3,tr);blob(c,x,y-58*s,26*s,24*s,lf);blob(c,x-16*s,y-44*s,17*s,15*s,lf);blob(c,x+16*s,y-44*s,17*s,15*s,lf)}
function hse(c,x,y,w,h,col,roof,t){rr(c,x,y-h,w,h,4,col);c.fillStyle=roof;c.beginPath();c.moveTo(x-6,y-h);c.lineTo(x+w/2,y-h-w*.38);c.lineTo(x+w+6,y-h);c.fill();var n=Math.max(1,Math.floor(w/34));for(var i=0;i<n;i++){rr(c,x+8+i*(w-16)/n,y-h+12,Math.min(18,(w-16)/n-8),20,3,t?"#ffe08a":"#bfe3ff")}rr(c,x+w/2-8,y-24,16,24,4,"#8a5a3a")}
function bgSpace(c,t){grd(c,"#0b1038","#5a2a8a");stars(c,t,70);var g=c.createRadialGradient(290,100,6,290,100,52);g.addColorStop(0,"#ffd9a0");g.addColorStop(1,"#c2603a");c.fillStyle=g;c.beginPath();c.arc(290,100,48,0,7);c.fill();c.strokeStyle="rgba(255,220,170,.6)";c.lineWidth=5;c.beginPath();c.ellipse(290,104,80,16,-.3,0,7);c.stroke();blob(c,56,170,22,22,"#7ab8e8");var u=(t*.12)%1;if(u<.3){c.strokeStyle="rgba(255,255,255,"+(1-u/.3)+")";c.lineWidth=2;c.beginPath();c.moveTo(40+u*600,30+u*220);c.lineTo(40+u*600-50,30+u*220-30);c.stroke()}gnd(c,GY-6,"#4a3470","#241a3c");c.fillStyle="rgba(0,0,0,.18)";[[60,352,26],[200,366,34],[310,350,22]].forEach(function(q){c.beginPath();c.ellipse(q[0],q[1],q[2],q[2]/3.5,0,0,7);c.fill()})}
function bgSakura(c,t,v){if(v){grd(c,"#bdd0ea","#eef4fb");hse(c,20,GY-4,80,70,"#cdbbb0","#7a6a6a",0);hse(c,120,GY-4,70,56,"#d8c9c0","#8a7a7a",0)}else{grd(c,"#ffd0dc","#fff0f4");hill(c,VW,VH,"#f5b8cc",250);hse(c,20,GY-4,80,70,"#fff2e8","#e87a8a",0);hse(c,120,GY-4,70,56,"#ffe8d8","#d86a7a",0)}gnd(c,GY-4,v?"#f2f6fb":"#cfe8a8",v?"#d8e2ee":"#9ccf7a");rr(c,282,GY-150,22,152,6,v?"#6a5a52":"#7a4a3a");if(v){c.strokeStyle="#6a5a52";c.lineWidth=6;c.beginPath();c.moveTo(293,GY-110);c.lineTo(250,GY-170);c.moveTo(293,GY-130);c.lineTo(338,GY-180);c.stroke();c.fillStyle="#fff";c.fillRect(246,GY-174,12,5);c.fillRect(330,GY-184,14,5)}else{blob(c,293,GY-170,84,64,"#ffb3c8");blob(c,240,GY-140,44,36,"#ffc2d4");blob(c,342,GY-140,40,34,"#ffc2d4");blob(c,293,GY-195,46,28,"#ffd0de")}for(var i=0;i<26;i++){var x=(i*37+t*(v?10:16)+Math.sin(t+i)*12)%VW,y=((i*61+t*(v?36:30))%(VH-60));c.fillStyle=v?"rgba(255,255,255,.95)":"rgba(255,170,195,.95)";c.beginPath();if(v)c.arc(x,y,2.2,0,7);else c.ellipse(x,y,4,2.4,t+i,0,7);c.fill()}}
function bgSea(c,t){grd(c,"#2a96cc","#0a2a5a");c.fillStyle="rgba(255,255,255,.07)";for(var i=0;i<5;i++){c.beginPath();c.moveTo(30+i*80,-10);c.lineTo(70+i*80,-10);c.lineTo(10+i*80+Math.sin(t*.5+i)*20,GY);c.lineTo(-30+i*80,GY);c.fill()}gnd(c,GY,"#e8d29a","#b89a5a");for(i=0;i<9;i++){var x=20+i*42;c.strokeStyle=i%2?"#2f9a5a":"#3fb86a";c.lineWidth=5;c.beginPath();c.moveTo(x,GY+4);c.quadraticCurveTo(x+Math.sin(t*1.5+i)*10,GY-30,x+Math.sin(t*1.5+i)*14,GY-56-(i%3)*10);c.stroke()}c.font="34px serif";c.textAlign="center";c.fillText("🪸",40,GY+10);c.fillText("🪸",310,GY+14);for(i=0;i<16;i++){var p=(t*.14+i/16)%1;c.strokeStyle="rgba(255,255,255,"+(.6-p*.5)+")";c.lineWidth=1.4;c.beginPath();c.arc((i*61)%VW+Math.sin(t+i)*8,GY-p*GY,3+i%4*2,0,7);c.stroke()}}
function bgMagic(c,t){grd(c,"#2a1a5a","#7a4ab0");for(var i=0;i<3;i++){var x=60+i*120;c.fillStyle="rgba(255,225,150,.9)";c.beginPath();c.moveTo(x-30,260);c.lineTo(x-30,150);c.quadraticCurveTo(x,90,x+30,150);c.lineTo(x+30,260);c.fill();c.fillStyle="rgba(120,80,40,.55)";c.fillRect(x-1,110,2,150);c.fillRect(x-30,190,60,2);c.fillStyle="rgba(255,255,255,.12)";c.beginPath();c.moveTo(x-30,260);c.lineTo(x+30,260);c.lineTo(x+70,GY);c.lineTo(x-10,GY);c.fill()}gnd(c,GY-8,"#6a4a8a","#3a2a5a");c.fillStyle="rgba(255,255,255,.08)";for(i=0;i<12;i++)c.fillRect(i*34-((i%2)*17),GY-8,17,40);for(i=0;i<7;i++){var cx=30+i*50,cy=70+Math.sin(t*1.5+i)*8+(i%3)*18;rr(c,cx-4,cy,8,22,2,"#fff3d0");flame(c,cx,cy,t+i,.8)}}
function bgTown(c,t){grd(c,"#bfe6ff","#fff2d8");blob(c,300,70,28,28,"#fff3c0");for(var i=0;i<3;i++)cloud(c,((t*8+i*140)%(VW+160))-60,70+i*40,1.1);hse(c,-10,GY-14,96,96,"#ffe0c8","#e0705a",0);hse(c,100,GY-14,100,78,"#d8ecff","#5a8ad0",0);hse(c,214,GY-14,92,110,"#ffd8e4","#c8607a",0);rr(c,112,GY-60,76,14,4,"#fff");c.fillStyle="#7a4a3a";c.font="bold 10px sans-serif";c.textAlign="center";c.fillText("BAKERY",150,GY-50);gnd(c,GY-14,"#c7c7d2","#9a9aa6");c.fillStyle="#fff";for(i=0;i<8;i++)c.fillRect(i*50+10,GY+34,28,4)}
function bgJungle(c,t){grd(c,"#a8e690","#2e7a4a");c.fillStyle="rgba(255,255,220,.13)";for(var i=0;i<4;i++){c.beginPath();c.moveTo(40+i*90,0);c.lineTo(70+i*90,0);c.lineTo(30+i*90+Math.sin(t*.4+i)*12,GY);c.lineTo(-10+i*90,GY);c.fill()}for(i=0;i<6;i++)tree(c,i*70+10,GY-10,1.15,"#6a4a2a","#2f8a4a");gnd(c,GY-10,"#5a9a3a","#356a2a");c.font="64px serif";c.textAlign="center";c.fillText("🌿",24,200+Math.sin(t)*3);c.fillText("🌿",340,170+Math.sin(t+1)*3);c.font="40px serif";c.fillText("🌴",70,GY-4);c.fillText("🌴",300,GY-2)}
function bgSnow(c,t){grd(c,"#14224a","#2a4a7a");stars(c,t,40);hse(c,10,GY-6,86,72,"#8a6a5a","#e8e8f0",1);hse(c,110,GY-6,74,60,"#7a5a4a","#e8e8f0",1);gnd(c,GY-6,"#f4f8ff","#c8d8ee");blob(c,284,GY-46,54,70,"#2f8a4a");poly(c,[[284,GY-150],[236,GY-44],[332,GY-44]],"#2f8a4a");for(var i=0;i<14;i++){c.fillStyle="hsl("+(i*50+t*60)%360+",90%,"+(58+8*Math.sin(t*4+i))+"%)";c.beginPath();c.arc(284+Math.sin(i*2.1)*(10+i*3.2),GY-130+i*7,3.4,0,7);c.fill()}c.font="30px serif";c.textAlign="center";c.fillText("⭐",284,GY-150);for(i=0;i<44;i++){c.fillStyle="rgba(255,255,255,.9)";c.beginPath();c.arc(((i*47)+Math.sin(t+i)*14)%VW,(i*83+t*34)%VH,1.4+(i%3)*.5,0,7);c.fill()}}
function bgKitchen(c,t){grd(c,"#ffe9c0","#ffd08a");c.fillStyle="rgba(255,255,255,.35)";for(var i=0;i<9;i++)for(var j=0;j<6;j++)if((i+j)%2)c.fillRect(i*42-10,j*42,42,42);rr(c,20,70,320,10,4,"#a8743a");c.font="34px serif";c.textAlign="center";["🍳","🥘","🫕","🍲"].forEach(function(e,k){c.fillText(e,60+k*80,64)});gnd(c,GY-6,"#c98a52","#8a5a30");rr(c,230,GY-50,96,50,8,"#8a8a98");rr(c,236,GY-46,84,14,6,"#5a5a68");for(i=0;i<3;i++){var p=(t*.5+i/3)%1;c.fillStyle="rgba(255,255,255,"+(.6-p*.5)+")";c.beginPath();c.arc(260+i*20+Math.sin(t*3+i)*5,GY-60-p*70,9+p*12,0,7);c.fill()}}
function bgRoof(c,t){grd(c,"#14143a","#3a3a7a");stars(c,t,34);blob(c,70,80,30,30,"#fff3c0");blob(c,60,76,28,28,"rgba(20,20,60,.18)");for(var i=0;i<9;i++){var h=70+(i*37)%110,x=i*42-10;rr(c,x,GY-h-10,38,h+10,2,"#23234a");for(var j=0;j<Math.floor(h/22);j++)if((i+j)%3)rr(c,x+6,GY-h+j*22,8,10,1,"#ffe08a")}gnd(c,GY-6,"#3a3a52","#1e1e30");rr(c,296,GY-48,28,48,2,"#4a4a62");rr(c,292,GY-54,36,8,2,"#5a5a72");c.strokeStyle="rgba(255,255,255,.2)";c.lineWidth=1.5;c.beginPath();c.moveTo(0,40);c.quadraticCurveTo(180,80,VW,40);c.stroke()}
function bgForest(c,t){grd(c,"#e0f4b8","#7ac07a");c.fillStyle="rgba(255,255,200,.2)";for(var i=0;i<4;i++){c.beginPath();c.moveTo(50+i*80,0);c.lineTo(85+i*80,0);c.lineTo(40+i*80+Math.sin(t*.3+i)*10,GY);c.lineTo(i*80-10,GY);c.fill()}for(i=0;i<7;i++)tree(c,i*58,GY-18,1.1+(i%3)*.15,"#7a5a3a","#4aa05a");gnd(c,GY-14,"#6ab060","#3f7a3f");rr(c,120,GY-6,130,26,12,"#8a5a3a");blob(c,120,GY+7,8,13,"#a87848");blob(c,250,GY+7,8,13,"#a87848");for(i=0;i<12;i++){c.fillStyle="rgba(255,245,160,"+(.4+.5*Math.sin(t*3+i))+")";c.beginPath();c.arc((i*73+Math.sin(t+i)*20)%VW,150+(i*41)%160+Math.cos(t*.8+i)*10,2.2,0,7);c.fill()}}
function bgPost(c,t){grd(c,"#f1e3c4","#d6bf93");rr(c,130,50,100,120,50,"#ffb870");rr(c,138,58,84,104,42,"#ff8a5a");blob(c,180,128,22,22,"#ffd06a");c.strokeStyle="#7a5a3a";c.lineWidth=5;c.beginPath();c.roundRect(130,50,100,120,50);c.stroke();for(var i=0;i<2;i++)for(var j=0;j<3;j++)rr(c,10+i*270,60+j*66,80,10,3,"#8a5a34");for(i=0;i<2;i++)for(j=0;j<3;j++){c.font="22px serif";c.textAlign="center";c.fillText("✉️",30+i*270,52+j*66);c.fillText("📮",72+i*270,52+j*66)}gnd(c,GY-6,"#b8864e","#7a5230");rr(c,0,GY-44,360,38,6,"#8a5a34");c.font="30px serif";c.fillText("🕰️",180,36)}
function bgBeach(c,t){grd(c,"#7fd8f0","#ffe9a8");blob(c,290,70,34,34,"#fff0a8");for(var i=0;i<2;i++)cloud(c,((t*7+i*190)%(VW+140))-50,60+i*40,1);rr(c,-20,236,VW+40,100,0,"#33a8d8");c.fillStyle="rgba(255,255,255,.6)";for(i=0;i<9;i++){c.beginPath();c.ellipse(((i*53+t*18)%VW),250+(i%3)*18,22,3,0,0,7);c.fill()}gnd(c,GY-20,"#f6dfa4","#dcb878");c.font="70px serif";c.textAlign="center";c.fillText("🌴",36,GY-10);c.fillText("🌴",330,GY-4);c.font="34px serif";c.fillText("🐚",90,GY+36)}
var BG={space:bgSpace,sakura:bgSakura,sea:bgSea,magic:bgMagic,town:bgTown,jungle:bgJungle,snow:bgSnow,kitchen:bgKitchen,roof:bgRoof,forest:bgForest,post:bgPost,beach:bgBeach};
var FS=[];
function A(w,x,y,x1,y1,o){o=o||{};o.w=w;o.x=x;o.y=y;o.x1=x1==null?x:x1;o.y1=y1==null?y:y1;return o}
function E(e,x,y,s,an,o){o=o||{};o.e=e;o.x=x;o.y=y;o.s=s;o.an=an||"";return o}
function SC(bg,d,a,p,say,o){o=o||{};o.bg=bg;o.d=d;o.a=a||[];o.p=p||[];o.say=say||[];return o}
function ease(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function drawProp(c,p,t,u){var at=p.at||0,to=p.to==null?99:p.to;if(t<at||t>to)return;var x=p.x,y=p.y,al=1,rot=0,sc=1,n=p.n||1,tt=t-at;if(p.x1!=null){var k=ease(tt/((p.dur||2)));x=p.x+(p.x1-p.x)*k;y=p.y+(p.y1-p.y)*k}if(p.fi)al=Math.min(1,tt/.6);if(p.fo&&to<99)al=Math.min(al,Math.max(0,(to-t)/.5));c.save();c.font=p.s+"px serif";c.textAlign="center";
for(var i=0;i<n;i++){var px=x,py=y,a2=al,r2=0,s2=1,ph=i/n;if(n>1)px=x+((i*97)%100)/100*(p.xw||VW);switch(p.an){case"bob":py+=Math.sin(tt*3+i)*6;break;case"spin":r2=tt*2;break;case"pulse":s2=1+.14*Math.sin(tt*5);break;case"rise":var q=(tt*.35+ph)%1;py=y-q*(p.hh||140);a2*=1-q;break;case"fall":q=(tt*.3+ph)%1;py=y+q*(p.hh||380);px+=Math.sin(tt*2+i)*14;break;case"drift":px=(x+tt*(p.v||30)+i*(VW/n))%(VW+80)-40;break;case"twk":a2*=.4+.6*Math.abs(Math.sin(tt*3+i));break;case"shake":px+=Math.sin(tt*40)*3;break;case"grow":s2=Math.min(1,tt/1.6)*(1+.08*Math.sin(tt*6));break;case"jump":py-=Math.abs(Math.sin(tt*5))*22;break;case"flip":s2=1;break}c.save();c.globalAlpha=Math.max(0,a2);c.translate(px,py);if(r2)c.rotate(r2);c.scale(s2*(p.fl?-1:1),s2);c.fillText(p.e,0,0);c.restore()}c.restore()}
function drawActor(c,a,t,d,names){var d0=a.d0||0,mv=Math.max(0,Math.min(1,(t-d0)/Math.max(.1,d*.7-d0))),k=ease(mv),x=a.x+(a.x1-a.x)*k,y=a.y+(a.y1-a.y)*k,moving=mv>0&&mv<1&&(a.x!=a.x1||a.y!=a.y1),dx=a.x1-a.x,fl=a.fl!=null?a.fl:(dx<0?1:0);if(a.at!=null&&t<a.at)return;var s=a.s||1.6;c.save();c.translate(x,y);
if(a.w=="A"||a.w=="B"){var bob=a.sw?Math.sin(t*2.4)*7:0;c.translate(0,bob);if(fl)c.scale(-1,1);c.scale(s,s);if(a.jmp)c.translate(0,-Math.abs(Math.sin(t*6))*14);person(0,0,a.w=="A"?LK:(PL||DEFP),moving||a.wk?1:0,t,"")}
else{c.font=(a.sz||44)+"px serif";c.textAlign="center";var bob2=a.sw?Math.sin(t*2.4)*7:moving?Math.abs(Math.sin(t*9))*5:Math.sin(t*3)*2;c.translate(0,-bob2+(a.jmp?-Math.abs(Math.sin(t*6))*16:0));if(fl)c.scale(-1,1);if(a.rot)c.rotate(a.rot);c.fillText(a.w,0,0)}
c.restore()}
function mkFilm(idx,f,sc0){var ci=-1,i0;for(i0=0;i0<sc0.length;i0++)if(sc0[i0].ch){ci=i0;break}var base=ci<0?sc0:sc0.slice(0,ci),cho=ci<0?null:sc0[ci];
function seq(G){return cho&&G.pk>=0?base.concat(cho.e[G.pk]):base}
function sum(a){var d=0;a.forEach(function(s){d+=s.d});return d}
var TD=2.4,ED=2.2,bd=sum(base),mel=[],sd=0;for(var q=0;q<f[0].length;q++)sd+=f[0].charCodeAt(q)*(q+3);for(q=0;q<16;q++){sd=(sd*1103515245+12345)>>>0;mel.push([60,62,64,67,69,72,74,76,64,69,67,72][(sd>>8)%12])}
function ftOf(G){return Math.max(0,G.t-(G.off||0))}
function waiting(G){return cho&&G.pk<0&&ftOf(G)>=TD+bd}
function tot(G){return TD+bd+(cho&&G.pk>=0?sum(cho.e[G.pk]):0)+ED}
return{n:"《"+f[0]+"》",dur:TD+bd+(cho?sum(cho.e[0]):0)+ED,scene:1,snapAt:TD+bd*.62,noPhotoUntil:0,
init:function(G){G.mb=-1;G.pk=-1;G.off=0;G.wt=0},
pub:function(G){return{ch:G.pk}},
tap:function(G,x,y){if(!waiting(G)||G.pk>=0)return;var k=y>G.h*.5?(y>G.h*.5+56?1:0):-1;var by=G.cy||0;for(var i=0;i<2;i++){var r=G.cb&&G.cb[i];if(r&&x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3]){G.pk=i;snd("star");return}}},
step:function(G,dt){if(G.t<0)return;if(waiting(G)){G.off=(G.off||0)+dt;G.wt+=dt;var pg=G.duo?pgm():null;if(pg&&pg.ch>=0&&G.pk<0)G.pk=pg.ch;if(G.wt>14&&G.pk<0)G.pk=Math.floor(G.rnd()*2)}var ft=ftOf(G);if(ft>=0){var b=Math.floor(G.t/.6);if(b>G.mb){G.mb=b;var m=mel[b%mel.length];if(m&&b%2==0)ptone(m,.55);else if(m&&b%4==1)ptone(m-12,.4)}}if(!waiting(G)&&ft>=tot(G))gmFinish(G)},
draw:function(c,w,h,t0,G){var ft=ftOf(G),wt=waiting(G),sc=seq(G),starts=[],dur=0;sc.forEach(function(s){starts.push(dur);dur+=s.d});var t=wt?TD+bd-.01:ft,nm={A:(LK&&LK.n)||"小茉",B:(PL&&PL.n)||"小温"};c.fillStyle="#150d1c";c.fillRect(0,0,w,h);
var k=Math.min((w-16)/VW,h*.64/VH),sw=VW*k,sh=VH*k,sx=(w-sw)/2,sy=Math.max(64,h*.075);
c.save();c.beginPath();c.rect(sx,sy,sw,sh);c.clip();c.translate(sx,sy);c.scale(k,k);
var fl=t-TD;if(fl<0){grd(c,"#120a1c","#2a1636");c.textAlign="center";c.font="52px serif";c.fillStyle="#fff";c.fillText(f[1],VW/2,150);c.font="bold 30px sans-serif";c.fillStyle="#f1d27a";c.globalAlpha=Math.min(1,t/.8);c.fillText("《"+f[0]+"》",VW/2,215);c.font="14px sans-serif";c.fillStyle="#ddd";c.fillText(f[2]+(cho?" · 互动电影":" · 今日放映"),VW/2,244)}
else if(fl>=dur&&!wt){var et=fl-dur;grd(c,"#120a1c","#2a1636");c.textAlign="center";c.globalAlpha=Math.min(1,et/.7);c.font="bold 26px sans-serif";c.fillStyle="#f1d27a";c.fillText("— 完 —",VW/2,170);c.font="15px sans-serif";c.fillStyle="#fff";c.fillText(cho&&G.pk>=0&&cho.t?cho.t[G.pk]:f[7],VW/2,214,VW-30);c.globalAlpha=1}
else{var si=0;for(var i=0;i<sc.length;i++)if(fl>=starts[i])si=i;var S=sc[si],st=Math.min(S.d,fl-starts[si]),u=st/S.d,z=1+.07*u;c.save();c.translate(VW/2,VH*.62);c.scale(z,z);c.translate(-VW/2-(S.pan||0)*(u-.5)*30,-VH*.62);
var bk=S.bg.split(":");BG[bk[0]](c,st+si*3.7+(wt?G.wt:0),+(bk[1]||0));
S.p.forEach(function(p){drawProp(c,p,st+(wt?G.wt:0)*0,u)});S.a.forEach(function(a){drawActor(c,a,st,S.d)});c.restore();
if(!wt){var sy2=Math.floor(st/(S.d/Math.max(1,S.say.length))),ln=S.say[Math.min(S.say.length-1,sy2)];if(ln&&st>.5&&st<S.d-.2){var who=ln[0],lab=who=="N"?"":nm[who]||who;c.font="bold 14px sans-serif";var tw=Math.min(VW-16,c.measureText(ln[1]).width+34),tx=VW/2-tw/2,ty=VH-84;rr(c,tx,ty,tw,44,16,"rgba(18,10,28,.82)");if(lab){c.font="bold 11px sans-serif";c.fillStyle=who=="A"?"#7ad0ff":who=="B"?"#ff9fc4":"#f1d27a";c.textAlign="left";c.fillText(lab,tx+14,ty+15)}c.font=(who=="N"?"italic ":"")+"bold 14px sans-serif";c.fillStyle="#fff";c.textAlign="center";c.fillText(ln[1],VW/2,ty+(lab?33:27),VW-40)}
var fa=Math.max(1-st/.45,(st-(S.d-.45))/.45);if(fa>0&&!(cho&&si==base.length-1&&st>S.d-.45)){c.fillStyle="rgba(0,0,0,"+Math.min(1,fa)*.85+")";c.fillRect(0,0,VW,VH)}}
else{c.fillStyle="rgba(10,5,20,.55)";c.fillRect(0,0,VW,VH);c.textAlign="center";c.fillStyle="#f1d27a";c.font="bold 18px sans-serif";c.fillText("你们的选择",VW/2,90);c.fillStyle="#fff";c.font="bold 17px sans-serif";c.fillText(cho.q,VW/2,128,VW-30);G.cb=[];for(var oi=0;oi<2;oi++){var by=170+oi*84;rr(c,30,by,VW-60,64,20,oi?"rgba(255,159,196,.95)":"rgba(122,208,255,.95)");c.fillStyle="#2a1a2e";c.font="bold 16px sans-serif";c.fillText(cho.o[oi],VW/2,by+38,VW-90);G.cb.push([sx+30*k,sy+by*k,(VW-60)*k,64*k])}c.font="12px sans-serif";c.fillStyle="#ddd";c.fillText(G.duo?"点一下替你们两个选（TA 的选择也会同步）":"点一下做出选择",VW/2,VH-40)}}
var vg=c.createRadialGradient(VW/2,VH/2,VH*.35,VW/2,VH/2,VH*.75);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.35)");c.fillStyle=vg;c.fillRect(0,0,VW,VH);c.restore();
c.strokeStyle="#e8c25a";c.lineWidth=3;c.strokeRect(sx-1,sy-1,sw+2,sh+2);
c.fillStyle="#7a1f3a";c.fillRect(0,0,Math.max(0,sx-1),h);c.fillRect(sx+sw+1,0,w,h);
var seatY=sy+sh+14;c.fillStyle="#2a1a2e";c.fillRect(0,seatY+30,w,h);for(i=0;i<6;i++)rr(c,w*(.04+i*.16),seatY+16+(i%2)*4,w*.13,Math.max(40,h-seatY-30),8,"#3a2440");cpl(c,w/2,Math.min(h-6,seatY+84),1.3,G.t);
var cw0=Math.max(0,Math.min(1,(G.t<1.2?1-G.t/1.2:0)))*w/2;if(cw0>0){c.fillStyle="#7a1f3a";c.fillRect(0,0,cw0,h);c.fillRect(w-cw0,0,cw0,h)}}
,fin:function(G){return{title:"🌟 《"+f[0]+"》结束啦",lines:[cho&&G.pk>=0&&cho.t?cho.t[G.pk]:f[7]],sweet:f[8],coins:0,xp:2}}}}
function sep(a,b,kx,ky){var g=a[kx]-b[kx],need=84;if(a[kx]<-20||b[kx]<-20||a[kx]>380||b[kx]>380)return;if(Math.abs(g)<need){var m=(a[kx]+b[kx])/2,sg=g>=0?1:-1;a[kx]=m+sg*need/2;b[kx]=m-sg*need/2}}
function fixS(S){if(S.ch){S.e.forEach(function(es){es.forEach(fixS)});return}var a=null,b=null;S.a.forEach(function(q){if(q.w=="A")a=q;if(q.w=="B")b=q});if(a&&b){sep(a,b,"x");sep(a,b,"x1")}}
function film(i,sc){sc.forEach(fixS);FS[i]=sc;var f=FILMS[i];GAMES["film"+i]=mkFilm(i,f,sc)}

/* 0 · Starry confession */
film(0,[
SC("space",6,[A("A",60,GY,110,GY,{d0:.5})],[E("📡",250,GY-4,60,"pulse"),E("🛰️",150,90,34,"bob")],[["N","又是一个人守着信号站的夜晚……"],["A","今晚的星星，格外安静。"]]),
SC("space",6,[A("A",110,GY,215,GY,{d0:.2,s:1.7})],[E("📡",250,GY-4,60,"pulse"),E("📶",262,GY-70,30,"rise",{n:3,xw:20,hh:60})],[["A","咦？天线在响！"],["A","有信号……有人在呼叫我！"],["N","信号穿过亿万光年，终于被接收"]]),
SC("space",7,[A("A",70,GY,70,GY),A("B",290,GY,290,GY,{fl:1})],[E("✨",290,160,26,"",{x1:80,y1:170,dur:3.6,at:.8}),E("💫",190,80,30,"twk")],[["B","你好，听得到吗？"],["A","听到了！你在哪里？"],["B","在宇宙的另一边，一直在等你。"]]),
SC("space",6,[],[E("🚀",40,300,56,"",{x1:150,y1:190,dur:4.5}),E("🚀",320,300,56,"",{x1:215,y1:190,dur:4.5,fl:1}),E("⭐",190,60,28,"twk",{n:6})],[["N","他们朝着彼此，飞了很久很久。"],["A","再快一点……"],["B","我也在飞呢！"]]),
SC("space",7,[A("A",60,GY,160,GY,{d0:.3,wk:1}),A("B",300,GY,200,GY,{d0:.3,fl:1})],[E("💗",180,GY-70,24,"rise",{n:6,xw:40,at:3,hh:130}),E("🌟",100,70,24,"twk",{n:5})],[["A","我来啦。"],["B","我一直在等你的回答。"],["N","星光下，他们终于靠在了一起。"]])]);
/* 1 · Sakura street */
film(1,[
SC("sakura:0",6,[A("A",-30,GY,120,GY,{d0:.2,wk:1}),A("B",-70,GY,165,GY,{d0:.5,wk:1})],[E("🌸",40,40,22,"fall",{n:5,xw:300})],[["N","春天的街道，樱花下了一整夜。"],["B","你看，花开得好满。"]],{pan:1}),
SC("sakura:0",7,[A("A",140,GY,170,GY),A("B",205,GY,205,GY,{fl:1})],[E("📜",190,GY-110,34,"pulse",{at:1.5}),E("💗",190,GY-140,20,"rise",{n:4,xw:30,at:3,hh:70})],[["A","明年花开的时候，还在这里见？"],["B","好，一言为定。"],["N","他们在树下，许下了一个约定。"]]),
SC("sakura:1",6,[A("A",150,GY,150,GY),A("B",210,GY,210,GY,{fl:1})],[E("⏳",190,70,40,"spin"),E("📅",60,100,30,"bob")],[["N","一年过去了。"],["A","说好的，我来了。"],["B","我也来了，雪都落满肩膀了。"]]),
SC("sakura:1",5,[A("A",150,GY,150,GY),A("B",210,GY,210,GY,{fl:1})],[E("⏳",190,70,40,"spin"),E("🍂",60,100,26,"fall",{n:4,xw:300})],[["N","第二年，第三年……"],["N","风里夹着雨，他们一次也没缺席。"]]),
SC("sakura:0",8,[A("A",150,GY,160,GY),A("B",210,GY,200,GY,{fl:1})],[E("🌸",40,40,22,"fall",{n:8,xw:300}),E("💞",180,GY-120,26,"rise",{n:5,xw:40,at:1,hh:100}),E("🏮",60,150,26,"bob")],[["N","第十年，花依旧开得很好。"],["B","十年了呢。"],["A","明年，也在这里见。"]])]);
/* 2 · Deep sea */
film(2,[
SC("sea",6,[A("A",90,120,150,190,{sw:1,d0:.3}),A("B",250,100,200,200,{sw:1,d0:.3,fl:1})],[E("🫧",60,320,22,"rise",{n:8,xw:300,hh:300}),E("🐟",40,150,28,"drift",{n:3,v:24})],[["N","海面之下，藏着另一个世界。"],["B","哇，好安静。"]]),
SC("sea",7,[A("A",70,GY,95,GY),A("B",130,GY,145,GY)],[E("🐢",360,230,64,"",{x1:215,y1:230,dur:3.5,fl:0}),E("🫧",200,300,18,"rise",{n:5,xw:200,hh:250})],[["🐢","嘿，你们是游客吗？"],["🐢","跟我来，我知道一个秘密。"],["A","好呀！"]],{}),
SC("sea",6,[A("A",50,GY,130,GY,{wk:1,d0:.3}),A("B",20,GY,90,GY,{wk:1,d0:.4}),A("🐢",150,GY-2,260,GY-2,{sz:54,d0:.2})],[E("🚢",290,GY-30,120,"bob")],[["🐢","到啦，这是沉船。"],["B","那里有光！"]]),
SC("sea",7,[A("A",120,GY,130,GY),A("B",190,GY,180,GY,{fl:1}),A("🐢",260,GY,260,GY,{sz:54})],[E("📦",155,GY-24,60,"pulse"),E("✨",155,GY-70,30,"rise",{n:5,xw:50,at:2.5,hh:90})],[["A","宝箱！"],["B","打开看看……"],["A","里面不是金子，是一封信？"]]),
SC("sea",8,[A("A",110,GY,130,GY),A("B",190,GY,170,GY,{fl:1}),A("🐢",260,GY,250,GY,{sz:54})],[E("💌",190,170,72,"bob"),E("💗",190,120,22,"rise",{n:6,xw:50,at:1.5,hh:100})],[["🐢","这是我五十年前写的信。"],["🐢","谢谢你们，陪我游了这么远。"],["N","最深的海底，也有光。"]])]);
/* 3 · Magic academy */
film(3,[
SC("magic",6,[A("A",120,GY,120,GY,{jmp:0}),A("B",230,GY,230,GY,{fl:1})],[E("🧹",260,260,50,"",{x1:360,y1:60,dur:3,at:1.5}),E("✨",250,200,24,"twk",{n:4,xw:90})],[["A","我的扫帚！它自己飞走了！"],["B","哈哈，入学第一天就这样。"]]),
SC("magic",7,[A("A",110,GY,130,GY),A("B",230,GY,210,GY,{fl:1})],[E("🎃",180,GY-20,58,"pulse"),E("⚗️",180,GY-90,34,"bob"),E("🪄",205,GY-70,34,"spin",{at:2})],[["B","魔药课！把南瓜变成马车。"],["A","你确定要这样念咒语？"],["B","大概……吧。"]]),
SC("magic",6,[A("A",90,GY,90,GY,{jmp:1}),A("B",270,GY,270,GY,{fl:1,jmp:1})],[E("🐴",300,GY-20,60,"",{x1:150,y1:GY-20,dur:2.2,at:.5,fl:1}),E("🎃",180,GY-60,64,"bob",{at:1}),E("✨",180,GY-60,30,"rise",{n:6,xw:80,at:1.2,hh:80})],[["N","咚——南瓜，真的变成了一辆马车！"],["A","成功啦！"]]),
SC("magic",7,[A("A",110,GY,110,GY),A("B",250,GY,250,GY,{fl:1})],[E("🕛",180,100,80,"pulse"),E("🎃",180,GY-20,58,"pulse",{at:3})],[["🕛","当——当——当——"],["N","午夜的钟声响起，马车变回了南瓜。"],["B","哎呀……"]]),
SC("magic",8,[A("A",140,GY,150,GY),A("B",215,GY,205,GY,{fl:1})],[E("🎃",180,GY-26,50,""),E("🦉",50,130,40,"bob"),E("🦉",320,150,40,"bob",{fl:1}),E("💫",180,150,26,"rise",{n:5,xw:80,at:2,hh:90})],[["B","魔法会消失呢。"],["A","但是你不会呀。"],["N","最好的魔法，是有你在身边。"]])]);
/* 4 · Town detective */
film(4,[
SC("town",6,[A("A",60,GY+10,110,GY+10,{d0:.2,wk:1}),A("B",300,GY+10,240,GY+10,{d0:.2,wk:1,fl:1})],[E("🍰",180,GY-40,48,"bob",{to:3}),E("❓",180,GY-90,40,"pulse",{at:3}),E("🥄",180,GY-30,20,"",{to:3,fo:1})],[["N","小镇面包店的蛋糕，一夜之间少了一块。"],["A","蛋糕被偷了！"],["B","这是一桩大案子。"]]),
SC("town",6,[A("A",130,GY+10,170,GY+10),A("B",210,GY+10,235,GY+10,{fl:1})],[E("🔍",190,GY-80,60,"bob"),E("👣",60,GY+30,22,"twk",{n:6,xw:260})],[["B","看，地上有脚印！"],["A","是小小的……圆圆的脚印。"]]),
SC("town",6,[A("A",60,GY+10,180,GY+10,{wk:1,d0:.2}),A("B",30,GY+10,150,GY+10,{wk:1,d0:.3})],[E("👣",260,GY+30,22,"twk",{n:4,xw:90}),E("🐾",320,GY+10,20,"twk")],[["A","脚印通向后面的小巷。"],["B","嘘，别出声。"]]),
SC("town",7,[A("A",70,GY+10,70,GY+10),A("B",120,GY+10,120,GY+10)],[E("🐱",290,GY-6,70,"bob",{at:1,fi:1}),E("🍰",250,GY-30,34,"",{at:1,fi:1}),E("💢",290,GY-90,24,"pulse",{at:2.5,to:99})],[["N","真相只有一个……"],["🐱","喵？（嘴边还有奶油）"],["A","犯人，就是你！"]]),
SC("town",8,[A("A",140,GY+10,140,GY+10,{jmp:1}),A("B",210,GY+10,210,GY+10,{fl:1,jmp:1})],[E("🐱",180,GY-4,60,"bob"),E("🍰",250,GY-30,40,"bob"),E("😂",180,GY-110,26,"rise",{n:4,xw:60,hh:80})],[["B","案件告破，奖励是一整个蛋糕。"],["A","这只猫也有一份！"],["N","每个谜底，都有你的笑。"]])]);
/* 5 · Dino adventure */
film(5,[
SC("jungle",6,[A("A",-20,GY,110,GY,{wk:1,d0:.2}),A("B",-70,GY,60,GY,{wk:1,d0:.3})],[E("🥚",260,GY-10,52,"pulse",{at:2})],[["N","茂密的丛林深处。"],["A","咦？那里有一颗好大的蛋！"]]),
SC("jungle",6,[A("A",150,GY,160,GY),A("B",215,GY,205,GY,{fl:1})],[E("🥚",185,GY-12,60,"shake",{to:3.4}),E("💥",185,GY-50,34,"pulse",{at:3.4,to:4.5}),E("🦖",185,GY-6,40,"grow",{at:3.6})],[["N","咔嚓，咔嚓——"],["B","蛋壳裂开了！"]]),
SC("jungle",7,[A("A",100,GY,110,GY),A("B",260,GY,250,GY,{fl:1})],[E("🦖",180,GY-4,48,"jump"),E("💗",180,GY-70,22,"rise",{n:4,xw:30,at:1.5,hh:60})],[["🦖","妈……妈！"],["B","它叫我们……妈妈？"],["A","好像是认定我们了。"]]),
SC("jungle",6,[A("A",120,GY,300,GY,{wk:1,d0:.4,fl:0}),A("B",70,GY,250,GY,{wk:1,d0:.4}),A("🦖",30,GY,210,GY,{sz:38,d0:.4})],[E("🦕",-60,GY-40,120,"",{x1:150,y1:GY-40,dur:4.5}),E("🌴",80,GY-2,50,"shake",{at:2.5})],[["N","地面开始颤抖……"],["A","快跑！有大家伙！"]]),
SC("jungle",8,[A("A",130,GY,130,GY),A("B",190,GY,190,GY,{fl:1})],[E("🦕",290,GY-30,110,"bob",{fl:1}),E("🦖",240,GY-4,44,"jump",{fl:1}),E("💞",260,GY-130,24,"rise",{n:4,xw:60,hh:80})],[["🦕","谢谢你们，照顾我的孩子。"],["B","原来是它的妈妈呀。"],["N","于是，他们多了一群恐龙朋友。"]])]);
/* 6 · Christmas Eve */
film(6,[
SC("snow",6,[A("A",-30,GY,110,GY,{wk:1,d0:.2})],[E("🎁",235,GY-6,34,"bob",{at:3.5,fi:1})],[["N","圣诞前夜，雪落了一整个晚上。"],["A","嘘……把礼物藏在树后面。"]]),
SC("snow",6,[A("B",390,GY,260,GY,{wk:1,fl:1,d0:.2})],[E("🎁",235,GY-6,34,"bob"),E("🎁",300,GY-6,34,"bob",{at:3,fi:1})],[["N","同一个夜晚，另一个人也在做同样的事。"],["B","嘘……不要让TA发现。"]]),
SC("snow",7,[A("A",110,GY,170,GY,{wk:1,d0:.4}),A("B",260,GY,200,GY,{wk:1,d0:.4,fl:1})],[E("🎁",175,GY-6,34,"bob"),E("🎁",225,GY-6,34,"bob"),E("❗",185,GY-100,30,"pulse",{at:3})],[["A","咦？"],["B","你怎么也在这里？"],["N","两个人，在树下撞了个正着。"]]),
SC("snow",7,[A("A",150,GY,150,GY),A("B",220,GY,220,GY,{fl:1})],[E("🎁",150,GY-120,40,"",{x1:215,y1:GY-120,dur:2,at:1.2}),E("🎁",220,GY-120,40,"",{x1:155,y1:GY-120,dur:2,at:1.2}),E("🔔",60,90,26,"bob")],[["A","圣诞快乐！"],["B","圣诞快乐！"],["N","他们同时说出了口。"]]),
SC("snow",8,[A("A",150,GY,160,GY),A("B",215,GY,205,GY,{fl:1})],[E("⭐",100,70,26,"twk",{n:6,xw:200}),E("💗",180,GY-120,24,"rise",{n:5,xw:50,at:1,hh:110}),E("⛄",50,GY-10,50,"bob")],[["B","雪停了。"],["A","可是，心里暖暖的。"],["N","每个冬天，都因为你变暖。"]])]);
/* 7 · Food battle */
film(7,[
SC("kitchen",6,[A("A",100,GY,130,GY,{jmp:1}),A("B",250,GY,230,GY,{jmp:1,fl:1})],[E("🏆",180,110,70,"bob"),E("🎉",60,80,34,"bob"),E("🎉",300,80,34,"bob")],[["N","一年一度的料理大赛，开始了！"],["A","这次，冠军是我们的！"],["B","我们的招牌，是……拉面！"]]),
SC("kitchen",6,[A("A",90,GY,110,GY,{jmp:1}),A("B",260,GY,240,GY,{jmp:1,fl:1})],[E("🍅",30,-20,34,"fall",{n:6,xw:300,hh:420}),E("🥕",70,-20,34,"fall",{n:5,xw:260,hh:420}),E("🧅",50,-20,34,"fall",{n:4,xw:290,hh:420})],[["A","食材满天飞！"],["B","接住接住！"]]),
SC("kitchen",7,[A("A",110,GY,110,GY),A("B",200,GY,200,GY,{fl:1,jmp:1})],[E("🍜",245,GY-60,60,"pulse"),E("🍬",245,60,26,"fall",{n:6,xw:50,hh:200,at:1.5})],[["B","拉面……加点糖会更好吃吧？"],["A","等一下！那是糖不是盐啊！"]]),
SC("kitchen",7,[A("A",70,GY,90,GY),A("B",130,GY,145,GY,{fl:0})],[E("🧐",270,GY-40,72,"bob"),E("🍜",215,GY-40,36,"",{x1:262,y1:GY-30,dur:1.5,at:.5})],[["🧐","嗯？这是……什么味道？"],["🧐","甜的拉面，居然有点上瘾。"]]),
SC("kitchen",8,[A("A",130,GY,140,GY,{jmp:1}),A("B",230,GY,220,GY,{jmp:1,fl:1})],[E("🏆",180,GY-80,76,"pulse"),E("🎊",60,60,34,"rise",{n:6,xw:280,hh:80,at:1}),E("😂",180,100,28,"rise",{n:3,xw:80,hh:60})],[["N","冠军：最难吃，却笑得最开心的一碗。"],["A","下次，还一起参加！"],["N","和你一起吃，什么都好吃。"]])]);
/* 8 · Cat secret agent */
film(8,[
SC("roof",6,[A("A",40,GY,90,GY,{d0:.3}),A("B",320,GY,270,GY,{fl:1,d0:.3}),A("🐱",20,GY-4,330,GY-4,{sz:44,d0:.3})],[E("🕶️",120,GY-80,26,"bob")],[["N","夜晚的屋顶。代号『喵』，出动。"],["B","目标：潜入鱼罐头大楼。"],["A","收到，特工猫已就位。"]]),
SC("roof",7,[A("A",70,GY,70,GY),A("🐱",60,GY-4,300,GY-4,{sz:44,d0:.5,jmp:1})],[E("🧶",260,GY-14,34,"spin"),E("🔴",120,GY-60,18,"twk",{n:5,xw:200}),E("💭",110,GY-130,26,"pulse",{at:2})],[["A","前方有激光防线！"],["🐱","喵？（那只是毛线团）"],["N","激光？不过是毛线团。"]]),
SC("roof",6,[A("🐱",60,GY-4,230,GY-4,{sz:44,d0:.2})],[E("🏢",290,GY-50,150,"bob"),E("🚪",290,GY-14,34,"pulse",{at:3})],[["N","特工猫，潜入大楼。"],["A","通讯良好，继续前进。"]]),
SC("roof",7,[A("🐱",180,GY-4,180,GY-4,{sz:56,jmp:1})],[E("🥫",180,GY-92,64,"pulse"),E("✨",180,GY-130,30,"rise",{n:6,xw:90,at:1,hh:60}),E("😽",250,GY-90,40,"bob",{at:2.5,fi:1})],[["🐱","喵呜～（找到了）"],["N","任务目标：鱼罐头，到手。"]]),
SC("roof",8,[A("A",130,GY,140,GY),A("B",210,GY,200,GY,{fl:1}),A("🐱",175,GY-4,175,GY-4,{sz:44,jmp:1})],[E("💗",175,GY-120,24,"rise",{n:6,xw:70,hh:100}),E("🌟",60,100,26,"twk",{n:4,xw:240})],[["B","任务完成，特工回家撒娇啦。"],["A","世界和平，全靠这只猫。"],["N","可爱，就是最强的武器。"]])]);
/* 9 · Forest concert */
film(9,[
SC("forest",6,[],[E("🦌",-20,GY-10,64,"",{x1:60,y1:GY-10,dur:2,at:.3}),E("🐇",380,GY-4,46,"",{x1:260,y1:GY-4,dur:2,at:.8,fl:1}),E("🐦",180,120,34,"bob",{at:1.5,fi:1})],[["N","森林里，每个动物都有一件乐器。"],["N","今晚，它们要开一场音乐会。"]]),
SC("forest",7,[],[E("🦌",90,GY-10,64,"bob"),E("🎻",120,GY-30,40,"bob"),E("🐇",250,GY-4,46,"jump"),E("🥁",240,GY-34,36,"pulse"),E("🎵",150,GY-90,28,"rise",{n:6,xw:160,hh:120})],[["🦌","一、二、三——"],["🐇","咚！咚！咚咚咚！"]]),
SC("forest",6,[],[E("🐦",60,150,34,"bob"),E("🐦",130,130,34,"bob"),E("🐦",210,150,34,"bob"),E("🐦",290,130,34,"bob"),E("🎶",180,100,30,"rise",{n:7,xw:260,hh:100}),E("🍃",20,100,24,"drift",{n:5,v:36})],[["N","小鸟们站在树枝上，唱起了合唱。"],["N","风也加入了，叶子沙沙地伴奏。"]]),
SC("forest",8,[A("A",150,GY+14,150,GY+14,{sw:0}),A("B",205,GY+14,205,GY+14,{fl:1})],[E("🎵",180,GY-70,26,"rise",{n:6,xw:80,hh:100}),E("✨",180,60,24,"twk",{n:6,xw:300})],[["B","好好听……"],["A","靠近一点，听得更清楚。"]]),
SC("forest",8,[A("A",130,GY,150,GY,{jmp:1}),A("B",230,GY,210,GY,{jmp:1,fl:1})],[E("💗",180,GY-100,24,"rise",{n:7,xw:70,hh:130}),E("🎻",70,GY-30,36,"bob"),E("🎵",290,GY-90,26,"rise",{n:5,xw:60,hh:100})],[["N","他们跟着旋律，跳起了舞。"],["N","一首曲子，唱给最爱的人。"]])]);
/* 10 · Time post office */
film(10,[
SC("post",6,[A("B",230,GY,230,GY,{fl:1}),A("🦉",100,GY-4,100,GY-4,{sz:48})],[E("✉️",200,GY-60,26,"bob")],[["N","有一家邮局，只收寄往过去的信。"],["🦉","欢迎光临，今天想寄给哪一年？"]]),
SC("post",7,[A("B",200,GY,200,GY,{fl:1})],[E("✍️",160,GY-90,36,"bob"),E("📄",170,GY-50,40,"pulse",{at:1})],[["B","给十年前的自己……"],["B","别怕，会有一个很好的人，来到你身边。"]]),
SC("post",6,[A("🦉",100,GY-4,100,GY-4,{sz:48})],[E("🕰️",180,100,70,"spin"),E("✉️",190,GY-30,34,"",{x1:260,y1:100,dur:3.5,at:.5}),E("✨",190,GY-30,22,"twk",{n:8,xw:80,at:.5})],[["N","信封被时钟吞没，飞向了过去……"],["🦉","寄出去了，请放心。"]]),
SC("post",7,[A("B",110,GY,160,GY,{wk:1,d0:.5})],[E("💌",260,GY-80,54,"pulse",{fi:1}),E("🌅",180,60,30,"twk")],[["N","十年前的邮箱里，多了一封信。"],["B","「别怕，十年后有个人会爱你」"]]),
SC("post",8,[A("A",60,GY,150,GY,{wk:1,d0:.3}),A("B",290,GY,200,GY,{wk:1,d0:.3,fl:1})],[E("💌",185,GY-130,40,"bob",{at:3}),E("💗",180,GY-100,22,"rise",{n:6,xw:70,at:3,hh:100})],[["A","这封信，我替你收到了。"],["B","原来，你一直都在。"],["N","写给你的信，永远不嫌多。"]])]);
/* 11 · Treasure island */
film(11,[
SC("beach",6,[A("A",110,GY+6,130,GY+6),A("B",230,GY+6,215,GY+6,{fl:1})],[E("🗺️",180,GY-100,76,"bob"),E("🏝️",320,170,40,"bob")],[["A","一张破旧的藏宝图，一座无人的岛！"],["B","出发，寻宝！"]]),
SC("beach",6,[A("A",40,GY+6,110,GY+6,{wk:1,d0:.3}),A("B",10,GY+6,80,GY+6,{wk:1,d0:.4})],[E("🦀",250,GY+30,38,"jump"),E("➡️",250,GY-40,40,"spin",{at:2.5})],[["B","咦，箭头怎么突然转弯了？"],["N","一只小螃蟹，偷偷把箭头拧歪了。"]]),
SC("beach",7,[A("A",130,GY+6,130,GY+6,{jmp:1}),A("B",230,GY+6,230,GY+6,{jmp:1,fl:1})],[E("⛏️",180,GY-60,50,"shake"),E("🟤",180,GY,18,"rise",{n:8,xw:50,hh:80}),E("☀️",300,50,44,"bob")],[["N","他们挖了一天，两天，三天……"],["A","这下面一定有宝藏！"]]),
SC("beach",6,[A("A",140,GY+6,140,GY+6),A("B",220,GY+6,220,GY+6,{fl:1})],[E("🥥",180,GY-20,56,"grow"),E("💥",180,GY-60,34,"pulse",{at:1.5,to:3})],[["A","……是椰子。"],["B","哈哈哈哈，是椰子！"]]),
SC("beach",8,[A("A",145,GY+6,150,GY+6),A("B",210,GY+6,205,GY+6,{fl:1})],[E("🌅",180,100,90,"pulse"),E("🥥",180,GY+30,36,""),E("💗",180,GY-120,22,"rise",{n:5,xw:60,at:1,hh:90})],[["B","最大的宝藏，是这一趟旅行吧。"],["A","陪你冒险，就是最大的宝藏。"],["N","日落时，海风里都是笑声。"]])]);

/* The three classic films get real stories too */
function film2(id,f,sc){sc.forEach(fixS);GAMES[id]=mkFilm(0,f,sc)}
film2("movieR",["浪漫爱情片","🎬","爱情经典",0,0,0,0,"银幕里的两个人，和银幕外的你们，一样甜。",8],[
SC("town",6,[A("A",-30,GY+10,120,GY+10,{wk:1,d0:.2}),A("B",400,GY+10,250,GY+10,{wk:1,fl:1,d0:.2})],[E("🍰",185,GY-40,40,"bob",{at:2.5,fi:1})],[["N","小镇的傍晚，两个陌生人走向同一家蛋糕店。"],["A","请问，还有草莓蛋糕吗？"],["B","只剩最后一块了。"]]),
SC("town",6,[A("A",130,GY+10,130,GY+10),A("B",240,GY+10,240,GY+10,{fl:1})],[E("🍰",185,GY-40,44,"pulse"),E("⚡",185,GY-100,34,"twk",{n:3,xw:40}),E("😳",185,GY-130,26,"bob",{at:2})],[["A","你先吧。"],["B","不，你先。"],["N","两只手，同时伸向了同一块蛋糕。"]]),
SC("forest",7,[A("A",130,GY+14,130,GY+14),A("B",215,GY+14,215,GY+14,{fl:1})],[E("🧺",180,GY+10,44,""),E("🍰",180,GY-30,38,"bob"),E("🦋",60,150,28,"drift",{n:3,v:24})],[["B","那就一人一半吧。"],["A","其实，我只是想找个理由和你说话。"],["N","一块蛋糕，成了他们的第一次约会。"]]),
SC("beach",7,[A("A",120,GY+6,130,GY+6),A("B",230,GY+6,220,GY+6,{fl:1})],[E("🌅",180,100,90,"pulse"),E("💗",180,GY-120,24,"rise",{n:6,xw:60,at:1.5,hh:110})],[["B","日落真美。"],["A","没你好看。"],["N","海风吹过，谁都没有说话，却什么都懂了。"]]),
SC("sakura:0",8,[A("A",140,GY,150,GY),A("B",220,GY,210,GY,{fl:1})],[E("🌸",40,40,22,"fall",{n:8,xw:300}),E("💞",180,GY-130,28,"rise",{n:6,xw:50,at:1,hh:110})],[["A","以后每年，我都陪你吃蛋糕。"],["B","好，一言为定。"],["N","银幕里的两个人，和银幕外的你们，一样甜。"]])]);
film2("movieC",["搞笑喜剧片","😂","喜剧经典",0,0,0,0,"笑到肚子疼的时间，也是最珍贵的时间。",6],[
SC("kitchen",6,[A("A",110,GY,130,GY,{jmp:1}),A("B",240,GY,230,GY,{fl:1,jmp:1})],[E("🍳",180,GY-70,46,"shake"),E("🔥",180,GY-110,38,"pulse",{at:2}),E("😱",180,60,28,"bob",{at:2})],[["N","今天的约会：一起做晚饭。"],["A","你不是说你会煎蛋吗？！"],["B","我说的是……会煎，没说会煎熟！"]]),
SC("kitchen",6,[A("A",90,GY,230,GY,{wk:1,d0:.3}),A("B",300,GY,260,GY,{fl:1,d0:.3,jmp:1})],[E("🧯",120,GY-40,44,"shake"),E("💨",180,GY-60,50,"pulse",{at:2.5}),E("🫧",200,GY-90,30,"rise",{n:8,xw:200,at:2.5,hh:140})],[["A","灭火器！灭火器在哪！"],["N","砰——整个厨房变成了泡泡浴。"],["B","……现在，可以点外卖了。"]]),
SC("town",6,[A("A",30,GY+10,200,GY+10,{wk:1,d0:.3}),A("B",-20,GY+10,150,GY+10,{wk:1,d0:.4})],[E("🍌",235,GY+34,40,"pulse"),E("💥",235,GY,30,"pulse",{at:3.4,to:5})],[["B","外卖到了，我去拿！"],["A","小心，前面有……"],["N","哇啊啊啊——滑倒了。"]]),
SC("beach",7,[A("A",120,GY+6,150,GY+6,{wk:1}),A("B",250,GY+6,230,GY+6,{fl:1})],[E("🍦",200,GY-60,40,"bob",{to:3}),E("🐦",340,60,46,"",{x1:60,y1:60,dur:2.5,at:3,fl:0}),E("🍦",340,60,30,"",{x1:60,y1:60,dur:2.5,at:3})],[["B","我的冰淇淋！"],["N","海鸥：「谢谢招待。」"],["A","它飞得比你跑得快哎。"]]),
SC("forest",8,[A("A",130,GY+14,140,GY+14,{jmp:1}),A("B",230,GY+14,220,GY+14,{fl:1,jmp:1})],[E("🐜",180,GY+4,22,"drift",{n:6,v:20}),E("😂",180,100,30,"rise",{n:5,xw:100,hh:80}),E("🧺",180,GY+10,44,"")],[["A","算了，野餐也被蚂蚁抢了。"],["B","哈哈哈哈哈！"],["N","笑到肚子疼的时间，也是最珍贵的时间。"]])]);
film2("movieA",["冒险大片","🚀","冒险经典",0,0,0,0,"一起冒险过的人，一定会一直走下去。",7],[
SC("jungle",6,[A("A",-20,GY,110,GY,{wk:1,d0:.2}),A("B",-70,GY,60,GY,{wk:1,d0:.3})],[E("🗺️",270,GY-40,54,"pulse",{at:2.5,fi:1}),E("🦜",150,100,34,"bob")],[["N","古老的丛林里，藏着一张失落的星图。"],["B","看！树洞里有东西。"],["A","是地图……通向星星的地图！"]]),
SC("beach",6,[A("A",120,GY+6,130,GY+6),A("B",240,GY+6,230,GY+6,{fl:1})],[E("⛵",360,250,80,"bob",{x1:170,y1:250,dur:3,fl:1}),E("🌊",90,250,30,"drift",{n:4,v:20})],[["A","星图的第一站，在海的那一边。"],["B","出发吧，船长！"]]),
SC("sea",7,[A("A",70,130,160,220,{sw:1,d0:.3}),A("B",30,100,110,190,{sw:1,d0:.4})],[E("🫧",60,320,22,"rise",{n:8,xw:300,hh:300}),E("🐙",290,GY-20,80,"bob"),E("🗝️",250,GY-70,34,"pulse",{at:2})],[["N","海底深处，守着钥匙的是一只大章鱼。"],["A","它在睡觉，别吵醒它！"],["B","嘘……拿到了。"]]),
SC("snow",7,[A("A",60,GY,160,GY,{wk:1,d0:.2}),A("B",30,GY,100,GY,{wk:1,d0:.3})],[E("🏔️",170,GY-110,190,"bob"),E("🗝️",170,GY-120,30,"twk",{at:3})],[["N","风雪中的山顶，是星图的第二站。"],["B","好冷……抓紧我的手。"],["A","不会松开的。"]]),
SC("space",9,[A("A",120,GY,160,GY,{jmp:1}),A("B",250,GY,210,GY,{fl:1,jmp:1})],[E("🌠",180,80,60,"pulse"),E("⭐",180,60,24,"twk",{n:8,xw:300}),E("🚀",100,200,40,"",{x1:300,y1:30,dur:4,at:2})],[["N","钥匙转动，星图亮了——星星就在眼前。"],["A","我们做到了！"],["B","下一次，去哪里冒险？"],["N","一起冒险过的人，一定会一直走下去。"]])]);

/* Interactive films: before the last scene you choose between two endings (a partner's choice is synced) */
function addChoice(i,q,o,t,alt){var fs=FS[i],last=fs.pop();fixS(alt);fs.push({ch:1,q:q,o:o,t:t,e:[[last],[alt]]});GAMES["film"+i]=mkFilm(i,FILMS[i],fs)}
addChoice(0,"飞船燃料不多了，你们要去哪里？",["一起降落在她的星球","一起回到地球看极光"],["在她的星球上，他们种下了第一朵花。","在地球的雪夜里，他们看见了此生最美的极光。"],
SC("snow",8,[A("A",130,GY,150,GY),A("B",230,GY,210,GY,{fl:1})],[E("🌌",180,100,100,"pulse"),E("✨",180,60,24,"twk",{n:8,xw:300}),E("💗",180,GY-120,24,"rise",{n:5,xw:60,at:1,hh:100})],[["B","这就是你说的极光吗？"],["A","嗯，我一直想带你来看。"],["N","亿万光年的信号，终于落在同一片星空下。"]]));
addChoice(1,"第十年的约定，你们想在哪里再见？",["还在这棵樱花树下","去海边看日出"],["年年花开，年年有你。","约定换了地方，爱没有变。"],
SC("beach",8,[A("A",130,GY+6,150,GY+6),A("B",230,GY+6,210,GY+6,{fl:1})],[E("🌅",180,110,100,"pulse"),E("🌸",180,40,22,"fall",{n:6,xw:300}),E("💞",180,GY-120,24,"rise",{n:5,xw:50,at:1,hh:100})],[["B","这次的约定，在海边。"],["A","樱花会飘到海上吗？"],["N","约定换了地方，爱没有变。"]]));
addChoice(2,"海龟邀请你们留下做客，你们……",["留下来听它讲故事","带着信回到海面"],["最深的海底，也有光。","带着一封信，他们浮回了阳光里。"],
SC("sea",8,[A("A",100,300,160,120,{sw:1,d0:.4}),A("B",50,330,210,150,{sw:1,d0:.5,fl:1})],[E("☀️",180,40,70,"pulse"),E("💌",190,110,40,"bob"),E("🫧",60,340,22,"rise",{n:8,xw:300,hh:320}),E("🐢",300,260,50,"bob",{fl:1})],[["A","再见啦，海龟爷爷！"],["🐢","常来玩哦。"],["N","带着一封信，他们浮回了阳光里。"]]));
addChoice(4,"对这只偷吃的小馋猫，你们决定……",["原谅它，一起分蛋糕","收养它当侦探助手"],["每个谜底，都有你的笑。","小镇侦探事务所，多了一位新成员。"],
SC("town",8,[A("A",130,GY+10,140,GY+10),A("B",230,GY+10,220,GY+10,{fl:1})],[E("🐱",182,GY-4,56,"bob"),E("🕵️",182,GY-60,34,"pulse"),E("🔍",250,GY-50,38,"bob"),E("💗",182,GY-110,22,"rise",{n:4,xw:50,hh:70})],[["A","从今天起，你是我们的侦探助手。"],["🐱","喵！（接受）"],["N","小镇侦探事务所，多了一位新成员。"]]));
addChoice(5,"小恐龙的妈妈找来了，你们……",["把小恐龙送回妈妈身边","再陪它玩一会儿"],["于是，他们多了一群恐龙朋友。","他们陪着小恐龙，看完了丛林里最后的夕阳。"],
SC("jungle",8,[A("A",130,GY,140,GY,{jmp:1}),A("B",230,GY,220,GY,{jmp:1,fl:1})],[E("🦖",182,GY-4,48,"jump"),E("🌅",300,90,70,"pulse"),E("🦕",330,GY-30,100,"bob",{fl:1}),E("🎵",182,GY-100,24,"rise",{n:4,xw:60,hh:80})],[["A","再玩一会儿，就一会儿。"],["🦖","（开心地转圈）"],["N","他们陪着小恐龙，看完了丛林里最后的夕阳。"]]));
addChoice(7,"决赛的最后一道菜，要做……",["甜甜的拉面","辣辣的饺子"],["和你一起吃，什么都好吃。","辣到流眼泪，也要一起笑。"],
SC("kitchen",8,[A("A",120,GY,130,GY,{jmp:1}),A("B",240,GY,230,GY,{jmp:1,fl:1})],[E("🥟",180,GY-70,60,"pulse"),E("🌶️",180,100,30,"fall",{n:6,xw:80,hh:220}),E("🥵",180,60,32,"bob"),E("😂",180,GY-130,24,"rise",{n:3,xw:80,hh:60})],[["A","好辣好辣！水！"],["B","辣到流眼泪……还想再来一个！"],["N","辣到流眼泪，也要一起笑。"]]));
addChoice(8,"任务完成了，特工猫要……",["回家撒娇","继续下一个任务"],["可爱，就是最强的武器。","下一站：鱼市场。特工猫，出发。"],
SC("roof",8,[A("A",110,GY,120,GY),A("B",250,GY,240,GY,{fl:1}),A("🐱",180,GY-4,180,GY-4,{sz:48,jmp:1})],[E("🐟",290,150,70,"bob"),E("🌙",70,80,40,"bob"),E("❗",180,GY-90,26,"pulse")],[["B","新情报：鱼市场里有新鲜的大鱼。"],["A","特工猫，下一站就是那里。"],["N","下一站：鱼市场。特工猫，出发。"]]));
addChoice(11,"夕阳下，你们决定……",["在岛上多住一晚","乘船回家"],["日落时，海风里都是笑声。","回家的船上，他们哼了一路的歌。"],
SC("beach",8,[A("A",110,GY+6,130,GY+6),A("B",250,GY+6,230,GY+6,{fl:1})],[E("⛵",350,250,70,"bob",{x1:210,y1:250,dur:4,fl:0}),E("🎵",180,GY-90,24,"rise",{n:5,xw:100,hh:100}),E("🌅",180,90,90,"pulse")],[["A","回家的路，也是旅行的一部分。"],["B","一起唱首歌吧。"],["N","回家的船上，他们哼了一路的歌。"]]));
})();
