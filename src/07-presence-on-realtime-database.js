/* ---------- presence on Realtime Database ---------- */
function roomm(){return init().then(function(fb){var rdb=fb.database(),skew=0;try{rdb.ref(".info/serverTimeOffset").on("value",function(s){skew=s.val()||0})}catch(e){}
 return{join:function(name){var uid=fb.auth().currentUser.uid,ref=rdb.ref("rooms/"+name),me=ref.child(uid),mine={},peers={},timer=null,last=0;
  function flush(){timer=null;last=Date.now();var o=clean(mine)||{};o._t=fb.database.ServerValue.TIMESTAMP;me.set(o).catch(function(){})}
  try{me.onDisconnect().remove()}catch(e){}
  var cb=function(s){peers=s.val()||{}};ref.on("value",cb,function(){});
  var hb=setInterval(function(){if(Date.now()-last>8000)flush()},4000);
  return Promise.resolve({
   presence:function(p){Object.assign(mine,p);if(!timer)timer=setTimeout(flush,Math.max(0,280-(Date.now()-last)));return Promise.resolve()},
   peers:function(){var a=[{isMe:true,presence:mine}],now=Date.now()+skew;for(var k in peers){if(k==uid)continue;var v=peers[k];if(v&&v._t&&now-v._t<25000)a.push({isMe:false,presence:v})}return a},
   leave:function(){clearInterval(hb);try{ref.off("value",cb);me.remove()}catch(e){}return Promise.resolve()}})}}})}
