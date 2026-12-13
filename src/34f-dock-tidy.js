/* ---- Dock tidy-up: warehouse lives in the bag, orders live in Daily, and the dock can be folded away. ---- */
(function(){
var wb=$("whb");if(wb)wb.style.display="none";
var dock=$("dock");if(!dock)return;
/* fold toggle */
var tg=document.createElement("button");tg.id="dkt";tg.className="dkt";tg.setAttribute("aria-label","收起或展开按钮");dock.insertBefore(tg,dock.firstChild);
var folded=false;try{folded=localStorage.getItem("kdk")=="1"}catch(e){}
function apply(){dock.classList.toggle("fold",folded);tg.textContent=folded?"◂ 展开":"收起 ▸"}
tg.onclick=function(e){e.stopPropagation();folded=!folded;try{localStorage.setItem("kdk",folded?"1":"0")}catch(x){}apply()};apply();
/* orders ready count (for badges) */
window.ordReady=function(){var n=0;try{for(var i=0;i<3;i++){var o=MYOD&&MYOD.l[i];if(o&&ordHave(o))n++}}catch(e){}return n};
/* daily badge also counts ready orders */
var _dyN=dyN;dyN=function(){return _dyN()+ordReady()};
/* bag badge also flags a full warehouse */
var _bgB=bgBadge;bgBadge=function(){var el=$("bgb");if(!el)return;_bgB();var s=el.querySelector(".bdg"),full=false;try{full=whCnt()>=whCap()}catch(e){}if(full&&!s){s=document.createElement("s");s.className="bdg";s.textContent="!";el.appendChild(s)}};
/* bag: open the warehouse straight from the bag */
var _bagUI=bagUI;bagUI=function(){_bagUI();var cs=$("box").querySelectorAll(".card2"),last=cs[cs.length-1];var tgt=[].filter.call($("box").querySelectorAll("button[data-bg=dock]"),function(){return true})[0];
if(tgt&&tgt.parentNode){var b=document.createElement("button");b.className="ch";b.textContent="📦 整理仓库";b.onclick=function(){whUI("w")};tgt.parentNode.insertBefore(b,tgt);tgt.parentNode.insertBefore(document.createTextNode(" "),tgt)}};
var bgb=$("bgb");if(bgb)bgb.onclick=bagUI;setInterval(bgBadge,1500);
/* daily: orders section */
var _daily=daily;daily=function(){_daily();var box=$("box"),n=ordReady(),sec=document.createElement("div");sec.innerHTML='<div class="hsec">🚢 码头订单</div><div class="ent"><b>'+(n?"有 "+n+" 张订单可以交货 ✅":"看看船上的货单")+'</b><button class="'+(n?"btn":"ch")+'" id="dyo">查看订单</button></div>';
var x=box.querySelector("#x");if(x&&x.parentNode===box)box.insertBefore(sec,x.parentNode===box?x:null);else box.appendChild(sec);
var bt=sec.querySelector("#dyo");if(bt)bt.onclick=function(){whUI("o")}};
$("dyb").onclick=function(){em.style.display="none";daily()};
if(typeof dyBadge=="function")dyBadge();
})();
/* shop popup: walk back to the shop that is holding the finished job */
var _hub3=hubAct;hubAct=function(v){if(typeof v=="string"&&v.indexOf("gosh:")==0){return goShop(v.slice(5))}return _hub3(v)};
