/* ---- v164: result card shown at the top of a shop window after a treat / wish animation (same size every time) ---- */
(function(){
var SHR=null;
window.shopRes=function(sid,e,n,txt){SHR={s:sid,e:e,n:n,t:txt,at:Date.now()}};
var _shop=window.shop;
window.shop=function(id){var r=_shop(id);try{if(SHR&&(SHR.s!=id||(!SHR.live&&Date.now()-SHR.at>45000)))SHR=null;if(SHR&&SHR.live)SHR=null;if(id=="tea"&&ovMode=="shop"&&!SHR){var rm=(S.bf||0)-Date.now(),on=rm>0;SHR={s:"tea",e:"🍵",n:on?"加速中":"现在没有加速",t:on?"还剩 "+fmt(Math.ceil(rm/1000))+"（最多 30 分钟）":"买一杯，田里没长成的作物长得快一倍",at:Date.now(),live:1}}else if(SHR&&SHR.live&&id!="tea")SHR=null;if(SHR&&ovMode=="shop"){var bx=$("box");if(bx){var d=document.createElement("div");d.id="shres";d.style.cssText="height:58px;box-sizing:border-box;margin:0 0 10px;padding:0 12px;border-radius:14px;background:linear-gradient(135deg,#fff3d6,#ffe0e8);border:1.5px solid #ffc9a8;display:flex;align-items:center;gap:10px;overflow:hidden";d.innerHTML='<span style="font-size:28px;flex:none">'+SHR.e+'</span><div style="min-width:0;flex:1;line-height:1.25"><div style="font-size:12px;color:#a8704a">'+(SHR.live?"":"刚刚 · ")+SHR.n+'</div><div style="font-weight:700;font-size:14px;color:#6b3f3a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+SHR.t+'</div></div>';bx.insertBefore(d,bx.firstChild);bx.scrollTop=0}}}catch(x){}return r};
})();
