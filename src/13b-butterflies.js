/* ---- Butterflies: flutter about, land on flower tufts to rest, and take off when someone walks up ---- */
var BFR=[{cx:78,cy:530,r:44,spots:[[34,552],[122,550]],cols:["#ffb3c7","#fff"]},{cx:622,cy:512,r:44,spots:[[578,530],[664,526]],cols:["#c79bff"]},{cx:195,cy:1075,r:40,spots:[[170,1070],[222,1092]],cols:["#ffd36e"]},{cx:526,cy:1078,r:44,spots:[[498,1072],[556,1094]],cols:["#ffb3c7","#ffd36e"]}],BF=[],BFt=0;
(window.EMPTYC||[]).slice(0,8).forEach(function(c,i){BFR.push({cx:c[0],cy:c[1],r:46,spots:[[c[0]-24,c[1]+8],[c[0]+26,c[1]-6]],cols:[["#ffb3c7","#fff"],["#c79bff"],["#ffd36e","#ffb3c7"],["#9fd8ff"]][i%4]})});
(function(){BFR.forEach(function(r,ri){r.cols.forEach(function(c,i){var sp=r.spots[(i*2)%r.spots.length];BF.push({r:r,c:c,sd:ri*7+i*2.3,x:sp[0],y:sp[1],st:i==1?"fly":"perch",sp:sp,tt:2+i*2.5,tx:0,ty:0,z:0})})})})();
function bfSpot(b,px,py){var s=b.r.spots,c=s.filter(function(q){return q!=b.sp&&Math.hypot(q[0]-px,q[1]-py)>150});c=c.length?c:s;return c[Math.floor(Math.random()*c.length)]}
function bfStep(t){var dt=Math.min(.06,Math.max(0,t-BFt));BFt=t;var who=[[P.x,P.y]];if(typeof partner!="undefined"&&partner&&partner.x!=null&&partner.s==sc)who.push([partner.x,partner.y]);
BF.forEach(function(b){var near=null,dm=1e9;who.forEach(function(q){var d=Math.hypot(q[0]-b.x,q[1]-(b.y+14));if(d<dm){dm=d;near=q}});b.tt-=dt;
var rad=b.st=="perch"?78:46;
if(near&&dm<rad&&b.st!="scare"){b.st="scare";var a=Math.atan2(b.y-near[1],b.x-near[0])+(Math.random()-.5);b.tx=b.x+Math.cos(a)*190;b.ty=b.y-40+Math.sin(a)*90;b.tt=1.6;b.z=.9}
if(b.st=="scare"){b.x+=(b.tx-b.x)*Math.min(1,dt*2.6);b.y+=(b.ty-b.y)*Math.min(1,dt*2.6);if(b.tt<=0){b.st="fly";b.tt=6+Math.random()*7}}
else if(b.st=="fly"){var gx=b.r.cx+Math.cos(t*.9+b.sd)*b.r.r,gy=b.r.cy+Math.sin(t*1.3+b.sd)*b.r.r*.6-20;b.x+=(gx-b.x)*Math.min(1,dt*1.4);b.y+=(gy-b.y)*Math.min(1,dt*1.4);if(b.tt<=0){b.sp=bfSpot(b,near?near[0]:-999,near?near[1]:-999);b.st="land";b.tt=6}}
else if(b.st=="land"){var q=b.sp;b.x+=(q[0]-b.x)*Math.min(1,dt*1.6);b.y+=(q[1]-14-b.y)*Math.min(1,dt*1.6);if(Math.hypot(q[0]-b.x,q[1]-14-b.y)<4||b.tt<=0){b.st="perch";b.tt=5+Math.random()*7}}
else if(b.st=="perch"){b.x+=(b.sp[0]-b.x)*Math.min(1,dt*3);b.y+=(b.sp[1]-14-b.y)*Math.min(1,dt*3);if(b.tt<=0){b.st="fly";b.tt=6+Math.random()*7}}
b.z=Math.max(0,b.z-dt)})}
function bfPush(arr,t){var d=new Date(),hh=d.getHours()+d.getMinutes()/60,day=hh>=6.2&&hh<18.7&&MYW!="rain"&&MYW!="storm";BFR.forEach(function(r){arr.push({y:r.cy-30,d:function(){r.spots.forEach(function(q){bfTuft(q[0],q[1],r)})}})});if(!day){BFt=t;return}bfStep(t);BF.forEach(function(b){arr.push({y:b.y+16,d:function(){bfDraw(b,t)}})})}
function bfTuft(x,y,r){g.strokeStyle="#6fae5a";g.lineWidth=2;g.lineCap="round";g.beginPath();for(var i=-2;i<=2;i++){g.moveTo(x+i*4,y+5);g.quadraticCurveTo(x+i*5,y-4,x+i*7,y-8+Math.abs(i)*2)}g.stroke();blob(g,x-3,y-7,3,3,"#fff3b0");blob(g,x+6,y-5,2.6,2.6,r.cols[0])}
function bfDraw(b,t){var perch=b.st=="perch",fl=b.st=="scare"?16:b.st=="land"?9:12,w=perch?1.5+(Math.sin(t*1.7+b.sd)*.5+.5)*3.6:Math.abs(Math.sin(t*fl+b.sd))*5+1.5,y=b.y;if(b.st!="perch")y+=Math.sin(t*5+b.sd)*2;blob(g,b.x-w,y,w,4,b.c);blob(g,b.x+w,y,w,4,b.c);g.fillStyle="#5a4036";g.fillRect(b.x-.8,y-3,1.6,6)}
