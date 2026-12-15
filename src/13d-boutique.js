/* ---- Boutique: every outfit, hairstyle and accessory is bought here with coins and worn for real.
   The character creator only offers a few free basics. Designer outfits (LK.of) are drawn over the body; owned items live in MYAC.cl. ---- */
OC.push("#ff6f91","#c06c84","#f9a8d4","#fcd34d","#34d399","#60a5fa","#a78bfa","#f97316","#14b8a6","#e11d48","#64748b","#fef3c7","#ffffff","#1f2937","#92400e","#bef264");
function hx(c){var m=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c||"");return m?[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)]:[200,200,200]}
function mixc(c,t,a){var A=hx(c),B=hx(t);return"rgb("+Math.round(A[0]+(B[0]-A[0])*a)+","+Math.round(A[1]+(B[1]-A[1])*a)+","+Math.round(A[2]+(B[2]-A[2])*a)+")"}
function lum(c){var A=hx(c);return(A[0]*.3+A[1]*.59+A[2]*.11)/255}
/* Designer outfits: a silhouette + a fabric pattern + trims, all recolourable (LK.ofc picks the main colour). */
function otf(id,n,e,cost,sil,pat,tr,dc,c2){return{id:id,n:n,e:e,cost:cost,sil:sil,pat:pat,tr:tr||[],dc:dc,c2:c2}}
var OUT=[
otf("tee1","条纹T恤","👕",30,"tee","stripe",["collar"],13,"#ffffff"),
otf("tee2","爱心T恤","💗",30,"tee","heart",[],1,"#ffffff"),
otf("hood1","连帽卫衣","🧥",45,"tee","none",["hood","pocket","string"],17,"#ffffff"),
otf("hood2","小熊卫衣","🐻",60,"tee","none",["bearhood","pocket"],26,"#fff3e0"),
otf("knit","麻花毛衣","🧶",50,"tee","knit",["rib"],25,"#ffffff"),
otf("school","校服","🎒",45,"dress","plaid",["sailorlite","tie","pleat"],7,"#ffffff"),
otf("sailor","水手服","⚓",55,"dress","none",["sailor","tie","pleat"],7,"#ffffff"),
otf("denim","牛仔外套","🧳",50,"coat","none",["open","collar","pocket","button2"],2,"#fff"),
otf("overall","背带裤","👖",40,"overall","none",["strap","bibpocket"],2,"#fff7e0"),
otf("rain","小黄鸭雨衣","🐥",45,"coat","none",["hood","button4","tabs"],8,"#fff"),
otf("pajama","星星睡衣","🌙",35,"tee","star",["collar","button3"],4,"#fff7a8"),
otf("sport","运动套装","🏃",45,"tee","none",["zip","sidestripe"],20,"#ffffff"),
otf("floral","碎花连衣裙","🌸",60,"dress","flower",["collar","belt","frill"],11,"#ffffff"),
otf("gingham","格子连衣裙","🧺",55,"dress","check",["collar","bow","frill"],1,"#ffffff"),
otf("sun","吊带裙","🌻",50,"dress","dots",["strap2","belt"],8,"#ffffff"),
otf("cheong","旗袍","🏮",85,"long","flower",["mandarin","frog","slit"],6,"#ffe9a8"),
otf("hanfu","汉服","🎎",95,"long","none",["cross","sash","sleeveflow"],6,"#f8e3b8"),
otf("kimono","和服","🎍",100,"long","flower",["cross","obi"],4,"#fff1c9"),
otf("princess","公主裙","👸",130,"dress","sparkle",["puff","bowwaist","frill2"],11,"#ffffff"),
otf("ball","晚礼服","✨",150,"dress","sparkle",["strap2","sashline","frill"],7,"#f1c54a"),
otf("panda","熊猫连体衣","🐼",80,"tee","none",["pandaears","belly"],25,"#2f2f35"),
otf("wizard","魔法袍","🧙",90,"long","star",["hoodlite","belt"],9,"#ffe28a"),
otf("trench","风衣","🧥",85,"coat","none",["open","collar","belt","button4"],27,"#ffffff"),
otf("puffer","羽绒服","☁️",70,"coat","quilt",["collar","zip"],12,"#ffffff")
];
var OUTM={};OUT.forEach(function(o){OUTM[o.id]=o});
function otPath(c,sil,x,w,t0,t1){c.beginPath();var h=w/2;
 if(sil=="tee"||sil=="overall"){c.roundRect(x-h,t0,w,24,10)}
 else if(sil=="coat"){c.roundRect(x-h-1,t0,w+2,26,[10,10,4,4])}
 else if(sil=="dress"){c.moveTo(x-h,t0+8);c.quadraticCurveTo(x-h,t0,x-h+5,t0);c.lineTo(x+h-5,t0);c.quadraticCurveTo(x+h,t0,x+h,t0+8);c.lineTo(x+h,t0+13);c.quadraticCurveTo(x+h+4,t1-8,x+h+9,t1+1);c.lineTo(x-h-9,t1+1);c.quadraticCurveTo(x-h-4,t1-8,x-h,t0+13);c.closePath()}
 else{c.moveTo(x-h,t0+8);c.quadraticCurveTo(x-h,t0,x-h+5,t0);c.lineTo(x+h-5,t0);c.quadraticCurveTo(x+h,t0,x+h,t0+8);c.lineTo(x+h+2,t1+2);c.lineTo(x-h-2,t1+2);c.closePath()}}
function otPat(c,pat,x,w,t0,t1,pc,t){var h=w/2;c.save();
 if(pat=="stripe"){c.fillStyle=pc;for(var i=0;i<7;i++)c.fillRect(x-h-12,t0+1+i*4.5,w+30,2)}
 else if(pat=="check"||pat=="plaid"){c.fillStyle=pc;c.globalAlpha=pat=="plaid"?.45:.5;for(var i=-4;i<5;i++){c.fillRect(x+i*5-1,t0,2.6,t1-t0+4);}for(i=0;i<8;i++)c.fillRect(x-h-12,t0+2+i*4.2,w+30,2.4);c.globalAlpha=1}
 else if(pat=="dots"){c.fillStyle=pc;for(var i=0;i<14;i++)blob(c,x-h+((i*7)%(w+2)),t0+3+Math.floor(i/2)*3.3,1.5,1.5,pc)}
 else if(pat=="heart"){c.fillStyle=pc;[[-5,6],[4,5],[0,13],[-7,17],[6,16]].forEach(function(q){var a=q[0]+x,b=q[1]+t0;c.beginPath();c.moveTo(a,b+2.6);c.bezierCurveTo(a-5,b-1,a-2,b-4,a,b-1.2);c.bezierCurveTo(a+2,b-4,a+5,b-1,a,b+2.6);c.fill()})}
 else if(pat=="star"||pat=="sparkle"){c.fillStyle=pc;[[-6,5],[5,4],[1,12],[-8,17],[7,16],[-2,21]].forEach(function(q,i){var a=q[0]+x,b=q[1]+t0,tw=pat=="sparkle"?.55+.45*Math.sin(t*4+i*1.9):1,r=(i%2?1.9:2.6)*tw;c.beginPath();for(var k=0;k<10;k++){var ra=k%2?r*.45:r,an=-Math.PI/2+k*Math.PI/5;c.lineTo(a+Math.cos(an)*ra,b+Math.sin(an)*ra)}c.closePath();c.fill()})}
 else if(pat=="flower"){[[-6,6],[5,4],[0,13],[-8,19],[7,17],[-1,24]].forEach(function(q,i){var a=q[0]+x,b=q[1]+t0;for(var k=0;k<5;k++){var an=k*1.2566;blob(c,a+Math.cos(an)*1.8,b+Math.sin(an)*1.8,1.3,1.3,pc)}blob(c,a,b,1,1,"#ffd36e")})}
 else if(pat=="knit"){c.strokeStyle=pc;c.globalAlpha=.55;c.lineWidth=1.1;for(var cx=-8;cx<=8;cx+=8){for(var yy=t0+2;yy<t1;yy+=6){c.beginPath();c.moveTo(x+cx-2,yy+6);c.quadraticCurveTo(x+cx+3,yy+3,x+cx-2,yy);c.stroke();c.beginPath();c.moveTo(x+cx+2,yy+6);c.quadraticCurveTo(x+cx-3,yy+3,x+cx+2,yy);c.stroke()}}c.globalAlpha=1}
 else if(pat=="quilt"){c.strokeStyle="rgba(0,0,0,.16)";c.lineWidth=1.2;for(var yy=t0+5;yy<t1+3;yy+=6){c.beginPath();c.moveTo(x-h-2,yy);c.quadraticCurveTo(x,yy+2.5,x+h+2,yy);c.stroke()}}
 c.restore()}
/* things that sit behind the head (hoods resting on the shoulders, bear/panda ears) are drawn before the character so they can never cover the face */
function otfBack(o,x,y,m,t,k){var b=bobOf(m,t),fem=k.g==1,w=fem?20:26,h=w/2,t0=y-27-b,col=OC[(k.ofc!=null&&k.ofc!=="")?k.ofc|0:o.dc]||OC[0],dark=mixc(col,"#2a1a2a",.28),lite=mixc(col,"#ffffff",.38),tr=o.tr;function has(s){return tr.indexOf(s)>=0}
 if(has("hood")||has("hoodlite")||has("bearhood")){g.fillStyle=dark;g.beginPath();g.ellipse(x,t0-3,h+3,8,0,0,7);g.fill();g.fillStyle=lite;g.globalAlpha=.25;g.beginPath();g.ellipse(x-3,t0-6,h-3,3,0,0,7);g.fill();g.globalAlpha=1}
 if(has("bearhood")){[-1,1].forEach(function(sg){blob(g,x+sg*12,y-55-b,6,6,dark);blob(g,x+sg*12,y-55-b,3,3,lite)})}
 if(has("pandaears")){[-1,1].forEach(function(sg){blob(g,x+sg*12,y-55-b,6.5,6.5,"#2f2f35");blob(g,x+sg*12,y-55-b,3,3,"#ff9fb8")})}}
function otfDraw(o,x,y,m,t,k){var b=bobOf(m,t),fem=k.g==1,w=fem?20:26,h=w/2,t0=y-27-b,t1=y-3-b,col=OC[(k.ofc!=null&&k.ofc!=="")?k.ofc|0:o.dc]||OC[0],c2=o.c2||"#fff",dark=mixc(col,"#2a1a2a",.28),lite=mixc(col,"#ffffff",.38),pc=lum(col)>.62?mixc(col,"#5a3a4a",.55):(o.pat=="check"||o.pat=="plaid"?lite:mixc(col,"#ffffff",.8)),tr=o.tr;
 function has(s){return tr.indexOf(s)>=0}
 /* back layers */
 var gr=g.createLinearGradient(x-h,t0,x+h,t1);gr.addColorStop(0,lite);gr.addColorStop(.35,col);gr.addColorStop(1,dark);g.fillStyle=gr;otPath(g,o.sil,x,w,t0,t1);g.fill();
 g.save();otPath(g,o.sil,x,w,t0,t1);g.clip();otPat(g,o.pat,x,w,t0,t1,pc,t);
 g.fillStyle="rgba(255,255,255,.18)";g.fillRect(x-h,t0,3,30);g.fillStyle="rgba(0,0,0,.1)";g.fillRect(x+h-3,t0,4,30);
 if(o.sil=="overall"){g.fillStyle=c2;g.fillRect(x-h-2,t0-1,w+4,11);g.fillStyle=col;g.fillRect(x-h,t0+10,w,16);g.fillStyle="rgba(0,0,0,.12)";g.fillRect(x-.6,t0+16,1.2,9)}
 if(has("sashline")){g.fillStyle="rgba(255,255,255,.55)";g.fillRect(x-h-12,t0+13,w+24,3)}
 if(has("pleat")){g.strokeStyle="rgba(0,0,0,.13)";g.lineWidth=1;for(var i=-4;i<=4;i++){g.beginPath();g.moveTo(x+i*3,t0+13);g.lineTo(x+i*4.5,t1+2);g.stroke()}}
 if(has("sidestripe")){g.fillStyle=c2;g.fillRect(x-h+2,t0,2.2,28);g.fillRect(x+h-4.2,t0,2.2,28)}
 if(has("belly")){blob(g,x,t0+15,8,6,"#f4f1ee")}
 if(has("slit")){g.fillStyle="rgba(0,0,0,.2)";g.fillRect(x+h-3,t1-8,1.3,10)}
 if(has("sleeveflow")){g.fillStyle=mixc(col,"#fff",.25);g.fillRect(x-h,t0+2,3.5,14);g.fillRect(x+h-3.5,t0+2,3.5,14)}
 g.restore();
 /* front trims */
 if(has("frill")||has("frill2")){g.fillStyle=has("frill2")?"#ffffff":lite;for(var q=-4;q<=4;q++)blob(g,x+q*(h+9)/4.2,t1+1.2,(h+9)/8,2.2,g.fillStyle)}
 if(has("collar")){g.fillStyle=c2;g.beginPath();g.moveTo(x-6,t0-.5);g.lineTo(x-1,t0+6);g.lineTo(x,t0+1);g.closePath();g.fill();g.beginPath();g.moveTo(x+6,t0-.5);g.lineTo(x+1,t0+6);g.lineTo(x,t0+1);g.closePath();g.fill();g.strokeStyle="rgba(0,0,0,.1)";g.lineWidth=.7;g.stroke()}
 if(has("rib")){g.fillStyle=mixc(col,"#fff",.25);g.fillRect(x-h,t0+21,w,3);g.fillRect(x-7,t0-1,14,3)}
 if(has("sailor")||has("sailorlite")){var nv=has("sailor")?"#2f4a8a":dark;g.fillStyle=nv;g.beginPath();g.moveTo(x-h,t0);g.lineTo(x+h,t0);g.lineTo(x+1.5,t0+11);g.lineTo(x-1.5,t0+11);g.closePath();g.fill();g.strokeStyle="#fff";g.lineWidth=1.2;g.beginPath();g.moveTo(x-h+3,t0+2);g.lineTo(x-1,t0+8);g.moveTo(x+h-3,t0+2);g.lineTo(x+1,t0+8);g.stroke()}
 if(has("tie")){var tc=has("sailor")?"#e8484f":"#c92c3c";g.fillStyle=tc;g.beginPath();g.moveTo(x,t0+8);g.lineTo(x-3,t0+11);g.lineTo(x-1.2,t0+19);g.lineTo(x,t0+17);g.lineTo(x+1.2,t0+19);g.lineTo(x+3,t0+11);g.closePath();g.fill();blob(g,x,t0+9,2,1.6,tc)}
 if(has("hood")||has("bearhood")||has("hoodlite")){var hw=has("hoodlite")?9:10;g.strokeStyle=dark;g.lineWidth=3.2;g.lineCap="round";g.beginPath();g.moveTo(x-hw,t0+.5);g.quadraticCurveTo(x,t0+6.5,x+hw,t0+.5);g.stroke();g.strokeStyle="rgba(255,255,255,.28)";g.lineWidth=1;g.beginPath();g.moveTo(x-hw+1,t0+1.8);g.quadraticCurveTo(x,t0+7.6,x+hw-1,t0+1.8);g.stroke()}
 if(has("string")){g.strokeStyle=c2;g.lineWidth=1.2;g.beginPath();g.moveTo(x-3,t0+5);g.lineTo(x-3.5,t0+12);g.moveTo(x+3,t0+5);g.lineTo(x+3.5,t0+12);g.stroke()}
 if(has("pocket")){g.fillStyle="rgba(0,0,0,.14)";g.beginPath();g.roundRect(x-7,t0+15,14,7,3);g.fill();g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=.8;g.stroke()}
 if(has("bibpocket")){g.fillStyle="rgba(0,0,0,.14)";g.beginPath();g.roundRect(x-4,t0+12,8,6,2);g.fill()}
 if(has("strap")){g.fillStyle=col;g.fillRect(x-h+3,t0-1,3,13);g.fillRect(x+h-6,t0-1,3,13);blob(g,x-h+4.5,t0+10,1.5,1.5,"#f1c54a");blob(g,x+h-4.5,t0+10,1.5,1.5,"#f1c54a")}
 if(has("strap2")){g.fillStyle=col;g.fillRect(x-h+3,t0-2,2.4,9);g.fillRect(x+h-5.4,t0-2,2.4,9)}
 if(has("open")){g.fillStyle=c2;g.beginPath();g.roundRect(x-4.5,t0+1,9,24,3);g.fill();var og2=g.createLinearGradient(x-h,t0,x+h,t1);og2.addColorStop(0,lite);og2.addColorStop(.4,col);og2.addColorStop(1,dark);g.fillStyle=og2;g.beginPath();g.roundRect(x-h-1,t0,h-3.5,26,[9,2,3,3]);g.fill();g.beginPath();g.roundRect(x+3.5,t0,h-2.5,26,[2,9,3,3]);g.fill();g.strokeStyle="rgba(0,0,0,.25)";g.lineWidth=.9;g.beginPath();g.moveTo(x-4.5,t0+1);g.lineTo(x-4.5,t0+26);g.moveTo(x+4.5,t0+1);g.lineTo(x+4.5,t0+26);g.stroke()}
 if(has("mandarin")){g.fillStyle=mixc(col,"#fff",.2);g.fillRect(x-5,t0-2.5,10,4);g.strokeStyle="#f1c54a";g.lineWidth=1;g.strokeRect(x-5,t0-2.5,10,4)}
 if(has("frog")){g.strokeStyle="#f1c54a";g.lineWidth=1.3;g.beginPath();g.moveTo(x-5,t0+1);g.lineTo(x+h-3,t0+12);g.stroke();blob(g,x-1,t0+3.5,1.4,1.4,"#f1c54a");blob(g,x+5,t0+8,1.4,1.4,"#f1c54a")}
 if(has("cross")){g.strokeStyle=c2;g.lineWidth=2.6;g.beginPath();g.moveTo(x-7,t0-.5);g.lineTo(x+3,t0+14);g.moveTo(x+7,t0-.5);g.lineTo(x-3,t0+14);g.stroke()}
 if(has("sash")){g.fillStyle="#e8575f";g.fillRect(x-h-2,t0+13,w+4,5);g.fillStyle="#f1c54a";g.fillRect(x-h-2,t0+13,w+4,1.2);blob(g,x+3,t0+16,2.6,2.6,"#c92c3c")}
 if(has("obi")){g.fillStyle="#d9534f";g.fillRect(x-h-2,t0+11,w+4,9);g.fillStyle="#f1c54a";g.fillRect(x-h-2,t0+15,w+4,1.3);blob(g,x,t0+15,4,3.2,"#f1c54a")}
 if(has("belt")||has("bowwaist")){g.fillStyle="rgba(60,30,30,.55)";g.fillRect(x-h-2,t0+13,w+4,2.6);g.fillStyle="#f1c54a";g.fillRect(x-1.6,t0+12.4,3.2,3.8)}
 if(has("bowwaist")||has("bow")){var bx=has("bow")?x:x+h-2,by=has("bow")?t0+4:t0+14.5;g.fillStyle="#ff6f9f";g.beginPath();g.moveTo(bx,by);g.lineTo(bx-6,by-3.5);g.lineTo(bx-6,by+3.5);g.closePath();g.fill();g.beginPath();g.moveTo(bx,by);g.lineTo(bx+6,by-3.5);g.lineTo(bx+6,by+3.5);g.closePath();g.fill();blob(g,bx,by,1.8,1.8,"#e0457c")}
 if(has("puff")){blob(g,x-h-1,t0+4,5.5,5,mixc(col,"#fff",.2));blob(g,x+h+1,t0+4,5.5,5,mixc(col,"#fff",.2))}
 if(has("zip")){g.strokeStyle="#e8e4df";g.lineWidth=1.3;g.beginPath();g.moveTo(x,t0+1);g.lineTo(x,t0+25);g.stroke();blob(g,x,t0+3,1.2,1.2,"#f1c54a")}
 if(has("button2")||has("button3")||has("button4")){var nb=has("button2")?2:has("button3")?3:4;for(var q=0;q<nb;q++)blob(g,x,t0+6+q*(18/nb),1.3,1.3,"#f1c54a")}
 if(has("tabs")){g.fillStyle=mixc(col,"#fff",.3);g.fillRect(x-h-1,t0+22,w+2,2.6)}}
/* wear the designer outfit over the body */
var _person1=person;person=function(x,y,k,m,t,name){var c=k&&k.ct&&COS[k.ct];var o=k&&k.of&&OUTM[k.of];if(c&&c.b)c.b(x,y,m,t,k);if(o)otfBack(o,x,y,m,t,k);person0(x,y,k,m,t,name);if(o)otfDraw(o,x,y,m,t,k);if(c&&c.f)c.f(x,y,m,t,k);if(UMB&&(k===LK||k===PL)&&!seatedK(k))umbrella(x,y,m,t,k)};
/* ---- catalogue ---- */
var BHS=["短发","长发","发髻","头巾","双马尾","卷发","寸头","波波头","马尾","麻花辫","中分长直","蓬蓬头","斜刘海"],BHF=[0,1,4,8],BHP={2:25,3:20,5:30,6:20,7:25,9:30,10:30,11:30,12:25};
var BAC=["无","花","眼镜","帽子","耳机","蝴蝶结","围巾","猫耳","王冠","墨镜","星星发夹","草帽"],BAE=["🚫","🌸","👓","🎩","🎧","🎀","🧣","🐱","👑","🕶️","⭐","👒"],BAP=[0,15,20,20,25,15,20,25,60,25,20,25];
var BSN=["T恤","卫衣","连衣裙","衬衫","外套","条纹毛衣","背带裤"],BSE=["👕","🧥","👗","👔","🧥","🧶","👖"],BSP=[0,30,40,25,40,30,35];
var BT={tab:"o",pick:null,oc:null};
function clOwn(){var a=MYAC.cl=MYAC.cl||{};return a}
function clHas(key){return key.charAt(2)==="0"&&key.length==3&&key.charAt(0)=="s"||key=="h:0"||key=="h:1"||key=="h:4"||key=="h:8"||key=="a:0"||!!clOwn()[key]}
function clGrand(){if(typeof MYAC=="undefined"||!MYAC||!LK||!LK.n)return;var o=clOwn(),ch=0;function g1(k){if(!clHas(k)){o[k]=1;ch=1}}
if(LK.os)g1("s:"+LK.os);if(LK.hs&&BHF.indexOf(LK.hs|0)<0)g1("h:"+LK.hs);if(LK.ac)g1("a:"+LK.ac);if(ch){try{save(["ac"])}catch(e){}}}
setInterval(clGrand,6000);
function btItems(tab){var r=[];if(tab=="o"){BSN.forEach(function(n,i){r.push({c:"s",id:i,key:"s:"+i,n:n,e:BSE[i],cost:BSP[i],sub:"基础款"})});OUT.forEach(function(o){r.push({c:"o",id:o.id,key:"o:"+o.id,n:o.n,e:o.e,cost:o.cost})})}
else if(tab=="h")BHS.forEach(function(n,i){r.push({c:"h",id:i,key:"h:"+i,n:n,e:"💇",cost:BHP[i]||0})});
else if(tab=="a")BAC.forEach(function(n,i){r.push({c:"a",id:i,key:"a:"+i,n:n,e:BAE[i],cost:BAP[i]})});
else Object.keys(COS).forEach(function(id){var c=COS[id];r.push({c:"c",id:id,key:"c:"+id,n:c.n,e:c.e,cost:c.cost})});return r}
function btOwn(it){if(it.c=="c")return!!(MYAC.cos&&MYAC.cos[it.id]);if(it.c=="s")return it.id==0||!!clOwn()[it.key];if(it.c=="o")return!!clOwn()[it.key];if(it.c=="h")return BHF.indexOf(it.id)>=0||!!clOwn()[it.key];if(it.c=="a")return it.id==0||!!clOwn()[it.key];return false}
function btWorn(it){if(it.c=="o")return LK.of==it.id;if(it.c=="s")return(LK.os|0)==it.id&&!LK.of;if(it.c=="h")return(LK.hs|0)==it.id;if(it.c=="a")return(LK.ac|0)==it.id;return LK.ct==it.id}
function btApply(k,it){if(it.c=="o"){k.of=it.id;if(BT.oc!=null)k.ofc=BT.oc;else if(btWorn(it)&&LK.ofc!=null)k.ofc=LK.ofc;else delete k.ofc}else if(it.c=="s"){k.os=it.id;k.of="";if(BT.oc!=null)k.oc=BT.oc}else if(it.c=="h")k.hs=it.id;else if(it.c=="a")k.ac=it.id;else k.ct=k.ct==it.id?"":it.id;return k}
function btTry(){var k=Object.assign({},LK);if(BT.pick){var it=btItems(BT.pick.tab).filter(function(q){return q.key==BT.pick.key})[0];if(it)btApply(k,it);if(it&&it.c=="o"&&BT.oc!=null)k.ofc=BT.oc;else if(it&&it.c!="o"&&BT.oc!=null)k.oc=BT.oc}else if(BT.oc!=null)k.oc=BT.oc;return k}
function boutique(){clGrand();var tabs=[["o","👗 衣服"],["h","💇 发型"],["a","🎀 配饰"],["c","🎩 装扮"]],its=btItems(BT.tab),pk=BT.pick&&BT.pick.tab==BT.tab?its.filter(function(q){return q.key==BT.pick.key})[0]:null;
var h='<b style="font-size:18px">👗 服装店</b><span style="float:right;font-weight:700">💰 '+S.coins+'</span><p class="sub" style="margin:2px 0 4px">点一件试穿，满意再买。买了就永远是你的，随时可以换。</p><div style="display:flex;gap:10px;align-items:center"><canvas id="bp" width="150" height="172" style="flex:none;background:linear-gradient(#fdeefc,#e9e2ff);border-radius:18px"></canvas><div style="flex:1;font-size:13px">'+(pk?'<b>'+pk.e+" "+pk.n+"</b><br>"+(btOwn(pk)?(btWorn(pk)&&pk.c!="s"&&pk.c!="h"?"正穿着":"已拥有"):"价格 "+pk.cost+"🪙"):"选一件看看效果")+"</div></div>";
h+='<div class="row hs" style="justify-content:center;margin-top:6px">'+tabs.map(function(q){return'<button class="ch'+(BT.tab==q[0]?" on":"")+'" data-h="bt:tab:'+q[0]+'">'+q[1]+"</button>"}).join("")+"</div>";
if(BT.tab=="o")h+='<div style="margin-top:6px"><span class="sub" style="margin:0">颜色 · 左右滑动</span><div style="display:flex;gap:7px;overflow-x:auto;flex-wrap:nowrap;padding:5px 2px 7px;-webkit-overflow-scrolling:touch">'+OC.map(function(c,i){var cur=pk&&pk.c=="o"?(BT.oc!=null?BT.oc:(btWorn(pk)&&LK.ofc!=null?LK.ofc|0:(OUTM[pk.id]||{}).dc)):(BT.oc!=null?BT.oc:LK.oc|0);return'<button class="ch sw'+(cur==i?" on":"")+'" style="flex:none;background:'+c+'" data-h="bt:oc:'+i+'"></button>'}).join("")+"</div></div>";
h+='<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-height:200px;overflow:auto;margin-top:6px">'+its.map(function(it){var own=btOwn(it),w=btWorn(it)&&it.cost>=0&&(own);return'<button class="ch'+(pk&&pk.key==it.key?" on":"")+'" data-h="bt:pick:'+BT.tab+":"+it.key+'" style="min-width:76px">'+it.e+"<br>"+it.n+"<br><small>"+(w?"✔ 穿着":own?"已拥有":it.cost+"🪙")+"</small></button>"}).join("")+"</div>";
var act="";if(pk){var own=btOwn(pk);act=own?(btWorn(pk)&&(pk.c=="o"||pk.c=="a"||pk.c=="c")?'<button class="btn" data-h="bt:wear">脱下</button>':'<button class="btn" data-h="bt:wear">穿上</button>'):'<button class="btn" data-h="bt:buy">买下并穿上（'+pk.cost+'🪙）</button>'}
h+='<div style="text-align:center;margin-top:8px">'+act+' <button class="ch" id="x">离开</button></div>';ov(h,"boutique");btAnim()}
function btAnim(){var c=$("bp");if(!c)return;var x=c.getContext("2d"),st=performance.now();(function lp(){if(!$("bp")||ovMode!="boutique")return;var og=g,t=(performance.now()-st)/1000;g=x;x.clearRect(0,0,150,172);x.save();x.translate(75,162);x.scale(2.15,2.15);person(0,0,btTry(),0,t,"");x.restore();g=og;requestAnimationFrame(lp)})()}
function btPush(){try{persist()}catch(e){}if(nr)nr.presence({lk:LK}).catch(function(){})}
function btAct(v){var a=v.split(":");if(a[0]=="tab"){BT.tab=a[1];BT.pick=null;return boutique()}
if(a[0]=="oc"){BT.oc=+a[1];return boutique()}
if(a[0]=="pick"){BT.pick={tab:a[1],key:a[2]+":"+a[3]};if(a[2]=="o")BT.oc=null;return boutique()}
var pk=BT.pick&&btItems(BT.pick.tab).filter(function(q){return q.key==BT.pick.key})[0];if(!pk)return;
if(a[0]=="buy"){if(S.coins<pk.cost)return toast("金币不够啦，要 "+pk.cost+"🪙");S.coins-=pk.cost;if(pk.c=="c"){MYAC.cos=MYAC.cos||{};MYAC.cos[pk.id]=1}else clOwn()[pk.key]=1;btApply(LK,pk);btPush();save(["coins","ac"]);snd("buy");qc("buy");addXP(2);toast(pk.e+" 买到了「"+pk.n+"」，已经穿上啦");for(var z=0;z<4;z++)setTimeout(function(){fx(innerWidth*(.3+Math.random()*.4),innerHeight*.5)},z*120);return boutique()}
if(a[0]=="wear"){if(!btOwn(pk))return;if(btWorn(pk)&&(pk.c=="o"))LK.of="";else if(btWorn(pk)&&pk.c=="a")LK.ac=0;else if(btWorn(pk)&&pk.c=="c")LK.ct="";else btApply(LK,pk);btPush();save(["ac"]);snd("ok");return boutique()}}
var _hub2=hubAct;hubAct=function(v){if(typeof v=="string"&&v.indexOf("bt:")==0){var a2=v.slice(3),st=$("box").scrollTop,tabsw=a2.indexOf("tab:")==0,r=btAct(a2);if(!tabsw)$("box").scrollTop=st;return r}return _hub2(v)};
var _shop1=shop;shop=function(id){if(id=="boutique"){curShop=id;return boutique()}return _shop1(id)};
