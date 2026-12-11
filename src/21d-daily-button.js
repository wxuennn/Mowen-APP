/* ---- 🎁 Daily button (next to Settings): login streak + today's tasks in one place ---- */
function dailyOpen(){return!!ref&&MYLG.d!=iso()}
function daily(){dqEnsure();var td=iso(),y=iso(new Date(Date.now()-864e5)),claimed=MYLG.d==td,cur=claimed?MYLG.n:(MYLG.d==y?(MYLG.n%7)+1:1),h='<b style="font-size:18px">🎁 每日</b><div class="hsec">📆 登录奖励</div><div class="card2 lgc"><div class="lgr">';
LGR.forEach(function(r,i){var n=i+1,st=n<cur||(claimed&&n==cur)?"d":n==cur?"n":"";h+='<div class="lgd '+st+'"><i>'+(st=="d"?"✅":n==7?"🎁":"🪙")+"</i><span>第"+n+"天</span><b>+"+r+"</b></div>"});
h+='</div>'+(claimed?'<div class="sub" style="text-align:center;margin:8px 0 0">今天已领取 ✅ 明天是第 '+((cur%7)+1)+" 天（+"+LGR[cur%7]+"🪙）</div>":'<div style="text-align:center;margin-top:8px"><button class="btn" data-h="lgc:'+cur+'">领取今天 +'+LGR[cur-1]+"🪙</button></div>")+"</div>";
h+='<div class="hsec">📅 今日任务（每天刷新）</div>';var done=0;dqList().forEach(function(q,i){var c=Math.min(MYDQ.c[q.k]||0,q.n),cl=MYDQ.cl[i];if(cl)done++;h+='<div class="ent"><b>'+q.t+" "+c+"/"+q.n+'<div class="barbg"><div style="width:'+Math.round(c/q.n*100)+'%"></div></div></b>'+(cl?"<span>✅</span>":c>=q.n?'<button class="btn" data-h="dqc:'+i+'">领 '+q.r+"🪙</button>":'<span class="sub">'+q.r+"🪙</span>")+"</div>"});
h+='<div class="ent"><b>全部完成奖励 '+done+"/5</b>"+(MYDQ.cl.b?"<span>✅</span>":done>=5?'<button class="btn" data-h="dqb">领 100🪙</button>':'<span class="sub">100🪙</span>')+"</div>";
ov(h,"daily");dyBadge()}
function dyN(){dqEnsure();var n=dailyOpen()?1:0,done=0;dqList().forEach(function(q,i){if(MYDQ.cl[i])done++;else if((MYDQ.c[q.k]||0)>=q.n)n++});if(done>=5&&!MYDQ.cl.b)n++;return n}
function dyBadge(){var el=$("dyb");if(!el)return;var s=el.querySelector(".bdg"),n=0;try{n=dyN()}catch(e){}if(!n){if(s)s.remove();return}if(!s){s=document.createElement("s");s.className="bdg";el.appendChild(s)}s.textContent=n}
$("dyb").onclick=function(){em.style.display="none";daily()};setInterval(dyBadge,1500);
