// Lift mini-game content off the bottom edge: games draw into an offscreen buffer and are
// blitted slightly smaller, leaving a soft strip at the very bottom. This moves controls that
// sit near the bottom edge up to a comfortable thumb zone on every device. Pointer input is
// remapped with the same scale factor so hit areas stay aligned (shop games keep their dy shift).
(function(){
 var OFF=document.createElement('canvas'),off=OFF.getContext('2d'),s=1,L=0,H=0,W=0,SPK=[],SM=null;
 function fit(){s=(H-L)/H;OFF.width=Math.round(W*dpr);OFF.height=Math.round(H*dpr);off.setTransform(dpr,0,0,dpr,0,0)}
 var _loop=gmLoop;gmLoop=function(now){var live=!window.NOLIFT&&!!(G&&G.w&&G.h&&$('gm').style.display=='block');if(!live){s=1;L=0;return _loop(now)}
  W=G.w;H=G.h+(G.dy||0);L=H<560?0:Math.max(0,Math.min(112,Math.round(H*.125)));
  s=(H-L)/H;if(OFF.width!=Math.round(W*dpr)||OFF.height!=Math.round(H*dpr))fit();
  var main=gx;gx=off;try{_loop(now)}finally{gx=main}
  if(!G||G.w!=W||G.h+(G.dy||0)!=H)return;
  main.setTransform(dpr,0,0,dpr,0,0);var sh=Math.round(H*s);
  try{main.save();var eh=Math.max(1,Math.round(2*dpr));try{if(!SM){SM=document.createElement('canvas');SM.width=8;SM.height=1}var sx=SM.getContext('2d');sx.imageSmoothingEnabled=true;sx.drawImage(OFF,0,OFF.height-eh,OFF.width,eh,0,0,8,1);main.imageSmoothingEnabled=true;main.drawImage(SM,0,0,8,1,0,sh-1,W,L+1)}catch(e2){main.drawImage(OFF,0,OFF.height-eh,OFF.width,eh,0,sh-1,W,L+1)}var sid=window.GSHOP&&GSHOP[G.id],F=sid&&window.GFLOOR&&GFLOOR.FL[sid];if(F){main.save();main.beginPath();main.rect(0,sh,W,L);main.clip();GFLOOR.floor(main,W,sh,L,F,performance.now()/1000);var lg=main.createLinearGradient(0,sh,0,sh+14);lg.addColorStop(0,'rgba(0,0,0,.28)');lg.addColorStop(1,'rgba(0,0,0,0)');main.fillStyle=lg;main.fillRect(0,sh,W,14);main.fillStyle=F[3];main.fillRect(0,sh,W,4);main.fillStyle='rgba(255,255,255,.35)';main.fillRect(0,sh+4,W,1.5);main.restore()}else{var gr=main.createLinearGradient(0,sh,0,H);gr.addColorStop(0,'rgba(30,14,24,.10)');gr.addColorStop(1,'rgba(30,14,24,.32)');main.fillStyle=gr;main.fillRect(0,sh,W,L);}main.drawImage(OFF,0,0,OFF.width,OFF.height,0,0,W,sh);main.restore();
  var tt=performance.now()/1000;if(!SPK.length)for(var i=0;i<9;i++)SPK.push({x:Math.random(),p:Math.random()*6.28,sp:.25+Math.random()*.4});
  main.save();main.fillStyle=F?'rgba(255,255,255,.55)':'rgba(255,232,170,.9)';main.font='11px sans-serif';main.textAlign='center';
  SPK.forEach(function(k){var a=Math.max(0,Math.sin(tt*k.sp*2+k.p));if(a<.05)return;main.globalAlpha=a*.8;main.fillText(a>.7?'✦':'·',(k.x*W+(tt*6*(k.sp%1)+k.p)%W)%W,sh+L*.55+Math.sin(tt*1.3+k.p)*L*.25)});main.restore()}catch(e){}
 };
 var _down=$('gc').onpointerdown,_move=$('gc').onpointermove;
 $('gc').onpointerdown=function(e){if(_down)_down.call(this,s<1?{clientX:e.clientX/s,clientY:e.clientY/s}:e)};
 $('gc').onpointermove=function(e){if(_move)_move.call(this,s<1?{clientX:e.clientX/s,clientY:e.clientY/s}:e)};
})();
