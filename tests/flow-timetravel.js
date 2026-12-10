// Time-travel test: boots the whole game under many dates and hours (every season, day and night)
// and fails on any page error or any entry in the in-game error log.
const {chromium}=require('playwright');const REPO=require('path').resolve(__dirname,'..');
const DATES=['2026-01-20T09:00','2026-02-13T21:30','2026-03-08T03:15','2026-04-30T14:00','2026-06-21T12:00','2026-08-30T19:45','2026-09-25T23:50','2026-10-28T20:10','2026-11-15T06:30','2026-12-24T22:00','2027-02-05T18:00','2027-02-07T00:30'];
(async()=>{const b=await chromium.launch();const E=[];
for(const d of DATES){const ctx=await b.newContext({viewport:{width:390,height:780}});const p=await ctx.newPage();
 p.on('pageerror',e=>E.push(d+' '+e.message));
 const base=new Date(d).getTime();
 await p.addInitScript(base=>{const real=Date.now,off=base-real();Date.now=()=>real()+off;const RD=Date;window.Date=class extends RD{constructor(...a){a.length?super(...a):super(RD.now())}};window.Date.now=Date.now},base);
 await p.addInitScript({path:REPO+'/tests/mock-claude-runtime.js'});
 await p.goto('file://'+REPO+'/index.html');await p.waitForTimeout(1800);
 const errs=await p.evaluate(()=>{try{closeOv()}catch(x){}return window.ERL||[]});
 for(const e of errs)E.push(d+' log: '+e);
 console.log('ok',d);await ctx.close()}
console.log('ERRS',JSON.stringify(E));if(E.length)process.exitCode=1;await b.close()})();
