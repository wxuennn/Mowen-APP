/* ---- Shared daily goal (the couple's 10 joint actions) -> reward -> group photo with a game watermark ---- */
var GPH=null,LASTPL=null;
setInterval(function(){try{if(PL&&PL.sk!=null){LASTPL=PL;if(MYAC)MYAC.pl=PL}}catch(e){}},3000);
function goalProg(){return Math.min(QT,10)}
function goalIsDone(){return QT>=10}
function goalPhotoTaken(){return(MYAC.gp||"")==iso()}
function goalDone(){if(goalPhotoTaken()||!ref)return;ov('<b style="font-size:18px">🎯 今日小目标达成</b><div class="card2" style="text-align:center;margin-top:10px"><div style="font-size:42px">🎉</div><p class="sub" style="margin:6px 0 0">你们一起完成了今天的 10 次，每人 +30🪙<br>留一张合影纪念吧～</p></div><div class="row" style="margin-top:12px;gap:8px"><button class="ch" data-h="gl:ph" style="flex:1">📸 合影留念</button><button class="ch" id="x" style="flex:1">以后再说</button></div>',"goal")}
function goalScene(){var S2=800,c=document.createElement("canvas");c.width=S2;c.height=S2;var x=c.getContext("2d"),d=hash(iso())%5,P5=BSPAL[d],top=mix(P5[0],[255,236,214],.55),bot=mix(P5[2],[255,244,230],.5);
var gr=x.createLinearGradient(0,0,0,S2*.7);gr.addColorStop(0,rgb(top));gr.addColorStop(1,rgb(bot));x.fillStyle=gr;x.fillRect(0,0,S2,S2);
x.fillStyle="rgba(255,244,200,.9)";x.beginPath();x.arc(S2*.76,S2*.2,54,0,7);x.fill();x.fillStyle="rgba(255,255,255,.7)";[[150,150,70],[330,110,50],[560,190,60]].forEach(function(q){x.beginPath();x.ellipse(q[0],q[1],q[2],q[2]*.35,0,0,7);x.ellipse(q[0]+q[2]*.5,q[1]+4,q[2]*.7,q[2]*.28,0,0,7);x.fill()});
x.fillStyle="#9fd49a";x.beginPath();x.moveTo(0,S2);x.lineTo(0,S2*.62);for(var i=0;i<=S2;i+=20)x.lineTo(i,S2*.62-Math.sin(i*.009+1)*26);x.lineTo(S2,S2);x.fill();x.fillStyle="#86c682";x.fillRect(0,S2*.76,S2,S2*.24);
for(i=0;i<26;i++){x.font=(18+(i%3)*6)+"px serif";x.fillText(["🌸","🌼","🌷"][i%3],((i*131)%S2),S2*.78+((i*57)%(S2*.2)))}
x.fillStyle="#a8693a";x.fillRect(S2*.2,S2*.7,S2*.6,18);x.fillStyle="#c98a52";x.fillRect(S2*.22,S2*.6,S2*.56,14);x.fillRect(S2*.22,S2*.64,S2*.56,10);
var gOld=g,plOld=PL;g=x;PL=PL||LASTPL||MYAC.pl||DEFP;try{cpl(x,S2/2,S2*.72,4.2,1.3,0)}catch(e){}g=gOld;PL=plOld;
x.font="40px serif";x.textAlign="center";for(i=0;i<14;i++){x.globalAlpha=.9;x.fillText(["🎉","✨","💗","🎊"][i%4],40+((i*89)%720),70+((i*41)%260))}x.globalAlpha=1;return c}
function goalPhoto(){var sc0=goalScene(),nm=(LK.n||"我")+((PL&&PL.n)||(LASTPL&&LASTPL.n)?" & "+((PL&&PL.n)||LASTPL.n):""),cap="今日小目标达成",sub=iso()+" · "+nm;GPH={u:polaroid(sc0,cap,sub),f:polaroid(sc0,cap,sub,1),c:"今日小目标 · 合影",saved:0};goalView()}
function goalView(){ov('<b style="font-size:18px">📸 今日合影</b><div class="pol big1" style="margin:10px auto"><img src="'+GPH.u+'" alt=""></div><div class="row" style="gap:8px"><button class="ch" data-h="gl:alb" style="flex:1"'+(GPH.saved?" disabled":"")+'>'+(GPH.saved?"✅ 已在相册":"📚 收进相册")+'</button><button class="ch" data-h="gl:dl" style="flex:1">💾 保存到手机</button></div><p class="sub" style="text-align:center;margin-top:8px">照片角落带有「茉温 Mowen」水印</p>',"goal")}
function goalAct(a){if(a=="ph")return goalPhoto();if(!GPH)return;if(a=="alb"){if(GPH.saved||!ref)return;GPH.saved=1;MYAC.gp=iso();ref.collection("album").add({f:uid,u:GPH.u,c:GPH.c,d:iso(),t:Date.now()}).then(function(){toast("📸 合影已收进相册");save(["ac"]);goalView()}).catch(function(){GPH.saved=0;toast("保存失败，请稍后再试")});return}
if(a=="dl"){var l=document.createElement("a");l.href=GPH.f;l.download="茉温-合影-"+iso()+".jpg";document.body.appendChild(l);l.click();setTimeout(function(){l.remove()},300);MYAC.gp=MYAC.gp||iso();toast("已保存到手机（下载文件夹）")}}
var _hubAct0=hubAct;hubAct=function(v){if(typeof v=="string"&&v.indexOf("gl:")==0)return goalAct(v.slice(3));return _hubAct0(v)};
