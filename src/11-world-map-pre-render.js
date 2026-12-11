/* ---- World map pre-render ---- */
var bg=document.createElement("canvas");bg.width=WX*RSW;bg.height=WY*RSW;
var RD=[function(c){c.moveTo(750,640);c.bezierCurveTo(620,660,440,620,330,560);c.bezierCurveTo(300,520,300,490,300,450)},
function(c){c.moveTo(450,622);c.bezierCurveTo(450,650,402,668,396,694)},
function(c){c.moveTo(750,640);c.bezierCurveTo(760,520,760,400,770,330);c.lineTo(2800,330)},
function(c){c.moveTo(760,570);c.bezierCurveTo(900,575,1200,565,1400,570);c.lineTo(2800,570)},
function(c){c.moveTo(752,860);c.lineTo(1430,860)},function(c){c.moveTo(752,1060);c.lineTo(1430,1060)},
function(c){c.moveTo(750,640);c.bezierCurveTo(735,800,765,1000,750,1190)},
function(c){c.moveTo(440,616);c.bezierCurveTo(470,560,520,480,530,412)},
function(c){c.moveTo(330,572);c.bezierCurveTo(220,610,120,690,40,690);c.lineTo(-700,690)},
function(c){c.moveTo(-640,410);c.lineTo(-40,410)},function(c){c.moveTo(-240,410);c.lineTo(-240,960)},function(c){c.moveTo(-440,410);c.lineTo(-440,960)},function(c){c.moveTo(-640,960);c.lineTo(-40,960)},function(c){c.moveTo(-340,690);c.lineTo(-340,745)}];
function samplePath(f){var pts=[],cx=0,cy=0;f({moveTo:function(x,y){cx=x;cy=y;pts.push([x,y])},lineTo:function(x,y){var n=Math.max(1,Math.ceil(Math.hypot(x-cx,y-cy)/10));for(var i=1;i<=n;i++)pts.push([cx+(x-cx)*i/n,cy+(y-cy)*i/n]);cx=x;cy=y},bezierCurveTo:function(a,b,c2,d,x,y){var x0=cx,y0=cy;for(var i=1;i<=30;i++){var u=i/30,v=1-u;pts.push([v*v*v*x0+3*v*v*u*a+3*v*u*u*c2+u*u*u*x,v*v*v*y0+3*v*v*u*b+3*v*u*u*d+u*u*u*y])}cx=x;cy=y}});var o=[pts[0]],acc=0;for(var i=1;i<pts.length;i++){acc+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(acc>=10){o.push(pts[i]);acc=0}}return o}
(function(){var c=bg.getContext("2d"),r=11,i,k;c.scale(RSW,RSW);c.translate(-X0,-Y0);function rnd(){r=(r*9301+49297)%233280;return r/233280}
var gr=c.createLinearGradient(0,0,0,1230);gr.addColorStop(0,"#d9efae");gr.addColorStop(.5,"#c9e8a4");gr.addColorStop(1,"#bfe49c");c.fillStyle=gr;c.fillRect(X0,0,WX,1230);
function wash(x,y,rx,ry,col,n){for(var m=0;m<(n||1);m++)for(var kk=0;kk<3;kk++){c.fillStyle=col;c.globalAlpha=.11;c.beginPath();for(var j=0;j<14;j++){var a=j/14*6.283,q=1+(rnd()-.5)*.34;c.lineTo(x+Math.cos(a)*rx*q*(1-kk*.09),y+Math.sin(a)*ry*q*(1-kk*.09))}c.closePath();c.fill()}c.globalAlpha=1}
var WC=["rgba(255,236,170,1)","rgba(150,205,140,1)","rgba(255,200,190,1)","rgba(190,225,200,1)","rgba(220,200,240,1)","rgba(120,180,120,1)"];for(i=0;i<300;i++)wash(X0+rnd()*(WW-X0),20+rnd()*1180,40+rnd()*110,26+rnd()*70,WC[i%6]);
c.strokeStyle="rgba(80,150,80,.4)";c.lineWidth=2;c.lineCap="round";for(i=0;i<900;i++){var x=X0+rnd()*(WW-X0),y=20+rnd()*1180;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+2,y-5,x+4,y-9);c.stroke()}
wash(300,330,300,200,"rgba(168,228,186,1)",4);wash(380,870,300,200,"rgba(238,208,150,1)",4);wash(-210,620,250,500,"rgba(186,228,150,1)",4);
c.fillStyle="rgba(238,224,192,.9)";c.beginPath();c.roundRect(715,140,745,470,40);c.fill();c.strokeStyle="rgba(150,110,70,.16)";c.lineWidth=1.6;for(k=0;k<26;k++)for(i=0;i<34;i++){c.beginPath();c.roundRect(722+i*21.8+(k%2)*10,148+k*17.8,18,13,4);c.stroke()}
c.fillStyle="rgba(250,232,214,.9)";c.beginPath();c.roundRect(1480,140,620,520,40);c.fill();c.strokeStyle="rgba(190,130,120,.16)";c.lineWidth=1.6;for(k=0;k<28;k++)for(i=0;i<18;i++){c.beginPath();c.roundRect(1490+i*33.5+(k%2)*8,148+k*18.4,28,14,5);c.stroke()}
var TC=["#fbe1ea","#e3eefb","#fdf1d2","#e6f5e3"];for(k=0;k<12;k++)for(i=0;i<16;i++){c.fillStyle=TC[(i+k*3)%4];c.globalAlpha=.92;c.beginPath();c.roundRect(822+i*39.5,692+k*38.5,37,36,6);c.fill();c.globalAlpha=1}
c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=5;c.beginPath();c.roundRect(822,692,632,462,10);c.stroke();
c.fillStyle="rgba(222,242,238,.92)";c.beginPath();c.roundRect(-705,140,760,1100,40);c.fill();c.strokeStyle="rgba(90,150,150,.16)";c.lineWidth=1.6;for(k=0;k<60;k++)for(i=0;i<22;i++){c.beginPath();c.roundRect(-698+i*34.5+(k%2)*8,148+k*18.2,30,14,5);c.stroke()}
c.fillStyle="rgba(252,232,200,.92)";c.beginPath();c.roundRect(2130,140,700,520,40);c.fill();c.strokeStyle="rgba(190,140,80,.18)";c.lineWidth=1.6;for(k=0;k<28;k++)for(i=0;i<20;i++){c.beginPath();c.roundRect(2138+i*34.5+(k%2)*8,148+k*18.4,30,14,5);c.stroke()}
function zsign(x,y,t,col){c.save();blob(c,x,y+26,44,6,"rgba(60,40,20,.18)");rr(c,x-4,y,8,30,2,"#8a5a3a");rr(c,x-72,y-24,144,32,10,col);c.fillStyle="#fff";c.font="bold 17px sans-serif";c.textAlign="center";c.fillText(t,x,y-2);c.restore()}
zsign(1090,106,"🛠️ 打工街","#c9803a");zsign(1790,106,"💞 约会区","#d9709a");zsign(1170,650,"🎡 约会广场","#c76ab0");zsign(2475,106,"👥 双人游戏区","#d9873a");zsign(-340,106,"🕹️ 单人游戏区","#4a9a9a");
// Sea
c.fillStyle="#f3dba5";c.beginPath();c.moveTo(X0,1190);for(i=X0;i<=WW;i+=20)c.lineTo(i,1202+Math.sin(i/45)*9);c.lineTo(WW,1700);c.lineTo(X0,1700);c.fill();
var rv=c.createLinearGradient(0,1215,0,1700);rv.addColorStop(0,"#a7e6e2");rv.addColorStop(.35,"#62b8d0");rv.addColorStop(1,"#2f7fb0");c.fillStyle=rv;c.beginPath();c.moveTo(X0,1222);for(i=X0;i<=WW;i+=20)c.lineTo(i,1222+Math.sin(i/38)*6);c.lineTo(WW,1700);c.lineTo(X0,1700);c.fill();
c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=3;c.beginPath();for(i=X0;i<=WW;i+=20){var yy=1222+Math.sin(i/38)*6;i==X0?c.moveTo(i,yy):c.lineTo(i,yy)}c.stroke();
blob(c,1250,1530,84,26,"#f3dba5");blob(c,1250,1524,66,18,"#ecd596");blob(c,1190,1536,9,5,"#a89a8a");
function pond(cx,cy,rx,ry){blob(c,cx,cy,rx+9,ry+7,"#ecdcae");var g2=c.createRadialGradient(cx,cy,5,cx,cy,rx);g2.addColorStop(0,"#9be3e8");g2.addColorStop(1,"#5fb4cf");c.fillStyle=g2;c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);c.fill();for(var q=0;q<5;q++){var px=cx+(rnd()-.5)*rx*1.3,py=cy+(rnd()-.5)*ry*1.2;blob(c,px,py,9,5,"#6fbf6a");if(q%2)flower(c,px,py-2,"#ffb3c7",3)}}
pond(70,150,56,34);pond(330,1130,100,50);pond(-130,840,112,64);
// Flowers, shrubs, hedges (drawn first; roads cover them)
for(i=0;i<110;i++){var fx=X0+rnd()*(WW-X0),fy=110+rnd()*1060;if(fx>715&&fy<620)continue;if(fx<60&&fx>-710&&fy>130&&fy<1240)continue;if(fx>820&&fy>690)continue;flower(c,fx,fy,["#ff7a8a","#ffb3c7","#ffd36e","#fff","#c79bff"][i%5],4+rnd()*2)}
[[80,520],[620,500],[210,1080],[640,1110],[780,150],[1450,260],[1450,640],[100,800],[560,1130]].forEach(function(p){blob(c,p[0],p[1]+14,38,10,"rgba(0,0,0,.07)");blob(c,p[0],p[1],34,28,"#6fbf6a");blob(c,p[0]-14,p[1]-10,22,18,"#86d078");flower(c,p[0]+10,p[1]-6,"#ff6f8f",6);flower(c,p[0]-12,p[1]+4,"#ff9db4",5)});
for(i=X0;i<WW;i+=56){var hy=44+rnd()*14;blob(c,i,hy,38,26,"#78c47a");blob(c,i-10,hy-8,24,16,"#92d68a");if((i/56|0)%3==0)flower(c,i+8,hy-2,"#ffb3c7",4)}
function tree(x,y,k,col){blob(c,x,y+16*k,30*k,9*k,"rgba(60,40,20,.18)");rr(c,x-5*k,y-8*k,10*k,26*k,3,"#8a5a3a");blob(c,x,y-22*k,30*k,26*k,col);blob(c,x-18*k,y-8*k,20*k,18*k,col);blob(c,x+18*k,y-8*k,20*k,18*k,col);blob(c,x-6*k,y-30*k,16*k,12*k,"rgba(255,255,255,.2)")}
function pond(x,y,w,h){blob(c,x,y+4,w+8,h+6,"#e6d6ae");blob(c,x,y,w,h,"#a7e3ee");blob(c,x-w*.2,y-h*.2,w*.5,h*.4,"rgba(255,255,255,.35)");[[.3,.2],[-.4,.3],[.1,-.3]].forEach(function(q){blob(c,x+w*q[0],y+h*q[1],9,5,"#86c978")})}
function bed(x,y,n){for(var q=0;q<n;q++){var an=q/n*6.28;flower(c,x+Math.cos(an)*34,y+Math.sin(an)*20,["#ff7a8a","#ffb3c7","#ffd36e","#fff","#c79bff"][q%5],5)}blob(c,x,y,18,10,"#86c978")}
function bench(x,y){rr(c,x-20,y-8,40,8,3,"#c98a52");rr(c,x-20,y,40,6,2,"#a8693a");rr(c,x-18,y+6,4,8,1,"#6b4a32");rr(c,x+14,y+6,4,8,1,"#6b4a32")}
[[-745,260,1.1,"#78c47a"],[-735,470,1.05,"#8fd48a"],[-745,700,1,"#78c47a"],[-735,1010,1.1,"#78c47a"],[-745,1120,.9,"#78c47a"],[2900,230,1.1,"#ffb3c7"],[3010,250,1.05,"#ffc7d6"],[2950,450,1,"#ffb3c7"],[3050,420,.95,"#ffc7d6"],[2900,1000,1.1,"#8fd48a"],[3030,1080,1,"#78c47a"],[2980,740,.95,"#ffb3c7"],[2100,1000,1,"#8fd48a"],[2400,1100,1.05,"#78c47a"],[2650,1020,1,"#8fd48a"]].forEach(function(q){tree(q[0],q[1],q[2],q[3])});
pond(-620,860,70,36);pond(2950,860,66,34);bed(-735,560,8);bed(-735,380,8);bed(2920,380,9);bed(3000,620,10);bed(-735,880,8);bed(2900,1100,9);bench(-660,640);bench(-540,760);bench(2900,660);bench(3000,760);
// Roads: watercolor flagstone paths
[[84,"rgba(150,205,130,.45)"],[66,"#e6cf9c"],[56,"#f1e0b4"]].forEach(function(l){c.strokeStyle=l[1];c.lineWidth=l[0];c.lineCap="round";c.lineJoin="round";RD.forEach(function(f){c.beginPath();f(c);c.stroke()})});
var SC=["#f2e3c0","#e8d4a8","#f7ecd2","#dfca9c","#ecdcb6"];RD.forEach(function(f){var pts=samplePath(f);for(var q=1;q<pts.length;q++){var a=pts[q-1],b=pts[q],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;[-19,-6.5,6.5,19].forEach(function(off){var o=off+(rnd()-.5)*5,al=(rnd()-.5)*6;c.fillStyle=SC[(rnd()*5)|0];c.strokeStyle="rgba(140,105,60,.22)";c.lineWidth=1;c.beginPath();c.ellipse(b[0]+nx*o+dx/L*al,b[1]+ny*o+dy/L*al,5+rnd()*3,4+rnd()*2.2,Math.atan2(dy,dx),0,7);c.fill();c.stroke()});if(q%3==0){[-31,31].forEach(function(off){c.fillStyle="rgba(150,200,120,.85)";c.beginPath();c.ellipse(b[0]+nx*off,b[1]+ny*off,4+rnd()*3,3+rnd()*2,0,0,7);c.fill()})}if(q%9==0){var sd=rnd()<.5?-38:38;c.strokeStyle="rgba(90,160,90,.6)";c.lineWidth=1.6;c.beginPath();c.moveTo(b[0]+nx*sd,b[1]+ny*sd);c.lineTo(b[0]+nx*sd+2,b[1]+ny*sd-7);c.stroke()}}});
// Fields
c.fillStyle="rgba(90,60,30,.1)";c.beginPath();c.roundRect(150,702,470,340,40);c.fill();c.fillStyle="#d7bb7e";c.beginPath();c.roundRect(150,692,470,340,40);c.fill();c.fillStyle="#e6cf94";c.beginPath();c.roundRect(162,704,446,316,32);c.fill();c.strokeStyle="rgba(150,110,60,.22)";c.lineWidth=2;for(i=0;i<17;i++){c.beginPath();c.moveTo(172,716+i*18);c.lineTo(598,716+i*18);c.stroke()}
function fence(x0,y0,x1,y1,gap){var n=Math.round(Math.hypot(x1-x0,y1-y0)/26),prev=-9,pp=null;c.strokeStyle="#b98355";c.lineWidth=3;for(var q=0;q<=n;q++){var px=x0+(x1-x0)*q/n,py=y0+(y1-y0)*q/n;if(gap&&(gap.h?px>gap[0]&&px<gap[1]:py>gap[0]&&py<gap[1]))continue;if(pp&&prev==q-1){c.beginPath();c.moveTo(pp[0],pp[1]-4);c.lineTo(px,py-4);c.moveTo(pp[0],pp[1]+4);c.lineTo(px,py+4);c.stroke()}rr(c,px-3,py-12,6,22,2,"#c99a68");prev=q;pp=[px,py]}}
(function(){var g1=[340,450];g1.h=1;fence(146,690,624,690,g1);var g2=[495,565];g2.h=1;fence(440,404,640,404,g2)})();fence(146,1034,624,1034);fence(440,252,640,252);fence(440,252,440,404);fence(640,252,640,404);
SH.forEach(function(h){SD[h.id].s(c,h.x,h.y)});
c.save();c.translate(-60,15);blob(c,360,402,170,18,"rgba(70,50,30,.2)");
c.fillStyle="#c89a68";c.beginPath();c.roundRect(226,386,268,16,5);c.fill();c.fillStyle="#dcb182";c.fillRect(226,386,268,5);
c.fillStyle="#e2b480";c.beginPath();c.roundRect(244,236,232,152,6);c.fill();c.strokeStyle="rgba(120,70,35,.22)";c.lineWidth=2;for(i=0;i<14;i++){c.beginPath();c.moveTo(256+i*16,240);c.lineTo(256+i*16,386);c.stroke()}
c.fillStyle="#f3e6d3";c.beginPath();c.roundRect(292,150,150,90,6);c.fill();
c.fillStyle="#5a4a42";c.beginPath();c.roundRect(232,224,256,16,4);c.fill();c.beginPath();c.roundRect(282,138,170,16,4);c.fill();
[[262,262,70,86],[388,262,70,86],[316,168,80,52]].forEach(function(w){c.fillStyle="#4a3a32";c.beginPath();c.roundRect(w[0]-4,w[1]-4,w[2]+8,w[3]+8,6);c.fill();var gl=c.createLinearGradient(0,w[1],0,w[1]+w[3]);gl.addColorStop(0,"#fff0c8");gl.addColorStop(1,"#ffcf85");c.fillStyle=gl;c.beginPath();c.roundRect(w[0],w[1],w[2],w[3],4);c.fill();c.fillStyle="#4a3a32";c.fillRect(w[0]+w[2]/2-1.5,w[1],3,w[3])});
c.fillStyle="#8a5a3a";c.beginPath();c.roundRect(338,296,44,92,5);c.fill();c.strokeStyle="rgba(255,230,190,.35)";c.lineWidth=2;for(i=0;i<4;i++){c.beginPath();c.moveTo(348+i*9,300);c.lineTo(348+i*9,386);c.stroke()}blob(c,374,344,3,3,"#f3d9a8");
c.fillStyle="#d5a977";c.beginPath();c.roundRect(334,402,52,10,4);c.fill();c.beginPath();c.roundRect(328,412,64,10,4);c.fill();
c.fillStyle="#7a5a42";c.beginPath();c.roundRect(236,366,34,22,4);c.fill();blob(c,253,362,16,14,"#6fbf6a");blob(c,246,356,8,8,"#86d078");
c.fillStyle="#6b4a3a";c.font="bold 15px sans-serif";c.textAlign="center";c.fillText("我们的家",360,124);c.restore();

[[700,610],[800,610],[560,590],[345,505],[730,330],[900,330],[1100,330],[1300,330],[1420,330],[790,860],[1000,860],[1200,860],[790,1060],[1000,1060],[1200,1060],[725,900],[775,1100],[-100,690],[-380,690],[-240,550],[-240,820],[100,690],[-700,690],[-580,690],[-640,690],[2200,330],[2340,330],[2480,330],[2620,330],[2760,330],[2200,570],[2340,570],[2480,570],[2620,570],[2760,570],[-540,410],[-440,410],[-340,410],[-540,960],[-340,960]].forEach(function(p){rr(c,p[0]-2,p[1]-34,4,36,1,"#6b5a4a");blob(c,p[0],p[1]-38,6,6,"#fff3c0")});
blob(c,750,648,64,34,"#e6d6ae");blob(c,750,646,52,27,"#a7e3ee");blob(c,750,640,8,8,"#d8c79a");
blob(c,1370,966,60,30,"#e6d6ae");blob(c,1370,964,48,24,"#a7e3ee");blob(c,1370,958,8,8,"#d8c79a");

rr(c,725,1190,50,372,4,"#b98355");c.strokeStyle="#8a5a3a";c.lineWidth=2;for(i=0;i<37;i++){c.beginPath();c.moveTo(725,1200+i*10);c.lineTo(775,1200+i*10);c.stroke()}for(i=0;i<12;i++){rr(c,719,1210+i*30,6,10,2,"#6b4a32");rr(c,775,1210+i*30,6,10,2,"#6b4a32")}rr(c,705,1540,90,36,6,"#c99a68");
})();
