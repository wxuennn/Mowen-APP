/* ---- Treat/lucky items: the shop preview itself plays the animation, and the result appears only after it ends ---- */
(function(){
var TAU=Math.PI*2;
function E(c,x,y,rx,ry,f,rot){c.fillStyle=f;c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot||0,0,TAU);c.fill()}
function R(c,x,y,w,h,r,f){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
window.SI_ACT=null;window.SI_BUSY=0;
window.siAct=function(ms,cb){SI_ACT={t0:performance.now(),ms:ms};SI_BUSY=1;setTimeout(function(){SI_ACT=null;SI_BUSY=0;try{cb()}catch(e){try{logErr(e)}catch(_){}}},ms)};
function actK(){return SI_ACT?Math.min(1,(performance.now()-SI_ACT.t0)/SI_ACT.ms):-1}
/* custom wish-tree preview (340x140 box, scaled x2 by the caller) */
var SC=window.SI_SCENES||(window.SI_SCENES={});
SC.tree=function(c,t){var k=actK(),sh=k>=0?Math.sin(k*Math.PI)*1:0,W=340,H=140;
var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#ffd6e4");g.addColorStop(.55,"#ffeccf");g.addColorStop(1,"#d9f0c6");c.fillStyle=g;c.fillRect(0,0,W,H);
E(c,270,26,14,14,"#fff4c4");E(c,270,26,22,22,"rgba(255,244,196,.35)");
c.fillStyle="rgba(255,255,255,.8)";for(var i=0;i<3;i++){var cx=((t*5+i*130)%(W+90))-45;E(c,cx,20+i*14,20,6,"rgba(255,255,255,.8)");E(c,cx+12,17+i*14,12,6,"rgba(255,255,255,.8)")}
c.fillStyle="#cdeab4";c.beginPath();c.moveTo(0,112);c.quadraticCurveTo(110,92,200,108);c.quadraticCurveTo(280,118,340,100);c.lineTo(340,H);c.lineTo(0,H);c.fill();c.fillStyle="#b4de98";c.beginPath();c.moveTo(0,126);c.quadraticCurveTo(170,100,340,124);c.lineTo(340,H);c.lineTo(0,H);c.fill();
for(i=0;i<22;i++){c.fillStyle=["#ff9ab5","#ffd36e","#fff"][i%3];c.beginPath();c.arc((i*47)%W,122+(i*13)%16,1.6,0,TAU);c.fill()}
c.save();c.translate(150,128);c.rotate(Math.sin(t*28)*.045*sh);c.scale(.8,.8);
c.fillStyle="#8a5a3a";c.beginPath();c.moveTo(-11,0);c.quadraticCurveTo(-7,-38,-5,-62);c.lineTo(5,-62);c.quadraticCurveTo(7,-38,11,0);c.fill();c.strokeStyle="#6e4428";c.lineWidth=3;c.lineCap="round";c.beginPath();c.moveTo(-2,-46);c.quadraticCurveTo(-24,-62,-34,-74);c.moveTo(2,-50);c.quadraticCurveTo(24,-66,34,-78);c.stroke();
[[-36,-84,28,"#4f9d58"],[36,-84,28,"#4f9d58"],[0,-110,36,"#5cb866"],[-20,-98,30,"#62c26e"],[22,-96,30,"#62c26e"],[0,-80,30,"#58b062"]].forEach(function(L,li){E(c,L[0],L[1]+Math.sin(t*1.4+li)*1.2,L[2],L[2],L[3])});E(c,-12,-118,16,14,"rgba(255,255,255,.16)");
for(i=0;i<20;i++){var a=i*2.4,r=12+((i*37)%40);E(c,Math.cos(a)*r*1.3,-95+Math.sin(a)*r*.8,2.2,2.2,["#ffb7cf","#fff","#ffd9a0"][i%3])}
var cols=["#ff8fa8","#ffd36e","#8fd0ff","#c9a8ff","#9be3a8","#ff8fa8","#ffd36e"];for(i=0;i<7;i++){var hx=-60+i*20,hy=-62-((i*13)%18),sg=Math.sin(t*1.8+i*1.3)*.14+Math.sin(t*26+i)*.12*sh;c.save();c.translate(hx,hy);c.rotate(sg);c.strokeStyle="#c9453f";c.lineWidth=1.2;c.beginPath();c.moveTo(0,0);c.lineTo(0,12+(i%2)*8);c.stroke();var ly=12+(i%2)*8;R(c,-5.5,ly,11,16,2,cols[i]);c.fillStyle="rgba(255,255,255,.6)";c.fillRect(-3.5,ly+4,7,1.4);c.fillRect(-3.5,ly+8,7,1.4);c.fillRect(-3.5,ly+12,4,1.4);c.restore()}
c.strokeStyle="#d0453f";c.lineWidth=5;c.beginPath();c.moveTo(-10,-22);c.quadraticCurveTo(0,-17,10,-22);c.stroke();c.restore();
/* fireflies / floating lanterns */
for(i=0;i<8;i++){var fx=40+((i*83)%260)+Math.sin(t*.8+i)*10,fy=40+((i*37+t*6)%70);E(c,fx,fy,6,6,"rgba(255,230,150,.18)");E(c,fx,fy,1.8,1.8,"rgba(255,244,190,"+(.5+.5*Math.sin(t*3+i))+")")}
if(k>=0){for(i=0;i<9;i++){var lk=((k*1.6+i*.11)%1),lx=150+Math.sin(i*2.3)*60+Math.sin(lk*8+i)*8,ly2=20+lk*100;c.save();c.translate(lx,ly2);c.rotate(lk*6+i);E(c,0,0,3.4,1.7,i%2?"#ffb7cf":"#7fcf7f");c.restore()}
var n=5;for(i=0;i<n;i++){var kk=Math.min(1,Math.max(0,(k*1.15-.25-i*.09)/.5));if(kk>0){var rx=150+(i-(n-1)/2)*34,ry=24+kk*96,s=.3,fnn=SPR[["⭐","💗","🍀","🎁","🌟"][i%5]];c.save();c.translate(rx,ry);c.scale(s,s);if(fnn)fnn(c,t);c.restore()}}}
};
/* generic act overlay for every preview */
var old=window.siDraw;window.siDraw=function(c,id,t){var k=actK();if(k<0)return old(c,id,t);c.save();var z=1+Math.sin(k*Math.PI)*.03;c.translate(340,140);c.scale(z,z);c.translate(-340,-140);old(c,id,t);c.restore();
/* soft light bloom + sparkles while the animation plays */
var a=Math.sin(k*Math.PI);c.save();var gr=c.createRadialGradient(340,140,10,340,140,380);gr.addColorStop(0,"rgba(255,244,200,"+(.28*a)+")");gr.addColorStop(1,"rgba(255,244,200,0)");c.fillStyle=gr;c.fillRect(0,0,680,280);for(var i=0;i<14;i++){var p=(k*1.4+i*.07)%1,x=340+Math.cos(i*2.4)*(40+p*230),y=140+Math.sin(i*2.4)*(20+p*100)-p*30,s=(1-p)*5;c.fillStyle=["rgba(255,217,110,","rgba(255,160,190,","rgba(255,255,255,"][i%3]+(.9*(1-p))+")";c.beginPath();for(var q=0;q<8;q++){var r=q%2?s*.45:s;c.lineTo(x+Math.cos(q*Math.PI/4)*r,y+Math.sin(q*Math.PI/4)*r)}c.closePath();c.fill()}
c.fillStyle="rgba(122,70,60,"+(.85*a)+")";c.font="bold 22px sans-serif";c.textAlign="center";c.fillText("✨ 好运正在路上 ✨",340,258);c.restore()};
})();
