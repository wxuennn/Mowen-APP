/* ---- Adventure games: boat dash (boat shop), lost-pet search (pet salon), gift sokoban (gift shop) ---- */
(function(){
function fin(ti,cap,ex){return function(G){var duo=G.duo,p=duo?pgm():null,ps=p?p.sc||0:0,tot=G.score+ps,ln=ex(G);if(duo)return{title:ti,lines:["队伍总分 "+tot+"（你 "+G.score+" · TA "+ps+"）"].concat(ln),coins:Math.min(cap,tot)+8,sweet:6,xp:3};return{title:ti,lines:["总分 "+G.score].concat(ln),coins:Math.min(cap,G.score),sweet:0,xp:2}}}
function hud(c,G,duo,u,r){var p=duo?pgm():null;ghud(c,G,duo?"我 "+G.score+" · TA "+(p?p.sc||0:0):u,r)}
/* ===== Boat dash ===== */
function mkBoat(duo){return{n:duo?"小船竞渡":"小船冲浪",e:"⛵",again:duo?0:1,st:[20,40],how:["点屏幕左半边向左划，点右半边向右划","🐟 +2 分，⭐ +4 分，撞到石头扣 1 颗 ❤","没有时间限制：小船会越来越快、石头越来越多，直到 3 颗 ❤ 用完"],
init:function(G){G.lane=1;G.vx=G.w/2;G.ob=[];G.ns=0;G.lv=3;G.iv=0;G.fish=0;G.dur=45},
tap:function(G,x){if(G.t<0)return;G.lane=Math.max(0,Math.min(2,G.lane+(x<G.w/2?-1:1)));snd("tap")},
step:function(G,dt){if(G.t<0)return;var w=G.w,lw=Math.min(100,w/3.4),tx=w/2+(G.lane-1)*lw;G.vx+=(tx-G.vx)*Math.min(1,dt*12);var v=Math.min(560,170+G.t*4.2);G.iv=Math.max(0,G.iv-dt);G.ns-=dt;
if(G.ns<=0){G.ns=Math.max(.3,.9-G.t*.007);var r=G.rnd(),ln=Math.floor(G.rnd()*3);if(r<.4+Math.min(.22,G.t*.0035)){var o=ln;G.ob.push({l:ln,y:-30,k:"rock"});if(G.rnd()<.35)G.ob.push({l:(ln+1+Math.floor(G.rnd()*2))%3,y:-30,k:"rock"})}else if(r<.9)G.ob.push({l:ln,y:-30,k:"fish"});else G.ob.push({l:ln,y:-30,k:"star"})}
var by=G.h*.76;G.ob.forEach(function(o){o.y+=v*dt;if(!o.g&&Math.abs(o.y-by)<34&&o.l==Math.round((G.vx-w/2)/lw+1)){if(o.k=="rock"){if(!G.iv){G.lv--;G.iv=1.3;snd("err");buz();G.pops.push({t:G.t,x:G.vx,y:by-40,s:"-1 ❤"});if(G.lv<=0){G.fin=1;gmFinish(G)}}}else{o.g=1;var s=o.k=="fish"?2:4;G.score+=s;if(o.k=="fish")G.fish++;snd("coin");G.pops.push({t:G.t,x:G.vx,y:by-40,s:"+"+s});fxp(G,G.vx,by,"#bfefff",8)}}});G.ob=G.ob.filter(function(o){return o.y<G.h+40&&!o.g});},
draw:function(c,w,h,t,G){dsky(c,w,h,[120,200,235],[70,150,210]);var lw=Math.min(100,w/3.4),i;for(i=0;i<3;i++){c.fillStyle="rgba(255,255,255,"+(i%2?.07:.12)+")";c.fillRect(w/2+(i-1.5)*lw,0,lw,h)}c.strokeStyle="rgba(255,255,255,.4)";c.lineWidth=2;for(i=0;i<14;i++){var y=((i*70+t*(190+G.t*4))%(h+60))-30,x=(i*97)%w;c.beginPath();c.arc(x,y,10,3.4,6);c.stroke()}
c.textAlign="center";c.textBaseline="middle";G.ob.forEach(function(o){if(o.g)return;c.font="38px serif";c.fillStyle="#000";c.fillText(o.k=="rock"?"🪨":o.k=="fish"?"🐟":"⭐",w/2+(o.l-1)*lw,o.y+Math.sin(t*4+o.y)*2)});
var by=G.h*.76;if(!(G.iv>0&&Math.floor(t*14)%2)){c.save();c.translate(G.vx,by+Math.sin(t*3)*3);c.rotate((G.lane-1-(G.vx-w/2)/lw)*.3);c.font="54px serif";c.fillStyle="#000";c.fillText("⛵",0,0);c.restore()}c.textBaseline="alphabetic";
hud(c,G,duo,"🐟 "+G.fish+" · ❤"+G.lv+" · "+G.score+" 分","剩 "+Math.max(0,Math.ceil(G.dur-Math.max(0,G.t)))+"s");c.fillStyle="#fff";c.font="12px sans-serif";c.fillText("点左边向左，点右边向右",w/2,h-60)},
fin:fin("⛵ 靠岸啦",50,function(G){return["捕到 🐟 "+G.fish+" 条"+(G.lv<=0?"（船撞坏了）":"")]})}}
/* ===== Lost-pet search ===== */
var PETS=[["🐶","小狗","小狗走丢了，主人在公园门口哭……"],["🐱","小猫","小猫爬上花园躲起来了……"],["🐰","小兔","小兔钻进了树林里……"]];
function mkPet(duo){return{n:duo?"一起找宠物":"寻找走失的小宠物",e:"🔎",again:duo?0:1,st:[20,40],how:["点灌木丛翻找，躲着的小动物就在其中一处","翻错了会显示 🔥热 / ❄️冷 的提示，越热越近","每只最多翻 5 次，翻得越少分越高"],
init:function(G){G.dur=100;G.rd=0;G.setup=function(){var n=12;G.hid=Math.floor(G.rnd()*n);G.op=[];G.tr=5;G.found=0;G.ft=0;G.hint=""};G.setup()},
geo:function(G){var cs=Math.min((G.w-30)/4,(G.h-300)/3);return{cs:cs,ox:(G.w-cs*4)/2,oy:160}},
tap:function(G,x,y){if(G.found||G.t<0)return;var g=this.geo(G),cx=Math.floor((x-g.ox)/g.cs),cy=Math.floor((y-g.oy)/g.cs);if(cx<0||cy<0||cx>3||cy>2)return;var i=cy*4+cx;if(G.op.indexOf(i)>=0)return;G.op.push(i);G.tr--;if(i==G.hid){G.found=1;G.ft=0;var s=10+G.tr*3;G.score+=s;snd("level");buz();G.pops.push({t:G.t,x:g.ox+(cx+.5)*g.cs,y:g.oy+cy*g.cs,s:"+"+s});fxp(G,g.ox+(cx+.5)*g.cs,g.oy+(cy+.5)*g.cs,"#ff9ab5",12)}else{var d=Math.abs(i%4-G.hid%4)+Math.abs(Math.floor(i/4)-Math.floor(G.hid/4));G.hint=d<=1?"🔥 好烫！很近了":d<=2?"🌤 有点暖":"❄️ 很远";snd("tap");if(G.tr<=0){G.found=2;G.ft=0}}},
step:function(G,dt){if(G.t<0)return;if(G.found){G.ft+=dt;if(G.ft>1.5){G.rd++;if(G.rd>=3){G.fin=1;gmFinish(G)}else G.setup()}}if(G.t>=G.dur&&!G.fin){G.fin=1;gmFinish(G)}},
draw:function(c,w,h,t,G){dsky(c,w,h,[200,236,190],[150,210,130]);var g=this.geo(G),pt=PETS[Math.min(2,G.rd)],i;c.fillStyle="#6b3f3a";c.font="bold 15px sans-serif";c.textAlign="center";c.fillText(pt[2],w/2,88);c.font="12px sans-serif";c.fillText("第 "+(G.rd+1)+"/3 只 · 还能翻 "+Math.max(0,G.tr)+" 次",w/2,112);
c.textBaseline="middle";for(i=0;i<12;i++){var x=g.ox+(i%4+.5)*g.cs,y=g.oy+(Math.floor(i/4)+.5)*g.cs,op=G.op.indexOf(i)>=0;c.fillStyle=op?"rgba(120,90,60,.2)":"rgba(255,255,255,.35)";c.beginPath();c.arc(x,y,g.cs*.46,0,7);c.fill();c.font=Math.round(g.cs*.62)+"px serif";c.fillStyle="#000";if(i==G.hid&&(op||G.found==2)){c.fillText(pt[0],x,y+Math.sin(t*8)*3)}else if(!op){c.save();c.translate(x,y);c.rotate(Math.sin(t*2+i)*.04);c.fillText(i%3?"🌿":"🌳",0,0);c.restore()}else c.fillText("·",x,y)}c.textBaseline="alphabetic";
c.font="bold 16px sans-serif";c.fillStyle="#6b3f3a";c.textAlign="center";if(G.found==1)c.fillText("找到啦！"+pt[1]+"回到主人身边 💗",w/2,g.oy+g.cs*3+44);else if(G.found==2)c.fillText(pt[1]+"自己跑出来了，下次再仔细找找",w/2,g.oy+g.cs*3+44);else c.fillText(G.hint||"点一丛灌木翻翻看",w/2,g.oy+g.cs*3+44);
hud(c,G,duo,"🔎 "+G.score+" 分","剩 "+Math.max(0,Math.ceil(G.dur-Math.max(0,G.t)))+"s")},
fin:fin("🔎 搜寻结束",40,function(G){return["帮 "+Math.min(3,G.rd+(G.found==1?0:0))+" 只小动物回家"]})}}
/* ===== Gift sokoban ===== */
var LV=[["######","#@ $.#","#    #","######"],["#######","#.  . #","# $$  #","#  @  #","#######"],["########","#.    .#","#  $$  #","#  @   #","########"]];
function skParse(G){var L=LV[G.lv],g=[],b=[],tg=[],x,y;for(y=0;y<L.length;y++){g.push([]);for(x=0;x<L[y].length;x++){var ch=L[y][x];g[y].push(ch=="#"?1:0);if(ch=="$")b.push([x,y]);if(ch=="."||ch=="*")tg.push([x,y]);if(ch=="@")G.pl=[x,y]}}G.gr=g;G.bx=b;G.tg=tg;G.mv=0;G.hist=[]}
function skMove(G,dx,dy){var px=G.pl[0]+dx,py=G.pl[1]+dy;if(G.gr[py][px])return 0;var bi=-1,i;for(i=0;i<G.bx.length;i++)if(G.bx[i][0]==px&&G.bx[i][1]==py)bi=i;G.hist.push({p:G.pl.slice(),b:G.bx.map(function(a){return a.slice()})});if(bi>=0){var nx=px+dx,ny=py+dy;if(G.gr[ny][nx]||G.bx.some(function(a){return a[0]==nx&&a[1]==ny})){G.hist.pop();return 0}G.bx[bi]=[nx,ny]}G.pl=[px,py];G.mv++;return 1}
function skStuck(G){return G.bx.some(function(b){if(G.tg.some(function(t){return t[0]==b[0]&&t[1]==b[1]}))return false;var w=function(x,y){return G.gr[y]&&G.gr[y][x]!==0};return(w(b[0]-1,b[1])||w(b[0]+1,b[1]))&&(w(b[0],b[1]-1)||w(b[0],b[1]+1))})}
function skDone(G){return G.bx.every(function(b){return G.tg.some(function(t){return t[0]==b[0]&&t[1]==b[1]})})}
function mkSk(duo){return{n:duo?"搬礼物竞赛":"搬礼物",e:"📦",again:duo?0:1,st:[20,40],how:["点屏幕上小人的上下左右方向，小人走一步","走到礼物盒旁会把它推着走，不能拉","把所有 📦 推到 ⭕ 目标上"],
init:function(G){G.dur=150;G.lv=0;G.sw=0;skParse(G)},
geo:function(G){var L=LV[G.lv],cs=Math.min((G.w-30)/L[0].length,(G.h-300)/L.length,56);return{cs:cs,ox:(G.w-cs*L[0].length)/2,oy:130}},
tap:function(G,x,y){if(G.t<0||G.sw)return;var g=this.geo(G),px=g.ox+(G.pl[0]+.5)*g.cs,py=g.oy+(G.pl[1]+.5)*g.cs,dx=x-px,dy=y-py;if(Math.abs(dx)>Math.abs(dy))dx=dx>0?1:-1,dy=0;else dy=dy>0?1:-1,dx=0;if(skMove(G,dx,dy)){snd("tap");if(skStuck(G)&&!skDone(G)){G.sw=-1.2;G.pops.push({t:G.t,x:G.w/2,y:110,s:"箱子卡进角落了，重来一次"});snd("err")}if(skDone(G)){G.score+=15+Math.max(0,20-G.mv);snd("level");buz();G.sw=1.4;G.pops.push({t:G.t,x:G.w/2,y:110,s:"过关！"})}}},
step:function(G,dt){if(G.t<0)return;if(G.sw<0){G.sw+=dt;if(G.sw>=0){G.sw=0;skParse(G)}}else if(G.sw){G.sw-=dt;if(G.sw<=0){G.sw=0;G.lv++;if(G.lv>=LV.length){G.fin=1;gmFinish(G)}else skParse(G)}}if(G.t>=G.dur&&!G.fin){G.fin=1;gmFinish(G)}},
draw:function(c,w,h,t,G){dsky(c,w,h,[255,226,230],[250,200,210]);var g=this.geo(G),L=LV[G.lv],x,y,cs=g.cs;for(y=0;y<L.length;y++)for(x=0;x<L[y].length;x++){var X=g.ox+x*cs,Y=g.oy+y*cs;if(L[y][x]==" "&&false)continue;if(G.gr[y][x])rr(c,X+1,Y+1,cs-2,cs-2,8,"#b78a6e");else if(L[y][x]!=undefined){rr(c,X+1,Y+1,cs-2,cs-2,8,(x+y)%2?"#fff3ea":"#ffe9dc")}}
c.textAlign="center";c.textBaseline="middle";c.font=Math.round(cs*.55)+"px serif";c.fillStyle="#000";G.tg.forEach(function(p){c.fillText("⭕",g.ox+(p[0]+.5)*cs,g.oy+(p[1]+.5)*cs)});G.bx.forEach(function(b){var on=G.tg.some(function(p){return p[0]==b[0]&&p[1]==b[1]});c.font=Math.round(cs*.72)+"px serif";c.fillStyle="#000";c.fillText(on?"🎁":"📦",g.ox+(b[0]+.5)*cs,g.oy+(b[1]+.5)*cs)});c.font=Math.round(cs*.8)+"px serif";c.fillText("🧑",g.ox+(G.pl[0]+.5)*cs,g.oy+(G.pl[1]+.5)*cs+Math.sin(t*5)*2);c.textBaseline="alphabetic";
hud(c,G,duo,"第 "+(G.lv+1)+"/"+LV.length+" 关 · "+G.mv+" 步","剩 "+Math.max(0,Math.ceil(G.dur-Math.max(0,G.t)))+"s")},
fin:fin("📦 搬运完成",60,function(G){return["通过了 "+Math.min(LV.length,G.lv)+"/"+LV.length+" 关"]})}}
var duo;
function wrap(f,d){duo=d;var o=f(d);o.draw=(function(dr){return function(c,w,h,t,G){duo=G.duo?1:0;dr.call(o,c,w,h,t,G)}})(o.draw);return o}
GAMES.boatrun=wrap(mkBoat,0);GAMES.boatrund=wrap(mkBoat,1);GAMES.lostpet=wrap(mkPet,0);GAMES.lostpetd=wrap(mkPet,1);GAMES.gsoko=wrap(mkSk,0);GAMES.gsokod=wrap(mkSk,1);GAMES.gsoko.LV=LV;GAMES.gsoko.mv=skMove;GAMES.gsoko.done=skDone;GAMES.gsoko.parse=skParse})();
/* ---- Duo basketball: both players shoot the same 10-ball round and the team total counts ---- */
(function(){var h=GAMES.hoop;if(!h)return;var d={};for(var k in h)d[k]=h[k];d.n="双人投篮赛";d.again=0;d.how=["按住篮球往后拖，拖得越远力量越大，松手投出","白色虚线是预估的飞行路线，每人 10 球","两个人的得分合计成队伍总分"];
d.fin=function(G){var p=pgm(),ps=p?p.sc||0:0,tot=G.score+ps;return{title:"🏀 投篮赛结束",lines:["队伍总分 "+tot+"（你 "+G.score+" · TA "+ps+"）","你投进 "+G.made+"/10 球"],coins:Math.min(60,tot)+8,sweet:6,xp:3}};GAMES.hoopd=d})();
