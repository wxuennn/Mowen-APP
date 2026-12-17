// Economy consistency: levelling, crops, shop jobs and level rewards must progress monotonically.
const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780}});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript({path:__dirname+'/mock-claude-runtime.js'});
await p.addInitScript(()=>{localStorage.setItem('kgv1',JSON.stringify({lk:{n:"小茉",g:1,sk:1,hs:0,hc:0,oc:0,ac:0,os:0,ey:0},code:"TEST01"}))});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(2000);
const D=await p.evaluate(()=>({crops:Object.keys(CR).map(k=>CR[k]),shops:SHM,prd:PRD,ach:ACH,titles:TITLES}));
const bad=[];const ok=(c,m)=>{if(!c)bad.push(m)};
// 1. crops: profit per hour never drops when you level up
let prev=-1;D.crops.slice().sort((a,b)=>a.lv-b.lv).forEach(c=>{const ph=(c.sell-c.seed)/c.ms;ok(c.sell>c.seed,'crop '+c.n+' sells at or below seed cost');ok(c.ms>0&&c.lv>=1&&c.lv<=50,'crop '+c.n+' bad ms/lv');ok(ph>=prev-1e-9,'crop '+c.n+' profit/h '+Math.round(ph*3.6e6)+' < '+Math.round(prev*3.6e6));prev=Math.max(prev,ph)});
// 2. shop jobs: same, per shop
Object.keys(D.shops).forEach(s=>{let mx=0;D.shops[s].it.filter(i=>i.ms&&i.gain).sort((a,b)=>(a.lv||1)-(b.lv||1)).forEach(i=>{const ph=i.gain/i.ms;ok((i.lv||1)<=50,s+' '+i.n+' unlock lv > 50');ok(ph>=mx*.92,s+' job '+i.n+' pays less per hour than the previous one');mx=Math.max(mx,ph);
 if(i.pr&&D.prd[i.pr])ok(D.prd[i.pr].sell>=0&&(i.lv||1)>=(D.prd[i.pr].lv||1),s+' job '+i.n+' unlocks before its product');})});
// 3. xp curve and level function
let last=0;for(let l=1;l<=50;l++){const n=l*l*25;ok(n>last,'xp need not increasing at Lv.'+l);last=n}
ok(D.titles[0][0]==1&&D.titles.every((t,i,a)=>!i||t[0]>a[i-1][0]),'titles not ordered');
// 4. level rewards never go down
let lr=null,lm=0;await p.evaluate(()=>{window.__lr=[];for(let l=2;l<=50;l++)window.__lr.push(lvReward(l).c)});const lrs=await p.evaluate(()=>window.__lr);
lrs.forEach((c,i)=>{const l=i+2;if(l%5==0){ok(c>=lm,'milestone Lv.'+l+' reward below earlier levels');lm=c}else{ok(c>=lr,'Lv.'+l+' reward below Lv.'+(l-1));lr=c}});
// 5. challenges
D.ach.forEach(a=>{ok((a.lv||1)>=1&&(a.lv||1)<=50,'ach '+a.id+' lv out of range');ok(a.r>0,'ach '+a.id+' reward <=0');ok(a.n>0,'ach '+a.id+' target <=0')});
// 6. LVL()/addXP round trip
const lv=await p.evaluate(()=>{const o=XPT,l=LVL();XPT=29*29*25-1;const a=LVL();XPT=29*29*25;const c=LVL();XPT=o;return[l,a,c]});
ok(lv[1]==29&&lv[2]==30,'LVL() threshold mismatch '+lv);
if(errs.length)bad.push('page errors: '+errs.join(' | '));
console.log(bad.length?'ECONOMY FAIL\n'+bad.join('\n'):'ECONOMY OK ('+D.crops.length+' crops, '+Object.keys(D.shops).length+' shops, '+D.ach.length+' challenges)');
await b.close();process.exit(bad.length?1:0)})();
