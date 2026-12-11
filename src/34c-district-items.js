/* ---- Lay out every shop's items so that each shop has one function (see 10b-districts.js) ---- */
(function(){var cat={};SH.forEach(function(h){(h.it||[]).forEach(function(it){var k=it.g?it.g+"/"+it.m:it.n;if(!cat[k])cat[k]=it})});
var PR={"美式咖啡":"coffee","拿铁拉花":"latte","包花束":"bouquet","插花摆摊":"arrange","烤面包":"bread","做蛋糕":"cake","湖边钓鱼":"fish"};
function J(n,e,ms,gain,pr){var o={n:n,e:e,ms:ms,gain:gain,pr:pr};return o}
Object.keys(PR).forEach(function(n){if(cat[n])cat[n].pr=PR[n]});
cat["做冰淇淋"]=J("做冰淇淋","🍦",40000,50,"icecream");cat["饭团"]=J("饭团","🍙",20000,22,"onigiri");cat["便当"]=J("便当","🍱",50000,62,"bento");cat["珍珠奶茶"]=J("珍珠奶茶","🧋",30000,36,"boba");cat["水果茶"]=J("水果茶","🍹",55000,70,"fruittea");cat["阳春面"]=J("阳春面","🍜",35000,42,"noodles");cat["水饺"]=J("水饺","🥟",70000,92,"dumpling");
cat["草莓蛋糕"]={n:"草莓蛋糕",e:"🍰",cost:18,sw:3};cat["双人圣代"]={n:"双人圣代",e:"🍨",cost:24,sw:4};cat["热巧克力"]={n:"热巧克力",e:"☕",cost:12,sw:2};cat["马卡龙"]={n:"马卡龙",e:"🧁",cost:16,sw:3};cat["一束玫瑰"]={n:"一束玫瑰",e:"🌹",cost:25,sw:5};cat["毛绒小熊"]={n:"毛绒小熊",e:"🧸",cost:40,sw:8};cat["情侣手链"]={n:"情侣手链",e:"📿",cost:60,sw:12};cat["投币许愿"]={n:"投币许愿",e:"🪙",cost:10,sw:2};cat["放许愿灯"]={n:"放许愿灯",e:"🏮",cost:20,sw:4};cat["同心锁"]={n:"同心锁",e:"🔒",cost:30,sw:6};cat["买气球"]={n:"买气球",e:"🎈",cost:8,sw:1};cat["爆米花"]={n:"爆米花",e:"🍿",cost:10,sw:2};cat["一起放气球"]={n:"一起放气球",e:"🎈",cost:15,sw:3};
var L={dessert:["草莓蛋糕","双人圣代","热巧克力","马卡龙"],gift:["一束玫瑰","毛绒小熊","情侣手链"],wish:["投币许愿","放许愿灯","同心锁"],balloon:["买气球","爆米花","一起放气球"],cafe:["美式咖啡","拿铁拉花","latte/solo"],flower:["包花束","插花摆摊","memory/solo"],bakery:["烤面包","做蛋糕","catch/solo"],ice:["做冰淇淋","ice/solo"],bento:["饭团","便当"],boba:["珍珠奶茶","水果茶"],noodle:["阳春面","水饺"],
ring:["套圈","ringtoss/solo","bubble/solo","pairs/solo"],play:["whack/solo","run/solo","hop/solo"],golf:["打一局","golf/solo"],arch:["arch/solo"],boat:["fishg/solo","湖边钓鱼"],piano:["piano/solo"],kite:["kite/solo"],marsh:["marsh/solo"],
draw:["draw/duo","guess/duo"],wolf:["wolf/duo","wolf/solo"],race:["race/duo"],duelarch:["archd/duo"],dragon:["boatg/duo"],camp:["camp/duo"],picnic:["picnic/duo"],stage:["concert/duo"],park:["swing/duo","bench/duo"],night:["一起吃烤串","双份珍珠奶茶","芒果冰"],carou:["carou/duo"],hotair:["hotair/duo"],flowers:["flowerp/duo"]};
Object.keys(L).forEach(function(id){var h=SHM[id];if(!h)return;h.it=L[id].map(function(k){return cat[k]}).filter(Boolean)});
/* wording: the ring stall hosts the ring toss now */
SHM.ring.d="套中有奖 · 单人小游戏";SHM.play.d="打地鼠、跑酷、云朵跳跳";SHM.golf.d="高尔夫 · 单人";SHM.arch.d="射箭练习 · 单人";SHM.boat.d="钓鱼赚钱 · 鱼可以卖给货船";SHM.camp.d="篝火夜话 · 双人";SHM.picnic.d="草坪野餐 · 双人";SHM.stage.d="听音乐会 · 双人";SHM.park.d="荡秋千、长椅看夕阳";SHM.night.d="一起吃夜市小吃 · 约会";SHM.ice.d="打工赚钱：做冰淇淋 · 叠叠乐";
})();
