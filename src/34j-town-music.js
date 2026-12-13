/* ---- Town background music: a soft procedural loop that plays on the map and inside shops.
   Day, evening/night and shop interiors each get their own mood. Pauses during mini-games (they have their own
   track), when the page is hidden, and follows the sound switch plus its own music switch in Settings. ---- */
var TM={on:0,bus:null,next:0,bar:0,timer:0,mu:true,vol:0,seed:7};
try{TM.mu=localStorage.getItem("kgmu")!="0"}catch(e){}
(function(){
var MID=function(m){return 440*Math.pow(2,(m-69)/12)};
/* chord roots (midi) and a pentatonic pool per mood */
var MOODS={day:{bpm:86,prog:[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],pent:[72,74,76,79,81,84],pl:.55},
 night:{bpm:66,prog:[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],pent:[69,72,74,76,79],pl:.35},
 shop:{bpm:96,prog:[[65,69,72],[62,65,69],[58,62,65],[60,64,67]],pent:[74,76,77,81,84],pl:.6}};
function mood(){var h=new Date().getHours()+new Date().getMinutes()/60;try{if(typeof sc!="undefined"&&sc!="w")return MOODS.shop}catch(e){}return(h>=19||h<5.5)?MOODS.night:MOODS.day}
function ctx(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=="suspended")AC.resume();return AC}catch(e){return null}}
function rnd(){TM.seed=(TM.seed*9301+49297)%233280;return TM.seed/233280}
function note(m,t,du,v,ty){var c=AC,o=c.createOscillator(),g=c.createGain();o.type=ty||"sine";o.frequency.value=MID(m);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.05,du*.3));g.gain.exponentialRampToValueAtTime(.0001,t+du);o.connect(g);g.connect(TM.bus);o.start(t);o.stop(t+du+.05)}
function allowed(){if(!SND||!TM.mu||document.hidden)return false;try{if(typeof G!="undefined"&&G)return false;if(GA&&GA.on)return false}catch(e){}return true}
function tick(){var c=AC;if(!c||!TM.bus)return;var want=allowed()?.55:0;if(Math.abs(want-TM.vol)>.001){TM.vol=want;TM.bus.gain.cancelScheduledValues(c.currentTime);TM.bus.gain.setTargetAtTime(want,c.currentTime,.6)}if(!want)return;
 var md=mood(),beat=60/md.bpm;if(TM.next<c.currentTime)TM.next=c.currentTime+.1;
 while(TM.next<c.currentTime+1.2){var ch=md.prog[TM.bar%4],t0=TM.next,bar=beat*4;
  ch.forEach(function(m,i){note(m-12,t0+i*.03,bar*.98,.05,"triangle")});note(ch[0]-24,t0,bar*.9,.08,"sine");note(ch[0]-24,t0+beat*2,beat*1.6,.05,"sine");
  for(var k=0;k<8;k++){if(rnd()<md.pl){var m=md.pent[Math.floor(rnd()*md.pent.length)];note(m,t0+k*beat*.5,beat*(rnd()<.3?1.4:.7),.045,"sine");if(rnd()<.2)note(m+12,t0+k*beat*.5+.01,beat*.5,.018,"triangle")}}
  TM.bar++;TM.next+=bar}}
function start(){if(TM.on)return;var c=ctx();if(!c)return;TM.on=1;TM.bus=c.createGain();TM.bus.gain.value=0;var lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2600;TM.bus.connect(lp);lp.connect(c.destination);TM.timer=setInterval(tick,300)}
function gesture(){if(SND&&TM.mu)start();else if(!TM.on&&(SND&&TM.mu)===false){}}
["pointerdown","keydown","touchstart"].forEach(function(e){document.addEventListener(e,function(){if(!TM.on&&SND&&TM.mu)start();else if(TM.on&&AC&&AC.state=="suspended")AC.resume()},{passive:true})});
/* settings row */
var og=gear;gear=function(){og();try{var sn=document.querySelector('#box [data-sn="1"]');if(!sn)return;var row=sn.parentNode,r2=document.createElement("div");r2.className="row";r2.innerHTML='<span style="width:auto">背景音乐</span><button class="ch'+(TM.mu?" on":"")+'" data-mu="1">开</button><button class="ch'+(TM.mu?"":" on")+'" data-mu="0">关</button>';row.parentNode.insertBefore(r2,row.nextSibling)}catch(e){}};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-mu]");if(!b)return;TM.mu=b.dataset.mu=="1";try{localStorage.setItem("kgmu",TM.mu?"1":"0")}catch(x){}var row=b.parentNode;row.querySelectorAll("[data-mu]").forEach(function(x){x.classList.toggle("on",(x.dataset.mu=="1")==TM.mu)});if(TM.mu)start();toast(TM.mu?"🎵 背景音乐开":"背景音乐关")},true);
window.TM=TM;
})();
