/* ---- Districts: every shop belongs to one zone and has one function ----
   work   : timed jobs + work mini-games, pay coins and make goods for the dock orders
   solo   : single-player game stalls (closeness only, no coins)
   duo    : two-player game houses
   date   : romantic places and eating out
   Positions of all shops are set here; items are laid out in 34c-district-items.js */
var ZONES={work:{n:"打工街",e:"🛠️",t:"打工赚钱 · 做出的货可以卖给货船"},solo:{n:"单人游戏区",e:"🕹️",t:"一个人玩 · 只加亲密值不赚钱"},duo:{n:"双人游戏区",e:"👥",t:"两个人一起玩"},date:{n:"约会区",e:"💞",t:"约会和吃饭 · 花钱换亲密值"},util:{n:"小镇",e:"🏡",t:""}};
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
{id:"dragon",n:"龙舟码头",e:"🐉",c:"#e0604a",d:"两个人一起划龙舟"}];
NEW.forEach(function(h){h.x=0;h.y=0;h.it=[];SH.push(h);SHM[h.id]=h});
var P={ /* work street */
cafe:[800,235],flower:[940,235],bakery:[1080,235],ice:[1220,235],tea:[1360,235],bento:[880,450],boba:[1110,450],noodle:[1340,450],
/* date zone + plaza */
flowers:[1580,235],spa:[1740,235],star:[1900,235],tree:[2040,235],resto:[1580,468],night:[1740,468],park:[1900,468],
carou:[880,760],hotair:[1030,760],cinema:[1330,760],ferris:[880,960],photo:[1030,960],fw:[1180,960],
/* duo games */
draw:[2230,235],wolf:[2390,235],race:[2550,235],duelarch:[2710,235],dragon:[2230,468],camp:[2390,468],picnic:[2550,468],stage:[2710,468],
/* solo games */
claw:[-560,300],wheel:[-340,300],ring:[-140,300],play:[-560,560],golf:[-340,560],arch:[-140,560],boat:[-340,820],piano:[-560,1070],kite:[-340,1070],marsh:[-140,1070]};
var Z={cafe:"work",flower:"work",bakery:"work",ice:"work",tea:"work",bento:"work",boba:"work",noodle:"work",
claw:"solo",wheel:"solo",ring:"solo",play:"solo",golf:"solo",arch:"solo",boat:"solo",piano:"solo",kite:"solo",marsh:"solo",
draw:"duo",wolf:"duo",race:"duo",duelarch:"duo",dragon:"duo",camp:"duo",picnic:"duo",stage:"duo",
flowers:"date",spa:"date",star:"date",tree:"date",resto:"date",night:"date",park:"date",carou:"date",hotair:"date",cinema:"date",ferris:"date",photo:"date",fw:"date",pet:"util"};
SH.forEach(function(h){if(P[h.id]){h.x=P[h.id][0];h.y=P[h.id][1]}h.z=Z[h.id]||"util"});
/* ---- art for the new shops (one look per zone) ---- */
function emo(c,t,x,y,s){c.font=s+"px serif";c.textAlign="center";c.textBaseline="middle";c.fillText(t,x,y);c.textBaseline="alphabetic"}
function wk(h,aw){return{s:function(c,x,y){sh(c,x,y);rr(c,x-50,y-30,100,78,8,"#fbf0dc");poly(c,[[x-60,y-28],[x-34,y-62],[x+34,y-62],[x+60,y-28]],aw[0]);stripes(c,x-54,y-30,6,18,10,aw[0],aw[1]);rr(c,x-34,y,68,40,6,"#fff7ea");rr(c,x-30,y+4,60,30,4,"#ffe7bd");emo(c,h.e,x,y+19,26);rr(c,x-52,y+40,104,8,3,aw[0]);plaque(c,x,y-92,h.n)},
a:function(x,y,t){for(var i=0;i<3;i++){var p=(t*.4+i/3)%1;blob(g,x+34+Math.sin(t*2+i*2)*4,y-70-p*30,4+p*5,4+p*5,"rgba(255,255,255,"+(.7-p*.7)+")")}}}}
function ar(h,col){return{s:function(c,x,y){sh(c,x,y);rr(c,x-54,y-32,108,80,10,"#3b3160");rr(c,x-54,y-52,108,24,9,col);c.fillStyle="#fff";c.font="bold 13px sans-serif";c.textAlign="center";c.fillText(h.n,x,y-35);rr(c,x-42,y-20,84,50,8,"#241d3f");rr(c,x-38,y-16,76,42,6,"#4b3f80");emo(c,h.e,x,y+6,32);for(var i=0;i<8;i++)blob(c,x-47+i*13.4,y-46,2.4,2.4,i%2?"#fff6a8":"#ff9fd0");rr(c,x-12,y+30,24,18,[8,8,0,0],"#1b1530");c.strokeStyle=col;c.lineWidth=2;c.strokeRect(x-54,y-32,108,80);plaque(c,x,y-92,h.n)},
a:function(x,y,t){for(var i=0;i<8;i++){blob(g,x-47+i*13.4,y-46,3,3,Math.sin(t*5+i)>0?"rgba(255,246,168,.9)":"rgba(255,159,208,.9)")}}}}
function pv(h,col){return{s:function(c,x,y){sh(c,x,y);rr(c,x-46,y-22,92,70,6,"#c98a52");rr(c,x-40,y-16,80,50,4,"#ffeccc");for(var i=0;i<2;i++)rr(c,x-52+i*98,y-26,6,76,2,"#8a5a3a");poly(c,[[x-62,y-22],[x,y-64],[x+62,y-22]],col);for(i=0;i<6;i++)poly(c,[[x-54+i*18,y-22],[x-45+i*18,y-22],[x-49.5+i*18,y-10]],i%2?"#fff7ea":"#ffd36e");emo(c,h.e,x,y+10,30);rr(c,x-14,y+30,28,18,[6,6,0,0],"#8a5a3a");plaque(c,x,y-90,h.n)},
a:function(x,y,t){for(var i=0;i<2;i++){var p=(t*.35+i/2)%1;g.font="13px serif";g.textAlign="center";g.globalAlpha=1-p;g.fillText(i?"✨":"💫",x+(i?30:-30),y-60-p*26);g.globalAlpha=1}}}}
SD.bento=wk(SHM.bento,["#e8a24a","#fff7ea"]);SD.boba=wk(SHM.boba,["#d98fb8","#fff7ea"]);SD.noodle=wk(SHM.noodle,["#d9674a","#fff7ea"]);
SD.piano=ar(SHM.piano,"#8a6fd0");SD.kite=ar(SHM.kite,"#3fa7dc");SD.marsh=ar(SHM.marsh,"#e8708f");
SD.draw=pv(SHM.draw,"#e08a50");SD.wolf=pv(SHM.wolf,"#7a62a8");SD.race=pv(SHM.race,"#f0b030");SD.duelarch=pv(SHM.duelarch,"#4f9a62");SD.dragon=pv(SHM.dragon,"#d8503e")})();
