/* ===== Anniversaries & love journal ===== */
var JRN=[],JR={ym:"",d:"",e:"😊",dr:{}},ANEM=["💗","🎂","💍","🌹","✈️","🎓","🏠","🎁","🍰","🌙","⭐","🐾"],ANCL=["#ffe1e8","#e1f0ff","#fff1c9","#e4f7dc","#eadcff","#ffe6d2"],JMOOD=["😊","🥰","😍","😋","😴","🥺","😢","😡","🤒","🎉"],JWK=["一","二","三","四","五","六","日"];
function dAdd(s,n){var d=new Date(s+"T00:00:00");d.setDate(d.getDate()+n);return iso(d)}
function annKeep(){if($("ann"))AF.n=$("ann").value;if($("and"))AF.d=$("and").value}
function annOcc(a){var t=iso(),d=new Date(a.d+"T00:00:00"),y=new Date().getFullYear(),o=new Date(y,d.getMonth(),d.getDate());if(iso(o)>t)o=new Date(y-1,d.getMonth(),d.getDate());return iso(o)}
function ann(){var h='<b style="font-size:18px">📅 纪念日</b>';
if(S.anniv&&!AF.eb){var b=new Date(S.anniv+"T00:00:00"),since=Math.floor((new Date(iso()+"T00:00:00")-b)/864e5)+1,nx=0,pv=0;for(var i=0;i<MSL.length;i++){if(MSL[i]>since){nx=MSL[i];break}pv=MSL[i]}if(!nx)nx=since+365;var pr=Math.round((since-pv)/(nx-pv)*100),nd=new Date(b.getTime()+(nx-1)*864e5);
h+='<div class="hero"><div class="hsub">我们在一起</div><div class="hnum">'+since+'<small>天</small></div><div class="hsub">'+esc(S.anniv)+' 开始 · <button class="ch hl" data-h="anedit">✏️ 修改</button></div><div class="hbar"><i style="width:'+pr+'%"></i></div><div class="hsub">再 '+(nx-since)+" 天到 <b>"+nx+" 天</b>（"+dstr(nd)+'）</div><span class="hh h1">💗</span><span class="hh h2">💕</span><span class="hh h3">✨</span></div>';
h+='<div class="ms">';MSL.filter(function(m){return m<=since+400}).slice(-6).forEach(function(m){var done=m<=since;h+='<span class="msc'+(done?" ok":"")+'">'+(done?"✓ ":"")+m+"天</span>"});h+="</div>"}
else h+='<div class="hero emp"><div style="font-size:40px">💞</div><div style="font-weight:700;margin:6px 0">'+(S.anniv?"修改我们在一起的日子":"设置我们在一起的日子")+'</div><input id="ans" type="date" max="'+iso()+'" value="'+esc(S.anniv||"")+'"><button class="btn" data-h="anset">保存</button></div>';
h+='<button class="btn jbig" data-h="jr">📔 打开恋爱手账（日历 · 日记 · 照片）</button>';
var l=annList().filter(function(a){return!a.base}).map(function(a){return{a:a,dd:annDays(a)}}).sort(function(x,y){var px=x.dd>=0?x.dd:99999-x.dd,py=y.dd>=0?y.dd:99999-y.dd;return px-py});
if(l.length)h+='<div class="sub" style="font-weight:700;margin-top:8px">🎈 我们的纪念日</div>';
l.forEach(function(o){var a=o.a,dd=o.dd,i=a.i,col=ANCL[i%ANCL.length],yrs=a.y&&!isNaN(dd)?(new Date(annOcc(a)+"T00:00:00").getFullYear()-new Date(a.d+"T00:00:00").getFullYear()):0,big=isNaN(dd)?"":dd===0?"🎉":Math.abs(dd),lab=isNaN(dd)?"":dd===0?"就是今天":dd>0?"天后":"天前",sub=esc(a.d)+(a.y?" · 每年"+(yrs>0?" · 第 "+yrs+" 年":""):dd<0?" · 已过去":"");
h+='<div class="acard'+(dd===0?" today":"")+'" style="background:'+col+'"><div class="aem">'+esc(a.e||"💗")+'</div><div style="flex:1;min-width:0"><div class="anm">'+esc(a.n)+'</div><div class="sub" style="margin:1px 0 0">'+sub+'</div><div class="aops"><button class="ch" data-h="ane:'+i+'">✏️ 编辑</button><button class="ch" data-h="anj:'+i+'">📔 手账</button>'+(dd<=0||a.y?'<button class="ch" data-h="anr:'+i+'">📖 回顾</button>':"")+'</div></div><div class="abig">'+big+'<small>'+lab+'</small></div></div>'});
var ed=AF.i>=0&&AF.i!=null,nm=AF.n||"",dt=AF.d||"",em=AF.e||"💗";
h+='<div class="card2"><div class="sub" style="font-weight:700;margin:0 0 6px">'+(ed?"✏️ 编辑纪念日":"＋ 添加纪念日")+'</div><div class="hs emr">';ANEM.forEach(function(e){h+='<button class="ch'+(em==e?" on":"")+'" data-h="anem:'+e+'">'+e+'</button>'});
h+='</div><input id="ann" maxlength="12" placeholder="名称，如：TA 的生日 / 第一次旅行" value="'+esc(nm)+'"><input id="and" type="date" value="'+esc(dt)+'"><div class="row"><button class="ch'+(AF.y?" on":"")+'" data-h="any">每年重复</button>'+(ed?'<button class="ch" data-h="anx">取消</button>':"")+'<button class="btn" data-h="anadd">'+(ed?"保存修改":"添加")+'</button></div><p class="sub" style="margin:4px 0 0">过去的日子会显示「已过去」，未来的显示倒数</p></div>';
ov(h+'<div style="text-align:center"><button class="ch" data-h="hub">返回</button></div>',"ann")}
var JQ="";
function jrFind(){var q=JQ.trim().toLowerCase();if(!q)return"";var L=JRN.filter(function(x){return(x.x||"").toLowerCase().indexOf(q)>=0||(x.d||"").indexOf(q)>=0}).sort(function(a,b){return a.d<b.d?1:-1}),h="";if(!L.length)return'<p class="sub" style="text-align:center">没有找到相关的日记</p>';L.slice(0,20).forEach(function(x){h+='<button class="app" style="width:100%;text-align:left;margin:4px 0" data-h="jrd:'+x.d+'"><b>'+esc(x.e||"📝")+'</b> '+esc(x.d)+" · "+(x.f==uid?"我":esc(pName()))+'<div class="sub" style="margin:0">'+esc((x.x||"").slice(0,40))+"</div></button>"});return h+(L.length>20?'<p class="sub" style="text-align:center">只显示前 20 条</p>':"")}
function jrSaveDraft(){var x=$("jrx");if(x&&JR.d)JR.dr[JR.d]=x.value}
function jrHas(d){return JRN.some(function(x){return x.d==d})}
function jrAnn(d){var md=d.slice(5);return annList().filter(function(a){return a.d==d||a.y&&a.d.slice(5)==md}).map(function(a){return a.n})}
function journal(d){d=d||JR.d||iso();JR.d=d;JR.ym=d.slice(0,7);var y=+JR.ym.slice(0,4),m=+JR.ym.slice(5),first=new Date(y,m-1,1),off=(first.getDay()+6)%7,dim=new Date(y,m,0).getDate(),td=iso();
var h='<b style="font-size:18px">📔 我们的恋爱手账</b><div class="jnav"><button class="ch" data-h="jrm:-1">‹</button><b>'+y+" 年 "+m+' 月</b><button class="ch" data-h="jrm:1">›</button><button class="ch" data-h="jrd:'+td+'">今天</button></div><div class="jcal">';
JWK.forEach(function(w){h+="<i>"+w+"</i>"});for(var i=0;i<off;i++)h+="<span></span>";
for(var q=1;q<=dim;q++){var ds=y+"-"+("0"+m).slice(-2)+"-"+("0"+q).slice(-2),mk="";if(jrHas(ds))mk+="📝";if(ALB.some(function(p){return p.d==ds}))mk+="📷";if(jrAnn(ds).length)mk+="🎈";h+='<button class="jd'+(ds==d?" on":"")+(ds==td?" t":"")+'" data-h="jrd:'+ds+'">'+q+(mk?"<u>"+mk+"</u>":"")+"</button>"}
h+="</div>";
var wd="周"+JWK[(new Date(d+"T00:00:00").getDay()+6)%7],an=jrAnn(d);h+='<input id="jrq" type="search" maxlength="20" placeholder="🔍 搜索日记关键词" value="'+esc(JQ)+'"><div id="jrr">'+jrFind()+'</div>';h+='<div class="jday"><div class="jdt">'+d.slice(5).replace("-","月")+"日 · "+wd+(d==td?" · 今天":"")+"</div>";
an.forEach(function(n){h+='<span class="msc ok">🎈 '+esc(n)+"</span> "});
var es=JRN.filter(function(x){return x.d==d}).sort(function(a,b){return(a.t||0)-(b.t||0)}),mine=null;es.forEach(function(x){if(x.f==uid){mine=x;return}h+='<div class="jen"><b>'+esc(pName())+" "+esc(x.e||"")+"</b><div>"+esc(x.x)+"</div></div>"});
var ph=ALB.filter(function(p){return p.d==d});if(ph.length){h+='<div class="jph">';ph.slice(0,6).forEach(function(p){h+='<img src="'+p.u+'" alt="">'});h+="</div>"}
var cur=JR.dr[d]!=null?JR.dr[d]:(mine?mine.x:""),me=JR.e||(mine&&mine.e)||"😊";h+='<div class="hs emr">';JMOOD.forEach(function(e){h+='<button class="ch'+(me==e?" on":"")+'" data-h="jre:'+e+'">'+e+"</button>"});
h+='</div><textarea id="jrx" maxlength="500" rows="4" placeholder="今天发生了什么？写给自己，也写给 TA 看 💌">'+esc(cur)+'</textarea><div class="row"><button class="btn" data-h="jrs">保存这一天</button><button class="ch" data-h="jrp">📖 生成手账页</button></div></div><div style="text-align:center"><button class="ch" data-h="ann">返回纪念日</button></div><p class="sub" style="text-align:center;margin:6px 0 0">'+(CK?'🔐 手账文字已加密保存':'⚠️ 手账存在共享数据库里，TA 也能看到，未加密（可在设置里开启加密口令）')+'</p>';
ov(h,"jr");if($("jrq"))$("jrq").oninput=function(){JQ=this.value;$("jrr").innerHTML=jrFind()}}
function jrSave(){var x=$("jrx");if(!x||!ref)return;var t=x.value.trim().slice(0,500),id=JR.d+"_"+uid;if(!t){ref.collection("journal").doc(id).delete().catch(jf);JRN=JRN.filter(function(z){return z.id!=id});delete JR.dr[JR.d];toast("已清空这一天");return journal(JR.d)}
var o={f:uid,d:JR.d,x:t,e:JR.e||"😊",t:Date.now()};ref.collection("journal").doc(id).set(o).catch(jf);o.id=id;JRN=JRN.filter(function(z){return z.id!=id}).concat([o]);delete JR.dr[JR.d];MYAC.jr=(MYAC.jr||0)+1;saveLater();snd("done");toast("📝 已写进手账");journal(JR.d)}
function jrPick(){jrSaveDraft();var h='<b style="font-size:18px">📖 生成手账页</b><p class="sub">把一段时间里的照片、日记和小数据，做成一张可以保存的手账</p><div class="apps jrg">';
[["w","📅","本周"],["m","🗓️","本月"],["y","🎊","今年"],["a","💞","在一起以来"]].forEach(function(r){h+='<button class="app" data-h="jrg:'+r[0]+'"><b>'+r[1]+"</b>"+r[2]+"</button>"});
ov(h+'</div><div style="text-align:center"><button class="ch" data-h="jr">返回</button></div>',"jrp")}
function jrRange(k){var t=iso(),d=new Date();if(k=="w")return[dAdd(t,-((d.getDay()+6)%7)),t,"本周手账"];if(k=="m")return[t.slice(0,8)+"01",t,(d.getMonth()+1)+" 月手账"];if(k=="y")return[t.slice(0,4)+"-01-01",t,t.slice(0,4)+" 年手账"];return[S.anniv||dAdd(t,-30),t,"在一起以来"]}
function jrGen(from,to,title){toast("🖊️ 正在做手账页…");var done=function(ph){jrBuild(from,to,title,ph)};var fb=function(){done(ALB.filter(function(p){return p.d>=from&&p.d<=to}))};if(!ref)return done([]);try{ref.collection("album").where("d",">=",from).where("d","<=",to).get().then(function(sn){done(mapDocs(sn))}).catch(fb)}catch(e){fb()}}
function jrWrap(c,t,w){var out=[],l="";for(var i=0;i<t.length;i++){l+=t[i];if(c.measureText(l).width>w){out.push(l.slice(0,-1));l=t[i]}}if(l)out.push(l);return out}
function jrBuild(from,to,title,photos){var ens=JRN.filter(function(x){return x.d>=from&&x.d<=to}).sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:(a.t||0)-(b.t||0)}),days={};ens.forEach(function(x){days[x.d]=1});var led=LED.filter(function(x){return x.d>=from&&x.d<=to}),sp=0;led.forEach(function(x){if(x.ty=="out")sp+=+x.amt||0});var nl=LET.filter(function(l){var d=iso(new Date(l.t||0));return d>=from&&d<=to}).length,st=[[Object.keys(days).length,"写日记的天数"],[photos.length,"张照片"],[nl,"封信"]];
var imgs=photos.slice(-6),loaded=[],pend=imgs.length;
function go(){var W=600,sh=ens.slice(-8),cv=document.createElement("canvas"),c=cv.getContext("2d");c.font="17px sans-serif";var rows=sh.map(function(x){return{x:x,L:jrWrap(c,(x.d.slice(5).replace("-","/"))+" "+(x.f==uid?"我":pName())+"："+x.x,W-110).slice(0,3)}});var dh=rows.reduce(function(s,r){return s+r.L.length*26+14},0),ph=loaded.length?Math.ceil(loaded.length/2)*236+30:0,H=262+ph+(dh?dh+60:70)+70;cv.width=W;cv.height=H;
c.fillStyle="#fff8ea";c.fillRect(0,0,W,H);c.strokeStyle="rgba(214,180,130,.28)";c.lineWidth=1;for(var y=40;y<H;y+=30){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}c.strokeStyle="rgba(255,138,160,.4)";c.beginPath();c.moveTo(56,0);c.lineTo(56,H);c.stroke();
c.fillStyle="rgba(255,150,170,.55)";c.save();c.translate(W/2,18);c.rotate(-.04);c.fillRect(-90,-14,180,30);c.restore();c.fillStyle="rgba(255,220,130,.6)";c.save();c.translate(60,22);c.rotate(.5);c.fillRect(-40,-12,80,24);c.restore();
c.textAlign="center";c.fillStyle="#6b3f3a";c.font="bold 32px sans-serif";c.fillText(title,W/2,92);c.font="16px sans-serif";c.fillStyle="#9a7a70";c.fillText(from+"  →  "+to,W/2,122);c.font="22px serif";c.fillText("💗 ✨ 💕",W/2,152);
var sx=W/2-190;st.forEach(function(s,i){var cx=sx+i*190,cy=218;c.fillStyle=["#ffe1e8","#e1f0ff","#fff1c9"][i];c.beginPath();c.arc(cx,cy,48,0,7);c.fill();c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=3;c.setLineDash([5,4]);c.beginPath();c.arc(cx,cy,43,0,7);c.stroke();c.setLineDash([]);c.fillStyle="#c8506a";c.font="bold 30px sans-serif";c.fillText(String(s[0]),cx,cy+4);c.fillStyle="#7a5a52";c.font="12px sans-serif";c.fillText(s[1],cx,cy+24)});
var y0=296;loaded.forEach(function(im,i){var px=70+(i%2)*260+((i%2)?20:0),py=y0+Math.floor(i/2)*236;c.save();c.translate(px+110,py+104);c.rotate(((i*37)%7-3)*.018);c.shadowColor="rgba(80,50,30,.28)";c.shadowBlur=10;c.shadowOffsetY=3;c.fillStyle="#fff";c.fillRect(-110,-104,220,208);c.shadowColor="transparent";var s=Math.max(196/im.width,162/im.height),w=im.width*s,h=im.height*s;c.beginPath();c.rect(-98,-94,196,162);c.clip();c.drawImage(im,-w/2,-94+81-h/2,w,h);c.restore();c.save();c.translate(px+110,py+104);c.rotate(((i*37)%7-3)*.018);c.fillStyle="#7a5a52";c.font="13px sans-serif";c.textAlign="center";c.fillText(String(imgs[i].c||"").slice(0,14),0,90);c.restore();c.fillStyle="rgba(255,150,170,.6)";c.save();c.translate(px+110,py+4);c.rotate(.1*(i%2?-1:1));c.fillRect(-26,-8,52,16);c.restore()});
var dy=y0+ph;c.textAlign="left";c.fillStyle="#6b3f3a";c.font="bold 20px sans-serif";c.fillText("📝 我们写下的话",70,dy+10);
if(!rows.length){c.fillStyle="#9a7a70";c.font="16px sans-serif";c.fillText("这段时间还没有日记，去手账里写下第一篇吧",70,dy+46)}else{var ty=dy+44;c.font="17px sans-serif";rows.forEach(function(r){c.fillStyle=r.x.f==uid?"#6b3f3a":"#c8506a";r.L.forEach(function(l,li){c.fillText(l,70,ty);ty+=26});ty+=14})}
c.textAlign="center";c.fillStyle="#b99a8a";c.font="13px sans-serif";c.fillText("茉温 · 恋爱手账 · "+iso(),W/2,H-30);
JR.pg={cv:cv,title:title};var u=cv.toDataURL("image/jpeg",.82);ov('<b style="font-size:18px">📖 '+esc(title)+'</b><div class="jpg"><img src="'+u+'" alt="手账页"></div><div class="row" style="justify-content:center"><button class="btn" data-h="jrdl">💾 保存到手机</button><button class="btn" data-h="jral">📸 存到相册</button></div><div style="text-align:center;margin-top:6px"><button class="ch" data-h="jr">返回手账</button></div>',"jrpage");snd("done")}
if(!pend)go();else imgs.forEach(function(p){var im=new Image();im.onload=function(){loaded.push(im);if(--pend==0)go()};im.onerror=function(){pend--;if(!pend)go()};im.src=p.u})}
function jrDl(){var pg=JR.pg;if(!pg)return;pg.cv.toBlob(function(b){claude.use("downloads").then(function(d){if(!d)return toast("当前环境不能下载文件");d.save({filename:"恋爱手账-"+iso()+".jpg",data:b,type:"image/jpeg"}).then(function(){toast("已保存")}).catch(function(){toast("没有保存")})})},"image/jpeg",.9)}
function jrAlb(){var pg=JR.pg;if(!pg||!ref)return;var cv=pg.cv,w=cv.width,q=.7,u,tmp=document.createElement("canvas");function mk(sw){tmp.width=sw;tmp.height=Math.round(cv.height*sw/cv.width);tmp.getContext("2d").drawImage(cv,0,0,tmp.width,tmp.height)}mk(480);u=tmp.toDataURL("image/jpeg",q);while(u.length>118000&&q>.3){q-=.08;u=tmp.toDataURL("image/jpeg",q)}if(u.length>118000){mk(360);u=tmp.toDataURL("image/jpeg",.5)}ref.collection("album").add({f:uid,u:u,c:String(pg.title).slice(0,20),d:iso(),t:Date.now()}).then(function(){toast("📸 已存进相册（TA 也能看到）")}).catch(function(){toast("保存失败，稍后再试")})}
function jrAct(k,a){
if(k=="jr"){jrSaveDraft();journal(a||undefined);return 1}
if(k=="jrm"){jrSaveDraft();var d=new Date(JR.ym+"-01T00:00:00");d.setMonth(d.getMonth()+(+a));var nd=iso(d);journal(nd);return 1}
if(k=="jrd"){jrSaveDraft();journal(a);return 1}
if(k=="jre"){jrSaveDraft();JR.e=a;journal(JR.d);return 1}
if(k=="jrs"){jrSave();return 1}
if(k=="jrp"){jrPick();return 1}
if(k=="jrg"){var r=jrRange(a);jrGen(r[0],r[1],r[2]);return 1}
if(k=="jrdl"){jrDl();return 1}if(k=="jral"){jrAlb();return 1}
if(k=="anedit"){AF.eb=1;ann();return 1}
if(k=="anset"){var an0=$("ans").value;if(!an0)return toast("请选择日期"),1;S.anniv=an0;AF.eb=0;ref.update({anniv:an0}).catch(jf);ann();return 1}
if(k=="anem"){annKeep();AF.e=a;ann();return 1}
if(k=="any"){annKeep();AF.y=AF.y?0:1;ann();return 1}
if(k=="ane"){var o=(S.an||[])[+a];if(!o)return 1;AF={y:o.y?1:0,i:+a,n:o.n,d:o.d,e:o.e||"💗"};ann();return 1}
if(k=="anx"){AF={y:1};ann();return 1}
if(k=="anadd"){var nm=$("ann").value.trim().slice(0,12),dt=$("and").value;if(!nm||!dt)return toast("请填写名称和日期"),1;var it={n:nm,d:dt,y:AF.y?1:0,e:AF.e||"💗"};S.an=S.an||[];if(AF.i>=0&&AF.i!=null&&S.an[AF.i])S.an[AF.i]=it;else S.an=S.an.concat([it]).slice(0,30);ref.update({an:S.an}).catch(jf);AF={y:1};ann();snd("done");return 1}
if(k=="andel"){(S.an||[]).splice(+a,1);ref.update({an:S.an}).catch(jf);AF={y:1};ann();return 1}
if(k=="anj"){var o2=(S.an||[])[+a];if(!o2)return 1;journal(o2.y?annOcc(o2):o2.d);return 1}
if(k=="anr"){var o3=(S.an||[])[+a];if(!o3)return 1;var to,fr,t3=iso();if(o3.y){to=annOcc(o3);fr=dAdd((function(){var d=new Date(to+"T00:00:00");d.setFullYear(d.getFullYear()-1);return iso(d)})(),1);var yy=new Date(to+"T00:00:00").getFullYear()-new Date(o3.d+"T00:00:00").getFullYear();if(yy<=0)fr=o3.d;jrGen(fr,to,o3.n+(yy>0?" · 第 "+yy+" 年":""))}else{if(o3.d>t3){toast("还没到这一天哦");return 1}jrGen(o3.d,t3,"自「"+o3.n+"」以来")}return 1}
return 0}
function jf(e){toast("保存失败："+(e&&e.code||"无权限"))}
