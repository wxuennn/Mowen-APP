/* ---- Mini-game skin: a shared watercolor frame, light, ribbon title and a small storyline for every game.
   Wraps each GAMES[id].draw / .fin once, so all 100+ games get the same polished look without touching their own art. ---- */
var STORY={
whack:{c:"👩‍🌾",i:"农场的萝卜又被地鼠偷吃啦！用小锤子守住菜地，别敲到炸弹哦。",m:["第一只地鼠被赶跑了！","它们开始慌了，继续！","菜地保住啦，地鼠们逃回了山洞。"],e:"傍晚，菜地安然无恙，你们收获了满满一筐萝卜。"},
catch:{c:"👨‍🍳",i:"面包房的烤箱突然“砰”地炸开，热腾腾的面包飞了出来，快用篮子接住！",m:["香味飘到街上了！","排队的客人越来越多！","今天的面包全卖光啦。"],e:"面包房的招牌被客人们夸上了小镇头条。"},
marsh:{c:"🧑‍🍳",i:"篝火晚会要开始了，把棉花糖烤到金黄，不要烤焦。",m:["第一串金黄的做好了。","大家围过来了！","篝火边满是甜甜的香气。"],e:"星空下，你们分着吃了最后一颗棉花糖。"},
piano:{c:"🎹",i:"小镇音乐会，轮到你们上台了，跟着音符落下的节奏弹奏。",m:["台下安静下来了。","观众跟着打起拍子！","全场起立鼓掌！"],e:"谢幕时，台下有人把花束扔上了舞台。"},
kite:{c:"🧒",i:"今天风很好，把风筝放上天，躲开乌云和小鸟，飞得越高越好。",m:["风筝离地啦！","已经飞过树梢了！","能看见整个小镇了。"],e:"风筝在晚霞里变成了一个小点。"},
golf:{c:"⛳",i:"小镇新开了一座迷你球场，一杆进洞的人能得到冠军小旗。",m:["漂亮的开球！","越来越有手感了。","冠军小旗到手！"],e:"旗子插在了你们的小屋门口。"},
memory:{c:"💐",i:"花店老板要你们照着顺序包一束花，记住花朵出现的顺序。",m:["第一束包好了。","老板直夸你们记性好。","这束花会被送去婚礼。"],e:"收到花束的新娘笑得很开心。"},
boba:{c:"🧋",i:"午后的奶茶店排起了长队，倒茶、加料、封杯，一杯都不能错。",m:["第一杯递出去了。","队伍越来越短。","有人专门来拍你们的奶茶！"],e:"关店前，老板送了你们两杯招牌奶茶。"},latte:{c:"☕",i:"咖啡店今天客人好多，拉出漂亮的花纹，别洒出来。",m:["第一杯上桌了。","有人拍照发朋友圈了！","店门口排起了长队。"],e:"打烊后，老板多给了你们一块小饼干。"},
bad:{c:"🏸",i:"公园里的羽毛球小赛开始了，别让球落地。",m:["开局很顺！","对手有点吃力了。","你们是今天的黄金搭档！"],e:"赛后一起喝了冰汽水。"},
badS:{c:"🏸",i:"一个人也能练，把球一直打回去，别让它落地。",m:["找到节奏了。","越打越稳。","这手感可以参赛了！"],e:"汗水湿了衣服，心情却很好。"},
hoop:{c:"🏀",i:"社区球场的投篮赛，你只有一分钟，抓住时机出手。",m:["热身结束！","手感火热！","全场都在为你欢呼。"],e:"计分牌上的名字被擦掉，重新写成了你的。"},
bowl:{c:"🎳",i:"保龄球馆的霓虹灯亮起来了，把十个瓶子一次打倒。",m:["漂亮的第一球。","瓶子倒得噼里啪啦。","全中！灯光为你闪烁。"],e:"店员送来了一张“全场最佳”贴纸。"},
puzzle:{c:"🧩",i:"阁楼里找到一盒旧拼图，拼完会看见一个小秘密。",m:["边框拼好了。","图案渐渐清晰了。","原来是小镇的老照片！"],e:"你们把照片贴在了家里的墙上。"},
ktv:{c:"🎤",i:"KTV 包间的灯球转起来了，跟着节奏唱出这首歌。",m:["开嗓成功。","高音上去啦！","全场都在跟着合唱！"],e:"唱完后，你们是今晚的麦霸。"},
fishfeed:{c:"🐠",i:"水族馆的小鱼饿坏了，把鱼食撒给每一条小鱼。",m:["小鱼围了过来。","大家都在抢食！","水族馆里一片热闹。"],e:"最小的那条鱼偷偷对你吐了个泡泡。"},
cakedeco:{c:"🍰",i:"今天是重要的纪念日，给蛋糕裱上最漂亮的花。",m:["第一朵奶油花开了。","蛋糕越来越好看。","插上蜡烛，许个愿吧。"],e:"蜡烛吹灭的一瞬，大家一起鼓掌。"},
giftwrap:{c:"🎁",i:"节日前夜，包出一份漂亮的礼物，丝带要系得整整齐齐。",m:["包装纸裁好了。","蝴蝶结很漂亮。","这份礼物让人舍不得拆。"],e:"礼物被悄悄放到了门口。"},
coinwish:{c:"🪙",i:"许愿池边，把硬币投进池心，愿望就会被听见。",m:["第一枚落水了。","水面泛起了光。","愿望被听见啦。"],e:"池底的硬币闪了一下。"},
inflate:{c:"🎈",i:"生日派对要开始了，把气球吹到刚刚好，别吹爆。",m:["第一个气球飘起来了。","房间越来越热闹。","整个屋顶都是气球！"],e:"小寿星推开门，被惊喜吓了一跳。"},
shelve:{c:"📚",i:"书店的书架乱成一团，按颜色和书脊归好位。",m:["一排整齐了。","书店恢复了模样。","老板泡了杯茶谢你们。"],e:"最后一本书轻轻插进了缝隙。"},
nails:{c:"💅",i:"约会前的小仪式，给对方涂一个独一无二的指甲。",m:["底色上好了。","亮片闪起来了。","满手都是小宇宙。"],e:"晒完手后，两个人都笑了。"},
gemcut:{c:"💎",i:"矿洞里挖出了一块原石，沿着纹路小心切开。",m:["第一刀很稳。","棱面开始闪光。","一颗完美的宝石诞生了。"],e:"宝石被放进了你们的收藏盒。"},
dolphin:{c:"🐬",i:"海豚剧场的演出开始，让它跃过一个个圆环。",m:["第一个圈跳过了！","观众开始欢呼。","海豚向观众鞠躬。"],e:"演出结束，海豚给你溅了一身水。"},
bbq:{c:"🍢",i:"夜市的烤串摊，翻面要及时，火候要刚好。",m:["香味出来了。","摊前排起了队。","收摊时锅里一串不剩。"],e:"最后一串被你们分着吃了。"},
petspa:{c:"🐾",i:"宠物今天要做 SPA，轻轻地给它洗澡和按摩。",m:["泡泡浴开始。","它舒服得眯起了眼睛。","小家伙全身香喷喷。"],e:"洗完澡它蹭了蹭你们的手。"},
maze:{c:"🌿",i:"古老的迷宫里藏着星星，找到它们再走出去。",m:["拿到第一颗星！","星光指引着方向。","星星全部集齐，出口亮了。"],e:"迷宫的大门在你们身后合上了。"},
boatrun:{c:"⛵",i:"海浪越来越大，驾着小船躲开礁石冲向灯塔。",m:["出港了。","浪越来越高！","灯塔就在前面！"],e:"靠岸时，天边出现了彩虹。"},
lostpet:{c:"🔎",i:"邻居的小宠物不见了，顺着脚印和铃铛声找到它。",m:["发现了第一个线索。","铃铛声近了。","它在花丛里睡着了！"],e:"小宠物被送回了家，邻居送来一篮苹果。"},
gsoko:{c:"📦",i:"仓库里的礼物要送到指定位置，推箱子要动脑筋。",m:["第一个箱子到位。","越来越顺手了。","全部送达！"],e:"仓库重新整齐了。"},
scratch:{c:"🎟️",i:"刮刮乐刮开银色涂层，看看今天的运气。",m:["露出一点图案了。","有点眼熟…","运气不错！"],e:"不管中没中，刮的过程就很开心。"},
pairs:{c:"🃏",i:"花卉牌被盖住了，翻开找到成对的花。",m:["配对成功！","记性不错。","整个花园都配好了。"],e:"花园里的牌慢慢翻过来，开满了花。"},
bubble:{c:"🫧",i:"天空飘满泡泡，连成同色的一串，让它们一起破掉。",m:["连起来了！","泡泡越来越多。","彩虹般的泡泡雨！"],e:"泡泡一个个飘向了远方。"},
hop:{c:"🐻",i:"在云朵上一路向上跳，别掉下去。",m:["离地面越来越远。","风从耳边吹过。","已经能摸到星星了！"],e:"云朵托着你轻轻落地。"},
run:{c:"🐶",i:"小狗要穿过小镇的街道，一路躲开障碍。",m:["起跑漂亮！","加速了！","它冲过了终点线！"],e:"终点处，主人张开了怀抱。"},
fishg:{c:"🎣",i:"清晨的湖边很安静，等鱼咬钩的那一刻再拉杆。",m:["第一条上钩了。","今天鱼很活跃。","满满一桶鱼！"],e:"夕阳下，你们数了数鱼桶里的收获。"},
arch:{c:"🏹",i:"靶场的风有点大，瞄准红心，稳住呼吸。",m:["第一箭上靶了！","箭箭靠近红心。","正中红心！"],e:"靶子上的箭排成了一朵花。"},
claw:{c:"🧸",i:"夹娃娃机里有只你们一直想要的小熊，抓住它。",m:["差一点点！","夹子抬起来了。","小熊掉进出口了！"],e:"小熊被抱着回家，成了床头的新成员。"},
ice:{c:"🍦",i:"冰淇淋塔越叠越高，对准甜筒，别让它倒。",m:["第一层稳住。","塔越来越高。","摩天大冰淇淋！"],e:"路过的小朋友都停下来看。"},
ringtoss:{c:"⭕",i:"夜市的套圈摊，瞄准心仪的奖品。",m:["差一点就套中！","摊主笑了。","大奖被你们套走了！"],e:"摊主送了你们一个小挂件。"},
lantern:{c:"🏮",i:"夜市挂满了灯笼，摘下最亮的几盏。",m:["第一盏摘下了。","灯光洒了一地。","手里捧满了暖光。"],e:"灯笼被挂在了你们的窗边。"},
petplay:{c:"🐾",i:"宠物今天特别想玩，陪它玩一会儿吧。",m:["它兴奋地摇起尾巴。","玩得满头大汗。","它躺在你们脚边睡着了。"],e:"它蹭了蹭你们，今天很开心。"}
};
STORY.badS=STORY.badS;
var SKIN_NO={draw:1,wolf:1,mj1:1,mj4:1,mjd1:1,mjd4:1,ludo:1,ludod:1,piano:1};
function skinSt(def){return def.st||null}
function skinFrame(c,w,h,t){
 /* soft vignette */
 var gr=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.8);gr.addColorStop(0,"rgba(255,244,225,0)");gr.addColorStop(1,"rgba(108,52,72,.24)");c.fillStyle=gr;c.fillRect(0,0,w,h);
 /* warm top light */
 var tl=c.createLinearGradient(0,0,0,h*.35);tl.addColorStop(0,"rgba(255,236,190,.28)");tl.addColorStop(1,"rgba(255,236,190,0)");c.fillStyle=tl;c.fillRect(0,0,w,h*.35);
 /* drifting motes */
 for(var i=0;i<14;i++){var sp=.012+(i%5)*.004,px=((i*137.5+t*sp*60*9)%1000)/1000*(w+40)-20,py=((i*71+t*(4+i%4)*3)%(h+40))-20,a=.18+.16*Math.sin(t*1.3+i);c.globalAlpha=Math.max(0,a);c.fillStyle=i%3?"#fff6d8":"#ffd0e0";c.beginPath();c.arc(px,(py+h)%h,1.4+(i%3)*.9,0,7);c.fill()}c.globalAlpha=1;
 /* double frame */
 var m=5;c.lineWidth=4;var fg=c.createLinearGradient(0,0,w,h);fg.addColorStop(0,"#f7c9a6");fg.addColorStop(.5,"#ffe7c4");fg.addColorStop(1,"#e8a98f");c.strokeStyle=fg;c.beginPath();c.moveTo(m+22,m);c.arcTo(w-m,m,w-m,h-m,22);c.arcTo(w-m,h-m,m,h-m,22);c.arcTo(m,h-m,m,m,22);c.arcTo(m,m,w-m,m,22);c.closePath();c.stroke();
 c.lineWidth=1.2;c.strokeStyle="rgba(255,255,255,.7)";var n=m+4;c.beginPath();c.moveTo(n+18,n);c.arcTo(w-n,n,w-n,h-n,18);c.arcTo(w-n,h-n,n,h-n,18);c.arcTo(n,h-n,n,n,18);c.arcTo(n,n,w-n,n,18);c.closePath();c.stroke();
 /* corner blossoms */
 [[16,16],[w-16,16],[16,h-16],[w-16,h-16]].forEach(function(q,i){c.save();c.translate(q[0],q[1]);c.rotate(t*.3+i);for(var k=0;k<5;k++){c.rotate(Math.PI*2/5);c.fillStyle="#ffc4d6";c.beginPath();c.ellipse(0,-4.5,2.6,4.2,0,0,7);c.fill()}c.fillStyle="#ffe08a";c.beginPath();c.arc(0,0,2.1,0,7);c.fill();c.restore()})
}
function skinRibbon(c,w,G){var D=G.def,txt=(D.e&&D.n.indexOf(D.e)<0?D.e+" ":"")+D.n,sm=skinMsg(G);c.save();if(sm){txt=sm;c.font="bold 12px sans-serif";var mw=w-120;while(c.measureText(txt).width>mw&&txt.length>5)txt=txt.slice(0,-2);if(txt!=sm)txt+="…"}else c.font="bold 14px sans-serif";var tw=c.measureText(txt).width+34,x=w/2-tw/2,y=12;
 c.fillStyle="#d98a7a";c.beginPath();c.moveTo(x-14,y+5);c.lineTo(x+6,y+5);c.lineTo(x+6,y+27);c.lineTo(x-14,y+27);c.lineTo(x-7,y+16);c.closePath();c.fill();c.beginPath();c.moveTo(x+tw+14,y+5);c.lineTo(x+tw-6,y+5);c.lineTo(x+tw-6,y+27);c.lineTo(x+tw+14,y+27);c.lineTo(x+tw+7,y+16);c.closePath();c.fill();
 var gg=c.createLinearGradient(0,y,0,y+28);gg.addColorStop(0,"#ffb7a0");gg.addColorStop(1,"#f08f86");c.shadowColor="rgba(120,50,50,.35)";c.shadowBlur=6;c.shadowOffsetY=2;c.fillStyle=gg;rr(c,x,y,tw,28,10,gg);c.shadowColor="transparent";
 c.setLineDash([3,3]);c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=1;c.beginPath();c.moveTo(x+8,y+4);c.lineTo(x+tw-8,y+4);c.moveTo(x+8,y+24);c.lineTo(x+tw-8,y+24);c.stroke();c.setLineDash([]);
 c.fillStyle="#fff";c.textAlign="center";c.fillText(txt,w/2,y+19);c.restore()}
/* story lines replace the ribbon title for a moment, so they never cover the playfield */
function skinMsg(G){var S=STORY[G.id];if(!S||G.xpre||G.ended)return null;var st=G.def.st;if(!st)return null;var lv=[Math.ceil(st[0]*.4),st[0],st[1]];if(G.skL===undefined)G.skL=-1;for(var i=2;i>=0;i--)if(G.score>=lv[i]&&i>G.skL){G.skL=i;G.skT=G.t;G.skM=S.c+" "+S.m[i];break}if(G.skM&&G.t-G.skT<2.8)return G.skM;return null}
function skinStory(){}
(function(){Object.keys(GAMES).forEach(function(id){var D=GAMES[id];if(!D||D.__sk||SKIN_NO[id])return;D.__sk=1;var od=D.draw;if(od)D.draw=function(c,w,h,t,G){od.call(D,c,w,h,t,G);c.save();skinFrame(c,w,h,t);c.restore();skinStory(c,w,h,G)};
 var of=D.fin;var S=STORY[id];if(of&&S)D.fin=function(G){var r=of.call(D,G);try{if(r&&r.lines&&!G.duo&&G.score>0)r.lines.unshift("📖 "+S.e)}catch(e){}return r}})})();

var _gs0=gmStart;gmStart=function(){var r=_gs0.apply(this,arguments);try{var q=$("gq"),sl=G&&!G.duo;q.textContent="";q.classList.toggle("pz",!!sl)}catch(e){}return r};

var _gpre=gmPre;gmPre=function(){_gpre();try{var S=STORY[G.id];if(S&&!G.duo&&G.xpre!=3){var e=$("gres");e.innerHTML=e.innerHTML.replace("</b>",'</b><div style="margin:6px 0 2px;font-size:13px;color:#8a5a4a;line-height:1.5">'+S.c+" "+S.i+"</div>")}}catch(x){}};

/* ---- Duo games: missing guides, plus story lines so every duo game gets the same ribbon narration as solo games ---- */
(function(){
var HOW={
 order:["每人从菜单里最多点 5 道菜，点「确认点单」后等 TA 点好","上菜后点盘子喂 TA，每盘吃 3 口得 1 分","两个人点了一样的菜会额外加分，看看你们的口味有多像"],
 swing:["在秋千荡到最高处时点屏幕，秋千会越荡越高","两个人荡得一样高、一样快的时候，默契值会上升","坚持 40 秒，默契值越高奖励越多"],
 draw:["这是你们共用的画板，两个人画的内容会实时出现","先选颜色和粗细，再用手指出画，TA 那边马上就能看到","画完了点「✅」结束，一起完成一幅作品"],
 quiz:["每一题先选出你自己的答案，再猜 TA 会选哪一个","两个人都答好后揭晓，猜对了得 1 分默契","一共 5 题，看看你们有多心有灵犀"],
 race:["夜空里会一颗颗落下星星，趁它亮着快点它","落下的 0.6 秒内点到 3 分，1.2 秒内 2 分，再晚只有 1 分","30 秒内和 TA 比一比谁抢到的星星多"],
 boatg:["鼓点响起时，船底的金色圆环会不断收紧","圆环收到最小的时候点屏幕，跟着鼓点一起划桨","越准划得越快，完美 +3 分还能连击，30 秒冲过终点"],
 archd:["两个人轮流射箭，每人 6 支箭，比一比谁的总分高","靶子在上下移动，瞄准线也在动，看准时机点击射箭","红心 10 分，越往外分越低"]
};
Object.keys(HOW).forEach(function(id){var D=GAMES[id];if(D&&!D.how)D.how=HOW[id]});

var S=typeof STORY!="undefined"?STORY:null;if(!S)return;
var ADD={
 race:{c:"⭐",i:"小镇的夜空下起了星星雨，和 TA 比一比谁抢得多！",m:["第一颗星星收入囊中！","越抢越顺手！","TA 开始着急啦！"],e:"星星雨停了，你们把抢到的星星装进了口袋。"},
 boatg:{c:"🐉",i:"龙舟要靠两个人的节奏，鼓点响起的瞬间一起划！",m:["桨声整齐了！","船越来越快了！","岸边的人在欢呼！"],e:"冲过终点线，龙舟慢慢靠岸。"},
 order:{c:"🍽️",i:"纪念日晚餐，两个人各点最多 5 道菜，上菜后互相喂饭。",m:["菜单翻到第二页…","你们的口味越来越像了。","桌上的菜都快被吃光了。"],e:"服务员收走了最后一只盘子。"},
 swing:{c:"🌳",i:"公园里的老秋千，在荡到最高处时点一下，和 TA 荡得一样高默契值就会上涨。",m:["秋千荡高了一点点。","风从耳边吹过。","两个秋千的影子叠在了一起。"],e:"夕阳把秋千的影子拉得很长。"},
 draw:{c:"🎨",i:"画室的黑板是你们共用的，两个人画的东西会实时出现。",m:["第一笔落在画板上。","画面越来越热闹了。","这幅画值得收藏起来。"],e:"画好的作品被小心收进了相册。"},
 quiz:{c:"💭",i:"心有灵犀问答：先说出自己的答案，再猜 TA 会怎么选。",m:["第一题答对了！","你们想得越来越一样。","简直就像同一个人！"],e:"五道题答完，你们相视一笑。"},
 archd:{c:"🏹",i:"两个人轮流射箭，比一比谁射得更准。",m:["第一箭上靶了！","手感来了！","靶心被你射穿了！"],e:"比赛结束，裁判在靶子上画了一圈。"},
 hoopd:{c:"🏀",i:"两个人轮流投篮，每人 10 球，比一比谁投得准。",m:["第一球空心入网！","手感火热！","全场都在为你们欢呼。"],e:"球馆的灯一盏盏熄灭了。"},
 bowld:{c:"🎳",i:"保龄球对决，两个人轮流投球比总分。",m:["漂亮的第一球。","瓶子倒得噼里啪啦。","全中！灯光为你闪烁。"],e:"店员送来两张「全场最佳」贴纸。"},
 puzzled:{c:"🧩",i:"拼图比赛开始了，看谁先把图案拼完整。",m:["边框拼好了。","图案渐渐清晰了。","原来是小镇的老照片！"],e:"两个人同时按下了最后一块拼图。"},
 cakedecod:{c:"🍰",i:"裱花比拼：两个人轮流做蛋糕，谁做得又快又好？",m:["第一朵奶油花开了。","蛋糕越来越好看。","插上蜡烛，许个愿吧。"],e:"评委给两份蛋糕都打了满分。"},
 giftwrapd:{c:"🎁",i:"礼物包装赛，看谁包得又快又漂亮。",m:["包装纸裁好了。","蝴蝶结很漂亮。","这份礼物让人舍不得拆。"],e:"礼物被悄悄放到了门口。"},
 coinwishd:{c:"🪙",i:"一起在许愿池边投硬币，愿望会被听见。",m:["第一枚落水了。","水面泛起了光。","愿望被听见啦。"],e:"池底的硬币闪了一下。"},
 inflated:{c:"🎈",i:"气球比赛：看谁的气球吹得大又不会爆。",m:["第一个气球飘起来了。","房间越来越热闹。","整个屋顶都是气球！"],e:"小寿星推开门，被惊喜吓了一跳。"},
 shelved:{c:"📚",i:"整理书架比拼，看谁归位得又快又准。",m:["一排整齐了。","书店恢复了模样。","老板泡了杯茶谢你们。"],e:"最后一本书轻轻插进了缝隙。"},
 nailsd:{c:"💅",i:"美甲比拼：按色卡给客人涂指甲，看谁涂得又快又准。",m:["底色上好了。","亮片闪起来了。","满手都是小宇宙。"],e:"晒完手后，两个人都笑了。"},
 gemcutd:{c:"💎",i:"宝石切割赛：两个人一起切原石，看谁的切面更漂亮。",m:["第一刀很稳。","棱面开始闪光。","一颗完美的宝石诞生了。"],e:"宝石被放进了你们的收藏盒。"},
 dolphind:{c:"🐬",i:"海豚表演赛：两个人轮流指挥海豚跳圈。",m:["第一个圈跳过了！","观众开始欢呼。","海豚向观众鞠躬。"],e:"演出结束，海豚给你溅了一身水。"},
 bbqd:{c:"🍢",i:"烤串大作战：两个人比赛谁烤得最好。",m:["香味出来了。","摊前排起了队。","收摊时锅里一串不剩。"],e:"最后一串被你们分着吃了。"},
 mazed:{c:"🌿",i:"迷宫竞速：和 TA 同时出发，看谁先找到星星走出迷宫。",m:["拿到第一颗星！","星光指引着方向。","出口亮起来了！"],e:"迷宫的大门在你们身后合上了。"},
 boatrund:{c:"⛵",i:"小船竞渡：和 TA 比一比谁冲得更远。",m:["出港了。","浪越来越高！","灯塔就在前面！"],e:"靠岸时，天边出现了彩虹。"},
 lostpetd:{c:"🔎",i:"一起找宠物：两个人轮流翻找灌木丛，别让 TA 先找到。",m:["发现了第一个线索。","铃铛声近了。","它在花丛里睡着了！"],e:"小宠物被送回了家，邻居送来一篮苹果。"},
 gsokod:{c:"📦",i:"搬礼物竞赛：看谁先把礼物推到目标点。",m:["第一个箱子到位。","越来越顺手了。","全部送达！"],e:"仓库重新整齐了。"},
 ktvd:{c:"🎤",i:"KTV 对唱，跟着音符条一起唱出这首歌。",m:["开嗓成功。","高音上去啦！","全场都在跟着合唱！"],e:"唱完后，你们是今晚的麦霸。"},
 mj1:{c:"🀄",i:"麻将组队局，两个人轮流摸牌打牌，凑成胡牌。",m:["第一组顺子成了！","牌越来越顺了。","胡牌了！"],e:"牌局结束，大家约定下次再来。"},
 mjd1:{c:"🀄",i:"麻将组队局，两个人轮流摸牌打牌，凑成胡牌。",m:["第一组顺子成了！","牌越来越顺了。","胡牌了！"],e:"牌局结束，大家约定下次再来。"},
 mj4:{c:"🀄",i:"东风局麻将，四小局比总点数。",m:["第一局坐庄。","手气不错！","东风局打完，点数领先！"],e:"牌局结束，大家约定下次再来。"},
 mjd4:{c:"🀄",i:"东风局麻将，四小局比总点数。",m:["第一局坐庄。","手气不错！","东风局打完，点数领先！"],e:"牌局结束，大家约定下次再来。"}
};
Object.keys(ADD).forEach(function(id){if(GAMES[id]&&!S[id])S[id]=ADD[id]});
})();
