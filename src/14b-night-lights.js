/* ---- Night lights on the town map: street lamps, string lights on the field fence, and the lit-up home
   (with a moving silhouette behind the curtains when your partner is inside) ---- */
/* world coordinates = cottage art coordinates + (-60,15), see the translate in the map pre-render */
var HOMEW=[[195,274,64,68],[341,274,64,68],[283,204,34,34]];
function nlGlow(x,y,r,a,col){var gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,"rgba("+col+","+a+")");gr.addColorStop(1,"rgba("+col+",0)");g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
function nightLights(nf,t,cx,cy,vw,vh){if(sc!="w")return;var i,lm=LQ?0:1;g.save();
/* shops that are open in the evening glow warmly (about two thirds of them); every shop has its own lamp */
SH.forEach(function(h){if(h.x<cx-150||h.x>cx+vw+150||h.y<cy-150||h.y>cy+vh+150||!shopLit(h))return;nlGlow(h.x,h.y+6,72,.3*nf*(.93+.07*Math.sin(t*3+h.x)),"255,208,140")});
/* street lamps */
(window.LAMPS||[]).forEach(function(p){if(p[0]<cx-90||p[0]>cx+vw+90||p[1]<cy-90||p[1]>cy+vh+90)return;nlGlow(p[0],p[1]-38,38,.15*nf,"255,224,150");g.fillStyle="rgba(255,226,150,"+.06*nf+")";g.beginPath();g.ellipse(p[0],p[1]+2,18,6,0,0,7);g.fill();g.fillStyle="rgba(255,244,200,"+Math.min(1,.62*nf)+")";g.beginPath();g.arc(p[0],p[1]-38,3.2,0,7);g.fill()});
/* string lights along the field fence */
if(cx<700&&cx+vw>100&&cy<1100&&cy+vh>640){var lines=[[146,340,690],[450,624,690],[146,624,1034]];lines.forEach(function(L,li){var x0=L[0],x1=L[1],y=L[2],n=Math.round((x1-x0)/26);g.strokeStyle="rgba(70,50,40,"+.6*nf+")";g.lineWidth=1.4;g.beginPath();for(i=0;i<=n;i++){var x=x0+(x1-x0)*i/n,yy=y-14+Math.sin(i*Math.PI)*0+(i%2?5:0);i?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke();for(i=0;i<=n;i++){var bx=x0+(x1-x0)*i/n,by=y-14+(i%2?5:0),tw=.8+.2*Math.sin(t*1.6+i*1.7+li),col="255,226,170";nlGlow(bx,by,10,.3*nf*tw,col);g.fillStyle="rgba("+col+","+Math.min(1,.85*nf*tw+.1)+")";g.beginPath();g.arc(bx,by,1.9,0,7);g.fill()}})}
/* home: lit windows + silhouette */
if(cx<520&&cx+vw>140&&cy<520&&cy+vh>140){HOMEW.forEach(function(w,wi){nlGlow(w[0]+w[2]/2,w[1]+w[3]/2,wi==2?36:70,.35*nf,"255,200,110");g.save();g.beginPath();if(wi==2)g.ellipse(w[0]+w[2]/2,w[1]+w[3]/2,w[2]/2,w[3]/2,0,0,7);else g.roundRect(w[0],w[1],w[2],w[3],4);g.clip();g.fillStyle="rgba(255,206,120,"+.55*nf+")";g.fillRect(w[0],w[1],w[2],w[3]);g.fillStyle="rgba(255,236,170,"+.4*nf+")";g.fillRect(w[0],w[1],w[2],w[3]*.4);g.restore();});
nlGlow(300,365,50,.22*nf,"255,200,110");
var inside=typeof partner!="undefined"&&partner&&partner.s=="h";if(inside){var w=HOMEW[0],w2=HOMEW[1],ph=t*.42,k=Math.sin(ph),on2=Math.sin(t*.13)>0,ww=on2?w2:w;g.save();g.beginPath();g.rect(ww[0],ww[1],ww[2],ww[3]);g.clip();var sx=ww[0]+ww[2]/2+k*(ww[2]*.28),by=ww[1]+ww[3]-2+Math.abs(Math.sin(t*3.2))*(Math.abs(Math.cos(ph))>.3?3:0);g.fillStyle="rgba(70,40,30,"+.8*nf+")";g.beginPath();g.ellipse(sx,by-34,9,10,0,0,7);g.fill();g.beginPath();g.moveTo(sx-13,by);g.quadraticCurveTo(sx-13,by-26,sx,by-26);g.quadraticCurveTo(sx+13,by-26,sx+13,by);g.fill();g.restore()}}
g.restore()}

function shopLit(h){if(h.__l==null){var k=0;for(var i=0;i<h.id.length;i++)k=(k*31+h.id.charCodeAt(i))%97;h.__l=k%3!=0}return h.__l}
