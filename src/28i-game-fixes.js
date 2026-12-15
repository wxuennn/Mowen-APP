/* ---- Game fixes added after play-testing: easier box pushing controls ---- */
(function(){
function patchSk(D){if(!D||D.__fx)return;D.__fx=1;var ot=D.tap,od=D.draw,self=D;
 function walk(G,dx,dy){var g=self.geo(G),px=g.ox+(G.pl[0]+.5)*g.cs,py=g.oy+(G.pl[1]+.5)*g.cs;ot.call(self,G,px+dx*60,py+dy*60)}
 D.how=["手机：在屏幕上朝想走的方向滑动，或点小人的上下左右","电脑：用方向键或 W A S D 走，R 键重新开始本关","走到礼物盒旁会把它推着走，不能拉；箱子卡进角落会自动重来","把所有 📦 推到 ⭕ 目标上"];
 D.tap=function(G,x,y){if(G.t<0||G.sw)return;G.sk0={x:x,y:y};G.skl={x:x,y:y}};
 D.key=function(G,k){if(G.t<0||G.sw)return;var m={ArrowUp:[0,-1],w:[0,-1],W:[0,-1],ArrowDown:[0,1],s:[0,1],S:[0,1],ArrowLeft:[-1,0],a:[-1,0],A:[-1,0],ArrowRight:[1,0],d:[1,0],D:[1,0]}[k];if(m){walk(G,m[0],m[1]);return true}if(k=="r"||k=="R"){G.sw=-.01;return true}};
 D.move=function(G,x,y){if(G.sk0)G.skl={x:x,y:y}};
 D.up=function(G){var a=G.sk0,b=G.skl;G.sk0=null;G.skl=null;if(!a||!b||G.t<0||G.sw)return;var dx=b.x-a.x,dy=b.y-a.y;if(Math.hypot(dx,dy)<18){ot.call(self,G,a.x,a.y);return}if(Math.abs(dx)>Math.abs(dy))walk(G,dx>0?1:-1,0);else walk(G,0,dy>0?1:-1)};
 }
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
