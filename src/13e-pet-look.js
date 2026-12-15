/* ---- Pet look: softer shading, blush, whiskers, inner ears, and hand-drawn accessories instead of emoji ---- */
PAC.push(["🧣","小围巾",45],["🕶️","墨镜",50],["⭐","星星发夹",40],["🎓","学士帽",70]);
(function(){
function acc(a,x,y0,f,t){/* head centre is (x+f*7, y0-15); top of head about y0-22 */
 var hx=x+f*7,ht=y0-22,i;g.save();
 if(a=="🎀"){var bx=hx-f*4,by=ht+1;g.fillStyle="#ff7aa6";g.strokeStyle="#d24d7c";g.lineWidth=.8;[-1,1].forEach(function(sg){g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(bx+sg*6,by-6,bx+sg*8,by-1);g.quadraticCurveTo(bx+sg*6,by+4,bx,by);g.fill();g.stroke()});g.fillStyle="rgba(255,255,255,.45)";g.beginPath();g.ellipse(bx-4,by-2,2,1,-.4,0,7);g.fill();blob(g,bx,by,2,2,"#e8548a")}
 else if(a=="👑"){var cx=hx,cb=ht+2;g.fillStyle="#ffcf3a";g.strokeStyle="#c98f10";g.lineWidth=.8;g.beginPath();g.moveTo(cx-7,cb);g.lineTo(cx-8,cb-8);g.lineTo(cx-3.5,cb-4);g.lineTo(cx,cb-10);g.lineTo(cx+3.5,cb-4);g.lineTo(cx+8,cb-8);g.lineTo(cx+7,cb);g.closePath();g.fill();g.stroke();g.fillStyle="rgba(255,255,255,.5)";g.fillRect(cx-6,cb-2,12,1);blob(g,cx,cb-10,1.3,1.3,"#ff5a7a");blob(g,cx-8,cb-8,1.1,1.1,"#6ab0ff");blob(g,cx+8,cb-8,1.1,1.1,"#6ab0ff");blob(g,cx,cb-3,1.2,1.2,"#ff5a7a")}
 else if(a=="🎩"){var cx=hx+f*1,cb=ht+2;g.fillStyle="#2c2a36";g.beginPath();g.ellipse(cx,cb,10,2.6,0,0,7);g.fill();g.fillRect(cx-6,cb-11,12,11);g.beginPath();g.ellipse(cx,cb-11,6,1.8,0,0,7);g.fill();g.fillStyle="#c93c4c";g.fillRect(cx-6,cb-4,12,2.6);g.fillStyle="rgba(255,255,255,.25)";g.fillRect(cx-4.5,cb-10,1.6,8)}
 else if(a=="🌸"){var cb=ht+3;g.strokeStyle="#5fa84a";g.lineWidth=1.6;g.beginPath();g.ellipse(hx,y0-15,8.5,8,0,3.35,6.07);g.stroke();var cols=["#ff8fb1","#ffd36e","#fff","#c79bff","#ff8fb1"];for(i=0;i<5;i++){var an=3.5+i*.56,fx=hx+Math.cos(an)*8.6,fy=y0-15+Math.sin(an)*8.1;for(var k=0;k<5;k++)blob(g,fx+Math.cos(k*1.2566)*1.7,fy+Math.sin(k*1.2566)*1.7,1.3,1.3,cols[i]);blob(g,fx,fy,1,1,"#ffb703")}}
 else if(a=="🎧"){g.strokeStyle="#3c4466";g.lineWidth=2;g.beginPath();g.ellipse(hx,y0-15,9,9.4,0,3.3,6.12);g.stroke();[-1,1].forEach(function(sg){rr(g,hx+sg*9-2.2,y0-17,4.4,7,2,"#5b8def");rr(g,hx+sg*9-1,y0-16,2,5,1,"#a9c4ff")})}
 else if(a=="🧢"){var cx=hx,cb=ht+4;g.fillStyle="#e8484f";g.beginPath();g.ellipse(cx,cb,9,8,0,3.14,6.28);g.fill();g.fillStyle="#b82f3a";g.beginPath();g.ellipse(cx+f*8,cb,7,1.8,0,0,7);g.fill();blob(g,cx,cb-8,1.3,1.3,"#fff");g.strokeStyle="rgba(255,255,255,.4)";g.lineWidth=.7;g.beginPath();g.moveTo(cx,cb-8);g.lineTo(cx,cb);g.stroke()}
 else if(a=="🧣"){var sx=x+f*3,sy=y0-8;rr(g,sx-9,sy-2,18,5,2.5,"#e8484f");g.fillStyle="rgba(255,255,255,.4)";g.fillRect(sx-7,sy-.5,3,2);g.fillRect(sx-1,sy-.5,3,2);g.fillRect(sx+5,sy-.5,3,2);var sw=Math.sin(t*3)*1.2;g.fillStyle="#c9333c";g.beginPath();g.moveTo(sx-f*7,sy+2);g.lineTo(sx-f*3+sw,sy+10);g.lineTo(sx-f*9+sw,sy+9);g.closePath();g.fill()}
 else if(a=="🕶️"){var ex=hx+f*2.6,ey=y0-16;g.fillStyle="#1c1c28";g.beginPath();g.roundRect(ex-8,ey-2.4,7.5,5,2);g.fill();g.beginPath();g.roundRect(ex+.5,ey-2.4,7.5,5,2);g.fill();g.fillRect(ex-1,ey-1.2,2,1);g.fillStyle="rgba(255,255,255,.4)";g.fillRect(ex-6.5,ey-1.6,2.5,1);g.fillRect(ex+2,ey-1.6,2.5,1)}
 else if(a=="⭐"){var sx=hx-f*6,sy=y0-24;g.fillStyle="#ffd23a";g.strokeStyle="#d49a0c";g.lineWidth=.7;g.beginPath();for(i=0;i<10;i++){var r=i%2?2.3:5,an=-1.571+i*.628;g.lineTo(sx+Math.cos(an)*r,sy+Math.sin(an)*r)}g.closePath();g.fill();g.stroke();blob(g,sx-1,sy-1,.9,.9,"rgba(255,255,255,.8)")}
 else if(a=="🎓"){var cx=hx,cb=ht+1;g.fillStyle="#2f3550";g.beginPath();g.ellipse(cx,cb+1,6.5,3,0,0,3.14);g.fill();g.beginPath();g.moveTo(cx-11,cb-2);g.lineTo(cx,cb-6.5);g.lineTo(cx+11,cb-2);g.lineTo(cx,cb+2.4);g.closePath();g.fill();g.strokeStyle="#f1c54a";g.lineWidth=1;g.beginPath();g.moveTo(cx+8,cb-2);g.lineTo(cx+8,cb+5);g.stroke();blob(g,cx+8,cb+5.4,1.4,1.4,"#f1c54a")}
 g.restore()}
function look(x,y,k,t,m,f,ex){var hop=m?Math.abs(Math.sin(t*12))*4:Math.sin(t*2)*.8;if(ex.hp)hop+=Math.abs(Math.sin(ex.hp*14))*5;if(ex.sl)hop=Math.sin(t*1.5)*.5;var y0=y-hop,hx=x+f*7,hy=y0-15;
 /* soft highlight on the head, blush, whiskers */
 g.fillStyle="rgba(255,255,255,.28)";g.beginPath();g.ellipse(hx-f*2.5,hy-5.5,4.2,2.2,-.35*f,0,7);g.fill();
 if(k!="pan"&&k!="duck"){g.fillStyle="rgba(255,120,140,.3)";g.beginPath();g.ellipse(hx+f*3.8,hy+2.4,2.3,1.5,0,0,7);g.fill()}
 else if(k=="duck"){g.fillStyle="rgba(255,150,120,.4)";g.beginPath();g.ellipse(hx+f*3,hy+2.4,2.1,1.4,0,0,7);g.fill()}
 if(k=="cat"||k=="fox"||k=="bun"||k=="ham"){g.strokeStyle="rgba(60,40,40,.5)";g.lineWidth=.6;for(var i=-1;i<=1;i+=2){g.beginPath();g.moveTo(hx+f*5.6,hy+1.6+i*.5);g.lineTo(hx+f*11.8,hy+.6+i*2.4);g.stroke()}}
 if(k=="cat"){blob(g,x+f*3.6,y0-23.5,1.1,1.7,"rgba(255,160,170,.9)");blob(g,x+f*10.5,y0-23.2,1.1,1.7,"rgba(255,160,170,.9)");g.strokeStyle="rgba(120,60,20,.35)";g.lineWidth=1;for(i=0;i<3;i++){g.beginPath();g.moveTo(hx-5+i*5,hy-9);g.lineTo(hx-5+i*5+f,hy-6.5);g.stroke()}}
 if(k=="bun"){blob(g,x+f*3,y0-26,1.4,5.2,"rgba(255,170,190,.7)");blob(g,x+f*9,y0-26,1.4,5.2,"rgba(255,170,190,.7)")}
 if(k=="dog"){blob(g,hx+f*2,hy-5,2.4,1.6,"rgba(255,230,190,.8)");blob(g,hx+f*10,hy-2,1.7,1.1,"#3a2a30")}
 if(k=="ham"){blob(g,x,y0-6,5.5,4.2,"rgba(255,248,235,.85)")}
 if(k=="cat"||k=="dog"||k=="fox"){blob(g,x,y0-4.5,5,3.8,"rgba(255,250,240,.55)")}
 /* eye sparkle */
 if(!(ex.sl||ex.hp>0)){blob(g,hx+f*2.4,hy-.9,.55,.55,"#fff")}}
var _pd=petDraw;petDraw=function(x,y,k,t,m,f,hungry,ex){ex=ex||{};var a=ex.ac;ex.ac=null;_pd(x,y,k,t,m,f,hungry,ex);ex.ac=a;look(x,y,k,t,m,f,ex);if(a){var hop=m?Math.abs(Math.sin(t*12))*4:Math.sin(t*2)*.8;if(ex.hp)hop+=Math.abs(Math.sin(ex.hp*14))*5;if(ex.sl)hop=Math.sin(t*1.5)*.5;acc(a,x,y-hop,f,t)}};
})();
