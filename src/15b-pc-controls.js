/* ---- Desktop controls: mouse wheel / trackpad pinch zoom toward the pointer (and no page zoom), + / - keys ---- */
var WZ=0;
function zoomAt(f,px,py){if(!WZ||Math.abs(WZ-ZM)>.03)WZ=ZM;WZ=Math.max(.1,Math.min(1.8,WZ*f));var w=toW({clientX:px,clientY:py}),z0=Z;setZoom(WZ);if(sc=="w"&&Z!==z0){var vw=W/Z,vh=H/Z;camFree={x:w.x-px/Z+vw/2,y:w.y-py/Z+vh/2+30};camT=Date.now()}}
cv.addEventListener("wheel",function(e){if($("ov").style.display=="flex"||edit)return;e.preventDefault();var d=e.deltaY*(e.deltaMode==1?16:e.deltaMode==2?300:1);zoomAt(Math.exp(-d*(e.ctrlKey?.012:.0016)),e.clientX,e.clientY)},{passive:false});
addEventListener("keydown",function(e){if($("ov").style.display=="flex"||/INPUT|TEXTAREA/.test((e.target||{}).tagName||""))return;if(e.key=="+"||e.key=="="){zoomAt(1.15,W/2,H/2)}else if(e.key=="-"||e.key=="_"){zoomAt(1/1.15,W/2,H/2)}});
/* a trackpad pinch on the page itself must never zoom the whole browser page */
addEventListener("wheel",function(e){if(e.ctrlKey)e.preventDefault()},{passive:false});

/* keyboard support inside mini-games: games may define key(G,key); Esc pauses / closes */
addEventListener("keydown",function(e){try{if($("gm").style.display!="block"||!G||/INPUT|TEXTAREA/.test((e.target||{}).tagName||""))return;if(e.key=="Escape"){$("gq").click();e.preventDefault();return}var D=GAMES[G.id];if(D&&D.key&&D.key(G,e.key))e.preventDefault()}catch(x){}});
