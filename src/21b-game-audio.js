/* ---- Game audio + presentation layer ----
   Wraps the shared game framework so every one of the mini-games gets: countdown ticks and a GO chime,
   a soft looping music-box background track (its own key and tempo per game), a rising sparkle on every
   point scored, a gentle miss sound, tap feedback and a proper win / try-again jingle.
   Everything respects the sound switch (SND). */
var GA={on:0,bus:null,nz:null,beat:0,next:0,timer:0,gid:"",last:{},scale:[0,2,4,7,9]};
function gaCtx(){if(!SND)return null;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=="suspended")AC.resume();return AC}catch(e){return null}}
function gaNoise(){if(GA.nz)return GA.nz;var n=AC.sampleRate*1,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;return GA.nz=b}
/* one tuned note: type, start offset, duration, volume, optional pitch slide target */
function gaNote(f,t0,du,v,ty,to,dest){var c=gaCtx();if(!c)return;var t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type=ty||"sine";o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+du);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.08,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+du);o.connect(g);g.connect(dest||c.destination);o.start(t);o.stop(t+du+.03)}
function gaNz(t0,du,v,f0,f1,q){var c=gaCtx();if(!c)return;var t=c.currentTime+t0,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=gaNoise();fl.type="bandpass";fl.Q.value=q||1.2;fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(f1||f0,t+du);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.1,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+du);s.connect(fl);fl.connect(g);g.connect(c.destination);s.start(t);s.stop(t+du+.03)}
var snd0=snd;
snd=function(k){var c=null;if(k=="whoosh"||k=="hit"||k=="splash"||k=="bounce"||k=="sparkle"||k=="tick"||k=="miss"||k=="lose"||k=="combo"||k=="go2"||k=="gtap"||k=="pour"||k=="chime"){c=gaCtx();if(!c)return}
switch(k){
case"whoosh":gaNz(0,.28,.09,500,2600,.8);break;
case"hit":gaNote(180,0,.14,.14,"triangle",60);gaNz(0,.08,.08,1800,900,.7);break;
case"splash":gaNz(0,.4,.1,900,2400,.5);gaNote(520,.02,.18,.04,"sine",220);break;
case"bounce":gaNote(300,0,.16,.1,"sine",620);break;
case"sparkle":[1568,1976,2349,2637].forEach(function(f,i){gaNote(f,i*.045,.16,.035,"sine")});break;
case"tick":gaNote(880,0,.09,.07,"triangle");break;
case"go2":gaNote(659,0,.1,.08,"triangle");gaNote(880,.09,.1,.08,"triangle");gaNote(1319,.18,.32,.09,"sine");gaNote(1760,.18,.28,.04,"sine");break;
case"miss":gaNote(330,0,.2,.08,"triangle",190);break;
case"combo":gaNote(1047,0,.07,.06);gaNote(1319,.06,.07,.06);gaNote(1568,.12,.14,.06);break;
case"lose":[392,349,330,262].forEach(function(f,i){gaNote(f,i*.17,.3,.07,"triangle")});break;
case"gtap":gaNote(1250,0,.03,.025,"triangle");break;
case"pour":gaNz(0,.5,.06,2400,1200,.6);break;
case"chime":gaNote(1319,0,.5,.06);gaNote(1976,.02,.5,.03);break;
default:snd0(k)}};
/* ---- background music: music-box arpeggio, key and tempo picked from the game id ---- */
function gaHash(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function gaBgmStart(id){gaBgmStop();var c=gaCtx();if(!c)return;GA.gid=id;var h=gaHash(id);GA.root=[57,59,60,62,64,65,67][h%7];GA.bpm=78+h%5*8;GA.mode=h>>3&1?[0,2,3,7,9]:[0,2,4,7,9];GA.seed=h;GA.bus=c.createGain();GA.bus.gain.value=0;var lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2600;GA.bus.connect(lp);lp.connect(c.destination);GA.bus.gain.linearRampToValueAtTime(.7,c.currentTime+1.2);GA.beat=0;GA.next=c.currentTime+.15;GA.on=1;GA.timer=setInterval(gaSched,90)}
function gaBgmStop(){if(GA.timer)clearInterval(GA.timer);GA.timer=0;GA.on=0;var b=GA.bus;GA.bus=null;if(b&&AC){try{b.gain.cancelScheduledValues(AC.currentTime);b.gain.setValueAtTime(b.gain.value,AC.currentTime);b.gain.linearRampToValueAtTime(0,AC.currentTime+.4);setTimeout(function(){try{b.disconnect()}catch(e){}},600)}catch(e){}}}
function gaSched(){if(!GA.on||!AC||!GA.bus||!SND){if(!SND)gaBgmStop();return}var sp=60/GA.bpm/2;while(GA.next<AC.currentTime+.35){var b=GA.beat,bar=Math.floor(b/8),st=b%8,t=GA.next-AC.currentTime,deg=GA.mode,rt=GA.root;
var prog=[0,3,4,2][bar%4],bassM=rt-12+deg[prog%5];
if(st==0||st==4)gaNote(440*Math.pow(2,(bassM-69)/12),t,sp*3.4,.05,"sine",0,GA.bus);
var r=((GA.seed>>>(b%16))+bar*7+st*13)%11;
if(st%2==0||r<4){var idx=(prog+(st>>1)+(r%3))%5,oct=r%5==0?12:0,m=rt+deg[idx]+oct;gaNote(440*Math.pow(2,(m-69)/12),t,sp*2.2,.045,"triangle",0,GA.bus);gaNote(440*Math.pow(2,(m+12-69)/12),t,sp*1.2,.012,"sine",0,GA.bus)}
GA.beat++;GA.next+=sp}}
/* ---- wrap the framework ---- */
var gmStart0=gmStart,gmFinish0=gmFinish,gmClose0=gmClose;
gmStart=function(id,duo,seed){gmStart0(id,duo,seed);GA.last={n:-9,sc:0};GA.chg=[];GA.quiet=0;GA.cmb=0;if(G&&!G.def.scene){GA.pend=id}else{GA.pend=""}};
gmClose=function(q){gaBgmStop();GA.pend="";gmClose0(q)};
gmFinish=function(g0){var was=G&&!G.ended;gaBgmStop();gmFinish0(g0);if(was&&G&&!G.def.scene){var gg=G;setTimeout(function(){if(G===gg&&gg.score<=0)snd("lose")},650)}};
/* per-frame observer: countdown, music on/off, score sounds */
setInterval(function(){if(!G){if(GA.on)gaBgmStop();return}
if(G.xpre||G.ended){if(GA.on)gaBgmStop();return}
if(G.t<0){var n=Math.ceil(-G.t);if(GA.last.n!=n){GA.last.n=n;snd("tick")}GA.last.sc=G.score;return}
if(GA.last.n!="go"){GA.last.n="go";snd("go2")}
if(GA.pend&&!GA.on&&SND&&!G.def.scene){gaBgmStart(GA.pend);GA.pend=""}
var s=G.score;if(typeof s=="number"&&s!=GA.last.sc){var d=s-GA.last.sc;GA.last.sc=s;var now=performance.now();GA.chg=GA.chg.filter(function(x){return now-x<3000});GA.chg.push(now);if(GA.chg.length>9)GA.quiet=1;if(GA.quiet)return;if(d>0){GA.cmb=now-(GA.lt||0)<1400?Math.min(6,(GA.cmb||0)+1):0;GA.lt=now;snd(GA.cmb>=3?"combo":"pop");if(d>=5||GA.cmb==5)snd("sparkle")}else if(d<0)snd("miss")}},90);
document.addEventListener("pointerdown",function(e){if(G&&!G.ended&&!G.xpre&&G.t>=0&&e.target&&e.target.id=="gc")snd("gtap")},true);
/* sound switch also silences the music */
var gaSnd=setInterval(function(){if(!SND&&GA.on)gaBgmStop()},500);
/* animated countdown: 3 · 2 · 1 with a pop and a sweeping ring, then GO */
function duoHow(c,G){var D=G.def,L=D.how||(typeof STORY!="undefined"&&STORY[G.id]?[STORY[G.id].i]:null);if(!L||G.t<-4.2||G.t>-.2)return;var w=G.w,y0=Math.max(60,G.h*.12),fw=Math.min(w-32,330),x0=(w-fw)/2,a=Math.min(1,(G.t+4.2)*3,(-.2-G.t)*3);c.save();c.globalAlpha=a;var lines=[];c.font="13px sans-serif";L.slice(0,5).forEach(function(t,i){var cur="",ls=[];for(var k=0;k<t.length;k++){cur+=t[k];if(c.measureText(cur).width>fw-52){ls.push(cur);cur=""}}if(cur)ls.push(cur);lines.push(ls)});var hh=44;lines.forEach(function(l){hh+=l.length*17+6});c.fillStyle="rgba(255,250,244,.95)";c.beginPath();c.roundRect(x0,y0,fw,hh,16);c.fill();c.fillStyle="#6b3f3a";c.font="bold 15px sans-serif";c.textAlign="center";c.fillText((D.e||"🎮")+" "+D.n+" · 玩法",w/2,y0+26);c.textAlign="left";var y=y0+48;lines.forEach(function(l,i){c.fillStyle="#ff8aa0";c.beginPath();c.arc(x0+20,y-4,8,0,7);c.fill();c.fillStyle="#fff";c.font="bold 11px sans-serif";c.textAlign="center";c.fillText(i+1,x0+20,y);c.textAlign="left";c.fillStyle="#5a4a48";c.font="13px sans-serif";l.forEach(function(t,j){c.fillText(t,x0+36,y+j*17)});y+=l.length*17+6});c.restore()}
function cdDraw(c,G){if(-G.t>3.05)return;var w=G.w,h=G.h,n=Math.ceil(-G.t),f=1-(-G.t-(n-1)),k=Math.min(1,f*3.2),sc=1+(1-k)*.9+Math.sin(Math.min(1,f)*Math.PI)*.05;c.save();c.fillStyle="rgba(30,15,35,.38)";c.fillRect(0,0,w,h);c.translate(w/2,h/2);c.scale(sc,sc);c.globalAlpha=Math.min(1,k*1.4)*(f>.85?(1-f)/.15:1);c.beginPath();c.arc(0,0,58,0,7);c.fillStyle="rgba(255,255,255,.16)";c.fill();c.lineWidth=7;c.lineCap="round";c.strokeStyle=["#ff9db4","#ffd36e","#9fe3c0"][(n-1)%3];c.beginPath();c.arc(0,0,58,-Math.PI/2,-Math.PI/2+Math.PI*2*f);c.stroke();c.font="bold 64px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=8;c.fillText(n,0,3);c.restore()}
