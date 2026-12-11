/* ---- Games cost a small entry fee, so the coins earned from work have somewhere to go (games still only give closeness) ---- */
var GMFREE={petplay:1};
function gmFeeOf(id,duo){var d=GAMES[id];if(!d||GMFREE[id])return 0;return d.scene?12:duo?8:5}
var _gmStart0=gmStart;
gmStart=function(id,duo,seed){var f=gmFeeOf(id,duo);if(f){if(S.coins<f){toast("金币不够啦，入场要 "+f+"🪙，去打工赚一点吧");return}S.coins-=f;save(["coins"]);toast("入场 -"+f+"🪙")}return _gmStart0(id,duo,seed)};
var _gmInvite0=gmInvite;
gmInvite=function(id){var f=gmFeeOf(id,true);if(f&&S.coins<f){toast("金币不够啦，入场要 "+f+"🪙，去打工赚一点吧");return}return _gmInvite0(id)};
