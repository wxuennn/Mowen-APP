/* ---- Bench sunset: the sky follows today's weather and a daily palette/feature, so no two days look the same ---- */
var BSPAL=[[[255,170,120],[26,34,84],[255,214,160],[90,80,140]],[[255,150,170],[40,30,90],[255,205,200],[110,70,140]],[[255,196,110],[18,52,70],[255,232,170],[50,110,120]],[[240,100,90],[30,20,70],[250,170,120],[80,50,110]],[[250,190,150],[20,30,70],[255,230,200],[70,90,150]]];
var BSUBS=[[1.5,"今天好累呀…"],[5,"那就什么都不想，陪我坐一会儿"],[10,"夕阳一点点落下去了"],[14.5,"嗯，和你在一起就不累了 💞"]];
var BSTXT={sun:["今天好累呀…","那就什么都不想，陪我坐一会儿","夕阳一点点落下去了","嗯，和你在一起就不累了 💞"],cloud:["今天的云好多呀","云被染成了粉色，你看","太阳躲在后面偷偷看我们","嗯，有云的晚霞也很好看 💞"],rain:["下雨了呢…","有你在，雨声也很安静","伞下面很暖和","下雨的傍晚，也想和你坐着 💞"],storm:["外面雷声好大","别怕，我在这里","雨再大也淋不到我们","等雨停了，再一起看晚霞吧 💞"]};
var BSENV={w:"sun",d:0};
function bsunInit(){BSENV.w=MYW||"sun";BSENV.d=hash(iso())%5;var tx=BSTXT[BSENV.w]||BSTXT.sun;for(var i=0;i<4;i++)BSUBS[i][1]=tx[i]}
scn("bench","长椅看夕阳",20,8,"什么都不做，只是靠着你，就很好。",function(c,w,h,t,u){var E=BSENV,P5=BSPAL[E.d],wk=E.w=="storm"?.9:E.w=="rain"?.72:E.w=="cloud"?.4:0,k=Math.min(1,u*1.2),gt=E.w=="storm"?[62,66,82]:[120,128,146],gb=E.w=="storm"?[100,106,122]:[170,176,190],top=mix(mix(P5[0],P5[1],k),gt,wk),bot=mix(mix(P5[2],P5[3],k),gb,wk),wet=E.w=="rain"||E.w=="storm";
dsky(c,w,h,top,bot);if(u>.45)nsky2(c,w,h,t,Math.min(1,(u-.45)*2)*(1-wk));
var sy=h*(.46+u*.2);if(!wet)blob(c,w*.5,sy,40,40,u<.6?(E.w=="cloud"?"rgba(255,240,200,.55)":"#fff0c0"):"rgba(255,240,200,0)");
if(E.w!="sun"){for(var i=0;i<6;i++){var cx=((t*(6+i*2)+i*w*.22)%(w+160))-80,cy=h*(.16+(i%3)*.09);blob(c,cx,cy,60+i%3*14,16+i%2*6,wet?"rgba(90,98,118,.75)":"rgba(255,255,255,.55)");blob(c,cx+30,cy+4,40,14,wet?"rgba(80,88,108,.7)":"rgba(255,210,200,.5)")}}
hill(c,w,h,"#4a6a5a",h*.72);hill(c,w,h,"#3a5a4a",h*.8);
if(!wet){var f=E.d%3;if(f==0){var by=h*.3-u*h*.08,bx=w*.72+Math.sin(t*.6)*10;c.fillStyle="#e8806a";c.beginPath();c.ellipse(bx,by,15,19,0,0,7);c.fill();c.fillStyle="#ffd98a";c.fillRect(bx-4,by+20,8,6);c.strokeStyle="#6b5a4a";c.beginPath();c.moveTo(bx-8,by+16);c.lineTo(bx-4,by+20);c.moveTo(bx+8,by+16);c.lineTo(bx+4,by+20);c.stroke()}
else if(f==1&&u>.6){var sp=((t*.35)%1),sx=w*(.9-sp*.6),sy2=h*(.08+sp*.22);c.strokeStyle="rgba(255,255,230,"+(1-sp)+")";c.lineWidth=2;c.beginPath();c.moveTo(sx,sy2);c.lineTo(sx+26,sy2-9);c.stroke()}
else if(f==2&&u>.5){for(i=0;i<14;i++){c.fillStyle="rgba(255,226,150,"+(.4+.5*Math.abs(Math.sin(t*2+i)))+")";c.fillRect(w*.08+((i*53)%84)/100*w*.9,h*.74+(i%3)*5,2.5,2.5)}}
for(i=0;i<4;i++){var bx2=((t*30+i*w*.3)%(w+80))-40;c.font="16px serif";c.textAlign="center";c.fillText("🕊️",bx2,h*(.2+i*.06)+Math.sin(t*5+i)*6)}
for(i=0;i<8;i++){var p=(t*.1+i/8)%1;c.font="14px serif";c.globalAlpha=.8;c.fillText("🌸",((i*79)%100)/100*w+Math.sin(t+i)*20,p*h*.8);c.globalAlpha=1}}
if(wet){c.strokeStyle="rgba(200,215,245,.55)";c.lineWidth=1.2;c.beginPath();for(i=0;i<70;i++){var rx=((i*97)%100)/100*w,ry=((t*(E.w=="storm"?520:380)+i*53)%(h*1.05));c.moveTo(rx,ry);c.lineTo(rx-4,ry+14)}c.stroke();if(E.w=="storm"&&Math.sin(t*2.1)>.965){c.fillStyle="rgba(255,255,255,.5)";c.fillRect(0,0,w,h)}}
rr(c,w*.2,h*.64,w*.6,10,5,"#8a5a3a");rr(c,w*.22,h*.57,w*.56,8,4,"#a8744a");rr(c,w*.22,h*.57,6,h*.1,2,"#6b4a32");rr(c,w*.78-6,h*.57,6,h*.1,2,"#6b4a32");cpl(c,w/2,h*.64,1.45,t);
if(wet){var ux=w/2,uy=h*.64-118;c.fillStyle="#6f9fd8";c.beginPath();c.ellipse(ux,uy,w*.3,h*.05,0,Math.PI,0);c.fill();c.fillStyle="#fffaf0";for(i=0;i<3;i++){c.beginPath();c.ellipse(ux,uy,w*.3,h*.05,0,Math.PI+i*Math.PI/3+Math.PI/6,Math.PI+(i+1)*Math.PI/3);c.lineTo(ux,uy);c.fill()}c.fillStyle="#6b4a32";c.fillRect(ux-1.5,uy,3,60)}
if(u>.5){rr(c,w*.1-4,h*.5,8,h*.2,3,"#6b5a4a");blob(c,w*.1,h*.5,12,12,"rgba(255,230,150,"+(.5+.3*Math.sin(t*3))+")")}if(u>.55)hearts(c,h,t,4,w/2,h*.5)},BSUBS,[60,64,67,64,60,64,69,67,64,60,62,64]);
