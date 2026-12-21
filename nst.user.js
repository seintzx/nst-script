// ==UserScript==
// @name         nst
// @namespace    seintz.torn.nst
// @version      2.4.0
// @author       seintz [2460991]
// @description  handful of scripts packed as one
// @license      GPL-3.0-or-later
// @icon         https://factiontags.torn.com/11581-56425.png
// @source       https://github.com/seintzx/nst-script/raw/main/nst.user.js
// @downloadURL  https://github.com/seintzx/nst-script/raw/main/nst.user.js
// @updateURL    https://github.com/seintzx/nst-script/raw/main/nst.user.js
// @match        https://www.torn.com/*
// @connect      torn.com
// @connect      api.torn.com
// @connect      tornstats.com
// @connect      torn.seintz.com
// @grant        GM.getValue
// @grant        GM.notification
// @grant        GM.setValue
// @grant        GM.xmlHttpRequest
// @grant        GM_addValueChangeListener
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @run-at       document-start
// ==/UserScript==

!function(){var t,e=function(t){
return t.All="all",t.Auction="amarket",t.Bazaar="bazaar",
t.City="city",t.Company="companies",
t.DisplayCase="displaycase",t.Faction="factions",
t.Fight="fight",t.Gym="gym",t.Home="index",
t.Items="item",t.Jail="jailview",t.Loader="loader",
t.Market="imarket",t.Notification="notification",
t.Page="page",t.Points="pmarket",t.Profile="profiles",t.Properties="properties",
t.Search="search",t.Shops="shops",t.Trade="trade",t.War="war",t
}({}),n=function(t){
return t.All="all",t.Auction="auction",t.Bazaar="bazaar",t.Casino="casino",
t.City="city",
t.Company="company",t.Crime="crime",t.DisplayCase="displaycase",t.Event="event",
t.Faction="faction",
t.Fight="fight",t.Gym="gym",t.Home="home",t.Items="item",t.Jail="jail",
t.Loader="loader",
t.Market="market",t.Mission="mission",t.Notification="notification",
t.Page="page",
t.Points="points",t.Profile="profiles",t.Properties="properties",t.Search="search",
t.Shops="shops",t.Trade="trade",t.War="war",t}({}),r=function(t){
return t.tornstats="https://www.tornstats.com",
t.tornapisetting="https://www.torn.com/preferences.php#tab=api",
t.tornapicustom="https://www.torn.com/preferences.php#tab=api?&step=addNewKey&title=nst&type=3",
t}({});function o(...t){console.warn("[NST]",...t)}function a(...t){
console.error("[NST]",...t)}function i(e,n){const r=t;t=e
;const o=t=>a(`Feature "${e}" failed`,t);try{const t=n()
;void 0!==t&&Promise.resolve(t).catch(o)}catch(i){o(i)}finally{t=r}}
function s(e){const n=t;return void 0===n?e:t=>i(n,()=>e(t))}function l(t,e){
return s(e=>t(e))}function c(t,e,n=document){const r=l(t),o=n.querySelector(e)
;if(o)return r(o),()=>{};const a=new MutationObserver(t=>{
for(const o of t)for(const t of o.addedNodes){
if(!(t instanceof Element&&n.contains(t)))continue
;const o=t.matches(e)?t:t.querySelector(e);if(o)return a.disconnect(),void r(o)}
});return a.observe(n,{childList:!0,subtree:!0}),()=>a.disconnect()}
function d(t,e,n=document,r="subtree"){const o=l(t),a="subtree"===r;let i=!0
;function s(t){for(const e of t){if(!i)return
;(a?n.contains(e):e.parentNode===n)&&o(e)}}const c=new MutationObserver(t=>{
const n=new Set
;for(const r of t)for(const t of r.addedNodes)t instanceof Element&&(t.matches(e)&&n.add(t),
a&&t.querySelectorAll(e).forEach(t=>n.add(t)));s(n)
}),d=a?n.querySelectorAll(e):Array.from(n.children).filter(t=>t.matches(e))
;return c.observe(n,{childList:!0,subtree:a}),s(d),()=>{i=!1,c.disconnect()}}
function u(t,e){let n;return()=>{n?.(),n=p(t,e)}}function p(t,e){let n,r=null
;const o=s(()=>{
r?.isConnected||(n?.(),n=void 0,r=document.querySelector(t),r&&(n=e(r)))
}),a=new MutationObserver(o);return a.observe(document,{childList:!0,subtree:!0
}),o(void 0),()=>{a.disconnect(),n?.(),n=void 0}}function f(t,e={}){
const n=document.createElement(t)
;for(const[r,o]of Object.entries(e))"classList"===r&&"string"==typeof o?o.split(" ").forEach(t=>t&&n.classList.add(t)):"style"===r&&"string"==typeof o?n.setAttribute("style",o):r.startsWith("on")&&"function"==typeof o?n.addEventListener(r.slice(2),o):r in n&&Reflect.get(n,r)!==o?Reflect.set(n,r,o):r in n||n.setAttribute(r,o+"")
;return n}function m(t={}){return f("a",t)}function h(t={}){return f("button",t)
}function g(t={}){return f("div",t)}function y(t={}){return f("input",t)}
function v(t={}){return f("label",t)}function b(t={}){return f("li",t)}
function w(t={}){return f("p",t)}function k(t={}){return f("span",t)}
function x(t,e,n="direct"){
const r="native"===n?Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set:void 0
;r?r.call(t,e):t.value=e,t.dispatchEvent(new Event("input",{bubbles:!0
})),t.select()}var S,C=["leave","mug","hospitalize"],L={outcome:C,easyoutcome:C,
easyweapon:["primary","secondary","melee"]},E={
easyweapon:["easyfight","weapon"],easyoutcome:["easyfight","outcome"],
easytemp:["easyfight","temp"],weapon:["fighterino","weapon"],
outcome:["fighterino","outcome"],hold:["fighterino","hold"],
temp:["fighterino","temp"],assaperk:["fighterino","assaperk"],
executeperk:["fighterino","executeperk"],reloadone:["fighterino","reloadone"],
reloadtwo:["fighterino","reloadtwo"],fighterinoFolded:["fighterino","folded"],
quickitems:["quickitem","items"],quickitemsFolded:["quickitem","folded"],
quickfaction:["quickfaction","items"],
quickfactionFolded:["quickfaction","folded"],quickbail:["quickjail","bail"],
quickbust:["quickjail","bust"],jailscore:["quickjail","score"],
quickjailFolded:["quickjail","folded"],hidecityitems:["cityfind","hideItems"],
cityfindsFolded:["cityfind","folded"],armfarmor:["armoryfilter","armor"],
armfweapons:["armoryfilter","weapons"],armfbonuses:["armoryfilter","bonuses"],
armoryfilterFolded:["armoryfilter","folded"],
aucfweapons:["auctionfilter","weapon"],aucfarmor:["auctionfilter","armor"],
aucfbonuses:["auctionfilter","bonus"],
auctionfilterFolded:["auctionfilter","folded"],
easycrackingnerve:["crackingeasy","nerve"],
easycrackingFolded:["crackingeasy","folded"],spgymone:["gymspecial","one"],
spgymtwo:["gymspecial","two"],spgymonesel:["gymspecial","oneSelected"],
spgymtwosel:["gymspecial","twoSelected"],
specialgymFolded:["gymspecial","folded"],tscompare:["statspies","compare"],
statspiesFolded:["statspies","folded"],
mugthreshold:["pointsmuglight","threshold"],
filtersFolded:["searchfilter","folded"],onlinefilter:["searchfilter","online"],
idlefilter:["searchfilter","idle"],offlinefilter:["searchfilter","offline"],
hospitalfilter:["searchfilter","hospital"],jailfilter:["searchfilter","jail"],
travelfilter:["searchfilter","travel"]},T={easyfight:{weapon:"primary",temp:!1,
outcome:"leave"},fighterino:{weapon:{primary:0,secondary:1,melee:2},
outcome:"leave",hold:!1,temp:!1,assaperk:!1,executeperk:!1,reloadone:!1,
reloadtwo:!1,folded:!1},quickitem:{items:{},folded:!1},quickfaction:{items:{},
folded:!1},quickjail:{bail:!1,bust:!1,score:21e3,folded:!1},cityfind:{
hideItems:!0,folded:!1},armoryfilter:{armor:"",weapons:"",bonuses:"",folded:!1},
auctionfilter:{armor:"",weapon:"",bonus:"",folded:!1},crackingeasy:{nerve:"",
folded:!1},gymspecial:{one:"elites",two:"frontline",oneSelected:"elites",
twoSelected:"frontline",folded:!1},statspies:{compare:[],folded:!1},
pointsmuglight:{threshold:4e6},searchfilter:{online:!1,idle:!1,offline:!1,
hospital:!1,jail:!1,travel:!1,folded:!1}};function D(t){const e={}
;for(const[n,[r,o]]of Object.entries(E))Object.hasOwn(t,n)&&null!=t[n]&&((e[r]??={})[o]=t[n])
;return e}function I(t){const e={...t},n=D(e)
;for(const r of Object.keys(E))delete e[r]
;for(const[r,o]of Object.entries(t.script??{})){
if(!o||"boolean"!=typeof o.enabled)throw Error("Invalid script preference")
;"__proto__"!==r&&(n[r]={...n[r],enabled:o.enabled})}
return Object.keys(n).length&&(e.script=n),e}function _(){
return"undefined"!=typeof PDA_storage||"flutter_inappwebview"in window||"flutter"in window
}var A="nstdata",P={},q={},M=Promise.resolve(),O=[];function N(t){
if(!t||"object"!=typeof t||Array.isArray(t))throw Error("Invalid settings")
;for(const e of["apikey","tsapikey"])if(e in t&&"string"!=typeof t[e])throw Error("Invalid credential")
;for(const e of["script","userdata","quickitems","quickfaction"])if(e in t&&(!t[e]||"object"!=typeof t[e]||Array.isArray(t[e])))throw Error("Invalid settings section")
;return t}function j(t){const{apikey:e,tsapikey:n,...r}=N(t)
;return JSON.stringify({version:2,preferences:r,credentials:{apikey:e,tsapikey:n
}})}function F(t){if(null===t)return{}
;const{version:e,preferences:n,credentials:r}=JSON.parse(t)
;if(1!==e&&2!==e)throw Error("Unsupported settings version");const o=N({...N(n),
...N(r)});if(1===e)return I(o)
;for(const i of Object.values(o.script??{}))if(!i||"object"!=typeof i||Array.isArray(i)||"enabled"in i&&"boolean"!=typeof i.enabled)throw Error("Invalid script preference")
;const a=o.script?.auctionfilter;return a&&(Reflect.deleteProperty(a,"weapons"),
Reflect.deleteProperty(a,"bonuses")),o}function B(t){
P=t,q=O.reduce((t,e)=>e(t),P)}function R(t){return!t||0===Object.keys(t).length}
function z(t){const e=void 0===t?q:q[t]
;return e&&"object"==typeof e?structuredClone(e):e}function $(t,e=!1){
return q.script?.[t]?.enabled??e}function H(t){return structuredClone({...T[t],
...q.script?.[t]})}function U(t,e){const n={...q.script?.[t]
},r=T[t],o=n[e]??r[e];return o&&"object"==typeof o?structuredClone(o):o}
function W(t,e){return U(t,e)}function X(t,e){return V({script:{[t]:e}})}
function G(t){const[e,n]=E[t];return U(e,n)}function Y(t,e){const[n,r]=E[t]
;return V({script:{[n]:{[r]:e}}})}function K(t){O.push(t),q=t(q)
;const e=M.then(async()=>{try{const e=F(await S.read()),n=t(e),r=j(n)
;return r!==j(e)&&await S.write(r),P=n,!0}catch{
return a("Failed to save NST settings"),!1}finally{O.shift(),B(P)}})
;return M=e.then(()=>{}),e}function V(t){const e=structuredClone(t)
;return K(t=>{if(!e.script)return{...t,...e}
;const n=Object.fromEntries(Object.entries(e.script).map(([e,n])=>[e,{
...t.script?.[e],...n}])),r={...t.script,...n};return{...t,...e,script:r}})}
function J(t){return t.length>1?t.sort().join(", "):t[0]||""}
var Q="Quick Items",Z=ct(Q),tt="quickitem",et="Quick Faction",nt=ct(et),rt="quickfaction",ot=["cooldowns","networth","notifications","perks","personalstats","profile","refills","timestamp","travel"],at={
company:J(["employees"]),torn:J(["items"]),user:J([...ot,"icons"])}
;function it(t){
return t.replace(/[ ]*Blood Bag[ :]*/g,"").replace(/[ ]*Bottle of[ :]*/g,"").replace(/[ ]*First Aid[ :]*/g,"").replace(/[ ]*Can of[ :]*/g,"").replace(/[ ]*Grenade[ :]*/g,"").replace(/[ ]*Lawyer's Business Card[ :]*/g,"LBC").replace(/[ ]*Feathery Hotel Coupon[ :]*/g,"FHC").trim()
}function st(t){return+(t+"").replace(/[^\d]/g,"")||0}function lt(t){
return Math.round(+t).toLocaleString("en-US")}function ct(t){
return t.toLowerCase().replace(/ /g,"-")}function dt(t){return t.toString(16)}
function ut(t){const e=Math.floor(t/3600),n=Math.floor(t%3600/60),r=t%60
;return[e>0?e+"h":"",n>0?n+"m":"",r>0?r+"s":""].filter(Boolean).join(" ").trim()
}function pt(t){const e=t.match(/(?<=>)[\w\s-]+(?=<)/)?.[0]??"FAIL"
;if("Imperceptible"===e){
const n=t.match(/\+?([0-9]+(?:\.[0-9]+)?)\s+increased stealth/i)?.[1]
;return n?"+"+n+" Stealth":e}const n=t.match(/\d+(?=(%| turns))/)?.[0]??"XX",r={
Impregnable:"melee",Impenetrable:"guns",Insurmountable:"dune",
Invulnerable:"delta",Imperviable:"life",Immutable:"def",Irrepressible:"dex",
Impassable:"EOD"}[e]??e;return`${n}${/disarm|disable/i.test(e)?"T":"%"} ${r}`}
function ft(...t){const e=g({classList:"nst-box-item"});return e.append(...t),e}
function mt(t){return function({elem:t,title:e,label:n=e,key:r,cback:o},a){
const i=G(r),s=y({id:"nst-"+ct(e),type:a,classList:"nst-input",placeholder:n,
"aria-label":n,value:"number"===a?+(i??0):(i??"")+""})
;"number"===a&&(s.min="0"),s.addEventListener("input",()=>{
const t=G(r),e="number"===a?st(s.value):s.value.trim()
;e!==("number"===a?+(t??0):(t??"")+"")&&(Y(r,e),o?.())});const l=ft(s)
;return t.append(l),l}(t,"number")}function ht(t,e,n,r,o){const a=y({...t,
type:"checkbox",checked:r})
;return a.classList.add("nst-choice"),a.addEventListener("change",t=>o(a.checked,t)),
ft(a,v({textContent:e,htmlFor:a.id,title:n}))}
function gt({key:t,...e},n,r="",o){return ht(e,n,r,!!G(t),(e,n)=>{
!!G(t)!==e&&(Y(t,e),o?.(n))})}
function yt({key:t,name:e,id:n,value:r,label:o=r}){const a=y({id:n,type:"radio",
classList:"nst-choice",name:e,value:r,checked:G(t)===r})
;return a.addEventListener("change",()=>{a.checked&&Y(t,r)}),ft(a,v({
textContent:o,htmlFor:n}))}function vt(t){
const{elem:e,key:n,id:r,label:o,options:a,optionLabels:i={},cback:s}=t,l=G(n)??"",c=v({
htmlFor:r,textContent:o,classList:"nst-select-label"}),d=f("select",{id:r,
classList:"nst-input"}),u=[...new Set(a)].sort((t,e)=>t.localeCompare(e))
;for(const f of["",...u.filter(Boolean)]){
const t=document.createElement("option")
;t.value=f,t.textContent=Object.hasOwn(i,f)?i[f]:f||"All",d.appendChild(t)}
d.value=u.includes(l)?l:"",d.addEventListener("change",()=>{Y(n,d.value),s()})
;const p=ft(c,d);return e.appendChild(p),p}
var bt=["Motorcycle Helmet","Welding Helmet","Leather","Combat","Assault","Riot","Dune","Delta","Sentinel","Vanguard","Marauder","EOD","Spectre"],wt=["Hammer","Baseball Bat","Crowbar","Knuckle Dusters","Pen Knife","Kitchen Knife","Dagger","Axe","Scimitar","Chainsaw","Samurai Sword","Glock 17","Raven MP25","Ruger 57","Beretta M9","USP","Beretta 92FS","Fiveseven","Magnum","Desert Eagle","Dual 92G Berettas","Sawed-Off Shotgun","Benelli M1 Tactical","MP5 Navy","P90","AK-47","M4A1 Colt Carbine","Benelli M4 Super","M16 A2 Rifle","Steyr AUG","M249 SAW","Minigun","Snow Cannon","Neutrilux 2000","Springfield 1911","Egg Propelled Launcher","9mm Uzi","RPG Launcher","Leather Bullwhip","Ninja Claws","Yasukuni Sword","Rusty Sword","Wand of Destruction","Butterfly Knife","XM8 Rifle","Taser","Cobra Derringer","S&W Revolver","Claymore Sword","Crossbow","Enfield SA-80","Jackhammer","Swiss Army Knife","Mag 7","Spear","Vektor CR-21","Flare Gun","Heckler & Koch SL8","SIG 550","BT MP9","Chain Whip","Wooden Nunchaku","Kama","Kodachi","Sai","Type 98 Anti Tank","Bushmaster Carbon 15","Taurus PT92","Blowgun","Bo Staff","Katana","Qsz-92","SKS Carbine","Twin Tiger Hooks","Wushu Double Axes","Ithaca 37","Lorcin 380","S&W M29","Flamethrower","Dual Axes","Dual Hammers","Dual Scimitars","Dual Samurai Swords","Pair of High Heels","Fine Chisel","Ivory Walking Cane","Gold Plated AK-47","Handbag","Pink Mac-10","Macana","Slingshot","Metal Nunchaku","Flail","SIG 552","ArmaLite M-15A4","Guandao","Lead Pipe","Ice Pick","Cricket Bat","Frying Pan","Pillow","MP5k","AK74U","Skorpion","TMP","Thompson","MP 40","Luger","Blunderbuss","Blood Spattered Sickle","Dual TMPs","Dual Bushmasters","Dual MP5s","Dual P90s","Dual Uzis","Golden Broomstick","Devil's Pitchfork","Pair of Ice Skates","Diamond Icicle","Tavor TAR-21","Harpoon","Diamond Bladed Knife","Naval Cutlass","Petrified Humerus","Plastic Sword","Penelope","Duke's Hammer","Nock Gun","Beretta Pico","Riding Crop","Rheinmetall MG 3","Homemade Pocket Shotgun","Madball","Tranquilizer Gun","Bolt Gun","Scalpel","Sledgehammer","Bug Swatter","Prototype","Bread Knife","Poison Umbrella","Millwall Brick","SMAW Launcher","China Lake","Milkor MGL","PKM","Negev NG-5","Stoner 96","Meat Hook","Cleaver","Crystalline Falcata","Golf Club","Bone Saw","Cattle Prod","Ban Hammer","Nightstick"],kt=["Blindfire","Burn","Demoralized","Emasculate","Freeze","Hazardous","Laceration","Poisoned","Severe Burning","Shock","Sleep","Smash","Spray","Storage","Toxin","Achilles","Assassinate","Backstab","Berserk","Bleed","Blindside","Bloodlust","Comeback","Conserve","Cripple","Crusher","Cupid","Deadeye","Deadly","Disarm","Double-edged","Double Tap","Empower","Eviscerate","Execute","Expose","Finale","Focus","Frenzy","Fury","Grace","Home Run","Irradiate","Motivation","Paralyze","Parry","Penetrate","Plunder","Powerful","Proficience","Puncture","Quicken","Rage","Revitalize","Roshambo","Slow","Smurf","Specialist","Stricken","Stun","Suppress","Sure Shot","Throttle","Warlord","Weaken","Wind-up","Wither"]
;function xt(t,e){const n=g({classList:"nst-filters"});return vt({elem:n,
key:t+"weapons",id:`nst-${t}-weapons`,label:"Weapon",options:wt,cback:e}),vt({
elem:n,key:t+"bonuses",id:`nst-${t}-bonuses`,label:"Bonus",options:kt,cback:e}),
n}function St(t){return t.toLowerCase().replace(/\s+/g,"")}
var Ct=[...bt,"Other"];function Lt(t,e,n){vt({elem:t,key:e+"armor",
id:`nst-${e}-armor`,label:"Armor Set / Item",options:"aucf"===e?Ct:bt,cback:n})}
var Et="M3 5h18l-7 8v6l-4 2v-8Z",Tt="m3 7 9-5 9 5v10l-9 5-9-5Zm0 0 9 5 9-5m-9 5v10M8 4l9 5",Dt={
armoryfilterFolded:Et,auctionfilterFolded:Et,filtersFolded:Et,
quickitemsFolded:Tt,quickfactionFolded:Tt,
quickjailFolded:"M3 4h18M3 20h18M6 4v16M12 4v16M18 4v16",
cityfindsFolded:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
statspiesFolded:"M4 3v17h17M9 16v-5m5 5V5m5 11V8",
fighterinoFolded:"M12 21a9 9 0 1 0 0-18 9 9 0 1 0 0 18ZM12 1v6m0 10v6M1 12h6m10 0h6",
specialgymFolded:"M2 12h20M4 8v8m4-11v14m8-14v14m4-11v8",
easycrackingFolded:"M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0m-4 8v2"}
;function It(t,e){
const n=document.createElementNS("http://www.w3.org/2000/svg","svg")
;n.setAttribute("class",e),
n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true")
;const r=document.createElementNS(n.namespaceURI,"path")
;return r.setAttribute("d",t),n.appendChild(r),n}function _t(t,e,n){
const r="nst-"+ct(e),o=document.querySelector(`[data-nst-fold="${t}"]`)
;if(o)return o;const a=g({classList:"nst-box"}),i=g({id:"nst-panel-"+t,
classList:"nst-box-content"}),s=h({type:"button",classList:"nst-box-header",
"aria-controls":i.id}),l=g({id:r,classList:"nst-box-row","data-nst-fold":t})
;function c(t){
i.classList.toggle("nst-hidden",t),s.setAttribute("aria-expanded",!t+"")}
return c(G(t)??!1),s.addEventListener("click",()=>{
const e=!i.classList.contains("nst-hidden");c(e),Y(t,e)
}),s.append(It(Dt[t],"nst-box-icon"),k({classList:"nst-box-title",textContent:e
}),It("M6 9l6 6 6-6","nst-arrow")),
i.appendChild(l),a.append(s,i),n.insertAdjacentElement("beforebegin",a),l}
var At={weapons:'[id*="tab=armoury&sub=weapons"]',
armor:'[id*="tab=armoury&sub=armour"]',itemList:"ul.item-list",
itemName:"div.name",bonusIcon:"ul.bonuses li.bonus i"},Pt={
crackmitm:"crimesData",fightmitm:"attackData",minimitm:"UserMiniProfile",
equipnoconfirm:"actionForm",cityitems:"mapData",gyminfomitm:"getInitialGymInfo",
gymtrainmitm:"train",rrmitm:"russianRouletteData"},qt={
eggfinder:"#easter-egg-hunt-root",armoryfilter:"#faction-armoury-tabs",
auctionfilter:"#auction-house-tabs",bazaarautoprice:"body",
cityfinds:"#map .leaflet-marker-pane",companyrestock:"body",cshopmaxbuy:"body",
displaycaseitemid:"ul.dc-list",disposalhighlight:'div[class^="virtualList"]',
easycrack:".cracking-root",easyfight:"body",
easyloadoutequip:'ul[class^="slots"]',effectivebs:".battle",
employeela:".manage-company",fighterino:'div[class^="playersModelWrap"]',
gymsteadfast:'#gymroot ul[class*="properties"] :is([class*="strength"], [class*="defense"], [class*="speed"], [class*="dexterity"])',
idtoname:".user-info-value",
livenetworth:'ul.info-cont-wrap [aria-label^="Networth"]',maxbuyabroad:"body",
missionhelper:".giver-cont-wrap",noff:".info-table",
pointsmuglight:".users-point-sell",pointsnoconfirm:".users-point-sell",
pokername:"div[class^=players]",quickfaction:"#faction-armoury-tabs",
quickghost:"#trade-container .trade-cont .user.left",quickitem:"div.items-wrap",
quickjail:"ul.users-list",refillreminder:'[class*="bar"][class*="energy"]',
removeuglyimage:"canvas",renameterritory:"body",
rwbonusauction:"#auction-house-tabs",rwbonusbazaar:"body",
rwbonusdisplay:"ul.display-cabinet",
rwbonusfaction:"#faction-armoury, #faction-armoury-tabs",
rwbonusitems:"div.items-wrap",searchfilter:".userlist-wrapper",
specialgym:"#gymroot",statspies:".user-info-value",
targetstatus:'[class^="playerWindow"] [class*="defender"]',
tradevalue:"#trade-container .trade-cont",
warvalue:'li[class^="members-bonus-row"]',
depositSymbol:".deposit-box .input-money-symbol, .deposit .input-money-symbol, .donate .input-money-symbol",
depositHandler:'.deposit-box input[value="DEPOSIT"], .deposit button.torn-btn, .armoury-donate-wrap .cash button',
depositArmorySelector:".armoury-donate-wrap .cash-confirm .yes",
pokerNameSelector:"p[class^=name]",
interceptSelector:'ul[class^="participants"] div[class^="playerWrap"] > span[class^="playername"]',
minilastaction:'#profile-mini-root [class*="profile-mini-_userProfileWrapper"] span.last-action-desc',
noffAtkButton:"a.profile-button.profile-button-attack",
profileLeftWrapper:".profile-left-wrapper .title-black",primary:"#weapon_main",
secondary:"#weapon_second",melee:"#weapon_melee",temp:"#weapon_temp",...Pt},Mt={
weapons:`${At.weapons} ${At.itemList}`,armor:`${At.armor} ${At.itemList}`
},Ot=[At.weapons,At.armor].join(", "),Nt=Object.values(Mt).join(", "),jt=[{
key:"armoryfilter",name:"armory filter",
description:"filter items in faction armory",onpage:e.Faction,
category:n.Faction,enabled:!1,readyStates:["interactive"],
run:u(qt.armoryfilter,function(t){
const e=_t("armoryfilterFolded","armory filter",t),n=g({
classList:"nst-box-column"});let r;function o(){const t=H("armoryfilter")
;return{weapons:{name:t.weapons.trim().toLowerCase(),bonus:St(t.bonuses)},
armour:{name:t.armor.trim().toLowerCase(),bonus:""}}}let a=o();function i(t){
const e=function(t){const e=t.closest(Ot)
;return e?e.matches(At.weapons)?"weapons":e.matches(At.armor)?"armour":null:null
}(t);if(!e)return;const n=a[e];!function(t,e,n,r){const o=t.parentElement
;if(!o)return;const a=function(t,e){
return!e||t.textContent.trim().toLowerCase().includes(e)
}(t,n),i="armour"===e||!r||Array.from(o.querySelectorAll(At.bonusIcon)).some(t=>t.classList.contains("bonus-attachment-"+r))
;o.classList.toggle("nst-hidden",!(a&&i))}(t,e,n.name,n.bonus)}function s(){
t.querySelectorAll(Nt).forEach(t=>{t.querySelectorAll(At.itemName).forEach(i)})}
function l(){a=o(),window.clearTimeout(r),r=window.setTimeout(s,250)}
const c=xt("armf",l),d=g({classList:"nst-filters nst-hidden"});function u(){
const e=!!t.querySelector(Mt.armor)?.getClientRects().length
;c.classList.toggle("nst-hidden",e),d.classList.toggle("nst-hidden",!e)}
Lt(d,"armf",l),n.append(c,d),e.appendChild(n);const p=new MutationObserver(e=>{
const n=new Set;let r=!1;for(const o of e){const e=o.target
;if(!(e instanceof HTMLElement&&t.contains(e)))continue
;if("attributes"===o.type){e.matches(Ot)&&(r=!0);continue}
e.closest(At.itemList)||(r=!0);const a=e.closest(At.itemList+" > li");if(a){
const t=a.querySelector(At.itemName)
;t&&(t.contains(e)||e.closest("ul.bonuses")||[...o.addedNodes,...o.removedNodes].some(t=>t instanceof Element&&t.matches(At.itemName+", ul.bonuses")))&&n.add(t)
;continue}
for(const t of o.addedNodes)t instanceof HTMLElement&&(t.matches(At.itemName)&&n.add(t),
t.querySelectorAll(At.itemName).forEach(t=>n.add(t)))}
for(const o of n)t.contains(o)&&o.closest(At.itemList)&&i(o);r&&u()})
;return p.observe(t,{childList:!0,subtree:!0,
attributeFilter:["aria-hidden","style"]}),u(),s(),()=>{
p.disconnect(),window.clearTimeout(r),e.closest(".nst-box")?.remove()}})
}],Ft="div.item-cont-wrap",Bt=[...wt,...bt].map(t=>t.toLowerCase()),Rt=new Set(kt.map(St))
;function zt(){const{weapon:t,bonus:e,armor:n}=H("auctionfilter");return{
weapon:wt.includes(t)?t.toLowerCase():"",bonus:kt.includes(e)?St(e):"",
armor:Ct.includes(n)?n.toLowerCase():""}}function $t(t,e){
const n=t=>e?e===t:Rt.has(t)
;for(const r of t.querySelectorAll("div.item-bonuses :is(i, [title])")){
for(const e of r.classList)if(e.startsWith("bonus-attachment-")&&n(e.slice(17)))return!0
;const t=r.getAttribute("title")??""
;if(n(St(t.match(/>([^<]+)</)?.[1]??t)))return!0}return!1}function Ht(t){
const e=t.parentElement;if(!e)return
;const n=e.querySelector(":scope > .items-list-wrap"),r=e.querySelector(":scope > .pagination-wrap")
;n&&r&&n.previousElementSibling!==r&&n.before(r)}var Ut=[{key:"auctionfilter",
name:"auction filter",
description:"filter auction items and move pagination above the results",
onpage:e.Auction,category:n.Auction,enabled:!1,readyStates:["loading"],
run:u(qt.auctionfilter,function(t){let e=zt();const n=t=>function(t,e){
const n=t.querySelector("span.title");if(!n)return
;const r=(n.querySelector(".item-name")??n).textContent.trim().toLowerCase()
;let o
;o="other"===e.armor?!Bt.some(t=>r.includes(t))&&!$t(t):e.armor?r.includes(e.armor):r.includes(e.weapon)&&(!e.bonus||$t(t,e.bonus)),
t.parentElement?.classList.toggle("nst-hidden",!o)}(t,e),r=function(t,e){
const n=_t("auctionfilterFolded","auction filter",t),r=xt("aucf",()=>{
const t=r.querySelector("#nst-aucf-armor")
;t.value&&(t.value="",X("auctionfilter",{armor:""})),e()
}),o=r.querySelectorAll("select");return Lt(r,"aucf",()=>{
Array.from(o).some(t=>t.value)&&(o.forEach(t=>{t.value=""}),X("auctionfilter",{
weapon:"",bonus:""})),e()}),n.appendChild(r),n}(t,()=>{
e=zt(),t.querySelectorAll(Ft).forEach(n)
}),o=d(n,Ft,t),a=d(Ht,".tabContainer > .tabContent > :is(.items-list-wrap, .pagination-wrap)",t)
;return()=>{o(),a(),r.closest(".nst-box")?.remove()}})}];function Wt(t){
return new URLSearchParams(window.location.search).get(t)}function Xt(){
return Wt("sid")||void 0}function Gt(){
return window.location.hash.replace(/^#\/(?:\w+=)?/,"")}var Yt={add:()=>({
closeSel:"li",mvSel:".info-wrap"}),manage:()=>({closeSel:'[class^="item"]',
mvSel:'[class^="rrp"]'})};function Kt(){document.addEventListener("dblclick",Vt)
}function Vt(t){const e=t.target;if(!e||"INPUT"!==e.tagName)return
;const{classList:n}=e;n.contains("buyAmountInput")?function(t){
const e=t.closest("div[class^=buyMenu]")?.querySelector("span[class^=amount]"),n=parseInt(e?.innerText?.match(/x(\d+)/)?.[1]??"1",10)
;x(t,Math.min(n,1e4).toString(),"native")
}(e):n.contains("input-money")?function(t){const e=Yt[Gt()]?.();if(!e)return
;const{closeSel:n,mvSel:r}=e,o=t.closest(n)
;if(!o||o.classList.contains("disabled"))return
;if(!o.querySelector("img")?.src.match(/\d+/)?.[0])return
;const a=o.querySelector(r)
;a&&x(t,""+(parseInt(a.innerText.replace(/\D/g,"")||"0",10)-1))
}(e):n.contains("clear-all")?function(t){
const e=t.closest("li")?.querySelector("div.name-wrap")
;x(t,parseInt(e?.innerText?.match(/x(\d+)/)?.[1]??"1",10).toString())
}(e):n.contains("removeAmount")&&function(t){
const e=t.closest("div[class^=row]")?.querySelector("div[class^=desc]")
;x(t,parseInt(e?.innerText?.match(/x(\d+)/)?.[1]??"1",10).toString())}(e)}
var Jt=[{key:"bazaarautoprice",name:"bazaar auto price",
description:"autoprice item for bazaar (double-click on input box)",
onpage:e.Bazaar,category:n.Bazaar,enabled:!1,readyStates:["interactive"],
run:()=>c(Kt,qt.bazaarautoprice)}];function Qt(t,e,n={}){const r={
"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8",
"X-Requested-With":"XMLHttpRequest",Origin:"https://www.torn.com",Accept:"*/*"
},o=t=>{try{return JSON.parse(t)}catch{return t}};function a(t){
const e=o(t.responseText)
;if(void 0!==t.status&&(t.status<200||t.status>=300)&&(!e||"object"!=typeof e||!("error"in e)))throw Error("HTTP "+t.status)
;return e}
const i="POST"===t,s=new URL(e,location.href).origin===location.origin,l=i?"string"==typeof n?n:new URLSearchParams(n).toString():void 0,c={
method:t,headers:r,credentials:"include",body:l};return new Promise((i,d)=>{
if(_())"GET"===t?PDA_httpGet(e).then(t=>i(a(t))).catch(d):PDA_httpPost(e,r,n).then(t=>i(a(t))).catch(d);else if(s)fetch(e,c).then(async t=>{
if(!t.ok)throw Error("HTTP "+t.status);const e=await t.text();i(o(e))
}).catch(d);else{const t={...c,url:e,data:l,onload:t=>{try{i(a(t))}catch(e){d(e)
}},onerror:d,ontimeout:d,onabort:d};GM.xmlHttpRequest(t)}})}var Zt={
1:"Missing API key",2:"Invalid API key",
5:"Torn rate limit reached. Try again in a minute.",
8:"Torn has blocked this IP address",9:"Torn API unavailable",
10:"Key owner is in federal jail",11:"Key change cooldown",
12:"Torn could not read the key",13:"Key temporarily disabled",
14:"Daily API limit reached",
16:"Insufficient API permissions. Use a Limited key or enable the required selections.",
17:"Torn API temporarily unavailable",
18:"API key paused. Resume it in Torn settings."},te=0;function ee(t,e){
return o(t),{ok:!1,error:t,code:e}}async function ne(t,e,n,r){
const o=r??(z("apikey")??"")+""
;if(16!==o.length)return ee("Invalid API key length")
;if(void 0===r&&Date.now()<te)return{ok:!1,
error:Zt[5]??"Torn rate limit reached",code:5}
;if("id"in e&&!/^[1-9]\d*$/.test(e.id))return ee("Invalid Torn player ID")
;const a=new URL("https://api.torn.com/v2/"+t);let i
;a.search=new URLSearchParams({...e,comment:"nst",key:o}).toString();try{
const t=new Promise((t,e)=>{i=setTimeout(()=>e(Error("Timeout")),2e4)
}),e=await Promise.race([Qt("GET",a.href),t])
;if(!e||"object"!=typeof e||Array.isArray(e))return ee("Invalid Torn API response")
;if("error"in e){const t=e.error
;if("number"!=typeof t?.code||!Number.isInteger(t.code)||"string"!=typeof t?.error)return ee("Invalid Torn API response")
;const n=t.code;if(void 0===r&&o===z("apikey")+""){
if(2===n&&!(await function(t){return K(e=>e.apikey===t?{...e,apikey:"",
userdata:{},mugperc:.05}:e)
}(o)))return ee("Could not clear invalid Torn API key",n)
;5===n&&(te=Date.now()+6e4)}return ee(Zt[n]??"Torn API error "+n,n)}const s=e
;return n(s)?{ok:!0,data:s}:ee("Incomplete Torn API response")}catch{
return ee("Torn API request failed. Please try again.")}finally{clearTimeout(i)}
}function re({profile:t}){
return Number.isSafeInteger(t?.id)&&t.id>0&&(null===t.faction_id||Number.isSafeInteger(t.faction_id))&&"boolean"==typeof t.revivable&&[t.life?.current,t.life?.maximum,t.last_action?.timestamp].every(Number.isFinite)&&"string"==typeof t.status?.state&&(null===t.status.until||Number.isFinite(t.status.until))
}function oe(t){
return re(t)&&Number.isFinite(t.timestamp)&&[t.cooldowns?.drug,t.networth?.total,t.personalstats?.networth?.total,t.notifications?.messages,t.notifications?.events,t.travel?.time_left].every(Number.isFinite)&&"string"==typeof t.travel?.destination&&"boolean"==typeof t.refills?.energy&&"boolean"==typeof t.refills.nerve&&[t.perks?.merit,t.perks?.job,t.perks?.faction,t.perks?.property,t.perks?.education,t.perks?.book].every(t=>Array.isArray(t)&&t.every(t=>"string"==typeof t))
}function ae(){const t=z("userdata");return t&&"profile"in t&&oe(t)?t:void 0}
function ie(t){return(t.perks.merit.filter(t=>/mug/i.test(t)).length/5+20)/400}
function se({profile:t}){return"Hospital"===t.status.state?t.status.until??0:0}
var le=t=>ne("user",{selections:ot.join(","),cat:"networth"
},oe,t),ce=()=>ne("torn/items",{},t=>Array.isArray(t.items)&&t.items.every(t=>Number.isSafeInteger(t?.id)&&"string"==typeof t.name&&Number.isFinite(t.value?.market_price)))
;function de(){return document.cookie.match(/(?:^|;)\s*rfc_v=([^;]*)/)?.[1]??""}
function ue(){return _()?window:unsafeWindow}function pe(){
const t=document?.body?.getAttribute("data-traveling"),e=document?.body?.getAttribute("data-abroad")
;return"false"===t&&"false"===e?"home":"true"===t&&"true"===e?"trav":"false"===t&&"true"===e?"abro":`${t}, ${e}`
}var fe,me,he,ge,ye=[],ve=[],be=[];function we(t,e,n){
t.some(t=>t.handler===e&&t.stepId===n)||t.push({handler:e,stepId:n})}
function ke(t){const e=ue();if(!e.fetch.nstFetchPatched){const n=e.fetch
;e.fetch=async(...e)=>{let r=await n(...e);const o=e[0],a=function(t){
const[e]=t.split("#",1),n=e.indexOf("?")
;if(-1!==n)for(const[r,o]of new URLSearchParams(e.slice(n)))if(("step"===r||"sid"===r)&&o)return o
}("string"==typeof o?o:"url"in o?o.url:o+"")
;t&&a&&Object.values(Pt).includes(a)&&await t
;for(const{stepId:t,handler:n}of ye.slice())a===t&&(r=await n(r));return r
},e.fetch.nstFetchPatched=!0}}function xe(t,e,n){
n?.aborted||(ke(),we(ye,t,e),n?.addEventListener("abort",()=>{
const n=ye.findIndex(n=>n.handler===t&&n.stepId===e);-1!==n&&ye.splice(n,1)},{
once:!0}))}var Se=new Map,Ce=new Set,Le=0,Ee=[],Te=[],De={};function Ie(t){
if("coordinates"in t){const[e,n]=t.coordinates;return{
entryId:t.row_id.toString(36),itemId:t.item_id,name:t.title,
td:btoa([e,n,t.row_id,t.timestamp].map(t=>t.toString(36)).join("O")),x:e,y:n}}
return{entryId:t.id,itemId:parseInt(t.d,36),name:t.title,
td:btoa([t.c.x,t.c.y,t.id,t.ts].join("O")),x:parseInt(t.c.x,36),
y:parseInt(t.c.y,36)}}async function _e(t){if(!Ce.has(t.entryId)){
Ce.add(t.entryId);try{if(!function(t){if(t&&"object"==typeof t){const e=t
;if("success"in e)return!0===e.success||"true"===e.success||1===e.success
;if("error"in e&&e.error)return!1}return""===t
}(await Qt("POST","https://www.torn.com/city.php?rfcv="+de(),{step:"uif",td:t.td
})))throw Error("Torn did not confirm item collection");Oe(Te=Te.flatMap(e=>{
const n=e.entries.filter(e=>e.entryId!==t.entryId);return n.length?[{...e,
entries:n,count:n.length}]:[]})),Pe(),Ae("Collected "+t.name)}catch(e){
a("City item collection failed:",e),
Ae(`Could not collect ${t.name}. Try the original item.`,!0)}finally{
Ce.delete(t.entryId)}}}function Ae(t,e=!1){const n=document.createElement("div")
;n.textContent=t,Object.assign(n.style,{position:"fixed",right:"20px",
bottom:"20px",zIndex:"2147483647",background:e?"#8a2424":"#205b32",color:"#fff",
padding:"12px 16px",borderRadius:"8px",boxShadow:"0 3px 12px #0008"
}),document.body.appendChild(n),window.setTimeout(()=>n.remove(),3500)}
function Pe(){
const t=document.querySelector('[data-nst-fold="cityfindsFolded"]');if(!t)return
;const e=Te.map(({item:t,name:e,count:n})=>{
const r=De[t],o=r?.value.market_price;return{name:r?.name??e,count:n,price:o,
subtotal:(o??0)*n}
}).sort((t,e)=>e.subtotal-t.subtotal),n=e.reduce((t,e)=>t+e.count,0),r=e.reduce((t,e)=>t+e.subtotal,0),o=e.some(t=>null==t.price),a=g({
classList:"nst-findsworth"});a.append(k({
textContent:lt(n)+(1===n?" item":" items")}),k({
textContent:(o?"Known value: ":"Total: ")+"$"+lt(r)}));const i=f("ul",{
classList:"nst-findslist","aria-label":"City finds by total value"})
;for(const s of e){const t=f("li",{classList:"nst-find-row"}),e=g({
classList:"nst-find-details"
}),n=null==s.price?"Price unavailable":"$"+lt(s.price);e.append(k({
textContent:s.name}),k({classList:"nst-find-unit",
textContent:lt(s.count)+" × "+n})),t.append(e,k({classList:"nst-find-value",
textContent:null==s.price?"—":"$"+lt(s.subtotal)})),i.appendChild(t)}
t.replaceChildren(a,i)}function qe(){for(const t of Se.values())t.remove()
;Se.clear(),he=void 0}function Me(){const t=function(){
const t=ue(),e=t.torn?.map,n=t.L
;return e?.lmap&&e.getLPoint&&Number.isFinite(e.minZoom)&&n?.marker&&n?.divIcon&&n.CRS?.EPSG3857?.pointToLatLng?{
map:e,leaflet:n}:null}();if(!t)return!1;const{map:e,leaflet:n}=t
;he!==e.lmap&&(qe(),he=e.lmap);const r=new Set(Ee.map(t=>t.entryId))
;for(const[o,a]of Se)r.has(o)||(a.remove(),Se.delete(o));for(const i of Ee)try{
const t=n.CRS.EPSG3857.pointToLatLng(e.getLPoint([i.x/2,i.y/2]),e.minZoom),r=Se.get(i.entryId)
;if(r){r.setLatLng(t);continue}const o=n.divIcon({className:"nst-city-marker",
html:`<span class="nst-city-marker-content"><img src="https://www.torn.com/images/items/${i.itemId}/small.png" alt=""></span>`,
iconSize:[48,48],iconAnchor:[24,24]}),a=n.marker(t,{icon:o,interactive:!0,
keyboard:!1,zIndexOffset:1e3}).addTo(e.lmap),s=a.getElement()
;s&&(s.dataset.entryId=i.entryId,
s.dataset.itemId=i.itemId+"",s.title=i.name,s.addEventListener("click",t=>{
t.isTrusted&&(t.preventDefault(),t.stopPropagation(),_e(i))
})),Se.set(i.entryId,a)}catch(a){
o("Unable to create city item marker:",i.entryId,a)}return Se.size===Ee.length}
function Oe(t){
if(Ee=t.flatMap(t=>t.entries),void 0!==ge&&window.clearInterval(ge),
ge=void 0,!Ee.length)return void qe();if(Me())return;let e=0
;ge=window.setInterval(()=>{
(Me()||++e>=80)&&(window.clearInterval(ge),ge=void 0)},250)}function Ne(t){
const e=t.closest("#tab-menu")
;e&&(_t("cityfindsFolded","City Finds",e).classList.add("nst-finds"),Pe())}
async function je(t){const e=function(t){const e=t.territoryUserItems
;if("string"==typeof e)try{const t=JSON.parse(function(t){
const e=atob(t),n=Uint8Array.from(e,t=>t.charCodeAt(0))
;return new TextDecoder("utf-8").decode(n)}(e));if(!Array.isArray(t))return
;const n=function(t){const e=new Map;for(const n of t){
const t=Ie(n),r=t.itemId,o="coordinates"in n?n.timestamp:parseInt(n.ts,36)
;if(![r,t.x,t.y,o].every(Number.isFinite))continue;const a=e.get(r)
;a?(a.entries.push(t),a.count++):e.set(r,{item:r,name:n.title||"Item "+r,
count:1,entries:[t]})}return[...e.values()].sort((t,e)=>t.item-e.item)}(t)
;return t.length&&!n.length?void 0:n}catch(n){
return void a("Failed to decode territory items:",n)}}(t);if(e){
if(Te=e,Oe(e),fe?.(),
fe=void 0,!e.length)return document.querySelector('[data-nst-fold="cityfindsFolded"]')?.closest(".nst-box")?.remove(),
void(De={});if(Date.now()-Le>=6e4||e.some(t=>!De[t.item])){
me??=ce().finally(()=>{me=void 0});const t=await me;if(e!==Te)return
;t.ok&&(Le=Date.now(),De=Object.fromEntries(t.data.items.map(t=>[t.id,t])))}
fe=c(Ne,qt.cityfinds)}}var Fe=[{key:"cityfind",name:"city find",
description:"highlight items in the city",onpage:e.City,category:n.City,
enabled:!1,readyStates:["interactive"],run:()=>{var t,e
;t=je,e=qt.cityitems,_()||(we(ve,t,e),function(){
if(XMLHttpRequest.prototype.nstOpenPatched)return
;const t=XMLHttpRequest.prototype.open,e=new WeakMap
;XMLHttpRequest.prototype.open=function(n,r,o,i,s){t.call(this,n,r,o??!0,i,s)
;const l=e.get(this)
;l&&(this.removeEventListener("readystatechange",l),e.delete(this))
;const[c]=(r+"").split("#",1),d=c.indexOf("?");if(-1===d)return
;const u=new URLSearchParams(c.slice(d)).getAll("step").at(-1),p=ve.filter(t=>t.stepId===u)
;if(!p.length)return;const f=()=>{if(4!==this.readyState)return
;if(this.removeEventListener("readystatechange",f),
e.delete(this),200!==this.status)return
;const t="json"===this.responseType?this.response:function(t){try{
return JSON.parse(t)}catch(e){return a("JSON parse error:",e),null}
}(this.responseText);for(const{handler:e}of p)e(t)}
;e.set(this,f),this.addEventListener("readystatechange",f)
},XMLHttpRequest.prototype.nstOpenPatched=!0}())}}];function Be(t){
const e=t.target
;e instanceof HTMLInputElement&&"text"===e.type&&e.classList.contains("input-money")&&function(t){
const e=t.closest("li");if(!e)return;const n=e.querySelector("div.sold-daily")
;n&&x(t,st(n.innerText).toString())}(e)}var Re=[{key:"companyrestock",
name:"company easy restock",
description:"autoset restock amount to daily sold value (double-click on input box)",
onpage:e.Company,category:n.Company,enabled:!1,readyStates:["interactive"],
route:()=>/stock/.test(Gt())?"stock":void 0,
run:(t,e)=>document.addEventListener("dblclick",Be,{signal:e})}];function ze(t){
const e=t.target;if(!(e instanceof HTMLInputElement))return
;const n=e.closest("span.item-desc")||e.parentElement?.parentElement
;if(!n)return;const r=n.querySelector(".instock");if(!r)return
;const o=st(r.innerText);e.value=""+Math.min(o,100)}function $e(){
document.addEventListener("dblclick",ze)}var He,Ue=[{key:"cshopmaxbuy",
name:"city shop max buy",
description:"add the max between 100 and current stock",onpage:e.Shops,
category:n.Shops,enabled:!1,readyStates:["interactive"],
run:()=>c($e,qt.cshopmaxbuy)}],We=[{key:"displaycaseitemid",
name:"display case items id",
description:"shows item id on display case's manage page",onpage:e.DisplayCase,
category:n.DisplayCase,enabled:!1,readyStates:["interactive"],
route:()=>/manage/.test(Gt())?"manage":void 0,run:function(t,e){const n=d(t=>{
const e=t.closest("[itemid]")?.getAttribute("itemid");if(!e)return
;const n=t.querySelector(".nst-display-id")??k({
classList:"text-nstmain nst-display-id"})
;n.textContent="ID: "+e,n.isConnected||t.prepend(n)
},qt.displaycaseitemid+" > [itemid] .name .desc")
;e.addEventListener("abort",()=>{
n(),document.querySelectorAll(".nst-display-id").forEach(t=>t.remove())},{
once:!0})}}],Xe={abandon:"text-nstabandon",bury:"text-nstbury",
burn:"text-nstburn",sink:"text-nstsink",dissolve:"text-nstdissolve"},Ge={
"biological waste":"sink","body part":"dissolve","building debris":"sink",
"dead body":"dissolve",documents:"burn",firearm:"sink","general waste":"burn",
"industrial waste":"sink","murder weapon":"sink","old furniture":"burn",
"broken appliance":"sink",vehicle:"sink"},Ye=".crime-option-sections"
;function Ke(t){return Ge[t.textContent?.trim().toLowerCase().split("?")[0]||""]
}function Ve(t){const e=d(t=>{const e=Ke(t)
;t.classList.remove(...Object.values(Xe)),e&&t.classList.add(Xe[e])},Ye,t)
;function n(e){
if(!(e.target instanceof Element)||e.target.closest("button"))return
;const n=e.target.closest(Ye);if(!n||!t.isConnected)return;const r=Ke(n)
;r&&n.querySelector(`button[class*="${r}"]`)?.click()}
return t.addEventListener("click",n),()=>{
e(),t.removeEventListener("click",n),t.querySelectorAll(Ye).forEach(t=>t.classList.remove(...Object.values(Xe)))
}}var Je=[{key:"disposalhighlight",name:"disposal highlight",
description:"highlight best method for disposal crime",onpage:e.Page,
category:n.Crime,enabled:!1,readyStates:["interactive"],run:(t,e)=>{
const n=p(qt.disposalhighlight,Ve);e.addEventListener("abort",n,{once:!0})},
route:()=>"crimes"===Xt()&&"disposal"===Gt()?"disposal":void 0}],Qe={
primary:qt.primary,secondary:qt.secondary,melee:qt.melee,temp:qt.temp
},Ze='div[class^="playerArea"] [class^="playerWindow"] [class*="defender"]'
;function tn(){const t=document.querySelector(Ze)?.parentElement;t&&sn(t)}
var en,nn=new MutationObserver(tn),rn=new WeakSet,on=Node.prototype.removeChild
;function an(t=document){
const e=[...Array.from(t.querySelectorAll('div[class^="dialogButtons"] button')),...Array.from(t.querySelectorAll(".nst-easy-fight button"))]
;if(!e.length)return;const{outcome:n}=H("easyfight");return e.find(t=>{
const e=(t.innerText??t.textContent??"").toLowerCase()
;return e.includes(n.toLowerCase())||e.includes("fight")})}
function sn(t=document){const e=an(t);e&&function(t){if(!t)return
;if(document.querySelector(".nst-easy-fight"))return
;const e=(t.innerText??t.textContent??"").toLowerCase().includes("fight"),{temp:n,weapon:r}=H("easyfight"),o=n&&e?Qe.temp:Qe[r],a=document.querySelector(o+' [class^="weaponImage"] img'),i=document.querySelector(o)
;if(!a||!i)return;const s=g({})
;s.classList.add("nst-easy-fight"),i.appendChild(s),
s.appendChild(t),s.style.position="absolute",s.style.top=(a.offsetTop||22)+"px",
s.style.left="15px",s.style.zIndex="10",t.addEventListener("click",()=>{
s.remove()}),rn.add(t)}(e)}function ln(t){
return sn(t),nn.disconnect(),nn.observe(t.parentNode,{attributes:!0,
childList:!0,subtree:!0}),()=>{
nn.disconnect(),document.querySelector(".nst-easy-fight")?.remove()}}
Node.prototype.removeChild=function(t){if(rn.has(t))return t;try{
return on.call(this,t)}catch(e){return a("Failed to deposit ghost money:",e),t}}
;var cn="You do not have enough energy";function dn(){if(!en)return;const t=an()
;t&&/fight/i.test(t.textContent??"")&&(en.lowEnergy&&t.title!==cn&&(t.title=cn),
en.lowEnergy||t.title!==cn||t.removeAttribute("title"),
t.classList.toggle("disabled",en.blocked))}async function un(t,e){
if(!t.ok)return t;const n=await t.clone().json().catch(()=>null)
;if(e?.aborted)return t;const r=n?.DB
;if(r?.attackStatus&&"notStarted"!==r.attackStatus)return en=void 0,t
;if("string"!=typeof r?.defenderUser?.playername)return t
;const o=r.defenderUser.playername,a=o.replace(/(?: \[(?:\d+(?:\.\d+)?%|Hospital)\])+$/,""),i="string"==typeof r.error&&/in hospital|unconscious|this fight no longer exists/i.test(r.error),s=/(?:do not have enough|not enough|insufficient) energy/i,l=s.test(n.startErrorTitle??"")||s.test(r.error??"")
;if(l&&(s.test(r.error??"")&&delete r.error,
s.test(n.startErrorTitle??"")&&delete n.startErrorTitle),
i)delete r.error,delete n.startErrorTitle,
r.defenderUser.playername=a+" [Hospital]";else{
const t=r.usersLife?.defender?.lifeBar
;r.defenderUser.playername=null==t||$("targetstatus")?a:`${a} [${t}%]`}if(en={
lowEnergy:l,blocked:l||i||r.startButtonTimer?.timeLeft>0
},dn(),!l&&!i&&o===r.defenderUser.playername)return t
;const c=new Headers(t.headers)
;return c.delete("content-length"),c.delete("content-encoding"),
new Response(JSON.stringify(n),{status:t.status,statusText:t.statusText,
headers:c})}function pn(){return"attack"===Xt()?Wt("user2ID")??"attack":void 0}
var fn,mn=[{key:"easyfight",name:"easy fight",
description:"move attack button above weapon of choice",onpage:e.Page,
category:n.Fight,enabled:!1,readyStates:["loading"],run:function(t,e){
const n=p(Ze,ln);window.addEventListener("resize",()=>{
clearTimeout(He),He=setTimeout(()=>{tn()},250)},{signal:e
}),e?.addEventListener("abort",()=>{clearTimeout(He),n()},{once:!0})},route:pn
},{key:"easypreattack",name:"show pre-attack button",
description:"show fight button before attack",onpage:e.Page,category:n.Fight,
enabled:!1,readyStates:["loading"],run:function(t,e){
xe(e?t=>un(t,e):un,qt.fightmitm,e);let n=document.getElementById("attack-root")
;const r=new MutationObserver(t=>{if(n?.isConnected){
if(!t.some(t=>n?.contains(t.target)))return
}else n=document.getElementById("attack-root");n&&dn()});r.observe(document,{
childList:!0,subtree:!0}),n&&dn(),e?.addEventListener("abort",()=>{
r.disconnect(),en=void 0},{once:!0})},route:pn}];function hn(t){
if(!(t.target instanceof Element))return
;const e=t.target.closest('ul[class*="slotItems"]')?.closest('li[class^="slot"]')
;if(!e)return;const n=e.querySelector('header [aria-label^="Equip"]')
;n&&n.click()}var gn=[{key:"easyloadoutequip",name:"fast equip loadout",
description:"equip loadout clicking in the whole are",onpage:e.Items,
category:n.Items,enabled:!1,readyStates:["interactive"],
run:u(qt.easyloadoutequip,function(t){
return t.classList.add("nst-fast-loadout"),t.addEventListener("click",hn),()=>{
t.removeEventListener("click",hn),t.classList.remove("nst-fast-loadout")}})
}],yn=[{key:"effectivebs",name:"effective stats",
description:"show effective stats after bonus/malus",onpage:e.Home,
category:n.Home,enabled:!1,readyStates:["interactive"],
run:u(qt.effectivebs+" ul",function(t){let e=[];function n(){
e.forEach(t=>t.remove()),e=[]}function r(){n();const r=Array.from(t.children)
;if(!r.length)return;const o=function(t){
const e=document.createDocumentFragment(),n=g({classList:"nst-box-header"})
;return n.appendChild(k({classList:"nst-box-title",innerText:"Effective Stats"
})),e.appendChild(n),Object.keys(t).forEach(n=>{const r=b({tabIndex:0,
ariaLabel:`${n} ${lt(t[n])}`}),o=k({classList:"divider"});o.appendChild(k({
textContent:n}));const a=k({classList:"desc",innerText:` ${lt(t[n])} `,
style:"margin-left: 3px"});r.appendChild(o),r.appendChild(a),e.appendChild(r)}),
e}(function(t){const e={Strength:0,Defense:0,Speed:0,Dexterity:0,Total:0}
;return t.forEach(t=>{const n=t.getAttribute("aria-label");if(!n)return
;const r=function(t){const e=t.split(" ");if(e.length<=2)return null
;const n=e[0].replace(/:/g,""),r=st(e[1]),o=e[2].replace(/%/g,""),a=o.charAt(0),i=st(o)
;return{name:n,effective:Math.round(r*("+"===a?i/100+1:1-i/100))}}(n)
;r&&(e[r.name]=r.effective,e.Total+=r.effective)}),e}(r))
;t.lastElementChild?.classList.remove("last"),
o.lastElementChild?.classList.add("last"),e=Array.from(o.children),t.append(o)}
const o=new MutationObserver(e=>{
e.some(e=>e.target===t||e.target.parentNode===t)&&(r(),o.takeRecords())})
;return r(),o.observe(t,{childList:!0,subtree:!0,attributeFilter:["aria-label"]
}),()=>{o.disconnect(),n()}}),condition:()=>"home"===pe()}];function vn(){
return Math.round(Date.now()/1e3)}var bn=[{key:"employeela",
name:"employee last action",
description:"highlight employee with last action before one or two days",
onpage:e.Company,category:n.Company,enabled:!1,readyStates:["interactive"],
run:u(qt.employeela,function(t){let e,n=!0;return s(async()=>{
fn??=ne("company/employees",{},t=>Array.isArray(t.employees)&&t.employees.every(t=>Number.isSafeInteger(t?.id)&&Number.isFinite(t.last_action?.timestamp))).finally(()=>{
fn=void 0});const r=await fn;if(!n||!t.isConnected||!r.ok)return
;const o=new Map(r.data.employees.map(t=>[t.id,t.last_action.timestamp]))
;e=d(t=>{const e=t.closest("[data-user]")?.getAttribute("data-user")
;if(!e)return;const n=o.get(+e);if(void 0===n)return;const r=vn()-n
;t.classList.toggle("bg-nstred",r>172800),
t.classList.toggle("bg-nstyellow",r>86400&&r<=172800)
},"ul.employee-list > [data-user] .employee",t)})(void 0),()=>{n=!1,e?.()}})}]
;function wn(t,e){const n=e.getAll("item_id");if(n.length>1)return t
;const[r]=n,o=W(tt,"items");r&&o?.[r]&&"isEquipped"in o[r]&&(o[r].isEquipped=!1,
X(tt,{items:o}))
;const a=e.getAll("step"),i=e.getAll("action"),s=e.getAll("confirm")
;return 1!==a.length||"actionForm"!==a[0]||1!==i.length||"equip"!==i[0]||s.length>1||"1"===s[0]?t:s.length?t.split("&").map((t,e)=>new URLSearchParams(0===e?t:"?"+t).has("confirm")?"confirm=1":t).join("&"):t+"&confirm=1"
}var kn=[{key:"equipnoconfirm",name:"equip without confirm",
description:"equip loadout clicking in the whole are",onpage:e.Items,
category:n.Items,enabled:!1,readyStates:["loading"],run:()=>{var t,e
;t=wn,e=qt.equipnoconfirm,_()||(we(be,t,e),function(){
if(XMLHttpRequest.prototype.nstSendPatched)return
;const t=XMLHttpRequest.prototype.send
;XMLHttpRequest.prototype.send=function(e){let n=e;if("string"==typeof e&&e)try{
const t=new URLSearchParams(e),r=t.getAll("step").at(-1),o=t.getAll("sid").at(-1)
;let a=e
;for(const{stepId:e,handler:i}of be)e!==r&&e!==o||(a=i(a,new URLSearchParams(a)),
n=a)}catch(r){a("XHR send MITM error:",r)}return t.call(this,n)
},XMLHttpRequest.prototype.nstSendPatched=!0}())}}],xn=new WeakSet
;function Sn(t){if(!(t.target instanceof Element))return
;const e=t.target.closest(qt.depositSymbol);if(!e)return
;if(!xn.delete(e))return void xn.add(e)
;const n=e.closest(".armoury-donate-wrap, .deposit-box, .deposit"),r=n?.querySelector(qt.depositHandler)
;n&&r&&(r.click(),
n.matches(".armoury-donate-wrap")&&n.querySelector(qt.depositArmorySelector)?.click())
}function Cn(){document.addEventListener("click",Sn)}var Ln=[{
key:"ezdepositcompany",name:"fast deposit",
description:"deposit money with a double click (double-click on dollar sign)",
onpage:e.Company,category:n.Company,enabled:!1,readyStates:["interactive"],
run:Cn},{key:"ezdepositfaction",name:"fast deposit",
description:"deposit money with a double click (double-click on dollar sign)",
onpage:e.Faction,category:n.Faction,enabled:!1,readyStates:["interactive"],
run:Cn},{key:"ezdepositproperty",name:"fast deposit",
description:"deposit money with a double click (double-click on dollar sign)",
onpage:e.Properties,category:n.Properties,enabled:!1,
readyStates:["interactive"],run:Cn}],En=Wt("user2ID")??"",Tn={primary:1,
secondary:2,melee:3,temp:5},Dn={DB:{}},In=Dn.DB,_n=!1,An=0,Pn={
check:()=>In.error?In.error:In.startButtonTimer?`attack in ${+In?.startButtonTimer?.timeLeft}s`:"checking",
start:()=>"start fight",finish:()=>"executing",
end:()=>In?.endResult?.info??In?.endResult?.groupEvent??"",hit:()=>{
const t=+In.defenderUser?.life,e=+In.defenderUser?.maxlife
;return`${t} / ${e} (${Math.floor(t/e*100)}%)`},hold:()=>""},qn={hold:()=>({}),
end:()=>({user2ID:En}),finish:()=>({step:"finish",
fightResult:H("fighterino").outcome}),check:()=>({user2ID:En}),start:()=>({
step:"startFight",user2ID:En}),hit:()=>({step:"attack",user2ID:En,
user1EquipedItemID:On()+""})};function Mn(){
const t=+In.defenderUser?.life,e=Dn?.currentAttackStatus,n=In?.attackStatus,{hold:r}=H("fighterino")
;return r&&t<2?"hold":"end"===n&&"endResult"in In?"end":t<2&&"finishOptions"in In?"finish":"error"in In||"startButtonTimer"in In?"check":_n||"notStarted"!==n?_n||"process"===e?"hit":"check":"start"
}function On(){
const t=In?.attackerAmmoStatus,e=In?.currentClips?.[0],n=In?.attackerItems?.[1]?.item?.[0]?.currentBonuses,r=In?.attackerItems?.[2]?.item?.[0]?.currentBonuses,o=In?.currentMove,{assaperk:a,executeperk:i,reloadone:s=!1,reloadtwo:l=!1,weapon:c}=H("fighterino"),d={
primary:()=>{
const n=null!=In?.attackerItems?.[1]?.item?.[0]?.ID,r=0!==+e?.attackerPrimaryRoundsLeft,o=!t?.[1]?.includes("No ammo")
;return n&&o&&(r||s)},secondary:()=>{
const n=null!=In?.attackerItems?.[2]?.item?.[0]?.ID,r=0!==+e?.attackerSecondaryRoundsLeft,o=!t?.[2]?.includes("No ammo")
;return n&&o&&(r||l)},melee:()=>null!=In?.attackerItems?.[3]?.item?.[0]?.ID}
;if(0===o&&a){if("Assassinate"===n?.[72]?.title)return 1
;if("Assassinate"===r?.[72]?.title)return 2}if(i&&"Execute"===r?.[75]?.title){
const t=r[75].value
;if(+In.defenderUser?.life/+In.defenderUser?.maxlife*100<=t)return 2}
if(function(){const t=In?.attackerItems?.[5]?.item?.[0]?.ID;if(!t)return!1
;const{temp:e}=H("fighterino");if(!e)return!1
;const n=In?.defenderItems?.[6]?.item?.[0]?.ID;if(!n)return!0
;const r=["670","1355","348"].includes(n),o=["348","642","644","655","670","675","680","1355"].includes(n)
;return!("256"===t&&r||"392"===t&&o)}())return 5;do{
const t=Object.entries(c).find(([,t])=>+t===An)?.[0];if(t&&d[t]?.())return Tn[t]
;An++}while(An<3);return 999}async function Nn(t){const e=t.target;e.disabled=!0
;const n=Mn(),r=qn[n]()
;if("start"===n&&(_n=!0),"finish"===n&&(_n=!1),R(r))return
;const o="https://www.torn.com/page.php?sid=attackData&mode=json&rfcv="+de(),i={
method:"POST",headers:{"x-requested-with":"XMLHttpRequest"},
body:new URLSearchParams(r)};try{!function(t,e){
Dn=t,In=t.DB,e.innerText=Pn[Mn()](),e.disabled=!1
}(await(await fetch(o,i)).clone().json(),e)}catch(s){a(s)}}function jn(t){
!function(t){const e=_t("fighterinoFolded","fighterino",t)
;if(e.querySelector("#nst-fighteroo"))return;e.classList.add("nst-box-column")
;const n=function(){const t=g({classList:"nst-box-column"}),e=g({
classList:"nst-outcome"}),n=g({classList:"nst-outcome"})
;for(const r of L.outcome)e.appendChild(yt({key:"outcome",name:"outcome",id:r,
value:r}));return n.appendChild(gt({key:"hold",id:"nst-hold"
},"hold")),n.appendChild(gt({key:"temp",id:"nst-temp"
},"use temp first")),n.appendChild(gt({key:"assaperk",id:"nst-assaperk"
},"assassinate")),n.appendChild(gt({key:"executeperk",id:"nst-executeperk"
},"execute")),t.appendChild(e),t.appendChild(n),t}(),r=g({
classList:"nst-box-column"}),o=h({id:"nst-fighteroo",type:"button",
classList:"nst-button nst-action",innerText:"fighterino",onclick:Nn})
;r.appendChild(o),e.appendChild(n),e.appendChild(r)}(t)}var Fn,Bn=[{
key:"fighterino",name:"fighterino",description:"single button for fights",
onpage:e.Page,category:n.Fight,enabled:!1,readyStates:["interactive"],
run:()=>c(jn,qt.fighterino),condition:()=>"attack"===Xt()}]
;async function Rn(t){
const{selection:e,api:n,playerID:r,days:o}=t,a=n??z("apikey")
;if(!a||!/^[1-9]\d*$/.test(r+""))return null
;const i=await Qt("GET",`https://torn.seintz.com/api/${encodeURIComponent(a+"")}/${e}/${r}/${"fly"===e?"":""+o}`).catch(()=>null)
;return i&&"object"==typeof i?i:null}var zn={Argentina:167,Canada:41,
"Cayman Islands":35,China:242,Hawaii:134,Japan:225,Mexico:26,"South Africa":297,
Switzerland:175,UAE:271,"United Kingdom":159},$n={standard:1,airstrip:.7,
private:.5,business:.3},Hn=Object.keys($n);function Un(t,e="standard",n=!1){
if(R(t))return new Date
;const r=new Date(t.timestamp).getTime(),o=(zn[t.country]??0)*($n[e]??1)*6e4,a=n?1e3*st(t.variance):0
;return new Date(r+o+a)}function Wn(t,e="standard",n=!1){const r=Un(t,e,n)
;return`${r.getUTCHours().toString().padStart(2,"0")}:${r.getUTCMinutes().toString().padStart(2,"0")}:${r.getUTCSeconds().toString().padStart(2,"0")} TCT`
}async function Xn(t){Fn?.abort();const e=new AbortController;Fn=e
;const n=await t.clone().json();return e.signal.aborted||async function(t,e){
const n=t.user?.userID,r=t.userStatus?.status
;if(!n||!r?.type?.startsWith("traveling"))return
;const o=r.flightType&&Hn.includes(r.flightType)?r.flightType:"business",a=new Promise(t=>{
requestAnimationFrame(()=>t(document.querySelector("#profile-mini-root span.sub-desc")))
}),[i,s]=await Promise.all([a,Rn({playerID:n,selection:"fly"})])
;!e.signal.aborted&&i?.isConnected&&s&&function(t,e,n,r){const{signal:o}=r
;let a,i=n
;const s=t.closest("#profile-mini-root")?.querySelector("div.profile-container > svg"),l=s?.nextElementSibling
;function c(){t.isConnected?function(t,e,n){
const r=Date.now(),o=(+Un(e,n,!1)-r)/1e3,a=(+Un(e,n,!0)-r)/1e3;let i;var s
;return i=o<=0?"Landing in "+((s=a)<60?Math.max(0,Math.floor(s))+" sec":Math.floor(s/60)+" min"):"Landing after "+Wn(e,n),
function(t,e,n,r){const o=`${e} (${n})`
;t.innerText!==o&&(t.innerText=o,t.setAttribute("aria-live","polite")),
t.style.color=r<=60?"#e74c3c":r<=300?"#f39c12":""}(t,i,n,o),a>0
}(t,e,i)?void 0===a&&(a=window.setInterval(c,1e3)):(window.clearInterval(a),
a=void 0):r.abort()}function d(){
const t=Hn.map(t=>t+(t===i?" (current)":"")+": "+Wn(e,t))
;l?.setAttribute("title",t.join("\n")),c()}
s&&(s.style.top="14px"),o.addEventListener("abort",()=>window.clearInterval(a),{
once:!0}),"standard"!==i&&"business"!==i||t.addEventListener("click",()=>{
i="standard"===i?"business":"standard",d()},{signal:o}),d()}(i,{
timestamp:"string"==typeof s.timestamp||"number"==typeof s.timestamp?s.timestamp:Date.now(),
country:(s.country??"Unknown")+"",variance:(s.variance??0)+""},o,e)}(n,e),t}
var Gn=[{key:"flighttimer",name:"flight timer",
description:"display flight timer on mini profile and profile",onpage:e.All,
category:n.All,enabled:!1,readyStates:["loading"],run:()=>xe(Xn,qt.minimitm)
}],Yn={},Kn={balboas:{req:["defense","dexterity"],desc:["balboas (def/dex)"]},
frontline:{req:["strength","speed"],desc:["frontline (str/spd)"]},gym3000:{
req:["strength"],desc:["gym3000 (str)"]},isoyamas:{req:["defense"],
desc:["isoyamas (def)"]},rebound:{req:["speed"],desc:["rebound (spd)"]},elites:{
req:["dexterity"],desc:["elites (dex)"]}};function Vn(){
["one","two"].forEach(t=>{
const e=document.getElementById(`nst-spgym-${t}-sel`),n=document.getElementById(`nst-spgym-${t}-msg`)
;if(!e||!n)return;const{mainStat:r,secStat:o}=function(t){const e={},n={}
;for(const r in Yn)t.includes(r)?e[r]=Yn[r]:n[r]=Yn[r];return{mainStat:e,
secStat:n}
}(Kn[e.value].req),a=Object.values(r).reduce((t,e)=>+t+ +e,0),i=Object.values(o).reduce(Object.keys(r).length>1?(t,e)=>+t+ +e:(t,e)=>Math.max(+t,+e),0),s=lt(function(t,e){
return t>=1.25*e?t/1.25-e:1.25*e-t
}(a,i)),l=Object.keys(r).length>1?Object.keys(a>=1.25*i?o:r).join(" and "):(a>=1.25*i?Object.keys(o).filter(t=>Yn[t]===i):Object.keys(r)).join("")
;n.innerText=`Gain ${a>=1.25*i?"no more than":""} ${s} ${l}`})}
var Jn,Qn=u(qt.specialgym,function(t){
const e=_t("specialgymFolded","Special Gym",t);return["one","two"].forEach(t=>{
const n=g({id:"nst-spgym-"+t}),r=function(t){const e=t+"Selected",n=f("select",{
id:`nst-spgym-${t}-sel`,className:"nst-input nst-spgym-sel",
"aria-label":"Special gym "+t});n.addEventListener("change",()=>{
X("gymspecial",{[e]:n.value}),Vn()});const r=W("gymspecial",e)
;return Object.entries(Kn).forEach(([t,e])=>{const o=f("option",{value:t,
innerText:e.desc.join()});o.selected=r===t,n.appendChild(o)}),n}(t),o=w({
id:`nst-spgym-${t}-msg`,classList:"nst-spgym-msg"})
;n.appendChild(r),n.appendChild(o),e.appendChild(n)
}),Object.keys(Yn).length&&Vn(),()=>e.closest(".nst-box")?.remove()})
;async function Zn(t){const e=await t.clone().json()
;if(e&&"object"==typeof e)if("stats"in e&&"object"==typeof e.stats)for(const[n,r]of Object.entries(e.stats))Yn[n]=st(r?.value);else"stat"in e&&e.stat?.name&&(Yn[e.stat.name]=st(e.stat.newValue))
;return Vn(),t}var tr=[{key:"gymspecial",name:"special gym",
description:"show needed stats for special gyms",onpage:e.Gym,category:n.Gym,
enabled:!1,readyStates:["loading"],run:()=>{
Qn(),xe(Zn,qt.gyminfomitm),xe(Zn,qt.gymtrainmitm)}}];function er(t){
return Jn||(Jn=async function(t){const e=(z("apikey")??"")+""
;if(16!==e.length)return;const n=ae()
;if(n&&Date.now()-1e3*n.timestamp<=3e4)return;const r=await le()
;if(!r.ok||e!==z("apikey")+"")return;const o=r.data;await function(t,e,n){
return K(r=>r.apikey===t?{...r,userdata:e,mugperc:n}:r)
}(e,o,ie(o))&&e===z("apikey")+""&&!_()&&n&&n.profile.id===o.profile.id&&t?.(n,o)
}(t).finally(()=>{Jn=void 0,setTimeout(()=>er(t),6e4)}),Jn)}async function nr(){
return ae()||(await Jn,ae())}function rr(t,e){return t.reduce((t,n)=>{
if(e.test(n)){const e=n.match(/\d+/);return t+(e?st(e[0]):0)}return t},0)}
async function or(t){const e=await nr();if(!e||!t.isConnected)return
;const{faction:n,job:r,property:o,education:a,book:i}=e.perks,s=[...n,...r,...o,...a,...i],l=s.filter(t=>/% gym gains?/.test(t)),c=["strength","defense","speed","dexterity"].find(e=>t.className.includes(e)),d=t.closest('ul[class*="properties"]')
;if(!c||d?.querySelector(`[class*="${c}"]`)!==t||t.querySelector("#nst-steadfast-"+c))return
;const u=n.filter(t=>t.includes(c+" gym gains")),p=(s??[]).filter(t=>t.includes(c+" gym gains")),f=rr(u,/\d+/),m=rr(l,/\d+/)+rr(p,/\d+/),h=g({
id:"nst-steadfast-"+c,classList:"nst-steadfast",
innerText:`steadfast: ${f}% (${m}%)`});t.prepend(h)}var ar=[{key:"gymsteadfast",
name:"gym steadfast",description:"show steadfast and bonus gains",onpage:e.Gym,
category:n.Gym,enabled:!1,readyStates:["interactive"],
run:()=>d(or,qt.gymsteadfast)}],ir=[{key:"hidefactiondesc",
name:"hide faction description",description:"hide faction description",
onpage:e.Faction,category:n.Faction,enabled:!1,readyStates:["interactive"],
run:()=>{document.documentElement.classList.add("nst-hide-fact-desc")}}],sr=[{
key:"hidemedals",name:"hide medals",description:"hide medal tab on profile",
onpage:e.Profile,category:n.Profile,enabled:!1,readyStates:["interactive"],
run:function(){document.documentElement.classList.add("nst-hide-medal")}}],lr=[{
key:"hideplane",name:"hide plane",description:"hide plane",onpage:e.Page,
category:n.Home,enabled:!1,readyStates:["loading"],run:()=>{
document.documentElement.classList.add("nst-hide-plane")},
condition:()=>"travel"===Xt()}],cr=[{key:"hideprofilelogs",
name:"hide profile logs",description:"remove the activity log on profile page",
onpage:e.Profile,category:n.Profile,enabled:!1,readyStates:["interactive"],
run:function(){document.documentElement.classList.add("nst-hide-profile-logs")}
}],dr=[{key:"hidewargraph",name:"hide war graph",description:"hide war graph",
onpage:e.Faction,category:n.Faction,enabled:!1,readyStates:["interactive"],
run:()=>{document.documentElement.classList.add("nst-hide-war-graph")}}],ur=[{
key:"idtoname",name:"id near name",description:"add player id near the name",
onpage:e.Profile,category:n.Profile,enabled:!1,readyStates:["interactive"],
run:u(qt.idtoname,function(t){return p("#skip-to-content",e=>{function n(){
const n=t.innerText??t.textContent
;t.isConnected&&e.isConnected&&n&&e.textContent!==n&&(e.textContent=n)}
const r=new MutationObserver(n);return r.observe(t,{childList:!0,
characterData:!0,subtree:!0}),n(),()=>r.disconnect()})})}],pr=[{key:"leftalign",
name:"left align",description:"align torn to the left",onpage:e.All,
category:n.All,enabled:!1,readyStates:["loading"],run:()=>{
document.documentElement.classList.add("nst-left-align")}}]
;async function fr(t){if(!t)return;const e=t.parentElement;if(!e)return
;if(e.querySelector(".nst-live-networth"))return;const n=await nr()
;if(!n||!t.isConnected||t.parentElement!==e||e.querySelector(".nst-live-networth"))return
;const r=n.networth.total,o=n.personalstats.networth.total,a=Math.round(r-o),i=a>0?"text-nstgreen":a<0?"text-nstred":"",s=`<b class='${i}'>$${lt(a)}</b>`,l=b({
classList:"last nst-live-networth",tabIndex:0,ariaLabel:"Live NW: "+lt(r)
}),c=k({classList:"divider"});c.appendChild(k({textContent:"Live Networth"}))
;const d=k({classList:`desc ${i} nst-bold`,innerText:` $${lt(r)} `,
style:"margin-left: 3px; margin-right: 3px;"}),u=f("i",{
classList:"networth-info-icon",title:s,style:"margin-left: 6px;"})
;d.appendChild(u),
l.appendChild(c),l.appendChild(d),e.lastElementChild?.classList.remove("last"),
e.appendChild(l)}var mr=[{key:"livenetworth",name:"live networth",
description:"display live changes on newtworth",onpage:e.Home,category:n.Home,
enabled:!1,readyStates:["interactive"],run:()=>d(fr,qt.livenetworth),
condition:()=>"home"===pe()}];function hr(){
document.addEventListener("dblclick",gr)}function gr(t){const e=t.target
;if(!e||"INPUT"!==e.tagName)return;let n=e.parentElement
;for(let u=0;u<3&&n;u++)n=n.parentElement;if(!n)return
;const r=document.querySelector(".travel-agency-market .availableItemsAmount"),o=r?st(r.getAttribute("value")??"0"):0,a=document.getElementById("user-money"),i=a?st(a.innerText):0,s=n.querySelector(".cost .c-price"),l=s?st(s.innerText):0,c=n.querySelector(".stock .stck-amount"),d=function(t,e,n,r){
if(!e||!n||!r)return"";const o=Math.trunc(t/e)
;return Math.min(o>=r?r:o,n).toString()}(i,l,c?st(c.innerText):0,o);d&&x(e,d)}
var yr=[{key:"maxbuyabroad",name:"max buy abroad",
description:"add max capacity quantity (double-click on input box)",
onpage:e.Home,category:n.Home,enabled:!1,readyStates:["interactive"],
run:()=>c(hr,qt.maxbuyabroad),condition:()=>"abro"===pe()}];function vr(t,e){
let n,r,o,a=0;return async i=>{const s=++a
;void 0!==n&&cancelAnimationFrame(n),r?.();const l=await i.clone().json()
;if(s!==a)return i;const d=e(l);return n=requestAnimationFrame(()=>{
o?.(),o=void 0,d&&(r=c(t=>{o=d(t)},t))}),i}}var br=vr(qt.minilastaction,t=>{
const e=t.user?.lastAction?.seconds;if(null!=e)return t=>{const n=k({
id:"nst-lastaction",textContent:` (${ut(+e).trim()})`});return t.appendChild(n),
()=>n.remove()}}),wr=[{key:"minilastaction",name:"mini profile last action",
description:"display last action on mini profile",onpage:e.All,category:n.All,
enabled:!1,readyStates:["loading"],run:()=>xe(br,qt.minimitm)}],kr=function(){
const t={};for(const[e,n]of Object.entries({a_good_day_to_get_hard:{
task:"Achieve a killstreak of 3 - 10."},a_kimpossible_task:{
task:"Defeat (P) using only melee and temporary weapons."},
a_problem_at_the_tracks:{task:"Defeat 3 (P) without using any guns."},
a_thor_loser:{task:"Use Duke's hammer to hit 8 - 16 unique body parts"},
against_the_odds:{task:"Defeat 2 (P)."},an_honorary_degree:{
task:"Defeat (P) without using any guns"},army_of_one:{
task:"Attack (P) 3 times with various masks."},bakeout_breakout:{
task:"Combine a fruitcake and the lock pick, and send 'special fruitcake' to someone in jail."
},bare_knuckle:{task:"Defeat (P) with no weapons or armor equipped."},
batshit_crazy:{task:"Inflict damage with Penelope."},battering_ram:{
task:"Attack (P) 3 times."},big_tub_of_muscle:{
task:"Defeat (P) despite their gargantuan strength."},birthday_surprise:{
task:"Obtain and send a specific item as a present to Duke."},bonnie_and_clyde:{
task:"Defeat (P), and their spouse."},bountiful:{
task:"Successfully claim 2 - 5 bounties"},bounty_on_the_mutiny:{
task:"Bounty (P) and wait for the bounty to be claimed."},bring_it:{
task:"Defeat Duke in a group attack"},candy_from_babies:{
task:"Collect $50,000 - $250,000 in bounties."},charity_work:{task:"Mug 2 (P)"},
cracking_up:{
task:"Defeat and interrogate (P) for the code to unlock Duke's safe and send the content to Duke after opening it."
},critical_education:{task:"Achieve 3 - 9 critical hits"},
cut_them_down_to_size:{task:"Defeat any player of your level or higher."},
dirty_little_secret:{
task:"Put a bounty on (P), then attack the person who claimed it."},
double_jeopardy:{task:"Put a bounty on (P) and defeat them."},drug_problem:{
task:"Defeat 4 - 7 (P)."},emotional_debt:{
task:"Hit (P) with tear gas or pepper spray."},estranged:{
task:"Injure one of (P)'s legs."},family_ties:{task:"Hospitalize (P) 3 times"},
field_trip:{task:"Win $100 - $1,000,000 on 3 casino games."},fireworks:{
task:"Expend 250 - 1250 rounds of ammunition"},forgotten_bills:{
task:"Defeat (P)"},frenzy:{task:"Defeat any 5 - 15 players."},
get_things_jumping:{task:"Deal and receive damage."},graffiti:{
task:"Hit (P) with pepper spray."},guardian:{task:"Defeat (P)."},hammer_time:{
task:"Defeat (P) with a hammer."},hands_off:{task:"Defeat 3 - 5 (P)."},
hare_meet_tortoise:{task:"Defeat (P) despite their lightning fast speed."},
hide_and_seek:{task:"Find (P) from 3 - 5 listed and defeat them."},
hiding_in_plain_view:{task:"Defeat (P) in a random country."},high_fliers:{
task:"Defeat 3 (P) in random countries"},hobgoblin:{
task:"Defeat a player of your choice 5 times"},immovable_object:{
task:"Defeat (P) despite their impenetrable defense."},inside_job:{
task:"Attack (P) and secrete an item on them."},introduction_duke:{
task:"Complete 10 Duke contracts."},keeping_up_appearances:{
task:"Mug (P) and send them back the money."},kiss_of_death:{
task:"Defeat (P) and use the kiss option."},lack_of_awareness:{
task:"Defeat (P)."},lost_and_found:{task:"Put (P) in the hospital for 12 hours."
},loud_and_clear:{task:"Use 3 - 11 explosive grenades."},loyal_customer:{
task:"Defeat (P)."},make_it_slow:{
task:"Defeat (P) in no fewer than 5 - 9 turns in a single attack."},
marriage_counseling:{task:"Defeat (P)'s spouse."},massacrist:{task:"Defeat (P)."
},meeting_the_challenge:{task:"Mug people for a total of $10,000 - $16,000,000."
},motivator:{task:"Lose or stalemate to (P) on the first attempt."},
new_kid_on_the_block:{task:"Defeat 5 players."},no_man_is_an_island:{
task:"Mug 2 out of 3 (P)."},no_second_chances:{
task:"Defeat (P) on the first attempt."},out_of_the_frying_pan:{
task:"Go to the jail, use Felovax to go to the hospital, then use Zylkene."},
painleth_dentitht:{task:"Defeat (P) with a baseball bat."},party_tricks:{
task:"Defeat (P) despite their nimble dexterity."},pass_the_word:{
task:"Send a message including keyword to (P)."},peak_experience:{
task:"Defeat (P)."},proof_of_the_pudding:{
task:"Use a specific weapon on (P), then send the weapon to them."},
rabbit_response:{task:"Defeat 3 (P) within 30 - 10 minutes."},reconstruction:{
task:"Equip kitchen knife and leather gloves, defeat (P) then dump both items."
},red_faced:{task:"Defeat (P) with a trout on the finishing hit."},
rising_costs:{task:"Hit (P) with a brick."},rolling_in_it:{task:"Mug (P)."},
safari:{task:"Defeat (P) with a rifle in South Africa."},scammer:{
task:"Defeat (P)."},sellout_slayer:{
task:"Buy a gun, use the gun on any 2 - 6 players, then sell it again."},
sending_a_message:{task:"Defeat (P)."},show_some_muscle:{task:"Attack (P)."},
sleep_aid:{task:"Defeat (P)."},some_people:{
task:"Send any item as a parcel to (P)."},standard_routine:{
task:"Defeat (P) with a clubbed weapon, fists or kick."},stomach_upset:{
task:"Injure (P)'s stomach."},swan_step_too_far:{
task:"Get an item from the dump and defeat its previous owner."},
the_executive_game:{task:"Defeat (P) using only fists or kick."},
the_tattoo_artist:{task:"Defeat (P) using only a slashing or piercing weapon."},
three_peat:{task:"Leave any player, mug any player and hospitalize any player."
},training_day:{task:"Use 250 - 1,250 energy in the gym."},tree_huggers:{
task:"Defeat 5 - 8 (P)."},undercutters:{task:"Defeat 3 (P)."},
unwanted_attention:{task:"Hospitalize 4 (P)."},withdrawal:{
task:"Injure (P)'s both arms."},wrath_of_duke:{task:"Defeat 4 (P)."}
}))t[xr(e)]=n;return t}();function xr(t){
return t.toLowerCase().replace(/[ -]/g,"_").replace(/[:!,]/g,"")}function Sr(t){
const e=t.querySelector(".max-height-fix");if(!e)return
;const n=t.querySelector(".title-black")?.firstChild?.textContent?.replace(/\n/g,"").trim(),r=e.querySelector(".nst-mission-task")
;if(!n)return void r?.remove();const o=function(t){
return kr[xr(t)]?.task??"mission not found"}(n)
;if(r?.textContent==="todo: "+o)return;const a=r??k({
classList:"text-nstmain nst-mission-task"})
;a.replaceChildren(f("br",{}),f("br",{}),f("b",{textContent:"todo:"
})," "+o),r||e.append(a)}var Cr=[{key:"missionhelper",name:"mission helper",
description:"tips for missions before accepting",onpage:e.Page,
category:n.Mission,enabled:!1,readyStates:["interactive"],
run:u(qt.missionhelper,function(t){
t.querySelectorAll(":scope > div[id^=mission]").forEach(Sr)
;const e=new MutationObserver(n=>{const r=new Set
;for(const e of n)if(e.target===t)for(const t of e.addedNodes)t instanceof Element&&t.matches("div[id^=mission]")&&r.add(t);else{
const t=(e.target instanceof Element?e.target:e.target.parentElement)?.closest("div[id^=mission]")
;t&&r.add(t)}for(const e of r)e.parentElement===t&&Sr(e);e.takeRecords()})
;return e.observe(t,{subtree:!0,childList:!0,characterData:!0
}),()=>e.disconnect()}),condition:()=>"missions"===Xt()}];function Lr(t){
return e=>{"old"in e&&"new"in e&&t(e)}}function Er(t){GM.notification(t)}
var Tr=[{key:"notidrug",name:"drug cooldown",
description:"display a notification when not on drugs",onpage:e.Notification,
category:n.Notification,enabled:!1,readyStates:["complete"],run:Lr(function(t){
const{old:e,new:n}=t,r=n?.cooldowns?.drug;0!==e?.cooldowns?.drug&&0===r&&Er({
title:"NST: Drug Cooldown",text:"Your drug cooldown has expired."})})},{
key:"notitrav",name:"traveling",
description:"display a notification when you are about to land",
onpage:e.Notification,category:n.Notification,enabled:!1,
readyStates:["complete"],run:Lr(function(t){
const{old:e,new:n}=t,r=n?.travel?.time_left,o=e?.travel?.time_left,a=n?.travel?.destination,i=e.travel.destination===a&&o>0&&o<=120
;r>0&&r<=120&&!i&&Er({title:"NST: Travel",text:`${a} - Landing in ${ut(r)}`})})
},{key:"notihosp",name:"hospital",
description:"display a notification when almost out of hosp",
onpage:e.Notification,category:n.Notification,enabled:!1,
readyStates:["complete"],run:Lr(function(t){
const{old:e,new:n}=t,r=se(n),o=se(e),a=n.timestamp,i=r-a,s=o-e.timestamp
;i>0&&i<=300&&!(o>a&&s>0&&s<=300)&&r>vn()&&Er({title:"NST: Hospital",
text:"Out of hosp in "+ut(Math.round(i))})})},{key:"notimsg",name:"messages",
description:"display a notification when there are new messages",
onpage:e.Notification,category:n.Notification,enabled:!1,
readyStates:["complete"],run:Lr(function(t){
const{old:e,new:n}=t,r=n.notifications.messages;r>e.notifications.messages&&Er({
title:"NST: New Message",text:`You have ${r} new message${1===r?"":"s"}.`})})},{
key:"notievent",name:"events",
description:"display a notification when there are new events",
onpage:e.Notification,category:n.Notification,enabled:!1,
readyStates:["complete"],run:Lr(function(t){
const{old:e,new:n}=t,r=n.notifications.events;r>e.notifications.events&&Er({
title:"NST: New Event",text:`You have ${r} new event${1===r?"":"s"}.`})})}]
;function Dr(t){if(!t)return
;const e=t.querySelector(".total-price"),n=t.querySelector(".action")
;e&&n&&st(e.innerText)*+(z("mugperc")??.05)>=st(W("pointsmuglight","threshold")+"")&&n.classList.add("nst-mug-target")
}var Ir=[{key:"pointsmuglight",name:"points mug helper",
description:"highlight profitable points for mugs",onpage:e.Points,
category:n.Points,enabled:!1,readyStates:["interactive"],
run:()=>d(Dr,qt.pointsmuglight+" > li")}];function _r(t){
t.firstElementChild&&function(t){if(!t||t.classList.contains("yes"))return
;t.classList.add("yes");const e=t.getAttribute("href");if(!e)return
;const n=e.replace(/=buy/g,"=buy1").replace(/=remove/g,"=remove1").replace(/&points=\d+$/g,"")
;t.setAttribute("href",n)}(t.firstElementChild)}var Ar=[{key:"pointsnoconfirm",
name:"points quick buy",description:"remove confirmation in points market",
onpage:e.Points,category:n.Points,enabled:!1,readyStates:["interactive"],
run:()=>d(_r,qt.pointsnoconfirm+" > li")}],Pr=qt.pokerNameSelector
;function qr(t){if(!t||t.querySelector("a"))return
;const e=t.textContent?.trim()??"";if(!e)return;const n=m({
classList:"nst-pokername",href:"profiles.php?NID="+encodeURIComponent(e),
target:"_blank",innerText:e});t.textContent="",t.appendChild(n)}var Mr=[{
key:"pokername",name:"poker name link",
description:"add link to poker player name",onpage:e.Page,category:n.Casino,
enabled:!1,readyStates:["interactive"],run:u(qt.pokername,t=>d(qr,Pr,t)),
condition:()=>"holdem"===Xt()}];function Or(t,e,n){return(e=function(t){
var e=function(t){if("object"!=typeof t||!t)return t;var e=t[Symbol.toPrimitive]
;if(void 0!==e){var n=e.call(t,"string");if("object"!=typeof n)return n
;throw new TypeError("@@toPrimitive must return a primitive value.")}return t+""
}(t);return"symbol"==typeof e?e:e+""}(e))in t?Object.defineProperty(t,e,{
value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function Nr(){
return Nr=Object.assign?Object.assign.bind():function(t){
for(var e=1;e<arguments.length;e++){var n=arguments[e]
;for(var r in n)({}).hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t
},Nr.apply(null,arguments)}function jr(t,e){var n=Object.keys(t)
;if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t)
;e&&(r=r.filter(function(e){
return Object.getOwnPropertyDescriptor(t,e).enumerable})),n.push.apply(n,r)}
return n}function Fr(t){for(var e=1;e<arguments.length;e++){
var n=null!=arguments[e]?arguments[e]:{}
;e%2?jr(Object(n),!0).forEach(function(e){Or(t,e,n[e])
}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):jr(Object(n)).forEach(function(e){
Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))})}return t}
function Br(t){
return Br="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){
return typeof t}:function(t){
return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t
},Br(t)}function Rr(t){
if("undefined"!=typeof window&&window.navigator)return!!navigator.userAgent.match(t)
}
var zr,$r=Rr(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),Hr=Rr(/Edge/i),Ur=Rr(/firefox/i),Wr=Rr(/safari/i)&&!Rr(/chrome/i)&&!Rr(/android/i),Xr=Rr(/iP(ad|od|hone)/i),Gr=Rr(/chrome/i)&&Rr(/android/i),Yr={
capture:!1,passive:!1};function Kr(t,e,n){t.addEventListener(e,n,!$r&&Yr)}
function Vr(t,e,n){t.removeEventListener(e,n,!$r&&Yr)}function Jr(t,e){if(e){
if(">"===e[0]&&(e=e.substring(1)),t)try{if(t.matches)return t.matches(e)
;if(t.msMatchesSelector)return t.msMatchesSelector(e)
;if(t.webkitMatchesSelector)return t.webkitMatchesSelector(e)}catch(n){return!1}
return!1}}function Qr(t){
return t.host&&t!==document&&t.host.nodeType&&t.host!==t?t.host:t.parentNode}
function Zr(t,e,n,r){if(t){n=n||document;do{
if(null!=e&&(">"===e[0]?t.parentNode===n&&Jr(t,e):Jr(t,e))||r&&t===n)return t
;if(t===n)break}while(t=Qr(t))}return null}
var to,eo,no,ro,oo,ao,io,so,lo,co,uo,po,fo,mo,ho=/\s+/g;function go(t,e,n){
t&&e&&(t.classList?t.classList[n?"add":"remove"](e):t.className=((" "+t.className+" ").replace(ho," ").replace(" "+e+" "," ")+(n?" "+e:"")).replace(ho," "))
}function yo(t,e,n){var r=t&&t.style;if(r){
if(void 0===n)return document.defaultView&&document.defaultView.getComputedStyle?n=document.defaultView.getComputedStyle(t,""):t.currentStyle&&(n=t.currentStyle),
void 0===e?n:n[e]
;e in r||-1!==e.indexOf("webkit")||(e="-webkit-"+e),r[e]=n+("string"==typeof n?"":"px")
}}function vo(t,e){var n="";if("string"==typeof t)n=t;else do{
var r=yo(t,"transform");r&&"none"!==r&&(n=r+" "+n)}while(!e&&(t=t.parentNode))
;var o=window.DOMMatrix||window.WebKitCSSMatrix||window.CSSMatrix||window.MSCSSMatrix
;return o&&new o(n)}function bo(t,e,n){if(t){
var r=t.getElementsByTagName(e),o=0,a=r.length;if(n)for(;o<a;o++)n(r[o],o)
;return r}return[]}function wo(){
return document.scrollingElement||document.documentElement}
function ko(t,e,n,r,o){if(t.getBoundingClientRect||t===window){var a,i,s,l,c,d,u
;if(t!==window&&t.parentNode&&t!==wo()?(i=(a=t.getBoundingClientRect()).top,
s=a.left,
l=a.bottom,c=a.right,d=a.height,u=a.width):(i=0,s=0,l=window.innerHeight,
c=window.innerWidth,
d=window.innerHeight,u=window.innerWidth),(e||n)&&t!==window&&(o=o||t.parentNode,
!$r))do{
if(o&&o.getBoundingClientRect&&("none"!==yo(o,"transform")||n&&"static"!==yo(o,"position"))){
var p=o.getBoundingClientRect()
;i-=p.top+parseInt(yo(o,"border-top-width")),s-=p.left+parseInt(yo(o,"border-left-width")),
l=i+a.height,c=s+a.width;break}}while(o=o.parentNode);if(r&&t!==window){
var f=vo(o||t),m=f&&f.a,h=f&&f.d;f&&(l=(i/=h)+(d/=h),c=(s/=m)+(u/=m))}return{
top:i,left:s,bottom:l,right:c,width:u,height:d}}}function xo(t,e,n){
for(var r=To(t,!0),o=ko(t)[e];r;){var a=ko(r)[n]
;if(!("top"===n||"left"===n?o>=a:o<=a))return r;if(r===wo())break;r=To(r,!1)}
return!1}function So(t,e,n,r){for(var o=0,a=0,i=t.children;a<i.length;){
if("none"!==i[a].style.display&&i[a]!==xa.ghost&&(r||i[a]!==xa.dragged)&&Zr(i[a],n.draggable,t,!1)){
if(o===e)return i[a];o++}a++}return null}function Co(t,e){
for(var n=t.lastElementChild;n&&(n===xa.ghost||"none"===yo(n,"display")||e&&!Jr(n,e));)n=n.previousElementSibling
;return n||null}function Lo(t,e){var n=0;if(!t||!t.parentNode)return-1
;for(;t=t.previousElementSibling;)"TEMPLATE"===t.nodeName.toUpperCase()||t===xa.clone||e&&!Jr(t,e)||n++
;return n}function Eo(t){var e=0,n=0,r=wo();if(t)do{var o=vo(t),a=o.a,i=o.d
;e+=t.scrollLeft*a,n+=t.scrollTop*i}while(t!==r&&(t=t.parentNode));return[e,n]}
function To(t,e){if(!t||!t.getBoundingClientRect)return wo();var n=t,r=!1;do{
if(n.clientWidth<n.scrollWidth||n.clientHeight<n.scrollHeight){var o=yo(n)
;if(n.clientWidth<n.scrollWidth&&("auto"==o.overflowX||"scroll"==o.overflowX)||n.clientHeight<n.scrollHeight&&("auto"==o.overflowY||"scroll"==o.overflowY)){
if(!n.getBoundingClientRect||n===document.body)return wo();if(r||e)return n;r=!0
}}}while(n=n.parentNode);return wo()}function Do(t,e){
return Math.round(t.top)===Math.round(e.top)&&Math.round(t.left)===Math.round(e.left)&&Math.round(t.height)===Math.round(e.height)&&Math.round(t.width)===Math.round(e.width)
}function Io(t,e){return function(){if(!zr){var n=arguments
;1===n.length?t.call(this,n[0]):t.apply(this,n),zr=setTimeout(function(){
zr=void 0},e)}}}function _o(t,e,n){t.scrollLeft+=e,t.scrollTop+=n}
function Ao(t){var e=window.Polymer,n=window.jQuery||window.Zepto
;return e&&e.dom?e.dom(t).cloneNode(!0):n?n(t).clone(!0)[0]:t.cloneNode(!0)}
function Po(t,e,n){var r={};return Array.from(t.children).forEach(function(o){
var a,i,s,l;if(Zr(o,e.draggable,t,!1)&&!o.animated&&o!==n){var c=ko(o)
;r.left=Math.min(null!==(a=r.left)&&void 0!==a?a:1/0,c.left),
r.top=Math.min(null!==(i=r.top)&&void 0!==i?i:1/0,c.top),
r.right=Math.max(null!==(s=r.right)&&void 0!==s?s:-1/0,c.right),
r.bottom=Math.max(null!==(l=r.bottom)&&void 0!==l?l:-1/0,c.bottom)}
}),r.width=r.right-r.left,r.height=r.bottom-r.top,r.x=r.left,r.y=r.top,r}
var qo,Mo,Oo,No,jo,Fo,Bo,Ro,zo,$o,Ho,Uo="Sortable"+(new Date).getTime(),Wo=[],Xo={
initializeByDefault:!0},Go={mount:function(t){
for(var e in Xo)Xo.hasOwnProperty(e)&&!(e in t)&&(t[e]=Xo[e])
;Wo.forEach(function(e){
if(e.pluginName===t.pluginName)throw"Sortable: Cannot mount plugin ".concat(t.pluginName," more than once")
}),Wo.push(t)},pluginEvent:function(t,e,n){var r=this
;this.eventCanceled=!1,n.cancel=function(){r.eventCanceled=!0};var o=t+"Global"
;Wo.forEach(function(r){
e[r.pluginName]&&(e[r.pluginName][o]&&e[r.pluginName][o](Fr({sortable:e
},n)),e.options[r.pluginName]&&e[r.pluginName][t]&&e[r.pluginName][t](Fr({
sortable:e},n)))})},initializePlugins:function(t,e,n,r){
for(var o in Wo.forEach(function(r){var o=r.pluginName
;if(t.options[o]||r.initializeByDefault){var a=new r(t,e,t.options)
;a.sortable=t,a.options=t.options,t[o]=a,Nr(n,a.defaults)}
}),t.options)if(t.options.hasOwnProperty(o)){
var a=this.modifyOption(t,o,t.options[o]);void 0!==a&&(t.options[o]=a)}},
getEventProperties:function(t,e){var n={};return Wo.forEach(function(r){
"function"==typeof r.eventProperties&&Nr(n,r.eventProperties.call(e[r.pluginName],t))
}),n},modifyOption:function(t,e,n){var r;return Wo.forEach(function(o){
t[o.pluginName]&&o.optionListeners&&"function"==typeof o.optionListeners[e]&&(r=o.optionListeners[e].call(t[o.pluginName],n))
}),r}},Yo=["evt"],Ko=function(t,e){
var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=n.evt,o=function(t,e){
if(null==t)return{};var n,r,o=function(t,e){if(null==t)return{};var n={}
;for(var r in t)if({}.hasOwnProperty.call(t,r)){if(-1!==e.indexOf(r))continue
;n[r]=t[r]}return n}(t,e);if(Object.getOwnPropertySymbols){
var a=Object.getOwnPropertySymbols(t)
;for(r=0;r<a.length;r++)n=a[r],-1===e.indexOf(n)&&{}.propertyIsEnumerable.call(t,n)&&(o[n]=t[n])
}return o}(n,Yo);Go.pluginEvent.bind(xa)(t,e,Fr({dragEl:to,parentEl:eo,
ghostEl:no,rootEl:ro,nextEl:oo,lastDownEl:ao,cloneEl:io,cloneHidden:so,
dragStarted:Bo,putSortable:mo,activeSortable:xa.active,originalEvent:r,
oldIndex:lo,oldDraggableIndex:uo,newIndex:co,newDraggableIndex:po,
hideGhostForTarget:pa,unhideGhostForTarget:fa,cloneNowHidden:function(){so=!0},
cloneNowShown:function(){so=!1},dispatchSortableEvent:function(t){Vo({
sortable:e,name:t,originalEvent:r})}},o))};function Vo(t){!function(t){
var e=t.sortable,n=t.rootEl,r=t.name,o=t.targetEl,a=t.cloneEl,i=t.toEl,s=t.fromEl,l=t.oldIndex,c=t.newIndex,d=t.oldDraggableIndex,u=t.newDraggableIndex,p=t.originalEvent,f=t.putSortable,m=t.extraEventProperties
;if(e=e||n&&n[Uo]){
var h,g=e.options,y="on"+r.charAt(0).toUpperCase()+r.substr(1)
;!window.CustomEvent||$r||Hr?(h=document.createEvent("Event")).initEvent(r,!0,!0):h=new CustomEvent(r,{
bubbles:!0,cancelable:!0
}),h.to=i||n,h.from=s||n,h.item=o||n,h.clone=a,h.oldIndex=l,
h.newIndex=c,h.oldDraggableIndex=d,
h.newDraggableIndex=u,h.originalEvent=p,h.pullMode=f?f.lastPutMode:void 0
;var v=Fr(Fr({},m),Go.getEventProperties(r,e));for(var b in v)h[b]=v[b]
;n&&n.dispatchEvent(h),g[y]&&g[y].call(e,h)}}(Fr({putSortable:mo,cloneEl:io,
targetEl:to,rootEl:ro,oldIndex:lo,oldDraggableIndex:uo,newIndex:co,
newDraggableIndex:po},t))}
var Jo=!1,Qo=!1,Zo=[],ta=!1,ea=!1,na=[],ra=!1,oa=[],aa="undefined"!=typeof document,ia=Xr,sa=Hr||$r?"cssFloat":"float",la=aa&&!Gr&&!Xr&&"draggable"in document.createElement("div"),ca=function(){
if(aa){if($r)return!1;var t=document.createElement("x")
;return t.style.cssText="pointer-events:auto","auto"===t.style.pointerEvents}
}(),da=function(t,e){
var n=yo(t),r=parseInt(n.width)-parseInt(n.paddingLeft)-parseInt(n.paddingRight)-parseInt(n.borderLeftWidth)-parseInt(n.borderRightWidth),o=So(t,0,e),a=So(t,1,e),i=o&&yo(o),s=a&&yo(a),l=i&&parseInt(i.marginLeft)+parseInt(i.marginRight)+ko(o).width,c=s&&parseInt(s.marginLeft)+parseInt(s.marginRight)+ko(a).width
;if("flex"===n.display)return"column"===n.flexDirection||"column-reverse"===n.flexDirection?"vertical":"horizontal"
;if("grid"===n.display)return n.gridTemplateColumns.split(" ").length<=1?"vertical":"horizontal"
;if(o&&i.float&&"none"!==i.float){var d="left"===i.float?"left":"right"
;return!a||"both"!==s.clear&&s.clear!==d?"horizontal":"vertical"}
return o&&("block"===i.display||"flex"===i.display||"table"===i.display||"grid"===i.display||l>=r&&"none"===n[sa]||a&&"none"===n[sa]&&l+c>r)?"vertical":"horizontal"
},ua=function(t){function e(t,n){return function(r,o,a,i){
var s=r.options.group.name&&o.options.group.name&&r.options.group.name===o.options.group.name
;if(null==t&&(n||s))return!0;if(null==t||!1===t)return!1
;if(n&&"clone"===t)return t
;if("function"==typeof t)return e(t(r,o,a,i),n)(r,o,a,i)
;var l=(n?r:o).options.group.name
;return!0===t||"string"==typeof t&&t===l||t.join&&t.indexOf(l)>-1}}
var n={},r=t.group;r&&"object"==Br(r)||(r={name:r
}),n.name=r.name,n.checkPull=e(r.pull,!0),
n.checkPut=e(r.put),n.revertClone=r.revertClone,t.group=n},pa=function(){
!ca&&no&&yo(no,"display","none")},fa=function(){!ca&&no&&yo(no,"display","")}
;aa&&!Gr&&document.addEventListener("click",function(t){
if(Qo)return t.preventDefault(),
t.stopPropagation&&t.stopPropagation(),t.stopImmediatePropagation&&t.stopImmediatePropagation(),
Qo=!1,!1},!0);var ma,ha,ga,ya,va,ba,wa=function(t){if(to){
t=t.touches?t.touches[0]:t;var e=(o=t.clientX,a=t.clientY,Zo.some(function(t){
var e=t[Uo].options.emptyInsertThreshold;if(e&&!Co(t)){
var n=ko(t),r=o>=n.left-e&&o<=n.right+e,s=a>=n.top-e&&a<=n.bottom+e
;return r&&s?i=t:void 0}}),i);if(e){var n={}
;for(var r in t)t.hasOwnProperty(r)&&(n[r]=t[r])
;n.target=n.rootEl=e,n.preventDefault=void 0,
n.stopPropagation=void 0,e[Uo]._onDragOver(n)}}var o,a,i},ka=function(t){
to&&to.parentNode[Uo]._isOutsideThisEl(t.target)};function xa(t,e){
if(!t||!t.nodeType||1!==t.nodeType)throw"Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(t))
;this.el=t,this.options=e=Nr({},e),t[Uo]=this;var n,r,o={group:null,sort:!0,
disabled:!1,store:null,handle:null,
draggable:/^[uo]l$/i.test(t.nodeName)?">li":">*",swapThreshold:1,invertSwap:!1,
invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){
return da(t,this.options)},ghostClass:"sortable-ghost",
chosenClass:"sortable-chosen",dragClass:"sortable-drag",ignore:"a, img",
filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(t,e){
t.setData("Text",e.textContent)},dropBubble:!1,dragoverBubble:!1,
dataIdAttr:"data-id",delay:0,delayOnTouchOnly:!1,
touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,
forceFallback:!1,fallbackClass:"sortable-fallback",fallbackOnBody:!1,
fallbackTolerance:0,fallbackOffset:{x:0,y:0},
supportPointer:!1!==xa.supportPointer&&"PointerEvent"in window&&(!Wr||Xr),
emptyInsertThreshold:5}
;for(var a in Go.initializePlugins(this,t,o),o)!(a in e)&&(e[a]=o[a])
;for(var i in ua(e),
this)"_"===i.charAt(0)&&"function"==typeof this[i]&&(this[i]=this[i].bind(this))
;this.nativeDraggable=!e.forceFallback&&la,
this.nativeDraggable&&(this.options.touchStartThreshold=1),
e.supportPointer?Kr(t,"pointerdown",this._onTapStart):(Kr(t,"mousedown",this._onTapStart),
Kr(t,"touchstart",this._onTapStart)),
this.nativeDraggable&&(Kr(t,"dragover",this),
Kr(t,"dragenter",this)),Zo.push(this.el),
e.store&&e.store.get&&this.sort(e.store.get(this)||[]),Nr(this,(r=[],{
captureAnimationState:function(){
r=[],this.options.animation&&[].slice.call(this.el.children).forEach(function(t){
if("none"!==yo(t,"display")&&t!==xa.ghost){r.push({target:t,rect:ko(t)})
;var e=Fr({},r[r.length-1].rect);if(t.thisAnimationDuration){var n=vo(t,!0)
;n&&(e.top-=n.f,e.left-=n.e)}t.fromRect=e}})},addAnimationState:function(t){
r.push(t)},removeAnimationState:function(t){r.splice(function(t,e){
for(var n in t)if(t.hasOwnProperty(n))for(var r in e)if(e.hasOwnProperty(r)&&e[r]===t[n][r])return+n
;return-1}(r,{target:t}),1)},animateAll:function(t){var e=this
;if(!this.options.animation)return clearTimeout(n),
void("function"==typeof t&&t());var o=!1,a=0;r.forEach(function(t){
var n=0,r=t.target,i=r.fromRect,s=ko(r),l=r.prevFromRect,c=r.prevToRect,d=t.rect,u=vo(r,!0)
;u&&(s.top-=u.f,
s.left-=u.e),r.toRect=s,r.thisAnimationDuration&&Do(l,s)&&!Do(i,s)&&(d.top-s.top)/(d.left-s.left)===(i.top-s.top)/(i.left-s.left)&&(n=function(t,e,n,r){
return Math.sqrt(Math.pow(e.top-t.top,2)+Math.pow(e.left-t.left,2))/Math.sqrt(Math.pow(e.top-n.top,2)+Math.pow(e.left-n.left,2))*r.animation
}(d,l,c,e.options)),
Do(s,i)||(r.prevFromRect=i,r.prevToRect=s,n||(n=e.options.animation),
e.animate(r,d,s,n)),
n&&(o=!0,a=Math.max(a,n),clearTimeout(r.animationResetTimer),
r.animationResetTimer=setTimeout(function(){
r.animationTime=0,r.prevFromRect=null,
r.fromRect=null,r.prevToRect=null,r.thisAnimationDuration=null
},n),r.thisAnimationDuration=n)}),clearTimeout(n),o?n=setTimeout(function(){
"function"==typeof t&&t()},a):"function"==typeof t&&t(),r=[]},
animate:function(t,e,n,r){if(r){yo(t,"transition",""),yo(t,"transform","")
;var o=vo(this.el),a=o&&o.a,i=o&&o.d,s=(e.left-n.left)/(a||1),l=(e.top-n.top)/(i||1)
;t.animatingX=!!s,
t.animatingY=!!l,yo(t,"transform","translate3d("+s+"px,"+l+"px,0)"),
this.forRepaintDummy=function(t){return t.offsetWidth
}(t),yo(t,"transition","transform "+r+"ms"+(this.options.easing?" "+this.options.easing:"")),
yo(t,"transform","translate3d(0,0,0)"),
"number"==typeof t.animated&&clearTimeout(t.animated),
t.animated=setTimeout(function(){
yo(t,"transition",""),yo(t,"transform",""),t.animated=!1,
t.animatingX=!1,t.animatingY=!1},r)}}}))}function Sa(t,e,n,r,o,a,i,s){
var l,c,d=t[Uo],u=d.options.onMove
;return!window.CustomEvent||$r||Hr?(l=document.createEvent("Event")).initEvent("move",!0,!0):l=new CustomEvent("move",{
bubbles:!0,cancelable:!0
}),l.to=e,l.from=t,l.dragged=n,l.draggedRect=r,l.related=o||e,
l.relatedRect=a||ko(e),l.willInsertAfter=s,l.originalEvent=i,t.dispatchEvent(l),
u&&(c=u.call(d,l,i)),c}function Ca(t){t.draggable=!1}function La(){ra=!1}
function Ea(t){
for(var e=t.tagName+t.className+t.src+t.href+t.textContent,n=e.length,r=0;n--;)r+=e.charCodeAt(n)
;return r.toString(36)}function Ta(t){return setTimeout(t,0)}function Da(t){
return clearTimeout(t)}xa.prototype={constructor:xa,
_isOutsideThisEl:function(t){this.el.contains(t)||t===this.el||(Ro=null)},
_getDirection:function(t,e){
return"function"==typeof this.options.direction?this.options.direction.call(this,t,e,to):this.options.direction
},_onTapStart:function(t){if(t.cancelable){
var e=this,n=this.el,r=this.options,o=r.preventOnFilter,a=t.type,i=t.touches&&t.touches[0]||t.pointerType&&"touch"===t.pointerType&&t,s=(i||t).target,l=t.target.shadowRoot&&(t.path&&t.path[0]||t.composedPath&&t.composedPath()[0])||s,c=r.filter
;if(function(t){oa.length=0
;for(var e=t.getElementsByTagName("input"),n=e.length;n--;){var r=e[n]
;r.checked&&oa.push(r)}
}(n),!to&&!(/mousedown|pointerdown/.test(a)&&0!==t.button||r.disabled)&&!l.isContentEditable&&(this.nativeDraggable||!Wr||!s||"SELECT"!==s.tagName.toUpperCase())&&!((s=Zr(s,r.draggable,n,!1))&&s.animated||ao===s)){
if(lo=Lo(s),uo=Lo(s,r.draggable),"function"==typeof c){
if(c.call(this,t,s,this))return Vo({sortable:e,rootEl:l,name:"filter",
targetEl:s,toEl:n,fromEl:n}),Ko("filter",e,{evt:t}),void(o&&t.preventDefault())
}else if(c&&(c=c.split(",").some(function(r){
if(r=Zr(l,r.trim(),n,!1))return Vo({sortable:e,rootEl:r,name:"filter",
targetEl:s,fromEl:n,toEl:n}),Ko("filter",e,{evt:t}),!0
})))return void(o&&t.preventDefault())
;r.handle&&!Zr(l,r.handle,n,!1)||this._prepareDragStart(t,i,s)}}},
_prepareDragStart:function(t,e,n){
var r,o=this,a=o.el,i=o.options,s=a.ownerDocument;if(n&&!to&&n.parentNode===a){
var l=ko(n)
;if(ro=a,eo=(to=n).parentNode,oo=to.nextSibling,ao=n,fo=i.group,xa.dragged=to,
qo={target:to,clientX:(e||t).clientX,clientY:(e||t).clientY
},jo=qo.clientX-l.left,
Fo=qo.clientY-l.top,this._lastX=(e||t).clientX,this._lastY=(e||t).clientY,
to.style["will-change"]="all",r=function(){Ko("delayEnded",o,{evt:t
}),xa.eventCanceled?o._onDrop():(o._disableDelayedDragEvents(),
!Ur&&o.nativeDraggable&&(to.draggable=!0),o._triggerDragStart(t,e),Vo({
sortable:o,name:"choose",originalEvent:t}),go(to,i.chosenClass,!0))
},i.ignore.split(",").forEach(function(t){bo(to,t.trim(),Ca)
}),Kr(s,"dragover",wa),
Kr(s,"mousemove",wa),Kr(s,"touchmove",wa),i.supportPointer?(Kr(s,"pointerup",o._onDrop),
!this.nativeDraggable&&Kr(s,"pointercancel",o._onDrop)):(Kr(s,"mouseup",o._onDrop),
Kr(s,"touchend",o._onDrop),
Kr(s,"touchcancel",o._onDrop)),Ur&&this.nativeDraggable&&(this.options.touchStartThreshold=4,
to.draggable=!0),Ko("delayStart",this,{evt:t
}),!i.delay||i.delayOnTouchOnly&&!e||this.nativeDraggable&&(Hr||$r))r();else{
if(xa.eventCanceled)return void this._onDrop()
;i.supportPointer?(Kr(s,"pointerup",o._disableDelayedDrag),
Kr(s,"pointercancel",o._disableDelayedDrag)):(Kr(s,"mouseup",o._disableDelayedDrag),
Kr(s,"touchend",o._disableDelayedDrag),
Kr(s,"touchcancel",o._disableDelayedDrag)),
Kr(s,"mousemove",o._delayedDragTouchMoveHandler),
Kr(s,"touchmove",o._delayedDragTouchMoveHandler),
i.supportPointer&&Kr(s,"pointermove",o._delayedDragTouchMoveHandler),
o._dragStartTimer=setTimeout(r,i.delay)}}},
_delayedDragTouchMoveHandler:function(t){var e=t.touches?t.touches[0]:t
;Math.max(Math.abs(e.clientX-this._lastX),Math.abs(e.clientY-this._lastY))>=Math.floor(this.options.touchStartThreshold/(this.nativeDraggable&&window.devicePixelRatio||1))&&this._disableDelayedDrag()
},_disableDelayedDrag:function(){
to&&Ca(to),clearTimeout(this._dragStartTimer),this._disableDelayedDragEvents()},
_disableDelayedDragEvents:function(){var t=this.el.ownerDocument
;Vr(t,"mouseup",this._disableDelayedDrag),
Vr(t,"touchend",this._disableDelayedDrag),
Vr(t,"touchcancel",this._disableDelayedDrag),
Vr(t,"pointerup",this._disableDelayedDrag),
Vr(t,"pointercancel",this._disableDelayedDrag),
Vr(t,"mousemove",this._delayedDragTouchMoveHandler),
Vr(t,"touchmove",this._delayedDragTouchMoveHandler),
Vr(t,"pointermove",this._delayedDragTouchMoveHandler)},
_triggerDragStart:function(t,e){
e=e||"touch"==t.pointerType&&t,!this.nativeDraggable||e?this.options.supportPointer?Kr(document,"pointermove",this._onTouchMove):Kr(document,e?"touchmove":"mousemove",this._onTouchMove):(Kr(to,"dragend",this),
Kr(ro,"dragstart",this._onDragStart));try{document.selection?Ta(function(){
document.selection.empty()}):window.getSelection().removeAllRanges()}catch(n){}
},_dragStarted:function(t,e){if(Jo=!1,ro&&to){Ko("dragStarted",this,{evt:e
}),this.nativeDraggable&&Kr(document,"dragover",ka);var n=this.options
;!t&&go(to,n.dragClass,!1),
go(to,n.ghostClass,!0),xa.active=this,t&&this._appendGhost(),Vo({sortable:this,
name:"start",originalEvent:e})}else this._nulling()},
_emulateDragOver:function(){if(Mo){
this._lastX=Mo.clientX,this._lastY=Mo.clientY,pa()
;for(var t=document.elementFromPoint(Mo.clientX,Mo.clientY),e=t;t&&t.shadowRoot&&(t=t.shadowRoot.elementFromPoint(Mo.clientX,Mo.clientY))!==e;)e=t
;if(to.parentNode[Uo]._isOutsideThisEl(t),e)do{if(e[Uo]&&e[Uo]._onDragOver({
clientX:Mo.clientX,clientY:Mo.clientY,target:t,rootEl:e
})&&!this.options.dragoverBubble)break;t=e}while(e=Qr(e));fa()}},
_onTouchMove:function(t){if(qo){
var e=this.options,n=e.fallbackTolerance,r=e.fallbackOffset,o=t.touches?t.touches[0]:t,a=no&&vo(no,!0),i=no&&a&&a.a,s=no&&a&&a.d,l=ia&&Ho&&Eo(Ho),c=(o.clientX-qo.clientX+r.x)/(i||1)+(l?l[0]-na[0]:0)/(i||1),d=(o.clientY-qo.clientY+r.y)/(s||1)+(l?l[1]-na[1]:0)/(s||1)
;if(!xa.active&&!Jo){
if(n&&Math.max(Math.abs(o.clientX-this._lastX),Math.abs(o.clientY-this._lastY))<n)return
;this._onDragStart(t,!0)}if(no){a?(a.e+=c-(Oo||0),a.f+=d-(No||0)):a={a:1,b:0,
c:0,d:1,e:c,f:d}
;var u="matrix(".concat(a.a,",").concat(a.b,",").concat(a.c,",").concat(a.d,",").concat(a.e,",").concat(a.f,")")
;yo(no,"webkitTransform",u),
yo(no,"mozTransform",u),yo(no,"msTransform",u),yo(no,"transform",u),
Oo=c,No=d,Mo=o}t.cancelable&&t.preventDefault()}},_appendGhost:function(){
if(!no){
var t=this.options.fallbackOnBody?document.body:ro,e=ko(to,!0,ia,!0,t),n=this.options
;if(ia){
for(Ho=t;"static"===yo(Ho,"position")&&"none"===yo(Ho,"transform")&&Ho!==document;)Ho=Ho.parentNode
;Ho!==document.body&&Ho!==document.documentElement?(Ho===document&&(Ho=wo()),
e.top+=Ho.scrollTop,e.left+=Ho.scrollLeft):Ho=wo(),na=Eo(Ho)}
go(no=to.cloneNode(!0),n.ghostClass,!1),
go(no,n.fallbackClass,!0),go(no,n.dragClass,!0),
yo(no,"transition",""),yo(no,"transform",""),
yo(no,"box-sizing","border-box"),yo(no,"margin",0),
yo(no,"top",e.top),yo(no,"left",e.left),
yo(no,"width",e.width),yo(no,"height",e.height),
yo(no,"opacity","0.8"),yo(no,"position",ia?"absolute":"fixed"),
yo(no,"zIndex","100000"),
yo(no,"pointerEvents","none"),xa.ghost=no,t.appendChild(no),
yo(no,"transform-origin",jo/parseInt(no.style.width)*100+"% "+Fo/parseInt(no.style.height)*100+"%")
}},_onDragStart:function(t,e){var n=this,r=t.dataTransfer,o=n.options
;Ko("dragStart",this,{evt:t
}),xa.eventCanceled?this._onDrop():(Ko("setupClone",this),
xa.eventCanceled||((io=Ao(to)).removeAttribute("id"),
io.draggable=!1,io.style["will-change"]="",
this._hideClone(),go(io,this.options.chosenClass,!1),
xa.clone=io),n.cloneId=Ta(function(){
Ko("clone",n),xa.eventCanceled||(n.options.removeCloneOnHide||ro.insertBefore(io,to),
n._hideClone(),Vo({sortable:n,name:"clone"}))
}),!e&&go(to,o.dragClass,!0),e?(Qo=!0,
n._loopId=setInterval(n._emulateDragOver,50)):(Vr(document,"mouseup",n._onDrop),
Vr(document,"touchend",n._onDrop),
Vr(document,"touchcancel",n._onDrop),r&&(r.effectAllowed="move",
o.setData&&o.setData.call(n,r,to)),
Kr(document,"drop",n),yo(to,"transform","translateZ(0)")),
Jo=!0,n._dragStartId=Ta(n._dragStarted.bind(n,e,t)),
Kr(document,"selectstart",n),
Bo=!0,window.getSelection().removeAllRanges(),Wr&&yo(document.body,"user-select","none"))
},_onDragOver:function(t){
var e,n,r,o,a=this.el,i=t.target,s=this.options,l=s.group,c=xa.active,d=fo===l,u=s.sort,p=mo||c,f=this,m=!1
;if(!ra){
if(void 0!==t.preventDefault&&t.cancelable&&t.preventDefault(),i=Zr(i,s.draggable,a,!0),
I("dragOver"),xa.eventCanceled)return m
;if(to.contains(t.target)||i.animated&&i.animatingX&&i.animatingY||f._ignoreWhileAnimating===i)return A(!1)
;if(Qo=!1,
c&&!s.disabled&&(d?u||(r=eo!==ro):mo===this||(this.lastPutMode=fo.checkPull(this,c,to,t))&&l.checkPut(this,c,to,t))){
if(o="vertical"===this._getDirection(t,i),
e=ko(to),I("dragOverValid"),xa.eventCanceled)return m
;if(r)return eo=ro,_(),this._hideClone(),
I("revert"),xa.eventCanceled||(oo?ro.insertBefore(to,oo):ro.appendChild(to)),
A(!0);var h=Co(a,s.draggable);if(!h||function(t,e,n){
var r=ko(Co(n.el,n.options.draggable)),o=Po(n.el,n.options,no)
;return e?t.clientX>o.right+10||t.clientY>r.bottom&&t.clientX>r.left:t.clientY>o.bottom+10||t.clientX>r.right&&t.clientY>r.top
}(t,o,this)&&!h.animated){if(h===to)return A(!1)
;if(h&&a===t.target&&(i=h),i&&(n=ko(i)),!1!==Sa(ro,a,to,e,i,n,t,!!i))return _(),
h&&h.nextSibling?a.insertBefore(to,h.nextSibling):a.appendChild(to),
eo=a,P(),A(!0)}else if(h&&function(t,e,n){
var r=ko(So(n.el,0,n.options,!0)),o=Po(n.el,n.options,no)
;return e?t.clientX<o.left-10||t.clientY<r.top&&t.clientX<r.right:t.clientY<o.top-10||t.clientY<r.bottom&&t.clientX<r.left
}(t,o,this)){var g=So(a,0,s,!0);if(g===to)return A(!1)
;if(n=ko(i=g),!1!==Sa(ro,a,to,e,i,n,t,!1))return _(),
a.insertBefore(to,g),eo=a,P(),A(!0)}else if(i.parentNode===a){n=ko(i)
;var y,v,b,w=to.parentNode!==a,k=!function(t,e,n){
var r=n?t.left:t.top,o=n?t.right:t.bottom,a=n?t.width:t.height,i=n?e.left:e.top,s=n?e.right:e.bottom,l=n?e.width:e.height
;return r===i||o===s||r+a/2===i+l/2
}(to.animated&&to.toRect||e,i.animated&&i.toRect||n,o),x=o?"top":"left",S=xo(i,"top","top")||xo(to,"top","top"),C=S?S.scrollTop:void 0
;if(Ro!==i&&(v=n[x],ta=!1,ea=!k&&s.invertSwap||w),y=function(t,e,n,r,o,a,i,s){
var l=r?t.clientY:t.clientX,c=r?n.height:n.width,d=r?n.top:n.left,u=r?n.bottom:n.right,p=!1
;if(!i)if(s&&$o<c*o){
if(!ta&&(1===zo?l>d+c*a/2:l<u-c*a/2)&&(ta=!0),ta)p=!0;else if(1===zo?l<d+$o:l>u-$o)return-zo
}else if(l>d+c*(1-o)/2&&l<u-c*(1-o)/2)return function(t){
return Lo(to)<Lo(t)?1:-1}(e)
;return(p=p||i)&&(l<d+c*a/2||l>u-c*a/2)?l>d+c/2?1:-1:0
}(t,i,n,o,k?1:s.swapThreshold,null==s.invertedSwapThreshold?s.swapThreshold:s.invertedSwapThreshold,ea,Ro===i),
0!==y){var L=Lo(to);do{L-=y,b=eo.children[L]
}while(b&&("none"===yo(b,"display")||b===no))}if(0===y||b===i)return A(!1);Ro=i,
zo=y;var E=i.nextElementSibling,T=!1,D=Sa(ro,a,to,e,i,n,t,T=1===y)
;if(!1!==D)return 1!==D&&-1!==D||(T=1===D),
ra=!0,setTimeout(La,30),_(),T&&!E?a.appendChild(to):i.parentNode.insertBefore(to,T?E:i),
S&&_o(S,0,C-S.scrollTop),
eo=to.parentNode,void 0===v||ea||($o=Math.abs(v-ko(i)[x])),P(),A(!0)}
if(a.contains(to))return A(!1)}return!1}function I(s,l){Ko(s,f,Fr({evt:t,
isOwner:d,axis:o?"vertical":"horizontal",revert:r,dragRect:e,targetRect:n,
canSort:u,fromSortable:p,target:i,completed:A,onMove:function(n,r){
return Sa(ro,a,to,e,n,ko(n),t,r)},changed:P},l))}function _(){
I("dragOverAnimationCapture"),
f.captureAnimationState(),f!==p&&p.captureAnimationState()}function A(e){
return I("dragOverCompleted",{insertion:e
}),e&&(d?c._hideClone():c._showClone(f),
f!==p&&(go(to,mo?mo.options.ghostClass:c.options.ghostClass,!1),
go(to,s.ghostClass,!0)),mo!==f&&f!==xa.active?mo=f:f===xa.active&&mo&&(mo=null),
p===f&&(f._ignoreWhileAnimating=i),f.animateAll(function(){
I("dragOverAnimationComplete"),f._ignoreWhileAnimating=null
}),f!==p&&(p.animateAll(),
p._ignoreWhileAnimating=null)),(i===to&&!to.animated||i===a&&!i.animated)&&(Ro=null),
s.dragoverBubble||t.rootEl||i===document||(to.parentNode[Uo]._isOutsideThisEl(t.target),
!e&&wa(t)),!s.dragoverBubble&&t.stopPropagation&&t.stopPropagation(),m=!0}
function P(){co=Lo(to),po=Lo(to,s.draggable),Vo({sortable:f,name:"change",
toEl:a,newIndex:co,newDraggableIndex:po,originalEvent:t})}},
_ignoreWhileAnimating:null,_offMoveEvents:function(){
Vr(document,"mousemove",this._onTouchMove),
Vr(document,"touchmove",this._onTouchMove),
Vr(document,"pointermove",this._onTouchMove),
Vr(document,"dragover",wa),Vr(document,"mousemove",wa),
Vr(document,"touchmove",wa)},_offUpEvents:function(){var t=this.el.ownerDocument
;Vr(t,"mouseup",this._onDrop),
Vr(t,"touchend",this._onDrop),Vr(t,"pointerup",this._onDrop),
Vr(t,"pointercancel",this._onDrop),
Vr(t,"touchcancel",this._onDrop),Vr(document,"selectstart",this)},
_onDrop:function(t){var e=this.el,n=this.options
;co=Lo(to),po=Lo(to,n.draggable),Ko("drop",this,{evt:t
}),eo=to&&to.parentNode,co=Lo(to),
po=Lo(to,n.draggable),xa.eventCanceled||(Jo=!1,
ea=!1,ta=!1,clearInterval(this._loopId),
clearTimeout(this._dragStartTimer),Da(this.cloneId),
Da(this._dragStartId),this.nativeDraggable&&(Vr(document,"drop",this),
Vr(e,"dragstart",this._onDragStart)),
this._offMoveEvents(),this._offUpEvents(),Wr&&yo(document.body,"user-select",""),
yo(to,"transform",""),
t&&(Bo&&(t.cancelable&&t.preventDefault(),!n.dropBubble&&t.stopPropagation()),
no&&no.parentNode&&no.parentNode.removeChild(no),
(ro===eo||mo&&"clone"!==mo.lastPutMode)&&io&&io.parentNode&&io.parentNode.removeChild(io),
to&&(this.nativeDraggable&&Vr(to,"dragend",this),
Ca(to),to.style["will-change"]="",
Bo&&!Jo&&go(to,mo?mo.options.ghostClass:this.options.ghostClass,!1),
go(to,this.options.chosenClass,!1),Vo({sortable:this,name:"unchoose",toEl:eo,
newIndex:null,newDraggableIndex:null,originalEvent:t}),ro!==eo?(co>=0&&(Vo({
rootEl:eo,name:"add",toEl:eo,fromEl:ro,originalEvent:t}),Vo({sortable:this,
name:"remove",toEl:eo,originalEvent:t}),Vo({rootEl:eo,name:"sort",toEl:eo,
fromEl:ro,originalEvent:t}),Vo({sortable:this,name:"sort",toEl:eo,
originalEvent:t})),mo&&mo.save()):co!==lo&&co>=0&&(Vo({sortable:this,
name:"update",toEl:eo,originalEvent:t}),Vo({sortable:this,name:"sort",toEl:eo,
originalEvent:t})),xa.active&&(null!=co&&-1!==co||(co=lo,po=uo),Vo({
sortable:this,name:"end",toEl:eo,originalEvent:t
}),this.save())))),this._nulling()},_nulling:function(){
Ko("nulling",this),ro=to=eo=no=oo=io=ao=so=qo=Mo=Bo=co=po=lo=uo=Ro=zo=mo=fo=xa.dragged=xa.ghost=xa.clone=xa.active=null
;var t=this.el;oa.forEach(function(e){t.contains(e)&&(e.checked=!0)
}),oa.length=Oo=No=0},handleEvent:function(t){switch(t.type){case"drop":
case"dragend":this._onDrop(t);break;case"dragenter":case"dragover":
to&&(this._onDragOver(t),function(t){
t.dataTransfer&&(t.dataTransfer.dropEffect="move"),
t.cancelable&&t.preventDefault()}(t));break;case"selectstart":t.preventDefault()
}},toArray:function(){
for(var t,e=[],n=this.el.children,r=0,o=n.length,a=this.options;r<o;r++)Zr(t=n[r],a.draggable,this.el,!1)&&e.push(t.getAttribute(a.dataIdAttr)||Ea(t))
;return e},sort:function(t,e){var n={},r=this.el
;this.toArray().forEach(function(t,e){var o=r.children[e]
;Zr(o,this.options.draggable,r,!1)&&(n[t]=o)
},this),e&&this.captureAnimationState(),t.forEach(function(t){
n[t]&&(r.removeChild(n[t]),r.appendChild(n[t]))}),e&&this.animateAll()},
save:function(){var t=this.options.store;t&&t.set&&t.set(this)},
closest:function(t,e){return Zr(t,e||this.options.draggable,this.el,!1)},
option:function(t,e){var n=this.options;if(void 0===e)return n[t]
;var r=Go.modifyOption(this,t,e);n[t]=void 0!==r?r:e,"group"===t&&ua(n)},
destroy:function(){Ko("destroy",this);var t=this.el
;t[Uo]=null,Vr(t,"mousedown",this._onTapStart),
Vr(t,"touchstart",this._onTapStart),
Vr(t,"pointerdown",this._onTapStart),this.nativeDraggable&&(Vr(t,"dragover",this),
Vr(t,"dragenter",this)),
[].forEach.call(t.querySelectorAll("[draggable]"),function(t){
t.removeAttribute("draggable")
}),this._onDrop(),this._disableDelayedDragEvents(),
Zo.splice(Zo.indexOf(this.el),1),this.el=t=null},_hideClone:function(){if(!so){
if(Ko("hideClone",this),xa.eventCanceled)return
;yo(io,"display","none"),this.options.removeCloneOnHide&&io.parentNode&&io.parentNode.removeChild(io),
so=!0}},_showClone:function(t){if("clone"===t.lastPutMode){if(so){
if(Ko("showClone",this),xa.eventCanceled)return
;to.parentNode!=ro||this.options.group.revertClone?oo?ro.insertBefore(io,oo):ro.appendChild(io):ro.insertBefore(io,to),
this.options.group.revertClone&&this.animate(to,io),yo(io,"display",""),so=!1}
}else this._hideClone()}},aa&&Kr(document,"touchmove",function(t){
(xa.active||Jo)&&t.cancelable&&t.preventDefault()}),xa.utils={on:Kr,off:Vr,
css:yo,find:bo,is:function(t,e){return!!Zr(t,e,t,!1)},extend:function(t,e){
if(t&&e)for(var n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t},throttle:Io,
closest:Zr,toggleClass:go,clone:Ao,index:Lo,nextTick:Ta,cancelNextTick:Da,
detectDirection:da,getChild:So,expando:Uo},xa.get=function(t){return t[Uo]
},xa.mount=function(){
for(var t=arguments.length,e=Array(t),n=0;n<t;n++)e[n]=arguments[n]
;e[0].constructor===Array&&(e=e[0]),e.forEach(function(t){
if(!t.prototype||!t.prototype.constructor)throw"Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(t))
;t.utils&&(xa.utils=Fr(Fr({},xa.utils),t.utils)),Go.mount(t)})
},xa.create=function(t,e){return new xa(t,e)},xa.version="1.15.7"
;var Ia=[],_a=!1;function Aa(){Ia.forEach(function(t){clearInterval(t.pid)
}),Ia=[]}function Pa(){clearInterval(ba)}var qa=Io(function(t,e,n,r){
if(e.scroll){
var o,a=(t.touches?t.touches[0]:t).clientX,i=(t.touches?t.touches[0]:t).clientY,s=e.scrollSensitivity,l=e.scrollSpeed,c=wo(),d=!1
;ha!==n&&(ha=n,Aa(),ma=e.scroll,o=e.scrollFn,!0===ma&&(ma=To(n,!0)))
;var u=0,p=ma;do{
var f=p,m=ko(f),h=m.top,g=m.bottom,y=m.left,v=m.right,b=m.width,w=m.height,k=void 0,x=void 0,S=f.scrollWidth,C=f.scrollHeight,L=yo(f),E=f.scrollLeft,T=f.scrollTop
;f===c?(k=b<S&&("auto"===L.overflowX||"scroll"===L.overflowX||"visible"===L.overflowX),
x=w<C&&("auto"===L.overflowY||"scroll"===L.overflowY||"visible"===L.overflowY)):(k=b<S&&("auto"===L.overflowX||"scroll"===L.overflowX),
x=w<C&&("auto"===L.overflowY||"scroll"===L.overflowY))
;var D=k&&(Math.abs(v-a)<=s&&E+b<S)-(Math.abs(y-a)<=s&&!!E),I=x&&(Math.abs(g-i)<=s&&T+w<C)-(Math.abs(h-i)<=s&&!!T)
;if(!Ia[u])for(var _=0;_<=u;_++)Ia[_]||(Ia[_]={})
;Ia[u].vx==D&&Ia[u].vy==I&&Ia[u].el===f||(Ia[u].el=f,
Ia[u].vx=D,Ia[u].vy=I,clearInterval(Ia[u].pid),
0==D&&0==I||(d=!0,Ia[u].pid=setInterval(function(){
r&&0===this.layer&&xa.active._onTouchMove(va)
;var e=Ia[this.layer].vy?Ia[this.layer].vy*l:0,n=Ia[this.layer].vx?Ia[this.layer].vx*l:0
;"function"==typeof o&&"continue"!==o.call(xa.dragged.parentNode[Uo],n,e,t,va,Ia[this.layer].el)||_o(Ia[this.layer].el,n,e)
}.bind({layer:u}),24))),u++}while(e.bubbleScroll&&p!==c&&(p=To(p,!1)));_a=d}
},30),Ma=function(t){
var e=t.originalEvent,n=t.putSortable,r=t.dragEl,o=t.activeSortable,a=t.dispatchSortableEvent,i=t.hideGhostForTarget,s=t.unhideGhostForTarget
;if(e){var l=n||o;i()
;var c=e.changedTouches&&e.changedTouches.length?e.changedTouches[0]:e,d=document.elementFromPoint(c.clientX,c.clientY)
;s(),l&&!l.el.contains(d)&&(a("spill"),this.onSpill({dragEl:r,putSortable:n}))}}
;function Oa(){}function Na(){}function ja(t,e){const n=W(t,"items")
;if(Object.hasOwn(n,e.id))return!1
;const r=Object.values(n).reduce((t,e)=>Math.max(t,e.order),0);return n[e.id]={
...e,order:r+1},X(t,{items:n}),!0}function Fa(t,e,n){const r=g(),o=w()
;o.innerHTML=e.text??e.message??"",r.appendChild(o);const a=w()
;for(const l of Object.values(e.links??{})){const t=m({
classList:[l.class,"t-blue h m-left10"].filter(Boolean).join(" "),href:l.url,
textContent:l.title});for(const e of l.attr?.trim().split(/\s+/)??[]){
const[n,r]=e.split("=");n&&void 0!==r&&t.setAttribute(n,r)}
n&&"#"===l.url&&l.class?.includes("next-act")&&t.addEventListener("click",e=>{
e.preventDefault(),t.dataset.item&&n(t.dataset.item,"1"===t.dataset.fac)
}),a.appendChild(t)}
r.appendChild(a),t.replaceChildren(r),t.classList.remove("text-nstgreen","nstGreen","nstBold")
;const i=r.querySelector(".counter-wrap");if(!i)return
;const s=+(i.dataset.time||0)
;i.innerText=[Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s%60)].join(":")
}function Ba(t,e){
xa.get(t)?.destroy(),t.classList.add("nst-quick-list"),t.replaceChildren(...Object.values(e.items).map(t=>function(t,e){
const{id:n,name:r,quantity:o,isEquipped:a=!1}=t,i=g({classList:"nst-quick-item"
})
;i.setAttribute("data-itemid",n),void 0!==o&&i.setAttribute("data-qty",o),e.inventory&&i.setAttribute("data-isequip",a+"")
;const s=h({type:"button",classList:"nst-quick-use"})
;s.addEventListener("click",t=>{t.stopPropagation()
;const r=W(e.store,"items")[n];r&&e.use(r)})
;const l=e.inventory||"energy"!==r?function(t={}){return f("img",t)}({
src:`/images/items/${n}/medium.png`,alt:"",classList:"nst-quick-image"}):f("i",{
classList:"currency-points","aria-hidden":!0}),c=k({textContent:r,
classList:"nst-quick-name"});a&&s.setAttribute("aria-label",r+" (equipped)")
;const d=h({type:"button",classList:"nst-quick-remove","aria-label":"Remove "+r,
textContent:"×"});return d.addEventListener("click",t=>{
t.stopPropagation(),t.preventDefault();const r=W(e.store,"items")
;r?.[n]&&(delete r[n],X(e.store,{items:r}),e.reload())
}),s.append(l,c),i.append(s,d),i}(t,e))),new xa(t,{animation:150,
handle:".nst-quick-use",dataIdAttr:"data-itemid",store:{get:()=>function(t){
const e=W(t,"items");return Object.keys(e).sort((t,n)=>e[t].order-e[n].order)
}(e.store),set:t=>function(t,e){const n=W(t,"items");let r=!1;e.forEach((t,e)=>{
n[t]&&n[t].order!==e&&(n[t].order=e,r=!0)}),r&&X(t,{items:n})
}(e.store,t.toArray())}})}async function Ra(t){
const e=document.getElementById("nst-item-resp")
;e&&(e.replaceChildren(),await async function(t,e){
const{id:n}=t,r="energy"===n?"https://www.torn.com/factions.php?rfcv="+de():"https://www.torn.com/item.php?rfcv="+de()
;let o;o="energy"===n?{step:"armouryRefillEnergy"}:{step:"useItem",itemID:n,
fac:"1"};const a=o;try{Fa(e,await Qt("POST",r,a))}catch(i){e.appendChild(w({
innerText:["Error using item.",i].join("\n")}))}
}(t,e),e.classList.remove("nst-hidden"))}function za(){
const t=document.getElementById("nst-"+nt);t&&Ba(t,{items:W(rt,"items"),
store:rt,inventory:!1,use:Ra,reload:za})}function $a(t){
if(!(t.target instanceof Element))return
;const e=t.target.closest(".name"),n=e?.closest("ul.item-list")?.parentElement
;if(!e||!n||!/tab=armoury&sub=(medical|drugs|consumables|points)(?:&|$)/.test(n.id))return
;t.stopPropagation(),t.preventDefault()
;const r=e.closest("li")?.querySelector("img");let o=e.innerText
;o=/Points/.test(o)?"energy":it(o.replace(/ x\d+$/,""))
;const a=r?.getAttribute("src"),i="energy"===o?"energy":a?st(a).toString():""
;i&&ja("quickfaction",{id:i,name:o})&&za()}Oa.prototype={startIndex:null,
dragStart:function(t){var e=t.oldDraggableIndex;this.startIndex=e},
onSpill:function(t){var e=t.dragEl,n=t.putSortable
;this.sortable.captureAnimationState(),n&&n.captureAnimationState()
;var r=So(this.sortable.el,this.startIndex,this.options)
;r?this.sortable.el.insertBefore(e,r):this.sortable.el.appendChild(e),
this.sortable.animateAll(),n&&n.animateAll()},drop:Ma},Nr(Oa,{
pluginName:"revertOnSpill"}),Na.prototype={onSpill:function(t){
var e=t.dragEl,n=t.putSortable||this.sortable
;n.captureAnimationState(),e.parentNode&&e.parentNode.removeChild(e),
n.animateAll()},drop:Ma},Nr(Na,{pluginName:"removeOnSpill"
}),xa.mount(new function(){function t(){for(var t in this.defaults={scroll:!0,
forceAutoScrollFallback:!1,scrollSensitivity:30,scrollSpeed:10,bubbleScroll:!0},
this)"_"===t.charAt(0)&&"function"==typeof this[t]&&(this[t]=this[t].bind(this))
}return t.prototype={dragStarted:function(t){var e=t.originalEvent
;this.sortable.nativeDraggable?Kr(document,"dragover",this._handleAutoScroll):this.options.supportPointer?Kr(document,"pointermove",this._handleFallbackAutoScroll):e.touches?Kr(document,"touchmove",this._handleFallbackAutoScroll):Kr(document,"mousemove",this._handleFallbackAutoScroll)
},dragOverCompleted:function(t){var e=t.originalEvent
;this.options.dragOverBubble||e.rootEl||this._handleAutoScroll(e)},
drop:function(){
this.sortable.nativeDraggable?Vr(document,"dragover",this._handleAutoScroll):(Vr(document,"pointermove",this._handleFallbackAutoScroll),
Vr(document,"touchmove",this._handleFallbackAutoScroll),
Vr(document,"mousemove",this._handleFallbackAutoScroll)),
Pa(),Aa(),clearTimeout(zr),zr=void 0},nulling:function(){
va=ha=ma=_a=ba=ga=ya=null,Ia.length=0},_handleFallbackAutoScroll:function(t){
this._handleAutoScroll(t,!0)},_handleAutoScroll:function(t,e){
var n=this,r=(t.touches?t.touches[0]:t).clientX,o=(t.touches?t.touches[0]:t).clientY,a=document.elementFromPoint(r,o)
;if(va=t,e||this.options.forceAutoScrollFallback||Hr||$r||Wr){
qa(t,this.options,a,e);var i=To(a,!0)
;!_a||ba&&r===ga&&o===ya||(ba&&Pa(),ba=setInterval(function(){
var a=To(document.elementFromPoint(r,o),!0)
;a!==i&&(i=a,Aa()),qa(t,n.options,a,e)},10),ga=r,ya=o)}else{
if(!this.options.bubbleScroll||To(a,!0)===wo())return void Aa()
;qa(t,this.options,To(a,!1),!1)}}},Nr(t,{pluginName:"scroll",
initializeByDefault:!0})}),xa.mount(Na,Oa);var Ha=[{key:"quickfaction",
name:"faction quick item",description:"quickly use items from faction",
onpage:e.Faction,category:n.Faction,enabled:!1,readyStates:["interactive"],
run:u(qt.quickfaction,function(t){const e=_t("quickfactionFolded",et,t)
;return e.parentElement?.appendChild(g({id:"nst-item-resp",
classList:"nst-box-row nst-hidden"
})),za(),t.addEventListener("dblclick",$a),()=>{
t.removeEventListener("dblclick",$a),
xa.get(e)?.destroy(),e.closest(".nst-box")?.remove()}})}];function Ua(){
return st((Gt().match(/ID=(\d+)/)||["","0"])[1])}var Wa=[{key:"quickghost",
name:"quick deposit ghost trade",
description:"quickly deposit all money in a ghost trade",onpage:e.Trade,
category:n.Trade,enabled:!1,readyStates:["interactive"],
run:u(qt.quickghost,function(t){const e=g({classList:"nst-ghost-wrap"}),n=h({
innerText:"deposit",type:"button",classList:"nst-button"})
;return n.addEventListener("click",async()=>{if(!n.disabled&&t.isConnected){
n.disabled=!0;try{await async function(t){const e=Ua();if(!e)return
;const n=await async function(){const t=Ua();if(!t)return 0
;const e=`https://www.torn.com/trade.php?step=getFullMoney&ID=${t}&rfcv=${de()}`
;try{return st(await(await fetch(e,{method:"GET",headers:{
"x-requested-with":"XMLHttpRequest"}})).clone().json())}catch(n){
return a("Failed to fetch trade money:",n),0}}()
;if(!t.isConnected||Ua()!==e||!n)return
;const r="https://www.torn.com/trade.php?rfcv="+de(),o=new URLSearchParams({
step:"view",ID:e+"",ajax:"true",amount:n+"",sub_step:"addmoney2"});try{
await fetch(r,{method:"POST",headers:{"x-requested-with":"XMLHttpRequest"},
body:o})}catch(i){a("Failed to deposit ghost money:",i)}}(t)}finally{
n.disabled=!1}}
}),e.appendChild(n),t.insertAdjacentElement("beforebegin",e),()=>e.remove()})
}],Xa=["Primary","Secondary","Melee","Temporary"],Ga=["Medical","Drug","Energy Drink","Alcohol","Candy","Booster","Supply Pack",...Xa],Ya=""
;async function Ka(t,e,n=!1){const{id:r}=t
;Fa(e,await Qt("POST","https://www.torn.com/item.php?rfcv="+de(),{
step:"useItem",itemID:r+"",item:r+"",...n?{fac:"1"}:{}}),(t,n)=>Ka({id:t},e,n)),
Ja()}async function Va(t){
const{category:e}=t,n=document.getElementById("nst-item-resp")
;n&&(n.replaceChildren(),Xa.includes(e??"")?await async function(t,e){
const{id:n,strangeID:r}=t,o={step:"actionForm",item_id:n,type:"5",
action:"equip",item:n,id:r??"",confirm:"1"};let a=t?.isEquipped
;if(a)return e.textContent="Already equipped",
void e.classList.remove("text-nstgreen")
;if(e.innerHTML=await Qt("POST","https://www.torn.com/item.php?rfcv="+de(),o)+"",
a=!!e.innerText?.match(/ equipped/),!a)return;e.classList.add("text-nstgreen")
;const i=W(tt,"items");i?.[n]&&(Object.values(i).forEach(t=>{
"isEquipped"in t&&(t.isEquipped=!1)}),i[n].isEquipped=a,X(tt,{items:i}),Ja())
}(t,n):await Ka(t,n))}function Ja(){const t=document.getElementById("nst-"+Z)
;if(!t)return;const e=W(tt,"items"),n=JSON.stringify(e);n!==Ya&&(Ya=n,Ba(t,{
items:e,store:tt,inventory:!0,use:Va,reload:Ja}))}function Qa(t){
const e=t.target;if(!/name-wrap/.test(e.className))return
;const n=e.closest("li");if(!n)return;const r=function(t){
const e=t?.dataset?.item,n=t?.dataset?.qty,r=t?.dataset?.category??"",o=t?.querySelector('.cont-wrap ul [class*="equipped"]')?.getAttribute("data-id")??"",a=it((t?.querySelector(".title-wrap .name-wrap .name"))?.innerText??"")
;return e&&r&&Ga.includes(r)?{id:e,name:a,quantity:n,category:r,strangeID:o,
isEquipped:!1}:null}(n);r&&ja("quickitem",r)&&Ja()}var Za=[{key:"quickitem",
name:"quick items",description:"quickly use items",onpage:e.Items,
category:n.Items,enabled:!1,readyStates:["interactive"],
run:u(qt.quickitem,function(t){
const e=_t("quickitemsFolded",Q,(t?.parentElement)?.querySelector("div.equipped-items-wrap")??t)
;return e?.parentElement?.appendChild(g({id:"nst-item-resp",
classList:"nst-box-row"})),Ja(),t.addEventListener("dblclick",Qa),()=>{
t.removeEventListener("dblclick",Qa),
xa.get(e)?.destroy(),e.closest(".nst-box")?.remove(),Ya=""}})}];function ti(t){
return t?.parentElement}function ei(t,e){
const{item:n,selector:r,reg:o}=e,a=W("quickjail",n)??!1,i=ti(t);if(!i)return
;const s=function(t,e){return t.querySelector("a."+e)}(i,r);if(!s)return
;const l=s.getAttribute("href");if(!l)return
;const c=RegExp(o+"$","g"),d=RegExp(o+"1$","g"),u=a?l.replace(c,o+"1"):l.replace(d,o)
;l!==u&&s.setAttribute("href",u)}function ni(t){
const e=+(W("quickjail","score")??"0"),n=ti(t);if(!n)return
;const r=t.querySelector("span.time"),o=t.querySelector("span.level")
;if(!r||!o)return
;const a=(r.innerText||"").split(" ").reduce((t,e)=>e.endsWith("h")?t+60*+e.replace("h",""):e.endsWith("m")?t+ +e.replace("m",""):t,0),i=function(t){
return st(t.innerText.match(/\d+/g)?.join()??"0")}(o)*a,s=i>=e&&0!==e
;t.setAttribute("title","score: "+lt(i)),n.style.display=s?"none":"",ei(t,{
item:"bail",selector:"bye",reg:"buy"}),ei(t,{item:"bust",selector:"bust",
reg:"breakout"})}var ri="span.info-wrap",oi=[{key:"quickjail",name:"quick jail",
description:"filter, quickly bail and bust people",onpage:e.Jail,
category:n.Jail,enabled:!1,readyStates:["interactive"],
run:u(qt.quickjail,function(t){
const e=_t("quickjailFolded","Quick Jail",t.parentElement),n=()=>{
t.querySelectorAll(ri).forEach(ni)},r=g({classList:"nst-box-column"}),o=g({
classList:"nst-box-column"});e.append(r,o),mt({elem:r,key:"jailscore",
title:"Jail Score",cback:n}),[{key:"quickbust",title:"Quick Bust"},{
key:"quickbail",title:"Quick Bail"}].forEach(({key:t,title:e})=>{
const r=ct(e),a={key:t,id:"nst-"+r,value:r};o.appendChild(gt(a,e,"",n))})
;const a=d(ni,ri,t);return()=>{a(),e.closest(".nst-box")?.remove()}})
}],ai=new WeakSet;async function ii(t){const e=t.parentElement?.parentElement
;if(!e)return;const n=await nr()
;if(!n?.refills||!e.isConnected||!e.contains(t))return
;const r=!!t.closest(qt.refillreminder),o=r?n.refills.energy:n.refills.nerve
;if(t.classList.toggle(r?"text-nstgreen":"text-nstred",!o),
e.removeAttribute("href"),ai.has(e))return;ai.add(e)
;const a=r?"https://www.torn.com/gym.php":"https://www.torn.com/crimes.php"
;e.addEventListener("click",()=>window.open(a,"_blank"))}var si=[{
key:"refillreminder",name:"refill reminder",
description:"highlight energy and nerve bar if refills haven't been used",
onpage:e.All,category:n.All,enabled:!1,readyStates:["interactive"],
run:()=>d(ii,`:is(${qt.refillreminder}, [class*="bar"][class*="nerve"]) p[class^="barName"]`)
}];function li(t){if(!t)return;const e=t.parentElement;t.remove(),e?.remove()}
var ci=[{key:"removeuglyimage",name:"hide new images",
description:"hide new images from item page",onpage:e.Items,category:n.Items,
enabled:!1,readyStates:["loading"],run:()=>d(li,qt.removeuglyimage)}]
;function di(t){const e=t.parentElement
;if(t.nodeType===Node.TEXT_NODE&&t.nodeValue&&(!e||!e.isContentEditable)){
const e=t.nodeValue
;e?.includes("Natural Selection")&&(t.nodeValue=e.replaceAll("Natural Selection","NS"))
}}function ui(t){const e=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,null)
;let n=e.currentNode;for(;n;)di(n),n=e.nextNode()}var pi=u("#map",function(t){
ui(t);const e=new MutationObserver(t=>{
for(const e of t)e.addedNodes.forEach(ui),"attributes"===e.type&&ui(e.target)})
;return e.observe(t,{childList:!0,subtree:!0,attributes:!0}),()=>e.disconnect()
});function fi(t){ui(t),pi()}var mi=[{key:"renameterritory",
name:"rename NS territory",description:"rename NS territory",onpage:e.City,
category:n.City,enabled:!1,readyStates:["interactive"],
run:()=>c(fi,qt.renameterritory)}],hi={},gi=null;function yi(){
const t=document.querySelector('div[class^="joinWrap"] div[class^="rowsWrap"]')
;t&&0!==t.children.length&&Array.from(t.children).forEach(t=>{
const e=t,n=e.getAttribute("id");if(!n)return;hi[n]||(hi[n]=vn())
;const r=(o=hi[n],ut(900-(vn()-o)));var o
;const a=e.querySelector('div[class^="betBlock"]');if(!a)return
;const i=a.getAttribute("aria-label");if(!i)return
;const s=i.split(":")[1]?.trim();if(!s)return;const l=`${"$"+lt(st(s))}\n${r}`
;a.innerText!==l&&(a.innerText=l)})}var vi=[{key:"rrtimeout",name:"RR timeout",
description:"add timeout timer to RR games",onpage:e.Page,category:n.Casino,
enabled:!1,readyStates:["interactive"],
route:()=>"russianRoulette"===Xt()?"russianRoulette":void 0,run:(t,e)=>{
xe(t=>async function(t,e){const n=await t.clone().json()
;if(e.aborted||"lobby"!==n?.step)return t;const r=n.data;hi={}
;for(const o of Object.values(r)){const{ID:t,timeCreated:e}=o
;void 0!==t&&void 0!==e&&(hi[t]=e)}
return null!==gi&&clearInterval(gi),gi=setInterval(yi,1e3),t}(t,e),qt.rrmitm,e),
e.addEventListener("abort",()=>{null!==gi&&clearInterval(gi),gi=null,hi={}},{
once:!0})}}];function bi(t){
if(!t.firstElementChild?.classList.contains("item-cont-wrap"))return
;const e=t.querySelectorAll(".bonus-attachment-icons");if(!e.length)return
;const n=t.querySelector("p.t-gray-6");if(!n)return
;const r=document.createDocumentFragment();e.forEach((t,e)=>{
e&&r.appendChild(document.createElement("br")),r.append(pt(t.title))
}),n.replaceChildren(r)}var wi=[{key:"rwbonusauction",name:"rw bonus display",
description:"display rw weapon bonus over the item instead of tooltip",
onpage:e.Auction,category:n.Auction,enabled:!1,readyStates:["loading"],
run:u(qt.rwbonusauction,function(t){return d(bi,"li",t)})}];function ki(t){
const e="radiation"===(n=t.className.split("-"))[3]?"radiation":{full:"EOD",
negative:"Delta",sentinel:"defense",vanguard:"dex"}[n[2]]??n[2];var n
;const r=t.parentElement,o=r?.parentElement
;o&&!o.classList.contains("nst-rw-bazaar")&&o.classList.add("nst-rw-bazaar"),
r&&!r.querySelector("span")&&(r.appendChild(k({textContent:e
})),r.appendChild(f("br",{})))}function xi(t){
d(ki,':is([class*="itemsContainner"], [class*="row"]) [class*="iconBonuses"] > div > i',t)
}var Si=[{key:"rwbonusbazaar",name:"rw bonus display",
description:"display rw weapon bonus over the item instead of tooltip",
onpage:e.Bazaar,category:n.Bazaar,enabled:!1,readyStates:["loading"],
run:()=>c(xi,qt.rwbonusbazaar)}];function Ci(t){
if(t.classList.contains("nst-rw-display"))return;const e=pt(t.title)
;t.classList.add("nst-rw-display"),t.appendChild(k({textContent:e
})),t.insertAdjacentElement("afterend",f("br",{}))}var Li=[{
key:"rwbonusdisplay",name:"rw bonus display",
description:"display rw weapon bonus over the item instead of tooltip",
onpage:e.DisplayCase,category:n.DisplayCase,enabled:!1,
readyStates:["interactive"],run:u(qt.rwbonusdisplay,function(t){
return d(Ci,".bonus-attachment-icons",t)})}];function Ei(t){const e=g({
classList:"nst-rw-show-wrap"})
;for(const n of Array.from(t.children))n instanceof HTMLElement&&n.title&&e.appendChild(g({
classList:"nst-rw-single",textContent:pt(n.title)}))
;return e.childElementCount?e:null}function Ti(t){
const e=t.closest("ul.bonuses"),n=e?.parentElement?.querySelector(At.itemName),r=e?.querySelector("li.bonus")??e?.lastElementChild
;if(!n||!r)return;const o=Ei(r)
;o&&(n.dataset.nstBonuses=Array.from(o.children,t=>t.textContent).join(", "))}
var Di=[{key:"rwbonusfaction",name:"rw bonus display",
description:"show ranked war bonuses under weapon and armor names",
onpage:e.Faction,category:n.Faction,enabled:!1,readyStates:["interactive"],
run:u(qt.rwbonusfaction,function(t){const{weapons:e,armor:n,itemList:r}=At
;return d(Ti,`:is(${[e,n,'[id*="armoury-weapons"], [id*="armoury-armour"]'].join(", ")}) ${r} ul.bonuses li i[title]`,t)
})}];function Ii(t){const e=t.querySelector(".name-wrap")
;if(!e||e.classList.contains("nst-rw-show"))return
;const n=t.querySelector("ul.bonuses-wrap")?.lastElementChild;if(!n)return
;const r=Ei(n);r&&(e.classList.add("nst-rw-show"),e.appendChild(r))}var _i=[{
key:"rwbonusitems",name:"rw bonus display",
description:"display rw weapon bonus over the item instead of tooltip",
onpage:e.Items,category:n.Items,enabled:!1,readyStates:["loading"],
run:u(qt.rwbonusitems,function(t){return d(Ii,"#category-wrap > ul > *",t)})
}],Ai=["Strength","Defense","Speed","Dexterity","Total"];function Pi(t){
return!!t&&"object"==typeof t&&!Array.isArray(t)}async function qi(t,e){
if(!t)throw Error("Missing TornStats key")
;const n=await Qt("GET",`https://www.tornstats.com/api/v2/${encodeURIComponent(t)}${e}`)
;if(!Pi(n))throw Error("Invalid TornStats response");return n}function Mi(t){
return("number"==typeof t||"string"==typeof t&&""!==t.trim())&&Number.isFinite(+t)
}
var Oi=new Set(["1402a5","1c2b3b","1f6fae","21d210","21d476","257b50","258d3f","259d63","279b7d","2ac242","4cffd","30a6cc","2116d2","2770ca"]),Ni=new Set(["253d","2de3","2d3d","235f","5416","5015"])
;function ji(t={}){const e=R(t)?z("userdata"):t;return e?"profile"in e?{
playerId:e.profile?.id,factionId:e.profile?.faction_id??0}:{
playerId:e.player_id,factionId:e.faction?.faction_id}:{}}function Fi(t={},e){
if(16!==(e??z("apikey")+"").length)return!1;const n=R(t)?z("userdata"):t
;if(R(n))return!1;const{playerId:r,factionId:o}=ji(n);return function(t,e){
return Oi.has(dt(e))||Ni.has(dt(t))}(+o,+r)}function Bi(t){return!!Fi()&&$(t)}
var Ri,zi=[7,31],$i=["Stat","Them","You"],Hi=["xantaken","refills","useractivity","criminaloffenses","rankedwarhits","enerydrinkused"],Ui="nst-table-cell nst-table-cell-head"
;function Wi(t,e){
return"useractivity"===t?(e/60).toFixed(2)+" min":""+e.toFixed(2)}
function Xi(t,e){return t>e?"text-nstred":t<e?"text-nstgreen":"text-nsttorntext"
}function Gi(t){return document.getElementById(t)||null}function Yi(t,e,n=5){
t.replaceChildren();const r=f("tr",{classList:"nst-table-row nst-center"
}),o=f("td",{innerText:e,classList:"nst-table-cell text-nsttorntext",colSpan:n})
;r.appendChild(o),t.appendChild(r)}function Ki(t,e={}){const n=f("tr",e)
;return t.forEach(t=>n.appendChild(t)),n}function Vi(t,e="",n={}){
return f("td",{textContent:t,classList:"nst-table-cell "+e,...n})}var Ji,Qi=[{
key:"statspies",name:"stat spies",
description:"add spies and stats on profile page",onpage:e.Profile,
category:n.Profile,enabled:!1,readyStates:["interactive"],
run:u(`.profile-wrapper:has(${qt.statspies})`,function(t){const e=function(t){
const e=_t("statspiesFolded","Stat Spies",t),n=g({id:"nst-compare",
classList:"nst-table-wrap"}),r=g({id:"nst-spies",classList:"nst-table-wrap"})
;if(n.appendChild(f("table",{id:"nst-compare-table",classList:"nst-table"
})),r.appendChild(f("table",{id:"nst-spies-table",classList:"nst-table"
})),e.appendChild(n),e.appendChild(r),Bi("statspiesavg")){const t=g({
id:"nst-spies-avg",classList:"nst-table-wrap"});t.appendChild(f("table",{
id:"nst-avg-table",classList:"nst-table"})),e.appendChild(t)}return e
}(t),n=Wt("XID")??"",r=()=>t.isConnected&&e.isConnected&&(Wt("XID")??"")===n
;return s(()=>async function(t,e){
const n=Gi("nst-compare-table"),r=Gi("nst-spies-table");n&&Yi(n,"Loading...",3),
r&&Yi(r,"Loading...",3);const o=await async function(t){const e=z("tsapikey")
;if("string"!=typeof e||!e)return{error:"Add a TornStats key in NST settings."}
;if(!/^[1-9]\d*$/.test(t))return{error:"Invalid player ID."};try{
const n=await qi(e,"/spy/user/"+t),r=Pi(n.compare)?n.compare:void 0,o=n.spy??r?.spy
;if(!1===n.status||!r&&!Pi(o))return{error:"Could not load TornStats data."}
;const a={}
;if(!0===r?.status&&Pi(r.data)&&(a.comparison=Object.fromEntries(Object.entries(r.data).flatMap(([t,e])=>Pi(e)&&Mi(e.amount)&&Mi(e.difference)?[[t,{
amount:+e.amount,difference:+e.difference}]]:[]))),Pi(o)&&!0===o.status){
const t={}
;if("string"==typeof o.difference&&(t.difference=o.difference),Mi(o.target_score)&&+o.target_score>=0&&(t.targetScore=+o.target_score),
Mi(o.your_score)&&+o.your_score>=0&&(t.yourScore=+o.your_score),
Mi(o.fair_fight_bonus)){const e=+o.fair_fight_bonus
;e>=1&&e<=3&&(t.fairFightBonus=e)}for(const e of Ai){
const n=e.toLowerCase(),r="delta"+e
;Mi(o[n])&&(t[n]=+o[n]),Mi(o[r])&&(t[r]=+o[r])}a.spy=t}return a}catch{return{
error:"Could not load TornStats data. Try again later."}}}(t);if(!e())return
;if("error"in o?(n&&Yi(n,o.error,3),
r&&Yi(r,o.error,3)):(o.comparison?function(t){const e=Gi("nst-compare-table")
;if(!e)return;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(Ki($i.map(t=>f("th",{innerText:t,classList:Ui})),{
classList:"nst-table-row nst-center nst-nodrag"}));let r=!1
;for(const[o,a]of Object.entries(t??{})){if(!a)continue;r=!0
;const t=+a.amount||0,e=+a.difference||0,i=e>0?"text-nstgreen":e<0?"text-nstred":"text-nsttorntext",s=Ki([Vi(o,"text-nsttorntext"),Vi(lt(t),"text-nsttorntext"),(()=>{
const n=Vi(lt(t+e));return n.classList.add(i),n})()],{classList:"nst-table-row",
"data-id":o});n.appendChild(s)}r?(n.appendChild(Ki([(()=>{const t=f("td",{
classList:"nst-table-cell",colSpan:3});return t.appendChild(m({
href:"https://www.tornstats.com/settings/script",target:"_blank",
classList:"t-blue nst-nodrag",innerText:"Change your script settings here"})),t
})()],{classList:"nst-table-row nst-nodrag nst-center"
})),e.appendChild(n),e.rows.length>1&&new xa(e,{animation:150,
filter:".nst-nodrag",store:{get:()=>W("statspies","compare")??Object.keys(t),
set:t=>{X("statspies",{compare:t.toArray()})}}
})):Yi(e,"No comparison data available.",3)
}(o.comparison):n&&Yi(n,"No comparison data available.",3),o.spy?function(t){
const e=Gi("nst-spies-table");if(!e)return;e.replaceChildren()
;const n=document.createDocumentFragment();n.appendChild(Ki($i.map(t=>f("th",{
innerText:t,classList:Ui})),{classList:"nst-table-row nst-center"
})),n.appendChild(Ki([f("td",{classList:"nst-table-cell text-nsttorntext",
colSpan:3,innerText:"Last Update: "+(t?.difference??"")})],{
classList:"nst-table-row nst-nodrag nst-center"}));let r=!1;for(const s of Ai){
const e=+t[s.toLowerCase()]||0,o=+t?.["delta"+s]||0;if(!e&&!o)continue;r=!0
;const a=o>0?"text-nstgreen":o<0?"text-nstred":"text-nsttorntext",i=Ki([Vi(s,"text-nsttorntext"),Vi(lt(e),"text-nsttorntext"),(()=>{
const t=Vi(lt(e+o));return t.classList.add(a),t})()],{classList:"nst-table-row"
});n.appendChild(i)}const{targetScore:o,yourScore:a,fairFightBonus:i}=t
;if(void 0!==o||void 0!==a){r=!0
;const t="text-nsttorntext",e=void 0!==o&&void 0!==a?Xi(o,a):t
;n.appendChild(Ki([Vi("Battle Score",t,{
title:"Sum of the square roots of Strength, Defense, Speed and Dexterity. Shown rounded."
}),Vi(void 0===o?"—":lt(o),t),Vi(void 0===a?"—":lt(a),e)],{
classList:"nst-table-row"}))}
void 0!==i&&(r=!0,n.appendChild(Ki([Vi("Fair Fight","text-nsttorntext",{
title:"Estimated respect multiplier from TornStats using the latest available spy."
}),Vi(i.toFixed(2)+"x","text-nsttorntext nst-center",{colSpan:2})],{
classList:"nst-table-row"
}))),r?e.appendChild(n):Yi(e,"No spy data available.",3)
}(o.spy):r&&Yi(r,"No spy data available.",3)),!Bi("statspiesavg"))return
;const a={them:{},you:{}},i=Gi("nst-avg-table")
;i&&Yi(i,"Loading...",1+2*zi.length);try{await Promise.all(zi.map(async e=>{
const[n,r]=await Promise.all([Rn({playerID:t,selection:"personalstats",days:e
}),Rn({playerID:ji().playerId,selection:"personalstats",days:e})])
;a.them[e]=n||{},a.you[e]=r||{}})),e()&&function(t){const e=Gi("nst-avg-table")
;if(!e)return;e.replaceChildren()
;const n=document.createDocumentFragment(),r=[f("th",{innerText:"Stat",
classList:Ui}),...zi.flatMap(t=>[f("th",{innerText:`Them (${t}d)`,classList:Ui
}),f("th",{innerText:`You (${t}d)`,classList:Ui})])];n.appendChild(Ki(r,{
classList:"nst-table-row nst-center"}));let o=!1;for(const a of Hi){
const e=[Vi(a,"text-nsttorntext")];for(const n of zi){
const r=t.them?.[n]??{},i=t.you?.[n]??{},s=+r[a]||0,l=+i[a]||0;(s||l)&&(o=!0)
;const c=Wi(a,s),d=Wi(a,l),u=Xi(s,l);e.push(Vi(c,"text-nsttorntext"),Vi(d,u))}
n.appendChild(Ki(e,{classList:"nst-table-row"}))}
o?e.appendChild(n):Yi(e,"No average stats available.",1+2*zi.length)}(a)
}catch(s){
e()&&i&&Yi(i,["Error loading average stats.",s].join("\n"),1+2*zi.length)}
}(n,r))(void 0),()=>{const t=e.querySelector("#nst-compare-table")
;t&&xa.get(t)?.destroy(),e.closest(".nst-box")?.remove()}})},{
key:"statspiesavg",name:"stat average",
description:"add average stats on profile page",onpage:e.Profile,
category:n.Profile,enabled:!1,readyStates:["interactive"],run:()=>{}
}],Zi=["life","wall","revive","bs","hosp","la"],ts={},es={life:"",wall:"",
revive:"",bs:"",hosp:"",la:""},ns={life:t=>t+"%",wall:t=>t?"ON":"OFF",
revive:t=>t?"ON":"OFF",bs:()=>"N/A",hosp:t=>""===t||0===t?"OUT":ut(+t-vn()),
la:t=>ut(vn()-+t)};function rs(){Zi.forEach(t=>{const e=ts[t];if(!e)return
;const n=ns[t](es[t])??"";e.innerText!==n&&(e.innerText=n)})}var os,as=[{
key:"targetstatus",name:"target info",
description:"add useful information about the target",onpage:e.Page,
category:n.Fight,enabled:!1,readyStates:["interactive"],
route:()=>"attack"===Xt()?Wt("user2ID")??"attack":void 0,run:(t,e)=>{let n
;xe(t=>async function(t,e){const n=await t.clone().json()
;return e.aborted||(es.life=+n?.DB?.usersLife?.defender?.lifeBar),t
}(t,e),qt.fightmitm,e);const r=p(qt.targetstatus,t=>{let r=!0
;return s(async()=>{n??=async function(t){try{const n=await(e=Wt("user2ID")??"",
ne("user",{id:e,selections:"profile,icons"
},t=>re(t)&&t.profile.id===+e&&Array.isArray(t.icons)&&t.icons.every(t=>"string"==typeof t?.title)))
;if(t.aborted||!n.ok)return!1
;const{profile:r,icons:o}=n.data,a=se(n.data),i=r.last_action.timestamp,{current:s,maximum:l}=r.life,c=r.revivable,d=o.some(t=>/territory war/i.test(t.title+" "+(t.description??"")))
;return es.life=l?Math.floor(s/l*100):0,
es.wall=d,es.revive=c,es.bs="",es.hosp=a,es.la=i,!0}catch(n){
return a("Failed to fetch target status data:",n),!1}var e
}(e),await n?r&&!e.aborted&&t.isConnected&&function(t){
if(document.querySelector("#nst-target-status"))return
;const e=t?.parentElement,n=e?.parentElement,r=n?.parentElement
;if(!n||!e||!r)return;const o=g({id:"nst-target-status",
classList:"nst-status-wrap"})
;o.style.position="absolute",o.style.top=n.offsetTop+2+"px",
o.style.left=n.offsetLeft+e.offsetLeft+10+"px",o.appendChild(function(){
const t=f("table",{id:"nst-status-table",classList:"nst-table"}),e=f("tr",{
classList:"nst-table-row nst-center"});Zi.forEach(t=>e.appendChild(f("th",{
innerText:t,classList:"nst-table-cell nst-table-cell-head"}))),t.appendChild(e)
;const n=f("tr",{classList:"nst-table-row"});return Zi.forEach(t=>{
const e=ns[t](es[t])??"",r=f("td",{classList:"nst-table-cell text-nsttorntext"
}),o=g({id:"nst-status-"+t,classList:"nst-status-item",innerText:e})
;r.appendChild(o),n.appendChild(r),ts[t]=o}),t.appendChild(n),t
}()),r.appendChild(o),clearInterval(Ri),Ri=window.setInterval(rs,1e3)
}(t):n=void 0})(void 0),()=>{
r=!1,clearInterval(Ri),document.getElementById("nst-target-status")?.remove()
;for(const t of Zi)delete ts[t]}});e.addEventListener("abort",r,{once:!0})}}]
;function is(t,e,n=()=>!0){let r,o=!0,a=!1;const i=s(async()=>{
if(!a&&t.isConnected&&n()){if(!r){a=!0;try{Ji??=async function(){
const t=await ce()
;if(t.ok)return new Map(t.data.items.map(t=>[t.name,t.value.market_price]))
}().finally(()=>{Ji=void 0}),r=await Ji}finally{a=!1}}
o&&t.isConnected&&r&&(e(r),l.takeRecords())}}),l=new MutationObserver(i)
;return l.observe(t,{childList:!0,subtree:!0,characterData:!0}),i(void 0),()=>{
o=!1,l.disconnect()}}function ss(t){
const e=/^x\d+\s/.test(n=t)?"start":/\sx\d+$/.test(n)?"end":null;var n
;if(!e)return{name:t,quantity:1}
;const r=t.split(" "),o="start"===e?0:r.length-1,a=r[o].substring(1),i=parseInt(a,10)
;return isNaN(i)||i.toString().length!==a.length?{name:t,quantity:1}:{
name:r.filter((t,e)=>e!==o).join(" ").trim(),quantity:i}}var ls=[{
key:"tradevalue",name:"trade value",
description:"add market value of items in trade",onpage:e.Trade,
category:n.Trade,enabled:!1,readyStates:["interactive"],
run:u(qt.tradevalue,function(t){const e=".user.right li.color2 ul li",n=g({
classList:"nst-trade-value"}),r=is(t,r=>{const o=t.querySelectorAll(e)
;if(!o.length)return void n.remove();let a=0;for(const t of o){
const e=t.querySelector(".name")?.firstChild?.textContent?.trim();if(!e)continue
;const{name:n,quantity:o}=ss(e);a+=(r.get(n)??0)*o}
n.textContent="MV: $"+lt(a),n.isConnected||t.before(n)
},()=>n.isConnected||!!t.querySelector(e));return()=>{r(),n.remove()}})
}],cs=new Map,ds=0;function us(t){
const e=t.querySelector(".nst-intercept"),n=t.textContent?.trim();if(!n)return
;const r=cs.get(n);if(!r)return;const o="loader.php?sid=attack&user2ID="+r
;e?.getAttribute("href")!==o&&t.replaceChildren(m({
classList:"nst-intercept text-nsttorntext",href:o,target:"_blank",textContent:n
}))}async function ps(t){
const e=++ds,n=(await t.clone().json()).currentFightStatistics
;return n&&e===ds?(cs=function(t){const e=new Map
;return Object.values(t).forEach(t=>{
"object"==typeof t&&null!==t&&"playername"in t&&"string"==typeof t.playername&&"userID"in t&&t.userID&&e.set(t.playername,t.userID+"")
}),e
}(n),os?document.querySelectorAll(qt.interceptSelector).forEach(us):os=d(us,qt.interceptSelector),
t):t}var fs=[{key:"warintercept",name:"intercept link",
description:"add links for intercept attacks",onpage:e.Loader,category:n.Fight,
enabled:!1,readyStates:["interactive"],run:()=>xe(ps,qt.fightmitm),
condition:()=>"attack"===Xt()}],ms={"Small Arms Cache":20,"Melee Cache":30,
"Medium Arms Cache":50,"Heavy Arms Cache":70,"Armor Cache":60
},hs=/^(\d+)x (.+)$/;function gs(t,e){const n=t.match(hs);if(!n)return null
;const r=parseInt(n[1],10),o=n[2];if(!ms[o])return null;const a=e.get(o)
;return void 0===a?null:{qty:r,name:o,value:a,bb:ms[o]}}function ys(t,e){
let n=0,r=0,o=0;for(const a of t){const t=gs(a,e);t&&(n+=t.qty,r+=t.value*t.qty,
o+=t.qty*t.bb)}return{totalQty:n,totalValue:r,totalBB:o}}var vs=[{
key:"warvalue",name:"war reward value",
description:"add caches value to war report",onpage:e.War,category:n.War,
enabled:!1,readyStates:["interactive"],run:u(qt.warvalue,function(t){
const e=t.parentElement,n=is(e,t=>{for(const n of e.children){
const e=n.querySelector(".nst-war-value"),{totalQty:r,totalValue:o,totalBB:a}=ys(Array.from(n.childNodes).filter(t=>t!==e).map(t=>t.textContent).join("").split(",").map(t=>t.trim()),t),i=`caches: ${r} | BB: ${a} | MV: $${lt(o)}`
;e?e.textContent!==i&&(e.textContent=i):n.append(g({classList:"nst-war-value",
textContent:i}))}});return()=>{
n(),e.querySelectorAll(".nst-war-value").forEach(t=>t.remove())}}),
condition:()=>"rankreport"===(Wt("step")||void 0)}];function bs(t){
t&&(t.children[0]?.classList.add("nst-icon-noff"),
t.classList.add("disabled"),t.classList.remove("active"),
t.style.pointerEvents="none")}function ws(t){if(!t)return
;const e=[...t.querySelectorAll("a")].find(t=>t.href.includes("/factions"))
;if(!e)return;const n=+(new URL(e.href).searchParams.get("ID")??0)
;if(!Ni.has(dt(n)))return;const r=document?.querySelector(qt.profileLeftWrapper)
;if(!r)return;const o=k({classList:"nst-title-noff",
innerText:"Fellow NS member, do not mug!"});r.appendChild(o)
;const a=t.querySelector(".user-profile "+qt.noffAtkButton);a&&bs(a)}
var ks=vr(".profile-mini-root "+qt.noffAtkButton,t=>{
const e=+(t.user?.faction?.id??0);if(Ni.has(dt(e)))return t=>{
const e=t.firstElementChild,n=e?.classList.contains("nst-icon-noff"),r=t.classList.contains("active"),o=t.classList.contains("disabled"),a=t.style.pointerEvents
;return bs(t),()=>{
n||e?.classList.remove("nst-icon-noff"),o||t.classList.remove("disabled"),
r&&t.classList.add("active"),
"none"===t.style.pointerEvents&&(t.style.pointerEvents=a)}}}),xs=[{key:"noff",
name:"friendly fire alert",
description:"disable attack button for friendly users",onpage:e.Profile,
category:n.Profile,enabled:!1,readyStates:["interactive"],run:()=>{
c(ws,qt.noff),xe(ks,qt.minimitm)}}],Ss={},Cs={},Ls=0;function Es(t){Ss={},Cs={}
;for(const[e,n]of Object.entries(t))7===n.nerve?Ss[e]=n:5===n.nerve&&(Cs[e]=n)}
var Ts=[{key:"crackingeasy",name:"easy cracking",
description:"one button cracking",onpage:e.Page,category:n.Crime,enabled:!1,
readyStates:["loading"],run:(t,e)=>{let n;xe(t=>async function(t,e){
const n=await t.clone().json(),r=n.DB?.crimesByType?.targets
;if(e.aborted||!r)return t;if(Es(r),R(r))return t
;const o=Object.values(r).sort((t,e)=>e.nerve-t.nerve)
;return Object.keys(r).forEach((t,e)=>{r[t]=o[e]
}),t.json=async()=>n,t.text=async()=>JSON.stringify(n),t}(t,e),qt.crackmitm,e)
;const r=p(qt.easycrack,t=>(n?t.before(n):n=function(t,e){
const n=_t("easycrackingFolded","easy cracking",t),r=g({
classList:"nst-box-column"}),o=vt({elem:r,key:"easycrackingnerve",
id:"nst-easy-cracking-nerve",label:"Nerve cost",options:["5","7"],optionLabels:{
"":"Both",5:"5 nerve only",7:"7 nerve only"},cback:()=>{i.innerText="crack"}
}).querySelector("select"),i=h({id:"nst-easy-crack",type:"button",
classList:"nst-button nst-action",innerText:"crack",
onclick:t=>async function(t,e,n){const r=t.currentTarget
;if(n.aborted||!r.isConnected)return;const o=function(t){
const e=Object.values(Ss).sort((t,e)=>+e.targetID-+t.targetID)
;if("5"!==t&&e.length){const t=e[Ls%e.length];return Ls=(Ls+1)%e.length,t}
if(Ls=0,"7"!==t)return Object.values(Cs).sort((t,e)=>+e.targetID-+t.targetID)[0]
}(e);if(!o)return void(r.innerText="No matching targets");r.disabled=!0
;const i={sid:"crimesData",step:"attempt",typeID:"10",crimeID:o.crimeID+"",
value1:o.ID+"",rfcv:de()+""},s={method:"POST",headers:{
"x-requested-with":"XMLHttpRequest"},body:new URLSearchParams(i)};try{
const t=await fetch("https://www.torn.com/page.php",s)
;if(!t.ok)throw Error("HTTP "+t.status);const e=await t.json()
;if(n.aborted)return;const a=e?.DB?.outcome
;if(!a)throw Error("Missing crime outcome")
;const i=a?.rewards?.map(t=>t?.value).filter(t=>void 0!==t)
;if(r.innerText=`${a?.result??"unknown"}: ${lt(i?.[0])??"brute force"}`,
5===o.nerve){const t=Object.keys(Cs).find(t=>Cs[t].ID===o.ID)
;void 0!==t&&delete Cs[t]}}catch(l){a(l)}finally{r.disabled=!1}}(t,o.value,e)})
;return r.appendChild(i),n.appendChild(r),n.closest(".nst-box")
}(t,e),()=>n?.remove()));e.addEventListener("abort",()=>{r(),Es({}),Ls=0},{
once:!0})},route:()=>"crimes"===Xt()&&"cracking"===Gt()?"cracking":void 0
}],Ds='li[class^="user"]';function Is(t){
const e=["married","company","faction"],n=function(){
const t=Object.entries(H("searchfilter")).filter(([t,e])=>!["enabled","folded"].includes(t)&&!0===e).map(([t])=>t)
;return t.includes("travel")&&t.push("abroad","hiding"),
t.push("fallen","federal"),t}();t.forEach(t=>{
const r=[...[...t.querySelectorAll("a[aria-label]")].filter(t=>{
const n=t.getAttribute("aria-label")?.toLowerCase()??""
;return!e.some(t=>n.includes(t.toLowerCase()))})].find(t=>{
const e=(t.getAttribute("aria-label")??"").toLowerCase()
;return[...n].some(t=>e.includes(t))});t.style.display=r?"none":""})}var _s=[{
key:"searchfilter",name:"search filtering",description:"filter search results",
onpage:e.Page,category:n.Search,enabled:!1,readyStates:["interactive"],
run:u(qt.searchfilter,function(t){
const e=()=>Is(t.querySelectorAll(Ds)),n=function(t,e){
const n=_t("filtersFolded","Filters",t);for(const[r,o]of Object.entries({
Activity:[["onlinefilter","Online"],["idlefilter","Idle"],["offlinefilter","Offline"]],
Status:[["hospitalfilter","Hospital"],["jailfilter","Jail"],["travelfilter","Travel"]]
})){const t=g({classList:"nst-box-column",style:"align-items: start"}),a=g({
classList:"nst-box-item"});a.appendChild(f("b",{innerText:r})),t.appendChild(a)
;for(const[n,r]of o){const o=r+" filter",a="nst-"+ct(o);t.appendChild(gt({key:n,
id:a,value:o},r,"",e))}n.appendChild(t)}return n}(t,e);e()
;const r=new MutationObserver(e=>{const n=new Set;for(const r of e){
if(!(r.target instanceof Element&&t.contains(r.target)))continue
;const e=r.target.closest(Ds)
;for(const o of[...r.addedNodes,...r.removedNodes])o instanceof Element&&(e&&(o.matches("a[aria-label]")||o.querySelector("a[aria-label]"))&&n.add(e),
t.contains(o)&&(o instanceof HTMLElement&&o.matches(Ds)&&n.add(o),
o.querySelectorAll(Ds).forEach(t=>n.add(t))))}n.size&&Is(n)})
;return r.observe(t,{childList:!0,subtree:!0}),()=>{
r.disconnect(),n.closest(".nst-box")?.remove()}}),
condition:()=>/UserList/.test(Xt()??"")
}],As=[...jt,...Ut,...Jt,...Fe,...Re,...Ue,...We,...Je,...mn,...gn,...yn,...bn,...kn,...Ln,...Bn,...Gn,...tr,...ar,...ir,...sr,...lr,...cr,...dr,...ur,...pr,...mr,...yr,...wr,...Cr,...Tr,...Ir,...Ar,...Mr,...Ha,...Wa,...Za,...oi,...si,...ci,...mi,...vi,...wi,...Si,...Li,...Di,..._i,...Qi,...as,...ls,...fs,...vs,...xs,...Ts,..._s]
;function Ps(){return Object.fromEntries(As.map(t=>[t.key,t]))}
function qs(t,e,n=!1){const r=document.getElementById(t);var o
;r&&((o=r).innerText="",
o.classList.remove("text-nstgreen","text-nstred"),r.innerText=e,
r.classList.toggle("text-nstgreen",n),r.classList.toggle("text-nstred",!n))}
async function Ms(){const t=document.getElementById("nst-tsapikey");if(!t)return
;const e=t.value.trim()
;if(19!==e.length)return qs("nst-ts-message","Invalid Key Length")
;const n=await async function(t){try{return!0===(await qi(t,"")).status?null:{
error:"TornStats rejected this key."}}catch{return{
error:"Could not verify the key with TornStats. Try again later."}}}(e)
;if(n)return qs("nst-ts-message",n.error);try{if(!(await V({tsapikey:e
})))return qs("nst-ts-message","Save failed")
;t.value="",t.placeholder="Key saved",qs("nst-ts-message","Key Saved",!0)
}catch(r){qs("nst-ts-message",r.message||"Unknown error")}}async function Os(){
const t=document.getElementById("nst-apikey");if(!t)return
;const e=t.value.trim()
;if(16!==e.length)return qs("nst-message","Invalid Key Length")
;const n=await le(e);if(!1===n.ok)return qs("nst-message",n.error)
;const r=n.data;try{
if(!Fi(r,e))return qs("nst-message","You are not allowed, contact seintz[2460991]")
;if(!(await V({apikey:e,userdata:r,mugperc:ie(r)
})))return qs("nst-message","Save failed");t.value="",t.placeholder="Key saved",
ml(),qs("nst-message","Key Saved",!0)}catch(o){
qs("nst-message",o.message||"Unknown error")}}async function Ns(){
if(confirm("Are you sure you want to reset?"))return await K(()=>({}))?void window.location.reload():qs("nst-message","Reset failed")
}async function js(){
if(!confirm("Are you sure you want to reset your TornStats API key?"))return
;const t=document.getElementById("nst-tsapikey")
;if(t&&(t.value="",t.placeholder=""),!(await V({tsapikey:""
})))return qs("nst-ts-message","Reset failed")
;qs("nst-ts-message","TornStats API key cleared",!0)}function Fs(t){const e=g({
classList:"nst-api-card"}),n=g({classList:"nst-api-card-header"}),r=f("span",{
classList:"nst-api-icon",innerText:t.icon}),o=f("span",{
classList:"nst-api-card-title",innerText:t.title}),a=f("span",{
classList:"nst-api-badge "+(t.required?"nst-api-badge-required":"nst-api-badge-optional"),
innerText:t.required?"Required":"Optional"})
;if(n.appendChild(r),n.appendChild(o),
n.appendChild(a),e.appendChild(n),t.links&&t.links.length>0){const n=g({
classList:"nst-api-links"});if(1===t.links.length){const e=m({
href:t.links[0].url,target:"_blank",innerText:t.links[0].text,
classList:t.links[0].color+" nst-bold"});n.appendChild(e)}else{const e=m({
href:t.links[0].url,target:"_blank",innerText:t.links[0].text,
classList:t.links[0].color+" nst-bold"}),r=m({href:t.links[1].url,
target:"_blank",innerText:t.links[1].text,classList:t.links[1].color+" nst-bold"
});n.append("Create a ",e," key or ",r," one")}e.appendChild(n)}const i=f("ul",{
classList:"nst-api-description-list"});t.features.forEach(t=>{const e=f("li",{
innerText:t});i.appendChild(e)}),e.appendChild(i);const s=g({
classList:"nst-api-note",innerText:t.note});e.appendChild(s);const l=g({
classList:"nst-api-divider"});e.appendChild(l);const c=g({
classList:"nst-api-input-section"}),d=y({id:"nst-"+(u=t.inputName),
type:"password",classList:"nst-input nst-input-field",
"aria-label":"apikey"===u?"Torn API key":"TornStats API key",
maxLength:t.inputMaxLength,required:!0,value:""});var u
;d.setAttribute("aria-label",t.title),
z(t.inputName)&&d.setAttribute("placeholder","Key saved"),c.appendChild(d)
;const p=g({classList:"nst-api-button-group"});t.buttons.forEach(t=>{
const e=t.variant||"primary",n=h({id:t.id,type:"button",
classList:"secondary"===e?"nst-button nst-secondary":"nst-button",
innerText:t.text,onclick:t.onClick});p.appendChild(n)}),c.appendChild(p)
;const v=g({id:t.messageId,classList:"nst-message"})
;return v.setAttribute("role","status"),c.appendChild(v),e.appendChild(c),e}
function Bs(t){const e=document.getElementById(t);if(!e)return
;e.replaceChildren();const n=g({classList:"nst-api-list"}),o=g({
classList:"nst-api-section"}),a=Fs({icon:"🔑",title:"Torn API Key",required:!0,
features:["Powers 40+ features including Quick Items, Stat Tracking, and Mission Helper","Authenticates you and unlocks all script features","Accesses: inventory, stats, cooldowns, travel status, and more","Validates user authorization and stores game data locally"],
links:[{text:"limited",url:r.tornapisetting,color:"text-nstyellow"},{
text:"custom",url:r.tornapicustom,color:"text-nstmain"}],
note:"Without this key, most features won't work.",inputName:"apikey",
inputMaxLength:16,messageId:"nst-message",buttons:[{id:"nst-login",text:"Save",
onClick:Os,variant:"primary"},{id:"nst-reset",text:"Reset",onClick:Ns,
variant:"secondary"}]});o.appendChild(a),n.appendChild(o);const i=g({
classList:"nst-api-section"}),s=Fs({icon:"📊",title:"TornStats API Key",
required:!1,
features:['Enables "Stat Spies" feature on player profiles',"Shows battle stat comparisons (you vs target)","Displays historical spy data from TornStats database","Helps track stat changes over time"],
links:[{text:"Create your key here",url:r.tornstats+"/settings/general",
color:"text-nstmain"}],
note:"Saving verifies your key with TornStats and may update the key linked to your TornStats account.",
inputName:"tsapikey",inputMaxLength:19,messageId:"nst-ts-message",buttons:[{
id:"nst-tslogin",text:"Save",onClick:Ms,variant:"primary"},{id:"nst-tsreset",
text:"Reset",onClick:js,variant:"secondary"}]})
;i.appendChild(s),n.appendChild(i),e.appendChild(n)}function Rs(t,...e){
const n=g({classList:"nst-block"}),r=f("h4",{classList:"nst-block-title",
innerText:t});return n.appendChild(r),e.forEach(t=>n.appendChild(t)),n}
function zs(t,e,n=""){const r=g({id:e,classList:"nst-outcome"})
;for(const o of L[t])r.appendChild(yt({key:t,name:e,id:n+o,value:o}));return r}
function $s(t){const e=document.getElementById(t);if(!e)return
;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(function(){const t=document.createDocumentFragment();return mt({
elem:t,key:"mugthreshold",title:"mug threshold"}),Rs("mug threshold",t)
}()),n.appendChild(Rs("default outcome",zs("outcome","outcome"),gt({key:"hold",
id:"nst-hold"},"hold"))),n.appendChild(function(){
const t=H("fighterino").weapon,e=g({id:"weapon"
}),n=document.createDocumentFragment();return Object.keys(t).forEach(t=>{
const e=g({id:t,classList:"nst-weapon-item",innerText:t})
;e.setAttribute("data-id",t),n.appendChild(e)}),e.appendChild(n),new xa(e,{
animation:150,store:{get:()=>{const t=H("fighterino").weapon,e=["","","",""]
;return Object.entries(t).forEach(([t,n])=>e[n]=t),e},set:t=>{
const e=t.toArray(),n=H("fighterino").weapon;e.forEach((t,e)=>{
"primary"!==t&&"secondary"!==t&&"melee"!==t||(n[t]=e)}),X("fighterino",{weapon:n
})}}}),Rs("weapon order",e,gt({key:"temp",id:"nst-temp"},"use temp first"),gt({
key:"assaperk",id:"nst-assaperk"},"assassinate"),gt({key:"executeperk",
id:"nst-executeperk"},"execute"))}()),n.appendChild(function(){const t=g({
id:"reload",classList:"nst-outcome"}),e=document.createDocumentFragment()
;return e.appendChild(gt({key:"reloadone",id:"nst-reloadone"
},"primary")),e.appendChild(gt({key:"reloadtwo",id:"nst-reloadtwo"
},"secondary")),t.appendChild(e),Rs("weapon reload",t)}()),e.appendChild(n)}
function Hs(t){const e=document.getElementById(t);if(!e)return
;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(Rs("default outcome",zs("easyoutcome","easy-outcome","easy-"))),
n.appendChild(Rs("default weapon",zs("easyweapon","easy-weapon","easy-"),gt({
key:"easytemp",id:"nst-easy-temp"},"use temp first"))),e.appendChild(n)}
var Us="nst-settings";function Ws(t){
if(!t)throw Error("Invalid NST preferences")}function Xs(t){
return Ws(t&&"object"==typeof t&&!Array.isArray(t)),t}
var Gs=["assaperk","easytemp","executeperk","hidecityitems","hold","quickbail","quickbust","reloadone","reloadtwo","temp","armoryfilterFolded","auctionfilterFolded","cityfindsFolded","easycrackingFolded","fighterinoFolded","quickfactionFolded","quickitemsFolded","quickjailFolded","specialgymFolded","statspiesFolded","filtersFolded","onlinefilter","offlinefilter","idlefilter","hospitalfilter","travelfilter","jailfilter"],Ys=["armfarmor","armfbonuses","armfweapons","aucfarmor","aucfbonuses","aucfweapons"],Ks=L.easyweapon,Vs=["balboas","frontline","gym3000","isoyamas","rebound","elites"],Js={
...L,easycrackingnerve:["","5","7"],spgymone:Vs,spgymtwo:Vs,spgymonesel:Vs,
spgymtwosel:Vs};function Qs(t,e){const n={}
;for(const[r,o]of Object.entries(Xs(t))){const t=Xs(o)
;Ws(/^\d+$/.test(r)||!e&&"energy"===r),
Ws(t.id===r&&"string"==typeof t.name),Ws("number"==typeof t.order&&Number.isSafeInteger(t.order)&&t.order>=0)
;const a={id:r,name:t.name,order:t.order};if(e){
for(const e of["quantity","category","strangeID"])Object.hasOwn(t,e)&&(Ws("string"==typeof t[e]),
a[e]=t[e])
;"isEquipped"in t&&(Ws("boolean"==typeof t.isEquipped),a.isEquipped=t.isEquipped)
}n[r]=a}return n}function Zs(t){const e={};for(const[n,r]of Object.entries(t)){
if(Gs.includes(n))Ws("boolean"==typeof r);else if(Ys.includes(n))Ws("string"==typeof r);else if(Object.hasOwn(Js,n))Ws("string"==typeof r&&Js[n].includes(r));else if("jailscore"===n||"mugthreshold"===n)Ws("number"==typeof r&&Number.isSafeInteger(r)&&r>=0);else if("tscompare"===n)Ws(Array.isArray(r)&&r.every(t=>"string"==typeof t));else{
if("weapon"!==n){if("quickitems"===n||"quickfaction"===n){
e[n]=Qs(r,"quickitems"===n);continue}continue}{const t=Xs(r)
;Ws(Object.keys(t).length===Ks.length&&Ks.every((e,n)=>Ks.some(e=>t[e]===n)))}}
e[n]=r}return e}function tl(t,e){
const n=Ps(),r=Xs(t.script??{}),o=2===e?{}:Zs(t),a={}
;for(const[s,l]of Object.entries(r)){const t=1===e?{enabled:l}:Xs(l)
;(2!==e||"enabled"in t)&&(Ws("boolean"==typeof t.enabled),
Object.hasOwn(n,s)&&(a[s]=t.enabled))}
if(2===e)for(const[s,[l,c]]of Object.entries(E)){if(!Object.hasOwn(r,l))continue
;const t=Xs(r[l]);Object.hasOwn(t,c)&&(o[s]=t[c])}const i=D(2===e?Zs(o):o)
;for(const[s,l]of Object.entries(a))i[s]={...i[s],enabled:l};return i}
var el=null;function nl(t){const e=document.getElementById(t)
;return e?(e.replaceChildren(),e):null}function rl(t,e,n){
t.className=n,t.replaceChildren(f("b",{textContent:e
})),t.classList.remove("nst-hidden")}function ol(t){const e=nl(t);if(!e)return
;const n=g({id:"nst-export-wrap",classList:"nst-api-wrap"}),r=m({
id:"nst-export-download",innerText:"Download"})
;r.classList.add("nst-hidden","nst-download","text-nstmain");const o=h({
id:"nst-export-btn",innerText:"export",type:"button",
classList:"nst-button nst-action",onclick:()=>function(t){let e
;t.classList.add("nst-hidden");try{e=function(){const t=tl({script:z("script")
},2);for(const e of Object.values(Ps()))t[e.key]={...t[e.key],
enabled:t[e.key]?.enabled??e.enabled};return JSON.stringify({format:Us,
version:2,preferences:{script:t}},null,2)}()}catch{
return void alert("NST could not export these settings. Check your preferences.")
}el&&window.URL.revokeObjectURL(el),el=window.URL.createObjectURL(new Blob([e],{
type:"application/json"
})),t.setAttribute("href",el+"#/nst-export"),t.setAttribute("download","nst-export.json"),
t.classList.remove("nst-hidden")}(r)});n.append(o,r),e.appendChild(n)}
function al(t){const e=nl(t);if(!e)return;const n=k({})
;n.classList.add("nst-hidden");const r=g({id:"nst-import-wrap",
classList:"nst-api-wrap"}),o=y({id:"nst-import-input",type:"file",
accept:"application/json",onchange:()=>function(t,e){const n=t.files
;if(!n||!n[0])return;const r=new FileReader;r.onload=async t=>{try{
if(!(await async function(t){
const e=Xs(JSON.parse(t)),n=!("version"in e||"format"in e||"preferences"in e)
;n||Ws(e.format===Us&&(1===e.version||2===e.version))
;const r=tl(n?e:Xs(e.preferences),n?0:+e.version)
;return Ws(Object.keys(r).length),V({script:r})
}(t.target?.result+"")))return void rl(e,"Could not save settings","text-nstred")
;rl(e,"Settings imported. Reload to apply changes.","text-nstgreen")}catch{
rl(e,"Invalid or unsupported NST settings file","text-nstred")}},r.onerror=t=>{
rl(e,"Import Unsuccessful","text-nstred"),a(t)},r.readAsText(n[0]),t.value=""
}(o,n)});o.classList.add("nst-hidden");const i=h({id:"nst-import-btn",
innerText:"import",type:"button",classList:"nst-button nst-action",
onclick:()=>o.click()});r.append(i,o,n),e.appendChild(r)}var il={
"Data Storage":"NST saves preferences and user data in userscript or Torn PDA storage.",
"Data Sharing":"Stat Spies uses TornStats. Flight Timer and Stat Average use torn.seintz.com.",
"Purpose of Use":"Optimization / Maintenance but only end user has access",
"Key Storage & Sharing":"NST sends your Torn key to api.torn.com and, for Flight Timer or Stat Average, torn.seintz.com. Stat Spies sends your TornStats key to TornStats.",
"Key Access Level":"Limited or Custom (see below)"},sl={"Data Storage":"💾",
"Data Sharing":"🔒","Purpose of Use":"🎯","Key Storage & Sharing":"🔑",
"Key Access Level":"⚙️",company:"🏢",market:"🛒",torn:"📦",user:"👤"}
;function ll(t,e){const n=g({classList:"nst-tos-section"})
;n.appendChild(f("h4",{classList:"nst-tos-title",innerText:t}));const r=g({
classList:"nst-tos-grid"});return Object.entries(e).forEach(([t,e])=>{
r.appendChild(function(t,e){const n=g({classList:"nst-tos-card"}),r=g({
classList:"nst-tos-card-header"}),o=f("span",{classList:"nst-tos-icon",
innerText:sl[t]||"📋"}),a=f("span",{classList:"nst-tos-label",innerText:t})
;r.appendChild(o),r.appendChild(a);const i=f("div",{classList:"nst-tos-value",
innerText:e});return n.appendChild(r),n.appendChild(i),n}(t,e))
}),n.appendChild(r),n}function cl(t){const e=document.getElementById(t)
;if(!e)return;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(ll("Terms of Service",il)),
n.appendChild(ll("API Usage",at)),e.appendChild(n)}function dl(){
const t=document.querySelector(".content-wrapper:is(.spring, .summer, .autumn, .winter)")
;if(!t)return;const e=document.getElementById("nst-menu");e&&e.remove()
;const n="none"===t.style.display;t.style.display=n?"":"none",n||function(t){
const e=document.createDocumentFragment(),n=g({id:"nst-menu",
classList:"nst-menu"}),r=g({id:"nst-menu-wrap",classList:"nst-menu-wrap"}),o=g({
id:"nst-menu-title",classList:"nst-menu-title"}),a=g({id:"nst-menu-body",
classList:"nst-menu-body"}),i=f("ul",{id:"nst-ul-main",classList:"nst-ul-main"})
;o.appendChild(k({classList:"nst-logo"})).appendChild(f("b",{innerText:"NST"}))
;const s=f("select",{classList:"nst-input nst-menu-picker"})
;s.setAttribute("aria-label","Settings page"),
s.addEventListener("change",()=>ul(a,s.value)),
a.append(s,i),r.appendChild(o),r.appendChild(a),
n.appendChild(r),e.appendChild(n),
t.insertAdjacentElement("beforebegin",e.firstChild),
pl(i,"tos",cl,"Terms of Service"),pl(i,"api",Bs,"API Keys"),ul(a,"nst-api"),ml()
}(t)}function ul(t,e){const n=t.querySelector(".nst-menu-picker")
;n&&(n.value=e),t.querySelectorAll(".nst-menu-page").forEach(t=>{
const n=t.getAttribute("aria-controls")===e
;t.classList.toggle("nst-menu-sel",n),t.setAttribute("aria-pressed",n+"")
}),t.querySelectorAll(".nst-menu-item").forEach(t=>{
t.classList.toggle("nst-menu-active",t.id===e),
t.classList.toggle("nst-hidden",t.id!==e)})}function pl(t,e,n=()=>{},r){
const o=t?.parentElement;if(!o)return;const a="nst-"+e,i=a+"-li"
;if(o.querySelector("#"+a)||o.querySelector("#"+i))return
;const s=r||e,l=f("button",{id:i,type:"button",classList:"nst-menu-page",
innerText:s,onclick:()=>ul(o,a)})
;l.setAttribute("aria-controls",a),l.setAttribute("aria-pressed","false"),
t.appendChild(b()).appendChild(l),
o.querySelector(".nst-menu-picker")?.add(new Option(s,a)),o.appendChild(g({id:a,
classList:"nst-menu-item nst-hidden"})),n(a)}function fl(t){
const e=document.getElementById(t);if(!e)return;e.replaceChildren()
;const n=t.replace(/nst-/g,""),r=Object.values(Ps()).filter(t=>t.category===n).sort((t,e)=>t.key.localeCompare(e.key)),o=g({
classList:"nst-script-block"}),a=document.createDocumentFragment()
;r.forEach(t=>{
const{key:e}=t,n=t.name??e,r=ct(e),o=function({key:t,...e},n,r,o=!1){
return ht(e,n,r,$(t,o),e=>{!function(t,e){V({script:{[t]:{enabled:e}}})}(t,e)})
}({key:e,id:"nst-"+r,value:r},n,t.description.toLowerCase(),t.enabled)
;a.appendChild(o)}),o.appendChild(a),e.appendChild(o)}function ml(){
if(!Fi())return;const t=document.querySelector("#nst-ul-main");if(!t)return
;const e={attack:$s,"easy-fight":Hs,export:ol,import:al}
;Object.keys(e).forEach(n=>pl(t,n,e[n])),
[...new Set(Object.values(Ps()).map(t=>t.category))].sort().forEach(e=>pl(t,e,fl))
}function hl(t){if(document.getElementById("nst-icon"))return;const e=b({
id:"nst-icon",classList:"nst-icon"})
;t.insertBefore(e,t.firstChild),e.addEventListener("click",dl)}var gl=!1
;function yl(){
return window.location.pathname.replace(/^\//,"").replace(/\.php$/,"")}
var vl=new Map;function bl(t,n,r){Fi()&&As.filter(r=>function(t,n,r){
const o=t.onpage===n||n!==e.Notification&&t.onpage===e.All,i=t.readyStates.includes(r)
;if(!o||!i||!$(t.key,t.enabled))return!1;try{return!t.condition||t.condition()
}catch(s){return a(`Condition for feature "${t.key}" failed`,s),!1}
}(r,t,n)).forEach(e=>{const{key:n,route:o}=e;if(!o)return i(n,()=>e.run(r??{}))
;if(vl.has(n))return;const a=function(t,e){let n,r;function o(){const o=t()
;n!==o&&(n=o,
r?.abort(),r=void 0,void 0!==o&&(r=new AbortController,e(r.signal)))}
const a=["hashchange","popstate","nst:navigate"]
;for(const i of a)window.addEventListener(i,o);return o(),()=>{
for(const t of a)window.removeEventListener(t,o);r?.abort()}}(()=>{
if(yl()===t&&$(n,e.enabled)&&Fi())return o()},t=>i(n,()=>e.run(r??{},t)))
;vl.set(n,a)})}var wl=yl();c(function(t){const e=f("style",{})
;e.textContent='/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-font-weight:initial;--tw-border-style:solid;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-duration:initial}}}.bg-nstred{background-color:#b9462d}.bg-nstyellow{background-color:#fcc419}.text-nstabandon{color:#606060}.text-nstburn{color:#dd4a22}.text-nstbury{color:#d37108}.text-nstdissolve{color:#34903b}.text-nstgreen{color:#6cad2b}.text-nstmain{color:#428ca5}.text-nstred{color:#b9462d}.text-nstsink{color:#1d94c8}.text-nsttorntext{color:var(--nst-text)}.text-nstyellow{color:#fcc419}body{--nst-panel:var(--default-bg-panel-color,#f2f2f2);--nst-field:var(--default-bg-panel-active-color,#fff);--nst-text:var(--default-color,#333);--nst-header:#f4f6f7;--nst-border:var(--default-panel-divider-outer-side-color,#ccc);--nst-muted:var(--default-gray-6-color,#666);--nst-accent:var(--default-blue-color,#069);--nst-accent-fill:#287790;--nst-selected:#e1f1f6;--nst-hover:#edf1f3;--nst-focus:#166782;--nst-success:var(--default-green-color,#678c00);--nst-font:Arial, Helvetica, sans-serif;--nst-text-sm:11px;--nst-text-base:12px;--nst-leading:normal;--nst-space-xs:4px;--nst-space-sm:8px;--nst-space-md:12px;--nst-space-lg:16px;--nst-radius-control:4px;--nst-radius-panel:7px;--nst-control-height:30px;--nst-choice-size:15px;--nst-scheme:light}body.dark-mode{--nst-scheme:dark;--nst-panel:var(--default-bg-panel-color,#333);--nst-field:var(--default-bg-panel-active-color,#444);--nst-text:var(--default-color,#ddd);--nst-header:#2b2e31;--nst-border:var(--default-panel-divider-outer-side-color,#222);--nst-muted:var(--default-gray-8-color,#ccc);--nst-accent:var(--default-blue-color,#74c0fc);--nst-accent-fill:#428ca5;--nst-selected:#243d46;--nst-hover:#33383c;--nst-focus:#8cddf6;--nst-success:var(--default-green-color,#82c91e)}@media (width<=680px),(pointer:coarse){body{--nst-text-base:14px;--nst-control-height:40px;--nst-choice-size:17px}}input.nst-input[type=number]::-webkit-outer-spin-button{appearance:none;margin:0}input.nst-input[type=number]::-webkit-inner-spin-button{appearance:none;margin:0}input.nst-input[type=number]{appearance:textfield}.nst-hidden{display:none!important}.nst-bold{--tw-font-weight:700;font-weight:700}.nst-center{text-align:center}.nst-hide-war-graph .f-war-list .descriptions .faction-war-info,.nst-hide-war-graph .f-war-list .descriptions .faction-names,.nst-hide-fact-desc #faction-main [data-title^=announcement],.nst-hide-fact-desc #faction-main .announcement,.nst-hide-fact-desc .faction-title,.nst-hide-fact-desc .faction-description,.nst-fast-loadout [aria-label=Reset\\ loadout],.nst-hide-plane [class*=airspaceScene],.nst-hide-plane [class*=factWrapper]{display:none!important}.nst-icon-noff{fill:#fcc419!important}.nst-hide-medal .medals-wrapper,.nst-hide-profile-logs div[class*=logList]{display:none!important}.nst-left-align .d .container{justify-content:flex-start!important;margin-left:1.25rem!important}.nst-left-align .d.without-sidebar .container,.nst-left-align .d.without-sidebar .content-wrapper,.nst-left-align .d .anonymous .content-wrapper{margin-left:1.25rem}div.name[data-nst-bonuses]{padding-block:0!important;line-height:15px!important}div.name[data-nst-bonuses]:after{content:attr(data-nst-bonuses);font:normal var(--nst-text-sm)/14px var(--nst-font);color:var(--nst-accent);white-space:nowrap;text-overflow:ellipsis;display:block;overflow:hidden}.nst-rw-show{flex-flow:row!important;place-content:center flex-start!important;align-items:center!important;display:flex!important}.nst-rw-bazaar{float:left!important;white-space:nowrap!important;padding-left:.25rem!important;padding-right:0!important;display:inline-block!important;top:.25rem!important}.nst-rw-display{float:left!important;white-space:nowrap!important;top:-2.5rem!important;right:0!important}.nst-eggfinder button{z-index:99999!important;border-style:var(--tw-border-style)!important;--tw-border-style:solid!important;border:5px solid #ef4444!important;width:20%!important;height:20%!important;position:fixed!important;top:40%!important;left:40%!important}.nst-eggfinder button>:first-child{height:100%!important}.nst-eggfinder button>:last-child{width:100%!important;height:100%!important;left:0!important}.nst-mug-target{color:#000;background-color:#428ca5}#map .nst-city-marker.leaflet-marker-icon{box-sizing:border-box;cursor:pointer;border-style:var(--tw-border-style);background-color:#0000;border-width:0;z-index:999!important}#map .nst-city-marker .nst-city-marker-content{pointer-events:none;box-sizing:border-box;--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);width:3rem;height:3rem;translate:var(--tw-translate-x) var(--tw-translate-y);--tw-shadow:0 0 10px 4px var(--tw-shadow-color,#000c);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);outline-style:var(--tw-outline-style);transition-property:width,height,background;transition-timing-function:var(--tw-ease,cubic-bezier(.4, 0, .2, 1));transition-duration:var(--tw-duration,.15s);--tw-duration:75ms;background-color:oklab(0% none none/.65);border-radius:2147483647px;outline-width:2px;outline-color:#428ca5;justify-content:center;align-items:center;padding:.4375rem;transition-duration:75ms;display:flex;position:absolute;top:50%;left:50%}#map .nst-city-marker img{pointer-events:none;-o-object-fit:contain;object-fit:contain;width:100%;height:100%}#map .nst-city-marker:hover{z-index:2000!important}#map .nst-city-marker:hover .nst-city-marker-content{background-color:oklab(0% none none/.85);width:4rem;height:4rem}.nst-title-noff{color:#fcc419!important;padding:1rem!important}.nst-trade-value{color:var(--nst-success);font:bold var(--nst-text-base)/24px var(--nst-font);text-align:center;font-variant-numeric:tabular-nums}.nst-city-item{z-index:999!important;box-sizing:border-box!important;border-style:var(--tw-border-style)!important;--tw-border-style:solid!important;--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040)!important;width:2.5rem!important;height:2.5rem!important;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)!important;background-color:#124707cc!important;border:1px solid #000!important;border-radius:2147483647px!important;padding:.75rem!important;display:block!important;top:-1.25rem!important;left:-1.25rem!important}.nst-city-item:hover{z-index:999!important;background-color:#000!important;width:10rem!important;height:10rem!important;padding:2.25rem!important;top:-2.5rem!important;left:-2.5rem!important}.nst-spgym-msg,.nst-steadfast{margin:var(--nst-space-xs);padding:var(--nst-space-xs);font:var(--nst-text-base)/1.4 var(--nst-font)}.nst-box-row.nst-finds{margin:0 var(--nst-space-md);text-align:left;font:var(--nst-text-base)/1.4 var(--nst-font);font-variant-numeric:tabular-nums;display:block}.nst-findsworth{justify-content:space-between;gap:var(--nst-space-xs);padding-block:var(--nst-space-sm);flex-wrap:wrap;font-weight:700;display:flex}.nst-findsworth>:last-child{color:var(--nst-accent)}.nst-findslist{--nst-find-height:2.25em;max-height:calc(6 * var(--nst-find-height));margin:0;padding:0;list-style:none;overflow-y:auto}.nst-find-row{gap:var(--nst-space-sm);box-sizing:border-box;min-height:var(--nst-find-height);border-top:1px solid var(--nst-border);grid-template-columns:minmax(0,1fr) auto;align-items:center;padding-block:.25em;display:grid}.nst-find-details{-moz-column-gap:var(--nst-space-sm);column-gap:var(--nst-space-sm);overflow-wrap:anywhere;flex-wrap:wrap;display:flex}.nst-find-unit{color:var(--nst-muted)}.nst-find-value{font-weight:700}.nst-status-wrap{z-index:10}.nst-status-wrap .nst-table{font-size:12px}.nst-status-wrap .nst-table-cell{padding:var(--nst-space-xs);text-align:center;white-space:nowrap}.nst-spgym-sel{margin-block:var(--nst-space-xs)}.nst-steadfast{text-align:center}.nst-pokername{color:var(--holdem-text-color-main)}.nst-ghost-wrap{flex-flow:column wrap;place-content:center;align-items:center;padding:.25rem;display:flex}.nst-rw-show-wrap{align-items:center;gap:var(--nst-space-xs);margin-left:var(--nst-space-sm);display:flex}.nst-rw-single{background:var(--nst-panel);color:var(--nst-text);border:1px solid var(--nst-border);border-radius:var(--nst-radius-control);padding:2px var(--nst-space-xs);font:var(--nst-text-sm)/1.2 var(--nst-font);white-space:nowrap}.nst-icon{cursor:pointer!important;background-image:url(https://factiontags.torn.com/11581-56425.png)!important;background-position:50%!important}.nst-menu{min-width:0;font:var(--nst-text-base)/1.45 var(--nst-font);color:var(--nst-text);flex:1;margin-top:2rem;margin-bottom:10rem;margin-left:2rem;container-type:inline-size}.nst-menu-wrap{background:var(--nst-panel);border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel)}.nst-menu-title{background:var(--nst-header);padding:var(--nst-space-sm) var(--nst-space-md);color:var(--nst-accent);border-radius:var(--nst-radius-panel) var(--nst-radius-panel) 0 0;border-bottom:1px solid var(--nst-border);font-size:16px}.nst-menu-body{grid-template-columns:150px minmax(0,1fr);display:grid}.nst-ul-main{padding:var(--nst-space-xs);border-right:1px solid var(--nst-border);margin:0;list-style:none}.nst-menu-page{width:100%;min-height:var(--nst-control-height);padding:var(--nst-space-xs) var(--nst-space-sm);color:inherit;border-radius:var(--nst-radius-control);font:inherit;text-align:left;text-transform:capitalize;cursor:pointer;background:0 0;border:0;display:block}.nst-menu-page:hover{background:var(--nst-hover)}.nst-menu-page:focus-visible{outline:2px solid var(--nst-focus)}.nst-menu-page.nst-menu-sel{background:var(--nst-selected);color:var(--nst-accent);font-weight:700}.nst-menu-item{padding:var(--nst-space-md);overflow-wrap:anywhere;min-width:0}.nst-menu-body .nst-menu-picker{display:none}@container (width<=520px){.nst-menu-body{padding:var(--nst-space-sm);display:block}.nst-menu-body .nst-menu-picker{text-transform:capitalize;width:100%;display:block}.nst-ul-main{display:none}.nst-menu-item{padding:var(--nst-space-sm) 0 0}}@media (width<=640px){.nst-menu{margin:var(--nst-space-sm) 0}}.nst-download{font-size:.875rem;line-height:var(--tw-leading,calc(1.25 / .875));margin:.5rem}.nst-message{color:#b9462d;margin:.5rem;padding:.25rem}.nst-api-wrap{flex-flow:column wrap;place-content:center;align-items:center;margin:.5rem;padding:.25rem;display:flex}.nst-block-title{margin:.5rem!important}.nst-block{border-bottom-style:var(--tw-border-style);--tw-border-style:solid;border-style:solid;border-bottom-width:1px;border-bottom-color:var(--nst-border);flex-flow:column wrap;place-content:center;align-items:center;margin:.5rem;padding:.5rem;display:flex}.nst-script-block{flex-flow:column wrap;place-content:flex-start center;align-items:flex-start;margin:.5rem;padding:.5rem;display:flex}.nst-outcome{flex-flow:wrap;place-content:center;align-items:center;display:flex}.nst-weapon-item{border-style:var(--tw-border-style);--tw-border-style:solid;border-style:solid;border-width:1px;border-color:var(--nst-border);text-align:center;font-size:.875rem;line-height:var(--tw-leading,calc(1.25 / .875));margin:.5rem;padding-block:.5rem;padding-inline:1rem}.nst-box{box-sizing:border-box;min-width:0;margin-block:var(--nst-space-md);border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel);background:var(--nst-panel);flex-direction:column;display:flex}.nst-box-header{box-sizing:border-box;align-items:center;gap:var(--nst-space-sm);padding:var(--nst-space-xs) var(--nst-space-md);min-height:max(35px, var(--nst-control-height));background:var(--nst-header);color:var(--nst-text);border-radius:var(--nst-radius-panel) var(--nst-radius-panel) 0 0;font:bold max(13px, var(--nst-text-base)) / 1.4 var(--nst-font);text-align:left;display:flex}.nst-box>button.nst-box-header{appearance:none;width:100%;box-shadow:none;text-shadow:none;cursor:pointer;border:0;margin:0}.nst-box>.nst-box-header[aria-expanded=true]{border-bottom:1px solid var(--nst-border)}.nst-box>.nst-box-header[aria-expanded=false]{border-radius:inherit}.nst-box>.nst-box-header:hover{background:var(--nst-hover)}.nst-box>.nst-box-header:focus-visible{outline:2px solid var(--nst-focus);outline-offset:-2px}.nst-box-header svg{fill:none;stroke:currentColor;stroke-width:1.8px;stroke-linecap:round;stroke-linejoin:round;flex:none;width:16px;height:16px}.nst-box-icon{color:var(--nst-accent)}.nst-arrow{color:var(--nst-muted);margin-left:auto}.nst-box-header[aria-expanded=false] .nst-arrow{transform:rotate(-90deg)}.nst-box-content{color:var(--nst-text);background:var(--nst-panel);border-radius:0 0 var(--nst-radius-panel) var(--nst-radius-panel);padding-block:var(--nst-space-xs)}.nst-box-content>p{text-align:center;margin:.25rem}.nst-box-row{text-align:center;flex-flow:wrap;place-content:center space-evenly;align-items:flex-start;margin:.25rem;display:flex}.nst-box-column{text-align:center;flex-flow:column wrap;flex:1;place-content:center;align-items:center;min-width:0;margin:.25rem;display:flex}#nst-item-resp{justify-content:center}.nst-table-wrap{min-width:0;margin:var(--nst-space-xs) var(--nst-space-sm);overflow-x:auto}.nst-table{border-collapse:collapse;background:var(--nst-field);width:100%;color:var(--nst-text);font:var(--nst-text-base)/1.4 var(--nst-font);font-variant-numeric:tabular-nums;text-align:left}.nst-table .nst-table-cell{box-sizing:border-box;padding:var(--nst-space-xs) var(--nst-space-sm);border:1px solid var(--nst-border);font-size:inherit}.nst-table .text-nsttorntext{color:var(--nst-text)}.nst-table .nst-table-cell-head{background:var(--nst-header);font-weight:700}.nst-table-wrap .nst-table-row:not(.nst-nodrag):hover{background:var(--nst-hover)}.nst-box-item{align-items:center;gap:var(--nst-space-sm);margin:2px var(--nst-space-xs);min-width:0;max-width:calc(100% - var(--nst-space-sm));color:var(--nst-text);font:var(--nst-text-base) / 1.4 var(--nst-font);display:flex}.nst-input,.nst-button{box-sizing:border-box;min-height:var(--nst-control-height);border:1px solid var(--nst-border);border-radius:var(--nst-radius-control);max-width:100%;font:var(--nst-text-base) / 1.4 var(--nst-font);color:var(--nst-text);text-shadow:none;padding:var(--nst-space-xs) var(--nst-space-sm)}.nst-input{background:var(--nst-field);min-width:0;color-scheme:var(--nst-scheme)}.nst-input::placeholder{color:var(--nst-muted);opacity:1}select.nst-input{cursor:pointer;text-overflow:ellipsis}.nst-select-label{color:var(--nst-muted);flex:none}input.nst-choice{width:var(--nst-choice-size);height:var(--nst-choice-size);cursor:pointer;accent-color:var(--nst-accent-fill);color-scheme:var(--nst-scheme);flex:none;margin:0;padding:0}.nst-choice+label{min-height:var(--nst-control-height);cursor:pointer;align-items:center;display:inline-flex}button.nst-button{appearance:none;padding-inline:var(--nst-space-md);background:var(--nst-selected);border-color:var(--nst-accent-fill);color:var(--nst-accent);cursor:pointer;font-weight:700}button.nst-button.nst-secondary{color:var(--nst-text);background:var(--nst-field);border-color:var(--nst-border)}.nst-action{margin:var(--nst-space-sm)}@media (hover:hover){.nst-input:enabled:hover,button.nst-button:enabled:hover{border-color:var(--nst-accent)}button.nst-button:enabled:hover{background:var(--nst-hover)}}.nst-input:focus-visible,.nst-choice:focus-visible,.nst-button:focus-visible{outline:2px solid var(--nst-focus);outline-offset:2px}.nst-input:disabled,.nst-choice:disabled,.nst-choice:disabled+label,button.nst-button:disabled{cursor:not-allowed;opacity:.6}.nst-filters{gap:var(--nst-space-xs);grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));width:100%;display:grid}.nst-filters .nst-input{width:100%}.nst-box-content:has(>.nst-quick-list){container-type:inline-size}.nst-quick-list{align-items:stretch;gap:var(--nst-space-sm);margin:var(--nst-space-sm) var(--nst-space-md);grid-template-columns:repeat(6,minmax(0,1fr));display:grid}.nst-quick-item{background:var(--nst-field);border:1px solid var(--nst-border);border-radius:var(--nst-radius-control);min-width:0;position:relative}.nst-quick-item button{appearance:none;box-sizing:border-box;border-radius:inherit;color:var(--nst-text);cursor:pointer;font:var(--nst-text-base) / 1.3 var(--nst-font);background:0 0;border:0;margin:0;padding:0}.nst-quick-item .nst-quick-use{justify-content:center;align-items:center;gap:var(--nst-space-xs);width:100%;height:100%;min-height:68px;padding:var(--nst-space-md) var(--nst-space-xs) var(--nst-space-xs);flex-direction:column;display:flex}.nst-quick-image{-o-object-fit:contain;object-fit:contain;width:52px;max-width:100%;height:35px}.nst-quick-name{overflow-wrap:anywhere;max-width:100%}.nst-quick-item[data-isequip=true] .nst-quick-name{color:var(--nst-success);font-weight:700}.nst-quick-item .nst-quick-remove{width:24px;height:24px;color:var(--nst-muted);font-size:17px;position:absolute;top:0;right:0}.nst-quick-item button:focus-visible{outline:2px solid var(--nst-focus);outline-offset:-2px}@media (hover:hover){.nst-quick-item:has(.nst-quick-use:hover){border-color:var(--nst-accent-fill);background:var(--nst-selected)}.nst-quick-item .nst-quick-remove:hover{color:var(--nst-text);background:var(--nst-hover)}}@container (width<=660px){.nst-quick-list{grid-template-columns:repeat(4,minmax(0,1fr))}}@container (width<=460px){.nst-quick-list{margin-inline:var(--nst-space-sm);grid-template-columns:repeat(3,minmax(0,1fr))}}@container (width<=290px){.nst-quick-list{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (width<=680px),(pointer:coarse){.nst-quick-item .nst-quick-remove{width:32px;height:32px;font-size:20px}.nst-quick-item .nst-quick-use{padding-top:var(--nst-space-lg)}}.nst-tos-section+.nst-tos-section{margin-top:var(--nst-space-lg)}.nst-tos-section .nst-tos-title{margin:0 0 var(--nst-space-sm);font-size:15px;font-weight:700}.nst-tos-grid{gap:var(--nst-space-sm);grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));display:grid}.nst-tos-card,.nst-api-card{border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel);padding:var(--nst-space-md);background:var(--nst-field)}.nst-tos-card-header,.nst-api-card-header{align-items:center;gap:var(--nst-space-sm);flex-wrap:wrap;display:flex}.nst-tos-card-header{margin-bottom:var(--nst-space-xs)}.nst-tos-label,.nst-api-card-title{color:var(--nst-accent);font-weight:700}.nst-tos-value{line-height:1.5}.nst-api-list,.nst-api-card,.nst-api-input-section{gap:var(--nst-space-sm);flex-direction:column;display:flex}.nst-api-card-title{flex:1;font-size:15px}.nst-api-badge{font-size:var(--nst-text-sm);padding:2px var(--nst-space-sm);border-radius:var(--nst-radius-control);background:var(--nst-panel);color:var(--nst-muted);font-weight:700}.nst-api-badge-required{background:var(--nst-selected);color:var(--nst-accent)}.nst-api-description-list{margin:0;padding:0;list-style:inside}.nst-api-note{color:var(--nst-muted)}.nst-api-divider{border-top:1px solid var(--nst-border)}.nst-input-field{width:min(100%,24rem)}.nst-api-button-group{gap:var(--nst-space-sm);flex-wrap:wrap;display:flex}.nst-api-input-section .nst-message{margin:0;padding:0}.nst-api-input-section .nst-message:empty{display:none}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-duration{syntax:"*";inherits:false}',
t.appendChild(e)},"head");var kl=async function(){const t=function(){if(_()){
if("undefined"==typeof PDA_storage)throw Error("Update Torn PDA to enable native script storage.")
;return{read:()=>PDA_storage.get(A,null),write:t=>PDA_storage.set(A,t)}}
if("function"!=typeof GM_getValue||"function"!=typeof GM_setValue){
if("undefined"!=typeof GM&&"function"==typeof GM.getValue&&"function"==typeof GM.setValue)return{
read:()=>GM.getValue(A,null),write:t=>GM.setValue(A,t)}
;throw Error("NST requires userscript storage permissions.")}return{
read:()=>GM_getValue(A,null),write:t=>GM_setValue(A,t),listen:t=>{
"function"==typeof GM_addValueChangeListener&&GM_addValueChangeListener(A,(e,n,r,o)=>{
!o||"string"!=typeof r&&null!=r||t(r??null)})}}}(),e=await t.read();let n=F(e)
;if(null!==e&&1===JSON.parse(e).version){const e=j(n)
;if(await t.write(e),await t.read()!==e)throw Error("Settings migration verification failed")
}const r=localStorage.getItem("nstdata");if(null!==r){if(null===e){
n=I(N(JSON.parse(r)));const e=j(n)
;if(await t.write(e),await t.read()!==e)throw Error("Settings migration verification failed")
}if(localStorage.getItem("nstdata")===r)try{
j(I(N(JSON.parse(r))))===j(n)&&localStorage.removeItem("nstdata")}catch{
a("Could not clean up legacy NST settings")}}S=t,B(n),t.listen?.(t=>{try{B(F(t))
}catch{a("Invalid remote settings")}})}().then(function(){
if(c(hl,'#sidebar ul:is([class^="statusIcons"], [class^="status-icons"])'),
!Fi())return;(function(){if(!gl){gl=!0
;for(const t of["pushState","replaceState"]){const e=history[t]
;history[t]=function(...t){const n=e.apply(this,t)
;return window.dispatchEvent(new Event("nst:navigate")),n}}}
})(),bl(wl,"loading"),er((t,n)=>{bl(e.Notification,"complete",{old:t,new:n})})
;let t=!1;function n(){
"loading"!==document.readyState&&(t||(t=!0,bl(wl,"interactive")),
"complete"===document.readyState&&(document.removeEventListener("readystatechange",n),
bl(wl,"complete")))}document.addEventListener("readystatechange",n),n()
}).catch(t=>{
a("NST initialization failed",t instanceof Error?t.name:"Unknown error"),c(t=>{
const e=document.createElement("button")
;e.textContent="NST could not start. Check userscript storage permissions or update Torn PDA. Click to dismiss.",
e.onclick=()=>e.remove(),t.prepend(e)},"body")})
;(_()||"page"===wl&&"attack"===Xt())&&"function"==typeof ue().fetch&&ke(kl)}();
