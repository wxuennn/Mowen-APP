/* ===== Weekly recap ===== */
var MYWK={w:"",c:{},dy:{}},PWK=null;
function wkKey(){var d=new Date(),k=(d.getDay()+6)%7;return iso(new Date(d.getFullYear(),d.getMonth(),d.getDate()-k))}
function wkEnsure(){var k=wkKey();if(MYWK.w!=k)MYWK={w:k,c:{},dy:{}};if(!MYWK.c)MYWK.c={};if(!MYWK.dy)MYWK.dy={};MYWK.dy[iso()]=1}
function wkStats(){var k=wkKey(),pw=PWK&&PWK.w==k?PWK:{c:{},dy:{}},me=MYWK.w==k?MYWK:{c:{},dy:{}},sp=0,lt=0,ph=0;var wend=iso(new Date(new Date(k+"T00:00:00").getTime()+6*864e5));LED.forEach(function(e){if(e.ty!="in"&&e.sh&&e.d>=k&&e.d<=wend)sp+=e.a});LET.forEach(function(l){if(l.t>=new Date(k+"T00:00:00").getTime())lt++});ALB.forEach(function(p){if(p.d>=k)ph++});
var g=function(o,x){return(o.c&&o.c[x])||0},goal=g(me,"kind")+g(pw,"kind")+g(me,"duo")+g(pw,"duo")+lt+ph;return{me:me,pw:pw,sp:sp,lt:lt,ph:ph,goal:goal,g:g,k:k}}
function weekly(){var st=wkStats(),k=st.k,e=new Date(new Date(k+"T00:00:00").getTime()+6*864e5),g=st.g,tn=pName(),goalN=10,cl=MYAC.wkc==k,rows=[["game","🎮","小游戏"],["duo","💞","双人项目"],["harvest","🌾","收获"],["job","🛎","打工"],["fish","🎣","钓鱼"],["kind","🤗","亲密互动"],["letter","💌","写信"]];
var duo=g(st.me,"duo")+g(st.pw,"duo"),tot=0;rows.forEach(function(r){tot+=g(st.me,r[0])+g(st.pw,r[0])});
var line=duo>0?"这周你们一起玩了 "+duo+" 次双人项目":"这周还没一起玩过双人项目，去试试吧";if(st.lt)line+="，写了 "+st.lt+" 封信";if(st.ph)line+="，存了 "+st.ph+" 张照片";line+="。";
var h='<b style="font-size:18px">📖 每周回顾</b><div class="hero wk"><div class="hsub">'+k.slice(5).replace("-","/")+" – "+iso(e).slice(5).replace("-","/")+'</div><div class="hnum" style="font-size:30px">这周的我们</div><div class="hsub" style="margin-top:6px">'+line+"</div></div>";
h+='<div class="card2" style="font-weight:600"><div class="wkh"><span></span><b>我</b><b>'+esc(tn)+"</b></div>";
rows.forEach(function(r){var a=g(st.me,r[0]),b=g(st.pw,r[0]),m=Math.max(1,a,b);h+='<div class="wkr"><span>'+r[1]+" "+r[2]+'</span><div class="wkb"><i style="width:'+Math.round(a/m*100)+'%"></i></div><b>'+a+'</b><div class="wkb t"><i style="width:'+Math.round(b/m*100)+'%"></i></div><b>'+b+"</b></div>"});
var da=Object.keys(st.me.dy||{}).length,db2=Object.keys(st.pw.dy||{}).length;h+='<div class="wkr"><span>📆 活跃天数</span><div class="wkb"><i style="width:'+Math.round(da/7*100)+'%"></i></div><b>'+da+'</b><div class="wkb t"><i style="width:'+Math.round(db2/7*100)+'%"></i></div><b>'+db2+"</b></div></div>";
h+='<div class="wk3"><div><b>'+money(st.sp)+"</b><span>一起花了</span></div><div><b>"+st.lt+"</b><span>封信</span></div><div><b>"+st.ph+"</b><span>张照片</span></div></div>";
h+='<div class="card2">💗 本周心动目标：亲密互动、双人项目、写信、照片加起来 '+goalN+" 次<div class=\"barbg\"><div style=\"width:"+Math.min(100,Math.round(st.goal/goalN*100))+'%"></div></div><div class="sub" style="margin:6px 0 0">'+Math.min(st.goal,goalN)+"/"+goalN+(cl?" · 本周奖励已领取 ✅":"")+"</div>"+(!cl&&st.goal>=goalN?'<div style="text-align:center;margin-top:8px"><button class="btn" data-h="wkc">领取 +50🪙 亲密值 +5</button></div>':"")+"</div>";
ov(h+'<div style="text-align:center"><button class="ch" data-h="hub">返回</button></div>',"weekly")}
