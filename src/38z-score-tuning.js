/* ---- Star thresholds ([2 stars, 3 stars]) checked against bots: idle play and random taps/drags must not reach 3 stars,
        and every 3-star threshold must stay reachable (below the best possible score where that is capped) ---- */
(function(){
var T={petspa:[40,60],latte:[26,42],giftwrap:[20,34],cakedeco:[36,66],arch:[32,50],claw:[32,52],ice:[14,28],ringtoss:[20,40],kite:[60,120],golf:[45,90],bubble:[230,420],run:[150,260],fishg:[55,110],petplay:[25,45],scratch:[20,45],bowl:[65,110]};
Object.keys(T).forEach(function(id){[id,id+"d"].forEach(function(k){var d=GAMES[k];if(d&&d.st)d.st=T[id].slice()})})
})();
