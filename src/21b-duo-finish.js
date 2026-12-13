/* ---- Two-player games finish together: the first to finish waits, results are shown to both at the same time,
   and the close button does not leave a duo game early unless pressed twice ---- */
function pubGm(){if(!nr||!G||!G.duo)return;var o=G.def.pub?G.def.pub(G):{};o.id=G.id;o.sc=G.score|0;o.end=G.ended?1:0;o.dn=(G.ended||G.fwait)?1:0;o.ts=Date.now();nr.presence({gm:o}).catch(function(){})}
(function(){
var ogf=gmFinish;
function partnerBusy(){var p=pgm();if(!p)return false;if(p.end||p.dn)return false;if(p.ts&&Date.now()-p.ts>9000)return false;return true}
gmFinish=function(G0){if(!G||G.ended)return;if(G.duo&&!G.fgo){if(G.fwait)return;if(partnerBusy()){G.fwait=Date.now();pubGm();var gid=G.id,e=$("gres");e.innerHTML='<b style="font-size:19px">🎉 你已经完成啦</b><div class="card2" style="text-align:center">等 TA 也结束，成绩会一起公布 💗<div id="gwd" style="margin-top:6px;font-size:22px">⏳</div></div>';e.style.display="block";var n=0;G.fwi=setInterval(function(){n++;var d=document.getElementById("gwd");if(d)d.textContent=["⏳","⌛"][n%2];if(!G||G.id!=gid||G.ended){clearInterval(G&&G.fwi);return}if(!partnerBusy()||Date.now()-G.fwait>90000){clearInterval(G.fwi);G.fgo=1;e.style.display="none";ogf(G0);if(G&&G.ended)G.fdone=1}},400);return}G.fgo=1}ogf(G0);if(G&&G.ended)G.fdone=1};
var oq=$("gq").onclick;
$("gq").onclick=function(){if(G&&G.duo&&!G.fdone&&!G.xpre&&G.t>=0){if(G.xq&&Date.now()-G.xq<3500){gmClose(true);return}G.xq=Date.now();toast(G.ended?"等成绩一起公布后再离开吧～":"双人游戏要一起结束后才能离开。再点一次 ✕ 会强制退出，TA 的游戏也会被中断");return}oq()};
})();
