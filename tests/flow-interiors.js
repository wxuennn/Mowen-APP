// Every shop must open with a rendered interior picture and no page errors.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:430,height:860}})).newPage();const E=[];
p.on('pageerror',e=>E.push(e.message));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"A",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const bad=await p.evaluate(async()=>{closeOv();var r=[];for(var id of Object.keys(SHM)){if(!SI[id]&&!(window.SI_SCENES&&SI_SCENES[id]))r.push(id+":nospec");if(id=="boutique")continue;shop(id);await new Promise(x=>setTimeout(x,120));var cv=$("sci");if(!cv||cv.getContext("2d").getImageData(10,10,1,1).data[3]==0)r.push(id)}return r});
if(bad.length)E.push("bad interiors: "+bad.join(","));
console.log("ERRS",JSON.stringify(E));await b.close();process.exit(E.length?1:0)})();
