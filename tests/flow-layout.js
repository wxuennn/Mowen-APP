// Layout test: every shop has a zone, no shop overlaps a road or another shop, every shop item resolves.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:430,height:860}})).newPage();const E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(1800);
const r=await p.evaluate(()=>{var o=[],ck=function(n,v){o.push((v?"PASS ":"FAIL ")+n)};
ck("every shop has a zone",SH.every(function(h){return h.z&&ZONES[h.z]}));
var pts=[];RD.forEach(function(f){samplePath(f).forEach(function(q){pts.push(q)})});
ck("no shop on a road",SH.every(function(h){return !pts.some(function(q){return q[0]>h.x-70&&q[0]<h.x+70&&q[1]>h.y-69&&q[1]<h.y+72})}));
var ok=true;SH.forEach(function(a,i){SH.forEach(function(c,j){if(i<j&&Math.abs(a.x-c.x)<110&&Math.abs(a.y-c.y)<110)ok=false})});ck("no shop overlaps another",ok);
ck("shop ids unique",new Set(SH.map(function(h){return h.id})).size==SH.length);
ck("every shop has items",SH.every(function(h){return !h.items||h.items.length>0}));return o.join("\n")});
console.log(r);console.log("ERRS",JSON.stringify(E));await b.close();process.exit(/FAIL/.test(r)||E.length?1:0)})();
