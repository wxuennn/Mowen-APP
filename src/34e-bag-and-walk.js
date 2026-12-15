/* ---- Bag (what we have) + walk-to buttons + pet food stock ----
   Pet food is bought in the pet supply shop and kept in S.pfs (shared by the couple, keys like "cat0").
   The bag shows coins, pet hunger and food stock, warehouse goods and orders, and every row that needs
   something has a button that walks the character to the right place. */
function pfs(){S.pfs=S.pfs||{};return S.pfs}
function pfsStarter(){S.pfs={};S.pets.forEach(function(p){S.pfs[p.t+"0"]=(S.pfs[p.t+"0"]||0)+3});setTimeout(function(){save(["pet"]);toast("🎁 送你们一些起步粮食，以后要去宠物用品店买")},600)}
function pfCount(t){var n=0;for(var i=0;i<3;i++)n+=pfs()[t+i]||0;return n}
Object.defineProperty(SHM.petshop,"it",{configurable:true,get:function(){petFix();var seen={},out=[];S.pets.forEach(function(p){if(seen[p.t])return;seen[p.t]=1;var F=PF2[p.t]||PF2.cat,nm=S.pets.filter(function(q){return q.t==p.t}).map(function(q){return q.n}).join("、");F.forEach(function(f,i){out.push({n:f[1]+" · "+(PTY[p.t]||PTY.cat).e+nm,e:f[0],cost:PFP[i],pf:p.t+i})})});if(!out.length)out.push({n:"先领养一只小伙伴吧",e:"🐾",cost:0,pf:"none"});return out},set:function(){}});
function goTo(x,y,a,label){if(G)return;closeOv();if(sc!="w"){setScene("w");P.x=450;P.y=470}tgt={x:x,y:y,a:a||null};camFree=null;toast("🚶 "+(label||"走过去…"))}
function goShop(id){var h=SHM[id];if(h)goTo(h.x,h.y+70,"s:"+id,"去"+h.e+h.n)}
function petNeedFood(){petFix();return S.pets.filter(function(p){return hunger(p)<.4&&pfCount(p.t)==0})}
function bagUI(){petFix();var h='<b style="font-size:18px">🎒 我们的背包</b><p class="sub">💰 '+S.coins+' 金币 · 💗 '+(window.MYSW||0)+' 亲密值 · Lv.'+LVL()+'</p>';
h+='<div class="sub" style="font-weight:700;margin:8px 0 2px">🐾 宠物和粮食</div>';
if(!S.pets.length)h+='<div class="card2">还没有小伙伴，去宠物屋领养一只吧 <button class="ch" data-bg="adopt">去宠物屋</button></div>';
S.pets.forEach(function(p,i){var T=PTY[p.t]||PTY.cat,F=PF2[p.t]||PF2.cat,hg=hunger(p),n=pfCount(p.t);h+='<div class="card2" style="padding:8px 10px"><b>'+T.e+" "+esc(p.n)+'</b> <span class="sub">饱腹 '+Math.round(hg*100)+'%'+(hg<.4?" ⚠️ 饿了":"")+'</span><div class="barbg"><div style="width:'+Math.round(hg*100)+'%"></div></div><div style="margin:4px 0">'+F.map(function(f,k){return'<span style="margin-right:10px">'+f[0]+" × <b>"+(pfs()[p.t+k]||0)+"</b></span>"}).join("")+'</div><div class="row" style="justify-content:flex-start"><button class="ch" data-bg="feed:'+i+'">🍽️ 去喂它</button><button class="'+(n?"ch":"btn")+'" data-bg="shop:petshop">🛒 '+(n?"补货":"没粮了，去买")+"</button></div></div>"});
var wc=whCnt(),cap=whCap(),goods=Object.keys(MYWH||{}).filter(function(k){return MYWH[k]>0});h+='<div class="sub" style="font-weight:700;margin:10px 0 2px">📦 仓库 '+wc+"/"+cap+'</div><div class="card2" style="padding:8px 10px">'+(goods.length?goods.map(function(k){var it=ITM(k);return'<span style="margin-right:10px">'+(it?it.e:"?")+" × <b>"+MYWH[k]+"</b></span>"}).join(""):'<span class="sub">仓库是空的</span>');
var rd=0;try{for(var i=0;i<3;i++){var o=MYOD&&MYOD.l[i];if(o&&ordHave(o))rd++}}catch(e){}h+='<div style="margin-top:6px">'+(rd?"✅ 有 "+rd+" 张订单可以交货 ":"")+'<button class="ch" data-bg="dock">🚢 去码头</button></div></div>';
h+='<div class="sub" style="font-weight:700;margin:10px 0 2px">🧭 快速前往</div><div class="gr">'+[["door","🏡 回家"],["farm","🌾 农田"],["shop:resto","🍽️ 约会餐厅"],["shop:petshop","🐾 宠物用品店"],["shop:cafe","☕ 打工街"],["shop:cinema","🎬 电影院"]].map(function(q){return'<button class="ch" data-bg="'+q[0]+'">'+q[1]+"</button>"}).join("")+"</div>";
h+='<div style="text-align:center;margin-top:8px"><button class="ch" id="x">关闭</button></div>';ov(h,"bag");
[].forEach.call($("box").querySelectorAll("[data-bg]"),function(b){b.onclick=function(){var a=b.dataset.bg.split(":");if(a[0]=="shop")return goShop(a[1]);if(a[0]=="dock")return goTo(DOCK.x,DOCK.y,"dock","去码头 🚢");if(a[0]=="door"){closeOv();if(sc=="w")return goTo(DOOR.x,DOOR.y,"door","回家 🏡");return}if(a[0]=="farm"){var q=plotPos(0);return goTo(q.x,q.y+36,"p0","去农田 🌾")}if(a[0]=="feed"){PVI=+a[1];return pet()}if(a[0]=="adopt")return goShop("pet")}})}
function bgBadge(){var el=$("bgb");if(!el)return;var n=petNeedFood().length,s=el.querySelector(".bdg");if(!n){if(s)s.remove();return}if(!s){s=document.createElement("s");s.className="bdg";el.appendChild(s)}s.textContent="!"}
(function(){var b=$("bgb");if(b)b.onclick=bagUI;setInterval(bgBadge,1500)})();
