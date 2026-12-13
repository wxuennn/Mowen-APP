/* ---- World map pre-render ---- */
var bg=document.createElement("canvas");bg.width=WX*RSW;bg.height=WY*RSW;
var RD=[function(c){c.moveTo(300,582);c.lineTo(300,440)},
function(c){c.moveTo(395,582);c.lineTo(395,690)},
function(c){c.moveTo(530,582);c.lineTo(530,412)},
/* spine under the second row */
function(c){c.moveTo(-700,582);c.lineTo(3290,582)},
/* street under the first row (the west one stops short of the home) */
function(c){c.moveTo(-700,342);c.lineTo(40,342)},function(c){c.moveTo(755,342);c.lineTo(3290,342)},
/* streets under the bottom pair */
function(c){c.moveTo(-700,822);c.lineTo(40,822)},function(c){c.moveTo(755,822);c.lineTo(3290,822)},
function(c){c.moveTo(-700,1052);c.lineTo(40,1052)},function(c){c.moveTo(755,1052);c.lineTo(2460,1052)},
/* trunks between the blocks */
function(c){c.moveTo(40,342);c.lineTo(40,1052)},function(c){c.moveTo(755,342);c.lineTo(755,1190)},
function(c){c.moveTo(1620,342);c.lineTo(1620,1052)},function(c){c.moveTo(2460,342);c.lineTo(2460,1052)},
function(c){c.moveTo(3290,342);c.lineTo(3290,822)}];
function samplePath(f){var pts=[],cx=0,cy=0;f({moveTo:function(x,y){cx=x;cy=y;pts.push([x,y])},lineTo:function(x,y){var n=Math.max(1,Math.ceil(Math.hypot(x-cx,y-cy)/10));for(var i=1;i<=n;i++)pts.push([cx+(x-cx)*i/n,cy+(y-cy)*i/n]);cx=x;cy=y},bezierCurveTo:function(a,b,c2,d,x,y){var x0=cx,y0=cy;for(var i=1;i<=30;i++){var u=i/30,v=1-u;pts.push([v*v*v*x0+3*v*v*u*a+3*v*u*u*c2+u*u*u*x,v*v*v*y0+3*v*v*u*b+3*v*u*u*d+u*u*u*y])}cx=x;cy=y}});var o=[pts[0]],acc=0;for(var i=1;i<pts.length;i++){acc+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(acc>=10){o.push(pts[i]);acc=0}}return o}
(function(){var c=bg.getContext("2d"),r=11,i,k;c.scale(RSW,RSW);c.translate(-X0,-Y0);function rnd(){r=(r*9301+49297)%233280;return r/233280}
// Sandy shore between the hills and the town: sand strip, soft inner shadow, pale rim at the hill side, then the grass
var sw=function(x,o){return Math.sin(x*.011+o)*5+Math.sin(x*.027+o*2)*2.5};
var sg=c.createLinearGradient(0,-8,0,22);sg.addColorStop(0,"#f6e6bd");sg.addColorStop(.55,"#ecd09a");sg.addColorStop(1,"#dfb985");c.fillStyle=sg;c.beginPath();c.moveTo(X0,60);for(i=X0;i<=WW;i+=12)c.lineTo(i,-3+sw(i,.6)*.7);c.lineTo(WW,60);c.closePath();c.fill();
c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=2;c.beginPath();for(i=X0;i<=WW;i+=12){var ry=-3+sw(i,.6)*.7;i==X0?c.moveTo(i,ry):c.lineTo(i,ry)}c.stroke();
var gr=c.createLinearGradient(0,20,0,1230);gr.addColorStop(0,"#d9efae");gr.addColorStop(.5,"#c9e8a4");gr.addColorStop(1,"#bfe49c");c.fillStyle=gr;c.beginPath();c.moveTo(X0,1230);for(i=X0;i<=WW;i+=12)c.lineTo(i,13+sw(i,2.4)*.7);c.lineTo(WW,1230);c.closePath();c.fill();
c.strokeStyle="rgba(190,150,90,.35)";c.lineWidth=2;c.beginPath();for(i=X0;i<=WW;i+=12){var gy=13+sw(i,2.4)*.7;i==X0?c.moveTo(i,gy):c.lineTo(i,gy)}c.stroke();
function wash(x,y,rx,ry,col,n){for(var m=0;m<(n||1);m++)for(var kk=0;kk<3;kk++){c.fillStyle=col;c.globalAlpha=.11;c.beginPath();for(var j=0;j<14;j++){var a=j/14*6.283,q=1+(rnd()-.5)*.34;c.lineTo(x+Math.cos(a)*rx*q*(1-kk*.09),y+Math.sin(a)*ry*q*(1-kk*.09))}c.closePath();c.fill()}c.globalAlpha=1}
var WC=["rgba(255,236,170,1)","rgba(150,205,140,1)","rgba(255,200,190,1)","rgba(190,225,200,1)","rgba(220,200,240,1)","rgba(120,180,120,1)"];/* soft colour clouds removed: they read as blurry purple/pink circles */
c.strokeStyle="rgba(80,150,80,.3)";c.lineWidth=1.6;c.lineCap="round";for(i=0;i<0;i++){var x=X0+rnd()*(WW-X0),y=20+rnd()*1180;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+2,y-5,x+4,y-9);c.stroke()}



// Sea
c.fillStyle="#f3dba5";c.beginPath();c.moveTo(X0,1190);for(i=X0;i<=WW;i+=20)c.lineTo(i,1202+Math.sin(i/45)*9);c.lineTo(WW,1700);c.lineTo(X0,1700);c.fill();
var rv=c.createLinearGradient(0,1215,0,1700);rv.addColorStop(0,"#a7e6e2");rv.addColorStop(.35,"#62b8d0");rv.addColorStop(1,"#2f7fb0");c.fillStyle=rv;c.beginPath();c.moveTo(X0,1222);for(i=X0;i<=WW;i+=20)c.lineTo(i,1222+Math.sin(i/38)*6);c.lineTo(WW,1700);c.lineTo(X0,1700);c.fill();
c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=3;c.beginPath();for(i=X0;i<=WW;i+=20){var yy=1222+Math.sin(i/38)*6;i==X0?c.moveTo(i,yy):c.lineTo(i,yy)}c.stroke();
blob(c,1250,1530,84,26,"#f3dba5");blob(c,1250,1524,66,18,"#ecd596");blob(c,1190,1536,9,5,"#a89a8a");
function pond(cx,cy,rx,ry){blob(c,cx,cy,rx+9,ry+7,"#ecdcae");var g2=c.createRadialGradient(cx,cy,5,cx,cy,rx);g2.addColorStop(0,"#9be3e8");g2.addColorStop(1,"#5fb4cf");c.fillStyle=g2;c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);c.fill();for(var q=0;q<5;q++){var px=cx+(rnd()-.5)*rx*1.3,py=cy+(rnd()-.5)*ry*1.2;blob(c,px,py,9,5,"#6fbf6a");if(q%2)flower(c,px,py-2,"#ffb3c7",3)}}

// Flowers, shrubs, hedges (drawn first; roads cover them)
/* Wildflowers and grass tufts only on truly empty ground (away from roads, lots, farm, pen, pasture, seats and the shore) */
var RDP=[];RD.forEach(function(f){samplePath(f).forEach(function(q,qi){if(qi%2==0)RDP.push(q)})});
function emptyAt(x,y){if(y<80||y>1165||x<X0+50||x>WW-50)return false;
for(var q=0;q<RDP.length;q++)if(Math.abs(RDP[q][0]-x)<62&&Math.abs(RDP[q][1]-y)<62)return false;
for(q=0;q<SH.length;q++){var h=SH[q];if(Math.abs(h.x-x)<108&&y>h.y-84&&y<h.y+118)return false}
if(x>140&&x<470&&y>120&&y<450)return false;if(x>410&&x<680&&y>225&&y<440)return false;if(x>100&&x<720&&y>620&&y<1075)return false;
if(x>2440&&x<3300&&y>840&&y<1175)return false;if(x>690&&x<810&&y>1150)return false;return true}
window.EMPTYC=[];for(i=0;i<900&&EMPTYC.length<10;i++){var ex=X0+80+rnd()*(WW-X0-160),ey=100+rnd()*1050;if(emptyAt(ex,ey)&&emptyAt(ex-40,ey)&&emptyAt(ex+40,ey)&&EMPTYC.every(function(q){return Math.hypot(q[0]-ex,q[1]-ey)>330}))EMPTYC.push([ex|0,ey|0])}
var FC=["#ff7a8a","#ffb3c7","#ffd36e","#fff","#c79bff"];
function tuft(x,y,k){c.strokeStyle=k?"#7cc36f":"#8fd07e";c.lineWidth=2;c.lineCap="round";for(var t2=-1;t2<=1;t2++){c.beginPath();c.moveTo(x+t2*3,y);c.quadraticCurveTo(x+t2*4,y-5,x+t2*5+t2,y-9-(t2==0?3:0));c.stroke()}}
EMPTYC.forEach(function(q,qi){var cx0=q[0],cy0=q[1];[[-24,8],[26,-6]].forEach(function(d,di){tuft(cx0+d[0]-6,cy0+d[1]+4,di);flower(c,cx0+d[0],cy0+d[1],FC[(qi+di)%5],3.4)});for(var m=0;m<5;m++){var fx2=cx0+(rnd()-.5)*90,fy2=cy0+(rnd()-.5)*50;flower(c,fx2,fy2,FC[(qi+m)%5],2.4+rnd()*1.2);if(m%2)tuft(fx2+7,fy2+5,m)}});
for(i=0;i<110;i++){var fx=X0+rnd()*(WW-X0),fy=100+rnd()*1060;if(!emptyAt(fx,fy))continue;if(i%3)flower(c,fx,fy,FC[i%5],2.2+rnd()*1.3);else tuft(fx,fy,i)}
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
(function(){c.save();c.translate(-10,0);var x0=2520,y0=880,w=730,h=270,i;
c.fillStyle="rgba(70,110,50,.14)";c.beginPath();c.roundRect(x0-4,y0+8,w+8,h+6,46);c.fill();
var pg=c.createLinearGradient(0,y0,0,y0+h);pg.addColorStop(0,"#c4ec98");pg.addColorStop(1,"#aee084");c.fillStyle=pg;c.beginPath();c.roundRect(x0,y0,w,h,44);c.fill();
c.save();c.beginPath();c.roundRect(x0,y0,w,h,44);c.clip();c.fillStyle="rgba(255,255,255,.16)";for(i=0;i<14;i+=2)c.fillRect(x0+i*60,y0,60,h);c.restore();
for(i=0;i<46;i++)flower(c,x0+30+rnd()*(w-60),y0+24+rnd()*(h-48),["#fff","#ffe28a","#ffc2d4"][i%3],2.2+rnd()*1.2);
// pond, bed, tunnel, ramp, hoop, bowls, toys
blob(c,3100,1080,70,28,"#e9dcb0");blob(c,3100,1078,60,22,"#9fdcec");blob(c,3090,1072,28,8,"rgba(255,255,255,.4)");
blob(c,3190,1000,34,20,"rgba(120,70,50,.18)");blob(c,3190,996,32,19,"#f2b8c8");blob(c,3190,994,20,11,"#ffe3ea");
c.fillStyle="#e8863a";c.beginPath();c.ellipse(2660,1070,52,40,0,Math.PI,0);c.fill();c.fillStyle="#f6a65c";c.beginPath();c.ellipse(2660,1070,38,28,0,Math.PI,0);c.fill();c.fillStyle="#5a3a28";c.beginPath();c.ellipse(2660,1070,26,20,0,Math.PI,0);c.fill();blob(c,2660,1072,52,7,"rgba(70,40,20,.2)");
poly(c,[[2850,1100],[2930,1100],[2930,1066]],"#7ab0e8");poly(c,[[2850,1100],[2900,1100],[2930,1066]],"#9cc6f2");
c.strokeStyle="#e0604a";c.lineWidth=6;c.beginPath();c.ellipse(3020,990,22,26,0,0,7);c.stroke();rr(c,3015,1014,10,26,2,"#8a5a3a");
rr(c,2590,1000,26,9,4,"#e88a8a");rr(c,2590,1009,26,4,2,"rgba(0,0,0,.14)");blob(c,2600,1004,7,2.5,"#c06a50");
c.save();c.translate(2780,1010);c.rotate(-.4);rr(c,-16,-4,32,8,4,"#fff7ea");blob(c,-16,-4,6,5,"#fff7ea");blob(c,-16,4,6,5,"#fff7ea");blob(c,16,-4,6,5,"#fff7ea");blob(c,16,4,6,5,"#fff7ea");c.restore();
blob(c,2960,1060,18,6,"#ffd36e");blob(c,2960,1058,13,4,"#fff1b0");
[[2600,960,"#ff7a8a"],[3110,950,"#6fb0f0"],[2880,1120,"#ffd84a"]].forEach(function(q){blob(c,q[0],q[1]+7,9,3,"rgba(0,0,0,.14)");blob(c,q[0],q[1],8,8,q[2]);blob(c,q[0]-3,q[1]-3,3,2.5,"rgba(255,255,255,.7)")});
// fence with a gate gap, sign at the gate
/* open on the top and left so nobody gets stuck: fence only the back (bottom and right) */fence(x0+60,y0+h,x0+w,y0+h);fence(x0+w,y0,x0+w,y0+h);
rr(c,2533,y0+10,74,24,7,"#c98a52");rr(c,2533,y0+10,74,5,2,"#dcb182");c.fillStyle="#fff7ea";c.font="bold 13px sans-serif";c.textAlign="center";c.fillText("🐾 宠物草场",2570,y0+27);rr(c,2558,y0+34,4,22,1,"#8a5a3a");rr(c,2578,y0+34,4,22,1,"#8a5a3a");c.restore()})();
var NODR={carou:1,hotair:1,cinema:1,ferris:1,fw:1,photo:1,park:1,tree:1,flowers:1,star:1,spa:1,camp:1,picnic:1,stage:1,boat:1,wish:1,balloon:1,night:1,pet:1};
var PADW={cafe:[51,73,48],flower:[53,52,52],bakery:[51,61,48],ice:[57,56,56],cinema:[77,90,76],resto:[54,53,48],claw:[49,48,48],wheel:[44,43,52],ring:[51,50,48],ferris:[63,95,58],fw:[49,48,48],photo:[37,36,50],tea:[58,66,49],camp:[63,84,66],picnic:[74,70,46],stage:[66,65,56],play:[64,60,52],boat:[49,48,60],flowers:[61,60,46],spa:[57,56,50],star:[41,40,50],tree:[52,50,50],golf:[59,58,50],arch:[57,56,50],carou:[60,59,54],night:[59,58,48],park:[66,65,54],hotair:[40,40,46],bento:[65,64,48],boba:[49,48,48],noodle:[69,68,48],piano:[51,50,48],kite:[74,73,58],marsh:[47,66,48],draw:[61,52,48],wolf:[59,58,48],race:[72,71,48],whack:[53,52,48],maze:[57,56,50],dragon:[70,65,60],dessert:[55,54,48],gift:[47,46,48],wish:[60,59,56],balloon:[62,61,58],petshop:[54,53,49],petsalon:[51,50,48],aquarium:[53,52,48],ktv:[51,50,48],bowling:[51,50,48],bookshop:[51,48,48],salon:[49,48,48],boutique:[55,54,48],jewel:[51,51,48],choco:[47,69,48],toy:[53,52,48],boardg:[51,50,48],mahjong:[59,58,50],gym:[61,60,57],hoopcourt:[73,72,64]};
/* soft sand lot under each shop: sized from the real footprint (PADW), wobbly edge, no hard rim */
var PDS=SH.filter(function(h){return h.id!="pet"}).map(function(h){var f=PADW[h.id]||[52,52,48];return{h:h,f:f,cx:h.x+(f[1]-f[0])/2,w:Math.min(88,Math.max(66,(f[0]+f[1])/2+17))}});
/* neighbours in a row keep at least 26 px of grass between their lots (wide buildings like the cinema shrink theirs) */
PDS.forEach(function(a){PDS.forEach(function(b){if(a!==b&&a.h.y==b.h.y&&b.cx>a.cx&&b.cx-a.cx<260){var gap=(b.cx-b.w)-(a.cx+a.w);if(gap<26){var d=(26-gap)/2;a.w=Math.max(56,a.w-d);b.w=Math.max(56,b.w-d)}}})});
PDS.forEach(function(pd){var h=pd.h,f=pd.f,cx=pd.cx,w=pd.w,top=h.y-40,bot=h.y+Math.min(70,Math.max(f[2],54)+8),cy=(top+bot)/2,ry=(bot-top)/2,seed=h.x*.013+h.y*.007;
function lot(sc2,col,al,dy){c.fillStyle=col;c.globalAlpha=al;c.beginPath();for(var q=0;q<40;q++){var a=q/40*6.2832,co=Math.cos(a),si=Math.sin(a),e=1+Math.sin(a*3+seed)*.025+Math.sin(a*5+seed*2)*.02,px=cx+Math.sign(co)*Math.pow(Math.abs(co),.62)*w*sc2*e,py=cy+dy+Math.sign(si)*Math.pow(Math.abs(si),.62)*ry*sc2*e;q?c.lineTo(px,py):c.moveTo(px,py)}c.closePath();c.fill();c.globalAlpha=1}
lot(1.06,"#b99a62",.10,5);lot(1.04,"#e3cc98",.55,0);lot(1,"#ead6a4",.9,0);lot(.8,"#f1e2b8",.75,-2);
c.fillStyle="rgba(180,140,85,.3)";for(var q=0;q<10;q++){c.beginPath();c.ellipse(cx-w*.7+((q*37+h.x)%(w*1.4)),cy-ry*.6+((q*53+h.y)%(ry*1.2)),2.2,1.5,0,0,7);c.fill()}});
SH.forEach(function(h){SD[h.id].s(c,h.x,h.y);if(NODR[h.id])return;var x=h.x,y=h.y+54;c.save();c.fillStyle="rgba(120,70,40,.28)";c.beginPath();c.ellipse(x,y+8,26,7,0,0,7);c.fill();c.fillStyle="#d9a8a0";c.beginPath();c.roundRect(x-20,y+2,40,11,4);c.fill();c.fillStyle="rgba(255,255,255,.4)";c.fillRect(x-14,y+6,28,2);[-52,52].forEach(function(dx){c.fillStyle="#c98a5a";c.beginPath();c.roundRect(x+dx-8,y-2,16,12,3);c.fill();c.fillStyle="#7fc27a";c.beginPath();c.ellipse(x+dx,y-6,10,8,0,0,7);c.fill();c.fillStyle=["#ff9fb5","#ffd36e","#fff"][(Math.abs(Math.round(h.x+dx))%3)];c.beginPath();c.arc(x+dx-3,y-9,3,0,7);c.arc(x+dx+4,y-7,2.6,0,7);c.fill()});c.restore()});
c.save();c.translate(-60,15);
/* our home: a cosy two-storey cottage with a tiled gable roof, shutters, flower boxes and an arched door */
blob(c,360,404,176,18,"rgba(70,50,30,.2)");
c.fillStyle="#d9bf94";c.beginPath();c.roundRect(222,392,276,16,6);c.fill();c.fillStyle="#ecd6ae";c.fillRect(224,392,272,5);
c.fillStyle="#f7e6c8";c.beginPath();c.roundRect(240,236,240,156,6);c.fill();
c.fillStyle="#e8cfa4";c.fillRect(240,360,240,32);c.strokeStyle="rgba(150,100,60,.25)";c.lineWidth=1.6;for(i=0;i<6;i++){c.beginPath();c.moveTo(240,362+i*6);c.lineTo(480,362+i*6);c.stroke()}
c.strokeStyle="#b98355";c.lineWidth=5;[[240,236,240,392],[480,236,480,392],[360,236,360,296]].forEach(function(q){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.stroke()});c.beginPath();c.moveTo(240,236);c.lineTo(480,236);c.stroke();
/* roof */
c.fillStyle="rgba(90,50,40,.18)";c.beginPath();c.moveTo(216,248);c.lineTo(360,148);c.lineTo(504,248);c.closePath();c.fill();
var rg=c.createLinearGradient(0,150,0,244);rg.addColorStop(0,"#d97a5a");rg.addColorStop(1,"#c4604a");c.fillStyle=rg;c.beginPath();c.moveTo(220,242);c.lineTo(360,144);c.lineTo(500,242);c.closePath();c.fill();
c.strokeStyle="rgba(255,226,200,.45)";c.lineWidth=2;for(k=0;k<5;k++){var ry=170+k*17,hw=(ry-144)*1.43;c.beginPath();c.moveTo(360-hw,ry);for(i=0;i<=Math.floor(hw*2/18);i++)c.quadraticCurveTo(360-hw+i*18+9,ry+8,360-hw+(i+1)*18,ry);c.stroke()}
c.fillStyle="#9a4a3a";c.beginPath();c.roundRect(214,238,292,10,5);c.fill();
c.fillStyle="#a8a29a";c.beginPath();c.roundRect(424,150,24,52,3);c.fill();c.fillStyle="#8a847c";c.beginPath();c.roundRect(420,144,32,10,3);c.fill();
/* attic window */
blob(c,360,206,22,22,"#b98355");blob(c,360,206,17,17,"#ffe3a8");c.strokeStyle="#b98355";c.lineWidth=3;c.beginPath();c.moveTo(343,206);c.lineTo(377,206);c.moveTo(360,189);c.lineTo(360,223);c.stroke();
/* windows with shutters and flower boxes */
[[252,258],[398,258]].forEach(function(w,wi){c.fillStyle="#7fb7a8";c.beginPath();c.roundRect(w[0]-12,w[1]-4,12,74,4);c.fill();c.beginPath();c.roundRect(w[0]+70,w[1]-4,12,74,4);c.fill();c.fillStyle="#b98355";c.beginPath();c.roundRect(w[0]-2,w[1]-4,74,78,6);c.fill();var gl=c.createLinearGradient(0,w[1],0,w[1]+70);gl.addColorStop(0,"#fff4cf");gl.addColorStop(1,"#ffcf85");c.fillStyle=gl;c.beginPath();c.roundRect(w[0]+3,w[1]+1,64,68,4);c.fill();c.fillStyle="#b98355";c.fillRect(w[0]+34,w[1]+1,3,68);c.fillRect(w[0]+3,w[1]+33,64,3);
c.fillStyle="#a8693a";c.beginPath();c.roundRect(w[0]-8,w[1]+70,86,12,3);c.fill();for(i=0;i<6;i++){blob(c,w[0]-2+i*14,w[1]+68,6,6,["#ff7a8a","#ffd36e","#ffb3c7","#fff","#c79bff","#ff9db4"][(i+wi*2)%6]);blob(c,w[0]-2+i*14,w[1]+74,4,3,"#6fbf6a")}});
/* arched door, wreath, lantern, awning */
c.fillStyle="#8a5a3a";c.beginPath();c.moveTo(336,392);c.lineTo(336,320);c.quadraticCurveTo(336,296,360,296);c.quadraticCurveTo(384,296,384,320);c.lineTo(384,392);c.closePath();c.fill();
c.strokeStyle="rgba(255,230,190,.35)";c.lineWidth=2;for(i=0;i<3;i++){c.beginPath();c.moveTo(346+i*10,306);c.lineTo(346+i*10,390);c.stroke()}blob(c,376,346,3,3,"#f3d9a8");
c.strokeStyle="#6fbf6a";c.lineWidth=5;c.beginPath();c.arc(360,322,9,0,7);c.stroke();blob(c,360,313,3,3,"#ff6f8f");blob(c,369,325,3,3,"#ffd36e");blob(c,351,325,3,3,"#fff");
c.fillStyle="#c4604a";c.beginPath();c.moveTo(326,300);c.lineTo(394,300);c.lineTo(402,314);c.lineTo(318,314);c.closePath();c.fill();c.fillStyle="#fff7ea";for(i=0;i<5;i++)c.fillRect(322+i*16,303,8,10);
c.fillStyle="#6b5a4a";c.fillRect(409,320,3,18);blob(c,410,343,6,7,"#ffe9a8");
c.fillStyle="#d9bf94";c.beginPath();c.roundRect(330,404,60,9,4);c.fill();c.beginPath();c.roundRect(324,413,72,9,4);c.fill();
/* little garden: mailbox, bushes and flowers at the foot of the walls */
rr(c,244,380,4,24,1,"#8a5a3a");rr(c,236,368,20,14,[7,7,2,2],"#e88a8a");rr(c,246,371,6,3,1,"#fff7ea");
[[262,398],[458,398],[300,404],[420,404]].forEach(function(q,qi){blob(c,q[0],q[1],17,12,"#78c47a");blob(c,q[0]-8,q[1]-4,10,8,"#92d68a");flower(c,q[0]+5,q[1]-4,["#ffb3c7","#ffd36e","#fff","#ff9db4"][qi],4);flower(c,q[0]-7,q[1]+1,["#ff7a8a","#c79bff","#ffd36e","#fff"][qi],3.5)});
c.fillStyle="#6b4a3a";c.font="bold 15px sans-serif";c.textAlign="center";c.fillText("我们的家",360,124);c.restore();

(window.LAMPS=SH.map(function(h){return[h.x+66,h.y+52]}).concat([[345,505]])).forEach(function(p){rr(c,p[0]-2,p[1]-34,4,36,1,"#6b5a4a");blob(c,p[0],p[1]-38,6,6,"#fff3c0")});



rr(c,725,1190,50,372,4,"#b98355");c.strokeStyle="#8a5a3a";c.lineWidth=2;for(i=0;i<37;i++){c.beginPath();c.moveTo(725,1200+i*10);c.lineTo(775,1200+i*10);c.stroke()}for(i=0;i<12;i++){rr(c,719,1210+i*30,6,10,2,"#6b4a32");rr(c,775,1210+i*30,6,10,2,"#6b4a32")}rr(c,705,1540,90,36,6,"#c99a68");
})();
