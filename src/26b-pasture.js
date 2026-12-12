/* ---- Where pets play. Two play areas share one routine: the pasture (south-east meadow) and the yard around the pet house.
   A pet in mode "g" plays in the pasture, a pet in mode "h" (kept at home) plays/naps in the yard. Both chase and kick a ball. ---- */
var PAS={x0:2510,y0:880,x1:3240,y1:1150,gx:2740,wmin:1,wmax:4.5,sp:70,chase:.45},PB={x:2970,y:1010,vx:0,vy:0,z:0,vz:0};
var YRD={x0:462,y0:364,x1:618,y1:394,wmin:3,wmax:9,sp:45,chase:.3},YB={x:540,y:378,vx:0,vy:0,z:0,vz:0};
function inArea(o,R){return o.x>R.x0+4&&o.x<R.x1-4&&o.y>R.y0+4&&o.y<R.y1-4}
function pasIn(o){return o.x>PAS.x0+10&&o.x<PAS.x1-10&&o.y>PAS.y0+10&&o.y<PAS.y1-10}
function playStep(o,dt,R,B){var d,tx,ty,sp;
if(!inArea(o,R)){if(R===PAS){if(o.y<R.y0+10&&Math.abs(o.x-R.gx)>34){tx=R.gx;ty=R.y0-40}else if(o.y<R.y0+10){tx=R.gx;ty=R.y0+90}else{tx=o.x;ty=R.y0-40}}else{tx=(R.x0+R.x1)/2;ty=(R.y0+R.y1)/2}
d=Math.hypot(tx-o.x,ty-o.y);if(d>4){var v=Math.min(d,(R===PAS?150:120)*dt);o.x+=(tx-o.x)/d*v;o.y+=(ty-o.y)/d*v;o.m=1;o.f=tx>o.x?1:-1}else o.m=0;o.tx=null;o.cb=0;return}
if((o.wt||0)>0){o.wt-=dt;o.m=0;return}
var bs=Math.hypot(B.vx,B.vy);
if(o.cb){tx=B.x;ty=B.y;d=Math.hypot(tx-o.x,ty-o.y);if(d<26){var an=Math.random()*6.283,k=(R===PAS?170:90)+Math.random()*(R===PAS?130:50);B.vx=Math.cos(an)*k;B.vy=Math.sin(an)*k*.6;B.vz=(R===PAS?130:90)+Math.random()*60;o.cb=0;o.wt=.4+Math.random()*1.2;o.m=0;return}sp=R.sp*1.6}
else{if(o.tx==null){if(Math.random()<R.chase&&bs<40){o.cb=1;return}o.tx=R.x0+10+Math.random()*(R.x1-R.x0-20);o.ty=R.y0+10+Math.random()*(R.y1-R.y0-20)}
tx=o.tx;ty=o.ty;d=Math.hypot(tx-o.x,ty-o.y);if(d<8){o.tx=null;o.wt=R.wmin+Math.random()*(R.wmax-R.wmin);o.m=0;return}sp=R.sp;if(bs>60&&Math.random()<.02)o.cb=1}
d=Math.hypot(tx-o.x,ty-o.y)||1;var vv=Math.min(d,sp*dt);o.x+=(tx-o.x)/d*vv;o.y+=(ty-o.y)/d*vv;o.m=1;o.f=tx>o.x?1:-1}
function pasStep(o,dt){playStep(o,dt,PAS,PB)}
function yardStep(o,dt){playStep(o,dt,YRD,YB)}
function ballTick(B,R,dt){B.x+=B.vx*dt;B.y+=B.vy*dt;var fr=Math.pow(.3,dt);B.vx*=fr;B.vy*=fr;B.z+=B.vz*dt;B.vz-=420*dt;if(B.z<0){B.z=0;B.vz=Math.abs(B.vz)>60?-B.vz*.5:0}
var m=R===PAS?16:6;if(B.x<R.x0+m){B.x=R.x0+m;B.vx=Math.abs(B.vx)}if(B.x>R.x1-m){B.x=R.x1-m;B.vx=-Math.abs(B.vx)}if(B.y<R.y0+m){B.y=R.y0+m;B.vy=Math.abs(B.vy)}if(B.y>R.y1-m){B.y=R.y1-m;B.vy=-Math.abs(B.vy)}}
function pasTick(dt){if(sc!="w")return;ballTick(PB,PAS,dt);ballTick(YB,YRD,dt)}
var _pt0=petsTick;petsTick=function(dt){_pt0(dt);pasTick(dt)};
function pasPush(arr,t){if(sc!="w")return;[[PB,1],[YB,.7]].forEach(function(q){var B=q[0],s=q[1];arr.push({y:B.y,d:function(){blob(g,B.x,B.y+6*s,9*s,3.5*s,"rgba(0,0,0,.18)");blob(g,B.x,B.y-6*s-B.z,8*s,8*s,"#ff7a8a");blob(g,B.x-3*s,B.y-9*s-B.z,3*s,2.5*s,"rgba(255,255,255,.75)")}})})}
