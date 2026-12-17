/* ---- Hedge maze (v164): fog of war, you steer one cell at a time (drag / swipe / arrow keys), find the stars and the gate yourself ---- */
(function(){
var CW=9,CH=13,MPAD=null;
function mazePad(on){
 if(!MPAD){
  MPAD=document.createElement("div");MPAD.className="maze-pad";MPAD.setAttribute("aria-label","迷宫方向控制");
  [["上","ArrowUp","maze-up"],["左","ArrowLeft","maze-left"],["下","ArrowDown","maze-down"],["右","ArrowRight","maze-right"]].forEach(function(a){
   var b=document.createElement("button");b.type="button";b.className="maze-key "+a[2];b.textContent=a[0];b.setAttribute("aria-label","向"+a[0]+"移动");
   b.onpointerdown=function(e){e.preventDefault();e.stopPropagation();if(G&&/^maze/.test(G.id)&&G.def.key)G.def.key(G,a[1]);};MPAD.appendChild(b);
  });document.body.appendChild(MPAD);
 }
 MPAD.style.display=on?"grid":"none";
}
function genMaze(G){var N=CW*CH,wl=[],vis=[],i;for(i=0;i<N;i++){wl.push(15);vis.push(0)}var st=[0];vis[0]=1;var DX=[0,1,0,-1],DY=[-1,0,1,0];while(st.length){var c0=st[st.length-1],x=c0%CW,y=Math.floor(c0/CW),nb=[];for(var d=0;d<4;d++){var nx=x+DX[d],ny=y+DY[d];if(nx>=0&&ny>=0&&nx<CW&&ny<CH&&!vis[ny*CW+nx])nb.push(d)}if(!nb.length){st.pop();continue}var d2=nb[Math.floor(G.rnd()*nb.length)],n2=(y+DY[d2])*CW+x+DX[d2];wl[c0]&=~(1<<d2);wl[n2]&=~(1<<((d2+2)%4));vis[n2]=1;st.push(n2)}
/* open a few extra walls so there are loops */for(i=0;i<10;i++){var cx=1+Math.floor(G.rnd()*(CW-2)),cy=1+Math.floor(G.rnd()*(CH-2)),dd=Math.floor(G.rnd()*4),c1=cy*CW+cx,c2=(cy+DY[dd])*CW+cx+DX[dd];wl[c1]&=~(1<<dd);wl[c2]&=~(1<<((dd+2)%4))}return wl}
function path(G,a,b){var q=[a],prev={},DX=[0,1,0,-1],DY=[-1,0,1,0];prev[a]=-1;while(q.length){var c0=q.shift();if(c0==b)break;var x=c0%CW,y=Math.floor(c0/CW);for(var d=0;d<4;d++){if(G.wl[c0]&(1<<d))continue;var n=(y+DY[d])*CW+x+DX[d];if(prev[n]===undefined){prev[n]=c0;q.push(n)}}}if(prev[b]===undefined)return[];var p=[],c=b;while(c!=a){p.unshift(c);c=prev[c]}return p}
function geo(G){if(G.w>G.h*1.2&&G.h<560){var c2=Math.min((G.w-260)/CW,(G.h-76)/CH);return{cs:c2,ox:Math.max(14,(G.w-200-c2*CW)/2),oy:58}}var cs=Math.min((G.w-24)/CW,(G.h-250)/CH);return{cs:cs,ox:(G.w-cs*CW)/2,oy:92}}
var DX=[0,1,0,-1],DY=[-1,0,1,0];
function reveal(G){var x=G.pos%CW,y=Math.floor(G.pos/CW);for(var j=-2;j<=2;j++)for(var i=-2;i<=2;i++){var nx=x+i,ny=y+j;if(nx<0||ny<0||nx>=CW||ny>=CH)continue;if(i*i+j*j<=8)G.sn[ny*CW+nx]=1}}
function mv(G,d){if(G.fin||G.ps<1||d<0)return false;if(G.wl[G.pos]&(1<<d)){G.bump=.2;return false}var x=G.pos%CW,y=Math.floor(G.pos/CW);G.from=G.pos;G.pos=(y+DY[d])*CW+x+DX[d];G.ps=0;G.dir=d;G.tr[G.from]=1;reveal(G);snd("tap");return true}
function aimDir(G){var g=geo(G),px=g.ox+(G.pos%CW+.5)*g.cs,py=g.oy+(Math.floor(G.pos/CW)+.5)*g.cs,dx=G.px-px,dy=G.py-py,m=g.cs*.35;if(Math.abs(dx)<m&&Math.abs(dy)<m)return[-1,-1];var hx=dx>0?1:3,hy=dy>0?2:0;return Math.abs(dx)>=Math.abs(dy)?[hx,Math.abs(dy)>m?hy:-1]:[hy,Math.abs(dx)>m?hx:-1]}
function go(G){var a=aimDir(G);if(!mv(G,a[0])&&a[1]>=0)mv(G,a[1])}
function mk(duo){return{n:duo?"迷宫竞速":"迷宫寻宝",e:"🌿",again:duo?0:1,st:[18,30],how:["迷宫里很黑，只能看到小人身边的几格；每次的迷宫大小和路线都不一样","按住屏幕往想去的方向拖，小人就一格一格地走（电脑用方向键 / WASD）","走错了是死路就退回来，脚印会帮你记住走过的地方","找到 3 颗 ⭐（每颗 4 分），再走到右下角的出口大门，越快奖励越多"],
init:function(G){mazePad(1);var SZ=[[7,11,70],[9,13,90],[11,15,110]][Math.floor(G.rnd()*3)];CW=SZ[0];CH=SZ[1];G.mw=CW;G.mh=CH;G.wl=genMaze(G);G.pos=0;G.from=0;G.ps=1;G.f=0;G.dur=SZ[2];G.st=[];G.sn={};G.tr={};var used={0:1},k=0;while(G.st.length<3&&k<200){k++;var c=Math.floor(G.rnd()*CW*CH);if(!used[c]&&c>CW*3){used[c]=1;G.st.push({c:c,g:0})}}G.ex=CW*CH-1;G.got=0;G.fin=0;G.ft=0;G.px=0;G.py=0;G.dn=0;G.cd=0;G.dir=2;G.bump=0;reveal(G)},
tap:function(G,x,y){G.dn=1;G.px=x;G.py=y;G.cd=0;go(G)},
move:function(G,x,y){if(G.dn){G.px=x;G.py=y}},
up:function(G){G.dn=0},
key:function(G,k){var m={ArrowUp:0,w:0,W:0,ArrowRight:1,d:1,D:1,ArrowDown:2,s:2,S:2,ArrowLeft:3,a:3,A:3}[k];if(m!==undefined)mv(G,m)},
step:function(G,dt){if(G.t<0)return;if(G.fin){G.ft+=dt;if(G.ft>1.4)gmFinish(G);return}if(G.bump>0)G.bump-=dt;if(G.ps<1){G.ps=Math.min(1,G.ps+dt*7);if(G.ps>=1){G.st.forEach(function(s){if(!s.g&&s.c==G.pos){s.g=1;G.got++;G.score+=4;snd("coin");pop(G,G,s.c)}});if(G.pos==G.ex){if(G.got>=3){var bonus=Math.max(0,Math.round((G.dur-G.t)/4));G.score+=6+bonus;G.fin=1;G.ft=0;snd("level");G.bonus=bonus}else{G.msg=1.8}}}}if(G.dn&&G.ps>=1){G.cd-=dt;if(G.cd<=0){go(G);G.cd=.02}}if(G.msg>0)G.msg-=dt;if(G.t>=G.dur){G.fin=2;G.ft=0}},
draw:function(c,w,h,t,G){dsky(c,w,h,[198,236,170],[130,200,120]);var g=geo(G),cs=g.cs,i;rr(c,g.ox-8,g.oy-8,cs*CW+16,cs*CH+16,14,"#4a8a3a");rr(c,g.ox-3,g.oy-3,cs*CW+6,cs*CH+6,10,"#e9f6c8");
for(i=0;i<CW*CH;i++){var x=g.ox+(i%CW)*cs,y=g.oy+Math.floor(i/CW)*cs;if((i%CW+Math.floor(i/CW))%2){c.fillStyle="rgba(120,180,90,.14)";c.fillRect(x,y,cs,cs)}}
c.lineCap="round";for(i=0;i<CW*CH;i++){var x0=g.ox+(i%CW)*cs,y0=g.oy+Math.floor(i/CW)*cs,w0=G.wl[i];c.strokeStyle="#2f7a3a";c.lineWidth=7;c.beginPath();if(w0&1){c.moveTo(x0,y0);c.lineTo(x0+cs,y0)}if(w0&2){c.moveTo(x0+cs,y0);c.lineTo(x0+cs,y0+cs)}if(w0&4){c.moveTo(x0,y0+cs);c.lineTo(x0+cs,y0+cs)}if(w0&8){c.moveTo(x0,y0);c.lineTo(x0,y0+cs)}c.stroke();c.strokeStyle="#58b858";c.lineWidth=3.5;c.stroke()}
c.font=Math.round(cs*.7)+"px serif";c.textAlign="center";c.textBaseline="middle";G.st.forEach(function(s){if(s.g||!G.sn[s.c])return;c.save();c.translate(g.ox+(s.c%CW+.5)*cs,g.oy+(Math.floor(s.c/CW)+.5)*cs+Math.sin(t*3+s.c)*2);c.fillText("⭐",0,0);c.restore()});
var ex=G.ex;c.globalAlpha=!G.sn[ex]?0:G.got>=3?1:.55;c.fillText("🚪",g.ox+(ex%CW+.5)*cs,g.oy+(Math.floor(ex/CW)+.5)*cs);c.globalAlpha=1;c.textBaseline="alphabetic";
for(i=0;i<CW*CH;i++){if(G.tr[i]){c.fillStyle="rgba(255,255,255,.45)";c.beginPath();c.arc(g.ox+(i%CW+.5)*cs,g.oy+(Math.floor(i/CW)+.5)*cs,cs*.09,0,7);c.fill()}}
var fx=G.from%CW,fy=Math.floor(G.from/CW),cx=G.pos%CW,cy=Math.floor(G.pos/CW),px=g.ox+(fx+(cx-fx)*G.ps+.5)*cs,py=g.oy+(fy+(cy-fy)*G.ps+.5)*cs;if(G.bump>0)px+=Math.sin(G.bump*60)*2;c.save();c.translate(px,py+cs*.32);var sc2=cs/62;c.scale(sc2,sc2);person(0,0,LK,G.ps<1?1:0,t,"");c.restore();
var rad=cs*3.4,fg=c.createRadialGradient(px,py,cs*1.1,px,py,rad);fg.addColorStop(0,"rgba(16,36,24,0)");fg.addColorStop(1,"rgba(16,36,24,.55)");
for(i=0;i<CW*CH;i++){var cx2=g.ox+(i%CW)*cs,cy2=g.oy+Math.floor(i/CW)*cs;if(!G.sn[i]){c.fillStyle="#16301f";c.fillRect(cx2-3,cy2-3,cs+6,cs+6)}else{var d2=Math.hypot(cx2+cs/2-px,cy2+cs/2-py);if(d2>cs*2.9){c.fillStyle="rgba(16,36,24,.42)";c.fillRect(cx2,cy2,cs,cs)}}}
if(G.dn&&G.ps>=1){var a2=aimDir(G)[0];if(a2>=0){c.fillStyle="rgba(255,255,255,.85)";c.font="bold "+Math.round(cs*.5)+"px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText(["▲","▶","▼","◀"][a2],px+DX[a2]*cs*.78,py+DY[a2]*cs*.78);c.textBaseline="alphabetic"}}
if(G.msg>0){rr(c,w/2-110,h-150,220,34,17,"rgba(255,255,255,.92)");c.fillStyle="#6b3f3a";c.font="bold 14px sans-serif";c.textAlign="center";c.fillText("先找齐 3 颗 ⭐ 再来出口哦",w/2,h-128)}
var pg=duo?pgm():null;ghud(c,G,duo?"我 "+G.score+" · TA "+(pg?pg.sc||0:0):"⭐ "+G.got+"/3 · "+G.score+" 分","剩 "+Math.max(0,Math.ceil(G.dur-Math.max(0,G.t)))+"s");},
fin:function(G){var duo=G.duo,p=duo?pgm():null,ps=p?p.sc||0:0,tot=G.score+ps,ln=[G.fin==1?"走出了迷宫！":"时间到，没能走出来","拿到 ⭐ "+G.got+"/3"];if(duo)return{title:"🌿 迷宫结束",lines:["队伍总分 "+tot+"（你 "+G.score+" · TA "+ps+"）"].concat(ln),coins:Math.min(40,tot)+8,sweet:6,xp:3};return{title:G.fin==1?"🌿 走出迷宫":"🌿 差一点点",lines:["总分 "+G.score].concat(ln),coins:Math.min(30,G.score),sweet:0,xp:2}}}}
function pop(G,G2,c){var g=geo(G);G.pops.push({t:G.t,x:g.ox+(c%CW+.5)*g.cs,y:g.oy+(Math.floor(c/CW)+.5)*g.cs-16,s:"+4"})}
GAMES.maze=mk(0);GAMES.mazed=mk(1);GAMES.maze.geo=geo;
var mazeClose=gmClose;gmClose=function(q){mazePad(0);return mazeClose(q)};
})();
