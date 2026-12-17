/* ---- Today board: daily deal, lucky crop, visitor, sky event and festival, shown at the top of the phone ---- */
function todayItems(){var o=[],dl=dayDeal(),sh=dl&&SHM[dl.s],lc=CR[luckyCrop()],v=visitor(),e=evnt();
if(SEAS&&SEHI[SEAS])o.push({e:SEMO[SEAS][0],t:SEHI[SEAS].replace(/^\S+\s/,"")});
if(sh)o.push({e:"🏷️",t:sh.e+" "+sh.n+" 今日 <b>"+Math.round(dl.p*10)+" 折</b>",go:{x:sh.x,y:sh.y+70,a:"s:"+sh.id}});
if(lc)o.push({e:"🍀",t:"幸运作物 "+lc.e+" "+(lc.n||"")+" 收获 <b>×2</b>"});
if(CODE){if(goalIsDone())o.push({e:"🎯",t:"今日小目标已完成 ✅"+(goalPhotoTaken()?" 合影已留念":""),hot:!goalPhotoTaken(),act:goalPhotoTaken()?"":"gl:ph",al:"去合影"});else o.push({e:"🎯",t:"今日小目标：一起收获/送货 <b>"+goalProg()+"/10</b>，完成后每人 +30🪙"})}
var vd=(MYAC.vs||"")==v.k;o.push({e:v.e,t:vd?"今天的来访者已经收到你们的心意啦":"来访者 "+v.e+" 在小镇里等你们",go:vd?null:{x:v.x,y:v.y+40,a:null},hot:!vd});
if(e){var ed=(MYAC.ev||"")==e.k;if(!ed)o.push({e:e.e,t:"天上出现了"+["流星","彩虹","旅行商队"][e.ty]+"，去找找看",go:{x:e.x,y:e.y+40,a:null},hot:1})}
return o}
function todayCard(){var it=todayItems().slice(0,4),h='<div class="hsec">📣 今日动态</div><div class="card2 tdy">';it.forEach(function(x,i){h+='<div class="tdr'+(x.hot?" hot":"")+'"><span class="tde">'+x.e+'</span><span class="tdt">'+x.t+"</span>"+(x.go?'<button class="ch tdg" data-td="'+i+'">去看看</button>':"")+(x.act?'<button class="ch tdg" data-h="'+x.act+'">'+x.al+"</button>":"")+"</div>"});return h+"</div>"}
function todayN(){var n=0;if(CODE&&goalIsDone()&&!goalPhotoTaken())n++;var v=visitor(),e=evnt();if((MYAC.vs||"")!=v.k)n++;if(e&&(MYAC.ev||"")!=e.k)n++;if(MYAC.dl!=iso()&&dayDeal())n++;return n}
function phBadge(){var el=$("emb");if(!el)return;var s=el.querySelector(".bdg"),n=0;if(!n){if(s)s.remove();return}if(!s){s=document.createElement("s");s.className="bdg";el.appendChild(s)}s.textContent=n}
setInterval(function(){try{phBadge()}catch(e){}},2000);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-td]");if(!b)return;var x=todayItems()[+b.dataset.td];if(!x||!x.go)return;closeOv();if(sc!="w"){toast("先回到小镇地图，再去找 TA 吧");return}camFree=null;tgt={x:x.go.x,y:x.go.y,a:x.go.a};toast("出发～走到那里点一下就行")},true);
/* settings gets the help + report entries that used to crowd the dock */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#gdq,#rpq");if(!b||ovMode!="gear")return;if(b.id=="gdq")guide();else repUI()},true);
setInterval(function(){try{var el=$("gear");if(!el)return;var s=el.querySelector(".bdg"),n=ERL.length;if(!n){if(s)s.remove();return}if(!s){s=document.createElement("s");s.className="bdg";el.appendChild(s)}s.textContent=n}catch(e){}},1500);

/* a locked letter that reaches its opening date tells the receiver once */
var LUT={};setInterval(function(){try{if(typeof LET=="undefined"||!LET)return;var n=Date.now();LET.forEach(function(l){if(l.f!=uid&&!l.rd&&l.op>0&&l.op<=n&&n-l.op<864e5*2&&!LUT[l.id]){LUT[l.id]=1;if(l.t<l.op-6e4)toast("💌 "+pName()+" 的信可以拆开啦")}else if(l.op<=n)LUT[l.id]=1})}catch(e){}},30000);
