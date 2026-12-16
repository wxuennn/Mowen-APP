/* ---- v180: only one window at a time. A farm popup (#cm), the decorating panel (#dp), the emoji bar (#em)
   and the big modal (#ov) can never be open together; late callbacks cannot open a popup on top of a modal or a game. ---- */
(function(){
function ovOpen(){return $("ov").style.display=="flex"}
function hideEm(){var e=$("em");if(e)e.style.display="none"}
function leaveEdit(){if(typeof edit!="undefined"&&edit){edit=false;try{$("js").style.display="";selD=-1;resize();dp()}catch(x){}}}
var _ov=ov;ov=function(h,m){closeCM();hideEm();leaveEdit();return _ov.apply(this,arguments)};
function blocked(){return ovOpen()||(typeof G!="undefined"&&G)}
var _cr=cropMenu;cropMenu=function(){if(blocked())return;hideEm();return _cr.apply(this,arguments)};
var _pi=plotInfo;plotInfo=function(){if(blocked())return;hideEm();return _pi.apply(this,arguments)};
/* while a mini-game or a treat scene is running, nothing else may pop up: modals and partner requests wait until it is over (and are dropped if they went stale) */
function busy(){return !!((typeof G!="undefined"&&G)||document.getElementById("tv"))}
var LATE_OV={},LATE_EV=[];
var _ov2=ov;ov=function(h,m){if(busy()&&m!="game"){LATE_OV[m]={h:h,m:m,t:Date.now()};return}return _ov2.apply(this,arguments)};
var _he=handleEv;handleEv=function(e){if(busy()&&e&&(e.k=="req"||e.k=="cf"||e.k=="emb")){LATE_EV.push({e:e,t:Date.now()});return}return _he.apply(this,arguments)};
setInterval(function(){if(busy())return;var q=LATE_EV.filter(function(x){return Date.now()-x.t<15000});LATE_EV=[];if(q.length)_he(q[q.length-1].e);if(ovOpen())return;var ks=Object.keys(LATE_OV);if(!ks.length)return;var o=LATE_OV[ks[0]];delete LATE_OV[ks[0]];if(Date.now()-o.t<10*60000)ov(o.h,o.m)},700);
var _gs=gmStart;gmStart=function(){hideEm();leaveEdit();var rq=$("rq");if(rq&&rq.style.display=="block"){if(typeof RQ!="undefined"&&RQ&&typeof answer=="function")answer(false);else rq.style.display="none"}return _gs.apply(this,arguments)};
/* tapping any button or panel outside the popup closes the popup; tapping the map is handled by the map itself */
document.addEventListener("pointerdown",function(e){var t=e.target;if(!t||!t.closest)return;if(t.closest("#cm")||t.closest("#cv"))return;if($("cm").style.display=="block")closeCM()},true);
/* the emoji bar closes when anything else is opened or tapped */
document.addEventListener("pointerdown",function(e){var t=e.target;if(!t||!t.closest)return;if(t.closest("#em")||t.closest("#emb")||t.closest("[data-em]"))return;var em=$("em");if(em&&em.style.display&&em.style.display!="none"&&t.closest("#ov,#gm,#dp,#dock,#top"))hideEm()},true);
/* the decorate toggle does nothing while a popup is open */
var _bld=$("bld");if(_bld&&_bld.onclick){var _bo=_bld.onclick;_bld.onclick=function(e){if(ovOpen())return;return _bo.call(this,e)}}
})();

/* ---- generic tab bars inside windows: <button data-tab="k"> shows the k-th .tabpane ---- */
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-tab]");if(!b)return;var box=b.closest("#box");if(!box)return;var k=+b.getAttribute("data-tab"),ps=box.querySelectorAll(".tabpane"),bs=box.querySelectorAll("[data-tab]");for(var i=0;i<ps.length;i++)ps[i].style.display=i==k?"":"none";for(var j=0;j<bs.length;j++)bs[j].classList[+bs[j].getAttribute("data-tab")==k?"add":"remove"]("on");try{snd("tap")}catch(x){}});
