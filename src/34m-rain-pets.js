/* ---- Rainy days: pets shelter in the cottage and cannot be called out until the rain stops ---- */
(function(){
var _pt=petsTick,_pk=0,told=0;
petsTick=function(dt){_pt(dt);_pk+=dt;if(_pk<1.5||!S.pets)return;_pk=0;var rain=PRAIN(),ch=0;
S.pets.forEach(function(p){if(rain&&p.md!="h"){p.rn=p.md||"f";p.md="h";if(p==S.pet){PET.ax=null;PET.tx=null}ch=1}else if(!rain&&p.rn){p.md=p.rn;delete p.rn;if(p==S.pet){PET.ax=null;PET.tx=null}ch=2}});
if(ch==1){toast("🌧️ 下雨了，小伙伴们回小屋躲雨啦");save(["pet"])}else if(ch==2){toast("🌤️ 雨停了，小伙伴们出来玩啦");save(["pet"])}};
var _pc=petCall;petCall=function(i){if(PRAIN())return toast("🌧️ 外面在下雨，等雨停了再叫它吧");return _pc(i)};
var _pa=petAct;petAct=function(v){var a=String(v).split(":");if(a[0]=="md"&&a[1]!="h"&&PRAIN())return toast("🌧️ 外面在下雨，让它在小屋里待着吧");return _pa(v)};
})();
