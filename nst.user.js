// ==UserScript==
// @name         nst
// @namespace    seintz.torn.nst
// @version      2.6.0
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

!function(){var t=function(t){
return t.All="all",t.Auction="amarket",t.Bazaar="bazaar",
t.City="city",t.Company="companies",
t.DisplayCase="displaycase",t.Faction="factions",
t.Fight="fight",t.Gym="gym",t.Home="index",
t.Items="item",t.Jail="jailview",t.Loader="loader",
t.Market="imarket",t.Notification="notification",
t.Page="page",t.Points="pmarket",t.Profile="profiles",t.Properties="properties",
t.Search="search",t.Shops="shops",t.Trade="trade",t.War="war",t
}({}),e=function(t){
return t.All="all",t.Auction="auction",t.Bazaar="bazaar",t.Casino="casino",
t.City="city",
t.Company="company",t.Crime="crime",t.DisplayCase="displaycase",t.Event="event",
t.Faction="faction",
t.Fight="fight",t.Gym="gym",t.Home="home",t.Items="item",t.Jail="jail",
t.Loader="loader",
t.Market="market",t.Mission="mission",t.Notification="notification",
t.Page="page",
t.Points="points",t.Profile="profiles",t.Properties="properties",t.Search="search",
t.Shops="shops",t.Trade="trade",t.Travel="travel",t.War="war",t
}({}),n=function(t){
return t.tornstats="https://www.tornstats.com",t.tornapisetting="https://www.torn.com/preferences.php#tab=api",
t.tornapicustom="https://www.torn.com/preferences.php#tab=api?&step=addNewKey&title=nst&type=3",
t}({});function r(t,e,n){return(e=function(t){var e=function(t){
if("object"!=typeof t||!t)return t;var e=t[Symbol.toPrimitive];if(void 0!==e){
var n=e.call(t,"string");if("object"!=typeof n)return n
;throw new TypeError("@@toPrimitive must return a primitive value.")}return t+""
}(t);return"symbol"==typeof e?e:e+""}(e))in t?Object.defineProperty(t,e,{
value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function a(){
return a=Object.assign?Object.assign.bind():function(t){
for(var e=1;e<arguments.length;e++){var n=arguments[e]
;for(var r in n)({}).hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t
},a.apply(null,arguments)}function o(t,e){var n=Object.keys(t)
;if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t)
;e&&(r=r.filter(function(e){
return Object.getOwnPropertyDescriptor(t,e).enumerable})),n.push.apply(n,r)}
return n}function i(t){for(var e=1;e<arguments.length;e++){
var n=null!=arguments[e]?arguments[e]:{}
;e%2?o(Object(n),!0).forEach(function(e){r(t,e,n[e])
}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):o(Object(n)).forEach(function(e){
Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))})}return t}
function s(t){
return s="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){
return typeof t}:function(t){
return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t
},s(t)}function l(t){
if("undefined"!=typeof window&&window.navigator)return!!navigator.userAgent.match(t)
}
var c,d=l(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),u=l(/Edge/i),p=l(/firefox/i),f=l(/safari/i)&&!l(/chrome/i)&&!l(/android/i),m=l(/iP(ad|od|hone)/i),h=l(/chrome/i)&&l(/android/i),g={
capture:!1,passive:!1};function y(t,e,n){t.addEventListener(e,n,!d&&g)}
function b(t,e,n){t.removeEventListener(e,n,!d&&g)}function v(t,e){if(e){
if(">"===e[0]&&(e=e.substring(1)),t)try{if(t.matches)return t.matches(e)
;if(t.msMatchesSelector)return t.msMatchesSelector(e)
;if(t.webkitMatchesSelector)return t.webkitMatchesSelector(e)}catch(n){return!1}
return!1}}function w(t){
return t.host&&t!==document&&t.host.nodeType&&t.host!==t?t.host:t.parentNode}
function k(t,e,n,r){if(t){n=n||document;do{
if(null!=e&&(">"===e[0]?t.parentNode===n&&v(t,e):v(t,e))||r&&t===n)return t
;if(t===n)break}while(t=w(t))}return null}
var x,S,C,E,L,D,T,A,I,P,_,q,M,O,N=/\s+/g;function j(t,e,n){
t&&e&&(t.classList?t.classList[n?"add":"remove"](e):t.className=((" "+t.className+" ").replace(N," ").replace(" "+e+" "," ")+(n?" "+e:"")).replace(N," "))
}function F(t,e,n){var r=t&&t.style;if(r){
if(void 0===n)return document.defaultView&&document.defaultView.getComputedStyle?n=document.defaultView.getComputedStyle(t,""):t.currentStyle&&(n=t.currentStyle),
void 0===e?n:n[e]
;e in r||-1!==e.indexOf("webkit")||(e="-webkit-"+e),r[e]=n+("string"==typeof n?"":"px")
}}function B(t,e){var n="";if("string"==typeof t)n=t;else do{
var r=F(t,"transform");r&&"none"!==r&&(n=r+" "+n)}while(!e&&(t=t.parentNode))
;var a=window.DOMMatrix||window.WebKitCSSMatrix||window.CSSMatrix||window.MSCSSMatrix
;return a&&new a(n)}function R(t,e,n){if(t){
var r=t.getElementsByTagName(e),a=0,o=r.length;if(n)for(;a<o;a++)n(r[a],a)
;return r}return[]}function $(){
return document.scrollingElement||document.documentElement}
function H(t,e,n,r,a){if(t.getBoundingClientRect||t===window){var o,i,s,l,c,u,p
;if(t!==window&&t.parentNode&&t!==$()?(i=(o=t.getBoundingClientRect()).top,
s=o.left,
l=o.bottom,c=o.right,u=o.height,p=o.width):(i=0,s=0,l=window.innerHeight,
c=window.innerWidth,
u=window.innerHeight,p=window.innerWidth),(e||n)&&t!==window&&(a=a||t.parentNode,
!d))do{
if(a&&a.getBoundingClientRect&&("none"!==F(a,"transform")||n&&"static"!==F(a,"position"))){
var f=a.getBoundingClientRect()
;i-=f.top+parseInt(F(a,"border-top-width")),s-=f.left+parseInt(F(a,"border-left-width")),
l=i+o.height,c=s+o.width;break}}while(a=a.parentNode);if(r&&t!==window){
var m=B(a||t),h=m&&m.a,g=m&&m.d;m&&(l=(i/=g)+(u/=g),c=(s/=h)+(p/=h))}return{
top:i,left:s,bottom:l,right:c,width:p,height:u}}}function z(t,e,n){
for(var r=Y(t,!0),a=H(t)[e];r;){var o=H(r)[n]
;if(!("top"===n||"left"===n?a>=o:a<=o))return r;if(r===$())break;r=Y(r,!1)}
return!1}function U(t,e,n,r){for(var a=0,o=0,i=t.children;o<i.length;){
if("none"!==i[o].style.display&&i[o]!==zt.ghost&&(r||i[o]!==zt.dragged)&&k(i[o],n.draggable,t,!1)){
if(a===e)return i[o];a++}o++}return null}function W(t,e){
for(var n=t.lastElementChild;n&&(n===zt.ghost||"none"===F(n,"display")||e&&!v(n,e));)n=n.previousElementSibling
;return n||null}function G(t,e){var n=0;if(!t||!t.parentNode)return-1
;for(;t=t.previousElementSibling;)"TEMPLATE"===t.nodeName.toUpperCase()||t===zt.clone||e&&!v(t,e)||n++
;return n}function X(t){var e=0,n=0,r=$();if(t)do{var a=B(t),o=a.a,i=a.d
;e+=t.scrollLeft*o,n+=t.scrollTop*i}while(t!==r&&(t=t.parentNode));return[e,n]}
function Y(t,e){if(!t||!t.getBoundingClientRect)return $();var n=t,r=!1;do{
if(n.clientWidth<n.scrollWidth||n.clientHeight<n.scrollHeight){var a=F(n)
;if(n.clientWidth<n.scrollWidth&&("auto"==a.overflowX||"scroll"==a.overflowX)||n.clientHeight<n.scrollHeight&&("auto"==a.overflowY||"scroll"==a.overflowY)){
if(!n.getBoundingClientRect||n===document.body)return $();if(r||e)return n;r=!0}
}}while(n=n.parentNode);return $()}function K(t,e){
return Math.round(t.top)===Math.round(e.top)&&Math.round(t.left)===Math.round(e.left)&&Math.round(t.height)===Math.round(e.height)&&Math.round(t.width)===Math.round(e.width)
}function J(t,e){return function(){if(!c){var n=arguments
;1===n.length?t.call(this,n[0]):t.apply(this,n),c=setTimeout(function(){c=void 0
},e)}}}function V(t,e,n){t.scrollLeft+=e,t.scrollTop+=n}function Q(t){
var e=window.Polymer,n=window.jQuery||window.Zepto
;return e&&e.dom?e.dom(t).cloneNode(!0):n?n(t).clone(!0)[0]:t.cloneNode(!0)}
function Z(t,e,n){var r={};return Array.from(t.children).forEach(function(a){
var o,i,s,l;if(k(a,e.draggable,t,!1)&&!a.animated&&a!==n){var c=H(a)
;r.left=Math.min(null!==(o=r.left)&&void 0!==o?o:1/0,c.left),
r.top=Math.min(null!==(i=r.top)&&void 0!==i?i:1/0,c.top),
r.right=Math.max(null!==(s=r.right)&&void 0!==s?s:-1/0,c.right),
r.bottom=Math.max(null!==(l=r.bottom)&&void 0!==l?l:-1/0,c.bottom)}
}),r.width=r.right-r.left,r.height=r.bottom-r.top,r.x=r.left,r.y=r.top,r}
var tt,et,nt,rt,at,ot,it,st,lt,ct,dt,ut="Sortable"+(new Date).getTime(),pt=[],ft={
initializeByDefault:!0},mt={mount:function(t){
for(var e in ft)ft.hasOwnProperty(e)&&!(e in t)&&(t[e]=ft[e])
;pt.forEach(function(e){
if(e.pluginName===t.pluginName)throw"Sortable: Cannot mount plugin ".concat(t.pluginName," more than once")
}),pt.push(t)},pluginEvent:function(t,e,n){var r=this
;this.eventCanceled=!1,n.cancel=function(){r.eventCanceled=!0};var a=t+"Global"
;pt.forEach(function(r){
e[r.pluginName]&&(e[r.pluginName][a]&&e[r.pluginName][a](i({sortable:e
},n)),e.options[r.pluginName]&&e[r.pluginName][t]&&e[r.pluginName][t](i({
sortable:e},n)))})},initializePlugins:function(t,e,n,r){
for(var o in pt.forEach(function(r){var o=r.pluginName
;if(t.options[o]||r.initializeByDefault){var i=new r(t,e,t.options)
;i.sortable=t,i.options=t.options,t[o]=i,a(n,i.defaults)}
}),t.options)if(t.options.hasOwnProperty(o)){
var i=this.modifyOption(t,o,t.options[o]);void 0!==i&&(t.options[o]=i)}},
getEventProperties:function(t,e){var n={};return pt.forEach(function(r){
"function"==typeof r.eventProperties&&a(n,r.eventProperties.call(e[r.pluginName],t))
}),n},modifyOption:function(t,e,n){var r;return pt.forEach(function(a){
t[a.pluginName]&&a.optionListeners&&"function"==typeof a.optionListeners[e]&&(r=a.optionListeners[e].call(t[a.pluginName],n))
}),r}},ht=["evt"],gt=function(t,e){
var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=n.evt,a=function(t,e){
if(null==t)return{};var n,r,a=function(t,e){if(null==t)return{};var n={}
;for(var r in t)if({}.hasOwnProperty.call(t,r)){if(-1!==e.indexOf(r))continue
;n[r]=t[r]}return n}(t,e);if(Object.getOwnPropertySymbols){
var o=Object.getOwnPropertySymbols(t)
;for(r=0;r<o.length;r++)n=o[r],-1===e.indexOf(n)&&{}.propertyIsEnumerable.call(t,n)&&(a[n]=t[n])
}return a}(n,ht);mt.pluginEvent.bind(zt)(t,e,i({dragEl:x,parentEl:S,ghostEl:C,
rootEl:E,nextEl:L,lastDownEl:D,cloneEl:T,cloneHidden:A,dragStarted:it,
putSortable:O,activeSortable:zt.active,originalEvent:r,oldIndex:I,
oldDraggableIndex:_,newIndex:P,newDraggableIndex:q,hideGhostForTarget:qt,
unhideGhostForTarget:Mt,cloneNowHidden:function(){A=!0},
cloneNowShown:function(){A=!1},dispatchSortableEvent:function(t){yt({sortable:e,
name:t,originalEvent:r})}},a))};function yt(t){!function(t){
var e=t.sortable,n=t.rootEl,r=t.name,a=t.targetEl,o=t.cloneEl,s=t.toEl,l=t.fromEl,c=t.oldIndex,p=t.newIndex,f=t.oldDraggableIndex,m=t.newDraggableIndex,h=t.originalEvent,g=t.putSortable,y=t.extraEventProperties
;if(e=e||n&&n[ut]){
var b,v=e.options,w="on"+r.charAt(0).toUpperCase()+r.substr(1)
;!window.CustomEvent||d||u?(b=document.createEvent("Event")).initEvent(r,!0,!0):b=new CustomEvent(r,{
bubbles:!0,cancelable:!0
}),b.to=s||n,b.from=l||n,b.item=a||n,b.clone=o,b.oldIndex=c,
b.newIndex=p,b.oldDraggableIndex=f,
b.newDraggableIndex=m,b.originalEvent=h,b.pullMode=g?g.lastPutMode:void 0
;var k=i(i({},y),mt.getEventProperties(r,e));for(var x in k)b[x]=k[x]
;n&&n.dispatchEvent(b),v[w]&&v[w].call(e,b)}}(i({putSortable:O,cloneEl:T,
targetEl:x,rootEl:E,oldIndex:I,oldDraggableIndex:_,newIndex:P,
newDraggableIndex:q},t))}
var bt=!1,vt=!1,wt=[],kt=!1,xt=!1,St=[],Ct=!1,Et=[],Lt="undefined"!=typeof document,Dt=m,Tt=u||d?"cssFloat":"float",At=Lt&&!h&&!m&&"draggable"in document.createElement("div"),It=function(){
if(Lt){if(d)return!1;var t=document.createElement("x")
;return t.style.cssText="pointer-events:auto","auto"===t.style.pointerEvents}
}(),Pt=function(t,e){
var n=F(t),r=parseInt(n.width)-parseInt(n.paddingLeft)-parseInt(n.paddingRight)-parseInt(n.borderLeftWidth)-parseInt(n.borderRightWidth),a=U(t,0,e),o=U(t,1,e),i=a&&F(a),s=o&&F(o),l=i&&parseInt(i.marginLeft)+parseInt(i.marginRight)+H(a).width,c=s&&parseInt(s.marginLeft)+parseInt(s.marginRight)+H(o).width
;if("flex"===n.display)return"column"===n.flexDirection||"column-reverse"===n.flexDirection?"vertical":"horizontal"
;if("grid"===n.display)return n.gridTemplateColumns.split(" ").length<=1?"vertical":"horizontal"
;if(a&&i.float&&"none"!==i.float){var d="left"===i.float?"left":"right"
;return!o||"both"!==s.clear&&s.clear!==d?"horizontal":"vertical"}
return a&&("block"===i.display||"flex"===i.display||"table"===i.display||"grid"===i.display||l>=r&&"none"===n[Tt]||o&&"none"===n[Tt]&&l+c>r)?"vertical":"horizontal"
},_t=function(t){function e(t,n){return function(r,a,o,i){
var s=r.options.group.name&&a.options.group.name&&r.options.group.name===a.options.group.name
;if(null==t&&(n||s))return!0;if(null==t||!1===t)return!1
;if(n&&"clone"===t)return t
;if("function"==typeof t)return e(t(r,a,o,i),n)(r,a,o,i)
;var l=(n?r:a).options.group.name
;return!0===t||"string"==typeof t&&t===l||t.join&&t.indexOf(l)>-1}}
var n={},r=t.group;r&&"object"==s(r)||(r={name:r
}),n.name=r.name,n.checkPull=e(r.pull,!0),
n.checkPut=e(r.put),n.revertClone=r.revertClone,t.group=n},qt=function(){
!It&&C&&F(C,"display","none")},Mt=function(){!It&&C&&F(C,"display","")}
;Lt&&!h&&document.addEventListener("click",function(t){
if(vt)return t.preventDefault(),
t.stopPropagation&&t.stopPropagation(),t.stopImmediatePropagation&&t.stopImmediatePropagation(),
vt=!1,!1},!0);var Ot,Nt,jt,Ft,Bt,Rt,$t=function(t){if(x){
t=t.touches?t.touches[0]:t;var e=(a=t.clientX,o=t.clientY,wt.some(function(t){
var e=t[ut].options.emptyInsertThreshold;if(e&&!W(t)){
var n=H(t),r=a>=n.left-e&&a<=n.right+e,s=o>=n.top-e&&o<=n.bottom+e
;return r&&s?i=t:void 0}}),i);if(e){var n={}
;for(var r in t)t.hasOwnProperty(r)&&(n[r]=t[r])
;n.target=n.rootEl=e,n.preventDefault=void 0,
n.stopPropagation=void 0,e[ut]._onDragOver(n)}}var a,o,i},Ht=function(t){
x&&x.parentNode[ut]._isOutsideThisEl(t.target)};function zt(t,e){
if(!t||!t.nodeType||1!==t.nodeType)throw"Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(t))
;this.el=t,this.options=e=a({},e),t[ut]=this;var n,r,o={group:null,sort:!0,
disabled:!1,store:null,handle:null,
draggable:/^[uo]l$/i.test(t.nodeName)?">li":">*",swapThreshold:1,invertSwap:!1,
invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){
return Pt(t,this.options)},ghostClass:"sortable-ghost",
chosenClass:"sortable-chosen",dragClass:"sortable-drag",ignore:"a, img",
filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(t,e){
t.setData("Text",e.textContent)},dropBubble:!1,dragoverBubble:!1,
dataIdAttr:"data-id",delay:0,delayOnTouchOnly:!1,
touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,
forceFallback:!1,fallbackClass:"sortable-fallback",fallbackOnBody:!1,
fallbackTolerance:0,fallbackOffset:{x:0,y:0},
supportPointer:!1!==zt.supportPointer&&"PointerEvent"in window&&(!f||m),
emptyInsertThreshold:5}
;for(var s in mt.initializePlugins(this,t,o),o)!(s in e)&&(e[s]=o[s])
;for(var l in _t(e),
this)"_"===l.charAt(0)&&"function"==typeof this[l]&&(this[l]=this[l].bind(this))
;this.nativeDraggable=!e.forceFallback&&At,
this.nativeDraggable&&(this.options.touchStartThreshold=1),
e.supportPointer?y(t,"pointerdown",this._onTapStart):(y(t,"mousedown",this._onTapStart),
y(t,"touchstart",this._onTapStart)),this.nativeDraggable&&(y(t,"dragover",this),
y(t,"dragenter",this)),
wt.push(this.el),e.store&&e.store.get&&this.sort(e.store.get(this)||[]),
a(this,(r=[],{captureAnimationState:function(){
r=[],this.options.animation&&[].slice.call(this.el.children).forEach(function(t){
if("none"!==F(t,"display")&&t!==zt.ghost){r.push({target:t,rect:H(t)})
;var e=i({},r[r.length-1].rect);if(t.thisAnimationDuration){var n=B(t,!0)
;n&&(e.top-=n.f,e.left-=n.e)}t.fromRect=e}})},addAnimationState:function(t){
r.push(t)},removeAnimationState:function(t){r.splice(function(t,e){
for(var n in t)if(t.hasOwnProperty(n))for(var r in e)if(e.hasOwnProperty(r)&&e[r]===t[n][r])return+n
;return-1}(r,{target:t}),1)},animateAll:function(t){var e=this
;if(!this.options.animation)return clearTimeout(n),
void("function"==typeof t&&t());var a=!1,o=0;r.forEach(function(t){
var n=0,r=t.target,i=r.fromRect,s=H(r),l=r.prevFromRect,c=r.prevToRect,d=t.rect,u=B(r,!0)
;u&&(s.top-=u.f,
s.left-=u.e),r.toRect=s,r.thisAnimationDuration&&K(l,s)&&!K(i,s)&&(d.top-s.top)/(d.left-s.left)===(i.top-s.top)/(i.left-s.left)&&(n=function(t,e,n,r){
return Math.sqrt(Math.pow(e.top-t.top,2)+Math.pow(e.left-t.left,2))/Math.sqrt(Math.pow(e.top-n.top,2)+Math.pow(e.left-n.left,2))*r.animation
}(d,l,c,e.options)),
K(s,i)||(r.prevFromRect=i,r.prevToRect=s,n||(n=e.options.animation),
e.animate(r,d,s,n)),
n&&(a=!0,o=Math.max(o,n),clearTimeout(r.animationResetTimer),
r.animationResetTimer=setTimeout(function(){
r.animationTime=0,r.prevFromRect=null,
r.fromRect=null,r.prevToRect=null,r.thisAnimationDuration=null
},n),r.thisAnimationDuration=n)}),clearTimeout(n),a?n=setTimeout(function(){
"function"==typeof t&&t()},o):"function"==typeof t&&t(),r=[]},
animate:function(t,e,n,r){if(r){F(t,"transition",""),F(t,"transform","")
;var a=B(this.el),o=a&&a.a,i=a&&a.d,s=(e.left-n.left)/(o||1),l=(e.top-n.top)/(i||1)
;t.animatingX=!!s,
t.animatingY=!!l,F(t,"transform","translate3d("+s+"px,"+l+"px,0)"),
this.forRepaintDummy=function(t){return t.offsetWidth
}(t),F(t,"transition","transform "+r+"ms"+(this.options.easing?" "+this.options.easing:"")),
F(t,"transform","translate3d(0,0,0)"),
"number"==typeof t.animated&&clearTimeout(t.animated),
t.animated=setTimeout(function(){
F(t,"transition",""),F(t,"transform",""),t.animated=!1,
t.animatingX=!1,t.animatingY=!1},r)}}}))}function Ut(t,e,n,r,a,o,i,s){
var l,c,p=t[ut],f=p.options.onMove
;return!window.CustomEvent||d||u?(l=document.createEvent("Event")).initEvent("move",!0,!0):l=new CustomEvent("move",{
bubbles:!0,cancelable:!0
}),l.to=e,l.from=t,l.dragged=n,l.draggedRect=r,l.related=a||e,
l.relatedRect=o||H(e),
l.willInsertAfter=s,l.originalEvent=i,t.dispatchEvent(l),f&&(c=f.call(p,l,i)),c}
function Wt(t){t.draggable=!1}function Gt(){Ct=!1}function Xt(t){
for(var e=t.tagName+t.className+t.src+t.href+t.textContent,n=e.length,r=0;n--;)r+=e.charCodeAt(n)
;return r.toString(36)}function Yt(t){return setTimeout(t,0)}function Kt(t){
return clearTimeout(t)}zt.prototype={constructor:zt,
_isOutsideThisEl:function(t){this.el.contains(t)||t===this.el||(st=null)},
_getDirection:function(t,e){
return"function"==typeof this.options.direction?this.options.direction.call(this,t,e,x):this.options.direction
},_onTapStart:function(t){if(t.cancelable){
var e=this,n=this.el,r=this.options,a=r.preventOnFilter,o=t.type,i=t.touches&&t.touches[0]||t.pointerType&&"touch"===t.pointerType&&t,s=(i||t).target,l=t.target.shadowRoot&&(t.path&&t.path[0]||t.composedPath&&t.composedPath()[0])||s,c=r.filter
;if(function(t){Et.length=0
;for(var e=t.getElementsByTagName("input"),n=e.length;n--;){var r=e[n]
;r.checked&&Et.push(r)}
}(n),!x&&!(/mousedown|pointerdown/.test(o)&&0!==t.button||r.disabled)&&!l.isContentEditable&&(this.nativeDraggable||!f||!s||"SELECT"!==s.tagName.toUpperCase())&&!((s=k(s,r.draggable,n,!1))&&s.animated||D===s)){
if(I=G(s),_=G(s,r.draggable),"function"==typeof c){
if(c.call(this,t,s,this))return yt({sortable:e,rootEl:l,name:"filter",
targetEl:s,toEl:n,fromEl:n}),gt("filter",e,{evt:t}),void(a&&t.preventDefault())
}else if(c&&(c=c.split(",").some(function(r){if(r=k(l,r.trim(),n,!1))return yt({
sortable:e,rootEl:r,name:"filter",targetEl:s,fromEl:n,toEl:n}),gt("filter",e,{
evt:t}),!0})))return void(a&&t.preventDefault())
;r.handle&&!k(l,r.handle,n,!1)||this._prepareDragStart(t,i,s)}}},
_prepareDragStart:function(t,e,n){
var r,a=this,o=a.el,i=a.options,s=o.ownerDocument;if(n&&!x&&n.parentNode===o){
var l=H(n);if(E=o,S=(x=n).parentNode,L=x.nextSibling,D=n,M=i.group,zt.dragged=x,
tt={target:x,clientX:(e||t).clientX,clientY:(e||t).clientY
},at=tt.clientX-l.left,
ot=tt.clientY-l.top,this._lastX=(e||t).clientX,this._lastY=(e||t).clientY,
x.style["will-change"]="all",r=function(){gt("delayEnded",a,{evt:t
}),zt.eventCanceled?a._onDrop():(a._disableDelayedDragEvents(),
!p&&a.nativeDraggable&&(x.draggable=!0),a._triggerDragStart(t,e),yt({sortable:a,
name:"choose",originalEvent:t}),j(x,i.chosenClass,!0))
},i.ignore.split(",").forEach(function(t){R(x,t.trim(),Wt)}),y(s,"dragover",$t),
y(s,"mousemove",$t),
y(s,"touchmove",$t),i.supportPointer?(y(s,"pointerup",a._onDrop),
!this.nativeDraggable&&y(s,"pointercancel",a._onDrop)):(y(s,"mouseup",a._onDrop),
y(s,"touchend",a._onDrop),
y(s,"touchcancel",a._onDrop)),p&&this.nativeDraggable&&(this.options.touchStartThreshold=4,
x.draggable=!0),gt("delayStart",this,{evt:t
}),!i.delay||i.delayOnTouchOnly&&!e||this.nativeDraggable&&(u||d))r();else{
if(zt.eventCanceled)return void this._onDrop()
;i.supportPointer?(y(s,"pointerup",a._disableDelayedDrag),
y(s,"pointercancel",a._disableDelayedDrag)):(y(s,"mouseup",a._disableDelayedDrag),
y(s,"touchend",a._disableDelayedDrag),y(s,"touchcancel",a._disableDelayedDrag)),
y(s,"mousemove",a._delayedDragTouchMoveHandler),
y(s,"touchmove",a._delayedDragTouchMoveHandler),
i.supportPointer&&y(s,"pointermove",a._delayedDragTouchMoveHandler),
a._dragStartTimer=setTimeout(r,i.delay)}}},
_delayedDragTouchMoveHandler:function(t){var e=t.touches?t.touches[0]:t
;Math.max(Math.abs(e.clientX-this._lastX),Math.abs(e.clientY-this._lastY))>=Math.floor(this.options.touchStartThreshold/(this.nativeDraggable&&window.devicePixelRatio||1))&&this._disableDelayedDrag()
},_disableDelayedDrag:function(){
x&&Wt(x),clearTimeout(this._dragStartTimer),this._disableDelayedDragEvents()},
_disableDelayedDragEvents:function(){var t=this.el.ownerDocument
;b(t,"mouseup",this._disableDelayedDrag),
b(t,"touchend",this._disableDelayedDrag),
b(t,"touchcancel",this._disableDelayedDrag),
b(t,"pointerup",this._disableDelayedDrag),
b(t,"pointercancel",this._disableDelayedDrag),
b(t,"mousemove",this._delayedDragTouchMoveHandler),
b(t,"touchmove",this._delayedDragTouchMoveHandler),
b(t,"pointermove",this._delayedDragTouchMoveHandler)},
_triggerDragStart:function(t,e){
e=e||"touch"==t.pointerType&&t,!this.nativeDraggable||e?this.options.supportPointer?y(document,"pointermove",this._onTouchMove):y(document,e?"touchmove":"mousemove",this._onTouchMove):(y(x,"dragend",this),
y(E,"dragstart",this._onDragStart));try{document.selection?Yt(function(){
document.selection.empty()}):window.getSelection().removeAllRanges()}catch(n){}
},_dragStarted:function(t,e){if(bt=!1,E&&x){gt("dragStarted",this,{evt:e
}),this.nativeDraggable&&y(document,"dragover",Ht);var n=this.options
;!t&&j(x,n.dragClass,!1),
j(x,n.ghostClass,!0),zt.active=this,t&&this._appendGhost(),yt({sortable:this,
name:"start",originalEvent:e})}else this._nulling()},
_emulateDragOver:function(){if(et){
this._lastX=et.clientX,this._lastY=et.clientY,qt()
;for(var t=document.elementFromPoint(et.clientX,et.clientY),e=t;t&&t.shadowRoot&&(t=t.shadowRoot.elementFromPoint(et.clientX,et.clientY))!==e;)e=t
;if(x.parentNode[ut]._isOutsideThisEl(t),e)do{if(e[ut]&&e[ut]._onDragOver({
clientX:et.clientX,clientY:et.clientY,target:t,rootEl:e
})&&!this.options.dragoverBubble)break;t=e}while(e=w(e));Mt()}},
_onTouchMove:function(t){if(tt){
var e=this.options,n=e.fallbackTolerance,r=e.fallbackOffset,a=t.touches?t.touches[0]:t,o=C&&B(C,!0),i=C&&o&&o.a,s=C&&o&&o.d,l=Dt&&dt&&X(dt),c=(a.clientX-tt.clientX+r.x)/(i||1)+(l?l[0]-St[0]:0)/(i||1),d=(a.clientY-tt.clientY+r.y)/(s||1)+(l?l[1]-St[1]:0)/(s||1)
;if(!zt.active&&!bt){
if(n&&Math.max(Math.abs(a.clientX-this._lastX),Math.abs(a.clientY-this._lastY))<n)return
;this._onDragStart(t,!0)}if(C){o?(o.e+=c-(nt||0),o.f+=d-(rt||0)):o={a:1,b:0,c:0,
d:1,e:c,f:d}
;var u="matrix(".concat(o.a,",").concat(o.b,",").concat(o.c,",").concat(o.d,",").concat(o.e,",").concat(o.f,")")
;F(C,"webkitTransform",u),
F(C,"mozTransform",u),F(C,"msTransform",u),F(C,"transform",u),nt=c,rt=d,et=a}
t.cancelable&&t.preventDefault()}},_appendGhost:function(){if(!C){
var t=this.options.fallbackOnBody?document.body:E,e=H(x,!0,Dt,!0,t),n=this.options
;if(Dt){
for(dt=t;"static"===F(dt,"position")&&"none"===F(dt,"transform")&&dt!==document;)dt=dt.parentNode
;dt!==document.body&&dt!==document.documentElement?(dt===document&&(dt=$()),
e.top+=dt.scrollTop,e.left+=dt.scrollLeft):dt=$(),St=X(dt)}
j(C=x.cloneNode(!0),n.ghostClass,!1),
j(C,n.fallbackClass,!0),j(C,n.dragClass,!0),
F(C,"transition",""),F(C,"transform",""),
F(C,"box-sizing","border-box"),F(C,"margin",0),
F(C,"top",e.top),F(C,"left",e.left),F(C,"width",e.width),F(C,"height",e.height),
F(C,"opacity","0.8"),
F(C,"position",Dt?"absolute":"fixed"),F(C,"zIndex","100000"),
F(C,"pointerEvents","none"),
zt.ghost=C,t.appendChild(C),F(C,"transform-origin",at/parseInt(C.style.width)*100+"% "+ot/parseInt(C.style.height)*100+"%")
}},_onDragStart:function(t,e){var n=this,r=t.dataTransfer,a=n.options
;gt("dragStart",this,{evt:t
}),zt.eventCanceled?this._onDrop():(gt("setupClone",this),
zt.eventCanceled||((T=Q(x)).removeAttribute("id"),
T.draggable=!1,T.style["will-change"]="",
this._hideClone(),j(T,this.options.chosenClass,!1),
zt.clone=T),n.cloneId=Yt(function(){
gt("clone",n),zt.eventCanceled||(n.options.removeCloneOnHide||E.insertBefore(T,x),
n._hideClone(),yt({sortable:n,name:"clone"}))
}),!e&&j(x,a.dragClass,!0),e?(vt=!0,
n._loopId=setInterval(n._emulateDragOver,50)):(b(document,"mouseup",n._onDrop),
b(document,"touchend",n._onDrop),
b(document,"touchcancel",n._onDrop),r&&(r.effectAllowed="move",
a.setData&&a.setData.call(n,r,x)),
y(document,"drop",n),F(x,"transform","translateZ(0)")),
bt=!0,n._dragStartId=Yt(n._dragStarted.bind(n,e,t)),y(document,"selectstart",n),
it=!0,
window.getSelection().removeAllRanges(),f&&F(document.body,"user-select","none"))
},_onDragOver:function(t){
var e,n,r,a,o=this.el,s=t.target,l=this.options,c=l.group,d=zt.active,u=M===c,p=l.sort,f=O||d,m=this,h=!1
;if(!Ct){
if(void 0!==t.preventDefault&&t.cancelable&&t.preventDefault(),s=k(s,l.draggable,o,!0),
X("dragOver"),zt.eventCanceled)return h
;if(x.contains(t.target)||s.animated&&s.animatingX&&s.animatingY||m._ignoreWhileAnimating===s)return K(!1)
;if(vt=!1,
d&&!l.disabled&&(u?p||(r=S!==E):O===this||(this.lastPutMode=M.checkPull(this,d,x,t))&&c.checkPut(this,d,x,t))){
if(a="vertical"===this._getDirection(t,s),
e=H(x),X("dragOverValid"),zt.eventCanceled)return h
;if(r)return S=E,Y(),this._hideClone(),
X("revert"),zt.eventCanceled||(L?E.insertBefore(x,L):E.appendChild(x)),K(!0)
;var g=W(o,l.draggable);if(!g||function(t,e,n){
var r=H(W(n.el,n.options.draggable)),a=Z(n.el,n.options,C)
;return e?t.clientX>a.right+10||t.clientY>r.bottom&&t.clientX>r.left:t.clientY>a.bottom+10||t.clientX>r.right&&t.clientY>r.top
}(t,a,this)&&!g.animated){if(g===x)return K(!1)
;if(g&&o===t.target&&(s=g),s&&(n=H(s)),
!1!==Ut(E,o,x,e,s,n,t,!!s))return Y(),g&&g.nextSibling?o.insertBefore(x,g.nextSibling):o.appendChild(x),
S=o,J(),K(!0)}else if(g&&function(t,e,n){
var r=H(U(n.el,0,n.options,!0)),a=Z(n.el,n.options,C)
;return e?t.clientX<a.left-10||t.clientY<r.top&&t.clientX<r.right:t.clientY<a.top-10||t.clientY<r.bottom&&t.clientX<r.left
}(t,a,this)){var y=U(o,0,l,!0);if(y===x)return K(!1)
;if(n=H(s=y),!1!==Ut(E,o,x,e,s,n,t,!1))return Y(),
o.insertBefore(x,y),S=o,J(),K(!0)}else if(s.parentNode===o){n=H(s)
;var b,v,w,D=x.parentNode!==o,T=!function(t,e,n){
var r=n?t.left:t.top,a=n?t.right:t.bottom,o=n?t.width:t.height,i=n?e.left:e.top,s=n?e.right:e.bottom,l=n?e.width:e.height
;return r===i||a===s||r+o/2===i+l/2
}(x.animated&&x.toRect||e,s.animated&&s.toRect||n,a),A=a?"top":"left",I=z(s,"top","top")||z(x,"top","top"),_=I?I.scrollTop:void 0
;if(st!==s&&(v=n[A],kt=!1,xt=!T&&l.invertSwap||D),b=function(t,e,n,r,a,o,i,s){
var l=r?t.clientY:t.clientX,c=r?n.height:n.width,d=r?n.top:n.left,u=r?n.bottom:n.right,p=!1
;if(!i)if(s&&ct<c*a){
if(!kt&&(1===lt?l>d+c*o/2:l<u-c*o/2)&&(kt=!0),kt)p=!0;else if(1===lt?l<d+ct:l>u-ct)return-lt
}else if(l>d+c*(1-a)/2&&l<u-c*(1-a)/2)return function(t){return G(x)<G(t)?1:-1
}(e);return(p=p||i)&&(l<d+c*o/2||l>u-c*o/2)?l>d+c/2?1:-1:0
}(t,s,n,a,T?1:l.swapThreshold,null==l.invertedSwapThreshold?l.swapThreshold:l.invertedSwapThreshold,xt,st===s),
0!==b){var N=G(x);do{N-=b,w=S.children[N]
}while(w&&("none"===F(w,"display")||w===C))}if(0===b||w===s)return K(!1)
;st=s,lt=b;var B=s.nextElementSibling,R=!1,$=Ut(E,o,x,e,s,n,t,R=1===b)
;if(!1!==$)return 1!==$&&-1!==$||(R=1===$),
Ct=!0,setTimeout(Gt,30),Y(),R&&!B?o.appendChild(x):s.parentNode.insertBefore(x,R?B:s),
I&&V(I,0,_-I.scrollTop),S=x.parentNode,void 0===v||xt||(ct=Math.abs(v-H(s)[A])),
J(),K(!0)}if(o.contains(x))return K(!1)}return!1}function X(l,c){gt(l,m,i({
evt:t,isOwner:u,axis:a?"vertical":"horizontal",revert:r,dragRect:e,targetRect:n,
canSort:p,fromSortable:f,target:s,completed:K,onMove:function(n,r){
return Ut(E,o,x,e,n,H(n),t,r)},changed:J},c))}function Y(){
X("dragOverAnimationCapture"),
m.captureAnimationState(),m!==f&&f.captureAnimationState()}function K(e){
return X("dragOverCompleted",{insertion:e
}),e&&(u?d._hideClone():d._showClone(m),
m!==f&&(j(x,O?O.options.ghostClass:d.options.ghostClass,!1),
j(x,l.ghostClass,!0)),
O!==m&&m!==zt.active?O=m:m===zt.active&&O&&(O=null),f===m&&(m._ignoreWhileAnimating=s),
m.animateAll(function(){
X("dragOverAnimationComplete"),m._ignoreWhileAnimating=null
}),m!==f&&(f.animateAll(),
f._ignoreWhileAnimating=null)),(s===x&&!x.animated||s===o&&!s.animated)&&(st=null),
l.dragoverBubble||t.rootEl||s===document||(x.parentNode[ut]._isOutsideThisEl(t.target),
!e&&$t(t)),!l.dragoverBubble&&t.stopPropagation&&t.stopPropagation(),h=!0}
function J(){P=G(x),q=G(x,l.draggable),yt({sortable:m,name:"change",toEl:o,
newIndex:P,newDraggableIndex:q,originalEvent:t})}},_ignoreWhileAnimating:null,
_offMoveEvents:function(){
b(document,"mousemove",this._onTouchMove),b(document,"touchmove",this._onTouchMove),
b(document,"pointermove",this._onTouchMove),
b(document,"dragover",$t),b(document,"mousemove",$t),b(document,"touchmove",$t)
},_offUpEvents:function(){var t=this.el.ownerDocument
;b(t,"mouseup",this._onDrop),
b(t,"touchend",this._onDrop),b(t,"pointerup",this._onDrop),
b(t,"pointercancel",this._onDrop),
b(t,"touchcancel",this._onDrop),b(document,"selectstart",this)},
_onDrop:function(t){var e=this.el,n=this.options
;P=G(x),q=G(x,n.draggable),gt("drop",this,{evt:t
}),S=x&&x.parentNode,P=G(x),q=G(x,n.draggable),
zt.eventCanceled||(bt=!1,xt=!1,kt=!1,
clearInterval(this._loopId),clearTimeout(this._dragStartTimer),Kt(this.cloneId),
Kt(this._dragStartId),
this.nativeDraggable&&(b(document,"drop",this),b(e,"dragstart",this._onDragStart)),
this._offMoveEvents(),
this._offUpEvents(),f&&F(document.body,"user-select",""),F(x,"transform",""),
t&&(it&&(t.cancelable&&t.preventDefault(),
!n.dropBubble&&t.stopPropagation()),C&&C.parentNode&&C.parentNode.removeChild(C),
(E===S||O&&"clone"!==O.lastPutMode)&&T&&T.parentNode&&T.parentNode.removeChild(T),
x&&(this.nativeDraggable&&b(x,"dragend",this),
Wt(x),x.style["will-change"]="",it&&!bt&&j(x,O?O.options.ghostClass:this.options.ghostClass,!1),
j(x,this.options.chosenClass,!1),yt({sortable:this,name:"unchoose",toEl:S,
newIndex:null,newDraggableIndex:null,originalEvent:t}),E!==S?(P>=0&&(yt({
rootEl:S,name:"add",toEl:S,fromEl:E,originalEvent:t}),yt({sortable:this,
name:"remove",toEl:S,originalEvent:t}),yt({rootEl:S,name:"sort",toEl:S,fromEl:E,
originalEvent:t}),yt({sortable:this,name:"sort",toEl:S,originalEvent:t
})),O&&O.save()):P!==I&&P>=0&&(yt({sortable:this,name:"update",toEl:S,
originalEvent:t}),yt({sortable:this,name:"sort",toEl:S,originalEvent:t
})),zt.active&&(null!=P&&-1!==P||(P=I,q=_),yt({sortable:this,name:"end",toEl:S,
originalEvent:t}),this.save())))),this._nulling()},_nulling:function(){
gt("nulling",this),
E=x=S=C=L=T=D=A=tt=et=it=P=q=I=_=st=lt=O=M=zt.dragged=zt.ghost=zt.clone=zt.active=null
;var t=this.el;Et.forEach(function(e){t.contains(e)&&(e.checked=!0)
}),Et.length=nt=rt=0},handleEvent:function(t){switch(t.type){case"drop":
case"dragend":this._onDrop(t);break;case"dragenter":case"dragover":
x&&(this._onDragOver(t),function(t){
t.dataTransfer&&(t.dataTransfer.dropEffect="move"),
t.cancelable&&t.preventDefault()}(t));break;case"selectstart":t.preventDefault()
}},toArray:function(){
for(var t,e=[],n=this.el.children,r=0,a=n.length,o=this.options;r<a;r++)k(t=n[r],o.draggable,this.el,!1)&&e.push(t.getAttribute(o.dataIdAttr)||Xt(t))
;return e},sort:function(t,e){var n={},r=this.el
;this.toArray().forEach(function(t,e){var a=r.children[e]
;k(a,this.options.draggable,r,!1)&&(n[t]=a)
},this),e&&this.captureAnimationState(),t.forEach(function(t){
n[t]&&(r.removeChild(n[t]),r.appendChild(n[t]))}),e&&this.animateAll()},
save:function(){var t=this.options.store;t&&t.set&&t.set(this)},
closest:function(t,e){return k(t,e||this.options.draggable,this.el,!1)},
option:function(t,e){var n=this.options;if(void 0===e)return n[t]
;var r=mt.modifyOption(this,t,e);n[t]=void 0!==r?r:e,"group"===t&&_t(n)},
destroy:function(){gt("destroy",this);var t=this.el
;t[ut]=null,b(t,"mousedown",this._onTapStart),
b(t,"touchstart",this._onTapStart),
b(t,"pointerdown",this._onTapStart),this.nativeDraggable&&(b(t,"dragover",this),
b(t,"dragenter",this)),
[].forEach.call(t.querySelectorAll("[draggable]"),function(t){
t.removeAttribute("draggable")
}),this._onDrop(),this._disableDelayedDragEvents(),
wt.splice(wt.indexOf(this.el),1),this.el=t=null},_hideClone:function(){if(!A){
if(gt("hideClone",this),zt.eventCanceled)return
;F(T,"display","none"),this.options.removeCloneOnHide&&T.parentNode&&T.parentNode.removeChild(T),
A=!0}},_showClone:function(t){if("clone"===t.lastPutMode){if(A){
if(gt("showClone",this),zt.eventCanceled)return
;x.parentNode!=E||this.options.group.revertClone?L?E.insertBefore(T,L):E.appendChild(T):E.insertBefore(T,x),
this.options.group.revertClone&&this.animate(x,T),F(T,"display",""),A=!1}
}else this._hideClone()}},Lt&&y(document,"touchmove",function(t){
(zt.active||bt)&&t.cancelable&&t.preventDefault()}),zt.utils={on:y,off:b,css:F,
find:R,is:function(t,e){return!!k(t,e,t,!1)},extend:function(t,e){
if(t&&e)for(var n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t},throttle:J,
closest:k,toggleClass:j,clone:Q,index:G,nextTick:Yt,cancelNextTick:Kt,
detectDirection:Pt,getChild:U,expando:ut},zt.get=function(t){return t[ut]
},zt.mount=function(){
for(var t=arguments.length,e=Array(t),n=0;n<t;n++)e[n]=arguments[n]
;e[0].constructor===Array&&(e=e[0]),e.forEach(function(t){
if(!t.prototype||!t.prototype.constructor)throw"Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(t))
;t.utils&&(zt.utils=i(i({},zt.utils),t.utils)),mt.mount(t)})
},zt.create=function(t,e){return new zt(t,e)},zt.version="1.15.7"
;var Jt,Vt=[],Qt=!1;function Zt(){Vt.forEach(function(t){clearInterval(t.pid)}),
Vt=[]}function te(){clearInterval(Rt)}var ee=J(function(t,e,n,r){if(e.scroll){
var a,o=(t.touches?t.touches[0]:t).clientX,i=(t.touches?t.touches[0]:t).clientY,s=e.scrollSensitivity,l=e.scrollSpeed,c=$(),d=!1
;Nt!==n&&(Nt=n,Zt(),Ot=e.scroll,a=e.scrollFn,!0===Ot&&(Ot=Y(n,!0)));var u=0,p=Ot
;do{
var f=p,m=H(f),h=m.top,g=m.bottom,y=m.left,b=m.right,v=m.width,w=m.height,k=void 0,x=void 0,S=f.scrollWidth,C=f.scrollHeight,E=F(f),L=f.scrollLeft,D=f.scrollTop
;f===c?(k=v<S&&("auto"===E.overflowX||"scroll"===E.overflowX||"visible"===E.overflowX),
x=w<C&&("auto"===E.overflowY||"scroll"===E.overflowY||"visible"===E.overflowY)):(k=v<S&&("auto"===E.overflowX||"scroll"===E.overflowX),
x=w<C&&("auto"===E.overflowY||"scroll"===E.overflowY))
;var T=k&&(Math.abs(b-o)<=s&&L+v<S)-(Math.abs(y-o)<=s&&!!L),A=x&&(Math.abs(g-i)<=s&&D+w<C)-(Math.abs(h-i)<=s&&!!D)
;if(!Vt[u])for(var I=0;I<=u;I++)Vt[I]||(Vt[I]={})
;Vt[u].vx==T&&Vt[u].vy==A&&Vt[u].el===f||(Vt[u].el=f,
Vt[u].vx=T,Vt[u].vy=A,clearInterval(Vt[u].pid),
0==T&&0==A||(d=!0,Vt[u].pid=setInterval(function(){
r&&0===this.layer&&zt.active._onTouchMove(Bt)
;var e=Vt[this.layer].vy?Vt[this.layer].vy*l:0,n=Vt[this.layer].vx?Vt[this.layer].vx*l:0
;"function"==typeof a&&"continue"!==a.call(zt.dragged.parentNode[ut],n,e,t,Bt,Vt[this.layer].el)||V(Vt[this.layer].el,n,e)
}.bind({layer:u}),24))),u++}while(e.bubbleScroll&&p!==c&&(p=Y(p,!1)));Qt=d}
},30),ne=function(t){
var e=t.originalEvent,n=t.putSortable,r=t.dragEl,a=t.activeSortable,o=t.dispatchSortableEvent,i=t.hideGhostForTarget,s=t.unhideGhostForTarget
;if(e){var l=n||a;i()
;var c=e.changedTouches&&e.changedTouches.length?e.changedTouches[0]:e,d=document.elementFromPoint(c.clientX,c.clientY)
;s(),l&&!l.el.contains(d)&&(o("spill"),this.onSpill({dragEl:r,putSortable:n}))}}
;function re(){}function ae(){}function oe(...t){console.warn("[NST]",...t)}
function ie(...t){console.error("[NST]",...t)}function se(t,e){const n=Jt;Jt=t
;const r=e=>ie(`Feature "${t}" failed`,e);try{const t=e()
;void 0!==t&&Promise.resolve(t).catch(r)}catch(a){r(a)}finally{Jt=n}}
function le(t){const e=Jt;return void 0===e?t:n=>se(e,()=>t(n))}
function ce(t,e){return le(e=>t(e))}function de(t,e,n=document){
const r=ce(t),a=n.querySelector(e);if(a)return r(a),()=>{}
;const o=new MutationObserver(t=>{for(const a of t)for(const t of a.addedNodes){
if(!(t instanceof Element&&n.contains(t)))continue
;const a=t.matches(e)?t:t.querySelector(e);if(a)return o.disconnect(),void r(a)}
});return o.observe(n,{childList:!0,subtree:!0}),()=>o.disconnect()}
function ue(t,e,n=document,r="subtree",a){const o=ce(t),i="children"!==r
;let s=!0;function l(t){for(const e of t){if(!s)return
;(i?n.contains(e):e.parentNode===n)&&o(e)}}const c=new MutationObserver(t=>{
const n=new Set;for(const a of t){if("updates"===r){
const t=(a.target instanceof Element?a.target:a.target.parentElement)?.closest(e)
;t&&n.add(t)}
for(const t of a.addedNodes)t instanceof Element&&(t.matches(e)&&n.add(t),
i&&t.querySelectorAll(e).forEach(t=>n.add(t)))}l(n)
}),d=i?n.querySelectorAll(e):Array.from(n.children).filter(t=>t.matches(e))
;return c.observe(n,{childList:!0,subtree:i,characterData:"updates"===r,
attributeFilter:a}),l(d),()=>{s=!1,c.disconnect()}}function pe(t,e){let n
;return()=>{n?.(),n=fe(t,e)}}function fe(t,e){let n,r=null;const a=le(()=>{
r?.isConnected||(n?.(),n=void 0,r=document.querySelector(t),r&&(n=e(r)))
}),o=new MutationObserver(a);return o.observe(document,{childList:!0,subtree:!0
}),a(void 0),()=>{o.disconnect(),n?.(),n=void 0}}function me(t,e={}){
const n=document.createElement(t)
;for(const[r,a]of Object.entries(e))"classList"===r&&"string"==typeof a?a.split(" ").forEach(t=>t&&n.classList.add(t)):"style"===r&&"string"==typeof a?n.setAttribute("style",a):r.startsWith("on")&&"function"==typeof a?n.addEventListener(r.slice(2),a):r in n&&Reflect.get(n,r)!==a?Reflect.set(n,r,a):r in n||n.setAttribute(r,a+"")
;return n}function he(t={}){return me("a",t)}function ge(t={}){
return me("button",t)}function ye(t={}){return me("div",t)}function be(t={}){
return me("input",t)}function ve(t={}){return me("label",t)}function we(t={}){
return me("li",t)}function ke(t={}){return me("p",t)}function xe(t={}){
return me("span",t)}function Se(t,e,n="direct"){
const r="native"===n?Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set:void 0
;r?r.call(t,e):t.value=e,t.dispatchEvent(new Event("input",{bubbles:!0
})),t.select()}re.prototype={startIndex:null,dragStart:function(t){
var e=t.oldDraggableIndex;this.startIndex=e},onSpill:function(t){
var e=t.dragEl,n=t.putSortable
;this.sortable.captureAnimationState(),n&&n.captureAnimationState()
;var r=U(this.sortable.el,this.startIndex,this.options)
;r?this.sortable.el.insertBefore(e,r):this.sortable.el.appendChild(e),
this.sortable.animateAll(),n&&n.animateAll()},drop:ne},a(re,{
pluginName:"revertOnSpill"}),ae.prototype={onSpill:function(t){
var e=t.dragEl,n=t.putSortable||this.sortable
;n.captureAnimationState(),e.parentNode&&e.parentNode.removeChild(e),
n.animateAll()},drop:ne},a(ae,{pluginName:"removeOnSpill"
}),zt.mount(new function(){function t(){for(var t in this.defaults={scroll:!0,
forceAutoScrollFallback:!1,scrollSensitivity:30,scrollSpeed:10,bubbleScroll:!0},
this)"_"===t.charAt(0)&&"function"==typeof this[t]&&(this[t]=this[t].bind(this))
}return t.prototype={dragStarted:function(t){var e=t.originalEvent
;this.sortable.nativeDraggable?y(document,"dragover",this._handleAutoScroll):this.options.supportPointer?y(document,"pointermove",this._handleFallbackAutoScroll):e.touches?y(document,"touchmove",this._handleFallbackAutoScroll):y(document,"mousemove",this._handleFallbackAutoScroll)
},dragOverCompleted:function(t){var e=t.originalEvent
;this.options.dragOverBubble||e.rootEl||this._handleAutoScroll(e)},
drop:function(){
this.sortable.nativeDraggable?b(document,"dragover",this._handleAutoScroll):(b(document,"pointermove",this._handleFallbackAutoScroll),
b(document,"touchmove",this._handleFallbackAutoScroll),
b(document,"mousemove",this._handleFallbackAutoScroll)),
te(),Zt(),clearTimeout(c),c=void 0},nulling:function(){
Bt=Nt=Ot=Qt=Rt=jt=Ft=null,Vt.length=0},_handleFallbackAutoScroll:function(t){
this._handleAutoScroll(t,!0)},_handleAutoScroll:function(t,e){
var n=this,r=(t.touches?t.touches[0]:t).clientX,a=(t.touches?t.touches[0]:t).clientY,o=document.elementFromPoint(r,a)
;if(Bt=t,e||this.options.forceAutoScrollFallback||u||d||f){
ee(t,this.options,o,e);var i=Y(o,!0)
;!Qt||Rt&&r===jt&&a===Ft||(Rt&&te(),Rt=setInterval(function(){
var o=Y(document.elementFromPoint(r,a),!0);o!==i&&(i=o,Zt()),ee(t,n.options,o,e)
},10),jt=r,Ft=a)}else{
if(!this.options.bubbleScroll||Y(o,!0)===$())return void Zt()
;ee(t,this.options,Y(o,!1),!1)}}},a(t,{pluginName:"scroll",
initializeByDefault:!0})}),zt.mount(ae,re)
;var Ce,Ee=["leave","mug","hospitalize"],Le={outcome:Ee,easyoutcome:Ee,
easyweapon:["primary","secondary","melee"]},De={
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
quickjailFolded:["quickjail","folded"],refilllinks:["refillreminder","links"],
hidecityitems:["cityfind","hideItems"],cityfindsFolded:["cityfind","folded"],
armfarmor:["armoryfilter","armor"],armfweapons:["armoryfilter","weapons"],
armfbonuses:["armoryfilter","bonuses"],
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
travelfilter:["searchfilter","travel"]},Te={easyfight:{weapon:"primary",temp:!1,
outcome:"leave"},fighterino:{weapon:{primary:0,secondary:1,melee:2},
outcome:"leave",hold:!1,temp:!1,assaperk:!1,executeperk:!1,reloadone:!1,
reloadtwo:!1,folded:!1},quickitem:{items:{},folded:!1},quickfaction:{items:{},
folded:!1},quickjail:{bail:!1,bust:!1,score:21e3,folded:!1},refillreminder:{
links:!0},cityfind:{hideItems:!0,folded:!1},armoryfilter:{armor:"",weapons:"",
bonuses:"",folded:!1},auctionfilter:{armor:"",weapon:"",bonus:"",folded:!1},
crackingeasy:{nerve:"",folded:!1},gymspecial:{one:"elites",two:"frontline",
oneSelected:"elites",twoSelected:"frontline",folded:!1},statspies:{compare:[],
folded:!1},pointsmuglight:{threshold:4e6},searchfilter:{online:!1,idle:!1,
offline:!1,hospital:!1,jail:!1,travel:!1,folded:!1}};function Ae(t){const e={}
;for(const[n,[r,a]]of Object.entries(De))Object.hasOwn(t,n)&&null!=t[n]&&((e[r]??={})[a]=t[n])
;return e}function Ie(t){const e={...t},n=Ae(e)
;for(const r of Object.keys(De))delete e[r]
;for(const[r,a]of Object.entries(t.script??{})){
if(!a||"boolean"!=typeof a.enabled)throw Error("Invalid script preference")
;"__proto__"!==r&&(n[r]={...n[r],enabled:a.enabled})}
return Object.keys(n).length&&(e.script=n),e}function Pe(){
return"undefined"!=typeof PDA_storage||"flutter_inappwebview"in window||"flutter"in window
}var _e="nstdata",qe={},Me={},Oe=Promise.resolve(),Ne=[];function je(t){
if(!t||"object"!=typeof t||Array.isArray(t))throw Error("Invalid settings")
;for(const e of["apikey","tsapikey"])if(e in t&&"string"!=typeof t[e])throw Error("Invalid credential")
;for(const e of["script","userdata","quickitems","quickfaction"])if(e in t&&(!t[e]||"object"!=typeof t[e]||Array.isArray(t[e])))throw Error("Invalid settings section")
;return t}function Fe(t){const{apikey:e,tsapikey:n,...r}=je(t)
;return JSON.stringify({version:2,preferences:r,credentials:{apikey:e,tsapikey:n
}})}function Be(t){if(null===t)return{}
;const{version:e,preferences:n,credentials:r}=JSON.parse(t)
;if(1!==e&&2!==e)throw Error("Unsupported settings version");const a=je({
...je(n),...je(r)});if(1===e)return Ie(a)
;for(const i of Object.values(a.script??{}))if(!i||"object"!=typeof i||Array.isArray(i)||"enabled"in i&&"boolean"!=typeof i.enabled)throw Error("Invalid script preference")
;const o=a.script?.auctionfilter;return o&&(Reflect.deleteProperty(o,"weapons"),
Reflect.deleteProperty(o,"bonuses")),a}function Re(t){
qe=t,Me=Ne.reduce((t,e)=>e(t),qe)}function $e(t){
return!t||0===Object.keys(t).length}function He(t){const e=void 0===t?Me:Me[t]
;return e&&"object"==typeof e?structuredClone(e):e}function ze(t,e=!1){
return Me.script?.[t]?.enabled??e}function Ue(t){return structuredClone({
...Te[t],...Me.script?.[t]})}function We(t,e){const n={...Me.script?.[t]
},r=Te[t],a=n[e]??r[e];return a&&"object"==typeof a?structuredClone(a):a}
function Ge(t,e){return We(t,e)}function Xe(t,e){return Ve({script:{[t]:e}})}
function Ye(t){const[e,n]=De[t];return We(e,n)}function Ke(t,e){const[n,r]=De[t]
;return Ve({script:{[n]:{[r]:e}}})}function Je(t){Ne.push(t),Me=t(Me)
;const e=Oe.then(async()=>{try{const e=Be(await Ce.read()),n=t(e),r=Fe(n)
;return r!==Fe(e)&&await Ce.write(r),qe=n,!0}catch{
return ie("Failed to save NST settings"),!1}finally{Ne.shift(),Re(qe)}})
;return Oe=e.then(()=>{}),e}function Ve(t){const e=structuredClone(t)
;return Je(t=>{if(!e.script)return{...t,...e}
;const n=Object.fromEntries(Object.entries(e.script).map(([e,n])=>[e,{
...t.script?.[e],...n}])),r={...t.script,...n};return{...t,...e,script:r}})}
function Qe(t){return t.length>1?t.sort().join(", "):t[0]||""}
var Ze="Quick Items",tn=un(Ze),en="quickitem",nn="Quick Faction",rn=un(nn),an="quickfaction",on=["cooldowns","networth","notifications","perks","personalstats","profile","refills","timestamp","travel"],sn={
company:Qe(["employees"]),torn:Qe(["items"]),user:Qe([...on,"icons"])}
;function ln(t){
return t.replace(/[ ]*Blood Bag[ :]*/g,"").replace(/[ ]*Bottle of[ :]*/g,"").replace(/[ ]*First Aid[ :]*/g,"").replace(/[ ]*Can of[ :]*/g,"").replace(/[ ]*Grenade[ :]*/g,"").replace(/[ ]*Lawyer's Business Card[ :]*/g,"LBC").replace(/[ ]*Feathery Hotel Coupon[ :]*/g,"FHC").trim()
}function cn(t){return+(t+"").replace(/[^\d]/g,"")||0}function dn(t){
return Math.round(+t).toLocaleString("en-US")}function un(t){
return t.toLowerCase().replace(/ /g,"-")}function pn(t){return t.toString(16)}
function fn(t){const e=Math.floor(t/3600),n=Math.floor(t%3600/60),r=t%60
;return[e>0?e+"h":"",n>0?n+"m":"",r>0?r+"s":""].filter(Boolean).join(" ").trim()
}function mn(t){const e=t.match(/(?<=>)[\w\s-]+(?=<)/)?.[0]??"FAIL"
;if("Imperceptible"===e){
const n=t.match(/\+?([0-9]+(?:\.[0-9]+)?)\s+increased stealth/i)?.[1]
;return n?"+"+n+" Stealth":e}const n=t.match(/\d+(?=(%| turns))/)?.[0]??"XX",r={
Impregnable:"melee",Impenetrable:"guns",Insurmountable:"dune",
Invulnerable:"delta",Imperviable:"life",Immutable:"def",Irrepressible:"dex",
Impassable:"EOD"}[e]??e;return`${n}${/disarm|disable/i.test(e)?"T":"%"} ${r}`}
function hn(...t){const e=ye({classList:"nst-box-item"});return e.append(...t),e
}function gn(t){return function({elem:t,title:e,label:n=e,key:r,cback:a},o){
const i=Ye(r),s=be({id:"nst-"+un(e),type:o,classList:"nst-input",placeholder:n,
"aria-label":n,value:"number"===o?+(i??0):(i??"")+""})
;"number"===o&&(s.min="0"),s.addEventListener("input",()=>{
const t=Ye(r),e="number"===o?cn(s.value):s.value.trim()
;e!==("number"===o?+(t??0):(t??"")+"")&&(Ke(r,e),a?.())});const l=hn(s)
;return t.append(l),l}(t,"number")}function yn(t,e,n,r,a){const o=be({...t,
type:"checkbox",checked:r})
;return o.classList.add("nst-choice"),o.addEventListener("change",t=>a(o.checked,t)),
hn(o,ve({textContent:e,htmlFor:o.id,title:n}))}
function bn({key:t,...e},n,r,a=!1){return yn(e,n,r,ze(t,a),(e,r)=>{
const o=r.currentTarget;(function(t,e){return Ve({script:{[t]:{enabled:e}}})
})(t,e).then(e=>{
e||(o.checked=ze(t,a),o.dispatchEvent(new Event("nst-save-failed",{bubbles:!0
})),alert(`NST could not save the change to ${n}. Please try again.`))})})}
function vn({key:t,...e},n,r="",a){return yn(e,n,r,!!Ye(t),(e,n)=>{
!!Ye(t)!==e&&(Ke(t,e),a?.(n))})}
function wn({key:t,name:e,id:n,value:r,label:a=r}){const o=be({id:n,
type:"radio",classList:"nst-choice",name:e,value:r,checked:Ye(t)===r})
;return o.addEventListener("change",()=>{o.checked&&Ke(t,r)}),hn(o,ve({
textContent:a,htmlFor:n}))}function kn(t){
const{elem:e,key:n,id:r,label:a,options:o,optionLabels:i={},cback:s}=t,l=Ye(n)??"",c=ve({
htmlFor:r,textContent:a,classList:"nst-select-label"}),d=me("select",{id:r,
classList:"nst-input"}),u=[...new Set(o)].sort((t,e)=>t.localeCompare(e))
;for(const f of["",...u.filter(Boolean)]){
const t=document.createElement("option")
;t.value=f,t.textContent=Object.hasOwn(i,f)?i[f]:f||"All",d.appendChild(t)}
d.value=u.includes(l)?l:"",d.addEventListener("change",()=>{Ke(n,d.value),s()})
;const p=hn(c,d);return e.appendChild(p),p}
var xn=["Motorcycle Helmet","Welding Helmet","Leather","Combat","Assault","Riot","Dune","Delta","Sentinel","Vanguard","Marauder","EOD","Spectre"],Sn=["Hammer","Baseball Bat","Crowbar","Knuckle Dusters","Pen Knife","Kitchen Knife","Dagger","Axe","Scimitar","Chainsaw","Samurai Sword","Glock 17","Raven MP25","Ruger 57","Beretta M9","USP","Beretta 92FS","Fiveseven","Magnum","Desert Eagle","Dual 92G Berettas","Sawed-Off Shotgun","Benelli M1 Tactical","MP5 Navy","P90","AK-47","M4A1 Colt Carbine","Benelli M4 Super","M16 A2 Rifle","Steyr AUG","M249 SAW","Minigun","Snow Cannon","Neutrilux 2000","Springfield 1911","Egg Propelled Launcher","9mm Uzi","RPG Launcher","Leather Bullwhip","Ninja Claws","Yasukuni Sword","Rusty Sword","Wand of Destruction","Butterfly Knife","XM8 Rifle","Taser","Cobra Derringer","S&W Revolver","Claymore Sword","Crossbow","Enfield SA-80","Jackhammer","Swiss Army Knife","Mag 7","Spear","Vektor CR-21","Flare Gun","Heckler & Koch SL8","SIG 550","BT MP9","Chain Whip","Wooden Nunchaku","Kama","Kodachi","Sai","Type 98 Anti Tank","Bushmaster Carbon 15","Taurus PT92","Blowgun","Bo Staff","Katana","Qsz-92","SKS Carbine","Twin Tiger Hooks","Wushu Double Axes","Ithaca 37","Lorcin 380","S&W M29","Flamethrower","Dual Axes","Dual Hammers","Dual Scimitars","Dual Samurai Swords","Pair of High Heels","Fine Chisel","Ivory Walking Cane","Gold Plated AK-47","Handbag","Pink Mac-10","Macana","Slingshot","Metal Nunchaku","Flail","SIG 552","ArmaLite M-15A4","Guandao","Lead Pipe","Ice Pick","Cricket Bat","Frying Pan","Pillow","MP5k","AK74U","Skorpion","TMP","Thompson","MP 40","Luger","Blunderbuss","Blood Spattered Sickle","Dual TMPs","Dual Bushmasters","Dual MP5s","Dual P90s","Dual Uzis","Golden Broomstick","Devil's Pitchfork","Pair of Ice Skates","Diamond Icicle","Tavor TAR-21","Harpoon","Diamond Bladed Knife","Naval Cutlass","Petrified Humerus","Plastic Sword","Penelope","Duke's Hammer","Nock Gun","Beretta Pico","Riding Crop","Rheinmetall MG 3","Homemade Pocket Shotgun","Madball","Tranquilizer Gun","Bolt Gun","Scalpel","Sledgehammer","Bug Swatter","Prototype","Bread Knife","Poison Umbrella","Millwall Brick","SMAW Launcher","China Lake","Milkor MGL","PKM","Negev NG-5","Stoner 96","Meat Hook","Cleaver","Crystalline Falcata","Golf Club","Bone Saw","Cattle Prod","Ban Hammer","Nightstick"],Cn=["Blindfire","Burn","Demoralized","Emasculate","Freeze","Hazardous","Laceration","Poisoned","Severe Burning","Shock","Sleep","Smash","Spray","Storage","Toxin","Achilles","Assassinate","Backstab","Berserk","Bleed","Blindside","Bloodlust","Comeback","Conserve","Cripple","Crusher","Cupid","Deadeye","Deadly","Disarm","Double-edged","Double Tap","Empower","Eviscerate","Execute","Expose","Finale","Focus","Frenzy","Fury","Grace","Home Run","Irradiate","Motivation","Paralyze","Parry","Penetrate","Plunder","Powerful","Proficience","Puncture","Quicken","Rage","Revitalize","Roshambo","Slow","Smurf","Specialist","Stricken","Stun","Suppress","Sure Shot","Throttle","Warlord","Weaken","Wind-up","Wither"]
;function En(t,e){const n=ye({classList:"nst-filters"});return kn({elem:n,
key:t+"weapons",id:`nst-${t}-weapons`,label:"Weapon",options:Sn,cback:e}),kn({
elem:n,key:t+"bonuses",id:`nst-${t}-bonuses`,label:"Bonus",options:Cn,cback:e}),
n}function Ln(t){return t.toLowerCase().replace(/\s+/g,"")}
var Dn=[...xn,"Other"];function Tn(t,e,n){kn({elem:t,key:e+"armor",
id:`nst-${e}-armor`,label:"Armor Set / Item",options:"aucf"===e?Dn:xn,cback:n})}
var An="M3 5h18l-7 8v6l-4 2v-8Z",In="m3 7 9-5 9 5v10l-9 5-9-5Zm0 0 9 5 9-5m-9 5v10M8 4l9 5",Pn={
armoryfilterFolded:An,auctionfilterFolded:An,filtersFolded:An,
quickitemsFolded:In,quickfactionFolded:In,
quickjailFolded:"M3 4h18M3 20h18M6 4v16M12 4v16M18 4v16",
cityfindsFolded:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
statspiesFolded:"M4 3v17h17M9 16v-5m5 5V5m5 11V8",
fighterinoFolded:"M12 21a9 9 0 1 0 0-18 9 9 0 1 0 0 18ZM12 1v6m0 10v6M1 12h6m10 0h6",
specialgymFolded:"M2 12h20M4 8v8m4-11v14m8-14v14m4-11v8",
easycrackingFolded:"M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0m-4 8v2"}
;function _n(t,e){
const n=document.createElementNS("http://www.w3.org/2000/svg","svg")
;n.setAttribute("class",e),
n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true")
;const r=document.createElementNS(n.namespaceURI,"path")
;return r.setAttribute("d",t),n.appendChild(r),n}function qn(t,e,n){
const r="nst-"+un(e),a=document.querySelector(`[data-nst-fold="${t}"]`)
;if(a)return a;const o=ye({classList:"nst-box"}),i=ye({id:"nst-panel-"+t,
classList:"nst-box-content"}),s=ge({type:"button",classList:"nst-box-header",
"aria-controls":i.id}),l=ye({id:r,classList:"nst-box-row","data-nst-fold":t})
;function c(t){
i.classList.toggle("nst-hidden",t),s.setAttribute("aria-expanded",!t+"")}
return c(Ye(t)??!1),s.addEventListener("click",()=>{
const e=!i.classList.contains("nst-hidden");c(e),Ke(t,e)
}),s.append(_n(Pn[t],"nst-box-icon"),xe({classList:"nst-box-title",textContent:e
}),_n("M6 9l6 6 6-6","nst-arrow")),
i.appendChild(l),o.append(s,i),n.insertAdjacentElement("beforebegin",o),l}
var Mn={weapons:'[id*="tab=armoury&sub=weapons"]',
armor:'[id*="tab=armoury&sub=armour"]',itemList:"ul.item-list",
itemName:"div.name",bonusIcon:"ul.bonuses li.bonus i"},On={
crackmitm:"crimesData",fightmitm:"attackData",minimitm:"UserMiniProfile",
equipnoconfirm:"actionForm",cityitems:"mapData",gyminfomitm:"getInitialGymInfo",
gymtrainmitm:"train",rrmitm:"russianRouletteData"},Nn={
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
secondary:"#weapon_second",melee:"#weapon_melee",temp:"#weapon_temp",...On},jn={
weapons:`${Mn.weapons} ${Mn.itemList}`,armor:`${Mn.armor} ${Mn.itemList}`
},Fn=[Mn.weapons,Mn.armor].join(", "),Bn=Object.values(jn).join(", "),Rn=[{
key:"armoryfilter",name:"Armory filters",
description:"Filter faction weapons and armor by item and bonus.",
onpage:t.Faction,category:e.Faction,enabled:!1,readyStates:["interactive"],
run:pe(Nn.armoryfilter,function(t){
const e=qn("armoryfilterFolded","armory filter",t),n=ye({
classList:"nst-box-column"});let r;function a(){const t=Ue("armoryfilter")
;return{weapons:{name:t.weapons.trim().toLowerCase(),bonus:Ln(t.bonuses)},
armour:{name:t.armor.trim().toLowerCase(),bonus:""}}}let o=a();function i(t){
const e=function(t){const e=t.closest(Fn)
;return e?e.matches(Mn.weapons)?"weapons":e.matches(Mn.armor)?"armour":null:null
}(t);if(!e)return;const n=o[e];!function(t,e,n,r){const a=t.parentElement
;if(!a)return;const o=function(t,e){
return!e||t.textContent.trim().toLowerCase().includes(e)
}(t,n),i="armour"===e||!r||Array.from(a.querySelectorAll(Mn.bonusIcon)).some(t=>t.classList.contains("bonus-attachment-"+r))
;a.classList.toggle("nst-hidden",!(o&&i))}(t,e,n.name,n.bonus)}function s(){
t.querySelectorAll(Bn).forEach(t=>{t.querySelectorAll(Mn.itemName).forEach(i)})}
function l(){o=a(),window.clearTimeout(r),r=window.setTimeout(s,250)}
const c=En("armf",l),d=ye({classList:"nst-filters nst-hidden"});function u(){
const e=!!t.querySelector(jn.armor)?.getClientRects().length
;c.classList.toggle("nst-hidden",e),d.classList.toggle("nst-hidden",!e)}
Tn(d,"armf",l),n.append(c,d),e.appendChild(n);const p=new MutationObserver(e=>{
const n=new Set;let r=!1;for(const a of e){const e=a.target
;if(!(e instanceof HTMLElement&&t.contains(e)))continue
;if("attributes"===a.type){e.matches(Fn)&&(r=!0);continue}
e.closest(Mn.itemList)||(r=!0);const o=e.closest(Mn.itemList+" > li");if(o){
const t=o.querySelector(Mn.itemName)
;t&&(t.contains(e)||e.closest("ul.bonuses")||[...a.addedNodes,...a.removedNodes].some(t=>t instanceof Element&&t.matches(Mn.itemName+", ul.bonuses")))&&n.add(t)
;continue}
for(const t of a.addedNodes)t instanceof HTMLElement&&(t.matches(Mn.itemName)&&n.add(t),
t.querySelectorAll(Mn.itemName).forEach(t=>n.add(t)))}
for(const a of n)t.contains(a)&&a.closest(Mn.itemList)&&i(a);r&&u()})
;return p.observe(t,{childList:!0,subtree:!0,
attributeFilter:["aria-hidden","style"]}),u(),s(),()=>{
p.disconnect(),window.clearTimeout(r),e.closest(".nst-box")?.remove()}})
}],$n="div.item-cont-wrap",Hn=[...Sn,...xn].map(t=>t.toLowerCase()),zn=new Set(Cn.map(Ln))
;function Un(){const{weapon:t,bonus:e,armor:n}=Ue("auctionfilter");return{
weapon:Sn.includes(t)?t.toLowerCase():"",bonus:Cn.includes(e)?Ln(e):"",
armor:Dn.includes(n)?n.toLowerCase():""}}function Wn(t,e){
const n=t=>e?e===t:zn.has(t)
;for(const r of t.querySelectorAll("div.item-bonuses :is(i, [title])")){
for(const e of r.classList)if(e.startsWith("bonus-attachment-")&&n(e.slice(17)))return!0
;const t=r.getAttribute("title")??""
;if(n(Ln(t.match(/>([^<]+)</)?.[1]??t)))return!0}return!1}function Gn(t){
const e=t.parentElement;if(!e)return
;const n=e.querySelector(":scope > .items-list-wrap"),r=e.querySelector(":scope > .pagination-wrap")
;n&&r&&n.previousElementSibling!==r&&n.before(r)}var Xn=[{key:"auctionfilter",
name:"Auction filters",
description:"Filter weapons and armor and move page controls above the results.",
onpage:t.Auction,category:e.Auction,enabled:!1,readyStates:["loading"],
run:pe(Nn.auctionfilter,function(t){let e=Un();const n=t=>function(t,e){
const n=t.querySelector("span.title");if(!n)return
;const r=(n.querySelector(".item-name")??n).textContent.trim().toLowerCase()
;let a
;a="other"===e.armor?!Hn.some(t=>r.includes(t))&&!Wn(t):e.armor?r.includes(e.armor):r.includes(e.weapon)&&(!e.bonus||Wn(t,e.bonus)),
t.parentElement?.classList.toggle("nst-hidden",!a)}(t,e),r=function(t,e){
const n=qn("auctionfilterFolded","auction filter",t),r=En("aucf",()=>{
const t=r.querySelector("#nst-aucf-armor")
;t.value&&(t.value="",Xe("auctionfilter",{armor:""})),e()
}),a=r.querySelectorAll("select");return Tn(r,"aucf",()=>{
Array.from(a).some(t=>t.value)&&(a.forEach(t=>{t.value=""}),Xe("auctionfilter",{
weapon:"",bonus:""})),e()}),n.appendChild(r),n}(t,()=>{
e=Un(),t.querySelectorAll($n).forEach(n)
}),a=ue(n,$n,t,"updates"),o=ue(Gn,".tabContainer > .tabContent > :is(.items-list-wrap, .pagination-wrap)",t)
;return()=>{a(),o(),r.closest(".nst-box")?.remove()}})}];function Yn(t){
return new URLSearchParams(window.location.search).get(t)}function Kn(){
return Yn("sid")||void 0}function Jn(){
return window.location.hash.replace(/^#\/(?:\w+=)?/,"")}var Vn={add:()=>({
closeSel:"li",mvSel:".info-wrap"}),manage:()=>({closeSel:'[class^="item"]',
mvSel:'[class^="rrp"]'})};function Qn(t,e,n=!1){if(!e)return
;const r=e.innerText.match(/[x\u00d7]\s*(\d[\d,]*)/i)?.[1]
;if(!r&&(n||!e.innerText.trim()))return
;const a=+(r?.replaceAll(",","")??1),o=""===t.max?1/0:+t.max,i=Math.min(a,o,n?1e4:1/0)
;Number.isSafeInteger(i)&&i>0&&Se(t,i+"",n?"native":"direct")}function Zn(){
document.addEventListener("dblclick",tr)}function tr(t){const e=t.target
;if(!(e instanceof HTMLInputElement)||e.disabled||e.readOnly)return
;const{classList:n}=e
;n.contains("buyAmountInput")?Qn(e,e.closest("div[class^=buyMenu]")?.querySelector("span[class^=amount]"),!0):n.contains("input-money")?function(t){
const e=Vn[Jn()]?.();if(!e)return;const{closeSel:n,mvSel:r}=e,a=t.closest(n)
;if(!a||a.classList.contains("disabled"))return
;if(!a.querySelector("img")?.src.match(/\d+/)?.[0])return
;const o=a.querySelector(r);if(!o)return
;const i=o.innerText.match(/\$\s*[\d,.]+/g),s=1===i?.length?i[0]:o.innerText.trim()
;if(!/^\$?\s*(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(s))return
;const l=+s.replace(/\D/g,"");Number.isSafeInteger(l)&&l>1&&Se(t,l-1+"")
}(e):n.contains("clear-all")?Qn(e,e.closest("li")?.querySelector("div.name-wrap")):n.contains("removeAmount")&&Qn(e,e.closest("div[class^=row]")?.querySelector("div[class^=desc]"))
}var er=[{key:"bazaarautoprice",name:"Bazaar prices and quantities",
description:"Double-click a price to undercut market value by $1, or a quantity to fill it.",
onpage:t.Bazaar,category:e.Bazaar,enabled:!1,readyStates:["interactive"],
run:()=>de(Zn,Nn.bazaarautoprice)}];function nr(t,e,n={}){const r={
"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8",
"X-Requested-With":"XMLHttpRequest",Origin:"https://www.torn.com",Accept:"*/*"
},a=t=>{try{return JSON.parse(t)}catch{return t}};function o(t){
const e=a(t.responseText)
;if(void 0!==t.status&&(t.status<200||t.status>=300)&&(!e||"object"!=typeof e||!("error"in e)))throw Error("HTTP "+t.status)
;return e}
const i="POST"===t,s=new URL(e,location.href).origin===location.origin,l=i?"string"==typeof n?n:new URLSearchParams(n).toString():void 0,c={
method:t,headers:r,credentials:"include",body:l};return new Promise((i,d)=>{
if(Pe())"GET"===t?PDA_httpGet(e).then(t=>i(o(t))).catch(d):PDA_httpPost(e,r,n).then(t=>i(o(t))).catch(d);else if(s)fetch(e,c).then(async t=>{
if(!t.ok)throw Error("HTTP "+t.status);const e=await t.text();i(a(e))
}).catch(d);else{const t={...c,url:e,data:l,onload:t=>{try{i(o(t))}catch(e){d(e)
}},onerror:d,ontimeout:d,onabort:d};GM.xmlHttpRequest(t)}})}var rr={
1:"Missing API key",2:"Invalid API key",
5:"Torn rate limit reached. Try again in a minute.",
8:"Torn has blocked this IP address",9:"Torn API unavailable",
10:"Key owner is in federal jail",11:"Key change cooldown",
12:"Torn could not read the key",13:"Key temporarily disabled",
14:"Daily API limit reached",
16:"Insufficient API permissions. Use a Limited key or enable the required selections.",
17:"Torn API temporarily unavailable",
18:"API key paused. Resume it in Torn settings."},ar=0;function or(t,e){
return oe(t),{ok:!1,error:t,code:e}}async function ir(t,e,n,r){
const a=r??(He("apikey")??"")+""
;if(16!==a.length)return or("Invalid API key length")
;if(void 0===r&&Date.now()<ar)return{ok:!1,
error:rr[5]??"Torn rate limit reached",code:5}
;if("id"in e&&!/^[1-9]\d*$/.test(e.id))return or("Invalid Torn player ID")
;const o=new URL("https://api.torn.com/v2/"+t);let i
;o.search=new URLSearchParams({...e,comment:"nst",key:a}).toString();try{
const t=new Promise((t,e)=>{i=setTimeout(()=>e(Error("Timeout")),2e4)
}),e=await Promise.race([nr("GET",o.href),t])
;if(!e||"object"!=typeof e||Array.isArray(e))return or("Invalid Torn API response")
;if("error"in e){const t=e.error
;if("number"!=typeof t?.code||!Number.isInteger(t.code)||"string"!=typeof t?.error)return or("Invalid Torn API response")
;const n=t.code;if(void 0===r&&a===He("apikey")+""){
if(2===n&&!(await function(t){return Je(e=>e.apikey===t?{...e,apikey:"",
userdata:{},mugperc:.05}:e)
}(a)))return or("Could not clear invalid Torn API key",n)
;5===n&&(ar=Date.now()+6e4)}return or(rr[n]??"Torn API error "+n,n)}const s=e
;return n(s)?{ok:!0,data:s}:or("Incomplete Torn API response")}catch{
return or("Torn API request failed. Please try again.")}finally{clearTimeout(i)}
}function sr({profile:t}){
return Number.isSafeInteger(t?.id)&&t.id>0&&(null===t.faction_id||Number.isSafeInteger(t.faction_id))&&"boolean"==typeof t.revivable&&[t.life?.current,t.life?.maximum,t.last_action?.timestamp].every(Number.isFinite)&&"string"==typeof t.status?.state&&(null===t.status.until||Number.isFinite(t.status.until))
}function lr(t){
return sr(t)&&Number.isFinite(t.timestamp)&&[t.cooldowns?.drug,t.networth?.total,t.personalstats?.networth?.total,t.notifications?.messages,t.notifications?.events,t.travel?.time_left].every(Number.isFinite)&&"string"==typeof t.travel?.destination&&"boolean"==typeof t.refills?.energy&&"boolean"==typeof t.refills.nerve&&[t.perks?.merit,t.perks?.job,t.perks?.faction,t.perks?.property,t.perks?.education,t.perks?.book].every(t=>Array.isArray(t)&&t.every(t=>"string"==typeof t))
}function cr(){const t=He("userdata");return t&&"profile"in t&&lr(t)?t:void 0}
function dr(t){return(t.perks.merit.filter(t=>/mug/i.test(t)).length/5+20)/400}
function ur({profile:t}){return"Hospital"===t.status.state?t.status.until??0:0}
var pr=t=>ir("user",{selections:on.join(","),cat:"networth"
},lr,t),fr=()=>ir("torn/items",{},t=>Array.isArray(t.items)&&t.items.every(t=>Number.isSafeInteger(t?.id)&&"string"==typeof t.name&&Number.isFinite(t.value?.market_price)))
;function mr(){return document.cookie.match(/(?:^|;)\s*rfc_v=([^;]*)/)?.[1]??""}
function hr(){return Pe()?window:unsafeWindow}function gr(){
const t=document?.body?.getAttribute("data-traveling"),e=document?.body?.getAttribute("data-abroad")
;return"false"===t&&"false"===e?"home":"true"===t&&"true"===e?"trav":"false"===t&&"true"===e?"abro":`${t}, ${e}`
}var yr,br,vr,wr,kr=[],xr=[],Sr=[];function Cr(t,e,n){
t.some(t=>t.handler===e&&t.stepId===n)||t.push({handler:e,stepId:n})}
function Er(t){const e=hr();if(!e.fetch.nstFetchPatched){const n=e.fetch
;e.fetch=async(...e)=>{let r=await n(...e);const a=e[0],o=function(t){
const[e]=t.split("#",1),n=e.indexOf("?")
;if(-1!==n)for(const[r,a]of new URLSearchParams(e.slice(n)))if(("step"===r||"sid"===r)&&a)return a
}("string"==typeof a?a:"url"in a?a.url:a+"")
;t&&o&&Object.values(On).includes(o)&&await t
;for(const{stepId:t,handler:n}of kr.slice())o===t&&(r=await n(r));return r
},e.fetch.nstFetchPatched=!0}}function Lr(t,e,n){
n?.aborted||(Er(),Cr(kr,t,e),n?.addEventListener("abort",()=>{
const n=kr.findIndex(n=>n.handler===t&&n.stepId===e);-1!==n&&kr.splice(n,1)},{
once:!0}))}var Dr=new Map,Tr=new Set,Ar=0,Ir=[],Pr=[],_r={};function qr(t){
if("coordinates"in t){const[e,n]=t.coordinates;return{
entryId:t.row_id.toString(36),itemId:t.item_id,name:t.title,
td:btoa([e,n,t.row_id,t.timestamp].map(t=>t.toString(36)).join("O")),x:e,y:n}}
return{entryId:t.id,itemId:parseInt(t.d,36),name:t.title,
td:btoa([t.c.x,t.c.y,t.id,t.ts].join("O")),x:parseInt(t.c.x,36),
y:parseInt(t.c.y,36)}}async function Mr(t){if(!Tr.has(t.entryId)){
Tr.add(t.entryId);try{if(!function(t){if(t&&"object"==typeof t){const e=t
;if("success"in e)return!0===e.success||"true"===e.success||1===e.success
;if("error"in e&&e.error)return!1}return""===t
}(await nr("POST","https://www.torn.com/city.php?rfcv="+mr(),{step:"uif",td:t.td
})))throw Error("Torn did not confirm item collection");Br(Pr=Pr.flatMap(e=>{
const n=e.entries.filter(e=>e.entryId!==t.entryId);return n.length?[{...e,
entries:n,count:n.length}]:[]})),Nr(),Or("Collected "+t.name)}catch(e){
ie("City item collection failed:",e),
Or(`Could not collect ${t.name}. Try the original item.`,!0)}finally{
Tr.delete(t.entryId)}}}function Or(t,e=!1){const n=document.createElement("div")
;n.textContent=t,Object.assign(n.style,{position:"fixed",right:"20px",
bottom:"20px",zIndex:"2147483647",background:e?"#8a2424":"#205b32",color:"#fff",
padding:"12px 16px",borderRadius:"8px",boxShadow:"0 3px 12px #0008"
}),document.body.appendChild(n),window.setTimeout(()=>n.remove(),3500)}
function Nr(){
const t=document.querySelector('[data-nst-fold="cityfindsFolded"]');if(!t)return
;const e=Pr.map(({item:t,name:e,count:n})=>{
const r=_r[t],a=r?.value.market_price;return{name:r?.name??e,count:n,price:a,
subtotal:(a??0)*n}
}).sort((t,e)=>e.subtotal-t.subtotal),n=e.reduce((t,e)=>t+e.count,0),r=e.reduce((t,e)=>t+e.subtotal,0),a=e.some(t=>null==t.price),o=ye({
classList:"nst-findsworth"});o.append(xe({
textContent:dn(n)+(1===n?" item":" items")}),xe({
textContent:(a?"Known value: ":"Total: ")+"$"+dn(r)}));const i=me("ul",{
classList:"nst-findslist","aria-label":"City finds by total value"})
;for(const s of e){const t=me("li",{classList:"nst-find-row"}),e=ye({
classList:"nst-find-details"
}),n=null==s.price?"Price unavailable":"$"+dn(s.price);e.append(xe({
textContent:s.name}),xe({classList:"nst-find-unit",
textContent:dn(s.count)+" × "+n})),t.append(e,xe({classList:"nst-find-value",
textContent:null==s.price?"—":"$"+dn(s.subtotal)})),i.appendChild(t)}
t.replaceChildren(o,i)}function jr(){for(const t of Dr.values())t.remove()
;Dr.clear(),vr=void 0}function Fr(){const t=function(){
const t=hr(),e=t.torn?.map,n=t.L
;return e?.lmap&&e.getLPoint&&Number.isFinite(e.minZoom)&&n?.marker&&n?.divIcon&&n.CRS?.EPSG3857?.pointToLatLng?{
map:e,leaflet:n}:null}();if(!t)return!1;const{map:e,leaflet:n}=t
;vr!==e.lmap&&(jr(),vr=e.lmap);const r=new Set(Ir.map(t=>t.entryId))
;for(const[a,o]of Dr)r.has(a)||(o.remove(),Dr.delete(a));for(const o of Ir)try{
const t=n.CRS.EPSG3857.pointToLatLng(e.getLPoint([o.x/2,o.y/2]),e.minZoom),r=Dr.get(o.entryId)
;if(r){r.setLatLng(t);continue}const a=n.divIcon({className:"nst-city-marker",
html:`<span class="nst-city-marker-content"><img src="https://www.torn.com/images/items/${o.itemId}/small.png" alt=""></span>`,
iconSize:[48,48],iconAnchor:[24,24]}),i=n.marker(t,{icon:a,interactive:!0,
keyboard:!1,zIndexOffset:1e3}).addTo(e.lmap),s=i.getElement()
;s&&(s.dataset.entryId=o.entryId,
s.dataset.itemId=o.itemId+"",s.title=o.name,s.addEventListener("click",t=>{
t.isTrusted&&(t.preventDefault(),t.stopPropagation(),Mr(o))
})),Dr.set(o.entryId,i)}catch(a){
oe("Unable to create city item marker:",o.entryId,a)}return Dr.size===Ir.length}
function Br(t){
if(Ir=t.flatMap(t=>t.entries),void 0!==wr&&window.clearInterval(wr),
wr=void 0,!Ir.length)return void jr();if(Fr())return;let e=0
;wr=window.setInterval(()=>{
(Fr()||++e>=80)&&(window.clearInterval(wr),wr=void 0)},250)}function Rr(t){
const e=t.closest("#tab-menu")
;e&&(qn("cityfindsFolded","City Finds",e).classList.add("nst-finds"),Nr())}
async function $r(t){const e=function(t){const e=t.territoryUserItems
;if("string"==typeof e)try{const t=JSON.parse(function(t){
const e=atob(t),n=Uint8Array.from(e,t=>t.charCodeAt(0))
;return new TextDecoder("utf-8").decode(n)}(e));if(!Array.isArray(t))return
;const n=function(t){const e=new Map;for(const n of t){
const t=qr(n),r=t.itemId,a="coordinates"in n?n.timestamp:parseInt(n.ts,36)
;if(![r,t.x,t.y,a].every(Number.isFinite))continue;const o=e.get(r)
;o?(o.entries.push(t),o.count++):e.set(r,{item:r,name:n.title||"Item "+r,
count:1,entries:[t]})}return[...e.values()].sort((t,e)=>t.item-e.item)}(t)
;return t.length&&!n.length?void 0:n}catch(n){
return void ie("Failed to decode territory items:",n)}}(t);if(e){
if(Pr=e,Br(e),yr?.(),
yr=void 0,!e.length)return document.querySelector('[data-nst-fold="cityfindsFolded"]')?.closest(".nst-box")?.remove(),
void(_r={});if(Date.now()-Ar>=6e4||e.some(t=>!_r[t.item])){
br??=fr().finally(()=>{br=void 0});const t=await br;if(e!==Pr)return
;t.ok&&(Ar=Date.now(),_r=Object.fromEntries(t.data.items.map(t=>[t.id,t])))}
yr=de(Rr,Nn.cityfinds)}}var Hr=[{key:"cityfind",name:"City Finds",
description:"Highlight items on the city map and show their total market value.",
onpage:t.City,category:e.City,enabled:!1,readyStates:["interactive"],run:()=>{
var t,e;t=$r,e=Nn.cityitems,Pe()||(Cr(xr,t,e),function(){
if(XMLHttpRequest.prototype.nstOpenPatched)return
;const t=XMLHttpRequest.prototype.open,e=new WeakMap
;XMLHttpRequest.prototype.open=function(n,r,a,o,i){t.call(this,n,r,a??!0,o,i)
;const s=e.get(this)
;s&&(this.removeEventListener("readystatechange",s),e.delete(this))
;const[l]=(r+"").split("#",1),c=l.indexOf("?");if(-1===c)return
;const d=new URLSearchParams(l.slice(c)).getAll("step").at(-1),u=xr.filter(t=>t.stepId===d)
;if(!u.length)return;const p=()=>{if(4!==this.readyState)return
;if(this.removeEventListener("readystatechange",p),
e.delete(this),200!==this.status)return
;const t="json"===this.responseType?this.response:function(t){try{
return JSON.parse(t)}catch(e){return ie("JSON parse error:",e),null}
}(this.responseText);for(const{handler:e}of u)e(t)}
;e.set(this,p),this.addEventListener("readystatechange",p)
},XMLHttpRequest.prototype.nstOpenPatched=!0}())}}];function zr(t){
const e=t.target
;e instanceof HTMLInputElement&&"text"===e.type&&e.classList.contains("input-money")&&function(t){
const e=t.closest("li");if(!e)return;const n=e.querySelector("div.sold-daily")
;if(!n||t.disabled||t.readOnly)return;const r=n.innerText.trim()
;if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(r))return
;const a=Math.min(cn(r),""===t.max?1/0:+t.max)
;Number.isSafeInteger(a)&&a>0&&Se(t,a+"")}(e)}var Ur=[{key:"companyrestock",
name:"Company restock",
description:"Double-click a stock quantity to fill in daily sales.",
onpage:t.Company,category:e.Company,enabled:!1,readyStates:["interactive"],
route:()=>/stock/.test(Jn())?"stock":void 0,
run:(t,e)=>document.addEventListener("dblclick",zr,{signal:e})}];function Wr(t){
const e=t.target
;if(!(e instanceof HTMLInputElement)||e.disabled||e.readOnly)return
;if(!["text","tel","number"].includes(e.type))return
;const n=e.closest("span.item-desc")||e.parentElement?.parentElement
;if(!n)return;const r=n.querySelector(".instock");if(!r)return
;const a=cn(r.innerText),o=""===e.max?100:+e.max,i=Math.min(a,100,o)
;Number.isSafeInteger(i)&&i>0&&Se(e,i+"")}function Gr(){
document.addEventListener("dblclick",Wr)}var Xr,Yr=[{key:"cshopmaxbuy",
name:"City shop max buy",
description:"Double-click a quantity to enter the available stock, up to 100.",
onpage:t.Shops,category:e.Shops,enabled:!1,readyStates:["interactive"],
run:()=>de(Gr,Nn.cshopmaxbuy)}],Kr=[{key:"displaycaseitemid",
name:"Display case item IDs",
description:"Show item IDs beside descriptions on the Manage tab.",
onpage:t.DisplayCase,category:e.DisplayCase,enabled:!1,
readyStates:["interactive"],route:()=>/manage/.test(Jn())?"manage":void 0,
run:function(t,e){const n=ue(t=>{
const e=t.closest("[itemid]")?.getAttribute("itemid");if(!e)return
;const n=t.querySelector(".nst-display-id")??xe({
classList:"text-nstmain nst-display-id"})
;n.textContent="ID: "+e,n.isConnected||t.prepend(n)
},Nn.displaycaseitemid+" > [itemid] .name .desc")
;e.addEventListener("abort",()=>{
n(),document.querySelectorAll(".nst-display-id").forEach(t=>t.remove())},{
once:!0})}}],Jr={abandon:"text-nstabandon",bury:"text-nstbury",
burn:"text-nstburn",sink:"text-nstsink",dissolve:"text-nstdissolve"},Vr={
"biological waste":"sink","body part":"dissolve","building debris":"sink",
"dead body":"dissolve",documents:"burn",firearm:"sink","general waste":"burn",
"industrial waste":"sink","murder weapon":"sink","old furniture":"burn",
"broken appliance":"sink",vehicle:"sink"},Qr=".crime-option-sections"
;function Zr(t){return Vr[t.textContent?.trim().toLowerCase().split("?")[0]||""]
}function ta(t){const e=ue(t=>{const e=Zr(t)
;t.classList.remove(...Object.values(Jr)),e&&t.classList.add(Jr[e])
},Qr,t,"updates");function n(e){
if(e.defaultPrevented||!(e.target instanceof Element))return
;if(e.target.closest('button, a, input, select, textarea, label, [role="button"]'))return
;const n=e.target.closest(Qr);if(!n||!t.isConnected)return;const r=Zr(n)
;r&&n.querySelector(`button[class*="${r}"]`)?.click()}
return t.addEventListener("click",n),()=>{
e(),t.removeEventListener("click",n),t.querySelectorAll(Qr).forEach(t=>t.classList.remove(...Object.values(Jr)))
}}var ea=[{key:"disposalhighlight",name:"Disposal shortcuts",
description:"Highlight the suggested method. Click the row to use it.",
onpage:t.Page,category:e.Crime,enabled:!1,readyStates:["interactive"],
run:(t,e)=>{const n=fe(Nn.disposalhighlight,ta);e.addEventListener("abort",n,{
once:!0})},route:()=>"crimes"===Kn()&&"disposal"===Jn()?"disposal":void 0}]
;function na(t){if("number"!=typeof t&&("string"!=typeof t||!t.trim()))return
;const e=+t;return Number.isFinite(e)&&e>=0&&e<=100?e:void 0}var ra={
primary:Nn.primary,secondary:Nn.secondary,melee:Nn.melee,temp:Nn.temp
},aa='div[class^="playerArea"] [class^="playerWindow"] [class*="defender"]'
;function oa(){const t=document.querySelector(aa)?.parentElement;t&&da(t)}
var ia,sa=new MutationObserver(oa),la=new WeakMap;function ca(t=document){
const e=[...Array.from(t.querySelectorAll('div[class^="dialogButtons"] button')),...Array.from(t.querySelectorAll(".nst-easy-fight button"))]
;if(!e.length)return;const{outcome:n}=Ue("easyfight");return e.find(t=>{
const e=(t.innerText??t.textContent??"").toLowerCase()
;return e.includes(n.toLowerCase())||e.includes("fight")})}
function da(t=document){const e=ca(t);e&&function(t){if(!t)return
;if(document.querySelector(".nst-easy-fight"))return
;const e=(t.innerText??t.textContent??"").toLowerCase().includes("fight"),{temp:n,weapon:r}=Ue("easyfight"),a=n&&e?ra.temp:ra[r],o=document.querySelector(a+' [class^="weaponImage"] img'),i=document.querySelector(a)
;if(!o||!i)return;const s=ye({})
;s.classList.add("nst-easy-fight"),i.appendChild(s),function(t){
const e=t.parentNode;if(!e)return;let n=la.get(e);if(!n){
n=new WeakSet,la.set(e,n);const t=e.removeChild;e.removeChild=function(r){
return this===e&&n?.has(r)&&r.parentNode!==this?(r.parentElement?.classList.contains("nst-easy-fight")&&r.parentElement.remove(),
r):t.call(this,r)}}n.add(t)
}(t),s.appendChild(t),s.style.position="absolute",s.style.top=(o.offsetTop||22)+"px",
s.style.left="15px",s.style.zIndex="10",t.addEventListener("click",()=>{
s.remove()})}(e)}function ua(t){
return da(t),sa.disconnect(),sa.observe(t.parentNode,{attributes:!0,
childList:!0,subtree:!0}),()=>{
sa.disconnect(),document.querySelector(".nst-easy-fight")?.remove()}}
var pa="You do not have enough energy";function fa(){if(!ia)return;const t=ca()
;t&&/fight/i.test(t.textContent??"")&&(ia.lowEnergy&&t.title!==pa&&(t.title=pa),
ia.lowEnergy||t.title!==pa||t.removeAttribute("title"),
t.classList.toggle("disabled",ia.blocked))}async function ma(t,e){
if(!t.ok)return t;const n=await t.clone().json().catch(()=>null)
;if(e?.aborted)return t;const r=n?.DB
;if(r?.attackStatus&&"notStarted"!==r.attackStatus)return ia=void 0,t
;if("string"!=typeof r?.defenderUser?.playername)return t
;const a=r.defenderUser.playername,o=a.replace(/(?: \[(?:\d+(?:\.\d+)?%|Hospital)\])+$/,""),i="string"==typeof r.error&&/in hospital|unconscious|this fight no longer exists/i.test(r.error),s=/(?:do not have enough|not enough|insufficient) energy/i,l=s.test(n.startErrorTitle??"")||s.test(r.error??"")
;if(l&&(s.test(r.error??"")&&delete r.error,
s.test(n.startErrorTitle??"")&&delete n.startErrorTitle),
i)delete r.error,delete n.startErrorTitle,
r.defenderUser.playername=o+" [Hospital]";else{
const t=na(r.usersLife?.defender?.lifeBar)
;r.defenderUser.playername=null==t||ze("targetstatus")?o:`${o} [${t}%]`}if(ia={
lowEnergy:l,blocked:l||i||r.startButtonTimer?.timeLeft>0
},fa(),!l&&!i&&a===r.defenderUser.playername)return t
;const c=new Headers(t.headers)
;return c.delete("content-length"),c.delete("content-encoding"),
new Response(JSON.stringify(n),{status:t.status,statusText:t.statusText,
headers:c})}function ha(){return"attack"===Kn()?Yn("user2ID")??"attack":void 0}
var ga,ya=[{key:"easyfight",name:"Easy Fight",
description:"Move the fight and selected outcome buttons over your preferred weapon.",
onpage:t.Page,category:e.Fight,enabled:!1,readyStates:["loading"],
run:function(t,e){const n=fe(aa,ua);window.addEventListener("resize",()=>{
clearTimeout(Xr),Xr=setTimeout(()=>{oa()},250)},{signal:e
}),e?.addEventListener("abort",()=>{clearTimeout(Xr),n()},{once:!0})},route:ha
},{key:"easypreattack",name:"Fight preview",
description:"Show the Fight button before combat and flag low energy or unavailable targets.",
onpage:t.Page,category:e.Fight,enabled:!1,readyStates:["loading"],
run:function(t,e){Lr(e?t=>ma(t,e):ma,Nn.fightmitm,e)
;let n=document.getElementById("attack-root");const r=new MutationObserver(t=>{
if(n?.isConnected){if(!t.some(t=>n?.contains(t.target)))return
}else n=document.getElementById("attack-root");n&&fa()});r.observe(document,{
childList:!0,subtree:!0}),n&&fa(),e?.addEventListener("abort",()=>{
r.disconnect(),ia=void 0},{once:!0})},route:ha}];function ba(t){
if(!(t.target instanceof Element))return
;if(t.defaultPrevented||t.target.closest("a, button, input, select, textarea, [role=button]"))return
;const e=t.target.closest('ul[class*="slotItems"]')?.closest('li[class^="slot"]')
;if(!e)return;const n=e.querySelector('header [aria-label^="Equip"]')
;n&&!n.matches(":disabled, [aria-disabled=true]")&&n.click()}var va=[{
key:"easyloadoutequip",name:"Quick loadout equip",
description:"Click the item area of a loadout to equip it.",onpage:t.Items,
category:e.Items,enabled:!1,readyStates:["interactive"],
run:pe(Nn.easyloadoutequip,function(t){
return t.classList.add("nst-fast-loadout"),t.addEventListener("click",ba),()=>{
t.removeEventListener("click",ba),t.classList.remove("nst-fast-loadout")}})
}],wa=[{key:"effectivebs",name:"Effective battle stats",
description:"Show each stat and the total after bonuses and penalties.",
onpage:t.Home,category:e.Home,enabled:!1,readyStates:["interactive"],
run:pe(Nn.effectivebs+" ul",function(t){let e=[];function n(){
e.forEach(t=>t.remove()),e=[]}function r(){n();const r=Array.from(t.children)
;if(!r.length)return;const a=function(t){
const e=document.createDocumentFragment(),n=ye({classList:"nst-box-header"})
;return n.appendChild(xe({classList:"nst-box-title",innerText:"Effective Stats"
})),e.appendChild(n),Object.keys(t).forEach(n=>{const r=we({tabIndex:0,
ariaLabel:`${n} ${dn(t[n])}`}),a=xe({classList:"divider"});a.appendChild(xe({
textContent:n}));const o=xe({classList:"desc",innerText:` ${dn(t[n])} `,
style:"margin-left: 3px"});r.appendChild(a),r.appendChild(o),e.appendChild(r)}),
e}(function(t){const e={Strength:0,Defense:0,Speed:0,Dexterity:0,Total:0}
;return t.forEach(t=>{const n=t.getAttribute("aria-label");if(!n)return
;const r=function(t){const e=t.trim().split(/\s+/);if(e.length<=2)return null
;const n=e[0].replace(/:/g,""),r=cn(e[1]),a=e.slice(2).join("").match(/([+-]?\d+(?:\.\d+)?)%/)
;return a?{name:n,effective:Math.round(r*(+a[1]+100)/100)}:null}(n)
;r&&"Total"!==r.name&&Object.hasOwn(e,r.name)&&(e[r.name]=r.effective,
e.Total+=r.effective)}),e}(r))
;t.lastElementChild?.classList.remove("last"),a.lastElementChild?.classList.add("last"),
e=Array.from(a.children),t.append(a)}const a=new MutationObserver(e=>{
e.some(e=>e.target===t||e.target.parentNode===t)&&(r(),a.takeRecords())})
;return r(),a.observe(t,{childList:!0,subtree:!0,attributeFilter:["aria-label"]
}),()=>{a.disconnect(),n()}}),condition:()=>"home"===gr()}];function ka(){
return Math.round(Date.now()/1e3)}function xa(t){let e;function n(){
window.clearInterval(e),e=void 0}function r(){
document.hidden?n():void 0===e&&(e=window.setInterval(t,1e3),t())}
return document.hidden||(e=window.setInterval(t,1e3)),
document.addEventListener("visibilitychange",r),()=>{
document.removeEventListener("visibilitychange",r),n()}}var Sa=[{
key:"employeela",name:"Employee inactivity",
description:"Highlight employees inactive for over one day in yellow or two days in red.",
onpage:t.Company,category:e.Company,enabled:!1,readyStates:["interactive"],
run:pe(Nn.employeela,function(t){let e,n=!0;return le(async()=>{
ga??=ir("company/employees",{},t=>Array.isArray(t.employees)&&t.employees.every(t=>Number.isSafeInteger(t?.id)&&Number.isFinite(t.last_action?.timestamp))).finally(()=>{
ga=void 0});const r=await ga;if(!n||!t.isConnected||!r.ok)return
;const a=new Map(r.data.employees.map(t=>[t.id,t.last_action.timestamp]))
;e=ue(t=>{const e=a.get(+t.getAttribute("data-user")),n=void 0===e?0:ka()-e
;for(const r of t.querySelectorAll(".employee"))r.classList.toggle("bg-nstred",n>172800),
r.classList.toggle("bg-nstyellow",n>86400&&n<=172800)
},"ul.employee-list > *",t,"updates",["data-user"])})(void 0),()=>{n=!1,e?.()}})
}];function Ca(t,e){const n=e.getAll("item_id");if(n.length>1)return t
;const[r]=n,a=Ge(en,"items")
;r&&a?.[r]&&"isEquipped"in a[r]&&(a[r].isEquipped=!1,Xe(en,{items:a}))
;const o=e.getAll("step"),i=e.getAll("action"),s=e.getAll("confirm")
;return 1!==o.length||"actionForm"!==o[0]||1!==i.length||"equip"!==i[0]||s.length>1||"1"===s[0]?t:s.length?t.split("&").map((t,e)=>new URLSearchParams(0===e?t:"?"+t).has("confirm")?"confirm=1":t).join("&"):t+"&confirm=1"
}var Ea=[{key:"equipnoconfirm",name:"Skip equip confirmation",
description:"Equip an item without the confirmation prompt.",onpage:t.Items,
category:e.Items,enabled:!1,readyStates:["loading"],run:()=>{var t,e
;t=Ca,e=Nn.equipnoconfirm,Pe()||(Cr(Sr,t,e),function(){
if(XMLHttpRequest.prototype.nstSendPatched)return
;const t=XMLHttpRequest.prototype.send
;XMLHttpRequest.prototype.send=function(e){let n=e;if("string"==typeof e&&e)try{
const t=new URLSearchParams(e),r=t.getAll("step").at(-1),a=t.getAll("sid").at(-1)
;let o=e
;for(const{stepId:e,handler:i}of Sr)e!==r&&e!==a||(o=i(o,new URLSearchParams(o)),
n=o)}catch(r){ie("XHR send MITM error:",r)}return t.call(this,n)
},XMLHttpRequest.prototype.nstSendPatched=!0}())}}],La=new WeakSet
;function Da(t){if(!(t.target instanceof Element))return
;const e=t.target.closest(Nn.depositSymbol);if(!e)return
;if(!La.delete(e))return void La.add(e)
;const n=e.closest(".armoury-donate-wrap, .deposit-box, .deposit"),r=n?.querySelector(Nn.depositHandler)
;n&&r&&(r.click(),
n.matches(".armoury-donate-wrap")&&n.querySelector(Nn.depositArmorySelector)?.click())
}function Ta(){document.addEventListener("click",Da)}var Aa=[{
key:"ezdepositcompany",name:"Quick deposit",
description:"Double-click the dollar sign to deposit money.",onpage:t.Company,
category:e.Company,enabled:!1,readyStates:["interactive"],run:Ta},{
key:"ezdepositfaction",name:"Quick deposit",
description:"Double-click the dollar sign to deposit money.",onpage:t.Faction,
category:e.Faction,enabled:!1,readyStates:["interactive"],run:Ta},{
key:"ezdepositproperty",name:"Quick deposit",
description:"Double-click the dollar sign to deposit money.",
onpage:t.Properties,category:e.Properties,enabled:!1,
readyStates:["interactive"],run:Ta}],Ia={primary:1,secondary:2,melee:3,temp:5
},Pa={DB:{}},_a=Pa.DB,qa=!1,Ma=0;function Oa(){_a=(Pa={DB:{}}).DB,qa=!1,Ma=0}
var Na={
check:()=>_a.error?_a.error:_a.startButtonTimer?`attack in ${+_a?.startButtonTimer?.timeLeft}s`:"checking",
start:()=>"start fight",finish:()=>"executing",
end:()=>_a?.endResult?.info??_a?.endResult?.groupEvent??"",hit:()=>{
const t=+_a.defenderUser?.life,e=+_a.defenderUser?.maxlife
;return!Number.isFinite(t)||!Number.isFinite(e)||e<=0?"Life unavailable":`${t} / ${e} (${Math.floor(t/e*100)}%)`
},hold:()=>"On hold — uncheck Hold to continue"},ja={hold:()=>({}),end:t=>({
user2ID:t}),finish:()=>({step:"finish",fightResult:Ue("fighterino").outcome}),
check:t=>({user2ID:t}),start:t=>({step:"startFight",user2ID:t}),hit:t=>({
step:"attack",user2ID:t,user1EquipedItemID:Ba()+""})};function Fa(){
const t=+_a.defenderUser?.life,e=Pa?.currentAttackStatus,n=_a?.attackStatus,{hold:r}=Ue("fighterino")
;return r&&t<2?"hold":"end"===n&&"endResult"in _a?"end":t<2&&"finishOptions"in _a?"finish":"error"in _a||"startButtonTimer"in _a?"check":qa||"notStarted"!==n?qa||"process"===e?"hit":"check":"start"
}function Ba(){
const t=_a?.attackerAmmoStatus,e=_a?.currentClips?.[0],n=_a?.attackerItems?.[1]?.item?.[0]?.currentBonuses,r=_a?.attackerItems?.[2]?.item?.[0]?.currentBonuses,a=_a?.currentMove,{assaperk:o,executeperk:i,reloadone:s=!1,reloadtwo:l=!1,weapon:c}=Ue("fighterino"),d={
primary:()=>{
const n=null!=_a?.attackerItems?.[1]?.item?.[0]?.ID,r=0!==+e?.attackerPrimaryRoundsLeft,a=!t?.[1]?.includes("No ammo")
;return n&&a&&(r||s)},secondary:()=>{
const n=null!=_a?.attackerItems?.[2]?.item?.[0]?.ID,r=0!==+e?.attackerSecondaryRoundsLeft,a=!t?.[2]?.includes("No ammo")
;return n&&a&&(r||l)},melee:()=>null!=_a?.attackerItems?.[3]?.item?.[0]?.ID}
;if(0===a&&o){if("Assassinate"===n?.[72]?.title)return 1
;if("Assassinate"===r?.[72]?.title)return 2}if(i&&"Execute"===r?.[75]?.title){
const t=r[75].value
;if(+_a.defenderUser?.life/+_a.defenderUser?.maxlife*100<=t)return 2}
if(function(){const t=_a?.attackerItems?.[5]?.item?.[0]?.ID;if(!t)return!1
;const{temp:e}=Ue("fighterino");if(!e)return!1
;const n=_a?.defenderItems?.[6]?.item?.[0]?.ID;if(!n)return!0
;const r=["670","1355","348"].includes(n),a=["348","642","644","655","670","675","680","1355"].includes(n)
;return!("256"===t&&r||"392"===t&&a)}())return 5;do{
const t=Object.entries(c).find(([,t])=>+t===Ma)?.[0];if(t&&d[t]?.())return Ia[t]
;Ma++}while(Ma<3);return 999}function Ra(t){!function(t){
const e=qn("fighterinoFolded","fighterino",t)
;if(e.querySelector("#nst-fighteroo"))return;Oa();const n=Yn("user2ID")??""
;e.classList.add("nst-box-column");const r=function(){const t=ye({
classList:"nst-box-column"}),e=ye({classList:"nst-outcome"}),n=ye({
classList:"nst-outcome"});for(const r of Le.outcome)e.appendChild(wn({
key:"outcome",name:"fighterino-outcome",id:"nst-fighterino-"+r,value:r}))
;return n.appendChild(vn({key:"hold",id:"nst-fighterino-hold"
},"Hold")),n.appendChild(vn({key:"temp",id:"nst-fighterino-temp"
},"Use temp first")),n.appendChild(vn({key:"assaperk",
id:"nst-fighterino-assaperk"},"Assassinate")),n.appendChild(vn({
key:"executeperk",id:"nst-fighterino-executeperk"},"Execute")),t.appendChild(e),
t.appendChild(n),t}(),a=ye({classList:"nst-box-column"}),o=ge({
id:"nst-fighteroo",type:"button",classList:"nst-button nst-action",
innerText:"fighterino"}),i=r.querySelector("#nst-fighterino-hold")
;o.addEventListener("click",()=>{const t=Ue("fighterino");let e=!1
;for(const n of["hold","temp","assaperk","executeperk"]){
const a=r.querySelector("#nst-fighterino-"+n);a.checked!==t[n]&&(a.checked=t[n],
e=!0)}if(r.querySelector('input[type="radio"]:checked')?.value!==t.outcome){
const n=Array.from(r.querySelectorAll('input[type="radio"]')).find(e=>e.value===t.outcome)
;n&&(n.checked=!0),e=!0}
e?o.innerText="Settings changed. Review before continuing":async function(t,e){
if(t.disabled||!t.isConnected)return
;const n=()=>"attack"===Kn()&&Yn("user2ID")===e
;if(!/^[1-9]\d*$/.test(e)||!n())return t.innerText="Target changed. Reload the page.",
void(t.disabled=!0);const r=Fa(),a=ja[r](e)
;if($e(a))return void(t.innerText=Na[r]());t.disabled=!0
;const o="https://www.torn.com/page.php?sid=attackData&mode=json&rfcv="+mr(),i={
method:"POST",headers:{"x-requested-with":"XMLHttpRequest"},
body:new URLSearchParams(a)};try{const e=await fetch(o,i)
;if(!e.ok)throw Error("Fight request failed");const a=await e.json()
;if(!a?.DB||"object"!=typeof a.DB||Array.isArray(a.DB)||$e(a.DB))throw Error("Invalid fight response")
;if(!t.isConnected||!n())return
;"start"===r&&(qa=!0),"finish"===r&&(qa=!1),function(t,e){
Pa=t,_a=t.DB,e.innerText=Na[Fa()]()}(a,t)}catch{if(!t.isConnected||!n())return
;Oa(),
t.innerText="Result unknown. Check fight status",ie("Could not confirm Fighterino response")
}finally{
t.isConnected&&!n()&&(t.innerText="Target changed. Reload the page."),t.disabled=!n()
}}(o,n)}),i.addEventListener("change",()=>{
o.disabled||!_a.defenderUser||_a.defenderUser.life>=2||(o.innerText=Na[Fa()]())
}),a.appendChild(o),e.appendChild(r),e.appendChild(a)}(t)}var $a=[{
key:"fighterino",name:"Fighterino",
description:"Use one button to check, start, attack and finish a fight.",
onpage:t.Page,category:e.Fight,enabled:!1,readyStates:["interactive"],
run:()=>de(Ra,Nn.fighterino),condition:()=>"attack"===Kn()}];function Ha(){
const t=document.querySelector(Nn.eggfinder)
;return!(!t||t.classList.contains("nst-eggfinder")||!t.querySelector("button")||(t.classList.add("nst-eggfinder"),
alert("There appears to be an egg on this page!"),0))}var za,Ua=[{
key:"eggfinder",name:"Egg Finder",
description:"Highlight Easter eggs and alert you when one appears on the page.",
onpage:t.All,category:e.Event,enabled:!1,readyStates:["complete"],
run:function(){if(Ha())return
;const t=new MutationObserver(()=>Ha()&&t.disconnect())
;t.observe(document.body,{childList:!0,subtree:!0})}}];async function Wa(t){
const{selection:e,api:n,playerID:r,days:a}=t,o=n??He("apikey")
;if(!o||!/^[1-9]\d*$/.test(r+""))return null
;const i=await nr("GET",`https://torn.seintz.com/api/${encodeURIComponent(o+"")}/${e}/${r}/${"fly"===e?"":""+a}`).catch(()=>null)
;return i&&"object"==typeof i?i:null}var Ga={Argentina:167,Canada:41,
"Cayman Islands":35,China:242,Hawaii:134,Japan:225,Mexico:26,"South Africa":297,
Switzerland:175,UAE:271,"United Kingdom":159},Xa={standard:1,airstrip:.7,
private:.5,business:.3
},Ya=Object.keys(Xa),Ka=t=>t<60?Math.max(0,Math.floor(t))+" sec":Math.floor(t/60)+" min"
;function Ja(t,e="standard",n=!1){
const r=new Date(t.timestamp).getTime(),a=(Ga[t.country]??0)*(Xa[e]??1)*6e4,o=n?1e3*cn(t.variance):0
;return new Date(r+a+o)}function Va(t,e="standard",n=!1){const r=Ja(t,e,n)
;return`${r.getUTCHours().toString().padStart(2,"0")}:${r.getUTCMinutes().toString().padStart(2,"0")}:${r.getUTCSeconds().toString().padStart(2,"0")} TCT`
}async function Qa(t){za?.abort();const e=new AbortController;za=e
;const n=await t.clone().json();return e.signal.aborted||async function(t,e){
const n=t.user?.userID,r=t.userStatus?.status
;if(!n||!r?.type?.startsWith("traveling"))return
;const a=r.flightType&&Ya.includes(r.flightType)?r.flightType:"business",o=new Promise(t=>{
requestAnimationFrame(()=>t(document.querySelector("#profile-mini-root span.sub-desc")))
}),[i,s]=await Promise.all([o,Wa({playerID:n,selection:"fly"})])
;if(e.signal.aborted||!i?.isConnected||!s)return;const{timestamp:l,country:c}=s
;"string"==typeof c&&Object.hasOwn(Ga,c)&&("string"!=typeof l&&"number"!=typeof l||Number.isFinite(new Date(l).getTime())&&function(t,e,n,r){
const{signal:a}=r;let o,i=n
;const s=t.closest("#profile-mini-root")?.querySelector("div.profile-container > svg"),l=s?.nextElementSibling
;function c(){t.isConnected?function(t,e,n){
const r=Date.now(),a=(+Ja(e,n,!1)-r)/1e3,o=(+Ja(e,n,!0)-r)/1e3;let i
;return i=a<=0?"Landing in "+Ka(o):`${Va(e,n)} - in ${Ka(Math.ceil(a))}`,
function(t,e,n,r){const a=`${e} (${n})`
;t.innerText!==a&&(t.innerText=a),t.style.color=r<=60?"#e74c3c":r<=300?"#f39c12":""
}(t,i,n,a),o>0}(t,e,i)?o??=xa(c):(o?.(),o=void 0):r.abort()}function d(){
const t=Ya.map(t=>t+(t===i?" (current)":"")+": "+Va(e,t))
;l?.setAttribute("title",t.join("\n")),c()}
if(s&&(s.style.top="14px"),a.addEventListener("abort",()=>o?.(),{once:!0
}),"standard"===i||"business"===i){
const e=["role","tabindex","title"].map(e=>[e,t.getAttribute(e)])
;t.setAttribute("role","button"),
t.tabIndex=0,t.title="Switch between standard and business flights",
a.addEventListener("abort",()=>{
for(const[n,r]of e)null===r?t.removeAttribute(n):t.setAttribute(n,r)},{once:!0})
;const n=()=>{i="standard"===i?"business":"standard",d()}
;t.addEventListener("click",n,{signal:a}),t.addEventListener("keydown",t=>{
"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),t.repeat||n())},{signal:a})}
d()}(i,{timestamp:l,country:c,variance:(s.variance??0)+""},a,e))}(n,e),t}
var Za=[{key:"flighttimer",name:"Flight countdown",
description:"Show estimated landing times on mini profiles. Click to switch between standard and business flights.",
onpage:t.All,category:e.All,enabled:!1,readyStates:["loading"],
run:()=>Lr(Qa,Nn.minimitm)}],to={},eo={balboas:{req:["defense","dexterity"],
desc:["balboas (def/dex)"]},frontline:{req:["strength","speed"],
desc:["frontline (str/spd)"]},gym3000:{req:["strength"],desc:["gym3000 (str)"]},
isoyamas:{req:["defense"],desc:["isoyamas (def)"]},rebound:{req:["speed"],
desc:["rebound (spd)"]},elites:{req:["dexterity"],desc:["elites (dex)"]}}
;function no(){["one","two"].forEach(t=>{
const e=document.getElementById(`nst-spgym-${t}-sel`),n=document.getElementById(`nst-spgym-${t}-msg`)
;if(!e||!n)return;const{mainStat:r,secStat:a}=function(t){const e={},n={}
;for(const r in to)t.includes(r)?e[r]=to[r]:n[r]=to[r];return{mainStat:e,
secStat:n}
}(eo[e.value].req),o=Object.values(r).reduce((t,e)=>+t+ +e,0),i=Object.values(a).reduce(Object.keys(r).length>1?(t,e)=>+t+ +e:(t,e)=>Math.max(+t,+e),0),s=dn(function(t,e){
return t>=1.25*e?Math.floor(t/1.25-e):Math.ceil(1.25*e-t)
}(o,i)),l=Object.keys(r).length>1?Object.keys(o>=1.25*i?a:r).join(" and "):(o>=1.25*i?Object.keys(a).filter(t=>to[t]===i):Object.keys(r)).join(" or ")
;n.innerText=o>=1.25*i?`Gain no more than ${s} ${l}`:`Gain ${s} ${l}`})}
var ro,ao=pe(Nn.specialgym,function(t){
const e=qn("specialgymFolded","Special Gym",t);return["one","two"].forEach(t=>{
const n=ye({id:"nst-spgym-"+t}),r=function(t){
const e=t+"Selected",n=me("select",{id:`nst-spgym-${t}-sel`,
className:"nst-input nst-spgym-sel","aria-label":"Special gym "+t})
;n.addEventListener("change",()=>{Xe("gymspecial",{[e]:n.value}),no()})
;const r=Ge("gymspecial",e);return Object.entries(eo).forEach(([t,e])=>{
const a=me("option",{value:t,innerText:e.desc.join()})
;a.selected=r===t,n.appendChild(a)}),n}(t),a=ke({id:`nst-spgym-${t}-msg`,
classList:"nst-spgym-msg"});n.appendChild(r),n.appendChild(a),e.appendChild(n)
}),Object.keys(to).length&&no(),()=>e.closest(".nst-box")?.remove()})
;async function oo(t){const e=await t.clone().json()
;if(e&&"object"==typeof e)if("stats"in e&&"object"==typeof e.stats)for(const[n,r]of Object.entries(e.stats))to[n]=cn(r?.value);else"stat"in e&&e.stat?.name&&(to[e.stat.name]=cn(e.stat.newValue))
;return no(),t}var io=[{key:"gymspecial",name:"Special gym requirements",
description:"Show the stat gains needed for two selected special gyms.",
onpage:t.Gym,category:e.Gym,enabled:!1,readyStates:["loading"],run:()=>{
ao(),Lr(oo,Nn.gyminfomitm),Lr(oo,Nn.gymtrainmitm)}}];function so(t){
return ro||(ro=async function(t){const e=(He("apikey")??"")+""
;if(16!==e.length)return;const n=cr()
;if(n&&Date.now()-1e3*n.timestamp<=3e4)return;const r=await pr()
;if(!r.ok||e!==He("apikey")+"")return;const a=r.data,o=cr()
;o?.profile.id===a.profile.id&&o.timestamp>a.timestamp||await function(t,e,n){
return Je(r=>r.apikey===t?{...r,userdata:e,mugperc:n}:r)
}(e,a,dr(a))&&e===He("apikey")+""&&!Pe()&&o&&o.profile.id===a.profile.id&&t?.(o,a)
}(t).finally(()=>{ro=void 0,setTimeout(()=>so(t),6e4)}),ro)}async function lo(){
return cr()||(await ro,cr())}function co(t){
return t.reduce((t,e)=>t+ +(e.match(/([+-]?\d+(?:\.\d+)?)\s*%/)?.[1]??0),0)}
async function uo(t){const e=await lo();if(!e||!t.isConnected)return
;const{faction:n,job:r,property:a,education:o,book:i}=e.perks,s=[...n,...r,...a,...o,...i],l=s.filter(t=>/% gym gains?/.test(t)),c=["strength","defense","speed","dexterity"].find(e=>t.className.includes(e)),d=t.closest('ul[class*="properties"]')
;if(!c||d?.querySelector(`[class*="${c}"]`)!==t||t.querySelector("#nst-steadfast-"+c))return
;const u=n.filter(t=>t.includes(c+" gym gains")),p=(s??[]).filter(t=>t.includes(c+" gym gains")),f=co(u),m=co([...l,...p]),h=ye({
id:"nst-steadfast-"+c,classList:"nst-steadfast",
textContent:`Steadfast: ${+f.toFixed(4)}% | Total: ${+m.toFixed(4)}%`})
;t.prepend(h)}var po=[{key:"gymsteadfast",name:"Steadfast and gym bonuses",
description:"Show faction Steadfast and total gym gains for each stat.",
onpage:t.Gym,category:e.Gym,enabled:!1,readyStates:["interactive"],
run:()=>ue(uo,Nn.gymsteadfast)}],fo=[{key:"hidefactiondesc",
name:"Hide faction description",
description:"Hide the faction title, description and announcements.",
onpage:t.Faction,category:e.Faction,enabled:!1,readyStates:["interactive"],
run:()=>{document.documentElement.classList.add("nst-hide-fact-desc")}}],mo=[{
key:"hidemedals",name:"Hide medals",
description:"Hide the medals section on player profiles.",onpage:t.Profile,
category:e.Profile,enabled:!1,readyStates:["interactive"],run:function(){
document.documentElement.classList.add("nst-hide-medal")}}],ho=[{
key:"hideplane",name:"Hide travel animation",
description:"Hide the plane and travel facts while flying.",onpage:t.Page,
category:e.Travel,enabled:!1,readyStates:["loading"],run:()=>{
document.documentElement.classList.add("nst-hide-plane")},
condition:()=>"travel"===Kn()}],go=[{key:"hideprofilelogs",
name:"Hide profile activity",
description:"Hide the activity log on player profiles.",onpage:t.Profile,
category:e.Profile,enabled:!1,readyStates:["interactive"],run:function(){
document.documentElement.classList.add("nst-hide-profile-logs")}}],yo=[{
key:"hidewargraph",name:"Hide war graph",
description:"Hide the war graph and faction names in the war list.",
onpage:t.Faction,category:e.Faction,enabled:!1,readyStates:["interactive"],
run:()=>{document.documentElement.classList.add("nst-hide-war-graph")}}],bo=[{
key:"idtoname",name:"Player ID beside name",
description:"Include the player ID in the profile heading.",onpage:t.Profile,
category:e.Profile,enabled:!1,readyStates:["interactive"],
run:pe(Nn.idtoname,function(t){return fe("#skip-to-content",e=>{function n(){
const n=t.innerText??t.textContent
;t.isConnected&&e.isConnected&&n&&e.textContent!==n&&(e.textContent=n)}
const r=new MutationObserver(n);return r.observe(t,{childList:!0,
characterData:!0,subtree:!0}),r.observe(e,{childList:!0,characterData:!0,
subtree:!0}),n(),()=>r.disconnect()})})}],vo=[{key:"leftalign",
name:"Left-align Torn",description:"Align the desktop page to the left edge.",
onpage:t.All,category:e.All,enabled:!1,readyStates:["loading"],run:()=>{
document.documentElement.classList.add("nst-left-align")}}]
;async function wo(t){if(!t)return;const e=t.parentElement;if(!e)return
;if(e.querySelector(".nst-live-networth"))return;const n=await lo()
;if(!n||!t.isConnected||t.parentElement!==e||e.querySelector(".nst-live-networth"))return
;const r=n.networth.total,a=n.personalstats.networth.total,o=Math.round(r-a),i=o>0?"text-nstgreen":o<0?"text-nstred":"",s=`<b class='${i}'>$${dn(o)}</b>`,l=we({
classList:"last nst-live-networth",tabIndex:0,ariaLabel:"Live NW: "+dn(r)
}),c=xe({classList:"divider"});c.appendChild(xe({textContent:"Live Networth"}))
;const d=xe({classList:`desc ${i} nst-bold`,innerText:` $${dn(r)} `,
style:"margin-left: 3px; margin-right: 3px;"}),u=me("i",{
classList:"networth-info-icon",title:s,style:"margin-left: 6px;"})
;d.appendChild(u),
l.appendChild(c),l.appendChild(d),e.lastElementChild?.classList.remove("last"),
e.appendChild(l)}var ko=[{key:"livenetworth",name:"Live net worth",
description:"Show current net worth and the change from the previous reported total.",
onpage:t.Home,category:e.Home,enabled:!1,readyStates:["interactive"],
run:()=>ue(wo,Nn.livenetworth),condition:()=>"home"===gr()}];function xo(){
document.addEventListener("dblclick",So)}function So(t){const e=t.target
;if(!(e instanceof HTMLInputElement)||e.readOnly||e.disabled)return
;if(!["text","number","tel"].includes(e.type))return
;const n=e.closest(".travel-agency-market")
;if(n)for(let r=e.parentElement;r;r=r.parentElement){
const t=r.querySelectorAll(".cost .c-price"),a=r.querySelectorAll(".stock .stck-amount")
;if(t.length||a.length){if(1!==t.length||1!==a.length)return
;if(1!==r.querySelectorAll('input:is([type="text"], [type="number"], [type="tel"], :not([type]))').length)return
;const o=cn(t[0].innerText);if(!o)return
;const i=cn(a[0].innerText),s=cn(n.querySelector(".availableItemsAmount")?.getAttribute("value")??""),l=cn(document.getElementById("user-money")?.innerText??""),c=""===e.max?1/0:+e.max,d=Math.floor(Math.min(l/o,i,s,c))
;return void(d>0&&Se(e,d+""))}if(r===n)return}}var Co=[{key:"maxbuyabroad",
name:"Max buy abroad",
description:"Double-click a quantity to fill the maximum allowed by cash, stock and carrying capacity.",
onpage:t.Home,category:e.Travel,enabled:!1,readyStates:["interactive"],
run:()=>de(xo,Nn.maxbuyabroad),condition:()=>"abro"===gr()}];function Eo(t,e){
let n,r,a,o=0;return async i=>{const s=++o
;void 0!==n&&cancelAnimationFrame(n),r?.();const l=await i.clone().json()
;if(s!==o)return i;const c=e(l);return n=requestAnimationFrame(()=>{
a?.(),a=void 0,c&&(r=de(t=>{a=c(t)},t))}),i}}var Lo=Eo(Nn.minilastaction,t=>{
const e=t.user?.lastAction?.seconds
;if(null==e||!Number.isFinite(+e)||+e<0)return
;const n=Math.floor(+e),r=Math.floor(n/86400),a=r?(r+"d "+fn(n%86400)).trim():fn(n)||"Just now"
;return t=>{const e=xe({id:"nst-lastaction",textContent:` (${a})`})
;return t.appendChild(e),()=>e.remove()}}),Do=[{key:"minilastaction",
name:"Last action on mini profiles",
description:"Show how long ago the player was active.",onpage:t.All,
category:e.All,enabled:!1,readyStates:["loading"],run:()=>Lr(Lo,Nn.minimitm)
}],To=function(){const t={};for(const[e,n]of Object.entries({
a_good_day_to_get_hard:{task:"Achieve a killstreak of 3 - 10."},
a_kimpossible_task:{task:"Defeat (P) using only melee and temporary weapons."},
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
}))t[Ao(e)]=n;return t}();function Ao(t){
return t.toLowerCase().replace(/[ -]/g,"_").replace(/[:!,]/g,"")}function Io(t){
const e=t.querySelector(".max-height-fix");if(!e)return
;const n=t.querySelector(".title-black")?.firstChild?.textContent?.replace(/\n/g,"").trim(),r=e.querySelector(".nst-mission-task")
;if(!n)return void r?.remove();const a=function(t){
return To[Ao(t)]?.task??"mission not found"}(n)
;if(r?.textContent==="todo: "+a)return;const o=r??xe({
classList:"text-nstmain nst-mission-task"})
;o.replaceChildren(me("br",{}),me("br",{}),me("b",{textContent:"todo:"})," "+a),
r||e.append(o)}var Po=[{key:"missionhelper",name:"Mission hints",
description:"Show the task before you accept a mission.",onpage:t.Page,
category:e.Mission,enabled:!1,readyStates:["interactive"],
run:pe(Nn.missionhelper,function(t){
t.querySelectorAll(":scope > div[id^=mission]").forEach(Io)
;const e=new MutationObserver(n=>{const r=new Set
;for(const e of n)if(e.target===t)for(const t of e.addedNodes)t instanceof Element&&t.matches("div[id^=mission]")&&r.add(t);else{
const t=(e.target instanceof Element?e.target:e.target.parentElement)?.closest("div[id^=mission]")
;t&&r.add(t)}for(const e of r)e.parentElement===t&&Io(e);e.takeRecords()})
;return e.observe(t,{subtree:!0,childList:!0,characterData:!0
}),()=>e.disconnect()}),condition:()=>"missions"===Kn()}];function _o(t){
return e=>{"old"in e&&"new"in e&&t(e)}}function qo(t){
const e=()=>oe("Could not deliver "+t.title+". Check userscript notification permissions.")
;try{Promise.resolve(GM.notification(t)).catch(e)}catch{e()}}function Mo(t,e){
const n=t.new.notifications[e],r=n-t.old.notifications[e];if(r<=0)return
;const a="messages"===e?"Message":"Event";qo({
title:`NST: New ${a}${1===r?"":"s"}`,
text:`${r} new ${1===r?a.toLowerCase():e}. ${n} unread in total.`})}var Oo=[{
key:"notidrug",name:"Drug cooldown alert",
description:"Notify me when my drug cooldown expires.",onpage:t.Notification,
category:e.Notification,enabled:!1,readyStates:["complete"],run:_o(function(t){
const{old:e,new:n}=t,r=n?.cooldowns?.drug;e?.cooldowns?.drug>0&&0===r&&qo({
title:"NST: Drug Cooldown",text:"Your drug cooldown has expired."})})},{
key:"notitrav",name:"Landing alert",
description:"Notify me when my flight is within two minutes of landing.",
onpage:t.Notification,category:e.Notification,enabled:!1,
readyStates:["complete"],run:_o(function(t){
const{old:e,new:n}=t,r=n?.travel?.time_left,a=e?.travel?.time_left,o=n?.travel?.destination,i=e.travel.destination===o&&a>0&&a<=120
;r>0&&r<=120&&!i&&qo({title:"NST: Travel",text:`${o} - Landing in ${fn(r)}`})})
},{key:"notihosp",name:"Hospital release alert",
description:"Notify me when I have five minutes or less left in hospital.",
onpage:t.Notification,category:e.Notification,enabled:!1,
readyStates:["complete"],run:_o(function(t){
const{old:e,new:n}=t,r=ur(n),a=ur(e),o=n.timestamp,i=r-o,s=a-e.timestamp
;i>0&&i<=300&&!(a>o&&s>0&&s<=300)&&r>ka()&&qo({title:"NST: Hospital",
text:"Hospital release in "+fn(Math.round(i))})})},{key:"notimsg",
name:"Message alerts",
description:"Notify me when my unread message count increases.",
onpage:t.Notification,category:e.Notification,enabled:!1,
readyStates:["complete"],run:_o(t=>Mo(t,"messages"))},{key:"notievent",
name:"Event alerts",
description:"Notify me when my unread event count increases.",
onpage:t.Notification,category:e.Notification,enabled:!1,
readyStates:["complete"],run:_o(t=>Mo(t,"events"))}];function No(t){if(!t)return
;const e=t.querySelector(".total-price"),n=t.querySelector(".action")
;if(!n)return;const r=cn(e?.textContent?.trim()||e?.innerText||"")
;n.classList.toggle("nst-mug-target",r>0&&r*+(He("mugperc")??.05)>=cn(Ge("pointsmuglight","threshold")+""))
}var jo=[{key:"pointsmuglight",name:"Points mug targets",
description:"Highlight listings that meet your mug threshold.",onpage:t.Points,
category:e.Points,enabled:!1,readyStates:["interactive"],
run:pe(Nn.pointsmuglight,t=>ue(No,Nn.pointsmuglight+" > li",t,"updates"))}]
;function Fo(t){t.firstElementChild&&function(t){const e=t.getAttribute("href")
;if(!e||!/[?&](?:action|step)=(?:buy|remove)(?:&|$)/.test(e))return
;t.classList.add("yes")
;const n=e.replace(/([?&](?:action|step)=(?:buy|remove))(?=&|$)/,"$&1").replace(/&points=\d+(?=&|$)/,"")
;t.setAttribute("href",n)}(t.firstElementChild)}var Bo=[{key:"pointsnoconfirm",
name:"Skip points confirmation",
description:"Buy points or remove a listing without the confirmation prompt.",
onpage:t.Points,category:e.Points,enabled:!1,readyStates:["interactive"],
run:()=>ue(Fo,Nn.pointsnoconfirm+" > li")}],Ro=Nn.pokerNameSelector
;function $o(t){if(!t||t.querySelector("a"))return
;const e=t.textContent?.trim()??"";if(!e)return;const n=he({
classList:"nst-pokername",href:"profiles.php?NID="+encodeURIComponent(e),
target:"_blank",innerText:e});t.textContent="",t.appendChild(n)}var Ho=[{
key:"pokername",name:"Poker profile links",
description:"Click a player name at the poker table to open their profile.",
onpage:t.Page,category:e.Casino,enabled:!1,readyStates:["interactive"],
run:pe(Nn.pokername,t=>ue($o,Ro,t)),condition:()=>"holdem"===Kn()}]
;function zo(t,e){const n=Ge(t,"items");if(Object.hasOwn(n,e.id))return!1
;const r=Object.values(n).reduce((t,e)=>Math.max(t,e.order),0);return n[e.id]={
...e,order:r+1},Xe(t,{items:n}),!0}function Uo(t,e,n){const r=ye(),a=ke()
;a.innerHTML=e.text??e.message??"",r.appendChild(a);const o=ke()
;for(const l of Object.values(e.links??{})){const t=he({
classList:[l.class,"t-blue h m-left10"].filter(Boolean).join(" "),href:l.url,
textContent:l.title});for(const e of l.attr?.trim().split(/\s+/)??[]){
const[n,r]=e.split("=");n&&void 0!==r&&t.setAttribute(n,r)}
n&&"#"===l.url&&l.class?.includes("next-act")&&t.addEventListener("click",e=>{
e.preventDefault(),t.dataset.item&&n(t.dataset.item,"1"===t.dataset.fac)
}),o.appendChild(t)}
r.appendChild(o),t.replaceChildren(r),t.classList.remove("text-nstgreen","nstGreen","nstBold")
;const i=r.querySelector(".counter-wrap");if(!i)return
;const s=+(i.dataset.time||0)
;i.innerText=[Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s%60)].join(":")
}var Wo=new Set;function Go(t,e){
zt.get(t)?.destroy(),t.classList.add("nst-quick-list"),
t.replaceChildren(...Object.values(e.items).map(t=>function(t,e){
const{id:n,name:r,quantity:a,isEquipped:o=!1}=t,i=ye({classList:"nst-quick-item"
})
;i.setAttribute("data-itemid",n),void 0!==a&&i.setAttribute("data-qty",a),e.inventory&&i.setAttribute("data-isequip",o+"")
;const s=ge({type:"button",classList:"nst-quick-use"})
;s.addEventListener("click",async t=>{t.stopPropagation();const r=e.store+":"+n
;if(Wo.has(r))return;const a=Ge(e.store,"items")[n];if(a){
Wo.add(r),s.setAttribute("aria-busy","true");try{await e.use(a)}catch{
const t=document.getElementById("nst-item-resp")
;t&&(t.textContent="Could not confirm the action. Check your items before trying again.")
}finally{Wo.delete(r),s.removeAttribute("aria-busy")}}})
;const l=e.inventory||"energy"!==r?function(t={}){return me("img",t)}({
src:`/images/items/${n}/medium.png`,alt:"",classList:"nst-quick-image"
}):me("i",{classList:"currency-points","aria-hidden":!0}),c=xe({textContent:r,
classList:"nst-quick-name"});o&&s.setAttribute("aria-label",r+" (equipped)")
;const d=ge({type:"button",classList:"nst-quick-remove",
"aria-label":"Remove "+r,textContent:"×"})
;return d.addEventListener("click",t=>{t.stopPropagation(),t.preventDefault()
;const r=Ge(e.store,"items");r?.[n]&&(delete r[n],Xe(e.store,{items:r
}),e.reload())}),s.append(l,c),i.append(s,d),i}(t,e))),new zt(t,{animation:150,
handle:".nst-quick-use",dataIdAttr:"data-itemid",store:{get:()=>function(t){
const e=Ge(t,"items");return Object.keys(e).sort((t,n)=>e[t].order-e[n].order)
}(e.store),set:t=>function(t,e){const n=Ge(t,"items");let r=!1
;e.forEach((t,e)=>{n[t]&&n[t].order!==e&&(n[t].order=e,r=!0)}),r&&Xe(t,{items:n
})}(e.store,t.toArray())}})}async function Xo(t){
const e=document.getElementById("nst-item-resp")
;e&&(e.replaceChildren(),await async function(t,e){
const{id:n}=t,r="energy"===n?"https://www.torn.com/factions.php?rfcv="+mr():"https://www.torn.com/item.php?rfcv="+mr()
;let a;a="energy"===n?{step:"armouryRefillEnergy"}:{step:"useItem",itemID:n,
fac:"1"};const o=a;try{Uo(e,await nr("POST",r,o))}catch(i){e.appendChild(ke({
innerText:["Error using item.",i].join("\n")}))}
}(t,e),e.classList.remove("nst-hidden"))}function Yo(){
const t=document.getElementById("nst-"+rn);t&&Go(t,{items:Ge(an,"items"),
store:an,inventory:!1,use:Xo,reload:Yo})}function Ko(t){
if(!(t.target instanceof Element))return
;const e=t.target.closest(".name"),n=e?.closest("ul.item-list")?.parentElement
;if(!e||!n||!/tab=armoury&sub=(medical|drugs|consumables|points)(?:&|$)/.test(n.id))return
;const r=e.closest("li")?.querySelector("img"),a=e.innerText.trim().replace(/\s+[x\u00d7]\s*[\d,]+$/i,""),o=/sub=points(?:&|$)/.test(n.id)&&/Points/i.test(a),i=o?"energy":ln(a)||a,s=o?"energy":r?.src.match(/\/items\/([1-9]\d*)(?:\/|\.|$)/)?.[1]
;s&&i&&(t.stopPropagation(),t.preventDefault(),zo("quickfaction",{id:s,name:i
})&&Yo())}var Jo=[{key:"quickfaction",name:"Faction Quick Items",
description:"Double-click item names in the armory to add them to your shortcuts.",
onpage:t.Faction,category:e.Faction,enabled:!1,readyStates:["interactive"],
run:pe(Nn.quickfaction,function(t){const e=qn("quickfactionFolded",nn,t)
;return e.parentElement?.appendChild(ye({id:"nst-item-resp",
classList:"nst-box-row nst-hidden"
})),Yo(),t.addEventListener("dblclick",Ko),()=>{
t.removeEventListener("dblclick",Ko),
zt.get(e)?.destroy(),e.closest(".nst-box")?.remove()}})}];function Vo(){
return cn((Jn().match(/ID=(\d+)/)||["","0"])[1])}var Qo=[{key:"quickghost",
name:"Ghost trade deposit",
description:"Add a button to deposit all available cash into the trade.",
onpage:t.Trade,category:e.Trade,enabled:!1,readyStates:["interactive"],
run:pe(Nn.quickghost,function(t){const e=ye({classList:"nst-ghost-wrap"}),n=ge({
innerText:"Deposit all cash",type:"button",classList:"nst-button"})
;return n.addEventListener("click",async()=>{if(!n.disabled&&t.isConnected){
n.disabled=!0;try{await async function(t){const e=Vo();if(!e)return
;const n=await async function(){const t=Vo();if(!t)return 0
;const e=`https://www.torn.com/trade.php?step=getFullMoney&ID=${t}&rfcv=${mr()}`
;try{const t=await fetch(e,{method:"GET",headers:{
"x-requested-with":"XMLHttpRequest"}});if(!t.ok)return 0;const n=await t.json()
;if("number"!=typeof n&&"string"!=typeof n)return 0;const r=(n+"").trim()
;if(!/^\$?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(r))return 0;const a=cn(r)
;return Number.isSafeInteger(a)?a:0}catch(n){
return ie("Failed to fetch trade money:",n),0}}()
;if(!t.isConnected||Vo()!==e||!n)return
;const r="https://www.torn.com/trade.php?rfcv="+mr(),a=new URLSearchParams({
step:"view",ID:e+"",ajax:"true",amount:n+"",sub_step:"addmoney2"});try{
await fetch(r,{method:"POST",headers:{"x-requested-with":"XMLHttpRequest"},
body:a})}catch(o){ie("Failed to deposit ghost money:",o)}}(t)}finally{
n.disabled=!1}}
}),e.appendChild(n),t.insertAdjacentElement("beforebegin",e),()=>e.remove()})
}],Zo=["Primary","Secondary","Melee","Temporary"],ti=["Medical","Drug","Energy Drink","Alcohol","Candy","Booster","Supply Pack",...Zo],ei=""
;async function ni(t,e,n=!1){const{id:r}=t
;Uo(e,await nr("POST","https://www.torn.com/item.php?rfcv="+mr(),{
step:"useItem",itemID:r+"",item:r+"",...n?{fac:"1"}:{}}),(t,n)=>ni({id:t},e,n)),
ai()}async function ri(t){
const{category:e}=t,n=document.getElementById("nst-item-resp")
;n&&(n.replaceChildren(),Zo.includes(e??"")?await async function(t,e){
const{id:n,strangeID:r}=t,a={step:"actionForm",item_id:n,type:"5",
action:"equip",item:n,id:r??"",confirm:"1"};let o=t?.isEquipped
;if(o)return e.textContent="Already equipped",
void e.classList.remove("text-nstgreen")
;if(e.innerHTML=await nr("POST","https://www.torn.com/item.php?rfcv="+mr(),a)+"",
o=!!e.innerText?.match(/ equipped/),!o)return;e.classList.add("text-nstgreen")
;const i=Ge(en,"items");i?.[n]&&(Object.values(i).forEach(t=>{
"isEquipped"in t&&(t.isEquipped=!1)}),i[n].isEquipped=o,Xe(en,{items:i}),ai())
}(t,n):await ni(t,n))}function ai(){const t=document.getElementById("nst-"+tn)
;if(!t)return;const e=Ge(en,"items"),n=JSON.stringify(e);n!==ei&&(ei=n,Go(t,{
items:e,store:en,inventory:!0,use:ri,reload:ai}))}function oi(t){
const e=t.target;if(!/name-wrap/.test(e.className))return
;const n=e.closest("li");if(!n)return;const r=function(t){
const e=t?.dataset?.item,n=t?.dataset?.qty,r=t?.dataset?.category??"",a=t?.querySelector('.cont-wrap ul [class*="equipped"]')?.getAttribute("data-id")??"",o=ln((t?.querySelector(".title-wrap .name-wrap .name"))?.innerText??"")
;return e&&r&&ti.includes(r)?{id:e,name:o,quantity:n,category:r,strangeID:a,
isEquipped:!1}:null}(n);r&&zo("quickitem",r)&&ai()}var ii=[{key:"quickitem",
name:"Quick Items",
description:"Double-click item names to add inventory shortcuts for use or equipment.",
onpage:t.Items,category:e.Items,enabled:!1,readyStates:["interactive"],
run:pe(Nn.quickitem,function(t){
const e=qn("quickitemsFolded",Ze,(t?.parentElement)?.querySelector("div.equipped-items-wrap")??t)
;return e?.parentElement?.appendChild(ye({id:"nst-item-resp",
classList:"nst-box-row"})),ai(),t.addEventListener("dblclick",oi),()=>{
t.removeEventListener("dblclick",oi),
zt.get(e)?.destroy(),e.closest(".nst-box")?.remove(),ei=""}})}];function si(t){
return t?.parentElement}function li(t,e){
const{item:n,selector:r,reg:a}=e,o=Ge("quickjail",n)??!1,i=si(t);if(!i)return
;const s=function(t,e){return t.querySelector("a."+e)}(i,r);if(!s)return
;const l=s.getAttribute("href");if(!l)return
;const c=RegExp(a+"$","g"),d=RegExp(a+"1$","g"),u=o?l.replace(c,a+"1"):l.replace(d,a)
;l!==u&&s.setAttribute("href",u)}function ci(t){
const e=+(Ge("quickjail","score")??"0"),n=si(t);if(!n)return
;const r=t.querySelector("span.time"),a=t.querySelector("span.level")
;if(!r||!a)return
;const o=(r.innerText||"").split(" ").reduce((t,e)=>e.endsWith("h")?t+60*+e.replace("h",""):e.endsWith("m")?t+ +e.replace("m",""):t,0),i=function(t){
return cn(t.innerText.match(/\d+/g)?.join()??"0")}(a)*o,s=i>=e&&0!==e
;t.setAttribute("title","score: "+dn(i)),n.style.display=s?"none":"",li(t,{
item:"bail",selector:"bye",reg:"buy"}),li(t,{item:"bust",selector:"bust",
reg:"breakout"})}var di="span.info-wrap",ui=[{key:"quickjail",name:"Quick Jail",
description:"Filter prisoners and use bail and bust shortcuts.",onpage:t.Jail,
category:e.Jail,enabled:!1,readyStates:["interactive"],
run:pe(Nn.quickjail,function(t){
const e=qn("quickjailFolded","Quick Jail",t.parentElement),n=()=>{
t.querySelectorAll(di).forEach(ci)},r=ye({classList:"nst-box-column"}),a=ye({
classList:"nst-box-column"});e.append(r,a),gn({elem:r,key:"jailscore",
title:"Jail Score",cback:n}),[{key:"quickbust",title:"Quick Bust"},{
key:"quickbail",title:"Quick Bail"}].forEach(({key:t,title:e})=>{
const r=un(e),o={key:t,id:"nst-"+r,value:r};a.appendChild(vn(o,e,"",n))})
;const o=ue(ci,di,t);return()=>{o(),e.closest(".nst-box")?.remove()}})
}],pi=new WeakSet;async function fi(t){const e=t.parentElement?.parentElement
;if(!e)return;const n=await lo()
;if(!n?.refills||!e.isConnected||!e.contains(t))return
;const r=!!t.closest(Nn.refillreminder),a=r?n.refills.energy:n.refills.nerve
;t.classList.toggle(r?"text-nstgreen":"text-nstred",!a)
;const o=Ge("refillreminder","links")
;if(t.title=(r?"Energy":"Nerve")+" refill "+(a?"used.":"available.")+(o?r?" Open the gym.":" Open crimes.":""),
!o)return;if(e.removeAttribute("href"),pi.has(e))return;pi.add(e)
;const i=r?"https://www.torn.com/gym.php":"https://www.torn.com/crimes.php"
;e.addEventListener("click",()=>window.open(i,"_blank"))}var mi=[{
key:"refillreminder",name:"Refill reminders",
description:"Highlight unused energy and nerve refills. Optionally link the bars to the gym and crimes.",
onpage:t.All,category:e.All,enabled:!1,readyStates:["interactive"],
run:()=>ue(fi,`:is(${Nn.refillreminder}, [class*="bar"][class*="nerve"]) p[class^="barName"]`)
}];function hi(t){if(!t)return;const e=t.parentElement;t.remove(),e?.remove()}
var gi=[{key:"removeuglyimage",name:"Hide item previews",
description:"Hide canvas images on the Items page.",onpage:t.Items,
category:e.Items,enabled:!1,readyStates:["loading"],
run:()=>ue(hi,Nn.removeuglyimage)}];function yi(t){const e=t.parentElement
;if(t.nodeType===Node.TEXT_NODE&&t.nodeValue&&(!e||!e.isContentEditable)){
const e=t.nodeValue
;e?.includes("Natural Selection")&&(t.nodeValue=e.replaceAll("Natural Selection","NS"))
}}function bi(t){const e=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,null)
;let n=e.currentNode;for(;n;)yi(n),n=e.nextNode()}
var vi,wi=pe("#map",function(t){bi(t);const e=new MutationObserver(t=>{
for(const e of t)e.addedNodes.forEach(bi),"attributes"===e.type&&bi(e.target)})
;return e.observe(t,{childList:!0,subtree:!0,attributes:!0}),()=>e.disconnect()
});function ki(t){bi(t),wi()}var xi=[{key:"renameterritory",
name:"Shorten territory names",
description:"Replace Natural Selection with NS on the city map.",onpage:t.City,
category:e.City,enabled:!1,readyStates:["interactive"],
run:()=>de(ki,Nn.renameterritory)}],Si={};function Ci(){
const t=document.querySelector('div[class^="joinWrap"] div[class^="rowsWrap"]')
;t&&0!==t.children.length&&Array.from(t.children).forEach(t=>{
const e=t,n=e.getAttribute("id");if(!n)return;Si[n]||(Si[n]=ka())
;const r=function(t){const e=900-(ka()-t);return e>0?fn(e):"Expired"
}(Si[n]),a=e.querySelector('div[class^="betBlock"]');if(!a)return
;const o=a.getAttribute("aria-label");if(!o)return
;const i=o.split(":")[1]?.trim();if(!i)return;const s=`${"$"+dn(cn(i))}\n${r}`
;a.innerText!==s&&(a.innerText=s)})}var Ei=[{key:"rrtimeout",
name:"Russian roulette countdown",
description:"Show the time left to join each game beside the bet.",
onpage:t.Page,category:e.Casino,enabled:!1,readyStates:["interactive"],
route:()=>"russianRoulette"===Kn()?"russianRoulette":void 0,run:(t,e)=>{
Lr(t=>async function(t,e){const n=await t.clone().json()
;if(e.aborted||"lobby"!==n?.step)return t;const r=n.data;Si={}
;for(const a of Object.values(r)){const{ID:t,timeCreated:e}=a
;void 0!==t&&void 0!==e&&(Si[t]=e)}return vi?.(),vi=xa(Ci),t}(t,e),Nn.rrmitm,e),
e.addEventListener("abort",()=>{vi?.(),vi=void 0,Si={}},{once:!0})}}]
;function Li(t){
if(!t.firstElementChild?.classList.contains("item-cont-wrap"))return
;const e=t.querySelectorAll(".bonus-attachment-icons");if(!e.length)return
;const n=t.querySelector("p.t-gray-6");if(!n)return
;const r=document.createDocumentFragment();e.forEach((t,e)=>{
e&&r.appendChild(document.createElement("br")),r.append(mn(t.title))
}),n.replaceChildren(r)}var Di=[{key:"rwbonusauction",name:"Ranked War bonuses",
description:"Show RW bonuses next to item names without opening a tooltip.",
onpage:t.Auction,category:e.Auction,enabled:!1,readyStates:["loading"],
run:pe(Nn.rwbonusauction,function(t){return ue(Li,"li",t)})}];function Ti(t){
const e="radiation"===(n=t.className.split("-"))[3]?"radiation":{full:"EOD",
negative:"Delta",sentinel:"defense",vanguard:"dex"}[n[2]]??n[2];var n
;const r=t.parentElement,a=r?.parentElement
;a&&!a.classList.contains("nst-rw-bazaar")&&a.classList.add("nst-rw-bazaar"),
r&&!r.querySelector("span")&&(r.appendChild(xe({textContent:e
})),r.appendChild(me("br",{})))}function Ai(t){
ue(Ti,':is([class*="itemsContainner"], [class*="row"]) [class*="iconBonuses"] > div > i',t)
}var Ii=[{key:"rwbonusbazaar",name:"Ranked War bonuses",
description:"Show RW bonuses next to item names without opening a tooltip.",
onpage:t.Bazaar,category:e.Bazaar,enabled:!1,readyStates:["loading"],
run:()=>de(Ai,Nn.rwbonusbazaar)}];function Pi(t){
if(t.classList.contains("nst-rw-display"))return;const e=mn(t.title)
;t.classList.add("nst-rw-display"),t.appendChild(xe({textContent:e
})),t.insertAdjacentElement("afterend",me("br",{}))}var _i=[{
key:"rwbonusdisplay",name:"Ranked War bonuses",
description:"Show RW bonuses next to item names without opening a tooltip.",
onpage:t.DisplayCase,category:e.DisplayCase,enabled:!1,
readyStates:["interactive"],run:pe(Nn.rwbonusdisplay,function(t){
return ue(Pi,".bonus-attachment-icons",t)})}];function qi(t){const e=ye({
classList:"nst-rw-show-wrap"})
;for(const n of Array.from(t.children))n instanceof HTMLElement&&n.title&&e.appendChild(ye({
classList:"nst-rw-single",textContent:mn(n.title)}))
;return e.childElementCount?e:null}function Mi(t){
const e=t.querySelector("ul.bonuses"),n=t.querySelector(Mn.itemName),r=e?.querySelector("li.bonus")??e?.lastElementChild
;if(!n)return;const a=r&&qi(r)
;a?n.dataset.nstBonuses=Array.from(a.children,t=>t.textContent).join(", "):delete n.dataset.nstBonuses
}var Oi=[{key:"rwbonusfaction",name:"Ranked War bonuses",
description:"Show RW bonuses next to item names without opening a tooltip.",
onpage:t.Faction,category:e.Faction,enabled:!1,readyStates:["interactive"],
run:pe(Nn.rwbonusfaction,function(t){const{weapons:e,armor:n,itemList:r}=Mn
;return ue(Mi,`:is(${[e,n,'[id*="armoury-weapons"], [id*="armoury-armour"]'].join(", ")}) ${r} > li`,t,"updates",["title"])
})}];function Ni(t){const e=t.querySelector(".name-wrap")
;if(!e||e.classList.contains("nst-rw-show"))return
;const n=t.querySelector("ul.bonuses-wrap")?.lastElementChild;if(!n)return
;const r=qi(n);r&&(e.classList.add("nst-rw-show"),e.appendChild(r))}var ji=[{
key:"rwbonusitems",name:"Ranked War bonuses",
description:"Show RW bonuses next to item names without opening a tooltip.",
onpage:t.Items,category:e.Items,enabled:!1,readyStates:["loading"],
run:pe(Nn.rwbonusitems,function(t){return ue(Ni,"#category-wrap > ul > *",t)})
}],Fi=["Strength","Defense","Speed","Dexterity","Total"];function Bi(t){
return!!t&&"object"==typeof t&&!Array.isArray(t)}async function Ri(t,e){
if(!t)throw Error("Missing TornStats key")
;const n=await nr("GET",`https://www.tornstats.com/api/v2/${encodeURIComponent(t)}${e}`)
;if(!Bi(n))throw Error("Invalid TornStats response");return n}function $i(t){
return("number"==typeof t||"string"==typeof t&&""!==t.trim())&&Number.isFinite(+t)
}
var Hi=new Set(["1402a5","1c2b3b","1f6fae","21d210","21d476","257b50","258d3f","259d63","279b7d","2ac242","4cffd","30a6cc","2116d2","2770ca"]),zi=new Set(["253d","2de3","2d3d","235f","5416","5015"])
;function Ui(t={}){const e=$e(t)?He("userdata"):t;return e?"profile"in e?{
playerId:e.profile?.id,factionId:e.profile?.faction_id??0}:{
playerId:e.player_id,factionId:e.faction?.faction_id}:{}}function Wi(t={},e){
if(16!==(e??He("apikey")+"").length)return!1;const n=$e(t)?He("userdata"):t
;if($e(n))return!1;const{playerId:r,factionId:a}=Ui(n);return function(t,e){
return Hi.has(pn(e))||zi.has(pn(t))}(+a,+r)}function Gi(t){return!!Wi()&&ze(t)}
var Xi=[7,31],Yi=["Stat","Them","You"],Ki={xantaken:"Xanax taken",
refills:"Refills",useractivity:"Activity",criminaloffenses:"Criminal offenses",
rankedwarhits:"Ranked war hits",energydrinkused:"Energy drinks used"}
;function Ji(t,e){const n=t[e]??("energydrinkused"===e?t.enerydrinkused:void 0)
;if("number"!=typeof n&&("string"!=typeof n||!n.trim()))return;const r=+n
;return Number.isFinite(r)?r:void 0}
var Vi,Qi="nst-table-cell nst-table-cell-head";function Zi(t,e){
return"useractivity"===t?(e/60).toFixed(2)+" min":""+e.toFixed(2)}
function ts(t,e){return t>e?"text-nstred":t<e?"text-nstgreen":"text-nsttorntext"
}function es(t){return document.getElementById(t)||null}function ns(t,e,n=5){
t.replaceChildren();const r=me("tr",{classList:"nst-table-row nst-center"
}),a=me("td",{innerText:e,classList:"nst-table-cell text-nsttorntext",colSpan:n
});r.appendChild(a),t.appendChild(r)}function rs(t,e={}){const n=me("tr",e)
;return t.forEach(t=>n.appendChild(t)),n}function as(t,e="",n={}){
return me("td",{textContent:t,classList:"nst-table-cell "+e,...n})}var os,is=[{
key:"statspies",name:"Stat Spies",
description:"Show TornStats comparisons and spy reports on player profiles.",
onpage:t.Profile,category:e.Profile,enabled:!1,readyStates:["interactive"],
run:pe(`.profile-wrapper:has(${Nn.statspies})`,function(t){const e=function(t){
const e=qn("statspiesFolded","Stat Spies",t),n=ye({id:"nst-compare",
classList:"nst-table-wrap"}),r=ye({id:"nst-spies",classList:"nst-table-wrap"})
;if(n.appendChild(me("table",{id:"nst-compare-table",classList:"nst-table"
})),r.appendChild(me("table",{id:"nst-spies-table",classList:"nst-table"
})),e.appendChild(n),e.appendChild(r),Gi("statspiesavg")){const t=ye({
id:"nst-spies-avg",classList:"nst-table-wrap"});t.appendChild(me("table",{
id:"nst-avg-table",classList:"nst-table"})),e.appendChild(t)}return e
}(t),n=Yn("XID")??"",r=()=>t.isConnected&&e.isConnected&&(Yn("XID")??"")===n
;return le(()=>async function(t,e){
const n=es("nst-compare-table"),r=es("nst-spies-table");n&&ns(n,"Loading...",3),
r&&ns(r,"Loading...",3);const a=await async function(t){const e=He("tsapikey")
;if("string"!=typeof e||!e)return{error:"Add a TornStats key in NST settings."}
;if(!/^[1-9]\d*$/.test(t))return{error:"Invalid player ID."};try{
const n=await Ri(e,"/spy/user/"+t),r=Bi(n.compare)?n.compare:void 0,a=n.spy??r?.spy
;if(!1===n.status||!r&&!Bi(a))return{error:"Could not load TornStats data."}
;const o={}
;if(!0===r?.status&&Bi(r.data)&&(o.comparison=Object.fromEntries(Object.entries(r.data).flatMap(([t,e])=>Bi(e)&&$i(e.amount)&&$i(e.difference)?[[t,{
amount:+e.amount,difference:+e.difference}]]:[]))),Bi(a)&&!0===a.status){
const t={}
;if("string"==typeof a.difference&&(t.difference=a.difference),$i(a.target_score)&&+a.target_score>=0&&(t.targetScore=+a.target_score),
$i(a.your_score)&&+a.your_score>=0&&(t.yourScore=+a.your_score),
$i(a.fair_fight_bonus)){const e=+a.fair_fight_bonus
;e>=1&&e<=3&&(t.fairFightBonus=e)}for(const e of Fi){
const n=e.toLowerCase(),r="delta"+e
;$i(a[n])&&(t[n]=+a[n]),$i(a[r])&&(t[r]=+a[r])}o.spy=t}return o}catch{return{
error:"Could not load TornStats data. Try again later."}}}(t);if(!e())return
;if("error"in a?(n&&ns(n,a.error,3),
r&&ns(r,a.error,3)):(a.comparison?function(t){const e=es("nst-compare-table")
;if(!e)return;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(rs(Yi.map(t=>me("th",{innerText:t,classList:Qi})),{
classList:"nst-table-row nst-center nst-nodrag"}));let r=!1
;for(const[a,o]of Object.entries(t??{})){if(!o)continue;r=!0
;const t=+o.amount||0,e=+o.difference||0,i=e>0?"text-nstgreen":e<0?"text-nstred":"text-nsttorntext",s=rs([as(a,"text-nsttorntext"),as(dn(t),"text-nsttorntext"),(()=>{
const n=as(dn(t+e));return n.classList.add(i),n})()],{classList:"nst-table-row",
"data-id":a});n.appendChild(s)}r?(n.appendChild(rs([(()=>{const t=me("td",{
classList:"nst-table-cell",colSpan:3});return t.appendChild(he({
href:"https://www.tornstats.com/settings/script",target:"_blank",
classList:"t-blue nst-nodrag",innerText:"Change your script settings here"})),t
})()],{classList:"nst-table-row nst-nodrag nst-center"
})),e.appendChild(n),e.rows.length>1&&new zt(e,{animation:150,
filter:".nst-nodrag",store:{get:()=>Ge("statspies","compare")??Object.keys(t),
set:t=>{Xe("statspies",{compare:t.toArray()})}}
})):ns(e,"No comparison data available.",3)
}(a.comparison):n&&ns(n,"No comparison data available.",3),a.spy?function(t){
const e=es("nst-spies-table");if(!e)return;e.replaceChildren()
;const n=document.createDocumentFragment();n.appendChild(rs(Yi.map(t=>me("th",{
innerText:t,classList:Qi})),{classList:"nst-table-row nst-center"
})),n.appendChild(rs([me("td",{classList:"nst-table-cell text-nsttorntext",
colSpan:3,innerText:"Last Update: "+(t?.difference??"")})],{
classList:"nst-table-row nst-nodrag nst-center"}));let r=!1;for(const s of Fi){
const e=+t[s.toLowerCase()]||0,a=+t?.["delta"+s]||0;if(!e&&!a)continue;r=!0
;const o=a>0?"text-nstgreen":a<0?"text-nstred":"text-nsttorntext",i=rs([as(s,"text-nsttorntext"),as(dn(e),"text-nsttorntext"),(()=>{
const t=as(dn(e+a));return t.classList.add(o),t})()],{classList:"nst-table-row"
});n.appendChild(i)}const{targetScore:a,yourScore:o,fairFightBonus:i}=t
;if(void 0!==a||void 0!==o){r=!0
;const t="text-nsttorntext",e=void 0!==a&&void 0!==o?ts(a,o):t
;n.appendChild(rs([as("Battle Score",t,{
title:"Sum of the square roots of Strength, Defense, Speed and Dexterity. Shown rounded."
}),as(void 0===a?"—":dn(a),t),as(void 0===o?"—":dn(o),e)],{
classList:"nst-table-row"}))}
void 0!==i&&(r=!0,n.appendChild(rs([as("Fair Fight","text-nsttorntext",{
title:"Estimated respect multiplier from TornStats using the latest available spy."
}),as(i.toFixed(2)+"x","text-nsttorntext nst-center",{colSpan:2})],{
classList:"nst-table-row"
}))),r?e.appendChild(n):ns(e,"No spy data available.",3)
}(a.spy):r&&ns(r,"No spy data available.",3)),!Gi("statspiesavg"))return
;const o={them:{},you:{}},i=es("nst-avg-table")
;i&&ns(i,"Loading...",1+2*Xi.length);try{await Promise.all(Xi.map(async e=>{
const[n,r]=await Promise.all([Wa({playerID:t,selection:"personalstats",days:e
}),Wa({playerID:Ui().playerId,selection:"personalstats",days:e})])
;o.them[e]=n||{},o.you[e]=r||{}})),e()&&function(t){const e=es("nst-avg-table")
;if(!e)return;e.replaceChildren()
;const n=document.createDocumentFragment(),r=[me("th",{innerText:"Stat",
classList:Qi}),...Xi.flatMap(t=>[me("th",{innerText:`Them (${t}d)`,classList:Qi
}),me("th",{innerText:`You (${t}d)`,classList:Qi})])];n.appendChild(rs(r,{
classList:"nst-table-row nst-center"}));let a=!1
;for(const[o,i]of Object.entries(Ki)){const e=[as(i,"text-nsttorntext")]
;for(const n of Xi){const r=t.them?.[n]??{},i=t.you?.[n]??{},s=Ji(r,o),l=Ji(i,o)
;void 0===s&&void 0===l||(a=!0)
;const c=void 0===s?"—":Zi(o,s),d=void 0===l?"—":Zi(o,l),u=void 0===s||void 0===l?"text-nsttorntext":ts(s,l)
;e.push(as(c,"text-nsttorntext"),as(d,u))}n.appendChild(rs(e,{
classList:"nst-table-row"}))}
a?e.appendChild(n):ns(e,"No average stats available.",1+2*Xi.length)}(o)
}catch(s){
e()&&i&&ns(i,["Error loading average stats.",s].join("\n"),1+2*Xi.length)}
}(n,r))(void 0),()=>{const t=e.querySelector("#nst-compare-table")
;t&&zt.get(t)?.destroy(),e.closest(".nst-box")?.remove()}})},{
key:"statspiesavg",name:"Stat Spies averages",
description:"Add 7-day and 31-day activity comparisons. Requires Stat Spies.",
onpage:t.Profile,category:e.Profile,enabled:!1,readyStates:["interactive"],
run:()=>{}}],ss={life:"Life",wall:"Wall",revive:"Revive",hosp:"Hospital",
la:"Last action"},ls=Object.keys(ss),cs={},ds={life:"",wall:"",revive:"",
hosp:"",la:""},us={life:t=>t+"%",wall:t=>t?"ON":"OFF",revive:t=>t?"ON":"OFF",
hosp:t=>+t<=ka()?"OUT":fn(+t-ka()),la:t=>fn(ka()-+t)||"Just now"};function ps(){
ls.forEach(t=>{const e=cs[t];if(!e)return;const n=us[t](ds[t])??""
;e.innerText!==n&&(e.innerText=n)})}var fs,ms=[{key:"targetstatus",
name:"Target status",
description:"Show life, hospital time, revive status and last action on the attack page.",
onpage:t.Page,category:e.Fight,enabled:!1,readyStates:["interactive"],
route:()=>"attack"===Kn()?Yn("user2ID")??"attack":void 0,run:(t,e)=>{let n
;ds.life="",Lr(t=>async function(t,e){if(!t.ok)return t
;const n=await t.clone().json().catch(()=>null);if(e.aborted)return t
;const r=na(n?.DB?.usersLife?.defender?.lifeBar)
;return void 0!==r&&(ds.life=r,ps()),t}(t,e),Nn.fightmitm,e)
;const r=fe(Nn.targetstatus,t=>{let r=!0;return le(async()=>{
n??=async function(t){try{const n=await(e=Yn("user2ID")??"",ir("user",{id:e,
selections:"profile,icons"
},t=>sr(t)&&t.profile.id===+e&&Array.isArray(t.icons)&&t.icons.every(t=>"string"==typeof t?.title)))
;if(t.aborted||!n.ok)return!1
;const{profile:r,icons:a}=n.data,o=ur(n.data),i=r.last_action.timestamp,{current:s,maximum:l}=r.life,c=r.revivable,d=a.some(t=>/territory war/i.test(t.title+" "+(t.description??"")))
;return""===ds.life&&(ds.life=l?Math.floor(s/l*100):0),
ds.wall=d,ds.revive=c,ds.hosp=o,ds.la=i,!0}catch(n){
return ie("Failed to fetch target status data:",n),!1}var e
}(e),await n?r&&!e.aborted&&t.isConnected&&function(t){
if(document.querySelector("#nst-target-status"))return
;const e=t?.parentElement,n=e?.parentElement,r=n?.parentElement
;if(!n||!e||!r)return;const a=ye({id:"nst-target-status",
classList:"nst-status-wrap"})
;a.style.position="absolute",a.style.top=n.offsetTop+2+"px",
a.style.left=n.offsetLeft+e.offsetLeft+10+"px",a.appendChild(function(){
const t=me("table",{id:"nst-status-table",classList:"nst-table"}),e=me("tr",{
classList:"nst-table-row nst-center"});ls.forEach(t=>e.appendChild(me("th",{
textContent:ss[t],classList:"nst-table-cell nst-table-cell-head"
}))),t.appendChild(e);const n=me("tr",{classList:"nst-table-row"})
;return ls.forEach(t=>{const e=me("td",{
classList:"nst-table-cell text-nsttorntext"}),r=ye({id:"nst-status-"+t,
classList:"nst-status-item"});e.appendChild(r),n.appendChild(e),cs[t]=r
}),t.appendChild(n),ps(),t}()),r.appendChild(a),Vi?.(),Vi=xa(ps)}(t):n=void 0
})(void 0),()=>{
r=!1,Vi?.(),Vi=void 0,document.getElementById("nst-target-status")?.remove()
;for(const t of ls)delete cs[t]}});e.addEventListener("abort",r,{once:!0})}}]
;function hs(t,e,n=()=>!0){let r,a=!0,o=!1;const i=le(async()=>{
if(!o&&t.isConnected&&n()){if(!r){o=!0;try{os??=async function(){
const t=await fr()
;if(t.ok)return new Map(t.data.items.map(t=>[t.name,t.value.market_price]))
}().finally(()=>{os=void 0}),r=await os}finally{o=!1}}
a&&t.isConnected&&r&&(e(r),s.takeRecords())}}),s=new MutationObserver(i)
;return s.observe(t,{childList:!0,subtree:!0,characterData:!0}),i(void 0),()=>{
a=!1,s.disconnect()}}function gs(t){
const e=t.match(/^[x\u00d7]\s*([\d,]+)\s+|\s+[x\u00d7]\s*([\d,]+)$/i)
;if(!e)return{name:t,quantity:1};const n=e[1]??e[2],r=+n.replaceAll(",","")
;return!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(n)||!Number.isSafeInteger(r)||r<=0?{
name:t,quantity:1}:{name:t.replace(e[0],"").trim(),quantity:r}}var ys=[{
key:"tradevalue",name:"Trade value",
description:"Show the market value of items offered by the other player.",
onpage:t.Trade,category:e.Trade,enabled:!1,readyStates:["interactive"],
run:pe(Nn.tradevalue,function(t){const e=".user.right li.color2 ul li",n=ye({
classList:"nst-trade-value"}),r=hs(t,r=>{const a=t.querySelectorAll(e)
;if(!a.length)return void n.remove();let o=0,i=0;for(const t of a){
const e=t.querySelector(".name")?.firstChild?.textContent?.trim();if(!e)continue
;const{name:n,quantity:a}=gs(e),s=r.get(n);void 0===s?i++:o+=s*a}
n.textContent="MV: $"+dn(o),
i&&(n.textContent+=" ("+i+" unpriced)"),n.isConnected||t.before(n)
},()=>n.isConnected||!!t.querySelector(e));return()=>{r(),n.remove()}})
}],bs=new Map,vs=0;function ws(t){
const e=t.querySelector(".nst-intercept"),n=t.textContent.trim(),r=bs.get(n)
;if(!r)return void(e&&e.replaceWith(...e.childNodes))
;const a="loader.php?sid=attack&user2ID="+r
;e?.getAttribute("href")!==a&&t.replaceChildren(he({
classList:"nst-intercept text-nsttorntext",href:a,target:"_blank",textContent:n
}))}async function ks(t){
const e=++vs,n=(await t.clone().json().catch(()=>null))?.currentFightStatistics
;return n&&e===vs?(bs=function(t){const e=new Map
;return Object.values(t).forEach(t=>{
"object"==typeof t&&null!==t&&"playername"in t&&"string"==typeof t.playername&&"userID"in t&&/^[1-9]\d*$/.test(t.userID+"")&&e.set(t.playername,t.userID+"")
}),e
}(n),fs?document.querySelectorAll(Nn.interceptSelector).forEach(ws):fs=fe('ul[class^="participants"]',t=>ue(ws,Nn.interceptSelector,t,"updates")),
t):t}var xs=[{key:"warintercept",name:"Intercept attack links",
description:"Open an attack page from a participant name in the fight list.",
onpage:t.Loader,category:e.Fight,enabled:!1,readyStates:["interactive"],
run:()=>Lr(ks,Nn.fightmitm),condition:()=>"attack"===Kn()}],Ss={
"Small Arms Cache":20,"Melee Cache":30,"Medium Arms Cache":50,
"Heavy Arms Cache":70,"Armor Cache":60
},Cs=/^(\d+|\d{1,3}(?:,\d{3})+)\s*[x\u00d7]\s+(.+)$/i;function Es(t,e){
const n=t.match(Cs);if(!n)return null;const r=+n[1].replaceAll(",","")
;if(!Number.isSafeInteger(r)||r<=0)return null;const a=n[2]
;return Object.hasOwn(Ss,a)?{qty:r,value:e.get(a),bb:Ss[a]}:null}
function Ls(t,e){let n=0,r=0,a=0,o=0;for(const i of t){const t=Es(i,e)
;t&&(r+=t.qty,void 0===t.value?n+=t.qty:a+=t.value*t.qty,o+=t.qty*t.bb)}return{
totalQty:r,totalValue:a,totalBB:o,unpriced:n}}var Ds=[{key:"warvalue",
name:"War reward value",
description:"Show the cache count, Bunker Bucks and market value in ranked war reports.",
onpage:t.War,category:e.War,enabled:!1,readyStates:["interactive"],
run:pe(Nn.warvalue,function(t){const e=t.parentElement,n=hs(e,t=>{
for(const n of e.children){
const e=n.querySelector(".nst-war-value"),{totalQty:r,totalValue:a,totalBB:o,unpriced:i}=Ls(Array.from(n.childNodes).filter(t=>t!==e).map(t=>t.textContent).join("").split(/,(?!\d{3}(?:,|\s*[x\u00d7]))/i).map(t=>t.trim()),t),s=i?` (${dn(i)} unpriced)`:"",l=`caches: ${dn(r)} | BB: ${dn(o)} | MV: $${dn(a)}${s}`
;e?e.textContent!==l&&(e.textContent=l):n.append(ye({classList:"nst-war-value",
textContent:l}))}});return()=>{
n(),e.querySelectorAll(".nst-war-value").forEach(t=>t.remove())}}),
condition:()=>"rankreport"===(Yn("step")||void 0)}];function Ts(t){
const e=t.firstElementChild,n=e?.classList.contains("nst-icon-noff"),r=t.classList.contains("active"),a=t.classList.contains("disabled"),o=t.style.pointerEvents,i=t.getAttribute("aria-disabled"),s=t=>{
t.preventDefault(),t.stopImmediatePropagation()}
;return t.addEventListener("click",s,!0),t.setAttribute("aria-disabled","true"),
e?.classList.add("nst-icon-noff"),
t.classList.add("disabled"),t.classList.remove("active"),
t.style.pointerEvents="none",()=>{
t.removeEventListener("click",s,!0),null===i?t.removeAttribute("aria-disabled"):t.setAttribute("aria-disabled",i),
n||e?.classList.remove("nst-icon-noff"),
a||t.classList.remove("disabled"),r&&t.classList.add("active"),
"none"===t.style.pointerEvents&&(t.style.pointerEvents=o)}}
var As=pe(Nn.noff,t=>{const e=xe({classList:"nst-title-noff",
innerText:"Fellow NS member, do not mug!"});let n,r=null;function a(){
if(!t.isConnected)return
;const a=t.querySelector('a[href*="/factions"], a[href^="factions.php"]'),o=a?+new URL(a.href).searchParams.get("ID"):0,i=o>0&&zi.has(pn(o))
;i?e.isConnected||document.querySelector(Nn.profileLeftWrapper)?.append(e):e.remove()
;const s=i?t.querySelector(".user-profile "+Nn.noffAtkButton):null
;s!==r&&(n?.(),r=s,n=s?Ts(s):void 0)}const o=new MutationObserver(a)
;return o.observe(t,{childList:!0,subtree:!0,attributeFilter:["href"]
}),a(),()=>{o.disconnect(),n?.(),e.remove()}
}),Is=Eo(".profile-mini-root "+Nn.noffAtkButton,t=>{
const e=+(t.user?.faction?.id??0);if(zi.has(pn(e)))return Ts}),Ps=[{key:"noff",
name:"Friendly fire warning",
description:"Disable the attack button for fellow NS members on profiles and mini profiles.",
onpage:t.Profile,category:e.Profile,enabled:!1,readyStates:["interactive"],
run:()=>{As(),Lr(Is,Nn.minimitm)}}],_s={},qs={},Ms=0;function Os(t){_s={},qs={}
;for(const[e,n]of Object.entries(t))7===n.nerve?_s[e]=n:5===n.nerve&&(qs[e]=n)}
var Ns=[{key:"crackingeasy",name:"Easy Cracking",
description:"Use one button for cracking and choose targets by nerve cost.",
onpage:t.Page,category:e.Crime,enabled:!1,readyStates:["loading"],run:(t,e)=>{
let n;Lr(t=>async function(t,e){
const n=await t.clone().json(),r=n.DB?.crimesByType?.targets
;if(e.aborted||!r)return t;if(Os(r),$e(r))return t
;const a=Object.values(r).sort((t,e)=>e.nerve-t.nerve)
;return Object.keys(r).forEach((t,e)=>{r[t]=a[e]
}),t.json=async()=>n,t.text=async()=>JSON.stringify(n),t}(t,e),Nn.crackmitm,e)
;const r=fe(Nn.easycrack,t=>(n?t.before(n):n=function(t,e){
const n=qn("easycrackingFolded","easy cracking",t),r=ye({
classList:"nst-box-column"}),a=kn({elem:r,key:"easycrackingnerve",
id:"nst-easy-cracking-nerve",label:"Nerve cost",options:["5","7"],optionLabels:{
"":"Both",5:"5 nerve only",7:"7 nerve only"},cback:()=>{o.innerText="crack"}
}).querySelector("select"),o=ge({id:"nst-easy-crack",type:"button",
classList:"nst-button nst-action",innerText:"crack",
onclick:t=>async function(t,e,n){const r=t.currentTarget
;if(n.aborted||!r.isConnected||r.disabled)return;const a=function(t){
const e=Object.values(_s).sort((t,e)=>+e.targetID-+t.targetID)
;if("5"!==t&&e.length){const t=e[Ms%e.length];return Ms=(Ms+1)%e.length,t}
if(Ms=0,"7"!==t)return Object.values(qs).sort((t,e)=>+e.targetID-+t.targetID)[0]
}(e);if(!a)return void(r.innerText="No matching targets");r.disabled=!0
;const o={sid:"crimesData",step:"attempt",typeID:"10",crimeID:a.crimeID+"",
value1:a.ID+"",rfcv:mr()+""},i={method:"POST",headers:{
"x-requested-with":"XMLHttpRequest"},body:new URLSearchParams(o)};try{
const t=await fetch("https://www.torn.com/page.php",i)
;if(!t.ok)throw Error("HTTP "+t.status);const e=await t.json()
;if(n.aborted)return;const o=e?.DB?.outcome
;if(!o)throw Error("Missing crime outcome")
;const s=(Array.isArray(o.rewards)?o.rewards:[]).find(t=>null!=t?.value)?.value,l=o.result||"Attempt complete",c="string"==typeof s&&s.trim()?+s:s
;if(r.innerText=Number.isFinite(c)?`${l}: ${dn(c)}`:l,5===a.nerve){
const t=Object.keys(qs).find(t=>qs[t].ID===a.ID);void 0!==t&&delete qs[t]}
}catch(s){if(n.aborted)return
;r.innerText="Check the outcome before retrying",ie(s)}finally{r.disabled=!1}
}(t,a.value,e)});return r.appendChild(o),n.appendChild(r),n.closest(".nst-box")
}(t,e),()=>n?.remove()));e.addEventListener("abort",()=>{r(),Os({}),Ms=0},{
once:!0})},route:()=>"crimes"===Kn()&&"cracking"===Jn()?"cracking":void 0
}],js='li[class^="user"]';function Fs(t){
const e=["married","company","faction"],n=function(){
const t=Object.entries(Ue("searchfilter")).filter(([t,e])=>!["enabled","folded"].includes(t)&&!0===e).map(([t])=>t)
;return t.includes("travel")&&t.push("abroad","hiding"),
t.push("fallen","federal"),t}();t.forEach(t=>{
const r=[...[...t.querySelectorAll("a[aria-label]")].filter(t=>{
const n=t.getAttribute("aria-label")?.toLowerCase()??""
;return!e.some(t=>n.includes(t.toLowerCase()))})].find(t=>{
const e=(t.getAttribute("aria-label")??"").toLowerCase()
;return[...n].some(t=>e.includes(t))});t.style.display=r?"none":""})}var Bs=[{
key:"searchfilter",name:"Player search filters",
description:"Check activity or status filters to hide matching players. Fallen and federal players are always hidden.",
onpage:t.Page,category:e.Search,enabled:!1,readyStates:["interactive"],
run:pe(Nn.searchfilter,function(t){
const e=()=>Fs(t.querySelectorAll(js)),n=function(t,e){
const n=qn("filtersFolded","Filters",t);for(const[r,a]of Object.entries({
Activity:[["onlinefilter","Online"],["idlefilter","Idle"],["offlinefilter","Offline"]],
Status:[["hospitalfilter","Hospital"],["jailfilter","Jail"],["travelfilter","Travel"]]
})){const t=ye({classList:"nst-box-column",style:"align-items: start"}),o=ye({
classList:"nst-box-item"});o.appendChild(me("b",{innerText:r})),t.appendChild(o)
;for(const[n,r]of a){const a=r+" filter",o="nst-"+un(a);t.appendChild(vn({key:n,
id:o,value:a},r,"",e))}n.appendChild(t)}return n}(t,e);e()
;const r=new MutationObserver(e=>{const n=new Set;for(const r of e){
if(!(r.target instanceof Element&&t.contains(r.target)))continue
;const e=r.target.closest(js)
;"attributes"===r.type&&e&&r.target.matches("a")&&n.add(e)
;for(const a of[...r.addedNodes,...r.removedNodes])a instanceof Element&&(e&&(a.matches("a[aria-label]")||a.querySelector("a[aria-label]"))&&n.add(e),
t.contains(a)&&(a instanceof HTMLElement&&a.matches(js)&&n.add(a),
a.querySelectorAll(js).forEach(t=>n.add(t))))}n.size&&Fs(n)})
;return r.observe(t,{childList:!0,subtree:!0,attributeFilter:["aria-label"]
}),()=>{r.disconnect(),n.closest(".nst-box")?.remove()}}),
condition:()=>/UserList/.test(Kn()??"")
}],Rs=[...Rn,...Xn,...er,...Hr,...Ur,...Yr,...Kr,...ea,...ya,...va,...wa,...Sa,...Ea,...Aa,...$a,...Ua,...Za,...io,...po,...fo,...mo,...ho,...go,...yo,...bo,...vo,...ko,...Co,...Do,...Po,...Oo,...jo,...Bo,...Ho,...Jo,...Qo,...ii,...ui,...mi,...gi,...xi,...Ei,...Di,...Ii,..._i,...Oi,...ji,...is,...ms,...ys,...xs,...Ds,...Ps,...Ns,...Bs]
;function $s(){return Object.fromEntries(Rs.map(t=>[t.key,t]))}
function Hs(t,e,n=!1){const r=document.getElementById(t);var a
;r&&((a=r).innerText="",
a.classList.remove("text-nstgreen","text-nstred"),r.innerText=e,
r.classList.toggle("text-nstgreen",n),r.classList.toggle("text-nstred",!n))}
async function zs(){const t=document.getElementById("nst-tsapikey");if(!t)return
;const e=t.value.trim()
;if(19!==e.length)return Hs("nst-ts-message","Invalid Key Length")
;const n=await async function(t){try{return!0===(await Ri(t,"")).status?null:{
error:"TornStats rejected this key."}}catch{return{
error:"Could not verify the key with TornStats. Try again later."}}}(e)
;if(n)return Hs("nst-ts-message",n.error);try{if(!(await Ve({tsapikey:e
})))return Hs("nst-ts-message","Save failed")
;t.value="",t.placeholder="Key saved",Hs("nst-ts-message","Key Saved",!0)
}catch(r){Hs("nst-ts-message",r.message||"Unknown error")}}async function Us(){
const t=document.getElementById("nst-apikey");if(!t)return
;const e=t.value.trim()
;if(16!==e.length)return Hs("nst-message","Invalid Key Length")
;const n=await pr(e);if(!1===n.ok)return Hs("nst-message",n.error)
;const r=n.data;try{
if(!Wi(r,e))return Hs("nst-message","You are not allowed, contact seintz[2460991]")
;if(!(await Ve({apikey:e,userdata:r,mugperc:dr(r)
})))return Hs("nst-message","Save failed");t.value="",t.placeholder="Key saved",
El(),Hs("nst-message","Key Saved",!0)}catch(a){
Hs("nst-message",a.message||"Unknown error")}}async function Ws(){
if(confirm("Are you sure you want to reset?"))return await Je(()=>({}))?void window.location.reload():Hs("nst-message","Reset failed")
}async function Gs(){
if(!confirm("Are you sure you want to reset your TornStats API key?"))return
;const t=document.getElementById("nst-tsapikey")
;if(t&&(t.value="",t.placeholder=""),!(await Ve({tsapikey:""
})))return Hs("nst-ts-message","Reset failed")
;Hs("nst-ts-message","TornStats API key cleared",!0)}function Xs(t){const e=ye({
classList:"nst-api-card"}),n=ye({classList:"nst-api-card-header"}),r=me("span",{
classList:"nst-api-icon",innerText:t.icon}),a=me("span",{
classList:"nst-api-card-title",innerText:t.title}),o=me("span",{
classList:"nst-api-badge "+(t.required?"nst-api-badge-required":"nst-api-badge-optional"),
innerText:t.required?"Required":"Optional"})
;if(n.appendChild(r),n.appendChild(a),
n.appendChild(o),e.appendChild(n),t.links&&t.links.length>0){const n=ye({
classList:"nst-api-links"});if(1===t.links.length){const e=he({
href:t.links[0].url,target:"_blank",innerText:t.links[0].text,
classList:t.links[0].color+" nst-bold"});n.appendChild(e)}else{const e=he({
href:t.links[0].url,target:"_blank",innerText:t.links[0].text,
classList:t.links[0].color+" nst-bold"}),r=he({href:t.links[1].url,
target:"_blank",innerText:t.links[1].text,classList:t.links[1].color+" nst-bold"
});n.append("Create a ",e," key or ",r," one")}e.appendChild(n)}
const i=me("ul",{classList:"nst-api-description-list"});t.features.forEach(t=>{
const e=me("li",{innerText:t});i.appendChild(e)}),e.appendChild(i);const s=ye({
classList:"nst-api-note",innerText:t.note});e.appendChild(s);const l=ye({
classList:"nst-api-divider"});e.appendChild(l);const c=ye({
classList:"nst-api-input-section"}),d=be({id:"nst-"+(u=t.inputName),
type:"password",classList:"nst-input nst-input-field",
"aria-label":"apikey"===u?"Torn API key":"TornStats API key",
maxLength:t.inputMaxLength,required:!0,value:""});var u
;d.setAttribute("aria-label",t.title),
He(t.inputName)&&d.setAttribute("placeholder","Key saved"),c.appendChild(d)
;const p=ye({classList:"nst-api-button-group"});t.buttons.forEach(t=>{
const e=t.variant||"primary",n=ge({id:t.id,type:"button",
classList:"secondary"===e?"nst-button nst-secondary":"nst-button",
innerText:t.text,onclick:t.onClick});p.appendChild(n)}),c.appendChild(p)
;const f=ye({id:t.messageId,classList:"nst-message"})
;return f.setAttribute("role","status"),c.appendChild(f),e.appendChild(c),e}
function Ys(t){const e=document.getElementById(t);if(!e)return
;e.replaceChildren();const r=ye({classList:"nst-api-list"}),a=ye({
classList:"nst-api-section"}),o=Xs({icon:"🔑",title:"Torn API Key",required:!0,
features:["Powers 40+ features including Quick Items, Stat Tracking, and Mission Helper","Authenticates you and unlocks all script features","Accesses: inventory, stats, cooldowns, travel status, and more","Validates user authorization and stores game data locally"],
links:[{text:"limited",url:n.tornapisetting,color:"text-nstyellow"},{
text:"custom",url:n.tornapicustom,color:"text-nstmain"}],
note:"Without this key, most features won't work.",inputName:"apikey",
inputMaxLength:16,messageId:"nst-message",buttons:[{id:"nst-login",text:"Save",
onClick:Us,variant:"primary"},{id:"nst-reset",text:"Reset",onClick:Ws,
variant:"secondary"}]});a.appendChild(o),r.appendChild(a);const i=ye({
classList:"nst-api-section"}),s=Xs({icon:"📊",title:"TornStats API Key",
required:!1,
features:['Enables "Stat Spies" feature on player profiles',"Shows battle stat comparisons (you vs target)","Displays historical spy data from TornStats database","Helps track stat changes over time"],
links:[{text:"Create your key here",url:n.tornstats+"/settings/general",
color:"text-nstmain"}],
note:"Saving verifies your key with TornStats and may update the key linked to your TornStats account.",
inputName:"tsapikey",inputMaxLength:19,messageId:"nst-ts-message",buttons:[{
id:"nst-tslogin",text:"Save",onClick:zs,variant:"primary"},{id:"nst-tsreset",
text:"Reset",onClick:Gs,variant:"secondary"}]})
;i.appendChild(s),r.appendChild(i),e.appendChild(r)}function Ks(t,...e){
const n=ye({classList:"nst-block"}),r=me("h4",{classList:"nst-block-title",
innerText:t});return n.appendChild(r),e.forEach(t=>n.appendChild(t)),n}
function Js(t,e,n=""){const r=ye({id:e,classList:"nst-outcome"})
;for(const a of Le[t])r.appendChild(wn({key:t,name:e,id:n+a,value:a}));return r}
function Vs(t){const e=document.getElementById(t);if(!e)return
;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(function(){const t=document.createDocumentFragment();return gn({
elem:t,key:"mugthreshold",title:"mug threshold",label:"Minimum mug value"
}),Ks("Mug threshold",t)
}()),n.appendChild(Ks("Default outcome",Js("outcome","outcome"),vn({key:"hold",
id:"nst-hold"},"Hold before finishing"))),n.appendChild(function(){
const t=Ue("fighterino").weapon,e=ye({id:"weapon"
}),n=document.createDocumentFragment();return Object.keys(t).forEach(t=>{
const e=ye({id:t,classList:"nst-weapon-item",innerText:t})
;e.setAttribute("data-id",t),n.appendChild(e)}),e.appendChild(n),new zt(e,{
animation:150,store:{get:()=>{const t=Ue("fighterino").weapon,e=["","","",""]
;return Object.entries(t).forEach(([t,n])=>e[n]=t),e},set:t=>{
const e=t.toArray(),n=Ue("fighterino").weapon;e.forEach((t,e)=>{
"primary"!==t&&"secondary"!==t&&"melee"!==t||(n[t]=e)}),Xe("fighterino",{
weapon:n})}}}),Ks("Weapon priority (drag to reorder)",e,vn({key:"temp",
id:"nst-temp"},"Use a temporary weapon first"),vn({key:"assaperk",
id:"nst-assaperk"},"Use Assassinate on the first turn"),vn({key:"executeperk",
id:"nst-executeperk"},"Use Execute when available"))
}()),n.appendChild(function(){const t=ye({id:"reload",classList:"nst-outcome"
}),e=document.createDocumentFragment();return e.appendChild(vn({key:"reloadone",
id:"nst-reloadone"},"Primary")),e.appendChild(vn({key:"reloadtwo",
id:"nst-reloadtwo"},"Secondary")),t.appendChild(e),Ks("Reload when empty",t)
}()),e.appendChild(n)}function Qs(t){const e=document.getElementById(t)
;if(!e)return;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(Ks("Default outcome",Js("easyoutcome","easy-outcome","easy-"))),
n.appendChild(Ks("Default weapon",Js("easyweapon","easy-weapon","easy-"),vn({
key:"easytemp",id:"nst-easy-temp"
},"Use a temporary weapon first"))),e.appendChild(n)}var Zs="nst-settings"
;function tl(t){if(!t)throw Error("Invalid NST preferences")}function el(t){
return tl(t&&"object"==typeof t&&!Array.isArray(t)),t}
var nl=["assaperk","easytemp","executeperk","refilllinks","hidecityitems","hold","quickbail","quickbust","reloadone","reloadtwo","temp","armoryfilterFolded","auctionfilterFolded","cityfindsFolded","easycrackingFolded","fighterinoFolded","quickfactionFolded","quickitemsFolded","quickjailFolded","specialgymFolded","statspiesFolded","filtersFolded","onlinefilter","offlinefilter","idlefilter","hospitalfilter","travelfilter","jailfilter"],rl=["armfarmor","armfbonuses","armfweapons","aucfarmor","aucfbonuses","aucfweapons"],al=Le.easyweapon,ol=["balboas","frontline","gym3000","isoyamas","rebound","elites"],il={
...Le,easycrackingnerve:["","5","7"],spgymone:ol,spgymtwo:ol,spgymonesel:ol,
spgymtwosel:ol};function sl(t,e){const n={}
;for(const[r,a]of Object.entries(el(t))){const t=el(a)
;tl(/^\d+$/.test(r)||!e&&"energy"===r),
tl(t.id===r&&"string"==typeof t.name),tl("number"==typeof t.order&&Number.isSafeInteger(t.order)&&t.order>=0)
;const o={id:r,name:t.name,order:t.order};if(e){
for(const e of["quantity","category","strangeID"])Object.hasOwn(t,e)&&(tl("string"==typeof t[e]),
o[e]=t[e])
;"isEquipped"in t&&(tl("boolean"==typeof t.isEquipped),o.isEquipped=t.isEquipped)
}n[r]=o}return n}function ll(t){const e={};for(const[n,r]of Object.entries(t)){
if(nl.includes(n))tl("boolean"==typeof r);else if(rl.includes(n))tl("string"==typeof r);else if(Object.hasOwn(il,n))tl("string"==typeof r&&il[n].includes(r));else if("jailscore"===n||"mugthreshold"===n)tl("number"==typeof r&&Number.isSafeInteger(r)&&r>=0);else if("tscompare"===n)tl(Array.isArray(r)&&r.every(t=>"string"==typeof t));else{
if("weapon"!==n){if("quickitems"===n||"quickfaction"===n){
e[n]=sl(r,"quickitems"===n);continue}continue}{const t=el(r)
;tl(Object.keys(t).length===al.length&&al.every((e,n)=>al.some(e=>t[e]===n)))}}
e[n]=r}return e}function cl(t,e){
const n=$s(),r=el(Object.hasOwn(t,"script")?t.script:{}),a=2===e?{}:ll(t),o={}
;for(const[s,l]of Object.entries(r)){const t=1===e?{enabled:l}:el(l)
;(2!==e||"enabled"in t)&&(tl("boolean"==typeof t.enabled),
Object.hasOwn(n,s)&&(o[s]=t.enabled))}
if(2===e)for(const[s,[l,c]]of Object.entries(De)){
if(!Object.hasOwn(r,l))continue;const t=el(r[l]);Object.hasOwn(t,c)&&(a[s]=t[c])
}const i=Ae(2===e?ll(a):a);for(const[s,l]of Object.entries(o))i[s]={...i[s],
enabled:l};return i}var dl=null;function ul(){
dl&&window.URL.revokeObjectURL(dl),dl=null}function pl(t,e,n){
t.className=n,t.replaceChildren(me("b",{textContent:e
})),t.classList.remove("nst-hidden")}function fl(t){
const e=document.getElementById(t);if(!e)return;const n=ye({
id:"nst-export-wrap",classList:"nst-backup-card"});n.append(me("h3",{
textContent:"Export settings"}),me("p",{
textContent:"Save your script settings as a JSON file. API keys are excluded."
}));const r=he({id:"nst-export-download",textContent:"Download JSON"})
;r.classList.add("nst-hidden","nst-download","text-nstmain");const a=ge({
id:"nst-export-btn",textContent:"Create backup",type:"button",
classList:"nst-button nst-action",onclick:()=>function(t){
t.classList.add("nst-hidden"),t.removeAttribute("href"),ul();try{
const t=function(){const t=cl({script:He("script")??{}},2)
;for(const e of Object.values($s()))t[e.key]={...t[e.key],
enabled:t[e.key]?.enabled??e.enabled};return JSON.stringify({format:Zs,
version:2,preferences:{script:t}},null,2)}()
;dl=window.URL.createObjectURL(new Blob([t],{type:"application/json"}))}catch{
return void alert("NST could not create the backup. Check your settings and browser download support.")
}
t.setAttribute("href",dl+"#/nst-export"),t.setAttribute("download","nst-export.json"),
t.classList.remove("nst-hidden")}(r)});n.append(a,r);const o=xe({
"aria-live":"polite"}),i=ye({id:"nst-import-wrap",classList:"nst-backup-card"})
;i.append(me("h3",{textContent:"Import settings"}),me("p",{
textContent:"Choose an NST backup to apply its settings immediately. Reload after importing."
}));const s=be({id:"nst-import-input",type:"file",accept:"application/json",
onchange:()=>function(t,e){const n=t.files;if(!n||!n[0])return
;const r=new FileReader;r.onload=async t=>{try{if(!(await async function(t){
const e=el(JSON.parse(t)),n=!("version"in e||"format"in e||"preferences"in e)
;n||tl(e.format===Zs&&(1===e.version||2===e.version))
;const r=cl(n?e:el(e.preferences),n?0:+e.version)
;return tl(Object.keys(r).length),Ve({script:r})
}(t.target?.result+"")))return void pl(e,"Could not save settings","text-nstred")
;pl(e,"Settings imported. Reload to apply changes.","text-nstgreen")}catch{
pl(e,"Invalid or unsupported NST settings file","text-nstred")}},r.onerror=t=>{
pl(e,"Could not read the backup file.","text-nstred"),ie(t)},r.readAsText(n[0]),
t.value=""}(s,o)});s.classList.add("nst-hidden");const l=ge({
id:"nst-import-btn",textContent:"Choose backup file",type:"button",
classList:"nst-button nst-action",onclick:()=>s.click()})
;i.append(l,s,o),e.append(n,i)}var ml={
"Data Storage":"NST saves preferences and user data in userscript or Torn PDA storage.",
"Data Sharing":"Stat Spies uses TornStats. Flight Timer and Stat Average use torn.seintz.com.",
"Purpose of Use":"Optimization / Maintenance but only end user has access",
"Key Storage & Sharing":"NST sends your Torn key to api.torn.com and, for Flight Timer or Stat Average, torn.seintz.com. Stat Spies sends your TornStats key to TornStats.",
"Key Access Level":"Limited or Custom (see below)"},hl={"Data Storage":"💾",
"Data Sharing":"🔒","Purpose of Use":"🎯","Key Storage & Sharing":"🔑",
"Key Access Level":"⚙️",company:"🏢",market:"🛒",torn:"📦",user:"👤"}
;function gl(t,e){const n=ye({classList:"nst-tos-section"})
;n.appendChild(me("h4",{classList:"nst-tos-title",innerText:t}));const r=ye({
classList:"nst-tos-grid"});return Object.entries(e).forEach(([t,e])=>{
r.appendChild(function(t,e){const n=ye({classList:"nst-tos-card"}),r=ye({
classList:"nst-tos-card-header"}),a=me("span",{classList:"nst-tos-icon",
innerText:hl[t]||"📋"}),o=me("span",{classList:"nst-tos-label",innerText:t})
;r.appendChild(a),r.appendChild(o);const i=me("div",{classList:"nst-tos-value",
innerText:e});return n.appendChild(r),n.appendChild(i),n}(t,e))
}),n.appendChild(r),n}function yl(t){const e=document.getElementById(t)
;if(!e)return;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(gl("Terms of Service",ml)),
n.appendChild(gl("API Usage",sn)),e.appendChild(n)}function bl(){
const t=document.getElementById("nst-menu"),e=t?.querySelector("#weapon")
;e&&zt.get(e)?.destroy(),ul(),t?.remove()
;const n=document.getElementById("nst-icon")
;n?.setAttribute("aria-expanded","false"),n?.focus()}function vl(){
if(document.getElementById("nst-menu"))return void bl()
;const t=document.querySelector(".content-wrapper:is(.spring, .summer, .autumn, .winter)")
;t&&(function(t){const e=document.createDocumentFragment(),n=ye({id:"nst-menu",
classList:"nst-menu"}),r=ye({id:"nst-menu-wrap",classList:"nst-menu-wrap"
}),a=ye({id:"nst-menu-title",classList:"nst-menu-title"}),o=ye({
id:"nst-menu-body",classList:"nst-menu-body"}),i=me("ul",{id:"nst-ul-main",
classList:"nst-ul-main"});a.appendChild(xe({classList:"nst-logo"
})).appendChild(me("b",{innerText:"NST"})),a.appendChild(ge({
id:"nst-menu-close",type:"button",classList:"nst-button nst-secondary",
textContent:"Close","aria-label":"Close NST settings",onclick:bl
})),n.addEventListener("keydown",t=>{
"Escape"!==t.key||t.defaultPrevented||(t.preventDefault(),
t.stopPropagation(),bl())});const s=me("select",{
classList:"nst-input nst-menu-picker"})
;s.setAttribute("aria-label","Settings page"),
s.addEventListener("change",()=>wl(o,s.value)),
o.append(s,i),r.appendChild(a),r.appendChild(o),
n.appendChild(r),e.appendChild(n),
t.insertAdjacentElement("beforebegin",e.firstChild),
kl(i,"Settings"),xl(i,"api","API Keys",Ys),
xl(i,"tos","Terms of Service",yl),wl(o,"nst-api"),El()
}(t),document.getElementById("nst-icon")?.setAttribute("aria-expanded","true"),
document.getElementById("nst-menu-close")?.focus())}function wl(t,e){
const n=t.querySelector(".nst-menu-picker")
;n&&(n.value=e),t.querySelectorAll(".nst-menu-page").forEach(t=>{
const n=t.getAttribute("aria-controls")===e
;t.classList.toggle("nst-menu-sel",n),t.setAttribute("aria-pressed",n+"")
}),t.querySelectorAll(".nst-menu-item").forEach(t=>{
t.classList.toggle("nst-menu-active",t.id===e),
t.classList.toggle("nst-hidden",t.id!==e)})}function kl(t,e){t.append(we({
classList:"nst-menu-group",textContent:e}));const n=me("optgroup")
;n.label=e,t.parentElement.querySelector("select").append(n)}
function xl(t,e,n,r,a){const o=t.parentElement,i="nst-"+e,s=ge({id:i+"-li",
type:"button",classList:"nst-menu-page",textContent:n,"aria-controls":i,
"aria-pressed":!1,onclick:()=>wl(o,i)});a&&s.append(xe({
classList:"nst-menu-count",textContent:a+"",
"aria-label":a+(1===a?" script":" scripts")
})),t.appendChild(we()).append(s),o.querySelector(".nst-menu-picker optgroup:last-child").append(new Option(a?n+" ("+a+")":n,i)),
o.append(ye({id:i,classList:"nst-menu-item nst-hidden"})),r(i)}
function Sl(t,e,n){const r=document.getElementById(t),a=ye({
classList:"nst-script-block"});r.append(me("h3",{classList:"nst-script-heading",
textContent:e}),a);for(const o of n.sort((t,e)=>t.name.localeCompare(e.name))){
const t=un(o.key),e=bn({key:o.key,id:"nst-"+t,value:t
},o.name,o.description,o.enabled)
;e.querySelector("label").removeAttribute("title");const n=xe({
classList:"nst-script-desc",textContent:o.description,id:"nst-desc-"+t})
;if(e.querySelector("input").setAttribute("aria-describedby",n.id),
e.append(n),"refillreminder"===o.key){const t=vn({key:"refilllinks",
id:"nst-refill-links"},"Open gym or crimes when clicking the bars")
;t.classList.add("nst-script-option"),e.append(t)}a.append(e)}}var Cl={
all:"General",displaycase:"Display Case",item:"Items",profiles:"Profiles",
event:"Events",fight:"Combat",notification:"Notifications",
points:"Points Market",crime:"Crimes",mission:"Missions"};function El(){
if(!Wi())return;const t=document.getElementById("nst-ul-main")
;if(!t||t.querySelector("#nst-backups-li"))return
;xl(t,"backups","Backups",fl),xl(t,"attack","Attack settings",Vs),
xl(t,"easy-fight","Easy Fight settings",Qs),kl(t,"Scripts");const e=new Map
;for(const r of Object.values($s())){const t=e.get(r.category)??[]
;t.push(r),e.set(r.category,t)}
const n=t=>Cl[t]??t.charAt(0).toUpperCase()+t.slice(1)
;for(const[r,a]of[...e].sort(([t],[e])=>n(t).localeCompare(n(e)))){const e=n(r)
;xl(t,r,e,t=>Sl(t,e,a),a.length)}!function(t){const e=ye({
classList:"nst-script-search"}),n=be({type:"search",classList:"nst-input",
placeholder:"Search scripts","aria-label":"Search scripts"}),r=me("select",{
classList:"nst-input","aria-label":"Script status"})
;r.append(new Option("All scripts",""),new Option("Enabled only","enabled"),new Option("Disabled only","disabled"))
;const a=ge({type:"button",classList:"nst-button nst-secondary nst-hidden",
textContent:"Clear"}),o=xe({classList:"nst-search-status","aria-live":"polite"})
;e.append(n,r,a,o),t.before(e)
;const i=Array.from(t.querySelectorAll(".nst-menu-item"),t=>{
const e=t.querySelector(".nst-script-heading")?.textContent??"";return{panel:t,
rows:Array.from(t.querySelectorAll(".nst-script-block > .nst-box-item"),t=>({
row:t,toggle:t.querySelector('input[type="checkbox"]'),
text:[e,t.querySelector("label")?.textContent,t.querySelector(".nst-script-desc")?.textContent].join(" ").toLowerCase()
}))}});function s(){
const e=n.value.trim().toLowerCase(),s=e.split(/\s+/),l=!!e||!!r.value
;t.classList.toggle("nst-searching",l),
a.classList.toggle("nst-hidden",!n.value&&!r.value);let c=0
;for(const{panel:t,rows:n}of i){let e=0;for(const{row:t,text:a,toggle:o}of n){
const n=(!r.value||o.checked===("enabled"===r.value))&&s.every(t=>a.includes(t))
;t.classList.toggle("nst-hidden",!n),n&&e++}
c+=e,t.classList.toggle("nst-hidden",l?0===e:!t.classList.contains("nst-menu-active"))
}
o.textContent=l?c?c+(1===c?" script":" scripts"):e?"No scripts found.":"No scripts "+r.value+".":""
}function l(){r.value="",n.value="",s(),n.focus()}n.addEventListener("input",s),
r.addEventListener("change",s),
t.addEventListener("nst-save-failed",s),t.addEventListener("change",t=>{
const e=t.target
;if(!(r.value&&e instanceof HTMLInputElement&&e.matches(".nst-script-block > .nst-box-item > input")))return
;const n=document.activeElement===e;s(),n&&r.focus()
}),a.addEventListener("click",l),t.parentElement.addEventListener("keydown",t=>{
"Escape"!==t.key||!n.value&&!r.value||t.defaultPrevented||(t.preventDefault(),
l())})}(t.parentElement)}function Ll(t){
if(document.getElementById("nst-icon"))return;const e=we({id:"nst-icon",
classList:"nst-icon"})
;t.insertBefore(e,t.firstChild),e.tabIndex=0,e.setAttribute("role","button"),
e.setAttribute("aria-label","NST settings"),
e.setAttribute("aria-expanded","false"),
e.addEventListener("click",vl),e.addEventListener("keydown",t=>{
"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),t.repeat||vl())})}var Dl=!1
;function Tl(){
return window.location.pathname.replace(/^\//,"").replace(/\.php$/,"")}
var Al=new Map;function Il(e,n,r){Wi()&&Rs.filter(r=>function(e,n,r){
const a=e.onpage===n||n!==t.Notification&&e.onpage===t.All,o=e.readyStates.includes(r)
;if(!a||!o||!ze(e.key,e.enabled))return!1;try{return!e.condition||e.condition()
}catch(i){return ie(`Condition for feature "${e.key}" failed`,i),!1}
}(r,e,n)).forEach(t=>{const{key:n,route:a}=t;if(!a)return se(n,()=>t.run(r??{}))
;if(Al.has(n))return;const o=function(t,e){let n,r;function a(){const a=t()
;n!==a&&(n=a,
r?.abort(),r=void 0,void 0!==a&&(r=new AbortController,e(r.signal)))}
const o=["hashchange","popstate","nst:navigate"]
;for(const i of o)window.addEventListener(i,a);return a(),()=>{
for(const t of o)window.removeEventListener(t,a);r?.abort()}}(()=>{
if(Tl()===e&&ze(n,t.enabled)&&Wi())return a()},e=>se(n,()=>t.run(r??{},e)))
;Al.set(n,o)})}var Pl=Tl();de(function(t){const e=me("style",{})
;e.textContent='/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-font-weight:initial;--tw-border-style:solid;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-duration:initial}}}.bg-nstred{background-color:#b9462d}.bg-nstyellow{background-color:#fcc419}.text-nstabandon{color:#606060}.text-nstburn{color:#dd4a22}.text-nstbury{color:#d37108}.text-nstdissolve{color:#34903b}.text-nstgreen{color:#6cad2b}.text-nstmain{color:#428ca5}.text-nstred{color:#b9462d}.text-nstsink{color:#1d94c8}.text-nsttorntext{color:var(--nst-text)}.text-nstyellow{color:#fcc419}body{--nst-panel:var(--default-bg-panel-color,#f2f2f2);--nst-field:var(--default-bg-panel-active-color,#fff);--nst-text:var(--default-color,#333);--nst-header:#f4f6f7;--nst-border:var(--default-panel-divider-outer-side-color,#ccc);--nst-muted:var(--default-gray-6-color,#666);--nst-accent:var(--default-blue-color,#069);--nst-accent-fill:#287790;--nst-selected:#e1f1f6;--nst-hover:#edf1f3;--nst-focus:#166782;--nst-success:var(--default-green-color,#678c00);--nst-font:Arial, Helvetica, sans-serif;--nst-text-sm:11px;--nst-text-base:12px;--nst-leading:normal;--nst-space-xs:4px;--nst-space-sm:8px;--nst-space-md:12px;--nst-space-lg:16px;--nst-radius-control:4px;--nst-radius-panel:7px;--nst-control-height:30px;--nst-choice-size:15px;--nst-scheme:light}body.dark-mode{--nst-scheme:dark;--nst-panel:var(--default-bg-panel-color,#333);--nst-field:var(--default-bg-panel-active-color,#444);--nst-text:var(--default-color,#ddd);--nst-header:#2b2e31;--nst-border:var(--default-panel-divider-outer-side-color,#222);--nst-muted:var(--default-gray-8-color,#ccc);--nst-accent:var(--default-blue-color,#74c0fc);--nst-accent-fill:#428ca5;--nst-selected:#243d46;--nst-hover:#33383c;--nst-focus:#8cddf6;--nst-success:var(--default-green-color,#82c91e)}@media (width<=680px),(pointer:coarse){body{--nst-text-base:14px;--nst-control-height:40px;--nst-choice-size:17px}}input.nst-input[type=number]::-webkit-outer-spin-button{appearance:none;margin:0}input.nst-input[type=number]::-webkit-inner-spin-button{appearance:none;margin:0}input.nst-input[type=number]{appearance:textfield}.nst-hidden{display:none!important}.nst-bold{--tw-font-weight:700;font-weight:700}.nst-center{text-align:center}.nst-hide-war-graph .f-war-list .descriptions .faction-war-info,.nst-hide-war-graph .f-war-list .descriptions .faction-names,.nst-hide-fact-desc #faction-main [data-title^=announcement],.nst-hide-fact-desc #faction-main .announcement,.nst-hide-fact-desc .faction-title,.nst-hide-fact-desc .faction-description,.nst-fast-loadout [aria-label=Reset\\ loadout],.nst-hide-plane [class*=airspaceScene],.nst-hide-plane [class*=factWrapper]{display:none!important}.nst-icon-noff{fill:#fcc419!important}.nst-hide-medal .medals-wrapper,.nst-hide-profile-logs div[class*=logList]{display:none!important}.nst-left-align .d .container{justify-content:flex-start!important;margin-left:1.25rem!important}.nst-left-align .d.without-sidebar .container,.nst-left-align .d.without-sidebar .content-wrapper,.nst-left-align .d .anonymous .content-wrapper{margin-left:1.25rem}div.name[data-nst-bonuses]{padding-block:0!important;line-height:15px!important}div.name[data-nst-bonuses]:after{content:attr(data-nst-bonuses);font:normal var(--nst-text-sm)/14px var(--nst-font);color:var(--nst-accent);white-space:nowrap;text-overflow:ellipsis;display:block;overflow:hidden}.nst-rw-show{flex-flow:row!important;place-content:center flex-start!important;align-items:center!important;display:flex!important}.nst-rw-bazaar{float:left!important;white-space:nowrap!important;padding-left:.25rem!important;padding-right:0!important;display:inline-block!important;top:.25rem!important}.nst-rw-display{float:left!important;white-space:nowrap!important;top:-2.5rem!important;right:0!important}.nst-eggfinder button{z-index:99999!important;border-style:var(--tw-border-style)!important;--tw-border-style:solid!important;border:5px solid #ef4444!important;width:20%!important;height:20%!important;position:fixed!important;top:40%!important;left:40%!important}.nst-eggfinder button>:first-child{height:100%!important}.nst-eggfinder button>:last-child{width:100%!important;height:100%!important;left:0!important}.nst-mug-target{color:#000;background-color:#428ca5}#map .nst-city-marker.leaflet-marker-icon{box-sizing:border-box;cursor:pointer;border-style:var(--tw-border-style);background-color:#0000;border-width:0;z-index:999!important}#map .nst-city-marker .nst-city-marker-content{pointer-events:none;box-sizing:border-box;--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);width:3rem;height:3rem;translate:var(--tw-translate-x) var(--tw-translate-y);--tw-shadow:0 0 10px 4px var(--tw-shadow-color,#000c);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);outline-style:var(--tw-outline-style);transition-property:width,height,background;transition-timing-function:var(--tw-ease,cubic-bezier(.4, 0, .2, 1));transition-duration:var(--tw-duration,.15s);--tw-duration:75ms;background-color:oklab(0% none none/.65);border-radius:2147483647px;outline-width:2px;outline-color:#428ca5;justify-content:center;align-items:center;padding:.4375rem;transition-duration:75ms;display:flex;position:absolute;top:50%;left:50%}#map .nst-city-marker img{pointer-events:none;-o-object-fit:contain;object-fit:contain;width:100%;height:100%}#map .nst-city-marker:hover{z-index:2000!important}#map .nst-city-marker:hover .nst-city-marker-content{background-color:oklab(0% none none/.85);width:4rem;height:4rem}.nst-title-noff{color:#fcc419!important;padding:1rem!important}.nst-trade-value{color:var(--nst-success);font:bold var(--nst-text-base)/24px var(--nst-font);text-align:center;font-variant-numeric:tabular-nums}.nst-city-item{z-index:999!important;box-sizing:border-box!important;border-style:var(--tw-border-style)!important;--tw-border-style:solid!important;--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040)!important;width:2.5rem!important;height:2.5rem!important;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)!important;background-color:#124707cc!important;border:1px solid #000!important;border-radius:2147483647px!important;padding:.75rem!important;display:block!important;top:-1.25rem!important;left:-1.25rem!important}.nst-city-item:hover{z-index:999!important;background-color:#000!important;width:10rem!important;height:10rem!important;padding:2.25rem!important;top:-2.5rem!important;left:-2.5rem!important}.nst-spgym-msg,.nst-steadfast{margin:var(--nst-space-xs);padding:var(--nst-space-xs);font:var(--nst-text-base)/1.4 var(--nst-font)}.nst-box-row.nst-finds{margin:0 var(--nst-space-md);text-align:left;font:var(--nst-text-base)/1.4 var(--nst-font);font-variant-numeric:tabular-nums;display:block}.nst-findsworth{justify-content:space-between;gap:var(--nst-space-xs);padding-block:var(--nst-space-sm);flex-wrap:wrap;font-weight:700;display:flex}.nst-findsworth>:last-child{color:var(--nst-accent)}.nst-findslist{--nst-find-height:2.25em;max-height:calc(6 * var(--nst-find-height));margin:0;padding:0;list-style:none;overflow-y:auto}.nst-find-row{gap:var(--nst-space-sm);box-sizing:border-box;min-height:var(--nst-find-height);border-top:1px solid var(--nst-border);grid-template-columns:minmax(0,1fr) auto;align-items:center;padding-block:.25em;display:grid}.nst-find-details{-moz-column-gap:var(--nst-space-sm);column-gap:var(--nst-space-sm);overflow-wrap:anywhere;flex-wrap:wrap;display:flex}.nst-find-unit{color:var(--nst-muted)}.nst-find-value{font-weight:700}.nst-status-wrap{z-index:10}.nst-status-wrap .nst-table{font-size:12px}.nst-status-wrap .nst-table-cell{padding:var(--nst-space-xs);text-align:center;white-space:nowrap}.nst-spgym-sel{margin-block:var(--nst-space-xs)}.nst-steadfast{text-align:center}.nst-pokername{color:var(--holdem-text-color-main)}.nst-ghost-wrap{flex-flow:column wrap;place-content:center;align-items:center;padding:.25rem;display:flex}.nst-rw-show-wrap{align-items:center;gap:var(--nst-space-xs);margin-left:var(--nst-space-sm);display:flex}.nst-rw-single{background:var(--nst-panel);color:var(--nst-text);border:1px solid var(--nst-border);border-radius:var(--nst-radius-control);padding:2px var(--nst-space-xs);font:var(--nst-text-sm)/1.2 var(--nst-font);white-space:nowrap}.nst-icon{cursor:pointer!important;background-image:url(https://factiontags.torn.com/11581-56425.png)!important;background-position:50%!important}.nst-menu{min-width:0;font:var(--nst-text-base)/1.45 var(--nst-font);color:var(--nst-text);flex:1;align-self:stretch;margin-top:2rem;margin-bottom:10rem;margin-left:2rem;container-type:inline-size}.nst-icon:focus-visible{outline:2px solid var(--nst-focus)}.nst-menu+.content-wrapper{display:none!important}.nst-menu-wrap{background:var(--nst-panel);border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel)}.nst-menu-title{background:var(--nst-header);padding:var(--nst-space-sm) var(--nst-space-md);color:var(--nst-accent);border-radius:var(--nst-radius-panel) var(--nst-radius-panel) 0 0;border-bottom:1px solid var(--nst-border);justify-content:space-between;align-items:center;font-size:16px;display:flex}.nst-menu-body{grid-template-columns:180px minmax(0,1fr);display:grid}.nst-ul-main{scrollbar-width:thin;background:var(--nst-header);max-height:65vh;padding:var(--nst-space-xs);border-right:1px solid var(--nst-border);margin:0;list-style:none;overflow-y:auto}.nst-menu-page{justify-content:space-between;align-items:center;gap:var(--nst-space-xs);box-sizing:border-box;width:100%;min-height:var(--nst-control-height);padding:var(--nst-space-xs) var(--nst-space-sm);color:inherit;border-radius:var(--nst-radius-control);font:inherit;text-align:left;cursor:pointer;background:0 0;border:0;display:flex}.nst-menu-page:hover{background:var(--nst-hover)}.nst-menu-page:focus-visible{outline:2px solid var(--nst-focus)}.nst-menu-page.nst-menu-sel{box-shadow:inset 3px 0 var(--nst-accent-fill);background:var(--nst-selected);color:var(--nst-accent);font-weight:700}.nst-menu-item{padding:var(--nst-space-md);overflow-wrap:anywhere;min-width:0}.nst-menu-body .nst-menu-picker{display:none}@container (width<=520px){.nst-menu-body{padding:var(--nst-space-sm);display:block}.nst-menu-body .nst-menu-picker{width:100%;display:block}.nst-ul-main{display:none}.nst-menu-item{padding:var(--nst-space-sm) 0 0}}@media (width<=640px){.nst-menu{margin:var(--nst-space-sm) 0}}.nst-download{font-size:.875rem;line-height:var(--tw-leading,calc(1.25 / .875));margin:.5rem}.nst-message{color:#b9462d;margin:.5rem;padding:.25rem}.nst-api-wrap{flex-flow:column wrap;place-content:center;align-items:center;margin:.5rem;padding:.25rem;display:flex}.nst-block-title{margin:.5rem!important}.nst-block{border-bottom-style:var(--tw-border-style);--tw-border-style:solid;border-style:solid;border-bottom-width:1px;border-bottom-color:var(--nst-border);flex-flow:column wrap;place-content:center;align-items:center;margin:.5rem;padding:.5rem;display:flex}.nst-menu-group{padding:var(--nst-space-md) var(--nst-space-sm) var(--nst-space-xs);color:var(--nst-muted);font-size:var(--nst-text-sm);letter-spacing:.08em;text-transform:uppercase;font-weight:700}.nst-menu-count{text-align:center;background:var(--nst-field);border:1px solid var(--nst-border);min-width:1.6em;font-size:var(--nst-text-sm);font-variant-numeric:tabular-nums;border-radius:1em}.nst-script-search{align-items:center;gap:var(--nst-space-sm);padding:var(--nst-space-sm);border-bottom:1px solid var(--nst-border);flex-wrap:wrap;display:flex}.nst-script-search input.nst-input{flex:140px}@container (width<=420px){.nst-script-search input.nst-input{flex-basis:100%}}.nst-search-status{color:var(--nst-muted)}.nst-search-status:empty{display:none}.nst-menu-body.nst-searching{display:block}.nst-searching .nst-ul-main,.nst-searching .nst-menu-picker{display:none}.nst-script-heading,.nst-backup-card h3{color:var(--nst-accent);margin:0;font-size:1.15em}.nst-script-block>.nst-box-item{gap:0 var(--nst-space-sm);padding:var(--nst-space-xs) 0;grid-template-columns:auto 1fr;max-width:100%;margin:0;display:grid}.nst-script-block>.nst-box-item+.nst-box-item{border-top:1px solid var(--nst-border)}.nst-script-block label{font-weight:700}.nst-script-option{grid-column:2}.nst-script-desc{color:var(--nst-muted);padding-bottom:var(--nst-space-xs);grid-column:2}.nst-backup-card{background:var(--nst-field);border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel);padding:var(--nst-space-md);margin-bottom:var(--nst-space-md)}.nst-backup-card p{margin:var(--nst-space-sm) 0}.nst-backup-card [aria-live]:not(:empty){margin-top:var(--nst-space-sm);display:block}.nst-outcome{flex-flow:wrap;place-content:center;align-items:center;display:flex}.nst-weapon-item{border-style:var(--tw-border-style);--tw-border-style:solid;border-style:solid;border-width:1px;border-color:var(--nst-border);text-align:center;font-size:.875rem;line-height:var(--tw-leading,calc(1.25 / .875));margin:.5rem;padding-block:.5rem;padding-inline:1rem}.nst-box{box-sizing:border-box;min-width:0;margin-block:var(--nst-space-md);border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel);background:var(--nst-panel);flex-direction:column;display:flex}.nst-box-header{box-sizing:border-box;align-items:center;gap:var(--nst-space-sm);padding:var(--nst-space-xs) var(--nst-space-md);min-height:max(35px, var(--nst-control-height));background:var(--nst-header);color:var(--nst-text);border-radius:var(--nst-radius-panel) var(--nst-radius-panel) 0 0;font:bold max(13px, var(--nst-text-base)) / 1.4 var(--nst-font);text-align:left;display:flex}.nst-box>button.nst-box-header{appearance:none;width:100%;box-shadow:none;text-shadow:none;cursor:pointer;border:0;margin:0}.nst-box>.nst-box-header[aria-expanded=true]{border-bottom:1px solid var(--nst-border)}.nst-box>.nst-box-header[aria-expanded=false]{border-radius:inherit}.nst-box>.nst-box-header:hover{background:var(--nst-hover)}.nst-box>.nst-box-header:focus-visible{outline:2px solid var(--nst-focus);outline-offset:-2px}.nst-box-header svg{fill:none;stroke:currentColor;stroke-width:1.8px;stroke-linecap:round;stroke-linejoin:round;flex:none;width:16px;height:16px}.nst-box-icon{color:var(--nst-accent)}.nst-arrow{color:var(--nst-muted);margin-left:auto}.nst-box-header[aria-expanded=false] .nst-arrow{transform:rotate(-90deg)}.nst-box-content{color:var(--nst-text);background:var(--nst-panel);border-radius:0 0 var(--nst-radius-panel) var(--nst-radius-panel);padding-block:var(--nst-space-xs)}.nst-box-content>p{text-align:center;margin:.25rem}.nst-box-row{text-align:center;flex-flow:wrap;place-content:center space-evenly;align-items:flex-start;margin:.25rem;display:flex}.nst-box-column{text-align:center;flex-flow:column wrap;flex:1;place-content:center;align-items:center;min-width:0;margin:.25rem;display:flex}#nst-item-resp{justify-content:center}.nst-table-wrap{min-width:0;margin:var(--nst-space-xs) var(--nst-space-sm);overflow-x:auto}.nst-table{border-collapse:collapse;background:var(--nst-field);width:100%;color:var(--nst-text);font:var(--nst-text-base)/1.4 var(--nst-font);font-variant-numeric:tabular-nums;text-align:left}.nst-table .nst-table-cell{box-sizing:border-box;padding:var(--nst-space-xs) var(--nst-space-sm);border:1px solid var(--nst-border);font-size:inherit}.nst-table .text-nsttorntext{color:var(--nst-text)}.nst-table .nst-table-cell-head{background:var(--nst-header);font-weight:700}.nst-table-wrap .nst-table-row:not(.nst-nodrag):hover{background:var(--nst-hover)}.nst-box-item{align-items:center;gap:var(--nst-space-sm);margin:2px var(--nst-space-xs);min-width:0;max-width:calc(100% - var(--nst-space-sm));color:var(--nst-text);font:var(--nst-text-base) / 1.4 var(--nst-font);display:flex}.nst-input,.nst-button{box-sizing:border-box;min-height:var(--nst-control-height);border:1px solid var(--nst-border);border-radius:var(--nst-radius-control);max-width:100%;font:var(--nst-text-base) / 1.4 var(--nst-font);color:var(--nst-text);text-shadow:none;padding:var(--nst-space-xs) var(--nst-space-sm)}.nst-input{background:var(--nst-field);min-width:0;color-scheme:var(--nst-scheme)}.nst-input::placeholder{color:var(--nst-muted);opacity:1}select.nst-input{cursor:pointer;text-overflow:ellipsis}.nst-select-label{color:var(--nst-muted);flex:none}input.nst-choice{width:var(--nst-choice-size);height:var(--nst-choice-size);cursor:pointer;accent-color:var(--nst-accent-fill);color-scheme:var(--nst-scheme);flex:none;margin:0;padding:0}.nst-choice+label{min-height:var(--nst-control-height);cursor:pointer;align-items:center;display:inline-flex}button.nst-button{appearance:none;padding-inline:var(--nst-space-md);background:var(--nst-selected);border-color:var(--nst-accent-fill);color:var(--nst-accent);cursor:pointer;font-weight:700}button.nst-button.nst-secondary{color:var(--nst-text);background:var(--nst-field);border-color:var(--nst-border)}.nst-action{margin:var(--nst-space-sm)}@media (hover:hover){.nst-input:enabled:hover,button.nst-button:enabled:hover{border-color:var(--nst-accent)}button.nst-button:enabled:hover{background:var(--nst-hover)}}.nst-input:focus-visible,.nst-choice:focus-visible,.nst-button:focus-visible{outline:2px solid var(--nst-focus);outline-offset:2px}.nst-input:disabled,.nst-choice:disabled,.nst-choice:disabled+label,button.nst-button:disabled{cursor:not-allowed;opacity:.6}.nst-filters{gap:var(--nst-space-xs);grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));width:100%;display:grid}.nst-filters .nst-input{width:100%}.nst-box-content:has(>.nst-quick-list){container-type:inline-size}.nst-quick-list{align-items:stretch;gap:var(--nst-space-sm);margin:var(--nst-space-sm) var(--nst-space-md);grid-template-columns:repeat(6,minmax(0,1fr));display:grid}.nst-quick-item{background:var(--nst-field);border:1px solid var(--nst-border);border-radius:var(--nst-radius-control);min-width:0;position:relative}.nst-quick-item button{appearance:none;box-sizing:border-box;border-radius:inherit;color:var(--nst-text);cursor:pointer;font:var(--nst-text-base) / 1.3 var(--nst-font);background:0 0;border:0;margin:0;padding:0}.nst-quick-item .nst-quick-use{justify-content:center;align-items:center;gap:var(--nst-space-xs);width:100%;height:100%;min-height:68px;padding:var(--nst-space-md) var(--nst-space-xs) var(--nst-space-xs);flex-direction:column;display:flex}.nst-quick-image{-o-object-fit:contain;object-fit:contain;width:52px;max-width:100%;height:35px}.nst-quick-name{overflow-wrap:anywhere;max-width:100%}.nst-quick-item[data-isequip=true] .nst-quick-name{color:var(--nst-success);font-weight:700}.nst-quick-item .nst-quick-remove{width:24px;height:24px;color:var(--nst-muted);font-size:17px;position:absolute;top:0;right:0}.nst-quick-item button:focus-visible{outline:2px solid var(--nst-focus);outline-offset:-2px}@media (hover:hover){.nst-quick-item:has(.nst-quick-use:hover){border-color:var(--nst-accent-fill);background:var(--nst-selected)}.nst-quick-item .nst-quick-remove:hover{color:var(--nst-text);background:var(--nst-hover)}}@container (width<=660px){.nst-quick-list{grid-template-columns:repeat(4,minmax(0,1fr))}}@container (width<=460px){.nst-quick-list{margin-inline:var(--nst-space-sm);grid-template-columns:repeat(3,minmax(0,1fr))}}@container (width<=290px){.nst-quick-list{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (width<=680px),(pointer:coarse){.nst-quick-item .nst-quick-remove{width:32px;height:32px;font-size:20px}.nst-quick-item .nst-quick-use{padding-top:var(--nst-space-lg)}}.nst-tos-section+.nst-tos-section{margin-top:var(--nst-space-lg)}.nst-tos-section .nst-tos-title{margin:0 0 var(--nst-space-sm);font-size:15px;font-weight:700}.nst-tos-grid{gap:var(--nst-space-sm);grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));display:grid}.nst-tos-card,.nst-api-card{border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel);padding:var(--nst-space-md);background:var(--nst-field)}.nst-tos-card-header,.nst-api-card-header{align-items:center;gap:var(--nst-space-sm);flex-wrap:wrap;display:flex}.nst-tos-card-header{margin-bottom:var(--nst-space-xs)}.nst-tos-label,.nst-api-card-title{color:var(--nst-accent);font-weight:700}.nst-tos-value{line-height:1.5}.nst-api-list,.nst-api-card,.nst-api-input-section{gap:var(--nst-space-sm);flex-direction:column;display:flex}.nst-api-card-title{flex:1;font-size:15px}.nst-api-badge{font-size:var(--nst-text-sm);padding:2px var(--nst-space-sm);border-radius:var(--nst-radius-control);background:var(--nst-panel);color:var(--nst-muted);font-weight:700}.nst-api-badge-required{background:var(--nst-selected);color:var(--nst-accent)}.nst-api-description-list{margin:0;padding:0;list-style:inside}.nst-api-note{color:var(--nst-muted)}.nst-api-divider{border-top:1px solid var(--nst-border)}.nst-input-field{width:min(100%,24rem)}.nst-api-button-group{gap:var(--nst-space-sm);flex-wrap:wrap;display:flex}.nst-api-input-section .nst-message{margin:0;padding:0}.nst-api-input-section .nst-message:empty{display:none}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-duration{syntax:"*";inherits:false}',
t.appendChild(e)},"head");var _l=async function(){const t=function(){if(Pe()){
if("undefined"==typeof PDA_storage)throw Error("Update Torn PDA to enable native script storage.")
;return{read:()=>PDA_storage.get(_e,null),write:t=>PDA_storage.set(_e,t)}}
if("function"!=typeof GM_getValue||"function"!=typeof GM_setValue){
if("undefined"!=typeof GM&&"function"==typeof GM.getValue&&"function"==typeof GM.setValue)return{
read:()=>GM.getValue(_e,null),write:t=>GM.setValue(_e,t)}
;throw Error("NST requires userscript storage permissions.")}return{
read:()=>GM_getValue(_e,null),write:t=>GM_setValue(_e,t),listen:t=>{
"function"==typeof GM_addValueChangeListener&&GM_addValueChangeListener(_e,(e,n,r,a)=>{
!a||"string"!=typeof r&&null!=r||t(r??null)})}}}(),e=await t.read();let n=Be(e)
;if(null!==e&&1===JSON.parse(e).version){const e=Fe(n)
;if(await t.write(e),await t.read()!==e)throw Error("Settings migration verification failed")
}const r=localStorage.getItem("nstdata");if(null!==r){if(null===e){
n=Ie(je(JSON.parse(r)));const e=Fe(n)
;if(await t.write(e),await t.read()!==e)throw Error("Settings migration verification failed")
}if(localStorage.getItem("nstdata")===r)try{
Fe(Ie(je(JSON.parse(r))))===Fe(n)&&localStorage.removeItem("nstdata")}catch{
ie("Could not clean up legacy NST settings")}}Ce=t,Re(n),t.listen?.(t=>{try{
Re(Be(t))}catch{ie("Invalid remote settings")}})}().then(function(){
if(de(Ll,'#sidebar ul:is([class^="statusIcons"], [class^="status-icons"])'),
!Wi())return;(function(){if(!Dl){Dl=!0
;for(const t of["pushState","replaceState"]){const e=history[t]
;history[t]=function(...t){const n=e.apply(this,t)
;return window.dispatchEvent(new Event("nst:navigate")),n}}}
})(),Il(Pl,"loading"),so((e,n)=>{Il(t.Notification,"complete",{old:e,new:n})})
;let e=!1;function n(){
"loading"!==document.readyState&&(e||(e=!0,Il(Pl,"interactive")),
"complete"===document.readyState&&(document.removeEventListener("readystatechange",n),
Il(Pl,"complete")))}document.addEventListener("readystatechange",n),n()
}).catch(t=>{
ie("NST initialization failed",t instanceof Error?t.name:"Unknown error"),
de(t=>{const e=document.createElement("button")
;e.textContent="NST could not start. Check userscript storage permissions or update Torn PDA. Click to dismiss.",
e.onclick=()=>e.remove(),t.prepend(e)},"body")})
;(Pe()||"page"===Pl&&"attack"===Kn())&&"function"==typeof hr().fetch&&Er(_l)}();
