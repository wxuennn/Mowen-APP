/* ---- v164+: growth tea is a bag item (unlimited stock). Tap a growing plot and use one cup to skip 25% of that crop's growth time. ---- */
(function(){
function teaN(){return pfs().tea||0}
var _pi=plotInfo;
plotInfo=function(i){var p=S.plots[i];if(!p||!p.c||prog(p)>=1)return _pi(i);var op=placeCM;placeCM=function(pt){try{var cm=$("cm");if(cm){var n=teaN();cm.innerHTML+='<div class="row" style="justify-content:center;margin-top:6px"><button class="btn" data-ct="'+i+'"'+(n?"":' style="opacity:.55"')+'>🍵 用加速茶 · 快进 25%（背包 '+n+'）</button></div>'}}catch(e){}return op(pt)};try{return _pi(i)}finally{placeCM=op}};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-ct]");if(!b)return;e.stopPropagation();e.preventDefault();var i=+b.dataset.ct,p=S.plots[i];if(!p||!p.c||prog(p)>=1)return;if(!teaN()){toast("背包里没有加速茶了，去魔法茶铺买");return}var c=CR[p.c],rem=(1-prog(p))*c.ms,inc=Math.min(rem,Math.max(8000,c.ms*.25));pfs().tea=teaN()-1;p.t-=inc;save(["pet","p"+i]);snd("coin");toast("🍵 用了加速茶，快进 "+fmt(Math.ceil(inc/1000))+"，背包还剩 "+teaN()+" 杯");plotInfo(i)},true);
/* bag: show the tea stock */
var _bag=bagUI;bagUI=function(){_bag();try{var bx=$("box"),els=bx.querySelectorAll(".sub"),t=null;[].forEach.call(els,function(x){if(!t&&x.textContent.indexOf("快速前往")>=0)t=x});var h='<div class="sub" style="font-weight:700;margin:10px 0 2px">🍵 加速茶</div><div class="card2" style="padding:8px 10px">🍵 × <b>'+teaN()+'</b> <span class="sub">点正在生长的作物使用</span></div>';if(t)t.insertAdjacentHTML("beforebegin",h);else bx.insertAdjacentHTML("beforeend",h)}catch(e){}};
var bb=$("bgb");if(bb)bb.onclick=bagUI;
})();
