/* ---- Room code upgrade: old short codes are copied into a random 8-character room.
   Nobody has to leave or start over: the first member to open the new version copies the room,
   marks the old room with the new code (field "mig"), and the partner follows automatically. ---- */
var MIGB=0,MIGSUBS=["album","chat","journal","ledger","letters","qa"];
function migKeys(a,b){try{var ks=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.length>a.length+1&&k.slice(-a.length-1)=="_"+a)ks.push(k)}ks.forEach(function(k){var v=localStorage.getItem(k);localStorage.setItem(k.slice(0,-a.length)+b,v)})}catch(e){}}
function migGet(c){if(c.get)return c.get();return new Promise(function(ok,no){var u=null,t=setTimeout(function(){no(new Error("timeout"))},15000);u=c.onSnapshot(function(q){clearTimeout(t);try{if(u)u()}catch(e){}ok(q)},no)})}
async function migSwitch(old,nc){if(CODE!=old)return;migKeys(old,nc);await enter(nc);toast("🔒 房间号已升级为 8 位："+nc.toUpperCase())}
async function migCheck(){
if(MIGB||!db||!CODE||CODE.length>=8||!uid)return;MIGB=1;var old=CODE;
try{var oref=db.doc("couples/"+old),sn=await oref.get();if(!sn.exists)return;var d=JSON.parse(JSON.stringify(sn.data()));
if(d.mig&&String(d.mig).length>=8){await migSwitch(old,String(d.mig));return}
var ids=Object.keys(d.players||{});if(ids.indexOf(uid)<0)return;
/* the member with the smaller uid does the copy; the partner waits up to 3 days, then does it */
if(ids.length>1&&ids.slice().sort()[0]!=uid){var wk="kgmigw_"+old,w0=+localStorage.getItem(wk)||0;if(!w0){localStorage.setItem(wk,Date.now());return}if(Date.now()-w0<3*864e5)return}
var nc="",i;for(i=0;i<4&&!nc;i++){var c0=genCode().toLowerCase(),ex=await db.doc("couples/"+c0).get();if(!ex.exists)nc=c0}if(!nc)return;
var nd=Object.assign({},d);delete nd.mig;await db.doc("couples/"+nc).set(nd);
for(var si=0;si<MIGSUBS.length;si++){var qs=await migGet(db.collection("couples/"+old+"/"+MIGSUBS[si]));for(var di=0;di<qs.docs.length;di++){var dc=qs.docs[di];await db.doc("couples/"+nc+"/"+MIGSUBS[si]+"/"+dc.id).set(JSON.parse(JSON.stringify(dc.data())))}}
/* last sync of the main document, then point the old room at the new one */
var s2=await oref.get(),d2=JSON.parse(JSON.stringify(s2.data()));delete d2.mig;await db.doc("couples/"+nc).set(d2);
await oref.update({mig:nc});await migSwitch(old,nc)}
catch(e){try{logErr("mig",e)}catch(x){}}finally{MIGB=0}}
