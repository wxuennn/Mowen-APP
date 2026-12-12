/* ---- Pet pasture (south-east meadow). A pet whose mode is "g" walks in through the gate and plays there:
   wanders, chases the shared ball and kicks it around. Works for the follower and for roaming pets. ---- */
var PAS={x0:2510,y0:880,x1:3240,y1:1150,gx:2740},PB={x:2970,y:1010,vx:0,vy:0,z:0,vz:0};
function pasIn(o){return o.x>PAS.x0+10&&o.x<PAS.x1-10&&o.y>PAS.y0+10&&o.y<PAS.y1-10}
function pasStep(o,dt){var d,tx,ty,sp;
if(!pasIn(o)){if(o.y<PAS.y0+10&&Math.abs(o.x-PAS.gx)>34){tx=PAS.gx;ty=PAS.y0-40}else if(o.y<PAS.y0+10){tx=PAS.gx;ty=PAS.y0+90}else{tx=o.x;ty=PAS.y0-40}
d=Math.hypot(tx-o.x,ty-o.y);if(d>4){var v=Math.min(d,150*dt);o.x+=(tx-o.x)/d*v;o.y+=(ty-o.y)/d*v;o.m=1;o.f=tx>o.x?1:-1}o.tx=null;o.cb=0;return}
if((o.wt||0)>0){o.wt-=dt;o.m=0;return}
var bs=Math.hypot(PB.vx,PB.vy);
if(o.cb){tx=PB.x;ty=PB.y;d=Math.hypot(tx-o.x,ty-o.y);if(d<26){var an=Math.random()*6.283,k=170+Math.random()*130;PB.vx=Math.cos(an)*k;PB.vy=Math.sin(an)*k*.6;PB.vz=130+Math.random()*60;o.cb=0;o.wt=.4+Math.random()*1.2;o.m=0;return}sp=115}
else{if(o.tx==null){if(Math.random()<.45&&bs<40){o.cb=1;return}o.tx=PAS.x0+40+Math.random()*(PAS.x1-PAS.x0-80);o.ty=PAS.y0+40+Math.random()*(PAS.y1-PAS.y0-70)}
tx=o.tx;ty=o.ty;d=Math.hypot(tx-o.x,ty-o.y);if(d<8){o.tx=null;o.wt=1+Math.random()*3.5;o.m=0;return}sp=70;if(bs>60&&Math.random()<.02)o.cb=1}
d=Math.hypot(tx-o.x,ty-o.y)||1;var vv=Math.min(d,sp*dt);o.x+=(tx-o.x)/d*vv;o.y+=(ty-o.y)/d*vv;o.m=1;o.f=tx>o.x?1:-1}
function pasTick(dt){if(sc!="w")return;PB.x+=PB.vx*dt;PB.y+=PB.vy*dt;var fr=Math.pow(.3,dt);PB.vx*=fr;PB.vy*=fr;PB.z+=PB.vz*dt;PB.vz-=420*dt;if(PB.z<0){PB.z=0;PB.vz=Math.abs(PB.vz)>60?-PB.vz*.5:0}
if(PB.x<PAS.x0+16){PB.x=PAS.x0+16;PB.vx=Math.abs(PB.vx)}if(PB.x>PAS.x1-16){PB.x=PAS.x1-16;PB.vx=-Math.abs(PB.vx)}if(PB.y<PAS.y0+16){PB.y=PAS.y0+16;PB.vy=Math.abs(PB.vy)}if(PB.y>PAS.y1-16){PB.y=PAS.y1-16;PB.vy=-Math.abs(PB.vy)}}
var _pt0=petsTick;petsTick=function(dt){_pt0(dt);pasTick(dt)};
function pasPush(arr,t){if(sc!="w")return;arr.push({y:PB.y,d:function(){blob(g,PB.x,PB.y+6,9,3.5,"rgba(0,0,0,.18)");blob(g,PB.x,PB.y-6-PB.z,8,8,"#ff7a8a");blob(g,PB.x-3,PB.y-9-PB.z,3,2.5,"rgba(255,255,255,.75)")}})}
