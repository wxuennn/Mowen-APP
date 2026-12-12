/* ---- Shop buildings are solid; tap-to-walk finds a route around them (grid A*) instead of walking through or giving up ---- */
/* fences are walls too; only the gate gaps can be walked through */
function fenceRects(){var o=[];function H(xa,xb,y){o.push({x0:xa,x1:xb,y0:y-5,y1:y+5})}function V(x,ya,yb){o.push({x0:x-5,x1:x+5,y0:ya,y1:yb})}
H(146,340,690);H(450,624,690);H(146,624,1034);H(440,640,252);V(440,252,404);V(640,252,404);H(440,495,404);H(565,640,404);
H(2510,3290,1150);V(3290,880,1150);return o}
function shopRects(){if(!shopRects.c)shopRects.c=SH.map(function(h){return{x0:h.x-56,x1:h.x+56,y0:h.y-66,y1:h.y+36}}).concat([{x0:172,x1:432,y0:150,y1:420},{x0:648,x1:692,y0:650,y1:740}],fenceRects());return shopRects.c}
function inRect(r,x,y,m){return x>r.x0-m&&x<r.x1+m&&y>r.y0-m&&y<r.y1+m}
function solidAt(x,y,m){var R=shopRects();for(var i=0;i<R.length;i++)if(inRect(R[i],x,y,m))return true;return false}
var PG={s:20,mx:-780,my:100,w:214,h:75};
function pgFree(cx,cy){return cx>=0&&cy>=0&&cx<PG.w&&cy<PG.h&&!solidAt(PG.mx+cx*PG.s+PG.s/2,PG.my+cy*PG.s+PG.s/2,14)}
function pgCell(x,y){return[Math.max(0,Math.min(PG.w-1,Math.floor((x-PG.mx)/PG.s))),Math.max(0,Math.min(PG.h-1,Math.floor((y-PG.my)/PG.s)))]}
function pgNear(c){if(pgFree(c[0],c[1]))return c;for(var r=1;r<12;r++)for(var dx=-r;dx<=r;dx++)for(var dy=-r;dy<=r;dy++)if((Math.abs(dx)==r||Math.abs(dy)==r)&&pgFree(c[0]+dx,c[1]+dy))return[c[0]+dx,c[1]+dy];return c}
function pgLine(ax,ay,bx,by){var n=Math.ceil(Math.hypot(bx-ax,by-ay)/10);for(var k=1;k<n;k++){var u=k/n;if(solidAt(ax+(bx-ax)*u,ay+(by-ay)*u,10))return false}return true}
function pgPath(sx,sy,tx,ty){var a=pgNear(pgCell(sx,sy)),b=pgNear(pgCell(tx,ty)),W=PG.w,N=W*PG.h,gS=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),open=[],closed=new Uint8Array(N),ai=a[1]*W+a[0],bi=b[1]*W+b[0];
function hh(i){return Math.hypot(i%W-b[0],(i/W|0)-b[1])}gS[ai]=0;open.push([hh(ai),ai]);var guard=0;
while(open.length&&guard++<30000){var bi2=0;for(var q=1;q<open.length;q++)if(open[q][0]<open[bi2][0])bi2=q;var cur=open.splice(bi2,1)[0][1];if(closed[cur])continue;closed[cur]=1;if(cur==bi)break;var cx=cur%W,cy=cur/W|0;
for(var dx=-1;dx<=1;dx++)for(var dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;var nx=cx+dx,ny=cy+dy;if(!pgFree(nx,ny))continue;if(dx&&dy&&(!pgFree(cx+dx,cy)||!pgFree(cx,cy+dy)))continue;var ni=ny*W+nx,g2=gS[cur]+(dx&&dy?1.414:1);if(g2<gS[ni]){gS[ni]=g2;from[ni]=cur;open.push([g2+hh(ni),ni])}}}
if(from[bi]<0&&ai!=bi)return null;var pts=[],i=bi;while(i>=0&&i!=ai){pts.push([PG.mx+(i%W)*PG.s+PG.s/2,PG.my+(i/W|0)*PG.s+PG.s/2]);i=from[i]}pts.reverse();pts.push([tx,ty]);
var out=[],cx0=sx,cy0=sy,k=0;while(k<pts.length){var far=k;for(var j=pts.length-1;j>=k;j--)if(pgLine(cx0,cy0,pts[j][0],pts[j][1])){far=j;break}out.push(pts[far]);cx0=pts[far][0];cy0=pts[far][1];k=far+1}return out}
function pathWp(T){if(!T)return null;var R=shopRects(),i;for(i=0;i<R.length;i++)if(inRect(R[i],T.x,T.y,0)){T.y=R[i].y1+24;T.x=Math.max(R[i].x0+10,Math.min(R[i].x1-10,T.x))}
if(!T.pp||T.px!=T.x||T.py!=T.y){T.px=T.x;T.py=T.y;T.pp=pgLine(P.x,P.y,T.x,T.y)?[]:(pgPath(P.x,P.y,T.x,T.y)||[])}
while(T.pp.length&&Math.hypot(T.pp[0][0]-P.x,T.pp[0][1]-P.y)<14)T.pp.shift();if(!T.pp.length)return null;return{x:T.pp[0][0],y:T.pp[0][1]}}
