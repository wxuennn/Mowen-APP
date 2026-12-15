/* ---- v170: every shop mini-game is played "inside the shop": the top of the screen shows the same panorama as the shop window,
   the lower part is that shop's counter / floor in its own colours. The game's own first full-screen background fill is replaced. ---- */
(function(){
var MAP={latte:"cafe",memory:"flower",pairs:"flower",catch:"bakery",ice:"ice",boba:"boba",cakedeco:"dessert",cakedecod:"dessert",giftwrap:"gift",giftwrapd:"gift",gsoko:"gift",gsokod:"gift",inflate:"balloon",inflated:"balloon",bubble:"balloon",petspa:"petsalon",lostpet:"petsalon",lostpetd:"petsalon",nails:"salon",nailsd:"salon",gemcut:"jewel",gemcutd:"jewel",puzzle:"toy",puzzled:"toy",shelve:"bookshop",shelved:"bookshop",bbq:"night",bbqd:"night",ktv:"ktv",ktvd:"ktv",bowl:"bowling",bowld:"bowling",ludo:"boardg",ludod:"boardg",mj1:"mahjong",mjd1:"mahjong",mj4:"mahjong",mjd4:"mahjong",bad:"gym",badS:"gym",hoop:"hoopcourt",hoopd:"hoopcourt",claw:"claw",coinwish:"wish",coinwishd:"wish",piano:"piano",order:"resto",dinner:"resto",whack:"whack",ringtoss:"ring"};
/* per shop: floor colours [top,bottom], pattern, counter lip colour */
var FL={cafe:["#c89a6a","#9a6a40","wood","#7a4a2a"],flower:["#d8ecc0","#a8cf90","tile","#c98aa8"],bakery:["#f0d4a8","#d8aa70","wood","#b87a4a"],ice:["#ffd6e6","#f5aac8","check","#e0709a"],boba:["#fbd8e6","#f2a8c6","check","#c85f8a"],dessert:["#ffe0ea","#f7b6cb","dots","#e07a9a"],gift:["#d8c8f4","#b49ae0","carpet","#7a5ab8"],balloon:["#ffe0b8","#e8b878","wood","#d85a6a"],petsalon:["#cfeaf8","#9acbe8","tile","#5aa0c8"],salon:["#fbd8ec","#eaa8d0","tile","#c060a0"],jewel:["#3a2a5a","#241840","carpet","#d8b84a"],toy:["#ffe9a8","#f0c860","check","#e8584f"],bookshop:["#d8b088","#a87c50","wood","#6a4428"],night:["#4a2a3a","#2a1624","stone","#e8453c"],ktv:["#2a1048","#14082a","carpet","#ff5ac8"],bowling:["#e8c890","#c09860","lane","#2a2a6a"],boardg:["#8a5a3a","#5a3820","wood","#d8b84a"],mahjong:["#2f8a5a","#1f6a44","felt","#6a2a1a"],gym:["#e8c48a","#c89858","court","#2a5a98"],hoopcourt:["#e0a868","#b87a40","court","#2a3a6a"],claw:["#cfd8f8","#98a8e0","check","#e8584f"],wish:["#2a4a4a","#14282c","grass","#7a7a88"],piano:["#d8c0f0","#b090d8","wood","#6a4a98"],resto:["#e8c8a0","#c09868","tile","#a83a3a"],whack:["#8ad06a","#5aa84a","grass","#6a4a2a"],ring:["#ffd8a0","#f0a860","check","#e8584f"]};
var pal={};
function floor(c,w,y0,h,F,t){var g=c.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,F[0]);g.addColorStop(1,F[1]);c.fillStyle=g;c.fillRect(0,y0,w,h);var k=F[2],i,j;c.save();c.beginPath();c.rect(0,y0,w,h);c.clip();c.lineWidth=1.2;
 if(k=="wood"){c.strokeStyle="rgba(60,30,10,.16)";for(i=0;i<h/26+1;i++){c.beginPath();c.moveTo(0,y0+i*26);c.lineTo(w,y0+i*26);c.stroke();for(j=0;j<w/70+1;j++){c.beginPath();c.moveTo(j*70+(i%2)*35,y0+i*26);c.lineTo(j*70+(i%2)*35,y0+i*26+26);c.stroke()}}}
 else if(k=="check"||k=="tile"){var z=k=="check"?30:44;for(i=0;i<h/z+1;i++)for(j=0;j<w/z+1;j++){if((i+j)%2==0){c.fillStyle="rgba(255,255,255,.22)";c.fillRect(j*z,y0+i*z,z,z)}else{c.fillStyle="rgba(0,0,0,.05)";c.fillRect(j*z,y0+i*z,z,z)}}}
 else if(k=="dots"){c.fillStyle="rgba(255,255,255,.35)";for(i=0;i<h/22+1;i++)for(j=0;j<w/22+1;j++){c.beginPath();c.arc(j*22+(i%2)*11,y0+i*22,2.4,0,7);c.fill()}}
 else if(k=="carpet"){c.strokeStyle="rgba(255,255,255,.1)";for(i=0;i<h/16;i++){c.beginPath();c.moveTo(0,y0+i*16);for(j=0;j<=w;j+=10)c.lineTo(j,y0+i*16+(j/10%2?3:0));c.stroke()}}
 else if(k=="stone"){c.strokeStyle="rgba(255,255,255,.08)";for(i=0;i<h/30+1;i++)for(j=0;j<w/50+1;j++)c.strokeRect(j*50+(i%2)*25-25,y0+i*30,50,30)}
 else if(k=="lane"){c.fillStyle="rgba(255,255,255,.12)";for(i=0;i<w/30;i++)c.fillRect(i*30,y0,2,h);c.fillStyle="rgba(0,0,0,.08)";c.fillRect(0,y0,w,6)}
 else if(k=="felt"){c.fillStyle="rgba(0,0,0,.08)";for(i=0;i<h/6;i++)c.fillRect(0,y0+i*6,w,1);var g2=c.createRadialGradient(w/2,y0+h*.5,10,w/2,y0+h*.5,w*.7);g2.addColorStop(0,"rgba(255,255,255,.14)");g2.addColorStop(1,"rgba(0,0,0,.18)");c.fillStyle=g2;c.fillRect(0,y0,w,h)}
 else if(k=="court"){c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=2;c.strokeRect(14,y0+14,w-28,h-28);c.beginPath();c.moveTo(w/2,y0+14);c.lineTo(w/2,y0+h-14);c.stroke();for(i=0;i<w/16;i++){c.fillStyle=i%2?"rgba(255,255,255,.05)":"rgba(0,0,0,.05)";c.fillRect(i*16,y0,16,h)}}
 else if(k=="grass"){c.strokeStyle="rgba(40,100,40,.35)";for(i=0;i<w/6;i++){var gx=i*6+(i*7%5),gy=y0+((i*37)%h);c.beginPath();c.moveTo(gx,gy);c.quadraticCurveTo(gx+Math.sin(t*2+i)*2,gy-5,gx+Math.sin(t*2+i)*3,gy-9);c.stroke()}}
 c.restore()}
function RG(w){var s=Math.min(w,560)/680,hp=80,top=44;return{s:s,hp:hp,top:top,fy:top+hp,dy:top+hp+48,hud:94}}
function roomBg(c,w,h,t,sid,top){var F=FL[sid]||["#f4e2c8","#d8b890","wood","#a87a50"],g=RG(w),s=g.s,fy=g.fy,dk={night:1,ktv:1,jewel:1,wish:1}[sid];
 if(!top){c.fillStyle=F[0];c.fillRect(0,0,w,h);floor(c,w,fy+2,h-fy-2,F,t);return}
 window.SI_NOLIVE=1;c.save();c.beginPath();c.rect(0,g.top,w,g.hp);c.clip();c.translate((w-680*s)/2,g.top-46*2*s);c.scale(s,s);try{window.siDraw(c,sid,t)}catch(e){}c.restore();window.SI_NOLIVE=0;
 if(w>680*s+2){c.fillStyle=F[0];c.fillRect(0,g.top,(w-680*s)/2,g.hp);c.fillRect(w-(w-680*s)/2,g.top,(w-680*s)/2,g.hp)}
 var tb=c.createLinearGradient(0,0,0,g.top+8);tb.addColorStop(0,dk?"rgba(22,12,36,1)":"rgba(255,249,242,1)");tb.addColorStop(.85,dk?"rgba(22,12,36,1)":"rgba(255,249,242,1)");tb.addColorStop(1,dk?"rgba(22,12,36,0)":"rgba(255,249,242,0)");c.fillStyle=tb;c.fillRect(0,0,w,g.top+8);
 c.fillStyle="rgba(0,0,0,.18)";c.fillRect(0,fy-2,w,5);
 c.fillStyle=F[3];c.beginPath();c.roundRect(-6,fy-8,w+12,14,6);c.fill();c.fillStyle="rgba(255,255,255,.35)";c.fillRect(0,fy-6,w,2.4);
 var sh=c.createLinearGradient(0,fy+6,0,fy+30);sh.addColorStop(0,"rgba(0,0,0,.2)");sh.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=sh;c.fillRect(0,fy+6,w,24)}
var NOSHIFT={mj1:1,mjd1:1,mj4:1,mjd4:1,order:1,dinner:1};
function wrap(id,sid){var D=GAMES[id];if(!D||D.__room||!D.draw)return;D.__room=1;var od=D.draw,sh=!NOSHIFT[id];
 if(sh){var oi=D.init,ot=D.tap,om=D.move;D.init=function(G){G.dy=RG(G.w).dy;G.h-=G.dy;return oi&&oi.apply(this,arguments)};if(ot)D.tap=function(G,x,y){return ot.call(this,G,x,y-(G.dy||0))};if(om)D.move=function(G,x,y){return om.call(this,G,x,y-(G.dy||0))}}
 D.draw=function(c,w,h,t,G){var dy=sh?(G.dy||0):0,H=dy?G.h:h,fh=dy?H+dy:h,done=false,of=c.fillRect;
  roomBg(c,w,fh,t,sid,0);
  c.fillRect=function(x,y,ww,hh){if(!done&&x<=0&&y<=0&&ww>=w-1&&hh>=H-1){done=true;return}return of.apply(this,arguments)};
  window.__HQ=[];if(dy){c.save();c.translate(0,dy);window.__RDY=dy}
  try{return od.call(this,c,w,H,t,G)}finally{delete c.fillRect;if(dy){window.__RDY=0;c.restore()}roomBg(c,w,fh,t,sid,1);var q=window.__HQ;window.__HQ=null;if(q&&q.length){c.save();c.translate(0,dy?RG(w).hud-42:0);q.forEach(function(a){try{_gh(c,a[0],a[1],a[2])}catch(e){}});c.restore()}}}}
var _gh=ghud;ghud=function(c,G,a,b){if(window.__HQ){window.__HQ.push([G,a,b]);return}return _gh(c,G,a,b)};
Object.keys(MAP).forEach(function(id){wrap(id,MAP[id])});
window.roomBg=roomBg;
})();
