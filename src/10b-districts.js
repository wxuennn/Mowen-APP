/* ---- Districts: every shop belongs to one zone and has one function ----
   work   : timed jobs + work mini-games, pay coins and make goods for the dock orders
   solo   : single-player game stalls (closeness only, no coins)
   duo    : two-player game houses
   date   : romantic places and eating out
   Positions of all shops are set here; items are laid out in 34c-district-items.js */
var ZONES={work:{n:"打工街",e:"🛠️",t:"打工赚钱 · 做出的货可以卖给货船"},solo:{n:"单人游戏区",e:"🕹️",t:"一个人玩 · 只加亲密值不赚钱"},duo:{n:"双人游戏区",e:"👥",t:"两个人一起玩"},date:{n:"约会区",e:"💞",t:"约会和吃饭 · 花钱换亲密值"},shop:{n:"购物街",e:"🛍️",t:"买东西 · 约会项目"},util:{n:"小镇",e:"🏡",t:""}};
(function(){
var NEW=[
{id:"bento",n:"便当店",e:"🍱",c:"#e8a24a",d:"打工赚钱：做便当、饭团"},
{id:"boba",n:"奶茶店",e:"🧋",c:"#c98fb0",d:"打工赚钱：调奶茶、水果茶"},
{id:"noodle",n:"面馆",e:"🍜",c:"#d9774a",d:"打工赚钱：煮面、包水饺"},
{id:"piano",n:"琴房",e:"🎹",c:"#8a6fd0",d:"一个人弹琴 · 亲密值"},
{id:"kite",n:"风筝坡",e:"🪁",c:"#4fb0e0",d:"一个人放风筝 · 亲密值"},
{id:"marsh",n:"棉花糖屋",e:"🍡",c:"#e88aa0",d:"一个人烤棉花糖 · 亲密值"},
{id:"draw",n:"画室",e:"🎨",c:"#d98a5a",d:"两个人一起画画、猜画"},
{id:"wolf",n:"狼人杀馆",e:"🐺",c:"#6a5a8a",d:"多人推理局，人不够有机器人"},
{id:"race",n:"抢星星乐园",e:"⭐",c:"#f0b840",d:"两个人比赛抢星星"},
{id:"duelarch",n:"射箭对决",e:"🏹",c:"#5aa06a",d:"两个人比射箭"},
{id:"dragon",n:"龙舟码头",e:"🐉",c:"#e0604a",d:"两个人一起划龙舟"},
{id:"dessert",n:"甜品店",e:"🍰",c:"#f2a0c0",d:"一起吃甜点 · 约会"},
{id:"gift",n:"礼品屋",e:"🎁",c:"#a98ae0",d:"挑一份礼物送给 TA"},
{id:"wish",n:"许愿井",e:"⛲",c:"#6fb8d8",d:"投币许愿 · 放许愿灯"},
{id:"balloon",n:"气球小摊",e:"🎈",c:"#ff8fb1",d:"买气球 · 吃爆米花"},
{id:"petshop",n:"宠物用品店",e:"🐾",c:"#5fb8b0",d:"买宠物粮食 · 库存会记在背包里"},
{id:"petsalon",n:"宠物美容院",e:"🛁",c:"#7fb8e8",d:"给宠物洗澡、拍写真"},
{id:"aquarium",n:"水族馆",e:"🐠",c:"#3a7ab8",d:"一起看海底世界 · 约会"},
{id:"ktv",n:"唱歌屋",e:"🎤",c:"#d9509a",d:"一起唱歌 · 约会"},
{id:"bowling",n:"保龄球馆",e:"🎳",c:"#e0604a",d:"一起打保龄球 · 约会"},
{id:"bookshop",n:"书店",e:"📚",c:"#7a9a5a",d:"一起读一本书 · 约会"},
{id:"salon",n:"美甲店",e:"💅",c:"#f08aa8",d:"情侣美甲 · 单人或双人"},
{id:"boutique",n:"服装店",e:"👗",c:"#9a6ad8",d:"帽子、披风、翅膀 · 买了就能穿"},
{id:"jewel",n:"珠宝店",e:"💍",c:"#3a4a8a",d:"挑一件定情信物"},
{id:"choco",n:"巧克力工坊",e:"🍫",c:"#8a5a3a",d:"打工赚钱：做巧克力卖给货船"},
{id:"toy",n:"玩具店",e:"🧩",c:"#f0b840",d:"积木、玩偶 · 一起玩"},
{id:"boardg",n:"棋牌室",e:"✈️",c:"#5a8ad0",d:"飞机棋 · 一个人或两个人"},
{id:"mahjong",n:"麻将馆",e:"🀄",c:"#2f8a5a",d:"麻将 · 一个人或和 TA 组队"},
{id:"gym",n:"羽毛球馆",e:"🏸",c:"#4fa56a",d:"羽毛球双打、接球练习 · 室内运动"},
{id:"hoopcourt",n:"篮球场",e:"🏀",c:"#e58f55",d:"投篮挑战、双人投篮赛 · 户外运动"}];
NEW.forEach(function(h){h.x=0;h.y=0;h.it=[];SH.push(h);SHM[h.id]=h});
var P={ /* every block is a regular grid: rows y=235/475/715/945, shop doors sit 41 px above the street */
cafe:[-570,235],
flower:[-370,235],
bakery:[-170,235],
ice:[-570,475],
tea:[-370,475],
bento:[-170,475],
boba:[-570,715],
noodle:[-370,715],
boat:[-170,715],
choco:[-370,945],
flowers:[845,235],
spa:[985,235],
star:[1125,235],
tree:[1265,235],
park:[1405,235],
dessert:[845,475],
resto:[985,475],
gift:[1125,475],
night:[1265,475],
wish:[1405,475],
carou:[880,715],
hotair:[1030,715],
balloon:[1180,715],
cinema:[1330,715],
ferris:[880,945],
photo:[1030,945],
fw:[1180,945],
claw:[1620,235],
wheel:[1790,235],
ring:[1960,235],
play:[2130,235],
golf:[2300,235],
arch:[1620,475],
piano:[1790,475],
kite:[1960,475],
marsh:[2130,475],
gym:[2300,475],
draw:[1620,715],
wolf:[1790,715],
race:[1960,715],
duelarch:[2130,715],
dragon:[2300,715],
camp:[1790,945],
picnic:[1960,945],
stage:[2130,945],
petshop:[2570,235],
petsalon:[2730,235],
aquarium:[2890,235],
ktv:[3050,235],
bowling:[3210,235],
bookshop:[2570,475],
salon:[2730,475],
jewel:[2890,475],
boardg:[3050,475],
toy:[3210,475],
hoopcourt:[2570,715],
boutique:[2730,715],
mahjong:[2890,715]};
var Z={cafe:"work",flower:"work",bakery:"work",ice:"work",tea:"work",bento:"work",boba:"work",noodle:"work",boat:"work",
claw:"solo",wheel:"solo",ring:"solo",play:"solo",golf:"solo",arch:"solo",piano:"solo",kite:"solo",marsh:"solo",gym:"solo",hoopcourt:"solo",
draw:"duo",wolf:"duo",race:"duo",duelarch:"duo",dragon:"duo",camp:"duo",picnic:"duo",stage:"duo",
petshop:"shop",petsalon:"shop",boutique:"shop",aquarium:"shop",ktv:"shop",bowling:"shop",bookshop:"shop",salon:"shop",jewel:"shop",choco:"work",boardg:"shop",mahjong:"shop",toy:"shop",dessert:"date",gift:"date",wish:"date",balloon:"date",flowers:"date",spa:"date",star:"date",tree:"date",resto:"date",night:"date",park:"date",carou:"date",hotair:"date",cinema:"date",ferris:"date",photo:"date",fw:"date",pet:"util"};
SH.forEach(function(h){if(P[h.id]){h.x=P[h.id][0];h.y=P[h.id][1]}h.z=Z[h.id]||"util"});
/* ---- art for the new shops: one hand-built look per shop, same watercolor style as the old ones ---- */
function puff(c,x,y,r,col){blob(c,x,y,r,r*.85,col)}
function rise(x,y,t,n,col,rx,h){for(var i=0;i<n;i++){var p=(t*.4+i/n)%1;blob(g,x+Math.sin(t*2+i*2)*(rx||4),y-p*(h||34),4+p*6,4+p*6,"rgba("+(col||"255,255,255")+","+(.65-p*.65)+")")}}
function notes(x,y,t,list,sp){for(var i=0;i<list.length;i++){var p=(t*(sp||.3)+i/list.length)%1;g.font="14px serif";g.textAlign="center";g.globalAlpha=1-p;g.fillText(list[i],x+Math.sin(t*1.7+i*2)*22+(i-1)*14,y-p*44);g.globalAlpha=1}}
SD.bento={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-30,100,78,8,"#fbeed6");poly(c,[[x-66,y-26],[x-40,y-64],[x+40,y-64],[x+66,y-26]],"#c9663a");c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=1.6;for(var i=0;i<4;i++){c.beginPath();c.moveTo(x-58+i*5,y-32-i*8);c.lineTo(x+58-i*5,y-32-i*8);c.stroke()}rr(c,x-58,y-30,116,8,4,"#a84e2c");rr(c,x-42,y-14,84,5,2,"#8a5a3a");[-34,-17,0,17,34].forEach(function(dx,i){rr(c,x+dx-8,y-9,15,34,[0,0,5,5],i%2?"#fff7ea":"#e8484f")});rr(c,x-52,y+28,104,20,5,"#c98a52");[-30,0,30].forEach(function(dx){rr(c,x+dx-12,y+30,24,13,3,"#3a2a2a");rr(c,x+dx-10,y+32,9,9,2,"#fff7ea");rr(c,x+dx+1,y+32,9,4,1,"#ffb347");rr(c,x+dx+1,y+37,9,4,1,"#7fc48a")});lanternDraw(c,x+56,y-8,.5,"#ff7a5a");lanternDraw(c,x-56,y-8,.5,"#ffcf5a");plaque(c,x,y-96,"便当店")},
a:function(x,y,t){rise(x,y-68,t,3,"255,255,255",5,32);for(var i=0;i<2;i++){var p=(t*.35+i/2)%1;g.font="14px serif";g.textAlign="center";g.globalAlpha=1-p;g.fillText(i?"🍱":"🍙",x+(i?36:-36),y-2-p*30);g.globalAlpha=1}}};
SD.boba={s:function(c,x,y){sh(c,x,y);rr(c,x-48,y-26,96,74,12,"#fdeaf1");stripes(c,x-54,y-30,6,18,12,"#f2a0c0","#fff7ea");rr(c,x-56,y-34,112,8,4,"#e888ac");
rr(c,x-18,y-86,36,46,[4,4,10,10],"rgba(255,255,255,.85)");rr(c,x-18,y-62,36,22,[0,0,10,10],"#d9a272");rr(c,x-22,y-90,44,7,3,"#f2a0c0");rr(c,x+4,y-110,5,26,2,"#e8484f");for(var i=0;i<5;i++)blob(c,x-11+i*5.5,y-45-(i%2)*4,2.8,2.8,"#3a2a2a");
rr(c,x-38,y-6,32,40,[12,12,0,0],"#c85f8a");rr(c,x-33,y-1,22,30,[9,9,0,0],"#ffe3ef");blob(c,x-22,y+14,5,5,"#f2a0c0");rr(c,x+8,y-4,36,26,6,"#fff");rr(c,x+8,y+22,36,5,2,"#e888ac");[0,1,2].forEach(function(k){rr(c,x+12+k*11,y+2,8,15,[2,2,4,4],["#f0b8cf","#cfe8c0","#e8c9a0"][k])});plaque(c,x,y-116,"奶茶店")},
a:function(x,y,t){for(var i=0;i<4;i++){var p=(t*.5+i/4)%1;blob(g,x-8+i*5-p*2+Math.sin(t*3+i)*2,y-44-p*12,2.6,2.6,"rgba(58,42,42,"+(1-p*.6)+")")}for(i=0;i<3;i++){var q=(t*.35+i/3)%1;g.font="12px serif";g.textAlign="center";g.globalAlpha=1-q;g.fillText(i%2?"💗":"✨",x+Math.sin(t+i*2)*30,y-60-q*34);g.globalAlpha=1}}};
SD.noodle={s:function(c,x,y){sh(c,x,y);rr(c,x-52,y-30,104,78,6,"#8a5a3a");for(var i=0;i<5;i++)rr(c,x-52+i*21,y-30,2.5,78,1,"rgba(60,30,15,.35)");rr(c,x-44,y-10,88,50,5,"#fbeed6");poly(c,[[x-66,y-26],[x-36,y-62],[x+36,y-62],[x+66,y-26]],"#3f4a5e");poly(c,[[x-72,y-22],[x-60,y-32],[x+60,y-32],[x+72,y-22]],"#2f3a4c");c.strokeStyle="rgba(255,255,255,.25)";c.lineWidth=1.5;for(i=0;i<5;i++){c.beginPath();c.moveTo(x-50+i*25,y-60+Math.abs(i-2)*6);c.lineTo(x-58+i*29,y-30);c.stroke()}
rr(c,x-34,y-4,36,44,3,"#e8c27a");rr(c,x-30,y,28,36,2,"#fff3d0");rr(c,x+8,y-4,34,44,3,"#5a3a28");[-26,-10,6].forEach(function(dx){rr(c,x+dx+30,y+2,3,18,1,"#e8c27a")});rr(c,x-52,y-14,104,7,3,"#c23a4a");
blob(c,x+18,y+30,15,9,"#fff7ea");blob(c,x+18,y+27,12,6,"#f0c06a");lanternDraw(c,x-58,y-4,.6,"#e8484f");lanternDraw(c,x+58,y-4,.6,"#e8484f");plaque(c,x,y-96,"面馆")},
a:function(x,y,t){rise(x+18,y+16,t,3,"255,255,255",6,40);g.save();g.translate(x-58,y-34);g.rotate(Math.sin(t*1.8)*.08);g.restore()}};
SD.piano={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-30,100,78,10,"#e9e0f7");poly(c,[[x-62,y-26],[x,y-66],[x+62,y-26]],"#7a62b8");poly(c,[[x-62,y-26],[x-44,y-26],[x,y-56]],"#9a82d8");blob(c,x,y-34,12,12,"#ffe9a8");c.font="13px serif";c.textAlign="center";c.fillStyle="#000";c.fillText("♪",x,y-30);
rr(c,x-42,y-12,40,34,[16,16,3,3],"#fff7ea");rr(c,x-38,y-8,32,30,[13,13,2,2],"#bfe0ff");c.strokeStyle="#7a62b8";c.lineWidth=2;c.beginPath();c.moveTo(x-22,y-8);c.lineTo(x-22,y+22);c.moveTo(x-38,y+8);c.lineTo(x-6,y+8);c.stroke();
rr(c,x+8,y-4,36,52,[6,6,0,0],"#5a4a82");rr(c,x+12,y,28,40,[4,4,0,0],"#ffe9a8");rr(c,x-50,y+30,100,8,3,"#7a62b8");for(var i=0;i<7;i++){rr(c,x-24+i*7,y+32,5,10,1,"#fff");if(i%3!=2)rr(c,x-21+i*7,y+32,3,6,1,"#2a2a3a")}plaque(c,x,y-92,"琴房")},
a:function(x,y,t){notes(x,y-60,t,["♪","♫","♬"],.28)}};
SD.kite={s:function(c,x,y){sh(c,x,y);blob(c,x,y+30,74,28,"#a8de8a");blob(c,x-12,y+24,56,20,"#bfeaa0");blob(c,x+30,y+34,30,12,"#92d27a");rr(c,x-46,y-20,56,58,6,"#fbeed6");poly(c,[[x-54,y-18],[x-18,y-52],[x+18,y-52],[x+14,y-18]],"#4fa8dc");stripes(c,x-48,y-18,6,10,8,"#4fa8dc","#fff7ea");rr(c,x-30,y+4,24,34,[10,10,0,0],"#8a5a3a");[["#ff7a8a",0],["#ffd36e",1],["#7aa8ff",2]].forEach(function(k){poly(c,[[x+28+k[1]*8,y-10],[x+34+k[1]*8,y-2],[x+28+k[1]*8,y+8],[x+22+k[1]*8,y-2]],k[0])});rr(c,x+50,y-30,3,66,1,"#8a5a3a");poly(c,[[x+53,y-30],[x+78,y-24],[x+53,y-16]],"#ff8fb1");plaque(c,x,y-84,"风筝坡")},
a:function(x,y,t){var kx=x+58+Math.sin(t*1.1)*10,ky=y-86+Math.sin(t*1.6)*6;g.strokeStyle="rgba(120,90,60,.6)";g.lineWidth=1.2;g.beginPath();g.moveTo(x+50,y+26);g.quadraticCurveTo(x+54,y-30,kx,ky);g.stroke();g.save();g.translate(kx,ky);g.rotate(Math.sin(t*1.3)*.2);poly(g,[[0,-14],[10,0],[0,16],[-10,0]],"#ff7a8a");poly(g,[[0,-14],[10,0],[0,0]],"#ffd36e");g.restore();for(var i=0;i<4;i++)blob(g,kx-Math.sin(t*3+i)*3-i*2,ky+22+i*7,3.2,2.4,["#7aa8ff","#ffd36e","#ff7a8a","#9bd67a"][i])}};
SD.marsh={s:function(c,x,y){sh(c,x,y);rr(c,x-46,y-18,92,66,12,"#fff0f4");[[-40,-26,16],[-16,-34,18],[10,-34,18],[36,-26,16],[-28,-48,15],[0,-54,18],[28,-48,15]].forEach(function(q,i){puff(c,x+q[0],y+q[1],q[2],i%2?"#ffd3e1":"#fff")});rr(c,x+4,y-4,30,46,[12,12,0,0],"#d98fa8");rr(c,x+8,y,22,38,[9,9,0,0],"#ffe9f0");rr(c,x-40,y+2,36,26,6,"#fff");blob(c,x-22,y+15,8,8,"#ffb3c7");[-1,0,1].forEach(function(k){rr(c,x-34+k*10,y+20,4,16,1,"#c98a52");puff(c,x-32+k*10,y+18,4.5,"#fff")});
blob(c,x+54,y+40,13,6,"#6b5a4a");rr(c,x+44,y+34,20,5,2,"#8a5a3a");plaque(c,x,y-92,"棉花糖屋")},
a:function(x,y,t){var f=Math.sin(t*14)*2;poly(g,[[x+46,y+36],[x+54,y+14+f],[x+62,y+36]],"#ff8a3a");poly(g,[[x+50,y+36],[x+54,y+22+f],[x+58,y+36]],"#ffd36e");blob(g,x+54,y+30,26,20,"rgba(255,170,80,"+(.14+Math.sin(t*9)*.05)+")");for(var i=0;i<3;i++){var p=(t*.35+i/3)%1;blob(g,x+54+Math.sin(t*2+i)*8,y+8-p*40,3+p*4,3+p*4,"rgba(255,255,255,"+(.5-p*.5)+")")}}};
SD.draw={s:function(c,x,y){sh(c,x,y);rr(c,x-52,y-30,104,78,8,"#fdf3e4");poly(c,[[x-62,y-26],[x+62,y-26],[x+62,y-46],[x-62,y-56]],"#e08a50");["#ff7a8a","#ffd36e","#7aa8ff","#9bd67a","#c79bff"].forEach(function(col,i){blob(c,x-44+i*22,y-40-i%2*5,6,6,col)});rr(c,x-42,y-10,52,40,4,"#bfe8ff");rr(c,x-38,y-6,44,32,3,"#fff");poly(c,[[x-34,y+20],[x-22,y+2],[x-12,y+14],[x-2,y-2],[x+2,y+20]],"#7fc48a");blob(c,x-24,y-2,5,5,"#ffd36e");rr(c,x+16,y-4,28,52,[6,6,0,0],"#8a5a3a");rr(c,x+20,y,20,44,[4,4,0,0],"#fbe1a8");
c.strokeStyle="#8a5a3a";c.lineWidth=3;c.lineCap="round";c.beginPath();c.moveTo(x-58,y+46);c.lineTo(x-50,y+12);c.moveTo(x-40,y+46);c.lineTo(x-48,y+12);c.stroke();rr(c,x-60,y+4,26,22,2,"#fff");blob(c,x-52,y+14,5,4,"#ff7a8a");blob(c,x-44,y+12,4,3,"#7aa8ff");plaque(c,x,y-90,"画室")},
a:function(x,y,t){var bx=x-48+Math.sin(t*2)*6,by=y+16+Math.cos(t*2.6)*4;g.strokeStyle="#6b4a32";g.lineWidth=2;g.beginPath();g.moveTo(bx,by);g.lineTo(bx+9,by-12);g.stroke();blob(g,bx,by,2.5,2.5,["#ff7a8a","#7aa8ff","#ffd36e"][Math.floor(t)%3]);for(var i=0;i<3;i++){var p=(t*.3+i/3)%1;blob(g,x-30+i*30,y-60-p*10,3,3,["#ff7a8a","#7aa8ff","#ffd36e"][i])}}};
SD.wolf={s:function(c,x,y){sh(c,x,y);rr(c,x-48,y-26,96,74,6,"#4a3f6a");for(var i=0;i<4;i++)rr(c,x-46+i*24,y-24,2,70,1,"rgba(255,255,255,.07)");poly(c,[[x-58,y-24],[x-30,y-60],[x-18,y-44],[x,y-76],[x+18,y-44],[x+30,y-60],[x+58,y-24]],"#2f2850");blob(c,x,y-50,13,13,"#ffe9a8");blob(c,x+5,y-53,11,11,"#2f2850");rr(c,x-38,y-8,28,26,[14,14,2,2],"#ffd36e");blob(c,x-28,y+4,2.5,2.5,"#e8484f");blob(c,x-20,y+4,2.5,2.5,"#e8484f");rr(c,x+6,y-6,34,54,[6,6,0,0],"#2a2250");rr(c,x+10,y-2,26,44,[4,4,0,0],"#6a5a8a");blob(c,x+32,y+22,2,2,"#ffd36e");[-1,1].forEach(function(d){poly(c,[[x+d*58,y+48],[x+d*52,y+20],[x+d*46,y+48]],"#2f2850")});plaque(c,x,y-96,"狼人杀馆")},
a:function(x,y,t){blob(g,x,y-50,30,26,"rgba(255,233,168,"+(.12+Math.sin(t*2)*.05)+")");var bx=x+Math.cos(t*.9)*60,by=y-76+Math.sin(t*1.8)*8;g.fillStyle="#2f2850";g.beginPath();g.ellipse(bx,by,5,3,0,0,7);g.fill();var w=Math.sin(t*16)*5;poly(g,[[bx-2,by],[bx-12,by-w-3],[bx-7,by+2]],"#2f2850");poly(g,[[bx+2,by],[bx+12,by-w-3],[bx+7,by+2]],"#2f2850");if(Math.sin(t*3)>.4){blob(g,x-28,y+4,2.5,2.5,"#fff")}}};
SD.race={s:function(c,x,y){sh(c,x,y);poly(c,[[x-56,y+48],[x-46,y-14],[x,y-52],[x+46,y-14],[x+56,y+48]],"#3a5ab0");poly(c,[[x-56,y+48],[x-46,y-14],[x-20,y-34],[x-14,y+48]],"#4a6ac4");for(var i=0;i<6;i++)blob(c,x-34+i*14,y-4+(i%2)*14,2.4,2.4,"#fff");rr(c,x-14,y+4,28,44,[14,14,0,0],"#ffd36e");rr(c,x-10,y+10,20,38,[10,10,0,0],"#2a2650");rr(c,x-4,y-70,8,22,2,"#8a5a3a");poly(c,[[x,y-96],[x+7,y-80],[x+24,y-78],[x+11,y-68],[x+15,y-52],[x,y-62],[x-15,y-52],[x-11,y-68],[x-24,y-78],[x-7,y-80]],"#ffd36e");[-1,1].forEach(function(d){poly(c,[[x+d*60,y+48],[x+d*60,y+20],[x+d*72,y+48]],"#f0b840")});plaque(c,x,y-110,"抢星星乐园")},
a:function(x,y,t){for(var i=0;i<5;i++){var p=(t*.3+i*.2)%1;g.font=(10+i%3*3)+"px serif";g.textAlign="center";g.globalAlpha=Math.sin(p*3.14);g.fillText("⭐",x-50+i*25+Math.sin(t+i)*4,y-70+p*100);g.globalAlpha=1}blob(g,x,y-72,22,18,"rgba(255,230,120,"+(.14+Math.sin(t*4)*.06)+")")}};
SD.gym={s:function(c,x,y){sh(c,x,y);
/* barrel-roof sports hall */rr(c,x-60,y-18,120,70,6,"#f4fbf6");c.fillStyle="#e1efe4";for(var i=0;i<6;i++)c.fillRect(x-58+i*20,y-16,10,66);
c.fillStyle="#3f9a5c";c.beginPath();c.moveTo(x-66,y-16);c.quadraticCurveTo(x,y-64,x+66,y-16);c.lineTo(x+66,y-10);c.lineTo(x-66,y-10);c.closePath();c.fill();
c.strokeStyle="#6fc486";c.lineWidth=2.5;for(i=-2;i<=2;i++){c.beginPath();c.moveTo(x+i*24-4,y-12);c.quadraticCurveTo(x+i*22,y-40+Math.abs(i)*6,x+i*18,y-48+Math.abs(i)*10);c.stroke()}
rr(c,x-60,y-14,120,6,3,"#2f7a4a");
/* clerestory windows */[-1,1].forEach(function(k){rr(c,x+k*38-14,y-6,28,16,4,"#bfe3f5");c.strokeStyle="#fff";c.lineWidth=1.5;c.beginPath();c.moveTo(x+k*38,y-6);c.lineTo(x+k*38,y+10);c.moveTo(x+k*38-14,y+2);c.lineTo(x+k*38+14,y+2);c.stroke()});
/* glass double door */rr(c,x-18,y+12,36,40,[12,12,0,0],"#2f7a4a");rr(c,x-15,y+15,14,37,[9,0,0,0],"#cfeaf6");rr(c,x+1,y+15,14,37,[0,9,0,0],"#cfeaf6");c.fillStyle="#fff";c.fillRect(x-1,y+15,2,37);blob(c,x-4,y+36,1.6,1.6,"#ffd36e");blob(c,x+4,y+36,1.6,1.6,"#ffd36e");
/* shuttlecock banner + rackets */rr(c,x+30,y+14,22,30,3,"#fff");c.fillStyle="#4fa56a";c.fillRect(x+30,y+14,22,4);blob(c,x+41,y+34,4.6,4.6,"#fff7e0");c.strokeStyle="#4fa56a";c.lineWidth=1.3;c.beginPath();c.moveTo(x+37,y+28);c.lineTo(x+39,y+33);c.moveTo(x+45,y+28);c.lineTo(x+43,y+33);c.moveTo(x+41,y+27);c.lineTo(x+41,y+32);c.stroke();
c.strokeStyle="#c0392b";c.lineWidth=2.2;c.beginPath();c.ellipse(x-45,y+30,7,10,.45,0,7);c.stroke();c.strokeStyle="rgba(192,57,43,.45)";c.lineWidth=.8;for(i=-1;i<=1;i++){c.beginPath();c.moveTo(x-50+i*3,y+22);c.lineTo(x-40+i*3,y+38);c.stroke()}c.strokeStyle="#6b4a32";c.lineWidth=2;c.beginPath();c.moveTo(x-41,y+38);c.lineTo(x-35,y+50);c.stroke();
blob(c,x-30,y+53,18,4,"#6fc486");blob(c,x+44,y+53,16,4,"#6fc486");plaque(c,x,y-62,"羽毛球馆")},
a:function(x,y,t){var k=(t*.8)%1,sx=x-34+k*68,sy=y-66-Math.sin(k*3.14)*26;g.save();g.translate(sx,sy);g.rotate(Math.atan2(Math.cos(k*3.14)*-26,68/1)+.6);g.font="16px serif";g.textAlign="center";g.fillText("🏸",0,0);g.restore()}};
SD.hoopcourt={s:function(c,x,y){sh(c,x,y);
/* court slab */rr(c,x-72,y-6,144,60,8,"#c46f3d");rr(c,x-70,y-8,140,58,7,"#e58f55");c.strokeStyle="rgba(255,255,255,.85)";c.lineWidth=2;c.strokeRect(x-62,y,124,44);c.beginPath();c.moveTo(x,y);c.lineTo(x,y+44);c.stroke();c.beginPath();c.arc(x,y+22,10,0,7);c.stroke();c.beginPath();c.arc(x+62,y+22,26,Math.PI*.5,Math.PI*1.5);c.stroke();c.strokeRect(x+36,y+10,26,24);c.beginPath();c.arc(x-62,y+22,26,-Math.PI*.5,Math.PI*.5);c.stroke();c.strokeRect(x-62,y+10,26,24);
/* low fence at the back */c.strokeStyle="#7d8794";c.lineWidth=1;for(var i=0;i<=14;i++){c.beginPath();c.moveTo(x-70+i*10,y-34);c.lineTo(x-70+i*10,y-8);c.stroke()}c.beginPath();c.moveTo(x-70,y-34);c.lineTo(x+70,y-34);c.moveTo(x-70,y-21);c.lineTo(x+70,y-21);c.stroke();c.strokeStyle="#5f6874";c.lineWidth=2.5;[-70,-35,0,35,70].forEach(function(px){c.beginPath();c.moveTo(px+x,y-38);c.lineTo(px+x,y-6);c.stroke()});
/* bleachers */rr(c,x-72,y+46,50,6,2,"#3d6fb5");rr(c,x-68,y+52,42,6,2,"#4a82cf");rr(c,x-64,y+58,34,6,2,"#5c93df");
/* hoop */rr(c,x+64,y-30,5,54,2,"#8a8a96");rr(c,x+46,y-30,26,22,3,"#fff");c.strokeStyle="#e8484f";c.lineWidth=1.8;c.strokeRect(x+54,y-24,10,8);c.strokeStyle="#ff7a3c";c.lineWidth=2.6;c.beginPath();c.ellipse(x+50,y-6,8,2.6,0,0,7);c.stroke();c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=1;for(i=0;i<4;i++){c.beginPath();c.moveTo(x+43+i*4.6,y-5);c.lineTo(x+45+i*3.6,y+4);c.stroke()}
/* second hoop (left, from behind) */rr(c,x-70,y-24,4,44,2,"#8a8a96");rr(c,x-72,y-26,16,14,2,"#fff");c.strokeStyle="#ff7a3c";c.lineWidth=2;c.beginPath();c.ellipse(x-58,y-8,6,2,0,0,7);c.stroke();
/* scoreboard */rr(c,x-26,y-52,52,18,4,"#2a3040");c.fillStyle="#ffd36e";c.font="bold 11px monospace";c.textAlign="center";c.fillText("12 : 09",x,y-39);
blob(c,x-30,y+54,5,5,"#ff9a4a");plaque(c,x,y-70,"篮球场")},
a:function(x,y,t){var k=(t*1.1)%1,by=y+26-Math.abs(Math.sin(k*3.14*2))*26,bx=x-8+Math.sin(t*.9)*10;blob(g,bx,y+30,6,2.2,"rgba(60,30,20,.3)");g.font="15px serif";g.textAlign="center";g.fillText("🏀",bx,by)}};
SD.boardg={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-26,100,74,8,"#e8f0fb");rr(c,x-54,y-38,108,18,7,"#5a8ad0");rr(c,x-54,y-38,108,6,3,"#7aa8e8");for(var i=0;i<4;i++)for(var j=0;j<3;j++)if((i+j)%2)rr(c,x-42+i*21,y-12+j*20,21,20,0,"#c8d8f0");else rr(c,x-42+i*21,y-12+j*20,21,20,0,"#fff");rr(c,x-42,y-12,84,60,3,"rgba(0,0,0,0)");c.strokeStyle="#5a8ad0";c.lineWidth=2;c.strokeRect(x-42,y-12,84,60);rr(c,x-8,y+22,16,26,[8,8,0,0],"#7a5a3a");blob(c,x-30,y+4,7,7,"#ff7a9a");blob(c,x+30,y+34,7,7,"#5a9ae8");plaque(c,x,y-64,"棋牌室")},
a:function(x,y,t){var k=(t*.8)%1;g.font="18px serif";g.textAlign="center";g.fillText("✈️",x-30+k*60,y-54-Math.sin(k*3.14)*14);g.fillStyle="#fff";g.beginPath();g.roundRect(x+34,y-10+Math.sin(t*5)*1.5,14,14,3);g.fill()}};
SD.mahjong={s:function(c,x,y){sh(c,x,y);rr(c,x-58,y-22,116,72,8,"#f4efe0");rr(c,x-66,y-42,132,22,8,"#2f8a5a");rr(c,x-66,y-42,132,7,3,"#4fb07a");poly(c,[[x-70,y-40],[x,y-74],[x+70,y-40]],"#2a7a4e");poly(c,[[x-70,y-40],[x-50,y-40],[x,y-64]],"#3f9d68");[-1,1].forEach(function(d){rr(c,x+d*46-2,y-38,4,18,2,"#c0392b");blob(c,x+d*46,y-14,9,11,"#e0364f");blob(c,x+d*46,y-14,5,7,"#ff7a8a")});rr(c,x-14,y-6,28,56,[14,14,0,0],"#6b4a32");rr(c,x-10,y-2,20,50,[10,10,0,0],"#f6e2b8");c.strokeStyle="#2f8a5a";c.lineWidth=2;c.beginPath();c.moveTo(x,y-2);c.lineTo(x,y+48);c.stroke();[[-40,-6],[26,-6]].forEach(function(q,i){rr(c,x+q[0]+3,y+q[1]+3,26,34,5,"rgba(0,0,0,.15)");rr(c,x+q[0],y+q[1],26,34,5,"#fffaf0");c.strokeStyle="#cdbd98";c.lineWidth=1.5;c.beginPath();c.roundRect(x+q[0],y+q[1],26,34,5);c.stroke();c.fillStyle=i?"#2f9d4a":"#c0392b";c.font="bold 22px sans-serif";c.textAlign="center";c.fillText(i?"發":"中",x+q[0]+13,y+q[1]+25)});plaque(c,x,y-92,"麻将馆")},
a:function(x,y,t){var k=(t*.6)%1;g.font="16px serif";g.textAlign="center";g.globalAlpha=1-k;g.fillText("🀄",x+34,y-30-k*26);g.globalAlpha=1;blob(g,x-46,y-14,18,18,"rgba(255,226,122,"+(.15+Math.sin(t*3)*.06)+")");blob(g,x+46,y-14,18,18,"rgba(255,226,122,"+(.15+Math.cos(t*3)*.06)+")")}};
SD.duelarch={s:function(c,x,y){sh(c,x,y);rr(c,x-52,y-24,104,72,8,"#f2ead0");poly(c,[[x-62,y-22],[x,y-62],[x+62,y-22]],"#4f9a62");poly(c,[[x-62,y-22],[x-44,y-22],[x,y-52]],"#6ab87c");[-1,1].forEach(function(d){blob(c,x+d*30,y+8,19,19,"#fff");blob(c,x+d*30,y+8,15,15,"#e8484f");blob(c,x+d*30,y+8,10,10,"#fff");blob(c,x+d*30,y+8,5,5,"#e8484f");rr(c,x+d*30-2,y+26,4,22,1,"#8a5a3a")});rr(c,x-8,y-8,16,56,[8,8,0,0],"#7a4a32");c.strokeStyle="#6b4a32";c.lineWidth=3;c.beginPath();c.arc(x-52,y+34,14,-1.3,1.3);c.stroke();c.lineWidth=1;c.beginPath();c.moveTo(x-52+Math.cos(-1.3)*14,y+34+Math.sin(-1.3)*14);c.lineTo(x-52+Math.cos(1.3)*14,y+34+Math.sin(1.3)*14);c.stroke();plaque(c,x,y-88,"射箭对决")},
a:function(x,y,t){var p=(t*.7)%1,ax=x-30+p*60,ay=y+8-Math.sin(p*3.14)*16;g.strokeStyle="#6b4a32";g.lineWidth=2;g.beginPath();g.moveTo(ax-10,ay);g.lineTo(ax+4,ay);g.stroke();poly(g,[[ax+4,ay-3],[ax+10,ay],[ax+4,ay+3]],"#888");blob(g,x+30,y+8,22,22,"rgba(255,230,120,"+(Math.max(0,p-.8)*1.5)+")")}};
SD.dragon={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-26,100,48,6,"#e0604a");rr(c,x-56,y-34,112,10,4,"#b8402e");[-36,-12,12,36].forEach(function(dx){rr(c,x+dx-3,y-24,6,44,1,"#ffd36e")});rr(c,x-18,y-6,36,28,[18,18,0,0],"#7a2a22");rr(c,x-14,y-2,28,24,[14,14,0,0],"#ffe9a8");poly(c,[[x-62,y-30],[x,y-66],[x+62,y-30]],"#f4a03a");for(var i=0;i<5;i++)blob(c,x-40+i*20,y-34,5,5,"#e0604a");
blob(c,x,y+46,64,14,"#6fb8d8");poly(c,[[x-58,y+34],[x+58,y+34],[x+48,y+52],[x-48,y+52]],"#e0604a");poly(c,[[x-58,y+34],[x-70,y+20],[x-62,y+14],[x-50,y+34]],"#ffd36e");poly(c,[[x+58,y+34],[x+66,y+22],[x+60,y+34]],"#ffd36e");blob(c,x-14,y+40,3,3,"#ffd36e");rr(c,x+8,y+26,24,12,5,"#c23a2a");plaque(c,x,y-92,"龙舟码头")},
a:function(x,y,t){g.save();g.translate(0,Math.sin(t*2)*2);g.strokeStyle="#8a5a3a";g.lineWidth=2.5;g.lineCap="round";for(var i=0;i<3;i++){var a=Math.sin(t*3+i)*.3;g.beginPath();g.moveTo(x-26+i*22,y+36);g.lineTo(x-34+i*22+Math.sin(a)*8,y+52+Math.cos(a)*4);g.stroke()}g.restore();for(i=0;i<3;i++){var p=(t*.5+i/3)%1;g.strokeStyle="rgba(255,255,255,"+(.6-p*.6)+")";g.lineWidth=1.5;g.beginPath();g.ellipse(x-30+i*30,y+52,6+p*10,2+p*3,0,0,7);g.stroke()}}};
SD.dessert={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-26,100,74,10,"#fff3f6");stripes(c,x-56,y-30,7,16,12,"#f2a0c0","#fff7ea");rr(c,x-58,y-34,116,8,4,"#e888ac");
blob(c,x,y-58,22,10,"#f6d2a0");rr(c,x-20,y-66,40,14,[4,4,0,0],"#ffb3c7");blob(c,x,y-70,18,10,"#fff");blob(c,x,y-82,5,5,"#e8484f");rr(c,x+8,y-86,3,10,1,"#6fbf6a");
rr(c,x-42,y-2,52,34,5,"#cfeaf5");rr(c,x-40,y,48,30,4,"#eaf8ff");[-30,-12,6].forEach(function(dx,i){blob(c,x+dx,y+22,8,6,["#ffb3c7","#fff0a8","#d9c2ff"][i]);blob(c,x+dx,y+16,6,4,["#ff7a8a","#ffd36e","#b08ae8"][i])});rr(c,x-42,y+26,52,5,2,"#c98a52");
rr(c,x+16,y-4,26,52,[8,8,0,0],"#c85f8a");rr(c,x+20,y,18,44,[6,6,0,0],"#ffe3ef");blob(c,x+34,y+22,2,2,"#c85f8a");plaque(c,x,y-110,"甜品店")},
a:function(x,y,t){for(var i=0;i<3;i++){var p=(t*.35+i/3)%1;g.font="13px serif";g.textAlign="center";g.globalAlpha=1-p;g.fillText(i%2?"🍓":"💗",x+Math.sin(t*1.5+i*2)*30,y-56-p*34);g.globalAlpha=1}blob(g,x,y-82,2.5+Math.sin(t*5),2.5,"#e8484f")}};
SD.gift={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-26,100,74,8,"#efe6fb");poly(c,[[x-62,y-24],[x-36,y-58],[x+36,y-58],[x+62,y-24]],"#9a7ad8");rr(c,x-60,y-26,120,8,4,"#7a5ab8");
poly(c,[[x,y-60],[x-22,y-76],[x-26,y-56]],"#ff8fb1");poly(c,[[x,y-60],[x+22,y-76],[x+26,y-56]],"#ff8fb1");blob(c,x,y-60,6,6,"#e8588a");
rr(c,x-42,y-6,48,38,5,"#fff7ea");rr(c,x-40,y-4,44,34,4,"#d9ecff");blob(c,x-28,y+20,8,8,"#c98a52");blob(c,x-28,y+10,5,5,"#c98a52");blob(c,x-33,y+7,2.5,2.5,"#c98a52");blob(c,x-23,y+7,2.5,2.5,"#c98a52");rr(c,x-12,y+14,14,14,2,"#ff8fb1");rr(c,x-6,y+14,3,14,1,"#fff");rr(c,x-12,y+19,14,3,1,"#fff");
rr(c,x+14,y-6,28,54,[6,6,0,0],"#6f56a8");rr(c,x+18,y-2,20,44,[4,4,0,0],"#ffe9a8");[[x-48,"#ffb347"],[x-36,"#7aa8ff"]].forEach(function(q){rr(c,q[0],y+32,12,14,2,q[1]);rr(c,q[0]+5,y+32,2,14,1,"#fff")});plaque(c,x,y-96,"礼品屋")},
a:function(x,y,t){var s=1+Math.sin(t*3)*.08;g.save();g.translate(x,y-60);g.scale(s,s);blob(g,0,0,6,6,"#e8588a");g.restore();for(var i=0;i<3;i++){g.globalAlpha=.5+.5*Math.sin(t*3+i*2);g.font="11px serif";g.textAlign="center";g.fillText("✨",x-34+i*34,y-86+(i%2)*8);g.globalAlpha=1}}};
SD.wish={s:function(c,x,y){sh(c,x,y);blob(c,x,y+36,60,20,"#dfe9d2");rr(c,x-34,y+2,68,40,[10,10,6,6],"#c8c0b4");for(var i=0;i<4;i++){rr(c,x-34+i*17,y+2,2,40,1,"rgba(90,70,50,.25)")}blob(c,x,y+4,34,12,"#b8b0a4");blob(c,x,y+3,28,9,"#7fd0ea");blob(c,x-8,y+1,8,3,"rgba(255,255,255,.55)");
rr(c,x-34,y-44,5,50,1,"#8a5a3a");rr(c,x+29,y-44,5,50,1,"#8a5a3a");poly(c,[[x-44,y-42],[x,y-72],[x+44,y-42]],"#d98a8a");poly(c,[[x-44,y-42],[x-30,y-42],[x,y-62]],"#eba8a8");blob(c,x,y-76,5,5,"#ffd36e");rr(c,x-1.5,y-40,3,22,1,"#8a5a3a");lanternDraw(c,x,y-22,.45,"#ff8fb1");blob(c,x-50,y+40,10,10,"#6fbf6a");flower(c,x-50,y+34,"#ffb3c7",4);plaque(c,x,y-108,"许愿井")},
a:function(x,y,t){for(var i=0;i<3;i++){var p=(t*.28+i/3)%1;blob(g,x-18+i*18+Math.sin(t*2+i)*6,y-p*70,5,6,"rgba(255,170,190,"+(1-p)+")");blob(g,x-18+i*18+Math.sin(t*2+i)*6,y-p*70,12,13,"rgba(255,200,120,"+(.22*(1-p))+")")}g.strokeStyle="rgba(255,255,255,"+(.5+Math.sin(t*3)*.3)+")";g.lineWidth=1.5;g.beginPath();g.ellipse(x+Math.sin(t)*8,y+5,8+Math.sin(t*3)*3,3,0,0,7);g.stroke()}};
SD.balloon={s:function(c,x,y){sh(c,x,y);rr(c,x-44,y+4,88,44,6,"#fff3d0");stripes(c,x-48,y-6,6,16,12,"#4fa8dc","#fff7ea");rr(c,x-50,y-10,100,6,3,"#3a86b8");rr(c,x-42,y+26,84,8,3,"#c98a52");blob(c,x-52,y+48,10,10,"#3a3a44");blob(c,x+52,y+48,10,10,"#3a3a44");blob(c,x-52,y+48,4,4,"#ccc");blob(c,x+52,y+48,4,4,"#ccc");c.font="18px serif";c.textAlign="center";c.fillText("🍿",x-20,y+22);c.fillText("🧁",x+18,y+22);plaque(c,x,y-110,"气球小摊")},
a:function(x,y,t){var C=["#ff7a8a","#ffd36e","#7aa8ff","#9bd67a","#c79bff","#ffb347"];for(var i=0;i<6;i++){var bx=x-30+i*12+Math.sin(t*1.2+i)*4,by=y-52-(i%3)*14+Math.sin(t*1.7+i*1.3)*3;g.strokeStyle="rgba(120,90,60,.5)";g.lineWidth=1;g.beginPath();g.moveTo(x,y-8);g.quadraticCurveTo(bx-4,by+20,bx,by+11);g.stroke();blob(g,bx,by,9,11,C[i]);blob(g,bx-3,by-3,2.5,3.5,"rgba(255,255,255,.6)");poly(g,[[bx-2,by+10],[bx+2,by+10],[bx,by+14]],C[i])}}};
SD.petshop={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-26,100,74,8,"#fbf0dc");poly(c,[[x-62,y-24],[x-36,y-58],[x+36,y-58],[x+62,y-24]],"#4fa8a0");rr(c,x-60,y-26,120,8,4,"#3a8a82");blob(c,x,y-70,16,15,"#ffd36e");[[-12,-84],[-4,-90],[4,-90],[12,-84]].forEach(function(q){blob(c,x+q[0],y+q[1]+8,4.5,5.5,"#ffd36e")});
rr(c,x-42,y-6,44,34,5,"#d9f2ee");blob(c,x-30,y+20,9,6,"#e8484f");rr(c,x-18,y+14,14,5,2,"#fff");blob(c,x-20,y+16,3,3,"#fff");blob(c,x-2,y+16,3,3,"#fff");rr(c,x-42,y+26,44,4,2,"#c98a52");
rr(c,x+10,y-4,28,52,[6,6,0,0],"#3a8a82");rr(c,x+14,y,20,44,[4,4,0,0],"#e8fbf6");rr(c,x+38,y+24,26,24,4,"#c98a52");poly(c,[[x+34,y+26],[x+51,y+10],[x+68,y+26]],"#a8693a");rr(c,x+45,y+32,12,16,[6,6,0,0],"#3a2a22");plaque(c,x,y-110,"宠物用品店")},
a:function(x,y,t){var p=Math.sin(t*3)*.5+.5;blob(g,x,y-70,16,15,"rgba(255,211,110,"+(.18+p*.1)+")");for(var i=0;i<2;i++){var q=(t*.35+i/2)%1;g.font="12px serif";g.textAlign="center";g.globalAlpha=1-q;g.fillText(i?"🐟":"🦴",x+44+i*14,y+4-q*30);g.globalAlpha=1}}};
SD.petsalon={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-26,100,74,12,"#eaf5ff");stripes(c,x-56,y-30,7,16,12,"#7fb8e8","#fff");rr(c,x-58,y-34,116,8,4,"#5a9ad0");
[[-30,-52,10],[-10,-62,13],[14,-56,11],[34,-48,8]].forEach(function(q){blob(c,x+q[0],y+q[1],q[2],q[2],"rgba(190,230,255,.85)");blob(c,x+q[0]-q[2]*.3,y+q[1]-q[2]*.3,q[2]*.25,q[2]*.25,"#fff")});
rr(c,x-42,y-4,50,36,[6,6,3,3],"#cfeaf5");rr(c,x-38,y+8,42,20,[3,3,10,10],"#fff");blob(c,x-14,y+6,8,6,"#ffd36e");blob(c,x-7,y+4,4,4,"#ffd36e");poly(c,[[x-4,y+5],[x+1,y+6],[x-4,y+8]],"#ff9a3a");
rr(c,x+16,y-4,26,52,[8,8,0,0],"#5a9ad0");rr(c,x+20,y,18,44,[6,6,0,0],"#e8f6ff");plaque(c,x,y-92,"宠物美容院")},
a:function(x,y,t){for(var i=0;i<5;i++){var p=(t*.3+i/5)%1;blob(g,x-34+i*12+Math.sin(t*2+i)*5,y-4-p*60,3+p*5,3+p*5,"rgba(190,230,255,"+(.8-p*.8)+")")}}};
SD.aquarium={s:function(c,x,y){sh(c,x,y);rr(c,x-52,y-26,104,74,8,"#2f5f9a");rr(c,x-52,y-26,104,10,5,"#4a82c4");for(var i=0;i<7;i++){blob(c,x-48+i*16,y-52,12,16,"#3a7ab8");}poly(c,[[x-58,y-26],[x-58,y-46],[x-44,y-52],[x-30,y-46],[x-16,y-52],[x,y-46],[x+16,y-52],[x+30,y-46],[x+44,y-52],[x+58,y-46],[x+58,y-26]],"#4a82c4");
rr(c,x-44,y-6,60,40,[16,16,4,4],"#9fe0f0");rr(c,x-40,y-2,52,32,[13,13,3,3],"#6fc8e8");blob(c,x+6,y+16,4,3,"#e8f8ff");rr(c,x+20,y-2,26,50,[8,8,0,0],"#1f4a7a");rr(c,x+24,y+2,18,42,[6,6,0,0],"#cfeaf5");plaque(c,x,y-92,"水族馆")},
a:function(x,y,t){var f=[["#ffb347",0],["#ff7a8a",2],["#ffd36e",4]];f.forEach(function(q,i){var fx=x-18+Math.sin(t*(.8+i*.25)+q[1])*18,fy=y+8+i*8+Math.sin(t*1.3+i)*3,d=Math.cos(t*(.8+i*.25)+q[1])>0?1:-1;poly(g,[[fx-8*d,fy],[fx-14*d,fy-5],[fx-14*d,fy+5]],q[0]);blob(g,fx,fy,8,5,q[0]);blob(g,fx+4*d,fy-1,1.4,1.4,"#222")});for(var i=0;i<3;i++){var p=(t*.4+i/3)%1;blob(g,x-30+i*14,y+26-p*30,2.2,2.2,"rgba(255,255,255,"+(.8-p*.8)+")")}}};
SD.ktv={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-30,100,78,8,"#4a2a5a");rr(c,x-50,y-30,100,12,6,"#d9509a");for(var i=0;i<9;i++)blob(c,x-44+i*11,y-24,2.5,2.5,i%2?"#fff3a8":"#7ad9ff");
rr(c,x-6,y-78,12,30,6,"#9a9aa8");blob(c,x,y-80,12,12,"#d9d9e4");c.strokeStyle="#b0b0bd";c.lineWidth=1;for(i=-1;i<=1;i++){c.beginPath();c.moveTo(x-8,y-80+i*4);c.lineTo(x+8,y-80+i*4);c.stroke()}rr(c,x-3,y-52,6,10,2,"#3a3a46");
rr(c,x-42,y-10,52,36,5,"#241a30");rr(c,x-38,y-6,44,28,4,"#6a3a8a");c.font="18px serif";c.textAlign="center";c.fillStyle="#fff";c.fillText("🎶",x-16,y+14);rr(c,x+16,y-6,28,54,[6,6,0,0],"#d9509a");rr(c,x+20,y-2,20,46,[4,4,0,0],"#2a1a38");plaque(c,x,y-100,"唱歌屋")},
a:function(x,y,t){notes(x,y-62,t,["♪","♫","♬"],.3);for(var i=0;i<9;i++)blob(g,x-44+i*11,y-24,3,3,Math.sin(t*6+i)>0?"rgba(255,243,168,.9)":"rgba(122,217,255,.9)");blob(g,x-16,y+8,24,18,"rgba(200,120,255,"+(.14+Math.sin(t*4)*.06)+")")}};
SD.bowling={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-26,100,74,8,"#fff3ea");rr(c,x-50,y-26,100,12,5,"#e0604a");for(var i=0;i<5;i++)rr(c,x-50+i*20,y-26,10,12,0,"#fff");
poly(c,[[x-9,y-30],[x-6,y-48],[x-9,y-62],[x-5,y-74],[x+5,y-74],[x+9,y-62],[x+6,y-48],[x+9,y-30]],"#fff");rr(c,x-8,y-64,16,4,1,"#e8484f");rr(c,x-7,y-58,14,3,1,"#e8484f");
rr(c,x-42,y-6,50,34,5,"#3a4a6a");rr(c,x-38,y-2,42,26,4,"#e0b878");blob(c,x-30,y+10,4,4,"#222");[[-18,6],[-12,12],[-6,6],[0,12],[-12,0]].forEach(function(q){blob(c,x+q[0]+10,y+q[1]+2,2.6,2.6,"#fff")});rr(c,x+16,y-6,28,54,[6,6,0,0],"#c0452f");rr(c,x+20,y-2,20,46,[4,4,0,0],"#ffe9d6");plaque(c,x,y-96,"保龄球馆")},
a:function(x,y,t){var p=(t*.5)%1,bx=x-30+p*50;blob(g,bx,y+10,5,5,"#2a3a6a");blob(g,bx-1,y+8,1.2,1.2,"#fff");if(p>.9)for(var i=0;i<3;i++)blob(g,x+22+i*4,y+4-(p-.9)*60,2.4,2.4,"#fff")}};
SD.bookshop={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-30,100,78,8,"#e8dcc0");poly(c,[[x-62,y-26],[x-36,y-60],[x+36,y-60],[x+62,y-26]],"#6a8a4a");rr(c,x-60,y-28,120,8,4,"#546e3a");blob(c,x,y-44,12,12,"#fff7ea");c.strokeStyle="#6b4a32";c.lineWidth=2;c.beginPath();c.moveTo(x,y-52);c.lineTo(x,y-44);c.lineTo(x+6,y-44);c.stroke();
rr(c,x-42,y-10,54,40,5,"#8a5a3a");["#e8484f","#4f86c6","#ffd36e","#7fc48a","#c79bff","#ff9a3a","#4f86c6","#e8484f"].forEach(function(col,i){rr(c,x-38+(i%4)*12,y-6+Math.floor(i/4)*16,9,13,1,col)});
rr(c,x+18,y-4,26,52,[6,6,0,0],"#546e3a");rr(c,x+22,y,18,44,[4,4,0,0],"#fff3d0");rr(c,x-52,y+36,16,12,2,"#e8484f");rr(c,x-50,y+30,14,8,2,"#4f86c6");plaque(c,x,y-92,"书店")},
a:function(x,y,t){for(var i=0;i<2;i++){var p=(t*.3+i/2)%1;g.font="12px serif";g.textAlign="center";g.globalAlpha=1-p;g.fillText(i?"📖":"✨",x-20+i*40+Math.sin(t+i)*6,y-60-p*30);g.globalAlpha=1}}};
SD.salon={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-26,100,74,10,"#fff0f4");poly(c,[[x-62,y-24],[x-36,y-58],[x+36,y-58],[x+62,y-24]],"#f08aa8");rr(c,x-60,y-26,120,8,4,"#d86a8a");
rr(c,x-42,y-6,44,34,[16,16,4,4],"#d9ecff");rr(c,x-38,y-2,36,26,[13,13,3,3],"#eef8ff");c.font="16px serif";c.textAlign="center";c.fillText("💅",x-20,y+16);rr(c,x+10,y-4,28,52,[8,8,0,0],"#d86a8a");rr(c,x+14,y,20,44,[6,6,0,0],"#fff7fa");
rr(c,x+46,y+8,12,22,4,"#e8484f");rr(c,x+48,y,8,10,2,"#3a2a2a");rr(c,x+62,y+14,10,16,3,"#7ac0f0");rr(c,x+64,y+7,6,8,2,"#3a2a2a");plaque(c,x,y-92,"美甲店")},
a:function(x,y,t){for(var j=0;j<3;j++){g.globalAlpha=.5+.5*Math.sin(t*3+j*2);g.font="11px serif";g.textAlign="center";g.fillText("✨",x-40+j*30,y-62+(j%2)*8);g.globalAlpha=1}}};
SD.boutique={s:function(c,x,y){sh(c,x,y);rr(c,x-52,y-28,104,76,8,"#f6ecff");poly(c,[[x-64,y-26],[x-38,y-60],[x+38,y-60],[x+64,y-26]],"#9a6ad8");for(var i=0;i<6;i++)poly(c,[[x-64+i*21.3,y-26],[x-64+(i+.5)*21.3,y-26],[x-38+i*12.7,y-60]],i%2?"#b98af0":"#8a5ac8");rr(c,x-62,y-28,124,8,4,"#7a4ab0");
rr(c,x-44,y-8,50,38,6,"#dfeeff");rr(c,x-40,y-4,42,30,4,"#f2f9ff");c.fillStyle="#e86a9a";c.beginPath();c.moveTo(x-23,y);c.lineTo(x-14,y);c.lineTo(x-8,y+24);c.lineTo(x-30,y+24);c.closePath();c.fill();blob(c,x-19,y-3,5,5,"#ffd8b8");rr(c,x+12,y-6,30,52,[8,8,0,0],"#7a4ab0");rr(c,x+16,y-2,22,46,[6,6,0,0],"#fff7fa");plaque(c,x,y-92,"服装店")},
a:function(x,y,t){g.save();g.translate(x-52,y-14);g.rotate(Math.sin(t*2)*.12);g.font="15px serif";g.textAlign="center";g.fillText("👗",0,8);g.restore();for(var j=0;j<3;j++){g.globalAlpha=.5+.5*Math.sin(t*3+j*2);g.font="11px serif";g.textAlign="center";g.fillText("✨",x-40+j*30,y-66+(j%2)*8);g.globalAlpha=1}}};
SD.jewel={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-30,100,78,8,"#2f3a6a");rr(c,x-52,y-32,104,8,3,"#e8c040");rr(c,x-52,y+40,104,8,3,"#e8c040");poly(c,[[x-62,y-30],[x-36,y-58],[x+36,y-58],[x+62,y-30]],"#3a4a8a");rr(c,x-60,y-32,120,6,3,"#e8c040");
poly(c,[[x-14,y-64],[x+14,y-64],[x+20,y-76],[x,y-92],[x-20,y-76]],"#8ae0ff");poly(c,[[x-20,y-76],[x+20,y-76],[x,y-92]],"#c8f2ff");poly(c,[[x-20,y-76],[x+20,y-76],[x+14,y-64],[x-14,y-64]],"#5ac0e8");
rr(c,x-42,y-10,50,36,5,"#1a2248");rr(c,x-38,y-6,42,28,4,"#2a3470");blob(c,x-24,y+10,6,4,"#8ae0ff");blob(c,x-8,y+10,5,3,"#ffb3c7");blob(c,x+0,y+4,2,2,"#e8c040");rr(c,x+16,y-6,28,54,[6,6,0,0],"#e8c040");rr(c,x+20,y-2,20,46,[4,4,0,0],"#1a2248");plaque(c,x,y-110,"珠宝店")},
a:function(x,y,t){for(var i=0;i<4;i++){var p=(t*.8+i/4)%1,sx=[x-24,x-8,x+0,x+8][i]+Math.sin(i*5)*8,sy=[y+10,y+10,y-78,y-70][i];g.globalAlpha=Math.sin(p*3.14);g.font="12px serif";g.textAlign="center";g.fillText("✦",sx,sy);g.globalAlpha=1}}};
SD.choco={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-26,100,74,8,"#7a4a30");for(var i=0;i<4;i++)for(var k=0;k<3;k++)rr(c,x-46+i*23,y-22+k*22,20,18,3,"#8a5a3a");poly(c,[[x-62,y-24],[x-36,y-58],[x+36,y-58],[x+62,y-24]],"#5a3422");for(i=0;i<6;i++)blob(c,x-50+i*20,y-24+(i%2)*4,6,8+(i%3)*3,"#5a3422");
blob(c,x,y-68,15,15,"#ff8fb1");blob(c,x-6,y-72,5,5,"#ff8fb1");blob(c,x+6,y-72,5,5,"#ff8fb1");poly(c,[[x-14,y-64],[x+14,y-64],[x,y-52]],"#ff8fb1");
rr(c,x-42,y-6,44,32,5,"#fff3e0");[[-30,"#5a3422"],[-16,"#ff8fb1"],[-2,"#f0b840"]].forEach(function(q){blob(c,x+q[0]-2,y+14,6,6,q[1])});rr(c,x+10,y-4,30,52,[6,6,0,0],"#4a2a1a");rr(c,x+14,y,22,44,[4,4,0,0],"#fff3e0");plaque(c,x,y-100,"巧克力工坊")},
a:function(x,y,t){for(var i=0;i<3;i++){var p=(t*.35+i/3)%1;blob(g,x-20+i*20+Math.sin(t*2+i)*4,y-72-p*30,4+p*5,4+p*5,"rgba(120,70,40,"+(.4-p*.4)+")")}}};
SD.toy={s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-26,100,74,8,"#fff4c8");poly(c,[[x-62,y-24],[x-36,y-56],[x+36,y-56],[x+62,y-24]],"#f0b840");["#e8484f","#4f86c6","#7fc48a","#c79bff"].forEach(function(col,i){rr(c,x-46+i*24,y-26,18,14,3,col)});c.fillStyle="#fff";c.font="bold 11px sans-serif";c.textAlign="center";["T","O","Y","!"].forEach(function(l,i){c.fillText(l,x-37+i*24,y-16)});
rr(c,x-42,y-6,46,34,5,"#cfe8ff");blob(c,x-20,y+16,8,8,"#c98a52");blob(c,x-20,y+6,6,6,"#c98a52");blob(c,x-26,y+2,3,3,"#c98a52");blob(c,x-14,y+2,3,3,"#c98a52");rr(c,x-4,y+8,12,12,2,"#e8484f");rr(c,x+12,y-4,28,52,[6,6,0,0],"#e0a030");rr(c,x+16,y,20,44,[4,4,0,0],"#fff7d8");rr(c,x+48,y-60,2.5,70,1,"#8a5a3a");plaque(c,x,y-90,"玩具店")},
a:function(x,y,t){g.save();g.translate(x+49,y-62);g.rotate(t*3);for(var i=0;i<4;i++){g.rotate(1.5708);poly(g,[[0,0],[12,-3],[12,5]],["#e8484f","#4f86c6","#ffd36e","#7fc48a"][i])}g.restore();blob(g,x+49,y-62,2.5,2.5,"#fff")}};
})();
