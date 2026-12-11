/* ---- Seats on the town map: tap a bench or swing, walk over and sit down (no page change).
   Two people fit on each; sit together and little hearts float up. Walk or tap elsewhere to stand up. ---- */
var SEATS=[{id:"b1",k:"bench",x:750,y:652},{id:"b2",k:"bench",x:1370,y:972},{id:"s1",k:"swing",x:330,y:1158},{id:"b3",k:"bench",x:70,y:160},{id:"b4",k:"bench",x:-330,y:1160},{id:"b5",k:"bench",x:2640,y:1060},{id:"s2",k:"swing",x:2930,y:1040},{id:"b6",k:"bench",x:1120,y:236}];
function seatSlotX(s,i){return s.x+(i?17:-17)}
function seatOcc(s,i){var q=partner&&(partner.s||"w")=="w"&&partner.sit;return q&&q==s.id+":"+i}
function seatTap(w){for(var i=0;i<SEATS.length;i++){var s=SEATS[i];if(Math.abs(w.x-s.x)<58&&w.y>s.y-70&&w.y<s.y+30){var sl=-1;if(P.sit&&P.sit.id==s.id)return true;for(var k=0;k<2;k++)if(!seatOcc(s,k)&&sl<0)sl=k;if(sl<0){toast("坐满啦，等一下～");return true}if(sl==0&&!seatOcc(s,1)&&w.x>s.x)sl=1;camFree=null;tgt={x:seatSlotX(s,sl),y:s.y+12,a:"sit:"+s.id+":"+sl};return true}}return false}
function sitDown(k){var p=k.split(":"),s=SEATS.filter(function(q){return q.id==p[1]})[0];if(!s)return;var sl=+p[2];if(seatOcc(s,sl))sl=1-sl;if(seatOcc(s,sl)){toast("坐满啦，等一下～");return}P.sit={id:s.id,slot:sl,k:s.k};P.x=seatSlotX(s,sl);P.y=s.y+12;P.m=0;snd("pop");toast(seatOcc(s,1-sl)?"和 TA 并排坐在一起啦 💗":(s.k=="swing"?"坐上秋千啦～ 想走的时候点地面":"坐下休息一会儿～ 想走的时候点地面"))}
function seatDx(s,t,occ){return s.k=="swing"?Math.sin(t*1.6)*(occ?11:3):0}
function seatPush(arr,t,cx,cy,vw,vh){if(sc!="w")return;SEATS.forEach(function(s){if(s.x<cx-100||s.x>cx+vw+100||s.y<cy-120||s.y>cy+vh+80)return;var me=P.sit&&P.sit.id==s.id,pt=partner&&partner.sit&&partner.sit.indexOf(s.id+":")==0,occ=me||pt;
arr.push({y:s.y-6,d:function(){seatBack(s,t)}});if(me&&pt)seatTogether();arr.push({y:s.y+16,d:function(){seatFront(s,t,occ);seatCanopy(s,t);if(me&&pt){g.font="15px serif";g.textAlign="center";for(var i=0;i<2;i++){var u=(t*.5+i*.5)%1;g.globalAlpha=1-u;g.fillText("💗",s.x+Math.sin(t*3+i*2)*8,s.y-70-u*34);g.globalAlpha=1}}}})})}
function seatBack(s,t){g.save();g.fillStyle="rgba(60,40,20,.16)";g.beginPath();g.ellipse(s.x,s.y+14,s.k=="swing"?52:46,8,0,0,7);g.fill();
if(s.k=="bench"){g.fillStyle="#9a6a42";g.fillRect(s.x-44,s.y-30,88,6);g.fillRect(s.x-44,s.y-21,88,6);g.fillStyle="#7a4f30";g.fillRect(s.x-42,s.y-30,5,34);g.fillRect(s.x+37,s.y-30,5,34)}
else{g.fillStyle="#8a5a3a";g.fillRect(s.x-52,s.y-96,6,104);g.fillRect(s.x+46,s.y-96,6,104);g.fillStyle="#a8693a";g.fillRect(s.x-56,s.y-100,112,8);g.fillStyle="#6fbf6a";g.beginPath();g.arc(s.x-52,s.y-102,9,0,7);g.arc(s.x+52,s.y-102,9,0,7);g.fill()}g.restore()}
function seatFront(s,t,occ){var dx=seatDx(s,t,occ);g.save();if(s.k=="bench"){g.fillStyle="#c98a52";g.beginPath();g.roundRect(s.x-46,s.y-2,92,9,3);g.fill();g.fillStyle="#a8693a";g.fillRect(s.x-46,s.y+6,92,3);g.fillStyle="#6b4a32";g.fillRect(s.x-40,s.y+9,5,8);g.fillRect(s.x+35,s.y+9,5,8)}
else{g.strokeStyle="#6b5a4a";g.lineWidth=1.6;[-22,22].forEach(function(o){g.beginPath();g.moveTo(s.x+o*.6,s.y-92);g.lineTo(s.x+o+dx,s.y+3);g.stroke()});g.fillStyle="#d9955a";g.beginPath();g.roundRect(s.x-32+dx,s.y+1,64,7,3);g.fill();g.fillStyle="#b97440";g.fillRect(s.x-32+dx,s.y+6,64,2.5)}g.restore()}
function seatDraw(who,s,t){return s?seatDx(s,t,1):0}

/* ---- sitting side by side slowly grows closeness (no daily cap) ---- */
var SEATAC=0,SEATLT=0;
function seatTogether(){var n=performance.now(),dt=SEATLT?Math.min(.2,(n-SEATLT)/1000):0;SEATLT=n;SEATAC+=dt;if(SEATAC>=100){SEATAC=0;if(typeof addSweet=="function"&&ref){addSweet(1);save(["sw"]);efxBurst((P.x-cam.x)*Z,(P.y-cam.y)*Z-50,"💗",5)}}}
function seatedK(k){return sc=="w"&&((k===LK&&!!P.sit)||(k===PL&&!!partner&&!!partner.sit))}
/* ---- parasol / roof: shade in strong sun, cover in rain (seated people drop their own umbrella) ---- */
function seatHour(){var d=new Date();return d.getHours()+d.getMinutes()/60}
function seatCover(){if(MYW=="rain"||MYW=="storm")return"rain";if(MYW=="sun"){var h=seatHour();if(h>=9.5&&h<16.5)return"sun"}return""}
function seatCanopy(s,t){var m=seatCover();if(!m)return;var rain=m=="rain",c1=rain?"#6f9fd8":"#ff8f7a",c2="#fffaf0";g.save();
if(s.k=="bench"){var px=s.x+52,top=s.y-74;g.fillStyle="#8a6a4a";g.fillRect(px-2,top,4,s.y+8-top);
var cx=s.x+6,cy=top+2,R=70,n=6;for(var i=0;i<n;i++){var a0=Math.PI+i*Math.PI/n,a1=a0+Math.PI/n;g.fillStyle=i%2?c2:c1;g.beginPath();g.moveTo(cx,cy);g.ellipse(cx,cy,R,30,0,a0,a1);g.closePath();g.fill()}
g.fillStyle="#6b4a32";g.beginPath();g.arc(cx,cy-30,3,0,7);g.fill();
if(!rain){g.fillStyle="rgba(40,30,20,.10)";g.beginPath();g.ellipse(s.x,s.y+12,56,9,0,0,7);g.fill()}
else{g.strokeStyle="rgba(180,205,240,.5)";g.lineWidth=1;for(i=0;i<5;i++){var rx=cx-R+14+i*29,ry=cy+8+((t*60+i*17)%34);g.beginPath();g.moveTo(rx,ry);g.lineTo(rx-1.5,ry+6);g.stroke()}}}
else{var y0=s.y-104;for(i=0;i<8;i++){g.fillStyle=i%2?c2:c1;g.beginPath();g.moveTo(s.x-64+i*16,y0);g.lineTo(s.x-48+i*16,y0);g.lineTo(s.x-48+i*16,y0+8);g.arc(s.x-56+i*16,y0+8,8,0,Math.PI);g.lineTo(s.x-64+i*16,y0);g.fill()}
g.fillStyle=c1;g.beginPath();g.moveTo(s.x-70,y0);g.lineTo(s.x,y0-22);g.lineTo(s.x+70,y0);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(s.x-24,y0-8);g.lineTo(s.x,y0-22);g.lineTo(s.x+24,y0-8);g.closePath();g.fill()}
g.restore()}
/* ---- watch the sunset from the bench ---- */
var SUNB=null;
function sunsetStart(){if(!(P.sit&&P.sit.k=="bench"))return;if(typeof bsunInit=="function")bsunInit();gmStart("bench",false,1+(hash(iso())%99999))}
(function(){var b=document.createElement("button");b.id="sunb";b.textContent="🌇 看日落";b.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(112px + env(safe-area-inset-bottom,0px));z-index:30;display:none;border:0;border-radius:20px;padding:9px 18px;font:700 14px sans-serif;color:#fff;background:linear-gradient(135deg,#ff9a6a,#e8678a);box-shadow:0 4px 14px rgba(160,60,70,.35)";b.onclick=function(){sunsetStart()};document.body.appendChild(b);SUNB=b;
setInterval(function(){var on=sc=="w"&&P.sit&&P.sit.k=="bench"&&ovMode!="game"&&$("ov").style.display!="flex"&&$("gm").style.display!="block";b.style.display=on?"block":"none";if(on){var tg=partner&&partner.sit&&partner.sit.indexOf(P.sit.id+":")==0;b.textContent=tg?"🌇 一起看日落":"🌇 看日落"}},300)})();
