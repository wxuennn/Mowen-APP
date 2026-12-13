/* ---- Game fixes added after play-testing: easier box pushing controls ---- */
(function(){
function patchSk(D){if(!D||D.__fx)return;D.__fx=1;var ot=D.tap,od=D.draw,self=D;
 function pad(G){var cx=G.w-76,cy=G.h-92;return{cx:cx,cy:cy,b:[[0,-40,0,-1],[0,40,0,1],[-40,0,-1,0],[40,0,1,0]]}}
 function walk(G,dx,dy){var g=self.geo(G),px=g.ox+(G.pl[0]+.5)*g.cs,py=g.oy+(G.pl[1]+.5)*g.cs;ot.call(self,G,px+dx*60,py+dy*60)}
 D.how=["右下角有方向键，点哪边小人就往哪边走一步；也可以在屏幕上滑动","走到礼物盒旁会把它推着走，不能拉","把所有 📦 推到 ⭕ 目标上；左下角可以撤销一步"];
 D.tap=function(G,x,y){if(G.t<0||G.sw)return;if(y>G.h-110&&y<G.h-60&&x<G.w*.5){ot.call(self,G,x,y);return}var p=pad(G);for(var i=0;i<4;i++){var q=p.b[i];if(Math.hypot(x-(p.cx+q[0]),y-(p.cy+q[1]))<24){walk(G,q[2],q[3]);return}}G.sk0={x:x,y:y};G.skl={x:x,y:y}};
 D.move=function(G,x,y){if(G.sk0)G.skl={x:x,y:y}};
 D.up=function(G){var a=G.sk0,b=G.skl;G.sk0=null;G.skl=null;if(!a||!b||G.t<0||G.sw)return;var dx=b.x-a.x,dy=b.y-a.y;if(Math.hypot(dx,dy)<24)return;if(Math.abs(dx)>Math.abs(dy))walk(G,dx>0?1:-1,0);else walk(G,0,dy>0?1:-1)};
 D.draw=function(c,w,h,t,G){od.call(self,c,w,h,t,G);var p=pad(G);p.b.forEach(function(q){var X=p.cx+q[0],Y=p.cy+q[1];c.fillStyle="rgba(255,255,255,.92)";c.beginPath();c.arc(X,Y,21,0,7);c.fill();c.strokeStyle="rgba(210,140,120,.6)";c.lineWidth=2;c.stroke();c.fillStyle="#d9707a";c.beginPath();var a=Math.atan2(q[3],q[2]);c.moveTo(X+Math.cos(a)*9,Y+Math.sin(a)*9);c.lineTo(X+Math.cos(a+2.4)*9,Y+Math.sin(a+2.4)*9);c.lineTo(X+Math.cos(a-2.4)*9,Y+Math.sin(a-2.4)*9);c.closePath();c.fill()})}}
patchSk(GAMES.gsoko);patchSk(GAMES.gsokod);
})();
