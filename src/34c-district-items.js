/* ---- Lay out every shop's items so that each shop has one function (see 10b-districts.js) ---- */
(function(){var cat={};SH.forEach(function(h){(h.it||[]).forEach(function(it){var k=it.g?it.g+"/"+it.m:it.n;if(!cat[k])cat[k]=it})});
var PR={"美式咖啡":"coffee","拿铁拉花":"latte","包花束":"bouquet","插花摆摊":"arrange","烤面包":"bread","做蛋糕":"cake","湖边钓鱼":"fish"};
function J(n,e,ms,gain,pr){var o={n:n,e:e,ms:ms,gain:gain,pr:pr};return o}
Object.keys(PR).forEach(function(n){if(cat[n])cat[n].pr=PR[n]});
cat["做冰淇淋"]=J("做冰淇淋","🍦",40000,50,"icecream");cat["饭团"]=J("饭团","🍙",20000,22,"onigiri");cat["便当"]=J("便当","🍱",50000,62,"bento");cat["珍珠奶茶"]=J("珍珠奶茶","🧋",30000,36,"boba");cat["水果茶"]=J("水果茶","🍹",55000,70,"fruittea");cat["阳春面"]=J("阳春面","🍜",35000,42,"noodles");cat["水饺"]=J("水饺","🥟",70000,92,"dumpling");
var L={cafe:["美式咖啡","拿铁拉花","latte/solo"],flower:["包花束","插花摆摊","memory/solo"],bakery:["烤面包","做蛋糕","catch/solo"],ice:["做冰淇淋","ice/solo"],bento:["饭团","便当"],boba:["珍珠奶茶","水果茶"],noodle:["阳春面","水饺"],
ring:["套圈","ringtoss/solo","bubble/solo","pairs/solo"],play:["whack/solo","run/solo","hop/solo"],golf:["打一局","golf/solo"],arch:["arch/solo"],boat:["fishg/solo","湖边钓鱼"],piano:["piano/solo"],kite:["kite/solo"],marsh:["marsh/solo"],
draw:["draw/duo","guess/duo"],wolf:["wolf/duo","wolf/solo"],race:["race/duo"],duelarch:["archd/duo"],dragon:["boatg/duo"],camp:["camp/duo"],picnic:["picnic/duo"],stage:["concert/duo"],park:["swing/duo","bench/duo"],night:["一起吃烤串","双份珍珠奶茶","芒果冰"],carou:["carou/duo"],hotair:["hotair/duo"],flowers:["flowerp/duo"]};
Object.keys(L).forEach(function(id){var h=SHM[id];if(!h)return;h.it=L[id].map(function(k){return cat[k]}).filter(Boolean)});
/* wording: the ring stall hosts the ring toss now */
SHM.ring.d="套中有奖 · 单人小游戏";SHM.play.d="打地鼠、跑酷、云朵跳跳";SHM.golf.d="高尔夫 · 单人";SHM.arch.d="射箭练习 · 单人";SHM.boat.d="钓鱼赚钱 · 鱼可以卖给货船";SHM.camp.d="篝火夜话 · 双人";SHM.picnic.d="草坪野餐 · 双人";SHM.stage.d="听音乐会 · 双人";SHM.park.d="荡秋千、长椅看夕阳";SHM.night.d="一起吃夜市小吃 · 约会";SHM.ice.d="打工赚钱：做冰淇淋 · 叠叠乐";
})();
