/* ---- Pet house: a round thatched cottage with cat ears, deliberately unlike the box-shaped shops.
   Pure buy-only shops (pet food, gifts, clothes, jewellery) stand still: no animation. ---- */
SD.pet.s=function(c,x,y){
blob(c,x,y+44,66,15,"rgba(60,40,20,.2)");blob(c,x,y+38,72,22,"#9fd68a");blob(c,x-34,y+40,26,10,"#b6e49e");blob(c,x+36,y+42,22,8,"#8cc97a");
rr(c,x-44,y-6,88,54,[26,26,8,8],"#ffe6cc");rr(c,x-44,y+38,88,10,[0,0,8,8],"#f3cfa6");
[-1,1].forEach(function(k){poly(c,[[x+k*40,y-26],[x+k*46,y-60],[x+k*16,y-40]],"#e2a85a");poly(c,[[x+k*38,y-30],[x+k*42,y-52],[x+k*22,y-40]],"#f4b8c0")});
c.fillStyle="#e8b565";c.beginPath();c.ellipse(x,y-6,56,38,0,Math.PI,0);c.fill();
c.strokeStyle="rgba(150,100,40,.35)";c.lineWidth=2;c.lineCap="round";for(var i=0;i<5;i++){c.beginPath();c.ellipse(x,y-6,56-i*11,38-i*7,0,Math.PI,0);c.stroke()}
blob(c,x,y-44,6,6,"#ff8fb1");
rr(c,x-14,y+8,28,40,[14,14,0,0],"#8a5a3a");rr(c,x-10,y+13,20,35,[10,10,0,0],"#5a3a28");blob(c,x+4,y+30,2.4,2.4,"#ffd36e");
c.fillStyle="#f6d6b0";[[-5,26],[5,26],[0,22]].forEach(function(q){blob(c,x+q[0],y+q[1]+6,2.2,2.2,"#f6d6b0")});blob(c,x,y+34,4.5,3.5,"#f6d6b0");
rr(c,x-42,y+4,22,22,11,"#fff7ea");blob(c,x-31,y+15,8.5,8.5,"#6a4a3a");
blob(c,x+31,y+15,10,10,"#fff7ea");blob(c,x+31,y+15,8,8,"#cfe9ff");c.font="10px serif";c.textAlign="center";c.fillText("💗",x+31,y+19);
rr(c,x+30,y+40,24,8,3,"#e88a8a");rr(c,x+32,y+38,20,4,2,"#c8643a");blob(c,x-42,y+44,6,6,"#6fb0f0");blob(c,x-44,y+42,2,1.5,"rgba(255,255,255,.7)");
[[x-8,y+60],[x+8,y+68]].forEach(function(q){blob(c,q[0],q[1],4,3,"#d9bf94");[-3,0,3].forEach(function(d){blob(c,q[0]+d,q[1]-4,1.2,1.2,"#d9bf94")})});
plaque(c,x,y-92,"宠物屋")};
["petshop","gift","boutique","jewel"].forEach(function(id){if(SD[id])SD[id].a=function(){}});
