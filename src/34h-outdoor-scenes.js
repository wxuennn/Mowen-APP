/* ---- Hand-drawn animated previews for the outdoor / play shops (each one has its own picture and motion) ----
   siDraw() in 34f draws emoji scenes from a table; the shops below get a fully custom canvas scene instead.
   Everything is drawn in a 340x140 box (the caller scales it x2). */
(function(){
var W=340,H=140,TAU=Math.PI*2;
function lg(c,y0,y1,a,b){var q=c.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q}
function rg(c,x,y,r,a,b){var q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,a);q.addColorStop(1,b);return q}
function ov(c,x,y,rx,ry,f,rot){c.fillStyle=f;c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot||0,0,TAU);c.fill()}
function rb(c,x,y,w,h,r,f){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function tx(c,s,x,y,z,col,al){c.font="bold "+z+"px sans-serif";c.textAlign="center";c.fillStyle=col||"#fff";c.fillText(s,x,y)}
function sky(c,a,b,h){c.fillStyle=lg(c,0,h||100,a,b);c.fillRect(0,0,W,H)}
function sun(c,x,y,r,t,col){var g=rg(c,x,y,r*3.4,"rgba("+(col||"255,236,160")+",.65)","rgba("+(col||"255,236,160")+",0)");c.fillStyle=g;c.fillRect(x-r*3.4,y-r*3.4,r*6.8,r*6.8);ov(c,x,y,r,r,"#ffe27a");ov(c,x-r*.25,y-r*.25,r*.55,r*.55,"rgba(255,255,255,.55)")}
function cloud(c,x,y,s,al){c.save();c.globalAlpha=al==null?.92:al;ov(c,x,y,18*s,7*s,"#fff");ov(c,x-11*s,y+2*s,11*s,6*s,"#fff");ov(c,x+12*s,y+2*s,13*s,6*s,"#fff");ov(c,x+2*s,y-5*s,10*s,7*s,"#fff");c.restore()}
function drift(c,t,y,s,sp,ph,al){cloud(c,((t*sp+ph)%(W+90))-45,y,s,al)}
function hill(c,y,amp,len,ph,f){c.fillStyle=f;c.beginPath();c.moveTo(0,H);for(var i=0;i<=W;i+=8)c.lineTo(i,y+Math.sin(i/len+ph)*amp);c.lineTo(W,H);c.fill()}
function bird(c,x,y,s,t){c.strokeStyle="rgba(60,60,80,.7)";c.lineWidth=1.2;var f=Math.sin(t*8+x)*2.2*s;c.beginPath();c.moveTo(x-5*s,y-f);c.quadraticCurveTo(x-2*s,y-3*s,x,y);c.quadraticCurveTo(x+2*s,y-3*s,x+5*s,y-f);c.stroke()}
function tree(c,x,y,s,t,col,col2){var sw=Math.sin(t*1.3+x)*2*s;rb(c,x-3*s,y-26*s,6*s,28*s,2,"#8a5a3a");rb(c,x-1*s,y-26*s,2*s,28*s,1,"rgba(255,255,255,.15)");ov(c,x+sw,y-34*s,22*s,17*s,col);ov(c,x-13*s+sw,y-26*s,14*s,12*s,col);ov(c,x+14*s+sw,y-26*s,14*s,12*s,col);ov(c,x+sw-5*s,y-40*s,13*s,9*s,col2||"rgba(255,255,255,.12)")}
function person(c,x,y,s,hair,top,t,wave){ov(c,x,y+14*s,8*s,2*s,"rgba(0,0,0,.12)");rb(c,x-5*s,y,10*s,13*s,[5*s,5*s,2,2],top);ov(c,x,y-4*s,5*s,5*s,"#ffd9b8");c.fillStyle=hair;c.beginPath();c.arc(x,y-5*s,5.2*s,Math.PI,TAU);c.fill();ov(c,x-1.8*s,y-3.6*s,.7*s,.7*s,"#333");ov(c,x+1.8*s,y-3.6*s,.7*s,.7*s,"#333")}
function heart(c,x,y,s,col){c.fillStyle=col;c.beginPath();c.moveTo(x,y+3*s);c.bezierCurveTo(x-6*s,y-2*s,x-3*s,y-6*s,x,y-3*s);c.bezierCurveTo(x+3*s,y-6*s,x+6*s,y-2*s,x,y+3*s);c.fill()}
function butterfly(c,x,y,s,t,col){var f=Math.abs(Math.sin(t*12))*.8+.2;c.save();c.translate(x,y);ov(c,-3*s*f,-1*s,3.5*s*f,3*s,col,-.4);ov(c,3*s*f,-1*s,3.5*s*f,3*s,col,.4);ov(c,0,0,.8*s,3*s,"#444");c.restore()}
function blades(c,x0,x1,y,t,col,amp,n){c.strokeStyle=col;c.lineWidth=1.3;for(var i=0;i<n;i++){var x=x0+(x1-x0)*i/n+(i*7%5);c.beginPath();c.moveTo(x,y+(i%3)*3);c.quadraticCurveTo(x+Math.sin(t*2+i)*amp*.5,y-4-(i%3),x+Math.sin(t*2+i)*amp,y-7-(i%4))}}
function grass(c,x0,x1,y,t,col,amp,n){c.strokeStyle=col;c.lineWidth=1.3;for(var i=0;i<n;i++){var x=x0+(x1-x0)*i/n+(i*7%5),yy=y+(i*13%9),w=Math.sin(t*2.2+i*.7)*amp;c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(x+w*.4,yy-4,x+w,yy-8-(i%3));c.stroke()}}
function vg(c){var q=c.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,W*.62);q.addColorStop(0,"rgba(0,0,0,0)");q.addColorStop(1,"rgba(40,20,10,.22)");c.fillStyle=q;c.fillRect(0,0,W,H)}
function petals(c,t,n,cols){for(var i=0;i<n;i++){var p=(t*.12+i/n)%1;c.save();c.translate((i*61+p*80)%W,p*H);c.rotate(t*2+i);ov(c,0,0,2.4,1.3,cols[i%cols.length]);c.restore()}}
var SC={};

/* ---- picnic: blanket on a lawn, big tree, falling leaves, ants and a butterfly ---- */
SC.picnic=function(c,t){sky(c,"#a9dcff","#fff0cf",92);sun(c,292,22,11,t);drift(c,t,24,1,4,20);drift(c,t,40,.7,6,190,.7);hill(c,84,5,52,0,"#bfe3a8");hill(c,92,4,38,2,"#a6d68c");c.fillStyle=lg(c,96,H,"#97d57c","#6fbd62");c.fillRect(0,96,W,44);grass(c,0,W,104,t,"#5aa850",3,46);
 tree(c,292,100,1.15,t,"#4fa860","rgba(255,255,255,.14)");for(var i=0;i<4;i++){var p=(t*.2+i/4)%1;c.save();c.translate(268+i*14+Math.sin(t*2+i)*10,50+p*80);c.rotate(t*3+i);ov(c,0,0,3,1.6,i%2?"#7cc86a":"#e8b84a");c.restore()}
 var q=function(u,v){return[70+u*210-v*34,110+v*24]};c.fillStyle="rgba(0,0,0,.14)";c.beginPath();var a=q(0,0),b=q(1,0),d=q(1,1),e=q(0,1);c.moveTo(a[0]+4,a[1]+5);c.lineTo(b[0]+4,b[1]+5);c.lineTo(d[0]+4,d[1]+5);c.lineTo(e[0]+4,e[1]+5);c.fill();
 for(var r=0;r<4;r++)for(var k=0;k<10;k++){var p1=q(k/10,r/4),p2=q((k+1)/10,r/4),p3=q((k+1)/10,(r+1)/4),p4=q(k/10,(r+1)/4);c.fillStyle=(r+k)%2?"#fff5ec":"#ee5a62";c.beginPath();c.moveTo(p1[0],p1[1]);c.lineTo(p2[0],p2[1]);c.lineTo(p3[0],p3[1]);c.lineTo(p4[0],p4[1]);c.fill()}
 c.strokeStyle="rgba(120,30,40,.35)";c.lineWidth=1;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
 rb(c,92,100,34,18,[3,3,6,6],"#b9783e");rb(c,92,100,34,5,2,"#d49a5a");c.strokeStyle="#8a5a2c";c.lineWidth=2;c.beginPath();c.arc(109,100,11,Math.PI,TAU);c.stroke();rb(c,96,96,12,6,2,"#fff");rb(c,104,95,8,8,2,"#7fd08a");c.strokeStyle="rgba(90,50,20,.4)";c.lineWidth=1;for(i=0;i<4;i++){c.beginPath();c.moveTo(94+i*8,106);c.lineTo(94+i*8,117);c.stroke()}
 c.fillStyle="#ff5a62";c.beginPath();c.moveTo(210,112);c.arc(222,112,14,Math.PI,0);c.closePath();c.fill();c.fillStyle="#9ee08a";c.beginPath();c.arc(222,112,14,0,Math.PI);c.fill();c.fillStyle="#fff6e0";c.beginPath();c.arc(222,112,11,Math.PI,0);c.fill();c.fillStyle="#ff6a72";c.beginPath();c.arc(222,112,11,Math.PI,0);c.lineTo(211,112);c.fill();for(i=0;i<4;i++)ov(c,214+i*5,107+(i%2)*3,.9,1.4,"#2a1a1a");
 ov(c,150,116,15,4,"#fff");ov(c,150,114,13,3.2,"#fbe3b8");rb(c,140,104,20,10,[4,4,1,1],"#fff7ea");ov(c,150,103,4,3,"#ff4a5a");ov(c,150,100,1.2,1.2,"#fff");
 rb(c,178,106,7,9,[1,1,3,3],"#fff");ov(c,181.5,106,3.5,1.2,"#c85a3a");rb(c,190,107,7,8,[1,1,3,3],"#fff");ov(c,193.5,107,3.5,1.2,"#4a9ad8");
 for(i=0;i<8;i++){var u=((t*.08+i/8)%1);var ax=60+u*130,ay=124+Math.sin(u*9)*1.5;ov(c,ax,ay,1.3,.9,"#2a1a1a")}
 var by=84,sw=Math.sin(t*1.2);person(c,132,by,1.05,"#6a3a22","#7fb8f0",t);person(c,168,by,1.05,"#2a1a2a","#f5a3b5",t);rb(c,126,by+11,12,5,2,"#3a4a7a");rb(c,162,by+11,12,5,2,"#7a3a5a");
 var hp=(t*.25)%1;c.globalAlpha=1-hp;heart(c,150+Math.sin(t*2)*4,by-12-hp*26,1.1+hp*.6,"#ff6a8a");c.globalAlpha=1;
 butterfly(c,120+Math.sin(t*.7)*80+60,56+Math.sin(t*1.9)*10,1.2,t,"#ffb347");vg(c)};

/* ---- park: pond with ducks, fountain, lamp, bench and pigeons at golden hour ---- */
SC.park=function(c,t){sky(c,"#ffc99a","#fff0d8",90);sun(c,60,50,12,t,"255,200,120");drift(c,t,22,.9,3,100,.8);drift(c,t,34,.6,5,260,.6);
 hill(c,78,4,30,1,"#8fc27a");for(var i=0;i<7;i++)tree(c,18+i*52,86,.62+(i%3)*.08,t,i%2?"#5aa860":"#6cb86a");c.fillStyle=lg(c,88,H,"#a6d98a","#78c070");c.fillRect(0,88,W,52);
 c.fillStyle="#f2e2c0";c.beginPath();c.moveTo(150,140);c.quadraticCurveTo(190,118,176,94);c.lineTo(188,94);c.quadraticCurveTo(212,118,214,140);c.fill();c.strokeStyle="rgba(150,110,60,.35)";c.lineWidth=1;c.beginPath();c.moveTo(150,140);c.quadraticCurveTo(190,118,176,94);c.stroke();
 ov(c,64,114,56,17,"#7fb8e0");ov(c,64,112,52,14,lg(c,98,126,"#a8dcf5","#6aa8d8"));c.save();c.beginPath();c.ellipse(64,112,52,14,0,0,TAU);c.clip();for(i=0;i<3;i++){var r=((t*.5+i/3)%1);c.strokeStyle="rgba(255,255,255,"+(.5-r*.5)+")";c.lineWidth=1;c.beginPath();c.ellipse(46+i*20,112+(i%2)*2,r*18,r*5,0,0,TAU);c.stroke()}c.fillStyle="rgba(255,255,255,.35)";c.fillRect(20+Math.sin(t)*6,104,22,1.5);c.fillRect(70+Math.sin(t+2)*6,119,26,1.5);c.restore();
 for(i=0;i<2;i++){var dx=64+Math.sin(t*.5+i*3)*30,dy=112+i*3+Math.sin(t*2+i)*1,dr=Math.cos(t*.5+i*3)>0?1:-1;c.save();c.translate(dx,dy);c.scale(dr,1);ov(c,0,0,7,4,"#fff");ov(c,6,-4,3.2,3.2,i?"#7a5a2a":"#2a7a4a");rb(c,8.5,-4.5,4,2,1,"#ff9a3a");ov(c,2,-.5,4,2.2,"#e8e8e8");ov(c,7,-4.7,.6,.6,"#111");c.restore();ov(c,dx,dy+4,8,1.4,"rgba(255,255,255,.4)")}
 var fx=262,fy=112;ov(c,fx,fy+4,34,8,"rgba(0,0,0,.12)");ov(c,fx,fy,32,9,"#d9d0c2");ov(c,fx,fy-1,29,7,"#8cc8ec");ov(c,fx,fy-1,29,7,"rgba(255,255,255,.2)");rb(c,fx-4,fy-26,8,26,2,"#e2d9cb");ov(c,fx,fy-26,14,4,"#d9d0c2");ov(c,fx,fy-26,11,2.6,"#9ad2f2");rb(c,fx-2.5,fy-42,5,17,2,"#e2d9cb");ov(c,fx,fy-42,6,2.2,"#d9d0c2");
 for(i=0;i<12;i++){var a=i/12*TAU,ph=(t*.9+i/12)%1,sp=1+i%2*.3;var sx=fx+Math.cos(a)*ph*20*sp,sy=fy-42+Math.sin(ph*Math.PI)*-10+ph*ph*40+(Math.sin(a)*ph*3);c.fillStyle="rgba(190,230,255,"+(.9-ph*.5)+")";c.beginPath();c.arc(sx,sy,1.3,0,TAU);c.fill()}
 for(i=0;i<5;i++){var ph2=(t*1.1+i/5)%1;c.fillStyle="rgba(200,236,255,"+(.9-ph2*.4)+")";c.beginPath();c.arc(fx+Math.sin(i*2)*3,fy-48+ph2*ph2*36-ph2*8,1.4,0,TAU);c.fill()}
 rb(c,98,100,5,24,2,"#3a3a46");rb(c,92,94,17,9,[5,5,2,2],"#3a3a46");var fl=.75+Math.sin(t*5)*.08;c.fillStyle=rg(c,100,98,34,"rgba(255,214,130,"+(.55*fl)+")","rgba(255,214,130,0)");c.fillRect(66,64,68,68);rb(c,95,95,11,6,2,"rgba(255,236,170,.95)");
 var bx=308;rb(c,bx-18,98,36,5,2,"#a8693a");rb(c,bx-18,88,36,5,2,"#b87a46");rb(c,bx-16,103,3,12,1,"#3a2a2a");rb(c,bx+13,103,3,12,1,"#3a2a2a");rb(c,bx-18,92,3,14,1,"#8a5a2a");rb(c,bx+15,92,3,14,1,"#8a5a2a");person(c,bx-5,80,.85,"#2a2a3a","#8ab8e8",t);person(c,bx+7,80,.85,"#6a3a22","#f2a0b8",t);
 for(i=0;i<3;i++){var px=170+i*22+Math.sin(t*.4+i)*10,pk=Math.max(0,Math.sin(t*5+i*2));ov(c,px,126-(pk>.7?1.5:0),5,3.6,"#9a9aac");ov(c,px+(i%2?-4:4),123+pk*2,2.4,2.2,"#6a6a84");c.fillStyle="#ffb04a";c.fillRect(px+(i%2?-7:5),123+pk*2,2,1)}
 petals(c,t,10,["#ffc4d8","#fff0a8"]);vg(c)};

/* ---- archery: range with mowed grass, hay-bale targets, flags, wind sock and an archer who actually shoots ---- */
SC.arch=function(c,t){sky(c,"#9cd0f5","#e8f4ff",86);drift(c,t,18,.8,3,40,.8);drift(c,t,34,.6,4,220,.6);c.fillStyle="#8fb0d0";c.beginPath();c.moveTo(0,84);c.lineTo(40,52);c.lineTo(80,84);c.lineTo(120,60);c.lineTo(180,84);c.lineTo(240,48);c.lineTo(300,84);c.lineTo(340,64);c.lineTo(340,90);c.lineTo(0,90);c.fill();c.fillStyle="rgba(255,255,255,.7)";c.beginPath();c.moveTo(240,48);c.lineTo(228,64);c.lineTo(252,64);c.fill();
 hill(c,86,3,40,0,"#7cbf6a");for(var i=0;i<8;i++){c.fillStyle=i%2?"#7ac56a":"#8ad27a";c.beginPath();c.moveTo(-40+i*70,H);c.lineTo(60+i*30-40,88);c.lineTo(60+i*30,88);c.lineTo(i*70+30,H);c.fill()}
 for(i=0;i<12;i++){rb(c,10+i*30,84,3,10,1,"#a8764a")}rb(c,0,86,W,2.5,1,"#c98a52");rb(c,0,91,W,2.5,1,"#c98a52");
 for(i=0;i<9;i++){var fxp=18+i*38,wv=Math.sin(t*3+i)*2;c.fillStyle=["#ff6a72","#ffd36e","#6ab8f0","#7fd08a"][i%4];c.beginPath();c.moveTo(fxp,70);c.lineTo(fxp+9+wv,73);c.lineTo(fxp,76);c.fill();c.strokeStyle="#a8764a";c.lineWidth=1;c.beginPath();c.moveTo(fxp,68);c.lineTo(fxp,86);c.stroke()}
 c.strokeStyle="#5a4a3a";c.lineWidth=1.5;c.beginPath();c.moveTo(34,30);c.lineTo(34,66);c.stroke();var sa=Math.sin(t*2.4)*.25;for(i=0;i<4;i++){c.save();c.translate(34+i*7,30+i*1.2+sa*i*3);c.rotate(sa);c.fillStyle=i%2?"#fff":"#ff6a3a";c.fillRect(0,0,7,6-i*.8);c.restore()}
 var tx0=270,ty0=82,cyc=4.2,u=t%cyc;var hit=u>1.9;rb(c,tx0-26,ty0+8,52,30,5,"#d9b45a");c.strokeStyle="rgba(120,80,20,.5)";c.lineWidth=1;for(i=0;i<8;i++){c.beginPath();c.moveTo(tx0-24+i*7,ty0+10);c.lineTo(tx0-24+i*7,ty0+36);c.stroke()}
 rb(c,tx0-3,ty0,6,18,2,"#8a5a3a");var wob=hit?Math.sin((u-1.9)*28)*Math.max(0,1-(u-1.9)*1.3)*.07:0;c.save();c.translate(tx0,ty0-6);c.rotate(wob);var cols=["#fff","#222","#4a9ad8","#e8484f","#ffd23a"];for(i=0;i<5;i++)ov(c,0,0,26-i*5,26-i*5,cols[i]);c.restore();
 var ax=58,ay=100;person(c,ax,ay-14,1.15,"#5a3a22","#5aa06a",t);var draw=u<1.5?Math.min(1,u/1.2):0;var bow=hit?0:1;c.strokeStyle="#7a4a22";c.lineWidth=2.2;c.beginPath();c.arc(ax+9,ay-3,12,-1.1,1.1);c.stroke();c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=.9;c.beginPath();var tipx=ax+9+Math.cos(-1.1)*12,tipy=ay-3+Math.sin(-1.1)*12,btx=ax+9+Math.cos(1.1)*12,bty=ay-3+Math.sin(1.1)*12;c.moveTo(tipx,tipy);c.lineTo(ax+9-draw*8,ay-3);c.lineTo(btx,bty);c.stroke();
 function arrow(x,y,ang){c.save();c.translate(x,y);c.rotate(ang);c.strokeStyle="#8a5a2a";c.lineWidth=1.6;c.beginPath();c.moveTo(-14,0);c.lineTo(5,0);c.stroke();c.fillStyle="#ddd";c.beginPath();c.moveTo(5,-2);c.lineTo(10,0);c.lineTo(5,2);c.fill();c.fillStyle="#ff6a72";c.beginPath();c.moveTo(-14,0);c.lineTo(-18,-3);c.lineTo(-11,0);c.lineTo(-18,3);c.fill();c.restore()}
 if(u<1.5)arrow(ax+9-draw*8+14,ay-3,0);else if(u<1.9){var f=(u-1.5)/.4,px=ax+23+f*(tx0-ax-23),py=ay-3+(ty0-6-ay+3)*f-Math.sin(f*Math.PI)*16;arrow(px,py,Math.atan2((ty0-6-ay+3)-Math.cos(f*Math.PI)*16*Math.PI,tx0-ax-23))}else{arrow(tx0-6,ty0-8,0);var pf=(u-1.9)/1.6;if(pf<1){c.globalAlpha=1-pf;tx(c,"10!",tx0,ty0-34-pf*14,13,"#e8484f");for(i=0;i<5;i++){ov(c,tx0+Math.cos(i*1.3)*pf*20,ty0-6+Math.sin(i*1.3)*pf*20,1.5,1.5,"#ffd23a")}c.globalAlpha=1}}
 grass(c,0,W,106,t,"#5aa850",3,40);vg(c)};

/* ---- kite hill: wide windy sky, kids on a hilltop and kites with wavy tails ---- */
SC.kite=function(c,t){sky(c,"#3aa0f0","#cfeeff",110);for(var i=0;i<4;i++)drift(c,t,18+i*20,1.1-i*.15,10+i*4,i*90,.9);bird(c,120+Math.sin(t*.5)*40,26,1,t);bird(c,150+Math.sin(t*.5)*40,34,.8,t+1);
 hill(c,94,6,70,.5,"#7fcf70");hill(c,104,5,50,2,"#62b85c");c.fillStyle=lg(c,100,H,"#58b058","#3f9448");c.fillRect(0,116,W,24);
 for(i=0;i<5;i++){var dx=((t*14+i*70)%W);c.fillStyle="rgba(255,255,255,.85)";c.beginPath();c.arc(dx,70+Math.sin(t+i*2)*16,1.2,0,TAU);c.fill();c.strokeStyle="rgba(255,255,255,.5)";c.lineWidth=.6;c.beginPath();c.moveTo(dx,70+Math.sin(t+i*2)*16);c.lineTo(dx-4,70+Math.sin(t+i*2)*16+3);c.stroke()}
 var hx=70,hy=94;grass(c,0,W,112,t*2.2,"#3f9448",9,60);
 var lean=Math.sin(t*1.5)*1.5+7;c.strokeStyle="#7a4a2a";c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(250,112);c.quadraticCurveTo(250+lean*.6,92,252+lean,74);c.stroke();c.lineCap="butt";ov(c,262+lean,70,18,11,"#4a9850");ov(c,250+lean,74,12,9,"#5aaa5a");ov(c,274+lean,76,13,8,"#3f8848");for(i=0;i<3;i++){var lp=(t*.5+i/3)%1;ov(c,266+lean+lp*50,72+lp*22+Math.sin(t*4+i)*3,2.2,1.2,"#7cc86a",lp*6)}
 person(c,hx,hy-4,1.2,"#3a2a22","#ff6a5a",t);person(c,hx+22,hy,1,"#e8b84a","#5aa0e8",t);c.strokeStyle="#7a4a22";c.lineWidth=1;
 var ks=[{x:200+Math.sin(t*.8)*18,y:34+Math.sin(t*1.1)*6,s:15,col:"#ff5a62",col2:"#ffd36e",r:Math.sin(t*1.2)*.25},{x:130+Math.sin(t*.9+1)*14,y:20+Math.sin(t*1.3)*5,s:12,col:"#a070e8",col2:"#fff",r:Math.sin(t*1.4+1)*.2},{x:285+Math.sin(t*.7+2)*10,y:56+Math.sin(t*1.2+1)*7,s:13,col:"#4ac890",col2:"#ffe27a",r:Math.sin(t*1.3+2)*.3}];
 ks.forEach(function(k,j){var sx=j==1?hx+22:hx+4,sy=j==1?hy-4:hy-12;c.strokeStyle="rgba(255,255,255,.85)";c.lineWidth=.9;c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo((sx+k.x)/2,(sy+k.y)/2+16+Math.sin(t*2+j)*3,k.x,k.y+k.s*.9);c.stroke();
  c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=1.2;c.beginPath();c.moveTo(k.x,k.y+k.s*.9);for(var q=1;q<=9;q++)c.lineTo(k.x+Math.sin(t*5-q*.9+j)*(2+q*.5)+q*(Math.sin(k.r)*1.2),k.y+k.s*.9+q*4.2);c.stroke();for(q=2;q<=8;q+=2){var bxx=k.x+Math.sin(t*5-q*.9+j)*(2+q*.5)+q*(Math.sin(k.r)*1.2),byy=k.y+k.s*.9+q*4.2;ov(c,bxx-2,byy,2.2,1.4,q%4?"#ff8fb0":"#ffe27a",.6);ov(c,bxx+2,byy,2.2,1.4,q%4?"#ff8fb0":"#ffe27a",-.6)}
  c.save();c.translate(k.x,k.y);c.rotate(k.r);if(j==1){c.fillStyle=k.col;c.beginPath();c.moveTo(0,-k.s);c.lineTo(k.s*1.1,k.s*.5);c.lineTo(0,k.s*.2);c.lineTo(-k.s*1.1,k.s*.5);c.fill();c.fillStyle=k.col2;c.beginPath();c.moveTo(0,-k.s);c.lineTo(0,k.s*.2);c.lineTo(-k.s*1.1,k.s*.5);c.fill()}else{c.fillStyle=k.col;c.beginPath();c.moveTo(0,-k.s);c.lineTo(k.s*.75,0);c.lineTo(0,k.s*1.1);c.lineTo(-k.s*.75,0);c.fill();c.fillStyle=k.col2;c.beginPath();c.moveTo(0,-k.s);c.lineTo(k.s*.75,0);c.lineTo(0,0);c.fill();c.beginPath();c.moveTo(0,1);c.lineTo(-k.s*.75,0);c.lineTo(0,k.s*1.1);c.fill();c.strokeStyle="rgba(120,80,40,.7)";c.lineWidth=.9;c.beginPath();c.moveTo(0,-k.s);c.lineTo(0,k.s*1.1);c.moveTo(-k.s*.75,0);c.lineTo(k.s*.75,0);c.stroke()}c.restore()});
 vg(c)};

/* ---- mini golf: coloured course with a spinning windmill, a rolling ball and a flag ---- */
SC.golf=function(c,t){sky(c,"#b6ecf0","#f4fff0",70);drift(c,t,20,.8,3,60,.8);hill(c,60,3,40,1,"#a8e0a0");c.fillStyle="#d89a52";c.fillRect(0,70,W,70);c.fillStyle=lg(c,70,H,"#6fd070","#3fa858");c.beginPath();c.roundRect(12,76,316,58,10);c.fill();for(var i=0;i<16;i++){c.fillStyle=i%2?"rgba(255,255,255,.07)":"rgba(0,0,0,.05)";c.fillRect(14+i*20,78,10,54)}
 c.strokeStyle="#fff3d8";c.lineWidth=3;c.beginPath();c.roundRect(12,76,316,58,10);c.stroke();c.strokeStyle="#e07a3a";c.lineWidth=1;c.beginPath();c.roundRect(10,74,320,62,11);c.stroke();
 ov(c,150,116,26,9,"#58b8e8");ov(c,150,115,23,7,lg(c,108,124,"#9ad8f8","#58b0e0"));for(i=0;i<3;i++){var r=((t*.6+i/3)%1);c.strokeStyle="rgba(255,255,255,"+(.7-r*.7)+")";c.lineWidth=1;c.beginPath();c.ellipse(140+i*10,115,r*14,r*4,0,0,TAU);c.stroke()}
 ov(c,60,112,18,8,"#f2e0a0");ov(c,60,111,15,6,"#f8eab8");
 var mx=232,my=78;ov(c,mx,my+36,20,5,"rgba(0,0,0,.18)");c.fillStyle="#f6f0e2";c.beginPath();c.moveTo(mx-14,my+34);c.lineTo(mx-8,my-8);c.lineTo(mx+8,my-8);c.lineTo(mx+14,my+34);c.fill();c.fillStyle="rgba(0,0,0,.08)";c.beginPath();c.moveTo(mx,my-8);c.lineTo(mx+8,my-8);c.lineTo(mx+14,my+34);c.lineTo(mx,my+34);c.fill();rb(c,mx-5,my+18,10,16,[5,5,0,0],"#c9663a");c.fillStyle="#e8484f";c.beginPath();c.moveTo(mx-10,my-8);c.lineTo(mx,my-24);c.lineTo(mx+10,my-8);c.fill();
 c.save();c.translate(mx,my-5);c.rotate(t*2.2);for(i=0;i<4;i++){c.rotate(Math.PI/2);rb(c,-2,-30,4,30,1,"#8a5a3a");rb(c,2,-30,10,14,2,i%2?"#fff":"#e8484f");c.strokeStyle="rgba(150,100,60,.5)";c.lineWidth=.8;c.beginPath();c.moveTo(7,-30);c.lineTo(7,-16);c.stroke()}ov(c,0,0,3.5,3.5,"#c98a52");c.restore();
 var hx2=292,hy2=108;ov(c,hx2,hy2,9,3.4,"#1a1a1a");ov(c,hx2,hy2-.5,8,2.6,"#2c2c2c");rb(c,hx2-.8,hy2-36,1.6,36,1,"#e8e8e8");var wv=Math.sin(t*4)*3;c.fillStyle="#ff4a5a";c.beginPath();c.moveTo(hx2+.8,hy2-36);c.quadraticCurveTo(hx2+8+wv,hy2-34,hx2+15+wv*1.4,hy2-30);c.quadraticCurveTo(hx2+8+wv,hy2-27,hx2+.8,hy2-26);c.fill();
 var cy=6,u=t%cy;var P=[[40,110],[100,98],[160,96],[205,106],[250,112],[292,108]];var bx,by,bs=1;if(u<4){var f=u/4,e=f*f*(3-2*f),seg=e*5,k=Math.min(4,Math.floor(seg)),m=seg-k;bx=P[k][0]+(P[k+1][0]-P[k][0])*m;by=P[k][1]+(P[k+1][1]-P[k][1])*m-Math.sin(e*Math.PI)*0;for(i=1;i<=5;i++){var f2=Math.max(0,f-i*.025),e2=f2*f2*(3-2*f2),s2=e2*5,k2=Math.min(4,Math.floor(s2)),m2=s2-k2;ov(c,P[k2][0]+(P[k2+1][0]-P[k2][0])*m2,P[k2][1]+(P[k2+1][1]-P[k2][1])*m2,2.6-i*.3,2.6-i*.3,"rgba(255,255,255,"+(.5-i*.08)+")")}}else if(u<4.5){bx=hx2;by=hy2;bs=Math.max(0,1-(u-4)/.4)}else{bx=hx2;by=hy2;bs=0;var pf=(u-4.5)/1.5;c.globalAlpha=Math.max(0,1-pf);tx(c,"进洞!",hx2-18,hy2-40-pf*14,12,"#ff4a5a");for(i=0;i<6;i++)ov(c,hx2+Math.cos(i)*pf*24,hy2-16+Math.sin(i)*pf*20,1.5,1.5,["#ffd23a","#ff6a72","#7fd0ff"][i%3]);c.globalAlpha=1}
 if(u<4){ov(c,40,114,6,2,"rgba(0,0,0,.2)");rb(c,38,108,4,6,1,"#fff");ov(c,40,106,3,3,"#ffcf5a")}
 if(bs>0){ov(c,bx+1,by+3,4.5*bs,1.8*bs,"rgba(0,0,0,.25)");ov(c,bx,by,4.4*bs,4.4*bs,"#fff");ov(c,bx-1.4*bs,by-1.4*bs,1.6*bs,1.6*bs,"rgba(255,255,255,.9)");ov(c,bx+1*bs,by+1*bs,3*bs,3*bs,"rgba(200,210,230,.5)")}
 vg(c)};

/* ---- whack-a-mole: carnival tent, bunting, mounds and moles popping up while a mallet swings ---- */
SC.whack=function(c,t){sky(c,"#ffe8f0","#fff7e0",60);for(var i=0;i<12;i++){c.fillStyle=i%2?"#ff6a72":"#fff3e0";c.beginPath();c.moveTo(i*30-5,0);c.lineTo(i*30+25,0);c.lineTo(i*30+20,64);c.lineTo(i*30,64);c.fill()}c.fillStyle="rgba(0,0,0,.08)";c.fillRect(0,56,W,10);c.fillStyle="#e8484f";c.beginPath();for(i=0;i<=W;i+=17){c.lineTo(i,64+((i/17)%2?6:0))}c.lineTo(W,60);c.lineTo(0,60);c.fill();
 for(i=0;i<9;i++){var bx=20+i*38,sw=Math.sin(t*2+i)*1.5;c.fillStyle=["#ffd36e","#6ab8f0","#7fd08a","#ff8fb0"][i%4];c.beginPath();c.moveTo(bx-6,70+Math.sin(i)*2);c.lineTo(bx+6,70+Math.sin(i)*2);c.lineTo(bx+sw,82+Math.sin(i)*2);c.fill()}c.strokeStyle="#8a5a3a";c.lineWidth=1;c.beginPath();c.moveTo(0,70);c.quadraticCurveTo(W/2,86,W,70);c.stroke();
 c.fillStyle=lg(c,86,H,"#8cc86a","#5aa850");c.fillRect(0,88,W,52);grass(c,0,W,98,t,"#4a9848",3,40);
 var H1=[[70,104],[170,104],[270,104],[120,126],[220,126]];var mole=function(x,y,p,j){var yy=y+16-p*20;c.save();c.beginPath();c.rect(x-24,y-24,48,24+4);c.clip();ov(c,x,yy,13,13,"#8a6a4a");ov(c,x,yy+3,13,10,"#9a7a56");ov(c,x-6,yy-3,2.4,2.8,"#fff");ov(c,x+6,yy-3,2.4,2.8,"#fff");ov(c,x-6,yy-2.6,1.2,1.4,"#222");ov(c,x+6,yy-2.6,1.2,1.4,"#222");ov(c,x,yy+2,4,3,"#f2a0a8");rb(c,x-2.4,yy+4.4,2,3,1,"#fff");rb(c,x+.4,yy+4.4,2,3,1,"#fff");ov(c,x-9,yy+9,3.4,2.6,"#7a5a3a");ov(c,x+9,yy+9,3.4,2.6,"#7a5a3a");c.restore()};
 for(i=0;i<5;i++){var hx=H1[i][0],hy=H1[i][1];ov(c,hx,hy+3,26,10,"#6a4a2c");ov(c,hx,hy,24,8.5,"#8a6240");ov(c,hx,hy+1,18,5.5,"#2a180c")}
 var hi=Math.floor(t/1.2)%5;for(i=0;i<5;i++){var ph=((t+i*.37)%2.4)/2.4,pp=Math.max(0,Math.sin(ph*Math.PI*1.25)),hit=(i==hi&&(t%1.2)>.62);var show=hit?Math.max(0,1-(t%1.2-.62)*9):Math.min(1,pp*1.6);if(i==hi)show=Math.max(show,(t%1.2)<.62?Math.min(1,(t%1.2)*3.5):show);if(show>.04)mole(H1[i][0],H1[i][1],show,i);ov(c,H1[i][0],H1[i][1]+1,25,2,"rgba(0,0,0,0)")}
 for(i=0;i<5;i++){ov(c,H1[i][0],H1[i][1]+8,22,2.4,"rgba(0,0,0,.0)")}
 var ml=t%1.2,mxp=H1[hi][0],myp=H1[hi][1];var ang=ml<.55?-1.1:ml<.65?-1.1+(ml-.55)/.1*1.8:.7-Math.min(.7,(ml-.65)*2.6)*1.4;c.save();c.translate(mxp+26,myp-18);c.rotate(ang-.4);rb(c,-2.2,-2,4.4,36,2,"#a8764a");rb(c,-11,-12,22,14,5,"#e8484f");rb(c,-11,-12,22,4,2,"rgba(255,255,255,.35)");rb(c,-11,-3,22,3,1,"rgba(0,0,0,.15)");c.restore();
 if(ml>.62&&ml<.95){var s2=(ml-.62)/.33;c.globalAlpha=1-s2;for(i=0;i<5;i++){c.fillStyle="#ffd23a";c.font="10px serif";c.textAlign="center";c.fillText("⭐",mxp+Math.cos(i*1.26)*s2*22,myp-22+Math.sin(i*1.26)*s2*12-s2*8)}tx(c,"砰!",mxp,myp-34-s2*8,12,"#ff4a5a");c.globalAlpha=1}
 vg(c)};

/* ---- cloud park: a bunny leaps between bobbing clouds under a rainbow ---- */
SC.play=function(c,t){sky(c,"#9ad4ff","#ffe8f4",110);var cols=["#ff6a72","#ffb347","#ffe27a","#7fd08a","#6ab8f0","#a070e8"];c.lineWidth=3.2;for(var i=0;i<6;i++){c.strokeStyle=cols[i];c.globalAlpha=.75;c.beginPath();c.arc(170,128,118-i*3.4,Math.PI*1.04,Math.PI*1.96);c.stroke()}c.globalAlpha=1;
 for(i=0;i<8;i++){var st=(Math.sin(t*2+i*1.7)+1)/2;c.globalAlpha=.4+st*.6;tx(c,"✦",20+i*43,14+(i*29)%46,6+st*5,"#fff")}c.globalAlpha=1;
 for(i=0;i<3;i++){var bp=(t*.08+i/3)%1;var bx=40+i*120,by=H-bp*(H+30);c.strokeStyle="rgba(120,100,100,.5)";c.lineWidth=.7;c.beginPath();c.moveTo(bx,by+9);c.quadraticCurveTo(bx+3,by+18,bx,by+26);c.stroke();ov(c,bx,by,6,7.5,["#ff7aa8","#ffd36e","#7ac8ff"][i]);ov(c,bx-2,by-2.5,1.8,2.6,"rgba(255,255,255,.55)")}
 var pl=[[34,112],[104,92],[176,106],[246,86],[308,108]];pl.forEach(function(p,j){var b=Math.sin(t*1.6+j*1.3)*2.5;cloud(c,p[0],p[1]+b+4,1.25,1);ov(c,p[0],p[1]+b+9,18,3,"rgba(150,170,220,.25)")});
 var cy=1.1,seg=Math.floor(t/cy)%4,f=(t%cy)/cy;var A=pl[seg],B=pl[seg+1];var ax=A[0]+(B[0]-A[0])*f,ay=A[1]+(B[1]-A[1])*f-Math.sin(f*Math.PI)*38-14+Math.sin(t*1.6+seg*1.3)*2;var sq=f<.12?(1-f/.12)*.18:f>.88?((f-.88)/.12)*.18:0;
 c.save();c.translate(ax,ay);c.scale(1+sq,1-sq);ov(c,0,2,8,7,"#fff");ov(c,0,3,5.5,4,"#ffe9f0");var er=Math.sin(f*Math.PI)*.35;ov(c,-3,-12,2.2,7,"#fff",-.15-er);ov(c,3,-12,2.2,7,"#fff",.15+er);ov(c,-3,-12,1,5,"#ffb6cc",-.15-er);ov(c,3,-12,1,5,"#ffb6cc",.15+er);ov(c,0,-3,6.4,6,"#fff");ov(c,-2.4,-3.4,.9,1.2,"#333");ov(c,2.4,-3.4,.9,1.2,"#333");ov(c,0,-1.4,1.1,.8,"#ff8fb0");ov(c,-4.6,-1.4,1.5,1,"rgba(255,140,170,.5)");ov(c,4.6,-1.4,1.5,1,"rgba(255,140,170,.5)");ov(c,-7,5,2.4,2,"#fff");ov(c,7,5,2.4,2,"#fff");ov(c,-7,8,4,2,"#fff");ov(c,7,8,3,2,"#fff");c.restore();
 for(i=0;i<5;i++){var sp=(t*.7+i*.37)%1;if(i%2==0){var sx=60+((i*67)%240),sy=34+((i*41)%40);var tw=Math.sin(t*3+i);ov(c,sx,sy+tw*2,2.4,2.4,"#ffe27a");ov(c,sx,sy+tw*2,5,1,"rgba(255,226,122,.5)");ov(c,sx,sy+tw*2,1,5,"rgba(255,226,122,.5)")}}
 vg(c)};

/* ---- hedge maze at dusk: two lights walk the real shortest path from the gate to the heart ---- */
var MZ=["#################","#...#.......#...#","#.#.#.#####.#.#.#","#.#...#...#...#.#","#.#####.#.#####.#","#.......#.......#","#################"],MP=null;
function mzPath(){if(MP)return MP;var q=[[1,1]],prev={"1,1":null},g="15,5",k;while(q.length){var p=q.shift();if(p[0]+","+p[1]==g)break;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var x=p[0]+d[0],y=p[1]+d[1],key=x+","+y;if(MZ[y]&&MZ[y][x]=="."&&!(key in prev)){prev[key]=p;q.push([x,y])}})}
 var path=[],cur=[15,5];while(cur){path.unshift(cur);cur=prev[cur[0]+","+cur[1]]}MP=path;return MP}
SC.maze=function(c,t){c.fillStyle=lg(c,0,H,"#2c3f6a","#1e2a4a");c.fillRect(0,0,W,H);var x,y;for(y=0;y<7;y++)for(x=0;x<17;x++){if(MZ[y][x]==".")rb(c,x*20,y*20,20,20,0,(x+y)%2?"#e0cfa0":"#e8d8ac")}
 for(y=0;y<7;y++)for(x=0;x<17;x++){if(MZ[y][x]=="#"){var edge=(y==0||y==6||x==0||x==16);rb(c,x*20-1,y*20-1,22,22,6,edge?"#2f6a38":"#3d8a46");rb(c,x*20+1,y*20,18,9,5,edge?"#3a7a44":"#5aaa5a");for(var k=0;k<3;k++)ov(c,x*20+4+k*6+(x*3%3),y*20+11+(y*5+k)%6,1.1,1.1,"rgba(255,255,255,.15)")}}
 [[3,3],[9,5],[13,3],[7,1]].forEach(function(l,i){var fl=.7+Math.sin(t*5+i*2)*.12;c.fillStyle=rg(c,l[0]*20+10,l[1]*20+10,34,"rgba(255,214,120,"+(.5*fl)+")","rgba(255,214,120,0)");c.fillRect(l[0]*20-24,l[1]*20-24,68,68);ov(c,l[0]*20+10,l[1]*20+10,3.4,3.4,"#ffcf5a");ov(c,l[0]*20+10,l[1]*20+10,1.6,1.6,"#fff")});
 var P=mzPath(),n=P.length,sp=5,pos=(t*sp)%(n+6);function at(i){i=Math.max(0,Math.min(n-1,i));var a=Math.floor(i),b=Math.min(n-1,a+1),f=i-a;return[(P[a][0]+(P[b][0]-P[a][0])*f)*20+10,(P[a][1]+(P[b][1]-P[a][1])*f)*20+10]}
 var gx=15*20+10,gy=5*20+10,pu=1+Math.sin(t*4)*.15;heart(c,gx,gy,2.2*pu,"#ff6a8a");c.fillStyle=rg(c,gx,gy,26,"rgba(255,120,160,.5)","rgba(255,120,160,0)");c.fillRect(gx-26,gy-26,52,52);
 [[pos,"#ff8fb0"],[pos-2.4,"#7ac8ff"]].forEach(function(o,j){if(o[0]<0)return;var a=at(o[0]);for(var i=1;i<=4;i++){var b=at(o[0]-i*.5);ov(c,b[0],b[1],3.4-i*.6,3.4-i*.6,"rgba(255,255,255,"+(.25-i*.05)+")")}c.fillStyle=rg(c,a[0],a[1],16,o[1],"rgba(255,255,255,0)");c.globalAlpha=.55;c.fillRect(a[0]-16,a[1]-16,32,32);c.globalAlpha=1;ov(c,a[0],a[1]+1,5,5,o[1]);ov(c,a[0]-1.5,a[1]-1,1.4,1.4,"#fff")});
 for(var i=0;i<10;i++){var fx=(i*53+Math.sin(t*.7+i)*14)%W,fy=(i*37+Math.cos(t*.6+i*2)*10)%H,fa=(Math.sin(t*2.4+i*1.7)+1)/2;ov(c,fx,fy,1.4,1.4,"rgba(255,246,150,"+(.2+fa*.7)+")")}
 vg(c)};

var old=window.siDraw;window.siDraw=function(c,id,t){var f=SC[id];if(!f)return old(c,id,t);c.save();c.scale(2,2);f(c,t);c.restore()};
window.SI_SCENES=SC;
})();
