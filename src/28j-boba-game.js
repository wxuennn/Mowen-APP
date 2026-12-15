/* ---- Bubble tea shop game: pour the tea to the line, add the toppings the customer asked for, seal and shake ---- */
(function(){
var TEAS=[{n:"红茶奶茶",c:"#b8743c",d:"#8f5428"},{n:"抹茶奶茶",c:"#9cc45a",d:"#78a03c"},{n:"芋泥奶茶",c:"#c9a4de",d:"#a67cc4"},{n:"蜜桃乌龙",c:"#ffb48a",d:"#f08c5c"}],FACE=["🙂","😋","🧑","👩","👧","🧔","😎","👵"];
WORKG.boba=1;
function mk(G){var tea=TEAS[Math.floor(G.rnd()*TEAS.length)],p=2+Math.floor(G.rnd()*3),k=G.rnd()<.45?1+Math.floor(G.rnd()*2):0,ic=Math.floor(G.rnd()*3);return{tea:tea,lv:.5+G.rnd()*.3,want:[p,k,ic],face:FACE[Math.floor(G.rnd()*FACE.length)],pat:1,fill:0,have:[0,0,0],items:[],ph:0,sh:0,pts:0,msg:"",mt:0,out:0}}
function cupBox(G){var w=G.w,h=G.h,cw=Math.min(G.dy?160:150,w*(G.dy?.42:.4)),ch=cw*1.25;return{x:w/2-cw/2,y:h*(G.dy?.4:.36),w:cw,h:ch,bw:cw*.8}}
function btns(G){var w=G.w,h=G.h,y=h-92,bw=Math.min(100,(w-48)/3);return[0,1,2].map(function(i){return{x:w/2-bw*1.5-8+i*(bw+8),y:y,w:bw,h:68}})}
function sealBtn(G){var cb=cupBox(G);return{x:G.w-96,y:cb.y+cb.h*.3,w:84,h:44}}
function inB(b,x,y){return x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h}
function pop(G,s,x,y){G.pops.push({t:G.t,x:x,y:y,s:s})}
function done(G,o){var tot=o.pts+(o.pat>.5?1:0);G.score+=tot;G.served=(G.served||0)+1;o.ph=3;o.out=0;pop(G,"+"+tot+(o.pat>.5?"（快手 +1）":""),G.w/2,G.h*.3);fxp(G,G.w/2,G.h*.5,"#ffe3a8");snd("coin");buz()}
function next(G){G.o=mk(G)}
GAMES.boba={n:"奶茶调制",e:"🧋",again:1,st:[28,50],how:["顾客点什么就做什么：头顶的小气泡写着要加几颗珍珠、椰果和冰块","① 按住屏幕倒茶，茶面升到虚线时松手（倒多了会洒出来）","② 点下面的料罐，加够顾客要的数量，再点「封杯」","③ 连点杯子把奶茶摇匀。每位顾客的耐心有限，做得越快分越高，一共 60 秒"],
init:function(G){G.dur=60;G.left=60;G.pour=false;G.served=0;G.shk=0;next(G)},
tap:function(G,x,y){var o=G.o;if(!o||G.left<=0)return;if(o.ph==0){G.pour=true;return}if(o.ph==1){var b=btns(G),i;for(i=0;i<3;i++)if(inB(b[i],x,y)){if(o.items.length>=14){pop(G,"杯子满了",G.w/2,G.h*.3);return}o.have[i]++;o.items.push({k:i,y:cupBox(G).y+4,vy:120,x:(Math.random()-.5)*.8,r:Math.random()});snd("tap");return}if(inB(sealBtn(G),x,y)){var d=Math.abs(o.have[0]-o.want[0])+Math.abs(o.have[1]-o.want[1])+Math.abs(o.have[2]-o.want[2]),tp=Math.max(0,3-d);o.pts+=tp;pop(G,tp==3?"配料正确 +3":d?"配料差 "+d+" 个 +"+tp:"+"+tp,G.w/2,G.h*.3);o.ph=2;o.sh=0;snd("coin")}return}if(o.ph==2){o.sh+=1;G.shk=.25;snd("tap");if(o.sh>=8){o.pts+=1;done(G,o)}}},
up:function(G){var o=G.o;if(!G.pour||!o)return;G.pour=false;if(o.ph!=0||o.fill<.04)return;var e=Math.abs(o.fill-o.lv),p=o.fill>1?0:e<.04?3:e<.09?2:e<.16?1:0;o.pts+=p;pop(G,o.fill>1?"洒出来了…":p==3?"刚刚好 +3":p==2?"不错 +2":p==1?"差一点 +1":"倒偏了",G.w/2,G.h*.3);o.ph=1;snd(p?"coin":"err")},
step:function(G,dt){if(G.t<0)return;G.left-=dt;G.shk=Math.max(0,G.shk-dt);var o=G.o;if(G.left<=0){if(!G.fin1){G.fin1=1;gmFinish(G)}return}if(!o)return;
if(o.ph<3){o.pat-=dt/(o.ph==0?24:24);if(o.pat<=0){pop(G,"客人等不及走了",G.w/2,G.h*.3);snd("err");o.ph=4;o.out=0}}
if(o.ph==0&&G.pour){o.fill+=dt*.42;if(o.fill>1.08){G.pour=false;o.fill=1.08;GAMES.boba.up(G)}}
o.items.forEach(function(it){var cb=cupBox(G),fl=cb.y+cb.h-14;it.vy+=900*dt;it.y+=it.vy*dt;var floor=it.k==2?cb.y+cb.h*(1-o.fill*.9)+8:fl-(it.r*10);if(it.y>floor){it.y=floor;it.vy=it.k==2?0:-it.vy*.25}});
if(o.ph>=3){o.out+=dt;if(o.out>(o.ph==3?.9:.6))next(G)}},
draw:function(c,w,h,t,G){var o=G.o||{items:[],have:[0,0,0],want:[0,0,0],fill:0,ph:0,tea:TEAS[0],lv:.6,pat:1};dsky(c,w,h,[255,232,240],[255,246,220]);c.fillStyle="rgba(255,255,255,.55)";for(var i=0;i<7;i++){c.beginPath();c.arc((i*97+t*10)%w,h*.18+((i*53)%40),3,0,7);c.fill()}
/* counter */rr(c,0,h*.78,w,h*.22,0,"#e8b88a");rr(c,0,h*.78,w,8,0,"#f5d6ae");for(i=0;i<w/60+1;i++)rr(c,i*60,h*.78+14,2,h*.2,0,"rgba(120,70,30,.12)");
/* shop wall: menu board */rr(c,w*.06,h*.09,w*.88,34,10,"rgba(255,255,255,.7)");c.fillStyle="#b85a82";c.font="bold 13px sans-serif";c.textAlign="center";c.fillText("🧋 今日特饮："+o.tea.n,w/2,h*.09+22);
/* customer */var out=o.ph>=3?Math.min(1,o.out*1.6):0,cx=w/2+out*(o.ph==4?-w*.6:w*.6),cy=h*.2+6;c.save();c.globalAlpha=1-out*.6;c.font="46px serif";c.textAlign="center";c.fillText(o.face||"🙂",cx,cy+Math.sin(t*3)*2);c.restore();
if(o.ph<3){var bx=w/2-110,by=h*.2+22;rr(c,bx,by,220,40,14,"rgba(255,255,255,.95)");poly(c,[[w/2-8,by+40],[w/2+8,by+40],[w/2,by+50]],"rgba(255,255,255,.95)");c.font="bold 15px sans-serif";c.fillStyle="#5a3a2a";c.textAlign="center";c.fillText("🟤×"+o.want[0]+"  ⚪×"+o.want[1]+"  🧊×"+o.want[2],w/2,by+26);rr(c,w/2-70,by-10,140,7,3,"rgba(0,0,0,.12)");rr(c,w/2-70,by-10,140*Math.max(0,o.pat),7,3,o.pat>.5?"#7fd08a":o.pat>.25?"#ffd36e":"#ef6a6a")}
/* cup */var cb=cupBox(G),sh2=G.shk>0?Math.sin(t*50)*5*G.shk*4:0;c.save();c.translate(sh2,0);var cx0=cb.x,cy0=cb.y,cw=cb.w,ch=cb.h,bw=cb.bw,ox=(cw-bw)/2;blob(c,cx0+cw/2,cy0+ch+6,cw*.55,9,"rgba(0,0,0,.14)");
c.save();c.beginPath();c.moveTo(cx0,cy0);c.lineTo(cx0+cw,cy0);c.lineTo(cx0+cw-ox,cy0+ch);c.lineTo(cx0+ox,cy0+ch);c.closePath();c.fillStyle="rgba(255,255,255,.55)";c.fill();c.clip();
var fl=Math.min(1,o.fill),topY=cy0+ch-ch*fl*.92;if(fl>0){var g2=c.createLinearGradient(0,topY,0,cy0+ch);g2.addColorStop(0,o.tea.c);g2.addColorStop(1,o.tea.d);c.fillStyle=g2;c.beginPath();c.moveTo(cx0,topY+Math.sin(t*4)*1.5*(G.pour?1:.2));for(var xx=0;xx<=cw;xx+=10)c.lineTo(cx0+xx,topY+Math.sin(t*4+xx/12)*1.5*(G.pour?1:.2));c.lineTo(cx0+cw,cy0+ch);c.lineTo(cx0,cy0+ch);c.fill()}
o.items.forEach(function(it){var ix=cx0+cw/2+it.x*bw*.6,iy=it.y;if(it.k==0){blob(c,ix,iy,7,7,"#2e1c14");blob(c,ix-2,iy-2,2,2,"rgba(255,255,255,.4)")}else if(it.k==1){rr(c,ix-6,iy-6,12,12,3,"rgba(255,255,255,.92)");rr(c,ix-4,iy-4,5,5,2,"rgba(200,230,255,.8)")}else{c.save();c.translate(ix,iy);c.rotate(it.r*1.2);rr(c,-9,-9,18,18,4,"rgba(215,240,255,.75)");rr(c,-6,-6,6,6,2,"rgba(255,255,255,.85)");c.restore()}});
c.restore();c.strokeStyle="rgba(120,100,130,.55)";c.lineWidth=3;c.beginPath();c.moveTo(cx0,cy0);c.lineTo(cx0+ox,cy0+ch);c.lineTo(cx0+cw-ox,cy0+ch);c.lineTo(cx0+cw,cy0);c.stroke();c.fillStyle="rgba(255,255,255,.35)";c.fillRect(cx0+8,cy0+8,6,ch*.7);
if(o.ph==0){var ly=cy0+ch-ch*o.lv*.92;c.setLineDash([8,6]);c.strokeStyle="#ff6a8a";c.lineWidth=2.5;c.beginPath();c.moveTo(cx0-14,ly);c.lineTo(cx0+cw+14,ly);c.stroke();c.setLineDash([]);c.fillStyle="#ff6a8a";c.font="bold 12px sans-serif";c.textAlign="left";c.fillText("倒到这里",cx0+cw+18,ly+4)}
if(o.ph>=2){rr(c,cx0-4,cy0-12,cw+8,14,6,o.ph==2?"#ffb6cf":"#ff9ec0");c.fillStyle="#e85a8a";c.fillRect(cx0+cw*.62,cy0-42,5,34)}
c.restore();
/* teapot + stream */if(o.ph==0){var px=cx0+cw*.5,py=cy0-34,tl=G.pour?-.55:-.15,sxl=-44*Math.cos(tl)+9*Math.sin(tl),syl=-44*Math.sin(tl)-9*Math.cos(tl);c.save();c.translate(px-sxl+8,py-syl);c.rotate(tl);rr(c,-26,-22,52,44,14,"#f6ead4");rr(c,-26,-22,52,10,5,"#e8d2ac");rr(c,-8,-30,16,10,4,"#d4b88a");c.fillStyle=o.tea.c;c.fillRect(-18,-6,36,4);poly(c,[[-26,-6],[-44,-14],[-44,-4],[-26,6]],"#f6ead4");c.restore();if(G.pour){c.fillStyle=o.tea.c;c.globalAlpha=.9;c.fillRect(px+6,py+2,5,topY-py-2);c.globalAlpha=1}
c.fillStyle="rgba(90,50,30,.8)";c.font="bold 14px sans-serif";c.textAlign="center";c.fillText(G.pour?"倒…松手":"按住屏幕倒茶",w/2,h*.78-12+(-10))}
/* topping buttons */if(o.ph==1){var bb=btns(G),nm=["珍珠","椰果","冰块"],col=["#6a4a3a","#7ab8d8","#8ac8e8"];for(i=0;i<3;i++){var b=bb[i];rr(c,b.x,b.y+4,b.w,b.h,16,"rgba(0,0,0,.12)");rr(c,b.x,b.y,b.w,b.h,16,"#fffdf8");rr(c,b.x,b.y,b.w,b.h,16,"rgba(255,255,255,0)");c.strokeStyle=col[i];c.lineWidth=2.5;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,16);c.stroke();c.font="26px serif";c.textAlign="center";c.fillStyle="#000";c.fillText(["🟤","⚪","🧊"][i],b.x+b.w/2,b.y+34);c.font="bold 12px sans-serif";c.fillStyle="#6a4a3a";c.fillText(nm[i]+" "+o.have[i]+"/"+o.want[i],b.x+b.w/2,b.y+56)}
var sb=sealBtn(G);rr(c,sb.x,sb.y,sb.w,sb.h,14,"#ff8fb0");c.fillStyle="#fff";c.font="bold 15px sans-serif";c.textAlign="center";c.fillText("封杯 ✓",sb.x+42,sb.y+28)}
if(o.ph==2){c.fillStyle="rgba(90,50,30,.85)";c.font="bold 16px sans-serif";c.textAlign="center";c.fillText("连点杯子摇匀！ "+o.sh+"/8",w/2,h-40);rr(c,w/2-80,h-28,160,8,4,"rgba(0,0,0,.12)");rr(c,w/2-80,h-28,160*Math.min(1,o.sh/8),8,4,"#ff8fb0")}
ghud(c,G,"得分 "+G.score+" · 已出 "+(G.served||0)+" 杯","⏱ "+Math.max(0,Math.ceil(G.left))+" 秒")},
fin:function(G){return{title:"🧋 打烊啦",lines:["一共做好 "+(G.served||0)+" 杯，得分 "+G.score],coins:Math.min(90,G.score*2),sweet:0,xp:3}}};
})();
