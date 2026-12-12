/* ---- Dock ships: each of the six NPC captains sails a different, hand-drawn boat. Local coords: bow at +x, waterline y=0, drawn about 125 wide. ---- */
var SHPAL=["#ff8fa3","#6fb7e9","#b79af0","#ffb347","#58c9a6","#e58f6a","#e86a6a","#7aa5e8","#f2c14e","#6bbf8a","#c98fd6","#5fb8b8"];
function shCol(v){return v&&v.hc!=null?SHPAL[v.hc%SHPAL.length]:null}
var SHRN=function(){return Math.random()};function shRng(sd){var a=sd||1;return function(){a=(a+0x6D2B79F5)|0;var q=Math.imul(a^a>>>15,1|a);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296}}
var CPAL=["#e8776a","#5fa8d3","#f2c14e","#6bbf8a","#b79af0","#f0a35e","#7fc4c4","#d6728f"];
var SHCAP=["🧑‍✈️","👩‍✈️","🧜‍♀️","👴","🧙","🧑‍🌾"];
function shHull(c,col,w0,w1,deep,wood,trim){poly(c,[[-w0,0],[w1,0],[w1-14,deep],[-w0+16,deep]],wood);poly(c,[[-w0,0],[w1,0],[w1-3,7],[-w0+3,7]],col);c.fillStyle="rgba(255,255,255,.25)";c.fillRect(-w0+8,deep-6,w0+w1-30,2);if(trim){c.fillStyle=trim;c.fillRect(-w0,-1,w0+w1,2.5)}}
function shFlag(c,x,y,col,t,w){var f=Math.sin(t*5)*2.2;c.fillStyle="#6b4a32";c.fillRect(x-1,y,2.4,w?26:22);poly(c,[[x+1,y+1],[x+1,y+11],[x+(w||16),y+5+f]],col)}
function shCrates(c,x,y,n){for(var i=0;i<n;i++){rr(c,x+i*11,y-9,10,9,1.5,"#c98f55");c.strokeStyle="#8d5f35";c.lineWidth=1;c.strokeRect(x+i*11+.5,y-8.5,9,8);c.beginPath();c.moveTo(x+i*11+1,y-8);c.lineTo(x+i*11+9,y-1);c.stroke()}}
function shBarrel(c,x,y){rr(c,x,y-12,10,12,3,"#9a6a3f");c.fillStyle="#6b4a32";c.fillRect(x,y-8,10,1.6);c.fillRect(x,y-4,10,1.6)}
var SHFL=0;
function shCap(c,x,y,i){c.font="15px serif";c.textAlign="center";if(SHFL){c.save();c.translate(x,y);c.scale(-1,1);c.fillText(SHCAP[i%6],0,0);c.restore()}else c.fillText(SHCAP[i%6],x,y)}
function shCont(c,x,y,w,h,col){rr(c,x,y-h,w,h,1.5,col);c.strokeStyle="rgba(0,0,0,.22)";c.lineWidth=1;for(var k=1;k<4;k++){c.beginPath();c.moveTo(x+w*k/4,y-h+1);c.lineTo(x+w*k/4,y-1);c.stroke()}c.fillStyle="rgba(255,255,255,.25)";c.fillRect(x,y-h,w,2)}
function shBridge(c,x,col,tall){rr(c,x,-24-(tall||0),26,24+(tall||0),3,"#f4efe6");rr(c,x-2,-28-(tall||0),30,6,2,col);for(var i=0;i<3;i++)rr(c,x+3+i*7.5,-19-(tall||0),5.5,5,1,"#8fc8e6")}
function shFunnel(c,x,col,t,smoke){rr(c,x,-44,13,22,2,col);rr(c,x-1,-47,15,5,2,"#2f2f35");if(smoke)for(var p=0;p<3;p++){var u=((t*.45+p*.33)%1);c.globalAlpha=(1-u)*.55;blob(c,x+6-u*26,-52-u*22,4+u*6,3+u*5,"#eeeae6")}c.globalAlpha=1}
var SHIP=[
/* 0 small freighter: stern bridge, funnel, three containers */
function(c,col,t,R){shHull(c,col,62,70,24,["#4a5560","#5a4a4a","#3f5566"][Math.floor(R()*3)],"#fff");shBridge(c,-52,col);shFunnel(c,-45,col,t,1);for(var i=0;i<3;i++)shCont(c,-18+i*28,-1,26,16,CPAL[Math.floor(R()*8)]);if(R()<.75)shCont(c,-4,-17,26,16,CPAL[Math.floor(R()*8)]);if(R()<.4)shCont(c,24,-17,26,16,CPAL[Math.floor(R()*8)]);},
/* 1 wooden sailing cargo boat: one square sail, sacks and crates */
function(c,col,t,R){shHull(c,col,60,66,26,"#7a4f33","#e9d3a8");c.fillStyle="#6b4a32";c.fillRect(6,-64,3,64);rr(c,-14,-62,44,42,3,["#f7ecd2","#fff","#f3dfc0","#e9f1f7"][Math.floor(R()*4)]);c.strokeStyle="#d8c49a";c.lineWidth=1;c.beginPath();c.moveTo(-14,-48);c.lineTo(30,-48);c.moveTo(-14,-34);c.lineTo(30,-34);c.stroke();c.fillStyle=col;c.fillRect(-14,-62,44,4);shFlag(c,7,-78,col,t);shCrates(c,-48,0,1+Math.floor(R()*2));for(var i=0;i<2+Math.floor(R()*2);i++){blob(c,28+i*11,-5,6,6,"#d9c08a");c.fillStyle="#8d6a3a";c.fillRect(25+i*11,-11,6,1.5)}shCrates(c,40,-11,1);shCap(c,-30,-3,1)},
/* 2 flat barge with tarp and little cabin */
function(c,col,t,R){poly(c,[[-64,0],[70,0],[66,22],[-60,22]],"#5c4a3c");poly(c,[[-64,0],[70,0],[69,6],[-63,6]],col);rr(c,-52,-22,22,22,3,"#f4efe6");rr(c,-54,-26,26,5,2,col);rr(c,-48,-15,6,5,1,"#8fc8e6");rr(c,-38,-15,6,5,1,"#8fc8e6");poly(c,[[-22,-1],[-16,-22],[48,-22],[62,-1]],"#c9956a");c.strokeStyle="rgba(80,50,30,.5)";c.lineWidth=1.2;for(var i=0;i<4;i++){c.beginPath();c.moveTo(-12+i*17,-21);c.lineTo(-18+i*20,-1);c.stroke()}c.beginPath();c.moveTo(-20,-12);c.lineTo(58,-12);c.stroke();shBarrel(c,-24,0);shCap(c,-41,-28,2)},
/* 3 steam freighter with a crane lifting a crate */
function(c,col,t,R){shHull(c,col,62,70,26,"#5b4638","#fff3d0");shBridge(c,-54,col);shFunnel(c,-47,"#d9534f",t,1);rr(c,6,-12,34,12,2,"#6a5a4a");rr(c,8,-8,30,4,1,"#3a2f28");c.strokeStyle="#3d4650";c.lineWidth=3;c.beginPath();c.moveTo(52,0);c.lineTo(52,-46);c.lineTo(26,-62);c.stroke();c.lineWidth=1.2;var sw=Math.sin(t*1.5)*3;c.beginPath();c.moveTo(26,-62);c.lineTo(26+sw,-36);c.stroke();rr(c,17+sw,-36,19,14,1.5,"#c98f55");c.strokeStyle="#8d5f35";c.beginPath();c.moveTo(18+sw,-35);c.lineTo(35+sw,-23);c.stroke();shCrates(c,40,0,2);},
/* 4 container ship: long deck, two tiers, tall bridge */
function(c,col,t,R){shHull(c,col,66,72,22,"#44505c","#fff");shBridge(c,-58,col,10);rr(c,-53,-50,13,22,2,"#d9534f");rr(c,-54,-53,15,5,2,"#2f2f35");var nn=3+Math.floor(R()*3);for(var i=0;i<nn;i++)shCont(c,-26+i*20,-1,19,15,CPAL[Math.floor(R()*8)]);var n2=Math.max(1,nn-1-Math.floor(R()*2));for(i=0;i<n2;i++)shCont(c,-16+i*20,-16,19,15,CPAL[Math.floor(R()*8)]);},
/* 5 timber boat: logs stacked on deck */
function(c,col,t,R){shHull(c,col,60,68,24,"#5f4a3a","#fff");shBridge(c,-52,col);var lg=4+Math.floor(R()*3);for(var r=0;r<3;r++)for(var k=0;k<(r==0?lg:r==1?lg-1:lg-2);k++){var lx=-16+k*13+r*6.5,ly=-3-r*10;rr(c,lx,ly-9,12,9,4.5,"#b98a5a");blob(c,lx+10.5,ly-4.5,3,4,"#d9b27d")}c.strokeStyle="#6b4a32";c.lineWidth=1.6;c.beginPath();c.moveTo(-18,-6);c.lineTo(-18,-26);c.moveTo(62,-6);c.lineTo(62,-26);c.stroke();shFlag(c,-46,-52,col,t,14);}
];
shipDraw=function(c,x,y,col,t,sx,moving,sh,ty,sd){sh=sh|0;col=col||OSH[sh%OSH.length].c;ty=(ty==null?sh:ty)%SHIP.length;var R=shRng(sd||sh+7);SHFL=sx<0;c.save();c.translate(x,y+Math.sin(t*1.6+x*.01)*2.2);c.rotate(Math.sin(t*1.2+x*.01)*.025);c.scale(sx*1.3,1.3);
if(moving){c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=2;for(var q=0;q<3;q++){c.beginPath();c.moveTo(-50-q*12,16+q*3);c.quadraticCurveTo(-74-q*14,14+q*3,-100-q*14,18+q*3);c.stroke()}}
c.globalAlpha=.18;c.fillStyle="#1d4a6a";c.beginPath();c.ellipse(4,26,64,5,0,0,7);c.fill();c.globalAlpha=1;
try{SHIP[ty](c,col,t,R)}catch(e){}
/* nameplate on the hull */
c.font="bold 8px sans-serif";c.textAlign="center";var nm=OSH[sh%OSH.length].n,nw=c.measureText(nm).width+8;rr(c,4-nw/2,9,nw,10,5,"rgba(255,255,255,.88)");c.fillStyle="#6b4a32";if(SHFL){c.save();c.translate(4,17);c.scale(-1,1);c.fillText(nm,0,0);c.restore()}else c.fillText(nm,4,17);
/* foam at the waterline */
c.strokeStyle="rgba(255,255,255,.7)";c.lineWidth=1.5;c.beginPath();c.moveTo(-58,25);c.quadraticCurveTo(-30,31+Math.sin(t*3)*1.5,0,26);c.quadraticCurveTo(30,21,56,27);c.stroke();c.restore()};
