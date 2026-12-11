/* ---- Interaction panel (same look as every other popup) + animated emote bursts on the map ---- */
var EFX=[],EFXlast=null,EMOS=["❤️","😘","🤗","😂","🥺","👍","👋","🎉","😴","🥰"];
function efxBurst(x,y,e,n){n=n||9;for(var i=0;i<n;i++){var a=-Math.PI/2+(i/n-.5)*2.4+(Math.random()-.5)*.3,v=60+Math.random()*80;EFX.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,l:1.5,e:e,s:16+Math.random()*10,r:(Math.random()-.5)*2})}EFX.push({x:x,y:y+60,ring:1,l:.8})}
function efxPush(arr,t,dt){if(pBub&&pBub!==EFXlast){EFXlast=pBub;if(partner&&Q)efxBurst(Q.x,Q.y-70,pBub.e,8)}
if(!EFX.length)return;arr.push({y:9e5,d:function(){EFX=EFX.filter(function(p){return p.l>0});EFX.forEach(function(p){p.l-=dt;if(p.ring){var u=1-p.l/.8;g.save();g.globalAlpha=Math.max(0,1-u);g.strokeStyle="rgba(255,170,190,.9)";g.lineWidth=3;g.beginPath();g.ellipse(p.x,p.y,10+u*60,4+u*22,0,0,7);g.stroke();g.restore();return}p.vy+=70*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.save();g.globalAlpha=Math.min(1,p.l*1.4);g.translate(p.x,p.y);g.rotate(p.r*(1.5-p.l));g.font=p.s+"px serif";g.textAlign="center";g.fillText(p.e,0,0);g.restore()})}})}
var say0=say;say=function(e){say0(e);if(sc=="w")efxBurst(P.x,P.y-70,e,9)};
function interact(){var h='<b style="font-size:18px">💞 互动</b><div class="hsec">😊 表情（头顶冒泡泡，TA 也看得到）</div><div class="emg">';
EMOS.forEach(function(e){h+='<button class="emo" data-emo="'+e+'">'+e+"</button>"});
h+='</div><div class="hsec">🤝 一起做（需要 TA 在线并同意）</div><div class="apps">';
[["hug","🤗","抱抱"],["kiss","😘","亲亲"],["pat","🥰","摸摸头"],["dance","💃","一起跳舞"]].forEach(function(a){h+='<button class="app" data-act="'+a[0]+'"><b>'+a[1]+"</b>"+a[2]+"</button>"});
h+='</div><div class="hsec">💌 悄悄话</div><div class="apps"><button class="app" data-act="note"><b>💌</b>情话</button><button class="app" data-act="miss"><b>💭</b>想你</button></div><p class="sub" style="text-align:center;margin-top:10px">🪑 在地图上点长椅或秋千就能坐下，和 TA 并排坐着也可以哦</p>';
ov(h,"act")}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#box [data-emo],#box [data-act]");if(!b||ovMode!="act")return;if(b.dataset.emo){say(b.dataset.emo);b.classList.add("emp");setTimeout(closeOv,260);return}var a=b.dataset.act;closeOv();if(a=="miss")sendMiss();else if(a=="note")sendNote();else sendReq(a)},true);
$("qk").onclick=function(){em.style.display="none";interact()};
