/* ---- Tap feedback: a soft ripple at every touch in every mini-game, so taps always feel registered ---- */
(function(){
var cv=document.getElementById("gc");if(!cv)return;
var _down=cv.onpointerdown;
cv.onpointerdown=function(e){try{if(typeof G!="undefined"&&G&&!G.ended&&!G.xpre){G.rip=G.rip||[];G.rip.push({x:e.clientX,y:e.clientY,t:G.t});if(G.rip.length>6)G.rip.shift()}}catch(x){}return _down?_down.apply(this,arguments):undefined};
var _loop=gmLoop;
gmLoop=function(now){var r=_loop(now);try{if(typeof G!="undefined"&&G&&G.rip&&G.rip.length&&!G.ended){var c=gx;c.save();if(G.dy)c.translate(0,G.dy);c.lineWidth=3;G.rip=G.rip.filter(function(p){var a=(G.t-p.t)/.45;if(a>=1||a<0)return a<0;c.globalAlpha=.65*(1-a);c.strokeStyle="#fff";c.beginPath();c.arc(p.x,p.y,9+a*26,0,7);c.stroke();c.globalAlpha=.25*(1-a);c.fillStyle="#fff";c.beginPath();c.arc(p.x,p.y,5,0,7);c.fill();return true});c.globalAlpha=1;c.restore()}}catch(x){}return r};
})();
