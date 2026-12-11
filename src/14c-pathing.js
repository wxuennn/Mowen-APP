/* ---- Tap-to-walk goes around the shop buildings instead of through them ---- */
function shopRects(){if(!shopRects.c)shopRects.c=SH.map(function(h){return{x0:h.x-56,x1:h.x+56,y0:h.y-66,y1:h.y+36}});return shopRects.c}
function inRect(r,x,y,m){return x>r.x0-m&&x<r.x1+m&&y>r.y0-m&&y<r.y1+m}
function pathHit(ax,ay,bx,by,skip){var R=shopRects();for(var i=0;i<R.length;i++){if(R[i]===skip)continue;for(var k=1;k<=14;k++){var u=k/14;if(inRect(R[i],ax+(bx-ax)*u,ay+(by-ay)*u,6))return R[i]}}return null}
function pathWp(T){if(!T)return null;var R=shopRects(),i;for(i=0;i<R.length;i++)if(inRect(R[i],T.x,T.y,0)){T.y=R[i].y1+16;T.x=Math.max(R[i].x0+10,Math.min(R[i].x1-10,T.x))}
var own=null;for(i=0;i<R.length;i++)if(inRect(R[i],P.x,P.y,10)){own=R[i];break}
var h=pathHit(P.x,P.y,T.x,T.y,own);if(!h)return null;var m=18,cs=[[h.x0-m,h.y0-m],[h.x1+m,h.y0-m],[h.x0-m,h.y1+m],[h.x1+m,h.y1+m]],best=null,bs=1e9;
cs.forEach(function(c){var ok=true;for(var j=0;j<R.length;j++)if(inRect(R[j],c[0],c[1],4)){ok=false;break}if(!ok)return;if(pathHit(P.x,P.y,c[0],c[1],own))return;var d=Math.hypot(c[0]-P.x,c[1]-P.y)+Math.hypot(T.x-c[0],T.y-c[1]);if(d<bs){bs=d;best={x:c[0],y:c[1]}}});return best}
