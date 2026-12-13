/* ---- Warehouse + dock orders ----
   Harvest goes into a limited warehouse (MYWH). The only way to turn crops into coins is to fill
   shipping orders: NPC cargo ships moor at the dock (3 berths), load the goods and sail away. */
var MYWH={},MYOD=null,SA=[{ph:"moor",t:0},{ph:"moor",t:0},{ph:"moor",t:0}],BERTH=[[880,1300],[880,1410],[880,1520]],
OSH=[{n:"海风号",c:"#ff8fa3",cp:"小海"},{n:"白鸥号",c:"#6fb7e9",cp:"阿鸥"},{n:"珍珠号",c:"#b79af0",cp:"珍珠姐"},{n:"朝阳号",c:"#ffb347",cp:"老张"},{n:"星河号",c:"#58c9a6",cp:"星星"},{n:"椰风号",c:"#e58f6a",cp:"阿椰"}],
whTab="o",whQ={},whDel=null;
var PRD={coffee:{n:"美式咖啡",e:"☕",sell:11,lv:1},latte:{n:"拿铁",e:"🥛",sell:27,lv:2},bouquet:{n:"花束",e:"💐",sell:19,lv:1},arrange:{n:"插花",e:"🌷",sell:44,lv:3},bread:{n:"面包",e:"🥐",sell:15,lv:1},cake:{n:"蛋糕",e:"🎂",sell:41,lv:2},icecream:{n:"冰淇淋",e:"🍦",sell:27,lv:2},onigiri:{n:"饭团",e:"🍙",sell:12,lv:1},bento:{n:"便当",e:"🍱",sell:34,lv:3},boba:{n:"珍珠奶茶",e:"🧋",sell:20,lv:2},fruittea:{n:"水果茶",e:"🍹",sell:38,lv:3},noodles:{n:"拉面",e:"🍜",sell:23,lv:2},dumpling:{n:"水饺",e:"🥟",sell:50,lv:3},fish:{n:"鲜鱼",e:"🐟",sell:12,lv:1},chocbar:{n:"手工巧克力",e:"🍫",sell:14,lv:1},truffle:{n:"松露巧克力",e:"🍬",sell:30,lv:2},fondue:{n:"巧克力火锅",e:"🫕",sell:50,lv:3}};
function canMake(k){var ok=0;try{SH.forEach(function(h){(h.it||[]).forEach(function(it){if(it.pr==k)ok=1})});if(k=="fish")ok=1}catch(e){}return ok}
function ITM(k){return CR[k]||PRD[k]||{n:k,e:"📦",sell:5,lv:99}}
function whCap(){return 20+6*(LVL()-1)}
function whCnt(){var n=0;for(var k in MYWH)n+=MYWH[k]||0;return n}
function whAdd(k,n){var f=whCap()-whCnt();n=Math.min(n,f);if(n<=0)return 0;MYWH[k]=(MYWH[k]||0)+n;return n}
function mix32(a){a=Math.imul(a^a>>>15,2246822507);a=Math.imul(a^a>>>13,3266489909);return((a^a>>>16)>>>0)/4294967296}
function ordRand(cnt,slot,i){return mix32(hash((uid||"x")+":"+cnt+":"+slot+":"+i)+Math.imul(i+1,40503))}
function ordGen(slot){if(!MYOD)MYOD={n:0,l:[null,null,null],rf:[0,0,0]};var cnt=MYOD.n++,lv=LVL(),ks=Object.keys(CR).concat(Object.keys(PRD),Object.keys(PRD)).filter(function(k){return ITM(k).lv<=lv&&(CR[k]||canMake(k))}),r=function(i){return ordRand(cnt,slot,i)},
nk=Math.min(new Set(ks).size,1+Math.floor(r(0)*Math.min(3,1+lv/2))),want={},tot=0,used=MYOD.l.map(function(o){return o?o.sh:-1}),sh=Math.floor(r(1)*OSH.length),g=0,cap=Math.max(6,Math.floor(whCap()*.6));
while(used.indexOf(sh)>=0&&g++<8)sh=(sh+1)%OSH.length;
for(var j=0;j<nk;j++){var ix=Math.floor(r(10+j)*ks.length),k=ks[ix];ks=ks.filter(function(z){return z!=k});var tv=(45+r(20+j)*70)*(1+lv*.18)/nk,q=Math.max(2,Math.round(tv/ITM(k).sell));q=Math.min(q,Math.max(2,Math.floor(cap/nk)));want[k]=q;tot+=ITM(k).sell*q}
var rush=r(40)<.15,pay=Math.round(tot*(1.3+r(41)*.25)*(rush?1.5:1));var usedT=MYOD.l.map(function(o){return o?(o.ty!=null?o.ty:o.sh):-1}),ty=Math.floor(r(50)*6),g2=0;while(usedT.indexOf(ty)>=0&&g2++<8)ty=(ty+1)%6;MYOD.l[slot]={id:cnt,sh:sh,ty:ty,hc:Math.floor(r(51)*12),sd:Math.floor(r(52)*1e6)+1,want:want,pay:pay,rush:rush?1:0};return MYOD.l[slot]}
function ordEnsure(){if(!MYOD)MYOD={n:0,l:[null,null,null],rf:[0,0,0]};var ch=0;for(var i=0;i<3;i++)if(!MYOD.l[i]&&SA[i].ph!="load"&&SA[i].ph!="out"){ordGen(i);SA[i]={ph:"in",t:performance.now()};ch=1}if(ch&&ref)save(["od"])}
function ordHave(o){for(var k in o.want)if((MYWH[k]||0)<o.want[k])return false;return true}
function wantTxt(o){var s="";for(var k in o.want)s+=ITM(k).e+"×"+o.want[k]+" ";return s.trim()}
function pity(){if(S.coins>=5||whCnt()>0||S.plots.some(function(p){return p.c}))return false;S.coins+=10;save(["coins"]);toast("🐦 小鸟衔来 10🪙 种子钱");return true}
function srcOf(k){if(CR[k])return{l:"🌾 去农田种",f:1};var h=SH.filter(function(x){return x.it&&x.it.some(function(i){return i.pr==k})})[0];return h?{l:h.e+" 去"+h.n+"做",s:h.id}:{l:"去看看",f:1}}
function srcGo(k){var q=srcOf(k);closeOv();if(q.s)return goShop(q.s);var p0=plotPos(0);goTo(p0.x,p0.y+36,"p0","去农田 🌾")}
function whUI(tab){if(tab)whTab=tab;ordEnsure();pity();var cap=whCap(),cn=whCnt(),h='<b style="font-size:18px">🚢 码头</b><div class="row" style="justify-content:center;margin:8px 0"><button class="ch'+(whTab=="o"?" on":"")+'" data-wo="tab:o">📋 货单</button><button class="ch'+(whTab=="w"?" on":"")+'" data-wo="tab:w">📦 仓库 '+cn+"/"+cap+"</button></div>";
if(whTab=="o"){h+='<p class="sub">仓库和货单是你们两个人共用的：谁种的、谁做的都放进同一个仓库，谁凑齐了谁就可以发船，赚的金币也是一起的。</p>';for(var i=0;i<3;i++){var o=MYOD.l[i],a=SA[i].ph;if(!o){h+='<div class="card2">⏳ 新的货船正在赶来…</div>';continue}var s=OSH[o.sh],ok=ordHave(o),mv=a!="moor",w="",nd="";for(var k in o.want){var hv=MYWH[k]||0;w+='<span style="margin-right:8px;color:'+(hv>=o.want[k]?"#3a9a5a":"#c0503a")+'">'+ITM(k).e+" "+hv+"/"+o.want[k]+"</span>";if(hv<o.want[k])nd+='<button class="ch" data-wo="gt:'+k+'">'+ITM(k).e+" 还差 "+(o.want[k]-hv)+" · "+srcOf(k).l+"</button> "}
h+='<div class="card2"><b style="color:'+s.c+'">⛵ '+s.n+"</b> <small>船长"+s.cp+"</small>"+(o.rush?' <b style="color:#e0663a">⭐加急 ×1.5</b>':"")+"<br>"+w+(nd?'<div class="row hs" style="justify-content:flex-start;margin:6px 0 2px"><small style="color:#8a6a5a">还缺的货，点按钮自动带你去：</small></div><div style="display:flex;flex-wrap:wrap;gap:6px">'+nd+"</div>":"")+'<br><b>报酬 '+o.pay+'🪙</b> <button class="btn" data-wo="go:'+i+'"'+(ok&&!mv?"":" disabled")+">"+(mv?"航行中…":ok?"装货发船":"货不够")+'</button> <button class="ch" data-wo="rf:'+i+'"'+(mv||Date.now()<(MYOD.rf[i]||0)?" disabled":"")+">换一单</button></div>"}}
else{var nx=cap+6;h+='<div style="background:rgba(0,0,0,.08);border-radius:8px;height:10px;overflow:hidden;margin:6px 0"><div style="height:100%;width:'+Math.min(100,cn/cap*100)+"%;background:"+(cn>=cap?"#e0663a":"#7ac18a")+'"></div></div><p class="sub">仓库容量 '+cn+"/"+cap+"　升到 Lv."+(LVL()+1)+" 容量 +6（→"+nx+"）</p>";var ks=Object.keys(MYWH).filter(function(k){return MYWH[k]>0});if(!ks.length)h+='<div class="card2">仓库是空的，去种点什么吧 🌱</div>';ks.forEach(function(k){var q=Math.max(1,Math.min(whQ[k]||1,MYWH[k])),c=ITM(k);h+='<div class="card2">'+c.e+" <b>"+c.n+"</b> ×"+MYWH[k]+' <small>（约 '+c.sell*MYWH[k]+'🪙）</small><br><button class="ch" data-wo="dq:'+k+':-1">－</button> <b>'+q+'</b> <button class="ch" data-wo="dq:'+k+':1">＋</button> <button class="ch" data-wo="dq:'+k+':10">+10</button> <button class="ch" data-wo="dq:'+k+':all">全部</button> <button class="ch" data-wo="dd:'+k+'">'+(whDel==k?"再点一次确认丢弃":"🗑️ 丢弃")+"</button></div>"});h+='<p class="sub">丢掉的货不会换成金币，也找不回来。</p>'}
ov(h,"wh")}
function woAct(v){var p=v.split(":"),a=p[0],i,o;if(a=="tab")return whUI(p[1]);
if(a=="gt")return srcGo(p[1]);
if(a=="dq"){var k=p[1],cur=whQ[k]||1;whQ[k]=p[2]=="all"?MYWH[k]:Math.max(1,Math.min(MYWH[k],cur+(+p[2])));whDel=null;return whUI()}
if(a=="dd"){var k2=p[1];if(whDel!=k2){whDel=k2;setTimeout(function(){if(whDel==k2){whDel=null;if(ovMode=="wh")whUI()}},4000);return whUI()}var q=Math.max(1,Math.min(whQ[k2]||1,MYWH[k2]||0));MYWH[k2]-=q;if(MYWH[k2]<=0)delete MYWH[k2];whQ[k2]=1;whDel=null;save(["wh"]);snd("ok");toast("已丢弃 "+ITM(k2).e+"×"+q);return whUI()}
i=+p[1];o=MYOD&&MYOD.l[i];if(!o||SA[i].ph!="moor")return;
if(a=="rf"){if(Date.now()<(MYOD.rf[i]||0))return;MYOD.rf[i]=Date.now()+18e4;MYOD.l[i]=null;SA[i]={ph:"out",t:performance.now(),turn:1};save(["od"]);snd("pop");return whUI()}
if(a=="go"){if(!ordHave(o))return toast("货还不够哦");var ic=[];for(var k3 in o.want){MYWH[k3]-=o.want[k3];if(MYWH[k3]<=0)delete MYWH[k3];for(var j=0;j<Math.min(3,o.want[k3]);j++)ic.push(ITM(k3).e)}
S.coins+=o.pay;addXP(Math.max(3,Math.round(o.pay/8)));qc("ord");questHit();MYOD.l[i]=null;SA[i]={ph:"load",t:performance.now(),ic:ic.slice(0,8),pay:o.pay,sh:o.sh,ty:o.ty,hc:o.hc,sd:o.sd};save(["coins","wh","od","xp","q"]);snd("coin");closeOv();toast("🚢 "+OSH[o.sh].n+" 装货中…")}}
/* ---- ship animation (called from the world pass) ---- */
function ease(u){return u<0?0:u>1?1:u*u*(3-2*u)}
function shipDraw(c,x,y,col,t,sx,moving){c.save();c.translate(x,y+Math.sin(t*1.6+x*.01)*2.2);c.rotate(Math.sin(t*1.2+x*.01)*.025);c.scale(sx*1.3,1.3);
if(moving){c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=2;for(var q=0;q<3;q++){c.beginPath();c.moveTo(-50-q*12,16+q*3);c.quadraticCurveTo(-74-q*14,14+q*3,-100-q*14,18+q*3);c.stroke()}}
poly(c,[[-62,0],[62,0],[48,26],[-46,26]],"#7a4f33");poly(c,[[-62,0],[62,0],[58,8],[-58,8]],col);rr(c,-18,-26,40,26,5,"#fff7ea");rr(c,-12,-20,10,10,2,"#9bd0ea");rr(c,4,-20,10,10,2,"#9bd0ea");rr(c,-22,-32,48,8,4,col);rr(c,38,-30,5,30,2,"#6b4a32");poly(c,[[43,-30],[43,-14],[62,-22+Math.sin(t*5)*2]],col);c.font="16px serif";c.textAlign="center";c.fillText("🧑‍✈️",-40,-4);c.restore()}
function shipsDraw(c,t){if(!MYOD||sc!="w")return;var now=performance.now();for(var i=0;i<3;i++){var a=SA[i],b=BERTH[i],el=(now-a.t)/1000,x=b[0],sx=-1,mv=0,o=MYOD.l[i],col=(o?OSH[o.sh]:OSH[a.sh||0]).c;
if(a.ph=="in"){var u=Math.min(1,el/4.5);x=b[0]+(1-ease(u))*760;mv=u<.97;if(u>=1){a.ph="moor";a.t=now;snd("ping")}}
else if(a.ph=="load"){if(el>2.4){a.ph="out";a.t=now;continue}}
else if(a.ph=="out"){if(el<1.1){var f=-Math.cos(Math.PI*el/1.1);sx=(f<0?-1:1)*Math.max(.3,Math.abs(f))}else{var u2=Math.min(1,(el-1.1)/4.5);sx=1;x=b[0]+u2*u2*900;mv=1;if(u2>=1){SA[i]={ph:"moor",t:now};ordEnsure();continue}}}
if(a.ph=="out"&&!o&&el<1.1)col=OSH[a.sh||0].c;
var vv=o||a;shipDraw(c,x,b[1],shCol(vv),t,sx,mv,o?o.sh:(a.sh||0),vv.ty,vv.sd);
if(a.ph=="moor"&&o){var s2=wantTxt(o);c.save();c.font="bold 13px sans-serif";var w=c.measureText(s2).width+16,by=b[1]-86+Math.sin(t*2+i)*2;rr(c,x-w/2,by,w,22,11,"rgba(255,255,255,.92)");c.fillStyle="#6b4a32";c.textAlign="center";c.fillText(s2,x,by+15);c.restore()}
if(a.ph=="load"){var n=a.ic.length;for(var j=0;j<n;j++){var u3=(el-j*.2)/.8;if(u3<=0||u3>=1)continue;var sx0=782,sy0=b[1]-14,ex=b[0]-8,ey=b[1]-44;c.font="18px serif";c.textAlign="center";c.fillText(a.ic[j],sx0+(ex-sx0)*u3,sy0+(ey-sy0)*u3-Math.sin(u3*Math.PI)*36)}
if(el>1.2&&!a.pp){a.pp=1;pop("+"+a.pay+"🪙",(b[0]-cam.x)*Z,(b[1]-95-cam.y)*Z)}}}}
ordEnsure();

/* tapping a moored ship opens its order; dock button shows ready orders */
function shipTap(w){if(!MYOD)return false;for(var i=0;i<3;i++){var o=MYOD.l[i];if(o&&SA[i].ph=="moor"&&Math.abs(w.x-BERTH[i][0])<100&&Math.abs(w.y-(BERTH[i][1]-20))<60){whUI("o");return true}}return false}
function whBadge(){var el=$("whb");if(!el||!MYOD)return;var n=0;for(var i=0;i<3;i++){var o=MYOD.l[i];if(o&&ordHave(o))n++}var full=whCnt()>=whCap(),t=n?String(n):full?"!":"",s=el.querySelector(".bdg");if(!t){if(s)s.remove();return}if(!s){s=document.createElement("s");s.className="bdg";el.appendChild(s)}s.textContent=t}
if($("whb")){$("whb").onclick=function(){whUI("w")};setInterval(whBadge,1500)}
