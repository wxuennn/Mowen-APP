/* ---- Solo games pause themselves: when the player switches apps, and when an endless game has had no input for 12 s ---- */
(function(){
var cv=document.getElementById("gc");if(!cv)return;
function mark(){try{if(typeof G!="undefined"&&G&&!G.ended)G.lt=G.t}catch(e){}}
var _down=cv.onpointerdown,_move=cv.onpointermove;
cv.onpointerdown=function(e){mark();return _down?_down.apply(this,arguments):undefined};
cv.onpointermove=function(e){mark();return _move?_move.apply(this,arguments):undefined};
function canPause(){try{return typeof G!="undefined"&&G&&!G.duo&&!G.ended&&!G.xpre&&G.t>0}catch(e){return false}}
document.addEventListener("visibilitychange",function(){try{if(document.hidden&&canPause()){gmPauseMenu();toast("🎮 游戏已暂停，回来继续玩吧")}}catch(e){}});
var _loop=gmLoop;
gmLoop=function(now){try{if(canPause()&&G.def.endless){if(G.lt==null)G.lt=G.t;else if(G.t-G.lt>12){gmPauseMenu();toast("🎮 好久没操作啦，游戏已暂停")}}}catch(e){}return _loop(now)};
})();
