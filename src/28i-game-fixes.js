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

/* ---- different scenery for the kite game and the archery range (they used the same sky + green hill) ---- */
(function(){
function wrapBg(id,sky,hl){var g=GAMES[id];if(!g||g.bgPatched)return;g.bgPatched=1;var d=g.draw;g.draw=function(c,w,h,t,G){var a=dsky,b=hill;dsky=function(cc,ww,hh){sky(cc,ww,hh,t)};hill=function(cc,ww,hh,col,y){hl(cc,ww,hh,t,y)};try{d.apply(this,arguments)}finally{dsky=a;hill=b}}}
function mount(c,w,h,y,col,ph,amp){c.fillStyle=col;c.beginPath();c.moveTo(0,h);for(var x=0;x<=w;x+=12)c.lineTo(x,y-Math.abs(Math.sin(x/w*5+ph))*amp);c.lineTo(w,h);c.fill()}
/* archery: golden-hour range with snowy mountains, a fence with pennants and mowed lawn stripes */
wrapBg("arch",function(c,w,h,t){var g=c.createLinearGradient(0,0,0,h*.7);g.addColorStop(0,"#ffcf9a");g.addColorStop(.5,"#ffe6c4");g.addColorStop(1,"#fff6e4");c.fillStyle=g;c.fillRect(0,0,w,h);var sg=c.createRadialGradient(w*.2,h*.3,0,w*.2,h*.3,h*.4);sg.addColorStop(0,"rgba(255,225,150,.9)");sg.addColorStop(1,"rgba(255,225,150,0)");c.fillStyle=sg;c.fillRect(0,0,w,h);mount(c,w,h,h*.62,"#b9a4c8",1,h*.2);mount(c,w,h,h*.7,"#8f9fc4",3,h*.12);c.fillStyle="rgba(255,255,255,.85)";for(var i=0;i<3;i++){var cx=((t*6+i*w*.37)%(w+120))-60;c.beginPath();c.ellipse(cx,h*(.14+i*.07),30,8,0,0,7);c.fill()}},
function(c,w,h,t,y){c.fillStyle="#7cbf5a";c.fillRect(0,h*.76,w,h*.24);for(var i=0;i<12;i++){c.fillStyle=i%2?"rgba(255,255,255,.07)":"rgba(0,0,0,.05)";c.beginPath();c.moveTo(i*w/12*1.0,h*.76);c.lineTo((i+1)*w/12,h*.76);c.lineTo((i+1)*w/12*1.5-w*.25,h);c.lineTo(i*w/12*1.5-w*.25,h);c.fill()}c.fillStyle="#b98650";c.fillRect(0,h*.74,w,4);c.fillRect(0,h*.77,w,3);for(i=0;i<w/40;i++){c.fillRect(i*40+6,h*.72,4,h*.07);c.fillStyle=["#ff6a72","#ffd36e","#6ab8f0","#7fd08a"][i%4];c.beginPath();c.moveTo(i*40+10,h*.71);c.lineTo(i*40+30+Math.sin(t*3+i)*3,h*.725);c.lineTo(i*40+10,h*.74);c.fill();c.fillStyle="#b98650"}});
/* kite game: saturated windy sky, layered rolling hills that drift past, wildflowers */
wrapBg("kite",function(c,w,h,t){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#1f8fe8");g.addColorStop(.6,"#7fcaff");g.addColorStop(1,"#d9f2ff");c.fillStyle=g;c.fillRect(0,0,w,h);for(var i=0;i<6;i++){var cx=w-(((t*34*(1+i*.2))+i*w*.3)%(w+200))+60;c.fillStyle="rgba(255,255,255,"+(.5+i%3*.15)+")";c.beginPath();c.ellipse(cx,h*(.1+i*.09),60+i*6,6+i%2*3,0,0,7);c.fill()}},
function(c,w,h,t,y){var cols=["#8fdc7a","#6cc864","#4fb050"];for(var k=0;k<3;k++){c.fillStyle=cols[k];c.beginPath();c.moveTo(0,h);for(var x=0;x<=w;x+=10)c.lineTo(x,h*(.78+k*.07)+Math.sin((x+t*(10+k*14))/(70-k*14)+k)*(8+k*3));c.lineTo(w,h);c.fill()}for(var i=0;i<26;i++){var fx=((i*83-t*(30))%(w+40)+w+40)%(w+40)-20,fy=h*.92+(i*17%24);c.fillStyle=["#fff","#ffd36e","#ff8fb0","#c8a0ff"][i%4];c.beginPath();c.arc(fx,fy,2.2,0,7);c.fill()}});
})();
