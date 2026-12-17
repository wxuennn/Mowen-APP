/* ---- Daily featured mini-game: one solo game each day doubles its closeness, shown on the today board ---- */
function dailyGameId(day){
 try{
  var ks=Object.keys(GAMES).filter(function(k){var d=GAMES[k];return d.st&&!d.scene&&!d.duo&&!(typeof WORKG!="undefined"&&WORKG[k])}).sort();
  if(!ks.length)return null;
  return ks[hash("dg"+(day||iso())+(typeof CODE!="undefined"&&CODE?CODE:""))%ks.length];
 }catch(e){return null}
}
function dailyGameGo(){var id=dailyGameId();if(!id||typeof window.GSHOP=="undefined")return null;var sh=SHM[window.GSHOP[id]];return sh&&sh.x!=null?{x:sh.x,y:sh.y+70,a:"s:"+sh.id}:null}
var _todayItems0=typeof todayItems=="function"?todayItems:null;
if(_todayItems0)todayItems=function(){var o=_todayItems0();try{var id=dailyGameId(),d=id&&GAMES[id];if(d)o.splice(2,0,{e:"🎮",t:"今日推荐小游戏 "+d.e+" <b>"+d.n+"</b>：亲密值 <b>×2</b>",go:dailyGameGo()})}catch(e){}return o};
/* the closeness gmFinish hands to addSweet is doubled for the featured game; the result card says so */
var _addSweet0=typeof addSweet=="function"?addSweet:null;
if(_addSweet0)addSweet=function(n){try{if(G&&!G.duo&&n>0&&!WORKG[G.id]&&dailyGameId()==G.id)n*=2}catch(e){}return _addSweet0(n)};
var _gmFinish0=typeof gmFinish=="function"?gmFinish:null;
if(_gmFinish0)gmFinish=function(G0){var daily=!!(G0&&!G0.duo&&G0.def&&dailyGameId()==G0.id&&G0.score>0);var r=_gmFinish0(G0);try{if(daily){var e=$("gres");if(e){var c=e.querySelector(".card2");if(c)c.insertAdjacentHTML("beforebegin",'<div class="card2" style="color:#c0567a;font-weight:bold">🎮 今日推荐游戏：亲密值 ×2</div>');e.innerHTML=e.innerHTML.replace(/亲密值 \+(\d+)/,function(m,n){return "亲密值 +"+(n*2)})}}}catch(x){}return r};
var _gmPre0=typeof gmPre=="function"?gmPre:null;
if(_gmPre0)gmPre=function(){_gmPre0();try{var D=G&&G.def;if(D&&!G.duo&&!G.xpk&&dailyGameId()==G.id){var e=$("gres"),b=e&&e.querySelector("b");if(b&&b.parentNode)b.insertAdjacentHTML("afterend",'<div style="margin:4px 0 2px;font-size:13px;color:#c0567a;font-weight:bold">🎮 今日推荐游戏：亲密值 ×2</div>')}}catch(x){}};
