// in-memory claude mock; injected before page scripts
(function(){
var store=window.__store=window.__store||{};var subs=[];
function clone(o){return o===undefined?undefined:JSON.parse(JSON.stringify(o))}
function notify(path){subs.forEach(function(s){if(s.path===path||(s.coll&&path.indexOf(s.path+"/")==0))s.fire()})}
function snapDoc(path){var d=store[path];return{metadata:{hasPendingWrites:false,fromCache:false},exists:d!==undefined,id:path.split("/").pop(),data:function(){return clone(d)}}}
function mkDoc(path){return{
 get:function(){return Promise.resolve(snapDoc(path))},
 set:function(v){store[path]=clone(v);notify(path);return Promise.resolve()},
 update:function(v){var d=store[path]=store[path]||{};for(var k in v)d[k]=clone(v[k]);notify(path);return Promise.resolve()},
 delete:function(){delete store[path];notify(path);return Promise.resolve()},
 onSnapshot:function(cb){var s={path:path,fire:function(){setTimeout(function(){cb(snapDoc(path))},0)}};subs.push(s);s.fire();return function(){subs.splice(subs.indexOf(s),1)}},
 collection:function(n){return mkColl(path+"/"+n)}}}
function mkColl(path,q){q=q||{};var o={
 doc:function(id){return mkDoc(path+"/"+id)},
 add:function(v){var id="a"+Math.random().toString(36).slice(2,8);store[path+"/"+id]=clone(v);notify(path+"/"+id);return Promise.resolve({id:id})},
 orderBy:function(f,d){return mkColl(path,Object.assign({},q,{ob:f,od:d}))},limit:function(n){return mkColl(path,Object.assign({},q,{lm:n}))},
 where:function(f,op,v){return mkColl(path,Object.assign({},q,{wf:f,wv:v}))},
 onSnapshot:function(cb){var s={path:path,coll:1,fire:function(){setTimeout(function(){var docs=[];for(var k in store){if(k.indexOf(path+"/")==0&&k.slice(path.length+1).indexOf("/")<0)docs.push({id:k.split("/").pop(),data:clone(store[k])})}
  if(q.wf)docs=docs.filter(function(d){return d.data[q.wf]===q.wv});if(q.ob)docs.sort(function(a,b){return q.od=="desc"?b.data[q.ob]-a.data[q.ob]:a.data[q.ob]-b.data[q.ob]});if(q.lm)docs=docs.slice(0,q.lm);
  cb({metadata:{hasPendingWrites:false},docs:docs.map(function(d){return{id:d.id,data:function(){return d.data}}}),forEach:function(f){docs.forEach(function(d){f({id:d.id,data:function(){return d.data}})})},size:docs.length,empty:!docs.length})},0)}};subs.push(s);s.fire();return function(){subs.splice(subs.indexOf(s),1)}}};return o}
var pres={};
window.claude={use:function(n){
 if(n=="user")return Promise.resolve({id:function(){return Promise.resolve(window.__uid||"u1")}});
 if(n=="db")return Promise.resolve({collection:mkColl,doc:mkDoc});
 if(n=="room")return Promise.resolve({join:function(){return Promise.resolve({presence:function(p){pres.me=Object.assign(pres.me||{},p);return Promise.resolve()},peers:function(){var a=[{isMe:true,presence:pres.me}];if(window.__partner)a.push({isMe:false,presence:window.__partner});return a},emit:function(){return Promise.resolve()},on:function(){}})}});
 if(n=="downloads")return Promise.resolve({save:function(){return Promise.resolve()}});
 return Promise.resolve(null)}};
})();
