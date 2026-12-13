/* ---- Werewolf: slower pacing, a way to speak in the day discussion, and a safer first night ---- */
(function(){
var D=GAMES.wolf;if(!D||D.fx2)return;D.fx2=1;
var oph=D.ph,otoTalk=D.toTalk,odawn=D.dawn,obv=D.bv,ostep=D.step,otap=D.tap,odraw=D.draw;
/* longer phases so the log can be read */
D.ph=function(G,ph,tm){oph(G,ph,ph=="dawn"?6:ph=="result"?7.5:tm)};
/* bot chatter: one line every 3.4 s instead of 1.5 s, and the discussion lasts longer */
D.toTalk=function(G){otoTalk(G);G.hsus={};var i=0;G.tq.forEach(function(q){q.t=G.t+1.2+i*3.4;i++});G.dl=G.t+Math.max(26,G.tq.length*3.4+20);G.S.tm=Math.ceil(G.dl-G.t);G.sayT={}};
/* first night: bot wolves never pick the human players */
D.dawn=function(G){var s=G.S;if(s.d==0&&G.na.w==null){var wolves=D.alive(G,function(i){return s.ro[i]==1}),allBot=wolves.every(function(i){return!s.hm[i]});if(allBot){var c=D.alive(G,function(i){return s.ro[i]!=1&&!s.hm[i]});if(c.length)G.na.w=D.pk(c)}}odawn(G)};
/* what the human says shapes how the bots vote */
D.bv=function(G,b){var s=G.S,best=-1,mx=0;for(var k in G.hsus||{}){k=+k;if(!s.al[k]||k==b)continue;if(s.ro[b]==1&&s.ro[k]==1)continue;if(G.hsus[k]>mx){mx=G.hsus[k];best=k}}if(best>=0&&Math.random()<Math.min(.75,.28*mx))return best;var r=obv(G,b),n=0;while(s.d<=1&&s.hm[r]&&!(G.hsus&&G.hsus[r])&&n++<3&&Math.random()<.7)r=obv(G,b);return r};
D.say=function(G,seat,k,t){var s=G.S;if(s.ph!="talk"||!s.al[seat])return;G.sayT=G.sayT||{};if(G.t-(G.sayT[seat]||-9)<2.2)return;G.sayT[seat]=G.t;var nm=wfName(G,seat),bots=D.alive(G,function(i){return!s.hm[i]&&i!=seat}),rep,tx;
 if(k=="good"){tx="我是好人，大家别怀疑我"}
 else if(k=="sus"&&t>=0&&s.al[t]&&t!=seat){G.hsus=G.hsus||{};G.hsus[t]=(G.hsus[t]||0)+1;tx="我觉得 "+wfName(G,t)+" 有点可疑";if(bots.length&&Math.random()<.8){var b=D.pk(bots);rep=(s.ro[b]==1&&s.ro[t]==1)?"我觉得 "+nm+" 才可疑…":["我同意，"+wfName(G,t)+" 确实怪怪的","嗯…我再想想，好像有点道理"][Math.floor(Math.random()*2)];G.tq.unshift({t:G.t+1.8,s:"💬 "+wfName(G,b)+"："+rep})}}
 else if(k=="seer"&&s.ro[seat]==2&&t>=0&&s.ck[t]!=null){var wf=s.ck[t]==1;tx="我是预言家！我验了 "+wfName(G,t)+"，是"+(wf?"狼人":"好人")+"！";G.bcl=G.bcl||{};G.bcl2=G.bcl2||{};if(wf){G.bcl[seat]=1;G.bcl2[seat]=t;G.hsus=G.hsus||{};G.hsus[t]=(G.hsus[t]||0)+3}else{G.hsus=G.hsus||{};G.hsus[t]=0}if(bots.length&&Math.random()<.8)G.tq.unshift({t:G.t+1.8,s:"💬 "+wfName(G,D.pk(bots))+"："+(wf?"那今天就投 "+wfName(G,t)+" 吧！":"好，那我们再找找别人")})}
 else return;D.log(G,"💬 "+nm+"："+tx);if(G.hh&&seat==0)snd("tap")};
D.step=function(G,dt){if(G.hh&&G.t>=0){var p=pgm();if(p&&p.a&&p.a.k&&p.a.q>G.lq&&p.a.n==G.S.pn)D.say(G,1,p.a.k,p.a.t)}ostep(G,dt)};
function chips(G){var w=G.w,h=G.h,s=G.S,me=G.me,seer=s.ro[me]==2,list=[{k:"good",l:"🗣 我是好人"},{k:"sus",l:"👉 怀疑选中"}];if(seer)list.push({k:"seer",l:"🔮 报验人"});if(G.hh)list.push({k:"go",l:"🗳 开始投票"});var gap=6,cw=(w-16-gap*(list.length-1))/list.length;return list.map(function(q,i){q.x=8+i*(cw+gap);q.y=h-54;q.w=cw;q.h=40;return q})}
D.tap=function(G,x,y){var s=G.S;if(G.t<0)return;if(s.ph=="talk"&&s.al[G.me]){var i,cs=chips(G);for(i=0;i<cs.length;i++){var q=cs[i];if(x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h){snd("tap");buz();if(q.k=="go"){if(G.hh){G.tq.length=0;D.toVote(G)}return}var t=q.k=="good"?-1:G.my;if(q.k=="sus"&&(t<0||t==G.me)){toast("先点一张头像选一个人");return}if(q.k=="seer"){var ck=-1;for(var j=0;j<6;j++)if(s.ck[j]!=null&&s.al[j]&&(ck<0||s.ck[j]==1))ck=j;if(ck<0){toast("你还没有验过人");return}t=ck}if(G.hh)D.say(G,0,q.k,t);else{G.q++;G.ac={n:s.pn,q:G.q,t:t,k:q.k}}return}}for(i=0;i<6;i++)if(inR(D.cd(G,i),x,y)&&i!=G.me&&s.al[i]){G.my=i;snd("tap");return}return}otap(G,x,y)};
D.draw=function(c,w,h,t,G){odraw(c,w,h,t,G);var s=G.S;if(s.ph=="talk"&&s.al[G.me]){c.fillStyle="#ffc9b8";c.fillRect(0,h-60,w,60);var cs=chips(G);c.textAlign="center";c.font="bold 13px sans-serif";cs.forEach(function(q){var dis=q.k=="sus"&&G.my<0;rr(c,q.x,q.y+3,q.w,q.h,14,"rgba(0,0,0,.1)");rr(c,q.x,q.y,q.w,q.h,14,dis?"#f4dcd2":q.k=="go"?"#ff7a99":"#fff");c.fillStyle=q.k=="go"?"#fff":dis?"#b8988c":"#6b3f3a";c.fillText(q.l,q.x+q.w/2,q.y+25)});}};
})();
