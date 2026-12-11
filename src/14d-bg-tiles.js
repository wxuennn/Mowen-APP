/* ---- Android flicker fix: the pre-rendered town is ~4800x2300 px, far beyond what a phone GPU can hold as one texture
   (Chrome falls back to software and re-uploads it every frame, which shows up as constant flicker). Slice it into
   1024 px tiles once and draw only the tiles on screen. ---- */
var BGT=null,BGM=null,BGTS=1024;
function bgBuild(){var cols=Math.ceil(bg.width/BGTS),rows=Math.ceil(bg.height/BGTS),T=[];for(var ty=0;ty<rows;ty++)for(var tx=0;tx<cols;tx++){var w=Math.min(BGTS,bg.width-tx*BGTS),h=Math.min(BGTS,bg.height-ty*BGTS),c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(bg,tx*BGTS,ty*BGTS,w,h,0,0,w,h);T.push({c:c,x:X0+tx*BGTS/RSW,y:Y0+ty*BGTS/RSW,w:w/RSW,h:h/RSW})}var mw=1200,mh=Math.round(1200*bg.height/bg.width);BGM=document.createElement("canvas");BGM.width=mw;BGM.height=mh;var mc=BGM.getContext("2d");mc.imageSmoothingQuality="high";mc.drawImage(bg,0,0,mw,mh);bg.width=1;bg.height=1;BGT=T}
function drawBg(){if(!BGT)bgBuild();var x0=cam.x-4,y0=cam.y-4,x1=cam.x+W/Z+4,y1=cam.y+H/Z+4;for(var i=0;i<BGT.length;i++){var t=BGT[i];if(t.x>x1||t.x+t.w<x0||t.y>y1||t.y+t.h<y0)continue;g.drawImage(t.c,t.x,t.y,t.w+.6,t.h+.6)}}
if(/Android/i.test(navigator.userAgent))document.documentElement.classList.add("an");
