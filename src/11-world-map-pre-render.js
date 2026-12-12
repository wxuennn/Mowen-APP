/* ---- World map pre-render ---- */
var bg=document.createElement("canvas");bg.width=WX*RSW;bg.height=WY*RSW;
var RD=[function(c){c.moveTo(300,582);c.lineTo(300,440)},
function(c){c.moveTo(395,582);c.lineTo(395,690)},
function(c){c.moveTo(530,582);c.lineTo(530,412)},
/* spine under the second row */
function(c){c.moveTo(-700,582);c.lineTo(3200,582)},
/* street under the first row (the west one stops short of the home) */
function(c){c.moveTo(-700,342);c.lineTo(40,342)},function(c){c.moveTo(755,342);c.lineTo(3200,342)},
/* streets under the bottom pair */
function(c){c.moveTo(-700,822);c.lineTo(40,822)},function(c){c.moveTo(755,822);c.lineTo(3200,822)},
function(c){c.moveTo(-700,1052);c.lineTo(40,1052)},function(c){c.moveTo(755,1052);c.lineTo(2390,1052)},
/* trunks between the blocks */
function(c){c.moveTo(40,342);c.lineTo(40,1052)},function(c){c.moveTo(755,342);c.lineTo(755,1190)},
function(c){c.moveTo(1550,342);c.lineTo(1550,1052)},function(c){c.moveTo(2390,342);c.lineTo(2390,1052)},
function(c){c.moveTo(3200,342);c.lineTo(3200,822)}];
function samplePath(f){var pts=[],cx=0,cy=0;f({moveTo:function(x,y){cx=x;cy=y;pts.push([x,y])},lineTo:function(x,y){var n=Math.max(1,Math.ceil(Math.hypot(x-cx,y-cy)/10));for(var i=1;i<=n;i++)pts.push([cx+(x-cx)*i/n,cy+(y-cy)*i/n]);cx=x;cy=y},bezierCurveTo:function(a,b,c2,d,x,y){var x0=cx,y0=cy;for(var i=1;i<=30;i++){var u=i/30,v=1-u;pts.push([v*v*v*x0+3*v*v*u*a+3*v*u*u*c2+u*u*u*x,v*v*v*y0+3*v*v*u*b+3*v*u*u*d+u*u*u*y])}cx=x;cy=y}});var o=[pts[0]],acc=0;for(var i=1;i<pts.length;i++){acc+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(acc>=10){o.push(pts[i]);acc=0}}return o}
(function(){var c=bg.getContext("2d"),r=11,i,k;c.scale(RSW,RSW);c.translate(-X0,-Y0);function rnd(){r=(r*9301+49297)%233280;return r/233280}
// Sandy shore between the hills and the town: sand strip, soft inner shadow, pale rim at the hill side, then the grass
var sw=function(x,o){return Math.sin(x*.011+o)*5+Math.sin(x*.027+o*2)*2.5};
var sg=c.createLinearGradient(0,-8,0,22);sg.addColorStop(0,"#f6e6bd");sg.addColorStop(.55,"#ecd09a");sg.addColorStop(1,"#dfb985");c.fillStyle=sg;c.beginPath();c.moveTo(X0,60);for(i=X0;i<=WW;i+=12)c.lineTo(i,-3+sw(i,.6)*.7);c.lineTo(WW,60);c.closePath();c.fill();
c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=2;c.beginPath();for(i=X0;i<=WW;i+=12){var ry=-3+sw(i,.6)*.7;i==X0?c.moveTo(i,ry):c.lineTo(i,ry)}c.stroke();
var gr=c.createLinearGradient(0,20,0,1230);gr.addColorStop(0,"#d9efae");gr.addColorStop(.5,"#c9e8a4");gr.addColorStop(1,"#bfe49c");c.fillStyle=gr;c.beginPath();c.moveTo(X0,1230);for(i=X0;i<=WW;i+=12)c.lineTo(i,13+sw(i,2.4)*.7);c.lineTo(WW,1230);c.closePath();c.fill();
c.strokeStyle="rgba(190,150,90,.35)";c.lineWidth=2;c.beginPath();for(i=X0;i<=WW;i+=12){var gy=13+sw(i,2.4)*.7;i==X0?c.moveTo(i,gy):c.lineTo(i,gy)}c.stroke();
function wash(x,y,rx,ry,col,n){for(var m=0;m<(n||1);m++)for(var kk=0;kk<3;kk++){c.fillStyle=col;c.globalAlpha=.11;c.beginPath();for(var j=0;j<14;j++){var a=j/14*6.283,q=1+(rnd()-.5)*.34;c.lineTo(x+Math.cos(a)*rx*q*(1-kk*.09),y+Math.sin(a)*ry*q*(1-kk*.09))}c.closePath();c.fill()}c.globalAlpha=1}
var WC=["rgba(255,236,170,1)","rgba(150,205,140,1)","rgba(255,200,190,1)","rgba(190,225,200,1)","rgba(220,200,240,1)","rgba(120,180,120,1)"];for(i=0;i<300;i++)wash(X0+rnd()*(WW-X0),20+rnd()*1180,40+rnd()*110,26+rnd()*70,WC[i%6]);
c.strokeStyle="rgba(80,150,80,.3)";c.lineWidth=1.6;c.lineCap="round";for(i=0;i<0;i++){var x=X0+rnd()*(WW-X0),y=20+rnd()*1180;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+2,y-5,x+4,y-9);c.stroke()}
wash(300,330,300,200,"rgba(168,228,186,1)",4);wash(380,870,300,200,"rgba(238,208,150,1)",4);wash(-210,620,250,500,"rgba(186,228,150,1)",4);


// Sea
c.fillStyle="#f3dba5";c.beginPath();c.moveTo(X0,1190);for(i=X0;i<=WW;i+=20)c.lineTo(i,1202+Math.sin(i/45)*9);c.lineTo(WW,1700);c.lineTo(X0,1700);c.fill();
var rv=c.createLinearGradient(0,1215,0,1700);rv.addColorStop(0,"#a7e6e2");rv.addColorStop(.35,"#62b8d0");rv.addColorStop(1,"#2f7fb0");c.fillStyle=rv;c.beginPath();c.moveTo(X0,1222);for(i=X0;i<=WW;i+=20)c.lineTo(i,1222+Math.sin(i/38)*6);c.lineTo(WW,1700);c.lineTo(X0,1700);c.fill();
c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=3;c.beginPath();for(i=X0;i<=WW;i+=20){var yy=1222+Math.sin(i/38)*6;i==X0?c.moveTo(i,yy):c.lineTo(i,yy)}c.stroke();
blob(c,1250,1530,84,26,"#f3dba5");blob(c,1250,1524,66,18,"#ecd596");blob(c,1190,1536,9,5,"#a89a8a");
function pond(cx,cy,rx,ry){blob(c,cx,cy,rx+9,ry+7,"#ecdcae");var g2=c.createRadialGradient(cx,cy,5,cx,cy,rx);g2.addColorStop(0,"#9be3e8");g2.addColorStop(1,"#5fb4cf");c.fillStyle=g2;c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);c.fill();for(var q=0;q<5;q++){var px=cx+(rnd()-.5)*rx*1.3,py=cy+(rnd()-.5)*ry*1.2;blob(c,px,py,9,5,"#6fbf6a");if(q%2)flower(c,px,py-2,"#ffb3c7",3)}}

// Flowers, shrubs, hedges (drawn first; roads cover them)
for(i=0;i<60;i++){var fx=X0+rnd()*(WW-X0),fy=110+rnd()*1060;flower(c,fx,fy,["#ff7a8a","#ffb3c7","#ffd36e","#fff","#c79bff"][i%5],2.4+rnd()*1.4)}
[].forEach(function(p){blob(c,p[0],p[1]+14,38,10,"rgba(0,0,0,.07)");blob(c,p[0],p[1],34,28,"#6fbf6a");blob(c,p[0]-14,p[1]-10,22,18,"#86d078");flower(c,p[0]+10,p[1]-6,"#ff6f8f",6);flower(c,p[0]-12,p[1]+4,"#ff9db4",5)});
for(i=X0;i<X0;i+=56){var hy=44+rnd()*14;blob(c,i,hy,38,26,"#78c47a");blob(c,i-10,hy-8,24,16,"#92d68a");if((i/56|0)%3==0)flower(c,i+8,hy-2,"#ffb3c7",4)}
function tree(x,y,k,col){blob(c,x,y+16*k,30*k,9*k,"rgba(60,40,20,.18)");rr(c,x-5*k,y-8*k,10*k,26*k,3,"#8a5a3a");blob(c,x,y-22*k,30*k,26*k,col);blob(c,x-18*k,y-8*k,20*k,18*k,col);blob(c,x+18*k,y-8*k,20*k,18*k,col);blob(c,x-6*k,y-30*k,16*k,12*k,"rgba(255,255,255,.2)")}
function pond(x,y,w,h){blob(c,x,y+4,w+8,h+6,"#e6d6ae");blob(c,x,y,w,h,"#a7e3ee");blob(c,x-w*.2,y-h*.2,w*.5,h*.4,"rgba(255,255,255,.35)");[[.3,.2],[-.4,.3],[.1,-.3]].forEach(function(q){blob(c,x+w*q[0],y+h*q[1],9,5,"#86c978")})}
function bed(x,y,n){for(var q=0;q<n;q++){var an=q/n*6.28;flower(c,x+Math.cos(an)*20,y+Math.sin(an)*11,["#ff7a8a","#ffb3c7","#ffd36e","#fff","#c79bff"][q%5],3)}}
function bench(x,y){rr(c,x-20,y-8,40,8,3,"#c98a52");rr(c,x-20,y,40,6,2,"#a8693a");rr(c,x-18,y+6,4,8,1,"#6b4a32");rr(c,x+14,y+6,4,8,1,"#6b4a32")}
[].forEach(function(q){tree(q[0],q[1],q[2],q[3])});
bed(3300,900,6);bed(1832,1120,6);
// Roads: watercolor flagstone paths
[[84,"rgba(150,205,130,.45)"],[66,"#e6cf9c"],[56,"#f1e0b4"]].forEach(function(l){c.strokeStyle=l[1];c.lineWidth=l[0];c.lineCap="round";c.lineJoin="round";RD.forEach(function(f){c.beginPath();f(c);c.stroke()})});
var SC=["#f2e3c0","#e8d4a8","#f7ecd2","#dfca9c","#ecdcb6"];RD.forEach(function(f){var pts=samplePath(f);for(var q=1;q<pts.length;q++){var a=pts[q-1],b=pts[q],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;[-19,-6.5,6.5,19].forEach(function(off){var o=off+(rnd()-.5)*5,al=(rnd()-.5)*6;c.fillStyle=SC[(rnd()*5)|0];c.strokeStyle="rgba(140,105,60,.22)";c.lineWidth=1;c.beginPath();c.ellipse(b[0]+nx*o+dx/L*al,b[1]+ny*o+dy/L*al,5+rnd()*3,4+rnd()*2.2,Math.atan2(dy,dx),0,7);c.fill();c.stroke()});if(0){[-31,31].forEach(function(off){c.fillStyle="rgba(150,200,120,.85)";c.beginPath();c.ellipse(b[0]+nx*off,b[1]+ny*off,4+rnd()*3,3+rnd()*2,0,0,7);c.fill()})}if(q%11==0){var sd=rnd()<.5?-39:39,fc=["#ff7a8a","#ffb3c7","#ffd36e","#fff","#c79bff"][(rnd()*5)|0];flower(c,b[0]+nx*sd,b[1]+ny*sd,fc,2.8);if(q%22==0)flower(c,b[0]+nx*(sd+5)+3,b[1]+ny*(sd+5)+2,"#fff",2.2)}}});
// Fields
c.fillStyle="rgba(90,60,30,.1)";c.beginPath();c.roundRect(150,702,470,340,40);c.fill();c.fillStyle="#d7bb7e";c.beginPath();c.roundRect(150,692,470,340,40);c.fill();c.fillStyle="#e6cf94";c.beginPath();c.roundRect(162,704,446,316,32);c.fill();c.strokeStyle="rgba(150,110,60,.22)";c.lineWidth=2;for(i=0;i<17;i++){c.beginPath();c.moveTo(172,716+i*18);c.lineTo(598,716+i*18);c.stroke()}
function fence(x0,y0,x1,y1,gap){var n=Math.round(Math.hypot(x1-x0,y1-y0)/26),prev=-9,pp=null;c.strokeStyle="#b98355";c.lineWidth=3;for(var q=0;q<=n;q++){var px=x0+(x1-x0)*q/n,py=y0+(y1-y0)*q/n;if(gap&&(gap.h?px>gap[0]&&px<gap[1]:py>gap[0]&&py<gap[1]))continue;if(pp&&prev==q-1){c.beginPath();c.moveTo(pp[0],pp[1]-4);c.lineTo(px,py-4);c.moveTo(pp[0],pp[1]+4);c.lineTo(px,py+4);c.stroke()}rr(c,px-3,py-12,6,22,2,"#c99a68");prev=q;pp=[px,py]}}
(function(){var g1=[340,450];g1.h=1;fence(146,690,624,690,g1);var g2=[495,565];g2.h=1;fence(440,404,640,404,g2)})();fence(146,1034,624,1034);fence(440,252,640,252);fence(440,252,440,404);fence(640,252,640,404);
// Pet pasture (south-east corner): fenced meadow with toys; pets sent there by the player play here
(function(){var x0=2490,y0=880,w=840,h=270,i,gp=[2700,2800];gp.h=1;
c.fillStyle="rgba(70,110,50,.14)";c.beginPath();c.roundRect(x0-4,y0+8,w+8,h+6,46);c.fill();
var pg=c.createLinearGradient(0,y0,0,y0+h);pg.addColorStop(0,"#c4ec98");pg.addColorStop(1,"#aee084");c.fillStyle=pg;c.beginPath();c.roundRect(x0,y0,w,h,44);c.fill();
c.save();c.beginPath();c.roundRect(x0,y0,w,h,44);c.clip();c.fillStyle="rgba(255,255,255,.16)";for(i=0;i<14;i+=2)c.fillRect(x0+i*60,y0,60,h);c.restore();
for(i=0;i<46;i++)flower(c,x0+30+rnd()*(w-60),y0+24+rnd()*(h-48),["#fff","#ffe28a","#ffc2d4"][i%3],2.2+rnd()*1.2);
// pond, bed, tunnel, ramp, hoop, bowls, toys
blob(c,3150,1080,70,28,"#e9dcb0");blob(c,3150,1078,60,22,"#9fdcec");blob(c,3140,1072,28,8,"rgba(255,255,255,.4)");
blob(c,3260,1000,34,20,"rgba(120,70,50,.18)");blob(c,3260,996,32,19,"#f2b8c8");blob(c,3260,994,20,11,"#ffe3ea");
c.fillStyle="#e8863a";c.beginPath();c.ellipse(2660,1070,52,40,0,Math.PI,0);c.fill();c.fillStyle="#f6a65c";c.beginPath();c.ellipse(2660,1070,38,28,0,Math.PI,0);c.fill();c.fillStyle="#5a3a28";c.beginPath();c.ellipse(2660,1070,26,20,0,Math.PI,0);c.fill();blob(c,2660,1072,52,7,"rgba(70,40,20,.2)");
poly(c,[[2850,1100],[2930,1100],[2930,1066]],"#7ab0e8");poly(c,[[2850,1100],[2900,1100],[2930,1066]],"#9cc6f2");
c.strokeStyle="#e0604a";c.lineWidth=6;c.beginPath();c.ellipse(3020,990,22,26,0,0,7);c.stroke();rr(c,3015,1014,10,26,2,"#8a5a3a");
rr(c,2590,1000,26,9,4,"#e88a8a");rr(c,2590,1009,26,4,2,"rgba(0,0,0,.14)");blob(c,2600,1004,7,2.5,"#c06a50");
c.save();c.translate(2780,1010);c.rotate(-.4);rr(c,-16,-4,32,8,4,"#fff7ea");blob(c,-16,-4,6,5,"#fff7ea");blob(c,-16,4,6,5,"#fff7ea");blob(c,16,-4,6,5,"#fff7ea");blob(c,16,4,6,5,"#fff7ea");c.restore();
blob(c,2960,1060,18,6,"#ffd36e");blob(c,2960,1058,13,4,"#fff1b0");
[[2560,960,"#ff7a8a"],[3110,950,"#6fb0f0"],[2880,1120,"#ffd84a"]].forEach(function(q){blob(c,q[0],q[1]+7,9,3,"rgba(0,0,0,.14)");blob(c,q[0],q[1],8,8,q[2]);blob(c,q[0]-3,q[1]-3,3,2.5,"rgba(255,255,255,.7)")});
// fence with a gate gap, sign at the gate
fence(x0,y0,x0+w,y0,gp);fence(x0,y0+h,x0+w,y0+h);fence(x0,y0,x0,y0+h);fence(x0+w,y0,x0+w,y0+h);
rr(c,2713,y0-52,74,24,7,"#c98a52");rr(c,2713,y0-52,74,5,2,"#dcb182");c.fillStyle="#fff7ea";c.font="bold 13px sans-serif";c.textAlign="center";c.fillText("🐾 宠物草场",2750,y0-34);rr(c,2738,y0-28,4,26,1,"#8a5a3a");rr(c,2758,y0-28,4,26,1,"#8a5a3a")})();
var NODR={carou:1,hotair:1,cinema:1,ferris:1,fw:1,photo:1,park:1,tree:1,flowers:1,star:1,spa:1,camp:1,picnic:1,stage:1,boat:1,wish:1,balloon:1,night:1,pet:1};
SH.forEach(function(h){if(h.id=="pet")return;var px=h.x,py=h.y+2;c.save();c.fillStyle="rgba(120,90,50,.16)";c.beginPath();c.roundRect(px-80,py-54,160,124,34);c.fill();var sgp=c.createLinearGradient(0,py-58,0,py+62);sgp.addColorStop(0,"#f1e0b4");sgp.addColorStop(1,"#e6cf9c");c.fillStyle=sgp;c.beginPath();c.roundRect(px-78,py-58,156,120,32);c.fill();c.strokeStyle="rgba(255,255,255,.7)";c.lineWidth=2.5;c.stroke();c.fillStyle="rgba(190,150,90,.28)";for(var q=0;q<9;q++){c.beginPath();c.ellipse(px-60+((q*37+px)%120),py-36+((q*53+py)%96),2.4,1.6,0,0,7);c.fill()}c.restore()});
SH.forEach(function(h){SD[h.id].s(c,h.x,h.y);if(NODR[h.id])return;var x=h.x,y=h.y+54;c.save();c.fillStyle="rgba(120,70,40,.28)";c.beginPath();c.ellipse(x,y+8,26,7,0,0,7);c.fill();c.fillStyle="#d9a8a0";c.beginPath();c.roundRect(x-20,y+2,40,11,4);c.fill();c.fillStyle="rgba(255,255,255,.4)";c.fillRect(x-14,y+6,28,2);[-52,52].forEach(function(dx){c.fillStyle="#c98a5a";c.beginPath();c.roundRect(x+dx-8,y-2,16,12,3);c.fill();c.fillStyle="#7fc27a";c.beginPath();c.ellipse(x+dx,y-6,10,8,0,0,7);c.fill();c.fillStyle=["#ff9fb5","#ffd36e","#fff"][(Math.abs(Math.round(h.x+dx))%3)];c.beginPath();c.arc(x+dx-3,y-9,3,0,7);c.arc(x+dx+4,y-7,2.6,0,7);c.fill()});c.restore()});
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

(window.LAMPS=SH.map(function(h){return[h.x+66,h.y+52]}).concat([[345,505]])).forEach(function(p){rr(c,p[0]-2,p[1]-34,4,36,1,"#6b5a4a");blob(c,p[0],p[1]-38,6,6,"#fff3c0")});



rr(c,725,1190,50,372,4,"#b98355");c.strokeStyle="#8a5a3a";c.lineWidth=2;for(i=0;i<37;i++){c.beginPath();c.moveTo(725,1200+i*10);c.lineTo(775,1200+i*10);c.stroke()}for(i=0;i<12;i++){rr(c,719,1210+i*30,6,10,2,"#6b4a32");rr(c,775,1210+i*30,6,10,2,"#6b4a32")}rr(c,705,1540,90,36,6,"#c99a68");
})();
