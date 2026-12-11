/* ---- Shop interiors: a small animated picture at the top of every shop panel ----
   Five scene kinds (counter shop, arcade booth, stage room, outdoor place, water world, dark hall) are
   filled in from a table, so every shop gets its own colours, props and moving details. */
var SI={};
(function(){
var W=340,H=140;
function R(c,x,y,w,h,r,f){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function B(c,x,y,rx,ry,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
function E(c,s,x,y,z){c.font=z+"px serif";c.textAlign="center";c.textBaseline="middle";c.fillText(s,x,y);c.textBaseline="alphabetic"}
function LG(c,y0,y1,a,b){var g2=c.createLinearGradient(0,y0,0,y1);g2.addColorStop(0,a);g2.addColorStop(1,b);return g2}
function glow(c,x,y,r,rgb,a){var g2=c.createRadialGradient(x,y,0,x,y,r);g2.addColorStop(0,"rgba("+rgb+","+a+")");g2.addColorStop(1,"rgba("+rgb+",0)");c.fillStyle=g2;c.fillRect(x-r,y-r,r*2,r*2)}
function wall(c,o){c.fillStyle=LG(c,0,100,o[1],o[2]||o[1]);c.fillRect(0,0,W,100);var i,j;
if(o[0]=="stripe"){c.fillStyle="rgba(255,255,255,.22)";for(i=0;i<W;i+=26)c.fillRect(i,0,13,100)}
else if(o[0]=="brick"){c.strokeStyle="rgba(0,0,0,.12)";c.lineWidth=1;for(j=0;j<7;j++){c.beginPath();c.moveTo(0,j*15);c.lineTo(W,j*15);c.stroke();for(i=(j%2)*20;i<W;i+=40){c.beginPath();c.moveTo(i,j*15);c.lineTo(i,j*15+15);c.stroke()}}}
else if(o[0]=="wood"){c.strokeStyle="rgba(60,30,10,.14)";c.lineWidth=1.5;for(i=0;i<W;i+=22){c.beginPath();c.moveTo(i,0);c.lineTo(i,100);c.stroke()}}
else if(o[0]=="dots"){c.fillStyle="rgba(255,255,255,.35)";for(j=0;j<5;j++)for(i=0;i<14;i++)B(c,i*26+(j%2)*13+8,j*22+12,3,3,"rgba(255,255,255,.4)")}
else if(o[0]=="tile"){c.strokeStyle="rgba(255,255,255,.4)";c.lineWidth=1.5;for(i=0;i<W;i+=20){c.beginPath();c.moveTo(i,0);c.lineTo(i,100);c.stroke()}for(j=0;j<100;j+=20){c.beginPath();c.moveTo(0,j);c.lineTo(W,j);c.stroke()}}
R(c,0,92,W,9,0,"rgba(0,0,0,.14)")}
function floor(c,o){c.fillStyle=LG(c,100,H,o[1],o[2]);c.fillRect(0,100,W,40);var i;
if(o[0]=="wood"){c.strokeStyle="rgba(60,30,10,.18)";c.lineWidth=1;for(i=0;i<W;i+=34){c.beginPath();c.moveTo(i,100);c.lineTo(i-14,H);c.stroke()}c.beginPath();c.moveTo(0,120);c.lineTo(W,120);c.stroke()}
else if(o[0]=="check"){for(i=0;i<W/20;i++)for(var j=0;j<2;j++)if((i+j)%2)R(c,i*20,100+j*20,20,20,0,"rgba(255,255,255,.22)")}
else if(o[0]=="stone"){c.strokeStyle="rgba(0,0,0,.1)";for(i=0;i<W;i+=30){c.beginPath();c.moveTo(i,100);c.lineTo(i-10,H);c.stroke()}}
else if(o[0]=="carpet"){c.fillStyle="rgba(255,255,255,.1)";for(i=0;i<W;i+=16)c.fillRect(i,100,8,40)}}
function lamp(c,x,t,rgb){c.strokeStyle="rgba(80,50,30,.6)";c.lineWidth=1.5;c.beginPath();c.moveTo(x,0);c.lineTo(x,20);c.stroke();c.fillStyle="#f6d98a";c.beginPath();c.moveTo(x-9,32);c.lineTo(x+9,32);c.lineTo(x+5,20);c.lineTo(x-5,20);c.closePath();c.fill();glow(c,x,34,46,rgb||"255,226,150",.35+Math.sin(t*2+x)*.04)}
function win(c,x,y,w,h,t,night){R(c,x-3,y-3,w+6,h+6,6,"#fff7ea");c.save();c.beginPath();c.roundRect(x,y,w,h,4);c.clip();c.fillStyle=night?LG(c,y,y+h,"#2a3a6a","#6a7ab0"):LG(c,y,y+h,"#9fd8ff","#e8f6ff");c.fillRect(x,y,w,h);if(night){for(var i=0;i<6;i++)B(c,x+6+i*(w/6),y+8+(i%3)*9,1.2,1.2,"#fff")}else{B(c,x+w*.72,y+h*.28,7,7,"#ffe27a");B(c,x+((t*4)%(w+30))-15,y+h*.55,10,5,"rgba(255,255,255,.9)")}c.restore();c.strokeStyle="#fff7ea";c.lineWidth=2;c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.moveTo(x,y+h/2);c.lineTo(x+w,y+h/2);c.stroke()}
function fx(c,k,t,cx,cy){var i,p;
if(k=="steam")for(i=0;i<5;i++){p=(t*.35+i/5)%1;B(c,cx-60+i*30+Math.sin(t*2+i)*4,cy-p*40,5+p*6,5+p*6,"rgba(255,255,255,"+(.5-p*.5)+")")}
else if(k=="bubbles")for(i=0;i<9;i++){p=(t*.25+i/9)%1;c.strokeStyle="rgba(255,255,255,"+(.7-p*.7)+")";c.lineWidth=1.3;c.beginPath();c.arc(20+i*37+Math.sin(t+i)*6,130-p*120,3+(i%3)*2,0,7);c.stroke()}
else if(k=="petals")for(i=0;i<10;i++){p=(t*.18+i/10)%1;B(c,(i*47+p*60)%W,p*130,3.5,2,"rgba(255,170,190,"+(1-p*.4)+")")}
else if(k=="snow")for(i=0;i<14;i++){p=(t*.2+i/14)%1;B(c,(i*29+Math.sin(t+i)*8)%W,p*135,2,2,"rgba(255,255,255,.85)")}
else if(k=="sparkle")for(i=0;i<8;i++){c.globalAlpha=Math.max(0,Math.sin(t*2.4+i*1.9));E(c,"✨",24+i*41%W,18+(i*37)%70,12);c.globalAlpha=1}
else if(k=="candle")for(i=0;i<2;i++)glow(c,120+i*100,82,38,"255,190,90",.3+Math.sin(t*9+i)*.08);
else if(k=="confetti")for(i=0;i<16;i++){p=(t*.22+i/16)%1;c.fillStyle=["#ff7a8a","#ffd36e","#7aa8ff","#9bd67a","#c79bff"][i%5];c.fillRect((i*23+Math.sin(t*2+i)*10)%W,p*135,4,6)}
else if(k=="stars"){for(i=0;i<14;i++){c.globalAlpha=.4+.6*Math.abs(Math.sin(t*1.6+i*1.7));B(c,(i*53)%W,8+(i*29)%60,1.3,1.3,"#fff")}c.globalAlpha=1;p=(t*.25)%1;if(p<.4){c.strokeStyle="rgba(255,255,255,"+(1-p*2.5)+")";c.lineWidth=2;c.beginPath();c.moveTo(60+p*300,10+p*80);c.lineTo(40+p*300,p*80);c.stroke()}}
else if(k=="fire"){glow(c,cx,cy,50,"255,160,60",.35+Math.sin(t*10)*.08);E(c,"🔥",cx,cy-4+Math.sin(t*12)*2,26+Math.sin(t*9)*2)}
else if(k=="hearts")for(i=0;i<5;i++){p=(t*.22+i/5)%1;c.globalAlpha=1-p;E(c,"💗",40+i*60+Math.sin(t+i)*10,120-p*100,13);c.globalAlpha=1}
else if(k=="notes")for(i=0;i<5;i++){p=(t*.25+i/5)%1;c.globalAlpha=1-p;E(c,["♪","♫","♬"][i%3],40+i*58+Math.sin(t*1.5+i)*10,110-p*90,16);c.globalAlpha=1}
else if(k=="paint")for(i=0;i<8;i++){c.globalAlpha=.5+.5*Math.sin(t*2+i);B(c,30+i*40,14+(i*23)%40,4,4,["#ff7a8a","#7aa8ff","#ffd36e","#9bd67a"][i%4]);c.globalAlpha=1}
else if(k=="fireworks"){var kk=Math.floor(t/1.6),pp=(t%1.6)/1.6,sd=Math.sin(kk*91.7)*43758.5,rx=sd-Math.floor(sd);for(i=0;i<16;i++){var a=i*.3927,r=pp*38;c.globalAlpha=Math.max(0,1-pp);B(c,60+rx*220+Math.cos(a)*r,34+((rx*7)%1)*20+Math.sin(a)*r+pp*pp*10,2.2,2.2,["#ff7a8a","#ffd36e","#7aa8ff","#9bd67a","#c79bff"][kk%5])}c.globalAlpha=1}
else if(k=="butterfly")for(i=0;i<3;i++)E(c,"🦋",60+i*100+Math.sin(t*1.1+i*2)*30,40+Math.sin(t*1.7+i)*14,15);
else if(k=="balloons")for(i=0;i<4;i++){p=(t*.08+i/4)%1;E(c,["🎈","🎈","🎈","🎈"][i],50+i*70+Math.sin(t+i)*8,135-p*150,22)}
else if(k=="ripple")for(i=0;i<3;i++){p=(t*.3+i/3)%1;c.strokeStyle="rgba(255,255,255,"+(.6-p*.6)+")";c.lineWidth=1.5;c.beginPath();c.ellipse(90+i*80,118+(i%2)*8,8+p*22,2+p*6,0,0,7);c.stroke()}}
function vig(c){var g2=c.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,W*.62);g2.addColorStop(0,"rgba(0,0,0,0)");g2.addColorStop(1,"rgba(40,20,10,.22)");c.fillStyle=g2;c.fillRect(0,0,W,H)}
/* kinds */
var K={
counter:function(c,s,t){wall(c,s.w);floor(c,s.f);if(s.win!==0)win(c,24,14,50,42,t,s.night);var rows=2,i,j,sh=s.sh||["🍞"];for(j=0;j<rows;j++){var y=26+j*26;R(c,100,y+14,160,5,2,"#b98355");for(i=0;i<6;i++)E(c,sh[(i+j*2)%sh.length],112+i*27,y+4+Math.sin(t*2+i)*.8,18)}
lamp(c,90,t,s.lg);lamp(c,170,t,s.lg);lamp(c,250,t,s.lg);
R(c,288,30,38,28,4,"#fff7ea");R(c,290,32,34,24,3,s.cn[0]);c.fillStyle="#fff";c.font="bold 11px sans-serif";c.textAlign="center";c.fillText(s.sg||"",307,48);
E(c,s.st||"🧑‍🍳",170,66+Math.sin(t*2.2)*2,34);
R(c,52,88,236,38,8,s.cn[0]);R(c,46,82,248,11,5,s.cn[1]);c.fillStyle="rgba(255,255,255,.18)";for(i=0;i<9;i++)c.fillRect(60+i*25,98,12,22);
var it=s.it||["🍰"];for(i=0;i<3;i++)E(c,it[i%it.length],104+i*66,74+Math.sin(t*2+i)*1.2,22);
E(c,"👫",300,116+Math.abs(Math.sin(t*3))*-2,28);if(s.pl)E(c,s.pl,30,112,26);fx(c,s.fx,t,170,76)},
arcade:function(c,s,t){c.fillStyle=LG(c,0,100,"#241a45","#4a2f7a");c.fillRect(0,0,W,100);var i,hue=(t*60)%360;c.strokeStyle="hsla("+hue+",90%,65%,.8)";c.lineWidth=3;c.beginPath();c.moveTo(0,12);c.lineTo(W,12);c.stroke();c.strokeStyle="hsla("+(hue+120)%360+",90%,65%,.6)";c.beginPath();c.moveTo(0,92);c.lineTo(W,92);c.stroke();
floor(c,["carpet","#3a2a6a","#251a4a"]);R(c,70,6,200,24,12,s.col);glow(c,170,18,90,"255,255,255",.18);c.fillStyle="#fff";c.font="bold 15px sans-serif";c.textAlign="center";c.fillText(s.sg,170,24);
for(i=0;i<3;i++){var x=22+i*100;R(c,x,40,92,84,10,s.col);R(c,x+8,48,76,52,6,"#1a1230");glow(c,x+46,74,46,"255,220,140",.25+Math.sin(t*3+i)*.06);E(c,s.m[i%s.m.length],x+46,74+Math.sin(t*2+i*1.3)*4,34);for(var k=0;k<3;k++)B(c,x+20+k*18,112,4,4,["#ff7a8a","#ffd36e","#7aa8ff"][k])}
fx(c,s.fx||"sparkle",t,170,70)},
stage:function(c,s,t){wall(c,s.w);floor(c,s.f);var i;c.save();c.globalAlpha=.22+Math.sin(t*1.5)*.05;c.fillStyle=s.lt||"#fff3b0";c.beginPath();c.moveTo(150,0);c.lineTo(190,0);c.lineTo(250,110);c.lineTo(90,110);c.closePath();c.fill();c.restore();B(c,170,112,70,10,"rgba(0,0,0,.14)");
(s.side||[]).forEach(function(e,j){E(c,e,[40,300,70,270][j%4],[60,60,104,104][j%4]+Math.sin(t*1.6+j)*2,24)});E(c,s.big,170,68+Math.sin(t*2)*3,s.z||58);E(c,"👫",170,116,26);fx(c,s.fx,t,170,80)},
outdoor:function(c,s,t){c.fillStyle=LG(c,0,100,s.sk[0],s.sk[1]);c.fillRect(0,0,W,100);var i;if(s.night){fx(c,"stars",t,0,0);B(c,290,24,12,12,"#fff7d0");B(c,295,21,10,10,s.sk[0])}else{glow(c,280,22,50,"255,240,170",.5);B(c,280,22,13,13,"#ffe27a");for(i=0;i<3;i++)B(c,((t*5+i*130)%(W+80))-40,22+i*14,22,8,"rgba(255,255,255,.85)")}
c.fillStyle=s.h1||"#9ed89a";c.beginPath();c.moveTo(0,84);for(i=0;i<=W;i+=10)c.lineTo(i,76+Math.sin(i/46)*8);c.lineTo(W,100);c.lineTo(0,100);c.fill();c.fillStyle=LG(c,96,H,s.gr[0],s.gr[1]);c.fillRect(0,96,W,44);
(s.pr||[]).forEach(function(q,j){var m=q[4]=="sway"?Math.sin(t*1.4+j)*3:q[4]=="bob"?Math.sin(t*2+j)*3:q[4]=="float"?Math.sin(t*.9+j)*7:0;if(q[4]=="sway")c.save();E(c,q[0],q[1]+(q[4]=="sway"?m:0),q[2]+(q[4]=="sway"?0:m),q[3]);if(q[4]=="sway")c.restore()});E(c,"👫",s.cp?s.cp[0]:170,s.cp?s.cp[1]:112,26);fx(c,s.fx,t,s.fxp?s.fxp[0]:170,s.fxp?s.fxp[1]:108)},
water:function(c,s,t){c.fillStyle=LG(c,0,H,s.top,s.bot);c.fillRect(0,0,W,H);var i;c.save();c.globalAlpha=.12;c.fillStyle="#fff";for(i=0;i<5;i++){c.beginPath();c.moveTo(30+i*70,0);c.lineTo(60+i*70,0);c.lineTo(20+i*70+Math.sin(t+i)*10,H);c.lineTo(-10+i*70,H);c.closePath();c.fill()}c.restore();c.fillStyle=s.sand||"#f0dcaa";c.beginPath();c.moveTo(0,128);for(i=0;i<=W;i+=10)c.lineTo(i,124+Math.sin(i/20)*3);c.lineTo(W,H);c.lineTo(0,H);c.fill();
(s.dec||[]).forEach(function(q){E(c,q[0],q[1],q[2],q[3])});(s.fish||[]).forEach(function(f,j){var d=Math.sin(t*(.4+j*.13)+j*2),x=W/2+d*(120+j*8),y=24+(j*21)%80+Math.sin(t*1.3+j)*5;c.save();c.translate(x,y);if(Math.cos(t*(.4+j*.13)+j*2)>0)c.scale(-1,1);E(c,f,0,0,f.length>2?30:22);c.restore()});fx(c,"bubbles",t,0,0);if(s.cp!==0)E(c,"👫",s.cp||170,118,26);if(s.fx)fx(c,s.fx,t,170,100)},
hall:function(c,s,t){c.fillStyle=LG(c,0,H,"#1a1230","#2a1c48");c.fillRect(0,0,W,H);var i,sc=c.createLinearGradient(70,16,270,78);var h=(t*30)%360;sc.addColorStop(0,"hsl("+(s.hu+h*.2)+",70%,"+(46+Math.sin(t*2)*6)+"%)");sc.addColorStop(1,"hsl("+(s.hu+60)+",70%,30%)");R(c,64,10,212,70,6,"#0e0a1c");c.fillStyle=sc;c.beginPath();c.roundRect(70,16,200,58,4);c.fill();E(c,s.big,170,45+Math.sin(t*2)*3,40);if(s.sg){c.fillStyle="rgba(255,255,255,.9)";c.font="bold 12px sans-serif";c.textAlign="center";c.fillText(s.sg,170,70)}
R(c,40,8,24,82,4,"#8a2a46");R(c,276,8,24,82,4,"#8a2a46");c.save();c.globalAlpha=.1;c.fillStyle="#fff";c.beginPath();c.moveTo(170,0);c.lineTo(120,100);c.lineTo(220,100);c.closePath();c.fill();c.restore();
for(var j=0;j<2;j++)for(i=0;i<7;i++){R(c,28+i*44+j*14,92+j*22,32,18,[8,8,2,2],j?"#5a2a4a":"#6a3256")}E(c,"👫",170,108,26);fx(c,s.fx,t,170,90)}
};
var HI={cafe:["咖啡刚磨好，真香～","要不要来杯拿铁？"],flower:["今天的玫瑰特别新鲜","送给 TA 一束吧？"],bakery:["面包刚出炉！","小心烫，慢慢吃～"],ice:["冰淇淋要趁凉吃哦","今天想吃什么口味？"],cinema:["电影马上开场啦","记得带上爆米花"],dessert:["蛋糕要裱得漂亮点～","草莓今天特别甜"],gift:["想送 TA 什么呢？","丝带可以选喜欢的颜色"],wish:["心诚则灵哦","投个硬币，许个愿吧"],balloon:["气球别吹太大～","小心砰的一声！"],bookshop:["书要按类别放好哦","找到喜欢的书了吗？"],salon:["今天涂什么颜色？","指甲亮晶晶最好看"],boutique:["这件披风很适合你","换个造型试试？"],jewel:["宝石要切得刚刚好","每颗都独一无二"],aquarium:["小鱼们今天很活泼","海豚快要表演啦"],ktv:["来首歌吧～","麦克风已经备好了"],bowling:["瞄准，投！","全中的话有奖哦"],petsalon:["小家伙，要洗香香啦","泡泡来咯～"],mahjong:["来，坐下摸牌","今天谁坐庄？"],gym:["先热个身","羽毛球场有空位","来一局双打吗？"],hoopcourt:["来投个三分球！","三步上篮～","别忘了拉伸"],night:["烤串马上就好","小心烫，趁热吃"],toy:["拼图拼好就有奖励","这个玩具很好玩"],boardg:["飞机棋，来一局？","掷到六才能起飞哦"]};
var HD=["欢迎光临～","慢慢逛，不着急","今天也要开心哦","你们来啦！"],CM=["🐱","🐶","🐰","🦋","🐿️"];
function sidLive(c,id,t){var ls=HI[id]||HD,per=7,k=Math.floor(t/per),ph=t-k*per;if(ph<3.4){var a=Math.min(1,ph*3,(3.4-ph)*3),tx=ls[k%ls.length];c.save();c.globalAlpha=a;c.font="bold 11px sans-serif";var w=c.measureText(tx).width+18,x=170-w/2+((k*37)%60-30),y=8-(1-a)*4;R(c,x,y,w,22,11,"rgba(255,255,255,.94)");c.fillStyle="#6b3f3a";c.textAlign="center";c.fillText(tx,x+w/2,y+15);c.fillStyle="rgba(255,255,255,.94)";c.beginPath();c.moveTo(x+w/2-4,y+21);c.lineTo(x+w/2+4,y+21);c.lineTo(x+w/2,y+27);c.fill();c.restore()}
var cy=17,cp=t-Math.floor(t/cy)*cy,ci=Math.floor(t/cy);if(cp<5.5){var u=cp/5.5,dir=ci%2?-1:1,x=dir>0?-20+u*(W+40):W+20-u*(W+40);c.save();c.translate(x,128+Math.abs(Math.sin(t*9))*-4);if(dir<0)c.scale(-1,1);E(c,CM[ci%CM.length],0,0,20);c.restore()}
var d=new Date(),h=d.getHours()+d.getMinutes()/60;if(h>=19||h<5.5){c.fillStyle="rgba(24,28,80,.22)";c.fillRect(0,0,W,H);glow(c,60,40,70,"255,214,140",.22);glow(c,280,40,70,"255,214,140",.22)}else if(h>=17.5&&h<19){c.fillStyle="rgba(255,150,90,.1)";c.fillRect(0,0,W,H)}}
function siDraw(c,id,t){var s=SI[id];c.save();c.scale(2,2);if(!s){c.fillStyle=LG(c,0,H,"#fff0dc","#f6d9b8");c.fillRect(0,0,W,H);E(c,SHM[id]?SHM[id].e:"🏠",170,66,60)}else{K[s.k](c,s,t);vig(c);if(s.k!="water")sidLive(c,id,t)}c.restore()};window.siDraw=siDraw;
/* table: id -> scene spec */
function C(w,f,cn,it,sh,st,fx_,sg,o){var s={k:"counter",w:w,f:f,cn:cn,it:it,sh:sh,st:st,fx:fx_,sg:sg};for(var q in o||{})s[q]=o[q];return s}
function A(sg,col,m,fx_){return{k:"arcade",sg:sg,col:col,m:m,fx:fx_}}
function S(w,f,big,side,fx_,o){var s={k:"stage",w:w,f:f,big:big,side:side,fx:fx_};for(var q in o||{})s[q]=o[q];return s}
function O(sk,gr,pr,fx_,o){var s={k:"outdoor",sk:sk,gr:gr,pr:pr,fx:fx_};for(var q in o||{})s[q]=o[q];return s}
function Wt(top,bot,fish,dec,fx_,o){var s={k:"water",top:top,bot:bot,fish:fish,dec:dec,fx:fx_};for(var q in o||{})s[q]=o[q];return s}
function Hl(hu,big,sg,fx_){return{k:"hall",hu:hu,big:big,sg:sg,fx:fx_}}
var WD=["wood","#d9a066","#c98a52"],DAY=["#8fd0ff","#e6f6ff"],GR=["#9ed89a","#7cc578"];
SI.cafe=C(["stripe","#f6ead4","#ecd9b8"],WD,["#7a4a32","#a8693a"],["☕","🥐","🍰"],["🫖","☕","🍯","🥛"],"👩‍🍳","steam","咖啡");
SI.flower=C(["dots","#e8f5ec","#d4ecd9"],["stone","#d9d0b8","#c8bea4"],["#c98a5a","#e0a878"],["💐","🌷","🌻"],["🪴","🌿","🌸","🌺"],"🧑‍🌾","petals","鲜花",{pl:"🪴"});
SI.bakery=C(["wood","#f6dcb0","#ecc890"],WD,["#b8664a","#d9884a"],["🥖","🍞","🥐"],["🍞","🥨","🥯","🎂"],"👨‍🍳","steam","面包");
SI.ice=C(["tile","#d9f4f0","#c0e8e4"],["check","#fff7ea","#f5a3b5"],["#e87a98","#f5a3b5"],["🍦","🍧","🍨"],["🍦","🍧","🍨","🍭"],"🧑‍🍳","snow","冰淇淋");
SI.bento=C(["wood","#fbeed6","#f0dcb4"],WD,["#a84e2c","#c9663a"],["🍱","🍙","🥢"],["🍙","🍘","🍡","🥟"],"👨‍🍳","steam","便当");
SI.boba=C(["dots","#fdeaf1","#f9d4e2"],["check","#fff","#fcd9e6"],["#c85f8a","#f2a0c0"],["🧋","🍹","🧊"],["🧋","🍵","🍓","🥭"],"🧑‍🍳","bubbles","奶茶");
SI.noodle=C(["wood","#8a5a3a","#6a4228"],["wood","#a8764a","#8a5a3a"],["#3f4a5e","#5a6a82"],["🍜","🥟","🥢"],["🏮","🍜","🏮","🍶"],"👨‍🍳","steam","面馆",{lg:"255,170,100"});
SI.dessert=C(["dots","#ffeef4","#fbd9e6"],["check","#fff","#f9d4e2"],["#c85f8a","#f2a0c0"],["🍰","🍨","🧁"],["🍰","🧁","🍩","🍓"],"🧑‍🍳","hearts","甜点");
SI.choco=C(["brick","#7a4a30","#5a3422"],WD,["#4a2a1a","#6a3e28"],["🍫","🫕","🍬"],["🍫","🍬","🍭","🍩"],"🧑‍🍳","steam","巧克力");
SI.tea=C(["stripe","#e8dcf8","#cdb8ee"],["carpet","#7a62b8","#5a4a98"],["#6a52a8","#8a72c8"],["🫖","🍵","🔮"],["🔮","📜","🧪","🍃"],"🧙","sparkle","魔法",{night:1});
SI.resto=C(["stripe","#f0d4c8","#e0b8a8"],["check","#8a3a30","#6a2a24"],["#7a3a30","#a8584a"],["🕯️","🍷","🍽️"],["🍷","🍾","🥂","🍇"],"🤵","candle","餐厅",{lg:"255,180,100"});
SI.gift=C(["dots","#efe6fb","#dccbf5"],["carpet","#b8a0e8","#9a82d0"],["#7a5ab8","#a98ae0"],["🎁","🧸","💐"],["🎀","🧸","🎁","💝"],"🧑‍💼","sparkle","礼物");
SI.petshop=C(["tile","#d9f2ee","#bde6e0"],["check","#fff","#cfeee8"],["#3a8a82","#4fa8a0"],["🦴","🐟","🥫"],["🐕","🐈","🦴","🧶"],"🧑","hearts","宠物");
SI.petsalon=C(["tile","#e0f0ff","#c8e2f8"],["check","#fff","#d4e8f8"],["#5a9ad0","#7fb8e8"],["🛁","🧼","🫧"],["🧴","🧽","🧴","🪮"],"🧑‍⚕️","bubbles","美容");
SI.bookshop=C(["wood","#a8764a","#8a5a3a"],WD,["#546e3a","#6a8a4a"],["📚","📖","☕"],["📚","📕","📗","📘"],"🧑‍🏫","sparkle","书店");
SI.salon=C(["dots","#fff0f4","#fbd9e4"],["check","#fff","#fbd0dc"],["#d86a8a","#f08aa8"],["💅","💄","✨"],["💅","🧴","🪞","💄"],"💇‍♀️","sparkle","美甲");
SI.boutique=C(["stripe","#f6ecff","#e4d4f8"],["carpet","#c9a8f0","#a98ae0"],["#7a4ab0","#9a6ad8"],["👗","🧥","🎩"],["👗","🧣","🎩","🪽"],"💁‍♀️","sparkle","服装");
SI.jewel=C(["stripe","#2f3a6a","#1f2850"],["carpet","#1a2248","#121a38"],["#b8962a","#e8c040"],["💍","💎","📿"],["💎","💍","👑","📿"],"🤵","sparkle","珠宝",{night:1});
SI.toy=C(["dots","#fff4c8","#fbe59a"],["check","#fff","#ffe9a8"],["#c8881e","#f0b840"],["🧸","🧩","🪀"],["🧸","🚂","🪁","🎲"],"🧑","confetti","玩具");
SI.night=O(["#2a1f4a","#7a4a6a"],["#8a6a5a","#6a4a3a"],[["🏮",50,34,26,"sway"],["🏮",170,28,26,"sway"],["🏮",290,34,26,"sway"],["🍢",60,96,24,"bob"],["🥭",140,98,24,"bob"],["🧋",200,98,24,"bob"],["🎪",270,92,34,"none"]],"sparkle",{night:1,h1:"#4a3a6a"});
SI.boat=O(["#ffd9a8","#ffeed6"],["#7fc8e8","#5aa8d0"],[["🛶",110,112,34,"bob"],["🎣",220,92,28,"sway"],["🌿",30,100,22,"sway"],["🦆",270,112,18,"bob"]],"ripple",{h1:"#8ccf96",cp:[170,108]});
SI.claw=A("抓娃娃","#ff7aa8",["🧸","🐰","🦆"]);SI.wheel=A("幸运转盘","#ffb347",["🎡","🎯","🎁"]);SI.ring=A("套圈圈","#4a8ad9",["⭕","🧸","🎁"]);SI.play=A("游乐场","#5fb85a",["🔨","🏃","☁️"]);
SI.golf=O(DAY,["#7fd070","#5ab85a"],[["⛳",250,84,34,"sway"],["🌳",40,80,40,"none"],["🏌️",120,100,30,"bob"],["⚪",190,114,10,"none"]],"butterfly");
SI.arch=O(DAY,GR,[["🎯",250,92,44,"none"],["🏹",90,100,30,"bob"],["🌲",40,80,36,"none"]],"butterfly");
SI.piano=S(["stripe","#efe6fb","#d9c8f5"],["wood","#c8a0e0","#a880c8"],"🎹",["🎼","🕯️","🪴","🎵"],"notes",{z:64});
SI.kite=O(["#7cc8ff","#d9f0ff"],GR,[["🪁",80,34,34,"float"],["🪁",200,26,30,"float"],["🪁",270,46,28,"float"],["🏠",60,92,30,"none"],["🧺",150,108,24,"none"]],"butterfly",{h1:"#8fd890"});
SI.marsh=O(["#1a1a3a","#4a3a6a"],["#5a4a3a","#3a2e24"],[["🌲",34,80,44,"none"],["🌲",300,80,44,"none"],["🍡",100,104,24,"bob"],["🍡",240,104,24,"bob"]],"fire",{night:1,fxp:[170,106],h1:"#2e3a5a"});
SI.draw=S(["tile","#fdf3e4","#f6e4c8"],WD,"🎨",["🖼️","🖌️","🖍️","🖼️"],"paint");
SI.wolf=O(["#14143a","#3a2f5a"],["#2a3a3a","#1a2a2a"],[["🌕",250,34,40,"float"],["🐺",90,92,40,"bob"],["🌲",30,76,48,"none"],["🌲",310,76,48,"none"],["🦇",160,30,20,"float"]],"stars",{night:1,h1:"#1f2a4a"});
SI.race=O(["#12123a","#3a3a8a"],["#2a2a5a","#1a1a44"],[["⭐",70,28,26,"float"],["⭐",180,40,22,"float"],["⭐",270,24,28,"float"],["🌠",230,60,24,"float"]],"stars",{night:1,h1:"#262a6a"});
SI.duelarch=O(DAY,["#8fd07a","#6ab85a"],[["🎯",60,92,40,"none"],["🎯",280,92,40,"none"],["🏹",130,104,26,"bob"],["🏹",210,104,26,"bob"]],"butterfly");
SI.dragon=Wt("#bfeaf5","#5aa8d0",["🐟","🐠"],[["🐉",170,70,54],["🥁",80,110,24],["🛶",260,112,30]],"ripple");
SI.camp=O(["#1a1a3a","#4a3a6a"],["#4a3a2a","#2e241a"],[["⛺",70,86,48,"none"],["🌲",300,78,46,"none"],["🪵",150,112,20,"none"]],"fire",{night:1,fxp:[200,104],h1:"#2e3a5a",cp:[236,114]});
SI.picnic=O(DAY,GR,[["🧺",120,106,30,"none"],["🍉",180,110,20,"none"],["🌼",40,104,20,"sway"],["🌳",290,70,50,"none"],["🪁",230,34,28,"float"]],"butterfly");
SI.stage=Hl(280,"🎻","音乐会","notes");
SI.flowers=O(DAY,["#9ad88a","#78c070"],[["🌸",40,96,28,"sway"],["🌼",90,104,26,"sway"],["🌷",240,100,28,"sway"],["🌺",290,94,28,"sway"],["🌻",160,92,32,"sway"]],"butterfly");
SI.spa=O(["#1a2a4a","#6a7ab0"],["#8fd8e8","#6ab8d0"],[["♨️",90,100,34,"bob"],["🌨️",250,30,28,"float"],["🪨",40,100,26,"none"],["🪨",300,100,26,"none"]],"snow",{night:1,fxp:[170,100],h1:"#3a4a6a"});
SI.star=O(["#0a0a2a","#3a3a8a"],["#2a3a4a","#1a2a3a"],[["🔭",170,86,54,"sway"],["🌙",270,28,28,"float"]],"stars",{night:1,h1:"#1a2250"});
SI.tree=O(["#ffe0ec","#fff4f8"],["#c8e8a8","#a8d888"],[["🌸",170,56,100,"sway"]],"petals",{h1:"#bfe6b0"});
SI.park=O(DAY,GR,[["🌳",40,76,48,"none"],["🎠",110,104,30,"bob"],["🪑",230,108,24,"none"],["🌳",300,76,50,"none"]],"butterfly");
SI.carou=O(["#ffd9ec","#fff0f6"],GR,[["🎠",170,78,64,"bob"],["🎪",40,86,40,"none"],["🎈",290,50,28,"float"]],"confetti");
SI.hotair=O(["#7cc8ff","#e8f6ff"],["#c8e8ff","#e8f6ff"],[["🎈",170,50,80,"float"],["☁️",60,70,40,"float"],["☁️",290,60,40,"float"]],"butterfly",{h1:"#bfe0f5",cp:[170,112]});
SI.cinema=Hl(340,"🎬","今日放映","sparkle");
SI.ferris=O(["#ff9a6a","#ffd9a8"],["#8a6a5a","#6a4a3a"],[["🎡",170,62,96,"none"],["🎈",40,60,24,"float"],["🎈",300,70,24,"float"]],"confetti",{h1:"#d98a6a"});
SI.fw=O(["#0a0a2a","#2a2a6a"],["#2a3a4a","#1a2a3a"],[["🏔️",60,86,44,"none"],["🏔️",290,88,40,"none"]],"fireworks",{night:1,h1:"#1a2250"});
SI.photo=S(["dots","#ffeef4","#fbd9e6"],["check","#fff","#f9d4e2"],"📸",["💞","🎀","🖼️","💞"],"hearts");
SI.pet=S(["wood","#f9d3b8","#f0bd9a"],["wood","#d9a066","#c98a52"],"🐾",["🐈","🐕","🐇","🐹"],"hearts");
SI.wish=O(["#1a1a4a","#5a4a8a"],["#4a5a6a","#2e3a4a"],[["⛲",170,84,60,"none"],["🏮",60,40,24,"sway"],["🏮",280,40,24,"sway"],["🪙",200,112,14,"bob"]],"sparkle",{night:1,h1:"#2a3260"});
SI.balloon=O(["#ffd9ec","#fff6f9"],GR,[["🎠",60,96,34,"none"],["🍿",250,106,26,"bob"],["🎪",300,88,36,"none"]],"balloons",{h1:"#c8ecc0"});
SI.aquarium=Wt("#6fc8e8","#1f5a9a",["🐠","🐟","🐡","🦈","🐬"],[["🪸",40,116,26],["🪸",300,118,26],["🌿",90,120,22]],"");
SI.ktv=Hl(320,"🎤","KTV","notes");
SI.bowling=S(["stripe","#fff3ea","#f0d8c8"],["wood","#e0b878","#c8985a"],"🎳",["🏆","🎳","🥇","🎳"],"sparkle");
SI.boardg=S(["dots","#e8f0fb","#d0e0f6"],["check","#fff","#cfe0f6"],"🎲",["✈️","♟️","🎴","🏁"],"confetti",{z:60});
SI.mahjong=S(["wood","#6a3a2a","#4a2a1e"],["carpet","#2f8a5a","#1f6a44"],"🀄",["🏮","🍵","🀅","🏮"],"candle",{z:60});
SI.gym=S(["stripe","#eaf6ec","#cfe8d4"],["wood","#e0b878","#c8985a"],"🏸",["🥅","🏆","🏸","🥇"],"sparkle",{z:64});
SI.hoopcourt=O(DAY,["#e58f55","#cc7440"],[["🏙️",50,66,40,"none"],["🏙️",290,64,40,"none"],["⛹️",120,98,32,"bob"],["⛹️",230,98,32,"bob"],["🏀",175,92,24,"bob"],["🏆",305,104,26,"none"],["🥤",36,108,20,"none"]],"butterfly",{h1:"#7fb87f"});
})();
function siHtml(id){return'<canvas id="sci" width="680" height="280" style="width:100%;height:auto;aspect-ratio:680/280;border-radius:16px;display:block;margin:6px 0 4px;box-shadow:0 2px 10px rgba(90,50,20,.18)"></canvas>'}
function siStart(id){var cv=$("sci");if(!cv)return;var c=cv.getContext("2d"),t0=performance.now();(function lp(){if(!$("sci")||$("sci")!==cv||ovMode!="shop")return;try{siDraw(c,id,(performance.now()-t0)/1000)}catch(e){try{logErr("interior",e)}catch(x){}return}requestAnimationFrame(lp)})()}
