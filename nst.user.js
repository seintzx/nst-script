// ==UserScript==
// @name         nst
// @namespace    seintz.torn.nst
// @version      2.5.0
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
t.Shops="shops",t.Trade="trade",t.War="war",t}({}),n=function(t){
return t.tornstats="https://www.tornstats.com",
t.tornapisetting="https://www.torn.com/preferences.php#tab=api",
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
},s(t)}function c(t){
if("undefined"!=typeof window&&window.navigator)return!!navigator.userAgent.match(t)
}
var l,d=c(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),u=c(/Edge/i),p=c(/firefox/i),f=c(/safari/i)&&!c(/chrome/i)&&!c(/android/i),m=c(/iP(ad|od|hone)/i),h=c(/chrome/i)&&c(/android/i),g={
capture:!1,passive:!1};function y(t,e,n){t.addEventListener(e,n,!d&&g)}
function v(t,e,n){t.removeEventListener(e,n,!d&&g)}function b(t,e){if(e){
if(">"===e[0]&&(e=e.substring(1)),t)try{if(t.matches)return t.matches(e)
;if(t.msMatchesSelector)return t.msMatchesSelector(e)
;if(t.webkitMatchesSelector)return t.webkitMatchesSelector(e)}catch(n){return!1}
return!1}}function w(t){
return t.host&&t!==document&&t.host.nodeType&&t.host!==t?t.host:t.parentNode}
function k(t,e,n,r){if(t){n=n||document;do{
if(null!=e&&(">"===e[0]?t.parentNode===n&&b(t,e):b(t,e))||r&&t===n)return t
;if(t===n)break}while(t=w(t))}return null}
var x,S,C,L,E,D,T,I,A,_,P,q,M,O,N=/\s+/g;function j(t,e,n){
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
;return r}return[]}function H(){
return document.scrollingElement||document.documentElement}
function z(t,e,n,r,a){if(t.getBoundingClientRect||t===window){var o,i,s,c,l,u,p
;if(t!==window&&t.parentNode&&t!==H()?(i=(o=t.getBoundingClientRect()).top,
s=o.left,
c=o.bottom,l=o.right,u=o.height,p=o.width):(i=0,s=0,c=window.innerHeight,
l=window.innerWidth,
u=window.innerHeight,p=window.innerWidth),(e||n)&&t!==window&&(a=a||t.parentNode,
!d))do{
if(a&&a.getBoundingClientRect&&("none"!==F(a,"transform")||n&&"static"!==F(a,"position"))){
var f=a.getBoundingClientRect()
;i-=f.top+parseInt(F(a,"border-top-width")),s-=f.left+parseInt(F(a,"border-left-width")),
c=i+o.height,l=s+o.width;break}}while(a=a.parentNode);if(r&&t!==window){
var m=B(a||t),h=m&&m.a,g=m&&m.d;m&&(c=(i/=g)+(u/=g),l=(s/=h)+(p/=h))}return{
top:i,left:s,bottom:c,right:l,width:p,height:u}}}function $(t,e,n){
for(var r=Y(t,!0),a=z(t)[e];r;){var o=z(r)[n]
;if(!("top"===n||"left"===n?a>=o:a<=o))return r;if(r===H())break;r=Y(r,!1)}
return!1}function U(t,e,n,r){for(var a=0,o=0,i=t.children;o<i.length;){
if("none"!==i[o].style.display&&i[o]!==$t.ghost&&(r||i[o]!==$t.dragged)&&k(i[o],n.draggable,t,!1)){
if(a===e)return i[o];a++}o++}return null}function W(t,e){
for(var n=t.lastElementChild;n&&(n===$t.ghost||"none"===F(n,"display")||e&&!b(n,e));)n=n.previousElementSibling
;return n||null}function G(t,e){var n=0;if(!t||!t.parentNode)return-1
;for(;t=t.previousElementSibling;)"TEMPLATE"===t.nodeName.toUpperCase()||t===$t.clone||e&&!b(t,e)||n++
;return n}function X(t){var e=0,n=0,r=H();if(t)do{var a=B(t),o=a.a,i=a.d
;e+=t.scrollLeft*o,n+=t.scrollTop*i}while(t!==r&&(t=t.parentNode));return[e,n]}
function Y(t,e){if(!t||!t.getBoundingClientRect)return H();var n=t,r=!1;do{
if(n.clientWidth<n.scrollWidth||n.clientHeight<n.scrollHeight){var a=F(n)
;if(n.clientWidth<n.scrollWidth&&("auto"==a.overflowX||"scroll"==a.overflowX)||n.clientHeight<n.scrollHeight&&("auto"==a.overflowY||"scroll"==a.overflowY)){
if(!n.getBoundingClientRect||n===document.body)return H();if(r||e)return n;r=!0}
}}while(n=n.parentNode);return H()}function K(t,e){
return Math.round(t.top)===Math.round(e.top)&&Math.round(t.left)===Math.round(e.left)&&Math.round(t.height)===Math.round(e.height)&&Math.round(t.width)===Math.round(e.width)
}function V(t,e){return function(){if(!l){var n=arguments
;1===n.length?t.call(this,n[0]):t.apply(this,n),l=setTimeout(function(){l=void 0
},e)}}}function J(t,e,n){t.scrollLeft+=e,t.scrollTop+=n}function Q(t){
var e=window.Polymer,n=window.jQuery||window.Zepto
;return e&&e.dom?e.dom(t).cloneNode(!0):n?n(t).clone(!0)[0]:t.cloneNode(!0)}
function Z(t,e,n){var r={};return Array.from(t.children).forEach(function(a){
var o,i,s,c;if(k(a,e.draggable,t,!1)&&!a.animated&&a!==n){var l=z(a)
;r.left=Math.min(null!==(o=r.left)&&void 0!==o?o:1/0,l.left),
r.top=Math.min(null!==(i=r.top)&&void 0!==i?i:1/0,l.top),
r.right=Math.max(null!==(s=r.right)&&void 0!==s?s:-1/0,l.right),
r.bottom=Math.max(null!==(c=r.bottom)&&void 0!==c?c:-1/0,l.bottom)}
}),r.width=r.right-r.left,r.height=r.bottom-r.top,r.x=r.left,r.y=r.top,r}
var tt,et,nt,rt,at,ot,it,st,ct,lt,dt,ut="Sortable"+(new Date).getTime(),pt=[],ft={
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
}return a}(n,ht);mt.pluginEvent.bind($t)(t,e,i({dragEl:x,parentEl:S,ghostEl:C,
rootEl:L,nextEl:E,lastDownEl:D,cloneEl:T,cloneHidden:I,dragStarted:it,
putSortable:O,activeSortable:$t.active,originalEvent:r,oldIndex:A,
oldDraggableIndex:P,newIndex:_,newDraggableIndex:q,hideGhostForTarget:qt,
unhideGhostForTarget:Mt,cloneNowHidden:function(){I=!0},
cloneNowShown:function(){I=!1},dispatchSortableEvent:function(t){yt({sortable:e,
name:t,originalEvent:r})}},a))};function yt(t){!function(t){
var e=t.sortable,n=t.rootEl,r=t.name,a=t.targetEl,o=t.cloneEl,s=t.toEl,c=t.fromEl,l=t.oldIndex,p=t.newIndex,f=t.oldDraggableIndex,m=t.newDraggableIndex,h=t.originalEvent,g=t.putSortable,y=t.extraEventProperties
;if(e=e||n&&n[ut]){
var v,b=e.options,w="on"+r.charAt(0).toUpperCase()+r.substr(1)
;!window.CustomEvent||d||u?(v=document.createEvent("Event")).initEvent(r,!0,!0):v=new CustomEvent(r,{
bubbles:!0,cancelable:!0
}),v.to=s||n,v.from=c||n,v.item=a||n,v.clone=o,v.oldIndex=l,
v.newIndex=p,v.oldDraggableIndex=f,
v.newDraggableIndex=m,v.originalEvent=h,v.pullMode=g?g.lastPutMode:void 0
;var k=i(i({},y),mt.getEventProperties(r,e));for(var x in k)v[x]=k[x]
;n&&n.dispatchEvent(v),b[w]&&b[w].call(e,v)}}(i({putSortable:O,cloneEl:T,
targetEl:x,rootEl:L,oldIndex:A,oldDraggableIndex:P,newIndex:_,
newDraggableIndex:q},t))}
var vt=!1,bt=!1,wt=[],kt=!1,xt=!1,St=[],Ct=!1,Lt=[],Et="undefined"!=typeof document,Dt=m,Tt=u||d?"cssFloat":"float",It=Et&&!h&&!m&&"draggable"in document.createElement("div"),At=function(){
if(Et){if(d)return!1;var t=document.createElement("x")
;return t.style.cssText="pointer-events:auto","auto"===t.style.pointerEvents}
}(),_t=function(t,e){
var n=F(t),r=parseInt(n.width)-parseInt(n.paddingLeft)-parseInt(n.paddingRight)-parseInt(n.borderLeftWidth)-parseInt(n.borderRightWidth),a=U(t,0,e),o=U(t,1,e),i=a&&F(a),s=o&&F(o),c=i&&parseInt(i.marginLeft)+parseInt(i.marginRight)+z(a).width,l=s&&parseInt(s.marginLeft)+parseInt(s.marginRight)+z(o).width
;if("flex"===n.display)return"column"===n.flexDirection||"column-reverse"===n.flexDirection?"vertical":"horizontal"
;if("grid"===n.display)return n.gridTemplateColumns.split(" ").length<=1?"vertical":"horizontal"
;if(a&&i.float&&"none"!==i.float){var d="left"===i.float?"left":"right"
;return!o||"both"!==s.clear&&s.clear!==d?"horizontal":"vertical"}
return a&&("block"===i.display||"flex"===i.display||"table"===i.display||"grid"===i.display||c>=r&&"none"===n[Tt]||o&&"none"===n[Tt]&&c+l>r)?"vertical":"horizontal"
},Pt=function(t){function e(t,n){return function(r,a,o,i){
var s=r.options.group.name&&a.options.group.name&&r.options.group.name===a.options.group.name
;if(null==t&&(n||s))return!0;if(null==t||!1===t)return!1
;if(n&&"clone"===t)return t
;if("function"==typeof t)return e(t(r,a,o,i),n)(r,a,o,i)
;var c=(n?r:a).options.group.name
;return!0===t||"string"==typeof t&&t===c||t.join&&t.indexOf(c)>-1}}
var n={},r=t.group;r&&"object"==s(r)||(r={name:r
}),n.name=r.name,n.checkPull=e(r.pull,!0),
n.checkPut=e(r.put),n.revertClone=r.revertClone,t.group=n},qt=function(){
!At&&C&&F(C,"display","none")},Mt=function(){!At&&C&&F(C,"display","")}
;Et&&!h&&document.addEventListener("click",function(t){
if(bt)return t.preventDefault(),
t.stopPropagation&&t.stopPropagation(),t.stopImmediatePropagation&&t.stopImmediatePropagation(),
bt=!1,!1},!0);var Ot,Nt,jt,Ft,Bt,Rt,Ht=function(t){if(x){
t=t.touches?t.touches[0]:t;var e=(a=t.clientX,o=t.clientY,wt.some(function(t){
var e=t[ut].options.emptyInsertThreshold;if(e&&!W(t)){
var n=z(t),r=a>=n.left-e&&a<=n.right+e,s=o>=n.top-e&&o<=n.bottom+e
;return r&&s?i=t:void 0}}),i);if(e){var n={}
;for(var r in t)t.hasOwnProperty(r)&&(n[r]=t[r])
;n.target=n.rootEl=e,n.preventDefault=void 0,
n.stopPropagation=void 0,e[ut]._onDragOver(n)}}var a,o,i},zt=function(t){
x&&x.parentNode[ut]._isOutsideThisEl(t.target)};function $t(t,e){
if(!t||!t.nodeType||1!==t.nodeType)throw"Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(t))
;this.el=t,this.options=e=a({},e),t[ut]=this;var n,r,o={group:null,sort:!0,
disabled:!1,store:null,handle:null,
draggable:/^[uo]l$/i.test(t.nodeName)?">li":">*",swapThreshold:1,invertSwap:!1,
invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){
return _t(t,this.options)},ghostClass:"sortable-ghost",
chosenClass:"sortable-chosen",dragClass:"sortable-drag",ignore:"a, img",
filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(t,e){
t.setData("Text",e.textContent)},dropBubble:!1,dragoverBubble:!1,
dataIdAttr:"data-id",delay:0,delayOnTouchOnly:!1,
touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,
forceFallback:!1,fallbackClass:"sortable-fallback",fallbackOnBody:!1,
fallbackTolerance:0,fallbackOffset:{x:0,y:0},
supportPointer:!1!==$t.supportPointer&&"PointerEvent"in window&&(!f||m),
emptyInsertThreshold:5}
;for(var s in mt.initializePlugins(this,t,o),o)!(s in e)&&(e[s]=o[s])
;for(var c in Pt(e),
this)"_"===c.charAt(0)&&"function"==typeof this[c]&&(this[c]=this[c].bind(this))
;this.nativeDraggable=!e.forceFallback&&It,
this.nativeDraggable&&(this.options.touchStartThreshold=1),
e.supportPointer?y(t,"pointerdown",this._onTapStart):(y(t,"mousedown",this._onTapStart),
y(t,"touchstart",this._onTapStart)),this.nativeDraggable&&(y(t,"dragover",this),
y(t,"dragenter",this)),
wt.push(this.el),e.store&&e.store.get&&this.sort(e.store.get(this)||[]),
a(this,(r=[],{captureAnimationState:function(){
r=[],this.options.animation&&[].slice.call(this.el.children).forEach(function(t){
if("none"!==F(t,"display")&&t!==$t.ghost){r.push({target:t,rect:z(t)})
;var e=i({},r[r.length-1].rect);if(t.thisAnimationDuration){var n=B(t,!0)
;n&&(e.top-=n.f,e.left-=n.e)}t.fromRect=e}})},addAnimationState:function(t){
r.push(t)},removeAnimationState:function(t){r.splice(function(t,e){
for(var n in t)if(t.hasOwnProperty(n))for(var r in e)if(e.hasOwnProperty(r)&&e[r]===t[n][r])return+n
;return-1}(r,{target:t}),1)},animateAll:function(t){var e=this
;if(!this.options.animation)return clearTimeout(n),
void("function"==typeof t&&t());var a=!1,o=0;r.forEach(function(t){
var n=0,r=t.target,i=r.fromRect,s=z(r),c=r.prevFromRect,l=r.prevToRect,d=t.rect,u=B(r,!0)
;u&&(s.top-=u.f,
s.left-=u.e),r.toRect=s,r.thisAnimationDuration&&K(c,s)&&!K(i,s)&&(d.top-s.top)/(d.left-s.left)===(i.top-s.top)/(i.left-s.left)&&(n=function(t,e,n,r){
return Math.sqrt(Math.pow(e.top-t.top,2)+Math.pow(e.left-t.left,2))/Math.sqrt(Math.pow(e.top-n.top,2)+Math.pow(e.left-n.left,2))*r.animation
}(d,c,l,e.options)),
K(s,i)||(r.prevFromRect=i,r.prevToRect=s,n||(n=e.options.animation),
e.animate(r,d,s,n)),
n&&(a=!0,o=Math.max(o,n),clearTimeout(r.animationResetTimer),
r.animationResetTimer=setTimeout(function(){
r.animationTime=0,r.prevFromRect=null,
r.fromRect=null,r.prevToRect=null,r.thisAnimationDuration=null
},n),r.thisAnimationDuration=n)}),clearTimeout(n),a?n=setTimeout(function(){
"function"==typeof t&&t()},o):"function"==typeof t&&t(),r=[]},
animate:function(t,e,n,r){if(r){F(t,"transition",""),F(t,"transform","")
;var a=B(this.el),o=a&&a.a,i=a&&a.d,s=(e.left-n.left)/(o||1),c=(e.top-n.top)/(i||1)
;t.animatingX=!!s,
t.animatingY=!!c,F(t,"transform","translate3d("+s+"px,"+c+"px,0)"),
this.forRepaintDummy=function(t){return t.offsetWidth
}(t),F(t,"transition","transform "+r+"ms"+(this.options.easing?" "+this.options.easing:"")),
F(t,"transform","translate3d(0,0,0)"),
"number"==typeof t.animated&&clearTimeout(t.animated),
t.animated=setTimeout(function(){
F(t,"transition",""),F(t,"transform",""),t.animated=!1,
t.animatingX=!1,t.animatingY=!1},r)}}}))}function Ut(t,e,n,r,a,o,i,s){
var c,l,p=t[ut],f=p.options.onMove
;return!window.CustomEvent||d||u?(c=document.createEvent("Event")).initEvent("move",!0,!0):c=new CustomEvent("move",{
bubbles:!0,cancelable:!0
}),c.to=e,c.from=t,c.dragged=n,c.draggedRect=r,c.related=a||e,
c.relatedRect=o||z(e),
c.willInsertAfter=s,c.originalEvent=i,t.dispatchEvent(c),f&&(l=f.call(p,c,i)),l}
function Wt(t){t.draggable=!1}function Gt(){Ct=!1}function Xt(t){
for(var e=t.tagName+t.className+t.src+t.href+t.textContent,n=e.length,r=0;n--;)r+=e.charCodeAt(n)
;return r.toString(36)}function Yt(t){return setTimeout(t,0)}function Kt(t){
return clearTimeout(t)}$t.prototype={constructor:$t,
_isOutsideThisEl:function(t){this.el.contains(t)||t===this.el||(st=null)},
_getDirection:function(t,e){
return"function"==typeof this.options.direction?this.options.direction.call(this,t,e,x):this.options.direction
},_onTapStart:function(t){if(t.cancelable){
var e=this,n=this.el,r=this.options,a=r.preventOnFilter,o=t.type,i=t.touches&&t.touches[0]||t.pointerType&&"touch"===t.pointerType&&t,s=(i||t).target,c=t.target.shadowRoot&&(t.path&&t.path[0]||t.composedPath&&t.composedPath()[0])||s,l=r.filter
;if(function(t){Lt.length=0
;for(var e=t.getElementsByTagName("input"),n=e.length;n--;){var r=e[n]
;r.checked&&Lt.push(r)}
}(n),!x&&!(/mousedown|pointerdown/.test(o)&&0!==t.button||r.disabled)&&!c.isContentEditable&&(this.nativeDraggable||!f||!s||"SELECT"!==s.tagName.toUpperCase())&&!((s=k(s,r.draggable,n,!1))&&s.animated||D===s)){
if(A=G(s),P=G(s,r.draggable),"function"==typeof l){
if(l.call(this,t,s,this))return yt({sortable:e,rootEl:c,name:"filter",
targetEl:s,toEl:n,fromEl:n}),gt("filter",e,{evt:t}),void(a&&t.preventDefault())
}else if(l&&(l=l.split(",").some(function(r){if(r=k(c,r.trim(),n,!1))return yt({
sortable:e,rootEl:r,name:"filter",targetEl:s,fromEl:n,toEl:n}),gt("filter",e,{
evt:t}),!0})))return void(a&&t.preventDefault())
;r.handle&&!k(c,r.handle,n,!1)||this._prepareDragStart(t,i,s)}}},
_prepareDragStart:function(t,e,n){
var r,a=this,o=a.el,i=a.options,s=o.ownerDocument;if(n&&!x&&n.parentNode===o){
var c=z(n);if(L=o,S=(x=n).parentNode,E=x.nextSibling,D=n,M=i.group,$t.dragged=x,
tt={target:x,clientX:(e||t).clientX,clientY:(e||t).clientY
},at=tt.clientX-c.left,
ot=tt.clientY-c.top,this._lastX=(e||t).clientX,this._lastY=(e||t).clientY,
x.style["will-change"]="all",r=function(){gt("delayEnded",a,{evt:t
}),$t.eventCanceled?a._onDrop():(a._disableDelayedDragEvents(),
!p&&a.nativeDraggable&&(x.draggable=!0),a._triggerDragStart(t,e),yt({sortable:a,
name:"choose",originalEvent:t}),j(x,i.chosenClass,!0))
},i.ignore.split(",").forEach(function(t){R(x,t.trim(),Wt)}),y(s,"dragover",Ht),
y(s,"mousemove",Ht),
y(s,"touchmove",Ht),i.supportPointer?(y(s,"pointerup",a._onDrop),
!this.nativeDraggable&&y(s,"pointercancel",a._onDrop)):(y(s,"mouseup",a._onDrop),
y(s,"touchend",a._onDrop),
y(s,"touchcancel",a._onDrop)),p&&this.nativeDraggable&&(this.options.touchStartThreshold=4,
x.draggable=!0),gt("delayStart",this,{evt:t
}),!i.delay||i.delayOnTouchOnly&&!e||this.nativeDraggable&&(u||d))r();else{
if($t.eventCanceled)return void this._onDrop()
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
;v(t,"mouseup",this._disableDelayedDrag),
v(t,"touchend",this._disableDelayedDrag),
v(t,"touchcancel",this._disableDelayedDrag),
v(t,"pointerup",this._disableDelayedDrag),
v(t,"pointercancel",this._disableDelayedDrag),
v(t,"mousemove",this._delayedDragTouchMoveHandler),
v(t,"touchmove",this._delayedDragTouchMoveHandler),
v(t,"pointermove",this._delayedDragTouchMoveHandler)},
_triggerDragStart:function(t,e){
e=e||"touch"==t.pointerType&&t,!this.nativeDraggable||e?this.options.supportPointer?y(document,"pointermove",this._onTouchMove):y(document,e?"touchmove":"mousemove",this._onTouchMove):(y(x,"dragend",this),
y(L,"dragstart",this._onDragStart));try{document.selection?Yt(function(){
document.selection.empty()}):window.getSelection().removeAllRanges()}catch(n){}
},_dragStarted:function(t,e){if(vt=!1,L&&x){gt("dragStarted",this,{evt:e
}),this.nativeDraggable&&y(document,"dragover",zt);var n=this.options
;!t&&j(x,n.dragClass,!1),
j(x,n.ghostClass,!0),$t.active=this,t&&this._appendGhost(),yt({sortable:this,
name:"start",originalEvent:e})}else this._nulling()},
_emulateDragOver:function(){if(et){
this._lastX=et.clientX,this._lastY=et.clientY,qt()
;for(var t=document.elementFromPoint(et.clientX,et.clientY),e=t;t&&t.shadowRoot&&(t=t.shadowRoot.elementFromPoint(et.clientX,et.clientY))!==e;)e=t
;if(x.parentNode[ut]._isOutsideThisEl(t),e)do{if(e[ut]&&e[ut]._onDragOver({
clientX:et.clientX,clientY:et.clientY,target:t,rootEl:e
})&&!this.options.dragoverBubble)break;t=e}while(e=w(e));Mt()}},
_onTouchMove:function(t){if(tt){
var e=this.options,n=e.fallbackTolerance,r=e.fallbackOffset,a=t.touches?t.touches[0]:t,o=C&&B(C,!0),i=C&&o&&o.a,s=C&&o&&o.d,c=Dt&&dt&&X(dt),l=(a.clientX-tt.clientX+r.x)/(i||1)+(c?c[0]-St[0]:0)/(i||1),d=(a.clientY-tt.clientY+r.y)/(s||1)+(c?c[1]-St[1]:0)/(s||1)
;if(!$t.active&&!vt){
if(n&&Math.max(Math.abs(a.clientX-this._lastX),Math.abs(a.clientY-this._lastY))<n)return
;this._onDragStart(t,!0)}if(C){o?(o.e+=l-(nt||0),o.f+=d-(rt||0)):o={a:1,b:0,c:0,
d:1,e:l,f:d}
;var u="matrix(".concat(o.a,",").concat(o.b,",").concat(o.c,",").concat(o.d,",").concat(o.e,",").concat(o.f,")")
;F(C,"webkitTransform",u),
F(C,"mozTransform",u),F(C,"msTransform",u),F(C,"transform",u),nt=l,rt=d,et=a}
t.cancelable&&t.preventDefault()}},_appendGhost:function(){if(!C){
var t=this.options.fallbackOnBody?document.body:L,e=z(x,!0,Dt,!0,t),n=this.options
;if(Dt){
for(dt=t;"static"===F(dt,"position")&&"none"===F(dt,"transform")&&dt!==document;)dt=dt.parentNode
;dt!==document.body&&dt!==document.documentElement?(dt===document&&(dt=H()),
e.top+=dt.scrollTop,e.left+=dt.scrollLeft):dt=H(),St=X(dt)}
j(C=x.cloneNode(!0),n.ghostClass,!1),
j(C,n.fallbackClass,!0),j(C,n.dragClass,!0),
F(C,"transition",""),F(C,"transform",""),
F(C,"box-sizing","border-box"),F(C,"margin",0),
F(C,"top",e.top),F(C,"left",e.left),F(C,"width",e.width),F(C,"height",e.height),
F(C,"opacity","0.8"),
F(C,"position",Dt?"absolute":"fixed"),F(C,"zIndex","100000"),
F(C,"pointerEvents","none"),
$t.ghost=C,t.appendChild(C),F(C,"transform-origin",at/parseInt(C.style.width)*100+"% "+ot/parseInt(C.style.height)*100+"%")
}},_onDragStart:function(t,e){var n=this,r=t.dataTransfer,a=n.options
;gt("dragStart",this,{evt:t
}),$t.eventCanceled?this._onDrop():(gt("setupClone",this),
$t.eventCanceled||((T=Q(x)).removeAttribute("id"),
T.draggable=!1,T.style["will-change"]="",
this._hideClone(),j(T,this.options.chosenClass,!1),
$t.clone=T),n.cloneId=Yt(function(){
gt("clone",n),$t.eventCanceled||(n.options.removeCloneOnHide||L.insertBefore(T,x),
n._hideClone(),yt({sortable:n,name:"clone"}))
}),!e&&j(x,a.dragClass,!0),e?(bt=!0,
n._loopId=setInterval(n._emulateDragOver,50)):(v(document,"mouseup",n._onDrop),
v(document,"touchend",n._onDrop),
v(document,"touchcancel",n._onDrop),r&&(r.effectAllowed="move",
a.setData&&a.setData.call(n,r,x)),
y(document,"drop",n),F(x,"transform","translateZ(0)")),
vt=!0,n._dragStartId=Yt(n._dragStarted.bind(n,e,t)),y(document,"selectstart",n),
it=!0,
window.getSelection().removeAllRanges(),f&&F(document.body,"user-select","none"))
},_onDragOver:function(t){
var e,n,r,a,o=this.el,s=t.target,c=this.options,l=c.group,d=$t.active,u=M===l,p=c.sort,f=O||d,m=this,h=!1
;if(!Ct){
if(void 0!==t.preventDefault&&t.cancelable&&t.preventDefault(),s=k(s,c.draggable,o,!0),
X("dragOver"),$t.eventCanceled)return h
;if(x.contains(t.target)||s.animated&&s.animatingX&&s.animatingY||m._ignoreWhileAnimating===s)return K(!1)
;if(bt=!1,
d&&!c.disabled&&(u?p||(r=S!==L):O===this||(this.lastPutMode=M.checkPull(this,d,x,t))&&l.checkPut(this,d,x,t))){
if(a="vertical"===this._getDirection(t,s),
e=z(x),X("dragOverValid"),$t.eventCanceled)return h
;if(r)return S=L,Y(),this._hideClone(),
X("revert"),$t.eventCanceled||(E?L.insertBefore(x,E):L.appendChild(x)),K(!0)
;var g=W(o,c.draggable);if(!g||function(t,e,n){
var r=z(W(n.el,n.options.draggable)),a=Z(n.el,n.options,C)
;return e?t.clientX>a.right+10||t.clientY>r.bottom&&t.clientX>r.left:t.clientY>a.bottom+10||t.clientX>r.right&&t.clientY>r.top
}(t,a,this)&&!g.animated){if(g===x)return K(!1)
;if(g&&o===t.target&&(s=g),s&&(n=z(s)),
!1!==Ut(L,o,x,e,s,n,t,!!s))return Y(),g&&g.nextSibling?o.insertBefore(x,g.nextSibling):o.appendChild(x),
S=o,V(),K(!0)}else if(g&&function(t,e,n){
var r=z(U(n.el,0,n.options,!0)),a=Z(n.el,n.options,C)
;return e?t.clientX<a.left-10||t.clientY<r.top&&t.clientX<r.right:t.clientY<a.top-10||t.clientY<r.bottom&&t.clientX<r.left
}(t,a,this)){var y=U(o,0,c,!0);if(y===x)return K(!1)
;if(n=z(s=y),!1!==Ut(L,o,x,e,s,n,t,!1))return Y(),
o.insertBefore(x,y),S=o,V(),K(!0)}else if(s.parentNode===o){n=z(s)
;var v,b,w,D=x.parentNode!==o,T=!function(t,e,n){
var r=n?t.left:t.top,a=n?t.right:t.bottom,o=n?t.width:t.height,i=n?e.left:e.top,s=n?e.right:e.bottom,c=n?e.width:e.height
;return r===i||a===s||r+o/2===i+c/2
}(x.animated&&x.toRect||e,s.animated&&s.toRect||n,a),I=a?"top":"left",A=$(s,"top","top")||$(x,"top","top"),P=A?A.scrollTop:void 0
;if(st!==s&&(b=n[I],kt=!1,xt=!T&&c.invertSwap||D),v=function(t,e,n,r,a,o,i,s){
var c=r?t.clientY:t.clientX,l=r?n.height:n.width,d=r?n.top:n.left,u=r?n.bottom:n.right,p=!1
;if(!i)if(s&&lt<l*a){
if(!kt&&(1===ct?c>d+l*o/2:c<u-l*o/2)&&(kt=!0),kt)p=!0;else if(1===ct?c<d+lt:c>u-lt)return-ct
}else if(c>d+l*(1-a)/2&&c<u-l*(1-a)/2)return function(t){return G(x)<G(t)?1:-1
}(e);return(p=p||i)&&(c<d+l*o/2||c>u-l*o/2)?c>d+l/2?1:-1:0
}(t,s,n,a,T?1:c.swapThreshold,null==c.invertedSwapThreshold?c.swapThreshold:c.invertedSwapThreshold,xt,st===s),
0!==v){var N=G(x);do{N-=v,w=S.children[N]
}while(w&&("none"===F(w,"display")||w===C))}if(0===v||w===s)return K(!1)
;st=s,ct=v;var B=s.nextElementSibling,R=!1,H=Ut(L,o,x,e,s,n,t,R=1===v)
;if(!1!==H)return 1!==H&&-1!==H||(R=1===H),
Ct=!0,setTimeout(Gt,30),Y(),R&&!B?o.appendChild(x):s.parentNode.insertBefore(x,R?B:s),
A&&J(A,0,P-A.scrollTop),S=x.parentNode,void 0===b||xt||(lt=Math.abs(b-z(s)[I])),
V(),K(!0)}if(o.contains(x))return K(!1)}return!1}function X(c,l){gt(c,m,i({
evt:t,isOwner:u,axis:a?"vertical":"horizontal",revert:r,dragRect:e,targetRect:n,
canSort:p,fromSortable:f,target:s,completed:K,onMove:function(n,r){
return Ut(L,o,x,e,n,z(n),t,r)},changed:V},l))}function Y(){
X("dragOverAnimationCapture"),
m.captureAnimationState(),m!==f&&f.captureAnimationState()}function K(e){
return X("dragOverCompleted",{insertion:e
}),e&&(u?d._hideClone():d._showClone(m),
m!==f&&(j(x,O?O.options.ghostClass:d.options.ghostClass,!1),
j(x,c.ghostClass,!0)),
O!==m&&m!==$t.active?O=m:m===$t.active&&O&&(O=null),f===m&&(m._ignoreWhileAnimating=s),
m.animateAll(function(){
X("dragOverAnimationComplete"),m._ignoreWhileAnimating=null
}),m!==f&&(f.animateAll(),
f._ignoreWhileAnimating=null)),(s===x&&!x.animated||s===o&&!s.animated)&&(st=null),
c.dragoverBubble||t.rootEl||s===document||(x.parentNode[ut]._isOutsideThisEl(t.target),
!e&&Ht(t)),!c.dragoverBubble&&t.stopPropagation&&t.stopPropagation(),h=!0}
function V(){_=G(x),q=G(x,c.draggable),yt({sortable:m,name:"change",toEl:o,
newIndex:_,newDraggableIndex:q,originalEvent:t})}},_ignoreWhileAnimating:null,
_offMoveEvents:function(){
v(document,"mousemove",this._onTouchMove),v(document,"touchmove",this._onTouchMove),
v(document,"pointermove",this._onTouchMove),
v(document,"dragover",Ht),v(document,"mousemove",Ht),v(document,"touchmove",Ht)
},_offUpEvents:function(){var t=this.el.ownerDocument
;v(t,"mouseup",this._onDrop),
v(t,"touchend",this._onDrop),v(t,"pointerup",this._onDrop),
v(t,"pointercancel",this._onDrop),
v(t,"touchcancel",this._onDrop),v(document,"selectstart",this)},
_onDrop:function(t){var e=this.el,n=this.options
;_=G(x),q=G(x,n.draggable),gt("drop",this,{evt:t
}),S=x&&x.parentNode,_=G(x),q=G(x,n.draggable),
$t.eventCanceled||(vt=!1,xt=!1,kt=!1,
clearInterval(this._loopId),clearTimeout(this._dragStartTimer),Kt(this.cloneId),
Kt(this._dragStartId),
this.nativeDraggable&&(v(document,"drop",this),v(e,"dragstart",this._onDragStart)),
this._offMoveEvents(),
this._offUpEvents(),f&&F(document.body,"user-select",""),F(x,"transform",""),
t&&(it&&(t.cancelable&&t.preventDefault(),
!n.dropBubble&&t.stopPropagation()),C&&C.parentNode&&C.parentNode.removeChild(C),
(L===S||O&&"clone"!==O.lastPutMode)&&T&&T.parentNode&&T.parentNode.removeChild(T),
x&&(this.nativeDraggable&&v(x,"dragend",this),
Wt(x),x.style["will-change"]="",it&&!vt&&j(x,O?O.options.ghostClass:this.options.ghostClass,!1),
j(x,this.options.chosenClass,!1),yt({sortable:this,name:"unchoose",toEl:S,
newIndex:null,newDraggableIndex:null,originalEvent:t}),L!==S?(_>=0&&(yt({
rootEl:S,name:"add",toEl:S,fromEl:L,originalEvent:t}),yt({sortable:this,
name:"remove",toEl:S,originalEvent:t}),yt({rootEl:S,name:"sort",toEl:S,fromEl:L,
originalEvent:t}),yt({sortable:this,name:"sort",toEl:S,originalEvent:t
})),O&&O.save()):_!==A&&_>=0&&(yt({sortable:this,name:"update",toEl:S,
originalEvent:t}),yt({sortable:this,name:"sort",toEl:S,originalEvent:t
})),$t.active&&(null!=_&&-1!==_||(_=A,q=P),yt({sortable:this,name:"end",toEl:S,
originalEvent:t}),this.save())))),this._nulling()},_nulling:function(){
gt("nulling",this),
L=x=S=C=E=T=D=I=tt=et=it=_=q=A=P=st=ct=O=M=$t.dragged=$t.ghost=$t.clone=$t.active=null
;var t=this.el;Lt.forEach(function(e){t.contains(e)&&(e.checked=!0)
}),Lt.length=nt=rt=0},handleEvent:function(t){switch(t.type){case"drop":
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
;var r=mt.modifyOption(this,t,e);n[t]=void 0!==r?r:e,"group"===t&&Pt(n)},
destroy:function(){gt("destroy",this);var t=this.el
;t[ut]=null,v(t,"mousedown",this._onTapStart),
v(t,"touchstart",this._onTapStart),
v(t,"pointerdown",this._onTapStart),this.nativeDraggable&&(v(t,"dragover",this),
v(t,"dragenter",this)),
[].forEach.call(t.querySelectorAll("[draggable]"),function(t){
t.removeAttribute("draggable")
}),this._onDrop(),this._disableDelayedDragEvents(),
wt.splice(wt.indexOf(this.el),1),this.el=t=null},_hideClone:function(){if(!I){
if(gt("hideClone",this),$t.eventCanceled)return
;F(T,"display","none"),this.options.removeCloneOnHide&&T.parentNode&&T.parentNode.removeChild(T),
I=!0}},_showClone:function(t){if("clone"===t.lastPutMode){if(I){
if(gt("showClone",this),$t.eventCanceled)return
;x.parentNode!=L||this.options.group.revertClone?E?L.insertBefore(T,E):L.appendChild(T):L.insertBefore(T,x),
this.options.group.revertClone&&this.animate(x,T),F(T,"display",""),I=!1}
}else this._hideClone()}},Et&&y(document,"touchmove",function(t){
($t.active||vt)&&t.cancelable&&t.preventDefault()}),$t.utils={on:y,off:v,css:F,
find:R,is:function(t,e){return!!k(t,e,t,!1)},extend:function(t,e){
if(t&&e)for(var n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t},throttle:V,
closest:k,toggleClass:j,clone:Q,index:G,nextTick:Yt,cancelNextTick:Kt,
detectDirection:_t,getChild:U,expando:ut},$t.get=function(t){return t[ut]
},$t.mount=function(){
for(var t=arguments.length,e=Array(t),n=0;n<t;n++)e[n]=arguments[n]
;e[0].constructor===Array&&(e=e[0]),e.forEach(function(t){
if(!t.prototype||!t.prototype.constructor)throw"Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(t))
;t.utils&&($t.utils=i(i({},$t.utils),t.utils)),mt.mount(t)})
},$t.create=function(t,e){return new $t(t,e)},$t.version="1.15.7"
;var Vt,Jt=[],Qt=!1;function Zt(){Jt.forEach(function(t){clearInterval(t.pid)}),
Jt=[]}function te(){clearInterval(Rt)}var ee=V(function(t,e,n,r){if(e.scroll){
var a,o=(t.touches?t.touches[0]:t).clientX,i=(t.touches?t.touches[0]:t).clientY,s=e.scrollSensitivity,c=e.scrollSpeed,l=H(),d=!1
;Nt!==n&&(Nt=n,Zt(),Ot=e.scroll,a=e.scrollFn,!0===Ot&&(Ot=Y(n,!0)));var u=0,p=Ot
;do{
var f=p,m=z(f),h=m.top,g=m.bottom,y=m.left,v=m.right,b=m.width,w=m.height,k=void 0,x=void 0,S=f.scrollWidth,C=f.scrollHeight,L=F(f),E=f.scrollLeft,D=f.scrollTop
;f===l?(k=b<S&&("auto"===L.overflowX||"scroll"===L.overflowX||"visible"===L.overflowX),
x=w<C&&("auto"===L.overflowY||"scroll"===L.overflowY||"visible"===L.overflowY)):(k=b<S&&("auto"===L.overflowX||"scroll"===L.overflowX),
x=w<C&&("auto"===L.overflowY||"scroll"===L.overflowY))
;var T=k&&(Math.abs(v-o)<=s&&E+b<S)-(Math.abs(y-o)<=s&&!!E),I=x&&(Math.abs(g-i)<=s&&D+w<C)-(Math.abs(h-i)<=s&&!!D)
;if(!Jt[u])for(var A=0;A<=u;A++)Jt[A]||(Jt[A]={})
;Jt[u].vx==T&&Jt[u].vy==I&&Jt[u].el===f||(Jt[u].el=f,
Jt[u].vx=T,Jt[u].vy=I,clearInterval(Jt[u].pid),
0==T&&0==I||(d=!0,Jt[u].pid=setInterval(function(){
r&&0===this.layer&&$t.active._onTouchMove(Bt)
;var e=Jt[this.layer].vy?Jt[this.layer].vy*c:0,n=Jt[this.layer].vx?Jt[this.layer].vx*c:0
;"function"==typeof a&&"continue"!==a.call($t.dragged.parentNode[ut],n,e,t,Bt,Jt[this.layer].el)||J(Jt[this.layer].el,n,e)
}.bind({layer:u}),24))),u++}while(e.bubbleScroll&&p!==l&&(p=Y(p,!1)));Qt=d}
},30),ne=function(t){
var e=t.originalEvent,n=t.putSortable,r=t.dragEl,a=t.activeSortable,o=t.dispatchSortableEvent,i=t.hideGhostForTarget,s=t.unhideGhostForTarget
;if(e){var c=n||a;i()
;var l=e.changedTouches&&e.changedTouches.length?e.changedTouches[0]:e,d=document.elementFromPoint(l.clientX,l.clientY)
;s(),c&&!c.el.contains(d)&&(o("spill"),this.onSpill({dragEl:r,putSortable:n}))}}
;function re(){}function ae(){}function oe(...t){console.warn("[NST]",...t)}
function ie(...t){console.error("[NST]",...t)}function se(t,e){const n=Vt;Vt=t
;const r=e=>ie(`Feature "${t}" failed`,e);try{const t=e()
;void 0!==t&&Promise.resolve(t).catch(r)}catch(a){r(a)}finally{Vt=n}}
function ce(t){const e=Vt;return void 0===e?t:n=>se(e,()=>t(n))}
function le(t,e){return ce(e=>t(e))}function de(t,e,n=document){
const r=le(t),a=n.querySelector(e);if(a)return r(a),()=>{}
;const o=new MutationObserver(t=>{for(const a of t)for(const t of a.addedNodes){
if(!(t instanceof Element&&n.contains(t)))continue
;const a=t.matches(e)?t:t.querySelector(e);if(a)return o.disconnect(),void r(a)}
});return o.observe(n,{childList:!0,subtree:!0}),()=>o.disconnect()}
function ue(t,e,n=document,r="subtree"){const a=le(t),o="subtree"===r;let i=!0
;function s(t){for(const e of t){if(!i)return
;(o?n.contains(e):e.parentNode===n)&&a(e)}}const c=new MutationObserver(t=>{
const n=new Set
;for(const r of t)for(const t of r.addedNodes)t instanceof Element&&(t.matches(e)&&n.add(t),
o&&t.querySelectorAll(e).forEach(t=>n.add(t)));s(n)
}),l=o?n.querySelectorAll(e):Array.from(n.children).filter(t=>t.matches(e))
;return c.observe(n,{childList:!0,subtree:o}),s(l),()=>{i=!1,c.disconnect()}}
function pe(t,e){let n;return()=>{n?.(),n=fe(t,e)}}function fe(t,e){let n,r=null
;const a=ce(()=>{
r?.isConnected||(n?.(),n=void 0,r=document.querySelector(t),r&&(n=e(r)))
}),o=new MutationObserver(a);return o.observe(document,{childList:!0,subtree:!0
}),a(void 0),()=>{o.disconnect(),n?.(),n=void 0}}function me(t,e={}){
const n=document.createElement(t)
;for(const[r,a]of Object.entries(e))"classList"===r&&"string"==typeof a?a.split(" ").forEach(t=>t&&n.classList.add(t)):"style"===r&&"string"==typeof a?n.setAttribute("style",a):r.startsWith("on")&&"function"==typeof a?n.addEventListener(r.slice(2),a):r in n&&Reflect.get(n,r)!==a?Reflect.set(n,r,a):r in n||n.setAttribute(r,a+"")
;return n}function he(t={}){return me("a",t)}function ge(t={}){
return me("button",t)}function ye(t={}){return me("div",t)}function ve(t={}){
return me("input",t)}function be(t={}){return me("label",t)}function we(t={}){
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
}),$t.mount(new function(){function t(){for(var t in this.defaults={scroll:!0,
forceAutoScrollFallback:!1,scrollSensitivity:30,scrollSpeed:10,bubbleScroll:!0},
this)"_"===t.charAt(0)&&"function"==typeof this[t]&&(this[t]=this[t].bind(this))
}return t.prototype={dragStarted:function(t){var e=t.originalEvent
;this.sortable.nativeDraggable?y(document,"dragover",this._handleAutoScroll):this.options.supportPointer?y(document,"pointermove",this._handleFallbackAutoScroll):e.touches?y(document,"touchmove",this._handleFallbackAutoScroll):y(document,"mousemove",this._handleFallbackAutoScroll)
},dragOverCompleted:function(t){var e=t.originalEvent
;this.options.dragOverBubble||e.rootEl||this._handleAutoScroll(e)},
drop:function(){
this.sortable.nativeDraggable?v(document,"dragover",this._handleAutoScroll):(v(document,"pointermove",this._handleFallbackAutoScroll),
v(document,"touchmove",this._handleFallbackAutoScroll),
v(document,"mousemove",this._handleFallbackAutoScroll)),
te(),Zt(),clearTimeout(l),l=void 0},nulling:function(){
Bt=Nt=Ot=Qt=Rt=jt=Ft=null,Jt.length=0},_handleFallbackAutoScroll:function(t){
this._handleAutoScroll(t,!0)},_handleAutoScroll:function(t,e){
var n=this,r=(t.touches?t.touches[0]:t).clientX,a=(t.touches?t.touches[0]:t).clientY,o=document.elementFromPoint(r,a)
;if(Bt=t,e||this.options.forceAutoScrollFallback||u||d||f){
ee(t,this.options,o,e);var i=Y(o,!0)
;!Qt||Rt&&r===jt&&a===Ft||(Rt&&te(),Rt=setInterval(function(){
var o=Y(document.elementFromPoint(r,a),!0);o!==i&&(i=o,Zt()),ee(t,n.options,o,e)
},10),jt=r,Ft=a)}else{
if(!this.options.bubbleScroll||Y(o,!0)===H())return void Zt()
;ee(t,this.options,Y(o,!1),!1)}}},a(t,{pluginName:"scroll",
initializeByDefault:!0})}),$t.mount(ae,re)
;var Ce,Le=["leave","mug","hospitalize"],Ee={outcome:Le,easyoutcome:Le,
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
travelfilter:["searchfilter","travel"]},Te={easyfight:{weapon:"primary",temp:!1,
outcome:"leave"},fighterino:{weapon:{primary:0,secondary:1,melee:2},
outcome:"leave",hold:!1,temp:!1,assaperk:!1,executeperk:!1,reloadone:!1,
reloadtwo:!1,folded:!1},quickitem:{items:{},folded:!1},quickfaction:{items:{},
folded:!1},quickjail:{bail:!1,bust:!1,score:21e3,folded:!1},cityfind:{
hideItems:!0,folded:!1},armoryfilter:{armor:"",weapons:"",bonuses:"",folded:!1},
auctionfilter:{armor:"",weapon:"",bonus:"",folded:!1},crackingeasy:{nerve:"",
folded:!1},gymspecial:{one:"elites",two:"frontline",oneSelected:"elites",
twoSelected:"frontline",folded:!1},statspies:{compare:[],folded:!1},
pointsmuglight:{threshold:4e6},searchfilter:{online:!1,idle:!1,offline:!1,
hospital:!1,jail:!1,travel:!1,folded:!1}};function Ie(t){const e={}
;for(const[n,[r,a]]of Object.entries(De))Object.hasOwn(t,n)&&null!=t[n]&&((e[r]??={})[a]=t[n])
;return e}function Ae(t){const e={...t},n=Ie(e)
;for(const r of Object.keys(De))delete e[r]
;for(const[r,a]of Object.entries(t.script??{})){
if(!a||"boolean"!=typeof a.enabled)throw Error("Invalid script preference")
;"__proto__"!==r&&(n[r]={...n[r],enabled:a.enabled})}
return Object.keys(n).length&&(e.script=n),e}function _e(){
return"undefined"!=typeof PDA_storage||"flutter_inappwebview"in window||"flutter"in window
}var Pe="nstdata",qe={},Me={},Oe=Promise.resolve(),Ne=[];function je(t){
if(!t||"object"!=typeof t||Array.isArray(t))throw Error("Invalid settings")
;for(const e of["apikey","tsapikey"])if(e in t&&"string"!=typeof t[e])throw Error("Invalid credential")
;for(const e of["script","userdata","quickitems","quickfaction"])if(e in t&&(!t[e]||"object"!=typeof t[e]||Array.isArray(t[e])))throw Error("Invalid settings section")
;return t}function Fe(t){const{apikey:e,tsapikey:n,...r}=je(t)
;return JSON.stringify({version:2,preferences:r,credentials:{apikey:e,tsapikey:n
}})}function Be(t){if(null===t)return{}
;const{version:e,preferences:n,credentials:r}=JSON.parse(t)
;if(1!==e&&2!==e)throw Error("Unsupported settings version");const a=je({
...je(n),...je(r)});if(1===e)return Ae(a)
;for(const i of Object.values(a.script??{}))if(!i||"object"!=typeof i||Array.isArray(i)||"enabled"in i&&"boolean"!=typeof i.enabled)throw Error("Invalid script preference")
;const o=a.script?.auctionfilter;return o&&(Reflect.deleteProperty(o,"weapons"),
Reflect.deleteProperty(o,"bonuses")),a}function Re(t){
qe=t,Me=Ne.reduce((t,e)=>e(t),qe)}function He(t){
return!t||0===Object.keys(t).length}function ze(t){const e=void 0===t?Me:Me[t]
;return e&&"object"==typeof e?structuredClone(e):e}function $e(t,e=!1){
return Me.script?.[t]?.enabled??e}function Ue(t){return structuredClone({
...Te[t],...Me.script?.[t]})}function We(t,e){const n={...Me.script?.[t]
},r=Te[t],a=n[e]??r[e];return a&&"object"==typeof a?structuredClone(a):a}
function Ge(t,e){return We(t,e)}function Xe(t,e){return Je({script:{[t]:e}})}
function Ye(t){const[e,n]=De[t];return We(e,n)}function Ke(t,e){const[n,r]=De[t]
;return Je({script:{[n]:{[r]:e}}})}function Ve(t){Ne.push(t),Me=t(Me)
;const e=Oe.then(async()=>{try{const e=Be(await Ce.read()),n=t(e),r=Fe(n)
;return r!==Fe(e)&&await Ce.write(r),qe=n,!0}catch{
return ie("Failed to save NST settings"),!1}finally{Ne.shift(),Re(qe)}})
;return Oe=e.then(()=>{}),e}function Je(t){const e=structuredClone(t)
;return Ve(t=>{if(!e.script)return{...t,...e}
;const n=Object.fromEntries(Object.entries(e.script).map(([e,n])=>[e,{
...t.script?.[e],...n}])),r={...t.script,...n};return{...t,...e,script:r}})}
function Qe(t){return t.length>1?t.sort().join(", "):t[0]||""}
var Ze="Quick Items",tn=un(Ze),en="quickitem",nn="Quick Faction",rn=un(nn),an="quickfaction",on=["cooldowns","networth","notifications","perks","personalstats","profile","refills","timestamp","travel"],sn={
company:Qe(["employees"]),torn:Qe(["items"]),user:Qe([...on,"icons"])}
;function cn(t){
return t.replace(/[ ]*Blood Bag[ :]*/g,"").replace(/[ ]*Bottle of[ :]*/g,"").replace(/[ ]*First Aid[ :]*/g,"").replace(/[ ]*Can of[ :]*/g,"").replace(/[ ]*Grenade[ :]*/g,"").replace(/[ ]*Lawyer's Business Card[ :]*/g,"LBC").replace(/[ ]*Feathery Hotel Coupon[ :]*/g,"FHC").trim()
}function ln(t){return+(t+"").replace(/[^\d]/g,"")||0}function dn(t){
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
const i=Ye(r),s=ve({id:"nst-"+un(e),type:o,classList:"nst-input",placeholder:n,
"aria-label":n,value:"number"===o?+(i??0):(i??"")+""})
;"number"===o&&(s.min="0"),s.addEventListener("input",()=>{
const t=Ye(r),e="number"===o?ln(s.value):s.value.trim()
;e!==("number"===o?+(t??0):(t??"")+"")&&(Ke(r,e),a?.())});const c=hn(s)
;return t.append(c),c}(t,"number")}function yn(t,e,n,r,a){const o=ve({...t,
type:"checkbox",checked:r})
;return o.classList.add("nst-choice"),o.addEventListener("change",t=>a(o.checked,t)),
hn(o,be({textContent:e,htmlFor:o.id,title:n}))}
function vn({key:t,...e},n,r,a=!1){return yn(e,n,r,$e(t,a),(e,r)=>{
const o=r.currentTarget;(function(t,e){return Je({script:{[t]:{enabled:e}}})
})(t,e).then(e=>{
e||(o.checked=$e(t,a),o.dispatchEvent(new Event("nst-save-failed",{bubbles:!0
})),alert(`NST could not save the change to ${n}. Please try again.`))})})}
function bn({key:t,...e},n,r="",a){return yn(e,n,r,!!Ye(t),(e,n)=>{
!!Ye(t)!==e&&(Ke(t,e),a?.(n))})}
function wn({key:t,name:e,id:n,value:r,label:a=r}){const o=ve({id:n,
type:"radio",classList:"nst-choice",name:e,value:r,checked:Ye(t)===r})
;return o.addEventListener("change",()=>{o.checked&&Ke(t,r)}),hn(o,be({
textContent:a,htmlFor:n}))}function kn(t){
const{elem:e,key:n,id:r,label:a,options:o,optionLabels:i={},cback:s}=t,c=Ye(n)??"",l=be({
htmlFor:r,textContent:a,classList:"nst-select-label"}),d=me("select",{id:r,
classList:"nst-input"}),u=[...new Set(o)].sort((t,e)=>t.localeCompare(e))
;for(const f of["",...u.filter(Boolean)]){
const t=document.createElement("option")
;t.value=f,t.textContent=Object.hasOwn(i,f)?i[f]:f||"All",d.appendChild(t)}
d.value=u.includes(c)?c:"",d.addEventListener("change",()=>{Ke(n,d.value),s()})
;const p=hn(l,d);return e.appendChild(p),p}
var xn=["Motorcycle Helmet","Welding Helmet","Leather","Combat","Assault","Riot","Dune","Delta","Sentinel","Vanguard","Marauder","EOD","Spectre"],Sn=["Hammer","Baseball Bat","Crowbar","Knuckle Dusters","Pen Knife","Kitchen Knife","Dagger","Axe","Scimitar","Chainsaw","Samurai Sword","Glock 17","Raven MP25","Ruger 57","Beretta M9","USP","Beretta 92FS","Fiveseven","Magnum","Desert Eagle","Dual 92G Berettas","Sawed-Off Shotgun","Benelli M1 Tactical","MP5 Navy","P90","AK-47","M4A1 Colt Carbine","Benelli M4 Super","M16 A2 Rifle","Steyr AUG","M249 SAW","Minigun","Snow Cannon","Neutrilux 2000","Springfield 1911","Egg Propelled Launcher","9mm Uzi","RPG Launcher","Leather Bullwhip","Ninja Claws","Yasukuni Sword","Rusty Sword","Wand of Destruction","Butterfly Knife","XM8 Rifle","Taser","Cobra Derringer","S&W Revolver","Claymore Sword","Crossbow","Enfield SA-80","Jackhammer","Swiss Army Knife","Mag 7","Spear","Vektor CR-21","Flare Gun","Heckler & Koch SL8","SIG 550","BT MP9","Chain Whip","Wooden Nunchaku","Kama","Kodachi","Sai","Type 98 Anti Tank","Bushmaster Carbon 15","Taurus PT92","Blowgun","Bo Staff","Katana","Qsz-92","SKS Carbine","Twin Tiger Hooks","Wushu Double Axes","Ithaca 37","Lorcin 380","S&W M29","Flamethrower","Dual Axes","Dual Hammers","Dual Scimitars","Dual Samurai Swords","Pair of High Heels","Fine Chisel","Ivory Walking Cane","Gold Plated AK-47","Handbag","Pink Mac-10","Macana","Slingshot","Metal Nunchaku","Flail","SIG 552","ArmaLite M-15A4","Guandao","Lead Pipe","Ice Pick","Cricket Bat","Frying Pan","Pillow","MP5k","AK74U","Skorpion","TMP","Thompson","MP 40","Luger","Blunderbuss","Blood Spattered Sickle","Dual TMPs","Dual Bushmasters","Dual MP5s","Dual P90s","Dual Uzis","Golden Broomstick","Devil's Pitchfork","Pair of Ice Skates","Diamond Icicle","Tavor TAR-21","Harpoon","Diamond Bladed Knife","Naval Cutlass","Petrified Humerus","Plastic Sword","Penelope","Duke's Hammer","Nock Gun","Beretta Pico","Riding Crop","Rheinmetall MG 3","Homemade Pocket Shotgun","Madball","Tranquilizer Gun","Bolt Gun","Scalpel","Sledgehammer","Bug Swatter","Prototype","Bread Knife","Poison Umbrella","Millwall Brick","SMAW Launcher","China Lake","Milkor MGL","PKM","Negev NG-5","Stoner 96","Meat Hook","Cleaver","Crystalline Falcata","Golf Club","Bone Saw","Cattle Prod","Ban Hammer","Nightstick"],Cn=["Blindfire","Burn","Demoralized","Emasculate","Freeze","Hazardous","Laceration","Poisoned","Severe Burning","Shock","Sleep","Smash","Spray","Storage","Toxin","Achilles","Assassinate","Backstab","Berserk","Bleed","Blindside","Bloodlust","Comeback","Conserve","Cripple","Crusher","Cupid","Deadeye","Deadly","Disarm","Double-edged","Double Tap","Empower","Eviscerate","Execute","Expose","Finale","Focus","Frenzy","Fury","Grace","Home Run","Irradiate","Motivation","Paralyze","Parry","Penetrate","Plunder","Powerful","Proficience","Puncture","Quicken","Rage","Revitalize","Roshambo","Slow","Smurf","Specialist","Stricken","Stun","Suppress","Sure Shot","Throttle","Warlord","Weaken","Wind-up","Wither"]
;function Ln(t,e){const n=ye({classList:"nst-filters"});return kn({elem:n,
key:t+"weapons",id:`nst-${t}-weapons`,label:"Weapon",options:Sn,cback:e}),kn({
elem:n,key:t+"bonuses",id:`nst-${t}-bonuses`,label:"Bonus",options:Cn,cback:e}),
n}function En(t){return t.toLowerCase().replace(/\s+/g,"")}
var Dn=[...xn,"Other"];function Tn(t,e,n){kn({elem:t,key:e+"armor",
id:`nst-${e}-armor`,label:"Armor Set / Item",options:"aucf"===e?Dn:xn,cback:n})}
var In="M3 5h18l-7 8v6l-4 2v-8Z",An="m3 7 9-5 9 5v10l-9 5-9-5Zm0 0 9 5 9-5m-9 5v10M8 4l9 5",_n={
armoryfilterFolded:In,auctionfilterFolded:In,filtersFolded:In,
quickitemsFolded:An,quickfactionFolded:An,
quickjailFolded:"M3 4h18M3 20h18M6 4v16M12 4v16M18 4v16",
cityfindsFolded:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
statspiesFolded:"M4 3v17h17M9 16v-5m5 5V5m5 11V8",
fighterinoFolded:"M12 21a9 9 0 1 0 0-18 9 9 0 1 0 0 18ZM12 1v6m0 10v6M1 12h6m10 0h6",
specialgymFolded:"M2 12h20M4 8v8m4-11v14m8-14v14m4-11v8",
easycrackingFolded:"M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0m-4 8v2"}
;function Pn(t,e){
const n=document.createElementNS("http://www.w3.org/2000/svg","svg")
;n.setAttribute("class",e),
n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true")
;const r=document.createElementNS(n.namespaceURI,"path")
;return r.setAttribute("d",t),n.appendChild(r),n}function qn(t,e,n){
const r="nst-"+un(e),a=document.querySelector(`[data-nst-fold="${t}"]`)
;if(a)return a;const o=ye({classList:"nst-box"}),i=ye({id:"nst-panel-"+t,
classList:"nst-box-content"}),s=ge({type:"button",classList:"nst-box-header",
"aria-controls":i.id}),c=ye({id:r,classList:"nst-box-row","data-nst-fold":t})
;function l(t){
i.classList.toggle("nst-hidden",t),s.setAttribute("aria-expanded",!t+"")}
return l(Ye(t)??!1),s.addEventListener("click",()=>{
const e=!i.classList.contains("nst-hidden");l(e),Ke(t,e)
}),s.append(Pn(_n[t],"nst-box-icon"),xe({classList:"nst-box-title",textContent:e
}),Pn("M6 9l6 6 6-6","nst-arrow")),
i.appendChild(c),o.append(s,i),n.insertAdjacentElement("beforebegin",o),c}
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
;return{weapons:{name:t.weapons.trim().toLowerCase(),bonus:En(t.bonuses)},
armour:{name:t.armor.trim().toLowerCase(),bonus:""}}}let o=a();function i(t){
const e=function(t){const e=t.closest(Fn)
;return e?e.matches(Mn.weapons)?"weapons":e.matches(Mn.armor)?"armour":null:null
}(t);if(!e)return;const n=o[e];!function(t,e,n,r){const a=t.parentElement
;if(!a)return;const o=function(t,e){
return!e||t.textContent.trim().toLowerCase().includes(e)
}(t,n),i="armour"===e||!r||Array.from(a.querySelectorAll(Mn.bonusIcon)).some(t=>t.classList.contains("bonus-attachment-"+r))
;a.classList.toggle("nst-hidden",!(o&&i))}(t,e,n.name,n.bonus)}function s(){
t.querySelectorAll(Bn).forEach(t=>{t.querySelectorAll(Mn.itemName).forEach(i)})}
function c(){o=a(),window.clearTimeout(r),r=window.setTimeout(s,250)}
const l=Ln("armf",c),d=ye({classList:"nst-filters nst-hidden"});function u(){
const e=!!t.querySelector(jn.armor)?.getClientRects().length
;l.classList.toggle("nst-hidden",e),d.classList.toggle("nst-hidden",!e)}
Tn(d,"armf",c),n.append(l,d),e.appendChild(n);const p=new MutationObserver(e=>{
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
}],Hn="div.item-cont-wrap",zn=[...Sn,...xn].map(t=>t.toLowerCase()),$n=new Set(Cn.map(En))
;function Un(){const{weapon:t,bonus:e,armor:n}=Ue("auctionfilter");return{
weapon:Sn.includes(t)?t.toLowerCase():"",bonus:Cn.includes(e)?En(e):"",
armor:Dn.includes(n)?n.toLowerCase():""}}function Wn(t,e){
const n=t=>e?e===t:$n.has(t)
;for(const r of t.querySelectorAll("div.item-bonuses :is(i, [title])")){
for(const e of r.classList)if(e.startsWith("bonus-attachment-")&&n(e.slice(17)))return!0
;const t=r.getAttribute("title")??""
;if(n(En(t.match(/>([^<]+)</)?.[1]??t)))return!0}return!1}function Gn(t){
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
;a="other"===e.armor?!zn.some(t=>r.includes(t))&&!Wn(t):e.armor?r.includes(e.armor):r.includes(e.weapon)&&(!e.bonus||Wn(t,e.bonus)),
t.parentElement?.classList.toggle("nst-hidden",!a)}(t,e),r=function(t,e){
const n=qn("auctionfilterFolded","auction filter",t),r=Ln("aucf",()=>{
const t=r.querySelector("#nst-aucf-armor")
;t.value&&(t.value="",Xe("auctionfilter",{armor:""})),e()
}),a=r.querySelectorAll("select");return Tn(r,"aucf",()=>{
Array.from(a).some(t=>t.value)&&(a.forEach(t=>{t.value=""}),Xe("auctionfilter",{
weapon:"",bonus:""})),e()}),n.appendChild(r),n}(t,()=>{
e=Un(),t.querySelectorAll(Hn).forEach(n)
}),a=ue(n,Hn,t),o=ue(Gn,".tabContainer > .tabContent > :is(.items-list-wrap, .pagination-wrap)",t)
;return()=>{a(),o(),r.closest(".nst-box")?.remove()}})}];function Yn(t){
return new URLSearchParams(window.location.search).get(t)}function Kn(){
return Yn("sid")||void 0}function Vn(){
return window.location.hash.replace(/^#\/(?:\w+=)?/,"")}var Jn={add:()=>({
closeSel:"li",mvSel:".info-wrap"}),manage:()=>({closeSel:'[class^="item"]',
mvSel:'[class^="rrp"]'})};function Qn(){document.addEventListener("dblclick",Zn)
}function Zn(t){const e=t.target;if(!e||"INPUT"!==e.tagName)return
;const{classList:n}=e;n.contains("buyAmountInput")?function(t){
const e=t.closest("div[class^=buyMenu]")?.querySelector("span[class^=amount]"),n=parseInt(e?.innerText?.match(/x(\d+)/)?.[1]??"1",10)
;Se(t,Math.min(n,1e4).toString(),"native")
}(e):n.contains("input-money")?function(t){const e=Jn[Vn()]?.();if(!e)return
;const{closeSel:n,mvSel:r}=e,a=t.closest(n)
;if(!a||a.classList.contains("disabled"))return
;if(!a.querySelector("img")?.src.match(/\d+/)?.[0])return
;const o=a.querySelector(r)
;o&&Se(t,""+(parseInt(o.innerText.replace(/\D/g,"")||"0",10)-1))
}(e):n.contains("clear-all")?function(t){
const e=t.closest("li")?.querySelector("div.name-wrap")
;Se(t,parseInt(e?.innerText?.match(/x(\d+)/)?.[1]??"1",10).toString())
}(e):n.contains("removeAmount")&&function(t){
const e=t.closest("div[class^=row]")?.querySelector("div[class^=desc]")
;Se(t,parseInt(e?.innerText?.match(/x(\d+)/)?.[1]??"1",10).toString())}(e)}
var tr=[{key:"bazaarautoprice",name:"Bazaar prices and quantities",
description:"Double-click a price to undercut market value by $1, or a quantity to fill it.",
onpage:t.Bazaar,category:e.Bazaar,enabled:!1,readyStates:["interactive"],
run:()=>de(Qn,Nn.bazaarautoprice)}];function er(t,e,n={}){const r={
"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8",
"X-Requested-With":"XMLHttpRequest",Origin:"https://www.torn.com",Accept:"*/*"
},a=t=>{try{return JSON.parse(t)}catch{return t}};function o(t){
const e=a(t.responseText)
;if(void 0!==t.status&&(t.status<200||t.status>=300)&&(!e||"object"!=typeof e||!("error"in e)))throw Error("HTTP "+t.status)
;return e}
const i="POST"===t,s=new URL(e,location.href).origin===location.origin,c=i?"string"==typeof n?n:new URLSearchParams(n).toString():void 0,l={
method:t,headers:r,credentials:"include",body:c};return new Promise((i,d)=>{
if(_e())"GET"===t?PDA_httpGet(e).then(t=>i(o(t))).catch(d):PDA_httpPost(e,r,n).then(t=>i(o(t))).catch(d);else if(s)fetch(e,l).then(async t=>{
if(!t.ok)throw Error("HTTP "+t.status);const e=await t.text();i(a(e))
}).catch(d);else{const t={...l,url:e,data:c,onload:t=>{try{i(o(t))}catch(e){d(e)
}},onerror:d,ontimeout:d,onabort:d};GM.xmlHttpRequest(t)}})}var nr={
1:"Missing API key",2:"Invalid API key",
5:"Torn rate limit reached. Try again in a minute.",
8:"Torn has blocked this IP address",9:"Torn API unavailable",
10:"Key owner is in federal jail",11:"Key change cooldown",
12:"Torn could not read the key",13:"Key temporarily disabled",
14:"Daily API limit reached",
16:"Insufficient API permissions. Use a Limited key or enable the required selections.",
17:"Torn API temporarily unavailable",
18:"API key paused. Resume it in Torn settings."},rr=0;function ar(t,e){
return oe(t),{ok:!1,error:t,code:e}}async function or(t,e,n,r){
const a=r??(ze("apikey")??"")+""
;if(16!==a.length)return ar("Invalid API key length")
;if(void 0===r&&Date.now()<rr)return{ok:!1,
error:nr[5]??"Torn rate limit reached",code:5}
;if("id"in e&&!/^[1-9]\d*$/.test(e.id))return ar("Invalid Torn player ID")
;const o=new URL("https://api.torn.com/v2/"+t);let i
;o.search=new URLSearchParams({...e,comment:"nst",key:a}).toString();try{
const t=new Promise((t,e)=>{i=setTimeout(()=>e(Error("Timeout")),2e4)
}),e=await Promise.race([er("GET",o.href),t])
;if(!e||"object"!=typeof e||Array.isArray(e))return ar("Invalid Torn API response")
;if("error"in e){const t=e.error
;if("number"!=typeof t?.code||!Number.isInteger(t.code)||"string"!=typeof t?.error)return ar("Invalid Torn API response")
;const n=t.code;if(void 0===r&&a===ze("apikey")+""){
if(2===n&&!(await function(t){return Ve(e=>e.apikey===t?{...e,apikey:"",
userdata:{},mugperc:.05}:e)
}(a)))return ar("Could not clear invalid Torn API key",n)
;5===n&&(rr=Date.now()+6e4)}return ar(nr[n]??"Torn API error "+n,n)}const s=e
;return n(s)?{ok:!0,data:s}:ar("Incomplete Torn API response")}catch{
return ar("Torn API request failed. Please try again.")}finally{clearTimeout(i)}
}function ir({profile:t}){
return Number.isSafeInteger(t?.id)&&t.id>0&&(null===t.faction_id||Number.isSafeInteger(t.faction_id))&&"boolean"==typeof t.revivable&&[t.life?.current,t.life?.maximum,t.last_action?.timestamp].every(Number.isFinite)&&"string"==typeof t.status?.state&&(null===t.status.until||Number.isFinite(t.status.until))
}function sr(t){
return ir(t)&&Number.isFinite(t.timestamp)&&[t.cooldowns?.drug,t.networth?.total,t.personalstats?.networth?.total,t.notifications?.messages,t.notifications?.events,t.travel?.time_left].every(Number.isFinite)&&"string"==typeof t.travel?.destination&&"boolean"==typeof t.refills?.energy&&"boolean"==typeof t.refills.nerve&&[t.perks?.merit,t.perks?.job,t.perks?.faction,t.perks?.property,t.perks?.education,t.perks?.book].every(t=>Array.isArray(t)&&t.every(t=>"string"==typeof t))
}function cr(){const t=ze("userdata");return t&&"profile"in t&&sr(t)?t:void 0}
function lr(t){return(t.perks.merit.filter(t=>/mug/i.test(t)).length/5+20)/400}
function dr({profile:t}){return"Hospital"===t.status.state?t.status.until??0:0}
var ur=t=>or("user",{selections:on.join(","),cat:"networth"
},sr,t),pr=()=>or("torn/items",{},t=>Array.isArray(t.items)&&t.items.every(t=>Number.isSafeInteger(t?.id)&&"string"==typeof t.name&&Number.isFinite(t.value?.market_price)))
;function fr(){return document.cookie.match(/(?:^|;)\s*rfc_v=([^;]*)/)?.[1]??""}
function mr(){return _e()?window:unsafeWindow}function hr(){
const t=document?.body?.getAttribute("data-traveling"),e=document?.body?.getAttribute("data-abroad")
;return"false"===t&&"false"===e?"home":"true"===t&&"true"===e?"trav":"false"===t&&"true"===e?"abro":`${t}, ${e}`
}var gr,yr,vr,br,wr=[],kr=[],xr=[];function Sr(t,e,n){
t.some(t=>t.handler===e&&t.stepId===n)||t.push({handler:e,stepId:n})}
function Cr(t){const e=mr();if(!e.fetch.nstFetchPatched){const n=e.fetch
;e.fetch=async(...e)=>{let r=await n(...e);const a=e[0],o=function(t){
const[e]=t.split("#",1),n=e.indexOf("?")
;if(-1!==n)for(const[r,a]of new URLSearchParams(e.slice(n)))if(("step"===r||"sid"===r)&&a)return a
}("string"==typeof a?a:"url"in a?a.url:a+"")
;t&&o&&Object.values(On).includes(o)&&await t
;for(const{stepId:t,handler:n}of wr.slice())o===t&&(r=await n(r));return r
},e.fetch.nstFetchPatched=!0}}function Lr(t,e,n){
n?.aborted||(Cr(),Sr(wr,t,e),n?.addEventListener("abort",()=>{
const n=wr.findIndex(n=>n.handler===t&&n.stepId===e);-1!==n&&wr.splice(n,1)},{
once:!0}))}var Er=new Map,Dr=new Set,Tr=0,Ir=[],Ar=[],_r={};function Pr(t){
if("coordinates"in t){const[e,n]=t.coordinates;return{
entryId:t.row_id.toString(36),itemId:t.item_id,name:t.title,
td:btoa([e,n,t.row_id,t.timestamp].map(t=>t.toString(36)).join("O")),x:e,y:n}}
return{entryId:t.id,itemId:parseInt(t.d,36),name:t.title,
td:btoa([t.c.x,t.c.y,t.id,t.ts].join("O")),x:parseInt(t.c.x,36),
y:parseInt(t.c.y,36)}}async function qr(t){if(!Dr.has(t.entryId)){
Dr.add(t.entryId);try{if(!function(t){if(t&&"object"==typeof t){const e=t
;if("success"in e)return!0===e.success||"true"===e.success||1===e.success
;if("error"in e&&e.error)return!1}return""===t
}(await er("POST","https://www.torn.com/city.php?rfcv="+fr(),{step:"uif",td:t.td
})))throw Error("Torn did not confirm item collection");Fr(Ar=Ar.flatMap(e=>{
const n=e.entries.filter(e=>e.entryId!==t.entryId);return n.length?[{...e,
entries:n,count:n.length}]:[]})),Or(),Mr("Collected "+t.name)}catch(e){
ie("City item collection failed:",e),
Mr(`Could not collect ${t.name}. Try the original item.`,!0)}finally{
Dr.delete(t.entryId)}}}function Mr(t,e=!1){const n=document.createElement("div")
;n.textContent=t,Object.assign(n.style,{position:"fixed",right:"20px",
bottom:"20px",zIndex:"2147483647",background:e?"#8a2424":"#205b32",color:"#fff",
padding:"12px 16px",borderRadius:"8px",boxShadow:"0 3px 12px #0008"
}),document.body.appendChild(n),window.setTimeout(()=>n.remove(),3500)}
function Or(){
const t=document.querySelector('[data-nst-fold="cityfindsFolded"]');if(!t)return
;const e=Ar.map(({item:t,name:e,count:n})=>{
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
t.replaceChildren(o,i)}function Nr(){for(const t of Er.values())t.remove()
;Er.clear(),vr=void 0}function jr(){const t=function(){
const t=mr(),e=t.torn?.map,n=t.L
;return e?.lmap&&e.getLPoint&&Number.isFinite(e.minZoom)&&n?.marker&&n?.divIcon&&n.CRS?.EPSG3857?.pointToLatLng?{
map:e,leaflet:n}:null}();if(!t)return!1;const{map:e,leaflet:n}=t
;vr!==e.lmap&&(Nr(),vr=e.lmap);const r=new Set(Ir.map(t=>t.entryId))
;for(const[a,o]of Er)r.has(a)||(o.remove(),Er.delete(a));for(const o of Ir)try{
const t=n.CRS.EPSG3857.pointToLatLng(e.getLPoint([o.x/2,o.y/2]),e.minZoom),r=Er.get(o.entryId)
;if(r){r.setLatLng(t);continue}const a=n.divIcon({className:"nst-city-marker",
html:`<span class="nst-city-marker-content"><img src="https://www.torn.com/images/items/${o.itemId}/small.png" alt=""></span>`,
iconSize:[48,48],iconAnchor:[24,24]}),i=n.marker(t,{icon:a,interactive:!0,
keyboard:!1,zIndexOffset:1e3}).addTo(e.lmap),s=i.getElement()
;s&&(s.dataset.entryId=o.entryId,
s.dataset.itemId=o.itemId+"",s.title=o.name,s.addEventListener("click",t=>{
t.isTrusted&&(t.preventDefault(),t.stopPropagation(),qr(o))
})),Er.set(o.entryId,i)}catch(a){
oe("Unable to create city item marker:",o.entryId,a)}return Er.size===Ir.length}
function Fr(t){
if(Ir=t.flatMap(t=>t.entries),void 0!==br&&window.clearInterval(br),
br=void 0,!Ir.length)return void Nr();if(jr())return;let e=0
;br=window.setInterval(()=>{
(jr()||++e>=80)&&(window.clearInterval(br),br=void 0)},250)}function Br(t){
const e=t.closest("#tab-menu")
;e&&(qn("cityfindsFolded","City Finds",e).classList.add("nst-finds"),Or())}
async function Rr(t){const e=function(t){const e=t.territoryUserItems
;if("string"==typeof e)try{const t=JSON.parse(function(t){
const e=atob(t),n=Uint8Array.from(e,t=>t.charCodeAt(0))
;return new TextDecoder("utf-8").decode(n)}(e));if(!Array.isArray(t))return
;const n=function(t){const e=new Map;for(const n of t){
const t=Pr(n),r=t.itemId,a="coordinates"in n?n.timestamp:parseInt(n.ts,36)
;if(![r,t.x,t.y,a].every(Number.isFinite))continue;const o=e.get(r)
;o?(o.entries.push(t),o.count++):e.set(r,{item:r,name:n.title||"Item "+r,
count:1,entries:[t]})}return[...e.values()].sort((t,e)=>t.item-e.item)}(t)
;return t.length&&!n.length?void 0:n}catch(n){
return void ie("Failed to decode territory items:",n)}}(t);if(e){
if(Ar=e,Fr(e),gr?.(),
gr=void 0,!e.length)return document.querySelector('[data-nst-fold="cityfindsFolded"]')?.closest(".nst-box")?.remove(),
void(_r={});if(Date.now()-Tr>=6e4||e.some(t=>!_r[t.item])){
yr??=pr().finally(()=>{yr=void 0});const t=await yr;if(e!==Ar)return
;t.ok&&(Tr=Date.now(),_r=Object.fromEntries(t.data.items.map(t=>[t.id,t])))}
gr=de(Br,Nn.cityfinds)}}var Hr=[{key:"cityfind",name:"City Finds",
description:"Highlight items on the city map and show their total market value.",
onpage:t.City,category:e.City,enabled:!1,readyStates:["interactive"],run:()=>{
var t,e;t=Rr,e=Nn.cityitems,_e()||(Sr(kr,t,e),function(){
if(XMLHttpRequest.prototype.nstOpenPatched)return
;const t=XMLHttpRequest.prototype.open,e=new WeakMap
;XMLHttpRequest.prototype.open=function(n,r,a,o,i){t.call(this,n,r,a??!0,o,i)
;const s=e.get(this)
;s&&(this.removeEventListener("readystatechange",s),e.delete(this))
;const[c]=(r+"").split("#",1),l=c.indexOf("?");if(-1===l)return
;const d=new URLSearchParams(c.slice(l)).getAll("step").at(-1),u=kr.filter(t=>t.stepId===d)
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
;n&&Se(t,ln(n.innerText).toString())}(e)}var $r=[{key:"companyrestock",
name:"Company restock",
description:"Double-click a stock quantity to fill in daily sales.",
onpage:t.Company,category:e.Company,enabled:!1,readyStates:["interactive"],
route:()=>/stock/.test(Vn())?"stock":void 0,
run:(t,e)=>document.addEventListener("dblclick",zr,{signal:e})}];function Ur(t){
const e=t.target;if(!(e instanceof HTMLInputElement))return
;const n=e.closest("span.item-desc")||e.parentElement?.parentElement
;if(!n)return;const r=n.querySelector(".instock");if(!r)return
;const a=ln(r.innerText);e.value=""+Math.min(a,100)}function Wr(){
document.addEventListener("dblclick",Ur)}var Gr,Xr=[{key:"cshopmaxbuy",
name:"City shop max buy",
description:"Double-click a quantity to enter the available stock, up to 100.",
onpage:t.Shops,category:e.Shops,enabled:!1,readyStates:["interactive"],
run:()=>de(Wr,Nn.cshopmaxbuy)}],Yr=[{key:"displaycaseitemid",
name:"Display case item IDs",
description:"Show item IDs beside descriptions on the Manage tab.",
onpage:t.DisplayCase,category:e.DisplayCase,enabled:!1,
readyStates:["interactive"],route:()=>/manage/.test(Vn())?"manage":void 0,
run:function(t,e){const n=ue(t=>{
const e=t.closest("[itemid]")?.getAttribute("itemid");if(!e)return
;const n=t.querySelector(".nst-display-id")??xe({
classList:"text-nstmain nst-display-id"})
;n.textContent="ID: "+e,n.isConnected||t.prepend(n)
},Nn.displaycaseitemid+" > [itemid] .name .desc")
;e.addEventListener("abort",()=>{
n(),document.querySelectorAll(".nst-display-id").forEach(t=>t.remove())},{
once:!0})}}],Kr={abandon:"text-nstabandon",bury:"text-nstbury",
burn:"text-nstburn",sink:"text-nstsink",dissolve:"text-nstdissolve"},Vr={
"biological waste":"sink","body part":"dissolve","building debris":"sink",
"dead body":"dissolve",documents:"burn",firearm:"sink","general waste":"burn",
"industrial waste":"sink","murder weapon":"sink","old furniture":"burn",
"broken appliance":"sink",vehicle:"sink"},Jr=".crime-option-sections"
;function Qr(t){return Vr[t.textContent?.trim().toLowerCase().split("?")[0]||""]
}function Zr(t){const e=ue(t=>{const e=Qr(t)
;t.classList.remove(...Object.values(Kr)),e&&t.classList.add(Kr[e])},Jr,t)
;function n(e){
if(!(e.target instanceof Element)||e.target.closest("button"))return
;const n=e.target.closest(Jr);if(!n||!t.isConnected)return;const r=Qr(n)
;r&&n.querySelector(`button[class*="${r}"]`)?.click()}
return t.addEventListener("click",n),()=>{
e(),t.removeEventListener("click",n),t.querySelectorAll(Jr).forEach(t=>t.classList.remove(...Object.values(Kr)))
}}var ta=[{key:"disposalhighlight",name:"Disposal shortcuts",
description:"Highlight the suggested method. Click the row to use it.",
onpage:t.Page,category:e.Crime,enabled:!1,readyStates:["interactive"],
run:(t,e)=>{const n=fe(Nn.disposalhighlight,Zr);e.addEventListener("abort",n,{
once:!0})},route:()=>"crimes"===Kn()&&"disposal"===Vn()?"disposal":void 0}],ea={
primary:Nn.primary,secondary:Nn.secondary,melee:Nn.melee,temp:Nn.temp
},na='div[class^="playerArea"] [class^="playerWindow"] [class*="defender"]'
;function ra(){const t=document.querySelector(na)?.parentElement;t&&la(t)}
var aa,oa=new MutationObserver(ra),ia=new WeakSet,sa=Node.prototype.removeChild
;function ca(t=document){
const e=[...Array.from(t.querySelectorAll('div[class^="dialogButtons"] button')),...Array.from(t.querySelectorAll(".nst-easy-fight button"))]
;if(!e.length)return;const{outcome:n}=Ue("easyfight");return e.find(t=>{
const e=(t.innerText??t.textContent??"").toLowerCase()
;return e.includes(n.toLowerCase())||e.includes("fight")})}
function la(t=document){const e=ca(t);e&&function(t){if(!t)return
;if(document.querySelector(".nst-easy-fight"))return
;const e=(t.innerText??t.textContent??"").toLowerCase().includes("fight"),{temp:n,weapon:r}=Ue("easyfight"),a=n&&e?ea.temp:ea[r],o=document.querySelector(a+' [class^="weaponImage"] img'),i=document.querySelector(a)
;if(!o||!i)return;const s=ye({})
;s.classList.add("nst-easy-fight"),i.appendChild(s),
s.appendChild(t),s.style.position="absolute",s.style.top=(o.offsetTop||22)+"px",
s.style.left="15px",s.style.zIndex="10",t.addEventListener("click",()=>{
s.remove()}),ia.add(t)}(e)}function da(t){
return la(t),oa.disconnect(),oa.observe(t.parentNode,{attributes:!0,
childList:!0,subtree:!0}),()=>{
oa.disconnect(),document.querySelector(".nst-easy-fight")?.remove()}}
Node.prototype.removeChild=function(t){if(ia.has(t))return t;try{
return sa.call(this,t)}catch(e){return ie("Failed to deposit ghost money:",e),t}
};var ua="You do not have enough energy";function pa(){if(!aa)return
;const t=ca()
;t&&/fight/i.test(t.textContent??"")&&(aa.lowEnergy&&t.title!==ua&&(t.title=ua),
aa.lowEnergy||t.title!==ua||t.removeAttribute("title"),
t.classList.toggle("disabled",aa.blocked))}async function fa(t,e){
if(!t.ok)return t;const n=await t.clone().json().catch(()=>null)
;if(e?.aborted)return t;const r=n?.DB
;if(r?.attackStatus&&"notStarted"!==r.attackStatus)return aa=void 0,t
;if("string"!=typeof r?.defenderUser?.playername)return t
;const a=r.defenderUser.playername,o=a.replace(/(?: \[(?:\d+(?:\.\d+)?%|Hospital)\])+$/,""),i="string"==typeof r.error&&/in hospital|unconscious|this fight no longer exists/i.test(r.error),s=/(?:do not have enough|not enough|insufficient) energy/i,c=s.test(n.startErrorTitle??"")||s.test(r.error??"")
;if(c&&(s.test(r.error??"")&&delete r.error,
s.test(n.startErrorTitle??"")&&delete n.startErrorTitle),
i)delete r.error,delete n.startErrorTitle,
r.defenderUser.playername=o+" [Hospital]";else{
const t=r.usersLife?.defender?.lifeBar
;r.defenderUser.playername=null==t||$e("targetstatus")?o:`${o} [${t}%]`}if(aa={
lowEnergy:c,blocked:c||i||r.startButtonTimer?.timeLeft>0
},pa(),!c&&!i&&a===r.defenderUser.playername)return t
;const l=new Headers(t.headers)
;return l.delete("content-length"),l.delete("content-encoding"),
new Response(JSON.stringify(n),{status:t.status,statusText:t.statusText,
headers:l})}function ma(){return"attack"===Kn()?Yn("user2ID")??"attack":void 0}
var ha,ga=[{key:"easyfight",name:"Easy Fight",
description:"Move the fight and selected outcome buttons over your preferred weapon.",
onpage:t.Page,category:e.Fight,enabled:!1,readyStates:["loading"],
run:function(t,e){const n=fe(na,da);window.addEventListener("resize",()=>{
clearTimeout(Gr),Gr=setTimeout(()=>{ra()},250)},{signal:e
}),e?.addEventListener("abort",()=>{clearTimeout(Gr),n()},{once:!0})},route:ma
},{key:"easypreattack",name:"Fight preview",
description:"Show the Fight button before combat and flag low energy or unavailable targets.",
onpage:t.Page,category:e.Fight,enabled:!1,readyStates:["loading"],
run:function(t,e){Lr(e?t=>fa(t,e):fa,Nn.fightmitm,e)
;let n=document.getElementById("attack-root");const r=new MutationObserver(t=>{
if(n?.isConnected){if(!t.some(t=>n?.contains(t.target)))return
}else n=document.getElementById("attack-root");n&&pa()});r.observe(document,{
childList:!0,subtree:!0}),n&&pa(),e?.addEventListener("abort",()=>{
r.disconnect(),aa=void 0},{once:!0})},route:ma}];function ya(t){
if(!(t.target instanceof Element))return
;const e=t.target.closest('ul[class*="slotItems"]')?.closest('li[class^="slot"]')
;if(!e)return;const n=e.querySelector('header [aria-label^="Equip"]')
;n&&n.click()}var va=[{key:"easyloadoutequip",name:"Quick loadout equip",
description:"Click the item area of a loadout to equip it.",onpage:t.Items,
category:e.Items,enabled:!1,readyStates:["interactive"],
run:pe(Nn.easyloadoutequip,function(t){
return t.classList.add("nst-fast-loadout"),t.addEventListener("click",ya),()=>{
t.removeEventListener("click",ya),t.classList.remove("nst-fast-loadout")}})
}],ba=[{key:"effectivebs",name:"Effective battle stats",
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
;const r=function(t){const e=t.split(" ");if(e.length<=2)return null
;const n=e[0].replace(/:/g,""),r=ln(e[1]),a=e[2].replace(/%/g,""),o=a.charAt(0),i=ln(a)
;return{name:n,effective:Math.round(r*("+"===o?i/100+1:1-i/100))}}(n)
;r&&(e[r.name]=r.effective,e.Total+=r.effective)}),e}(r))
;t.lastElementChild?.classList.remove("last"),
a.lastElementChild?.classList.add("last"),e=Array.from(a.children),t.append(a)}
const a=new MutationObserver(e=>{
e.some(e=>e.target===t||e.target.parentNode===t)&&(r(),a.takeRecords())})
;return r(),a.observe(t,{childList:!0,subtree:!0,attributeFilter:["aria-label"]
}),()=>{a.disconnect(),n()}}),condition:()=>"home"===hr()}];function wa(){
return Math.round(Date.now()/1e3)}function ka(t){let e;function n(){
window.clearInterval(e),e=void 0}function r(){
document.hidden?n():void 0===e&&(e=window.setInterval(t,1e3),t())}
return document.hidden||(e=window.setInterval(t,1e3)),
document.addEventListener("visibilitychange",r),()=>{
document.removeEventListener("visibilitychange",r),n()}}var xa=[{
key:"employeela",name:"Employee inactivity",
description:"Highlight employees inactive for over one day in yellow or two days in red.",
onpage:t.Company,category:e.Company,enabled:!1,readyStates:["interactive"],
run:pe(Nn.employeela,function(t){let e,n=!0;return ce(async()=>{
ha??=or("company/employees",{},t=>Array.isArray(t.employees)&&t.employees.every(t=>Number.isSafeInteger(t?.id)&&Number.isFinite(t.last_action?.timestamp))).finally(()=>{
ha=void 0});const r=await ha;if(!n||!t.isConnected||!r.ok)return
;const a=new Map(r.data.employees.map(t=>[t.id,t.last_action.timestamp]))
;e=ue(t=>{const e=t.closest("[data-user]")?.getAttribute("data-user")
;if(!e)return;const n=a.get(+e);if(void 0===n)return;const r=wa()-n
;t.classList.toggle("bg-nstred",r>172800),
t.classList.toggle("bg-nstyellow",r>86400&&r<=172800)
},"ul.employee-list > [data-user] .employee",t)})(void 0),()=>{n=!1,e?.()}})}]
;function Sa(t,e){const n=e.getAll("item_id");if(n.length>1)return t
;const[r]=n,a=Ge(en,"items")
;r&&a?.[r]&&"isEquipped"in a[r]&&(a[r].isEquipped=!1,Xe(en,{items:a}))
;const o=e.getAll("step"),i=e.getAll("action"),s=e.getAll("confirm")
;return 1!==o.length||"actionForm"!==o[0]||1!==i.length||"equip"!==i[0]||s.length>1||"1"===s[0]?t:s.length?t.split("&").map((t,e)=>new URLSearchParams(0===e?t:"?"+t).has("confirm")?"confirm=1":t).join("&"):t+"&confirm=1"
}var Ca=[{key:"equipnoconfirm",name:"Skip equip confirmation",
description:"Equip an item without the confirmation prompt.",onpage:t.Items,
category:e.Items,enabled:!1,readyStates:["loading"],run:()=>{var t,e
;t=Sa,e=Nn.equipnoconfirm,_e()||(Sr(xr,t,e),function(){
if(XMLHttpRequest.prototype.nstSendPatched)return
;const t=XMLHttpRequest.prototype.send
;XMLHttpRequest.prototype.send=function(e){let n=e;if("string"==typeof e&&e)try{
const t=new URLSearchParams(e),r=t.getAll("step").at(-1),a=t.getAll("sid").at(-1)
;let o=e
;for(const{stepId:e,handler:i}of xr)e!==r&&e!==a||(o=i(o,new URLSearchParams(o)),
n=o)}catch(r){ie("XHR send MITM error:",r)}return t.call(this,n)
},XMLHttpRequest.prototype.nstSendPatched=!0}())}}],La=new WeakSet
;function Ea(t){if(!(t.target instanceof Element))return
;const e=t.target.closest(Nn.depositSymbol);if(!e)return
;if(!La.delete(e))return void La.add(e)
;const n=e.closest(".armoury-donate-wrap, .deposit-box, .deposit"),r=n?.querySelector(Nn.depositHandler)
;n&&r&&(r.click(),
n.matches(".armoury-donate-wrap")&&n.querySelector(Nn.depositArmorySelector)?.click())
}function Da(){document.addEventListener("click",Ea)}var Ta=[{
key:"ezdepositcompany",name:"Quick deposit",
description:"Double-click the dollar sign to deposit money.",onpage:t.Company,
category:e.Company,enabled:!1,readyStates:["interactive"],run:Da},{
key:"ezdepositfaction",name:"Quick deposit",
description:"Double-click the dollar sign to deposit money.",onpage:t.Faction,
category:e.Faction,enabled:!1,readyStates:["interactive"],run:Da},{
key:"ezdepositproperty",name:"Quick deposit",
description:"Double-click the dollar sign to deposit money.",
onpage:t.Properties,category:e.Properties,enabled:!1,
readyStates:["interactive"],run:Da}],Ia=Yn("user2ID")??"",Aa={primary:1,
secondary:2,melee:3,temp:5},_a={DB:{}},Pa=_a.DB,qa=!1,Ma=0,Oa={
check:()=>Pa.error?Pa.error:Pa.startButtonTimer?`attack in ${+Pa?.startButtonTimer?.timeLeft}s`:"checking",
start:()=>"start fight",finish:()=>"executing",
end:()=>Pa?.endResult?.info??Pa?.endResult?.groupEvent??"",hit:()=>{
const t=+Pa.defenderUser?.life,e=+Pa.defenderUser?.maxlife
;return`${t} / ${e} (${Math.floor(t/e*100)}%)`},hold:()=>""},Na={hold:()=>({}),
end:()=>({user2ID:Ia}),finish:()=>({step:"finish",
fightResult:Ue("fighterino").outcome}),check:()=>({user2ID:Ia}),start:()=>({
step:"startFight",user2ID:Ia}),hit:()=>({step:"attack",user2ID:Ia,
user1EquipedItemID:Fa()+""})};function ja(){
const t=+Pa.defenderUser?.life,e=_a?.currentAttackStatus,n=Pa?.attackStatus,{hold:r}=Ue("fighterino")
;return r&&t<2?"hold":"end"===n&&"endResult"in Pa?"end":t<2&&"finishOptions"in Pa?"finish":"error"in Pa||"startButtonTimer"in Pa?"check":qa||"notStarted"!==n?qa||"process"===e?"hit":"check":"start"
}function Fa(){
const t=Pa?.attackerAmmoStatus,e=Pa?.currentClips?.[0],n=Pa?.attackerItems?.[1]?.item?.[0]?.currentBonuses,r=Pa?.attackerItems?.[2]?.item?.[0]?.currentBonuses,a=Pa?.currentMove,{assaperk:o,executeperk:i,reloadone:s=!1,reloadtwo:c=!1,weapon:l}=Ue("fighterino"),d={
primary:()=>{
const n=null!=Pa?.attackerItems?.[1]?.item?.[0]?.ID,r=0!==+e?.attackerPrimaryRoundsLeft,a=!t?.[1]?.includes("No ammo")
;return n&&a&&(r||s)},secondary:()=>{
const n=null!=Pa?.attackerItems?.[2]?.item?.[0]?.ID,r=0!==+e?.attackerSecondaryRoundsLeft,a=!t?.[2]?.includes("No ammo")
;return n&&a&&(r||c)},melee:()=>null!=Pa?.attackerItems?.[3]?.item?.[0]?.ID}
;if(0===a&&o){if("Assassinate"===n?.[72]?.title)return 1
;if("Assassinate"===r?.[72]?.title)return 2}if(i&&"Execute"===r?.[75]?.title){
const t=r[75].value
;if(+Pa.defenderUser?.life/+Pa.defenderUser?.maxlife*100<=t)return 2}
if(function(){const t=Pa?.attackerItems?.[5]?.item?.[0]?.ID;if(!t)return!1
;const{temp:e}=Ue("fighterino");if(!e)return!1
;const n=Pa?.defenderItems?.[6]?.item?.[0]?.ID;if(!n)return!0
;const r=["670","1355","348"].includes(n),a=["348","642","644","655","670","675","680","1355"].includes(n)
;return!("256"===t&&r||"392"===t&&a)}())return 5;do{
const t=Object.entries(l).find(([,t])=>+t===Ma)?.[0];if(t&&d[t]?.())return Aa[t]
;Ma++}while(Ma<3);return 999}async function Ba(t){const e=t.target;e.disabled=!0
;const n=ja(),r=Na[n]()
;if("start"===n&&(qa=!0),"finish"===n&&(qa=!1),He(r))return
;const a="https://www.torn.com/page.php?sid=attackData&mode=json&rfcv="+fr(),o={
method:"POST",headers:{"x-requested-with":"XMLHttpRequest"},
body:new URLSearchParams(r)};try{!function(t,e){
_a=t,Pa=t.DB,e.innerText=Oa[ja()](),e.disabled=!1
}(await(await fetch(a,o)).clone().json(),e)}catch(i){ie(i)}}function Ra(t){
!function(t){const e=qn("fighterinoFolded","fighterino",t)
;if(e.querySelector("#nst-fighteroo"))return;e.classList.add("nst-box-column")
;const n=function(){const t=ye({classList:"nst-box-column"}),e=ye({
classList:"nst-outcome"}),n=ye({classList:"nst-outcome"})
;for(const r of Ee.outcome)e.appendChild(wn({key:"outcome",name:"outcome",id:r,
value:r}));return n.appendChild(bn({key:"hold",id:"nst-hold"
},"hold")),n.appendChild(bn({key:"temp",id:"nst-temp"
},"use temp first")),n.appendChild(bn({key:"assaperk",id:"nst-assaperk"
},"assassinate")),n.appendChild(bn({key:"executeperk",id:"nst-executeperk"
},"execute")),t.appendChild(e),t.appendChild(n),t}(),r=ye({
classList:"nst-box-column"}),a=ge({id:"nst-fighteroo",type:"button",
classList:"nst-button nst-action",innerText:"fighterino",onclick:Ba})
;r.appendChild(a),e.appendChild(n),e.appendChild(r)}(t)}var Ha,za=[{
key:"fighterino",name:"Fighterino",
description:"Use one button to check, start, attack and finish a fight.",
onpage:t.Page,category:e.Fight,enabled:!1,readyStates:["interactive"],
run:()=>de(Ra,Nn.fighterino),condition:()=>"attack"===Kn()}]
;async function $a(t){
const{selection:e,api:n,playerID:r,days:a}=t,o=n??ze("apikey")
;if(!o||!/^[1-9]\d*$/.test(r+""))return null
;const i=await er("GET",`https://torn.seintz.com/api/${encodeURIComponent(o+"")}/${e}/${r}/${"fly"===e?"":""+a}`).catch(()=>null)
;return i&&"object"==typeof i?i:null}var Ua={Argentina:167,Canada:41,
"Cayman Islands":35,China:242,Hawaii:134,Japan:225,Mexico:26,"South Africa":297,
Switzerland:175,UAE:271,"United Kingdom":159},Wa={standard:1,airstrip:.7,
private:.5,business:.3},Ga=Object.keys(Wa);function Xa(t,e="standard",n=!1){
if(He(t))return new Date
;const r=new Date(t.timestamp).getTime(),a=(Ua[t.country]??0)*(Wa[e]??1)*6e4,o=n?1e3*ln(t.variance):0
;return new Date(r+a+o)}function Ya(t,e="standard",n=!1){const r=Xa(t,e,n)
;return`${r.getUTCHours().toString().padStart(2,"0")}:${r.getUTCMinutes().toString().padStart(2,"0")}:${r.getUTCSeconds().toString().padStart(2,"0")} TCT`
}async function Ka(t){Ha?.abort();const e=new AbortController;Ha=e
;const n=await t.clone().json();return e.signal.aborted||async function(t,e){
const n=t.user?.userID,r=t.userStatus?.status
;if(!n||!r?.type?.startsWith("traveling"))return
;const a=r.flightType&&Ga.includes(r.flightType)?r.flightType:"business",o=new Promise(t=>{
requestAnimationFrame(()=>t(document.querySelector("#profile-mini-root span.sub-desc")))
}),[i,s]=await Promise.all([o,$a({playerID:n,selection:"fly"})])
;!e.signal.aborted&&i?.isConnected&&s&&function(t,e,n,r){const{signal:a}=r
;let o,i=n
;const s=t.closest("#profile-mini-root")?.querySelector("div.profile-container > svg"),c=s?.nextElementSibling
;function l(){t.isConnected?function(t,e,n){
const r=Date.now(),a=(+Xa(e,n,!1)-r)/1e3,o=(+Xa(e,n,!0)-r)/1e3;let i;var s
;return i=a<=0?"Landing in "+((s=o)<60?Math.max(0,Math.floor(s))+" sec":Math.floor(s/60)+" min"):"Landing after "+Ya(e,n),
function(t,e,n,r){const a=`${e} (${n})`
;t.innerText!==a&&(t.innerText=a,t.setAttribute("aria-live","polite")),
t.style.color=r<=60?"#e74c3c":r<=300?"#f39c12":""}(t,i,n,a),o>0
}(t,e,i)?o??=ka(l):(o?.(),o=void 0):r.abort()}function d(){
const t=Ga.map(t=>t+(t===i?" (current)":"")+": "+Ya(e,t))
;c?.setAttribute("title",t.join("\n")),l()}
s&&(s.style.top="14px"),a.addEventListener("abort",()=>o?.(),{once:!0
}),"standard"!==i&&"business"!==i||t.addEventListener("click",()=>{
i="standard"===i?"business":"standard",d()},{signal:a}),d()}(i,{
timestamp:"string"==typeof s.timestamp||"number"==typeof s.timestamp?s.timestamp:Date.now(),
country:(s.country??"Unknown")+"",variance:(s.variance??0)+""},a,e)}(n,e),t}
var Va=[{key:"flighttimer",name:"Flight countdown",
description:"Show estimated landing times on mini profiles. Click to switch between standard and business flights.",
onpage:t.All,category:e.All,enabled:!1,readyStates:["loading"],
run:()=>Lr(Ka,Nn.minimitm)}],Ja={},Qa={balboas:{req:["defense","dexterity"],
desc:["balboas (def/dex)"]},frontline:{req:["strength","speed"],
desc:["frontline (str/spd)"]},gym3000:{req:["strength"],desc:["gym3000 (str)"]},
isoyamas:{req:["defense"],desc:["isoyamas (def)"]},rebound:{req:["speed"],
desc:["rebound (spd)"]},elites:{req:["dexterity"],desc:["elites (dex)"]}}
;function Za(){["one","two"].forEach(t=>{
const e=document.getElementById(`nst-spgym-${t}-sel`),n=document.getElementById(`nst-spgym-${t}-msg`)
;if(!e||!n)return;const{mainStat:r,secStat:a}=function(t){const e={},n={}
;for(const r in Ja)t.includes(r)?e[r]=Ja[r]:n[r]=Ja[r];return{mainStat:e,
secStat:n}
}(Qa[e.value].req),o=Object.values(r).reduce((t,e)=>+t+ +e,0),i=Object.values(a).reduce(Object.keys(r).length>1?(t,e)=>+t+ +e:(t,e)=>Math.max(+t,+e),0),s=dn(function(t,e){
return t>=1.25*e?t/1.25-e:1.25*e-t
}(o,i)),c=Object.keys(r).length>1?Object.keys(o>=1.25*i?a:r).join(" and "):(o>=1.25*i?Object.keys(a).filter(t=>Ja[t]===i):Object.keys(r)).join("")
;n.innerText=`Gain ${o>=1.25*i?"no more than":""} ${s} ${c}`})}
var to,eo=pe(Nn.specialgym,function(t){
const e=qn("specialgymFolded","Special Gym",t);return["one","two"].forEach(t=>{
const n=ye({id:"nst-spgym-"+t}),r=function(t){
const e=t+"Selected",n=me("select",{id:`nst-spgym-${t}-sel`,
className:"nst-input nst-spgym-sel","aria-label":"Special gym "+t})
;n.addEventListener("change",()=>{Xe("gymspecial",{[e]:n.value}),Za()})
;const r=Ge("gymspecial",e);return Object.entries(Qa).forEach(([t,e])=>{
const a=me("option",{value:t,innerText:e.desc.join()})
;a.selected=r===t,n.appendChild(a)}),n}(t),a=ke({id:`nst-spgym-${t}-msg`,
classList:"nst-spgym-msg"});n.appendChild(r),n.appendChild(a),e.appendChild(n)
}),Object.keys(Ja).length&&Za(),()=>e.closest(".nst-box")?.remove()})
;async function no(t){const e=await t.clone().json()
;if(e&&"object"==typeof e)if("stats"in e&&"object"==typeof e.stats)for(const[n,r]of Object.entries(e.stats))Ja[n]=ln(r?.value);else"stat"in e&&e.stat?.name&&(Ja[e.stat.name]=ln(e.stat.newValue))
;return Za(),t}var ro=[{key:"gymspecial",name:"Special gym requirements",
description:"Show the stat gains needed for two selected special gyms.",
onpage:t.Gym,category:e.Gym,enabled:!1,readyStates:["loading"],run:()=>{
eo(),Lr(no,Nn.gyminfomitm),Lr(no,Nn.gymtrainmitm)}}];function ao(t){
return to||(to=async function(t){const e=(ze("apikey")??"")+""
;if(16!==e.length)return;const n=cr()
;if(n&&Date.now()-1e3*n.timestamp<=3e4)return;const r=await ur()
;if(!r.ok||e!==ze("apikey")+"")return;const a=r.data;await function(t,e,n){
return Ve(r=>r.apikey===t?{...r,userdata:e,mugperc:n}:r)
}(e,a,lr(a))&&e===ze("apikey")+""&&!_e()&&n&&n.profile.id===a.profile.id&&t?.(n,a)
}(t).finally(()=>{to=void 0,setTimeout(()=>ao(t),6e4)}),to)}async function oo(){
return cr()||(await to,cr())}function io(t,e){return t.reduce((t,n)=>{
if(e.test(n)){const e=n.match(/\d+/);return t+(e?ln(e[0]):0)}return t},0)}
async function so(t){const e=await oo();if(!e||!t.isConnected)return
;const{faction:n,job:r,property:a,education:o,book:i}=e.perks,s=[...n,...r,...a,...o,...i],c=s.filter(t=>/% gym gains?/.test(t)),l=["strength","defense","speed","dexterity"].find(e=>t.className.includes(e)),d=t.closest('ul[class*="properties"]')
;if(!l||d?.querySelector(`[class*="${l}"]`)!==t||t.querySelector("#nst-steadfast-"+l))return
;const u=n.filter(t=>t.includes(l+" gym gains")),p=(s??[]).filter(t=>t.includes(l+" gym gains")),f=io(u,/\d+/),m=io(c,/\d+/)+io(p,/\d+/),h=ye({
id:"nst-steadfast-"+l,classList:"nst-steadfast",
innerText:`steadfast: ${f}% (${m}%)`});t.prepend(h)}var co=[{key:"gymsteadfast",
name:"Steadfast and gym bonuses",
description:"Show faction Steadfast and total gym gains for each stat.",
onpage:t.Gym,category:e.Gym,enabled:!1,readyStates:["interactive"],
run:()=>ue(so,Nn.gymsteadfast)}],lo=[{key:"hidefactiondesc",
name:"Hide faction description",
description:"Hide the faction title, description and announcements.",
onpage:t.Faction,category:e.Faction,enabled:!1,readyStates:["interactive"],
run:()=>{document.documentElement.classList.add("nst-hide-fact-desc")}}],uo=[{
key:"hidemedals",name:"Hide medals",
description:"Hide the medals section on player profiles.",onpage:t.Profile,
category:e.Profile,enabled:!1,readyStates:["interactive"],run:function(){
document.documentElement.classList.add("nst-hide-medal")}}],po=[{
key:"hideplane",name:"Hide travel animation",
description:"Hide the plane and travel facts while flying.",onpage:t.Page,
category:e.Home,enabled:!1,readyStates:["loading"],run:()=>{
document.documentElement.classList.add("nst-hide-plane")},
condition:()=>"travel"===Kn()}],fo=[{key:"hideprofilelogs",
name:"Hide profile activity",
description:"Hide the activity log on player profiles.",onpage:t.Profile,
category:e.Profile,enabled:!1,readyStates:["interactive"],run:function(){
document.documentElement.classList.add("nst-hide-profile-logs")}}],mo=[{
key:"hidewargraph",name:"Hide war graph",
description:"Hide the war graph and faction names in the war list.",
onpage:t.Faction,category:e.Faction,enabled:!1,readyStates:["interactive"],
run:()=>{document.documentElement.classList.add("nst-hide-war-graph")}}],ho=[{
key:"idtoname",name:"Player ID beside name",
description:"Include the player ID in the profile heading.",onpage:t.Profile,
category:e.Profile,enabled:!1,readyStates:["interactive"],
run:pe(Nn.idtoname,function(t){return fe("#skip-to-content",e=>{function n(){
const n=t.innerText??t.textContent
;t.isConnected&&e.isConnected&&n&&e.textContent!==n&&(e.textContent=n)}
const r=new MutationObserver(n);return r.observe(t,{childList:!0,
characterData:!0,subtree:!0}),n(),()=>r.disconnect()})})}],go=[{key:"leftalign",
name:"Left-align Torn",description:"Align the desktop page to the left edge.",
onpage:t.All,category:e.All,enabled:!1,readyStates:["loading"],run:()=>{
document.documentElement.classList.add("nst-left-align")}}]
;async function yo(t){if(!t)return;const e=t.parentElement;if(!e)return
;if(e.querySelector(".nst-live-networth"))return;const n=await oo()
;if(!n||!t.isConnected||t.parentElement!==e||e.querySelector(".nst-live-networth"))return
;const r=n.networth.total,a=n.personalstats.networth.total,o=Math.round(r-a),i=o>0?"text-nstgreen":o<0?"text-nstred":"",s=`<b class='${i}'>$${dn(o)}</b>`,c=we({
classList:"last nst-live-networth",tabIndex:0,ariaLabel:"Live NW: "+dn(r)
}),l=xe({classList:"divider"});l.appendChild(xe({textContent:"Live Networth"}))
;const d=xe({classList:`desc ${i} nst-bold`,innerText:` $${dn(r)} `,
style:"margin-left: 3px; margin-right: 3px;"}),u=me("i",{
classList:"networth-info-icon",title:s,style:"margin-left: 6px;"})
;d.appendChild(u),
c.appendChild(l),c.appendChild(d),e.lastElementChild?.classList.remove("last"),
e.appendChild(c)}var vo=[{key:"livenetworth",name:"Live net worth",
description:"Show current net worth and the change from the previous reported total.",
onpage:t.Home,category:e.Home,enabled:!1,readyStates:["interactive"],
run:()=>ue(yo,Nn.livenetworth),condition:()=>"home"===hr()}];function bo(){
document.addEventListener("dblclick",wo)}function wo(t){const e=t.target
;if(!e||"INPUT"!==e.tagName)return;let n=e.parentElement
;for(let u=0;u<3&&n;u++)n=n.parentElement;if(!n)return
;const r=document.querySelector(".travel-agency-market .availableItemsAmount"),a=r?ln(r.getAttribute("value")??"0"):0,o=document.getElementById("user-money"),i=o?ln(o.innerText):0,s=n.querySelector(".cost .c-price"),c=s?ln(s.innerText):0,l=n.querySelector(".stock .stck-amount"),d=function(t,e,n,r){
if(!e||!n||!r)return"";const a=Math.trunc(t/e)
;return Math.min(a>=r?r:a,n).toString()}(i,c,l?ln(l.innerText):0,a);d&&Se(e,d)}
var ko=[{key:"maxbuyabroad",name:"Max buy abroad",
description:"Double-click a quantity to fill the maximum allowed by cash, stock and carrying capacity.",
onpage:t.Home,category:e.Home,enabled:!1,readyStates:["interactive"],
run:()=>de(bo,Nn.maxbuyabroad),condition:()=>"abro"===hr()}];function xo(t,e){
let n,r,a,o=0;return async i=>{const s=++o
;void 0!==n&&cancelAnimationFrame(n),r?.();const c=await i.clone().json()
;if(s!==o)return i;const l=e(c);return n=requestAnimationFrame(()=>{
a?.(),a=void 0,l&&(r=de(t=>{a=l(t)},t))}),i}}var So=xo(Nn.minilastaction,t=>{
const e=t.user?.lastAction?.seconds;if(null!=e)return t=>{const n=xe({
id:"nst-lastaction",textContent:` (${fn(+e).trim()})`});return t.appendChild(n),
()=>n.remove()}}),Co=[{key:"minilastaction",name:"Last action on mini profiles",
description:"Show how long ago the player was active.",onpage:t.All,
category:e.All,enabled:!1,readyStates:["loading"],run:()=>Lr(So,Nn.minimitm)
}],Lo=function(){const t={};for(const[e,n]of Object.entries({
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
}))t[Eo(e)]=n;return t}();function Eo(t){
return t.toLowerCase().replace(/[ -]/g,"_").replace(/[:!,]/g,"")}function Do(t){
const e=t.querySelector(".max-height-fix");if(!e)return
;const n=t.querySelector(".title-black")?.firstChild?.textContent?.replace(/\n/g,"").trim(),r=e.querySelector(".nst-mission-task")
;if(!n)return void r?.remove();const a=function(t){
return Lo[Eo(t)]?.task??"mission not found"}(n)
;if(r?.textContent==="todo: "+a)return;const o=r??xe({
classList:"text-nstmain nst-mission-task"})
;o.replaceChildren(me("br",{}),me("br",{}),me("b",{textContent:"todo:"})," "+a),
r||e.append(o)}var To=[{key:"missionhelper",name:"Mission hints",
description:"Show the task before you accept a mission.",onpage:t.Page,
category:e.Mission,enabled:!1,readyStates:["interactive"],
run:pe(Nn.missionhelper,function(t){
t.querySelectorAll(":scope > div[id^=mission]").forEach(Do)
;const e=new MutationObserver(n=>{const r=new Set
;for(const e of n)if(e.target===t)for(const t of e.addedNodes)t instanceof Element&&t.matches("div[id^=mission]")&&r.add(t);else{
const t=(e.target instanceof Element?e.target:e.target.parentElement)?.closest("div[id^=mission]")
;t&&r.add(t)}for(const e of r)e.parentElement===t&&Do(e);e.takeRecords()})
;return e.observe(t,{subtree:!0,childList:!0,characterData:!0
}),()=>e.disconnect()}),condition:()=>"missions"===Kn()}];function Io(t){
return e=>{"old"in e&&"new"in e&&t(e)}}function Ao(t){GM.notification(t)}
var _o=[{key:"notidrug",name:"Drug cooldown alert",
description:"Notify me when my drug cooldown expires.",onpage:t.Notification,
category:e.Notification,enabled:!1,readyStates:["complete"],run:Io(function(t){
const{old:e,new:n}=t,r=n?.cooldowns?.drug;0!==e?.cooldowns?.drug&&0===r&&Ao({
title:"NST: Drug Cooldown",text:"Your drug cooldown has expired."})})},{
key:"notitrav",name:"Landing alert",
description:"Notify me when my flight is within two minutes of landing.",
onpage:t.Notification,category:e.Notification,enabled:!1,
readyStates:["complete"],run:Io(function(t){
const{old:e,new:n}=t,r=n?.travel?.time_left,a=e?.travel?.time_left,o=n?.travel?.destination,i=e.travel.destination===o&&a>0&&a<=120
;r>0&&r<=120&&!i&&Ao({title:"NST: Travel",text:`${o} - Landing in ${fn(r)}`})})
},{key:"notihosp",name:"Hospital release alert",
description:"Notify me when I have five minutes or less left in hospital.",
onpage:t.Notification,category:e.Notification,enabled:!1,
readyStates:["complete"],run:Io(function(t){
const{old:e,new:n}=t,r=dr(n),a=dr(e),o=n.timestamp,i=r-o,s=a-e.timestamp
;i>0&&i<=300&&!(a>o&&s>0&&s<=300)&&r>wa()&&Ao({title:"NST: Hospital",
text:"Out of hosp in "+fn(Math.round(i))})})},{key:"notimsg",
name:"Message alerts",
description:"Notify me when my unread message count increases.",
onpage:t.Notification,category:e.Notification,enabled:!1,
readyStates:["complete"],run:Io(function(t){
const{old:e,new:n}=t,r=n.notifications.messages;r>e.notifications.messages&&Ao({
title:"NST: New Message",text:`You have ${r} new message${1===r?"":"s"}.`})})},{
key:"notievent",name:"Event alerts",
description:"Notify me when my unread event count increases.",
onpage:t.Notification,category:e.Notification,enabled:!1,
readyStates:["complete"],run:Io(function(t){
const{old:e,new:n}=t,r=n.notifications.events;r>e.notifications.events&&Ao({
title:"NST: New Event",text:`You have ${r} new event${1===r?"":"s"}.`})})}]
;function Po(t){if(!t)return
;const e=t.querySelector(".total-price"),n=t.querySelector(".action")
;e&&n&&ln(e.innerText)*+(ze("mugperc")??.05)>=ln(Ge("pointsmuglight","threshold")+"")&&n.classList.add("nst-mug-target")
}var qo=[{key:"pointsmuglight",name:"Points mug targets",
description:"Highlight listings that meet your mug threshold.",onpage:t.Points,
category:e.Points,enabled:!1,readyStates:["interactive"],
run:()=>ue(Po,Nn.pointsmuglight+" > li")}];function Mo(t){
t.firstElementChild&&function(t){if(!t||t.classList.contains("yes"))return
;t.classList.add("yes");const e=t.getAttribute("href");if(!e)return
;const n=e.replace(/=buy/g,"=buy1").replace(/=remove/g,"=remove1").replace(/&points=\d+$/g,"")
;t.setAttribute("href",n)}(t.firstElementChild)}var Oo=[{key:"pointsnoconfirm",
name:"Skip points confirmation",
description:"Buy points or remove a listing without the confirmation prompt.",
onpage:t.Points,category:e.Points,enabled:!1,readyStates:["interactive"],
run:()=>ue(Mo,Nn.pointsnoconfirm+" > li")}],No=Nn.pokerNameSelector
;function jo(t){if(!t||t.querySelector("a"))return
;const e=t.textContent?.trim()??"";if(!e)return;const n=he({
classList:"nst-pokername",href:"profiles.php?NID="+encodeURIComponent(e),
target:"_blank",innerText:e});t.textContent="",t.appendChild(n)}var Fo=[{
key:"pokername",name:"Poker profile links",
description:"Click a player name at the poker table to open their profile.",
onpage:t.Page,category:e.Casino,enabled:!1,readyStates:["interactive"],
run:pe(Nn.pokername,t=>ue(jo,No,t)),condition:()=>"holdem"===Kn()}]
;function Bo(t,e){const n=Ge(t,"items");if(Object.hasOwn(n,e.id))return!1
;const r=Object.values(n).reduce((t,e)=>Math.max(t,e.order),0);return n[e.id]={
...e,order:r+1},Xe(t,{items:n}),!0}function Ro(t,e,n){const r=ye(),a=ke()
;a.innerHTML=e.text??e.message??"",r.appendChild(a);const o=ke()
;for(const c of Object.values(e.links??{})){const t=he({
classList:[c.class,"t-blue h m-left10"].filter(Boolean).join(" "),href:c.url,
textContent:c.title});for(const e of c.attr?.trim().split(/\s+/)??[]){
const[n,r]=e.split("=");n&&void 0!==r&&t.setAttribute(n,r)}
n&&"#"===c.url&&c.class?.includes("next-act")&&t.addEventListener("click",e=>{
e.preventDefault(),t.dataset.item&&n(t.dataset.item,"1"===t.dataset.fac)
}),o.appendChild(t)}
r.appendChild(o),t.replaceChildren(r),t.classList.remove("text-nstgreen","nstGreen","nstBold")
;const i=r.querySelector(".counter-wrap");if(!i)return
;const s=+(i.dataset.time||0)
;i.innerText=[Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s%60)].join(":")
}function Ho(t,e){
$t.get(t)?.destroy(),t.classList.add("nst-quick-list"),t.replaceChildren(...Object.values(e.items).map(t=>function(t,e){
const{id:n,name:r,quantity:a,isEquipped:o=!1}=t,i=ye({classList:"nst-quick-item"
})
;i.setAttribute("data-itemid",n),void 0!==a&&i.setAttribute("data-qty",a),e.inventory&&i.setAttribute("data-isequip",o+"")
;const s=ge({type:"button",classList:"nst-quick-use"})
;s.addEventListener("click",t=>{t.stopPropagation()
;const r=Ge(e.store,"items")[n];r&&e.use(r)})
;const c=e.inventory||"energy"!==r?function(t={}){return me("img",t)}({
src:`/images/items/${n}/medium.png`,alt:"",classList:"nst-quick-image"
}):me("i",{classList:"currency-points","aria-hidden":!0}),l=xe({textContent:r,
classList:"nst-quick-name"});o&&s.setAttribute("aria-label",r+" (equipped)")
;const d=ge({type:"button",classList:"nst-quick-remove",
"aria-label":"Remove "+r,textContent:"×"})
;return d.addEventListener("click",t=>{t.stopPropagation(),t.preventDefault()
;const r=Ge(e.store,"items");r?.[n]&&(delete r[n],Xe(e.store,{items:r
}),e.reload())}),s.append(c,l),i.append(s,d),i}(t,e))),new $t(t,{animation:150,
handle:".nst-quick-use",dataIdAttr:"data-itemid",store:{get:()=>function(t){
const e=Ge(t,"items");return Object.keys(e).sort((t,n)=>e[t].order-e[n].order)
}(e.store),set:t=>function(t,e){const n=Ge(t,"items");let r=!1
;e.forEach((t,e)=>{n[t]&&n[t].order!==e&&(n[t].order=e,r=!0)}),r&&Xe(t,{items:n
})}(e.store,t.toArray())}})}async function zo(t){
const e=document.getElementById("nst-item-resp")
;e&&(e.replaceChildren(),await async function(t,e){
const{id:n}=t,r="energy"===n?"https://www.torn.com/factions.php?rfcv="+fr():"https://www.torn.com/item.php?rfcv="+fr()
;let a;a="energy"===n?{step:"armouryRefillEnergy"}:{step:"useItem",itemID:n,
fac:"1"};const o=a;try{Ro(e,await er("POST",r,o))}catch(i){e.appendChild(ke({
innerText:["Error using item.",i].join("\n")}))}
}(t,e),e.classList.remove("nst-hidden"))}function $o(){
const t=document.getElementById("nst-"+rn);t&&Ho(t,{items:Ge(an,"items"),
store:an,inventory:!1,use:zo,reload:$o})}function Uo(t){
if(!(t.target instanceof Element))return
;const e=t.target.closest(".name"),n=e?.closest("ul.item-list")?.parentElement
;if(!e||!n||!/tab=armoury&sub=(medical|drugs|consumables|points)(?:&|$)/.test(n.id))return
;t.stopPropagation(),t.preventDefault()
;const r=e.closest("li")?.querySelector("img");let a=e.innerText
;a=/Points/.test(a)?"energy":cn(a.replace(/ x\d+$/,""))
;const o=r?.getAttribute("src"),i="energy"===a?"energy":o?ln(o).toString():""
;i&&Bo("quickfaction",{id:i,name:a})&&$o()}var Wo=[{key:"quickfaction",
name:"Faction Quick Items",
description:"Double-click item names in the armory to add them to your shortcuts.",
onpage:t.Faction,category:e.Faction,enabled:!1,readyStates:["interactive"],
run:pe(Nn.quickfaction,function(t){const e=qn("quickfactionFolded",nn,t)
;return e.parentElement?.appendChild(ye({id:"nst-item-resp",
classList:"nst-box-row nst-hidden"
})),$o(),t.addEventListener("dblclick",Uo),()=>{
t.removeEventListener("dblclick",Uo),
$t.get(e)?.destroy(),e.closest(".nst-box")?.remove()}})}];function Go(){
return ln((Vn().match(/ID=(\d+)/)||["","0"])[1])}var Xo=[{key:"quickghost",
name:"Ghost trade deposit",
description:"Add a Deposit button that puts all available cash into the trade.",
onpage:t.Trade,category:e.Trade,enabled:!1,readyStates:["interactive"],
run:pe(Nn.quickghost,function(t){const e=ye({classList:"nst-ghost-wrap"}),n=ge({
innerText:"deposit",type:"button",classList:"nst-button"})
;return n.addEventListener("click",async()=>{if(!n.disabled&&t.isConnected){
n.disabled=!0;try{await async function(t){const e=Go();if(!e)return
;const n=await async function(){const t=Go();if(!t)return 0
;const e=`https://www.torn.com/trade.php?step=getFullMoney&ID=${t}&rfcv=${fr()}`
;try{return ln(await(await fetch(e,{method:"GET",headers:{
"x-requested-with":"XMLHttpRequest"}})).clone().json())}catch(n){
return ie("Failed to fetch trade money:",n),0}}()
;if(!t.isConnected||Go()!==e||!n)return
;const r="https://www.torn.com/trade.php?rfcv="+fr(),a=new URLSearchParams({
step:"view",ID:e+"",ajax:"true",amount:n+"",sub_step:"addmoney2"});try{
await fetch(r,{method:"POST",headers:{"x-requested-with":"XMLHttpRequest"},
body:a})}catch(o){ie("Failed to deposit ghost money:",o)}}(t)}finally{
n.disabled=!1}}
}),e.appendChild(n),t.insertAdjacentElement("beforebegin",e),()=>e.remove()})
}],Yo=["Primary","Secondary","Melee","Temporary"],Ko=["Medical","Drug","Energy Drink","Alcohol","Candy","Booster","Supply Pack",...Yo],Vo=""
;async function Jo(t,e,n=!1){const{id:r}=t
;Ro(e,await er("POST","https://www.torn.com/item.php?rfcv="+fr(),{
step:"useItem",itemID:r+"",item:r+"",...n?{fac:"1"}:{}}),(t,n)=>Jo({id:t},e,n)),
Zo()}async function Qo(t){
const{category:e}=t,n=document.getElementById("nst-item-resp")
;n&&(n.replaceChildren(),Yo.includes(e??"")?await async function(t,e){
const{id:n,strangeID:r}=t,a={step:"actionForm",item_id:n,type:"5",
action:"equip",item:n,id:r??"",confirm:"1"};let o=t?.isEquipped
;if(o)return e.textContent="Already equipped",
void e.classList.remove("text-nstgreen")
;if(e.innerHTML=await er("POST","https://www.torn.com/item.php?rfcv="+fr(),a)+"",
o=!!e.innerText?.match(/ equipped/),!o)return;e.classList.add("text-nstgreen")
;const i=Ge(en,"items");i?.[n]&&(Object.values(i).forEach(t=>{
"isEquipped"in t&&(t.isEquipped=!1)}),i[n].isEquipped=o,Xe(en,{items:i}),Zo())
}(t,n):await Jo(t,n))}function Zo(){const t=document.getElementById("nst-"+tn)
;if(!t)return;const e=Ge(en,"items"),n=JSON.stringify(e);n!==Vo&&(Vo=n,Ho(t,{
items:e,store:en,inventory:!0,use:Qo,reload:Zo}))}function ti(t){
const e=t.target;if(!/name-wrap/.test(e.className))return
;const n=e.closest("li");if(!n)return;const r=function(t){
const e=t?.dataset?.item,n=t?.dataset?.qty,r=t?.dataset?.category??"",a=t?.querySelector('.cont-wrap ul [class*="equipped"]')?.getAttribute("data-id")??"",o=cn((t?.querySelector(".title-wrap .name-wrap .name"))?.innerText??"")
;return e&&r&&Ko.includes(r)?{id:e,name:o,quantity:n,category:r,strangeID:a,
isEquipped:!1}:null}(n);r&&Bo("quickitem",r)&&Zo()}var ei=[{key:"quickitem",
name:"Quick Items",
description:"Double-click item names to add inventory shortcuts for use or equipment.",
onpage:t.Items,category:e.Items,enabled:!1,readyStates:["interactive"],
run:pe(Nn.quickitem,function(t){
const e=qn("quickitemsFolded",Ze,(t?.parentElement)?.querySelector("div.equipped-items-wrap")??t)
;return e?.parentElement?.appendChild(ye({id:"nst-item-resp",
classList:"nst-box-row"})),Zo(),t.addEventListener("dblclick",ti),()=>{
t.removeEventListener("dblclick",ti),
$t.get(e)?.destroy(),e.closest(".nst-box")?.remove(),Vo=""}})}];function ni(t){
return t?.parentElement}function ri(t,e){
const{item:n,selector:r,reg:a}=e,o=Ge("quickjail",n)??!1,i=ni(t);if(!i)return
;const s=function(t,e){return t.querySelector("a."+e)}(i,r);if(!s)return
;const c=s.getAttribute("href");if(!c)return
;const l=RegExp(a+"$","g"),d=RegExp(a+"1$","g"),u=o?c.replace(l,a+"1"):c.replace(d,a)
;c!==u&&s.setAttribute("href",u)}function ai(t){
const e=+(Ge("quickjail","score")??"0"),n=ni(t);if(!n)return
;const r=t.querySelector("span.time"),a=t.querySelector("span.level")
;if(!r||!a)return
;const o=(r.innerText||"").split(" ").reduce((t,e)=>e.endsWith("h")?t+60*+e.replace("h",""):e.endsWith("m")?t+ +e.replace("m",""):t,0),i=function(t){
return ln(t.innerText.match(/\d+/g)?.join()??"0")}(a)*o,s=i>=e&&0!==e
;t.setAttribute("title","score: "+dn(i)),n.style.display=s?"none":"",ri(t,{
item:"bail",selector:"bye",reg:"buy"}),ri(t,{item:"bust",selector:"bust",
reg:"breakout"})}var oi="span.info-wrap",ii=[{key:"quickjail",name:"Quick Jail",
description:"Filter prisoners and use bail and bust shortcuts.",onpage:t.Jail,
category:e.Jail,enabled:!1,readyStates:["interactive"],
run:pe(Nn.quickjail,function(t){
const e=qn("quickjailFolded","Quick Jail",t.parentElement),n=()=>{
t.querySelectorAll(oi).forEach(ai)},r=ye({classList:"nst-box-column"}),a=ye({
classList:"nst-box-column"});e.append(r,a),gn({elem:r,key:"jailscore",
title:"Jail Score",cback:n}),[{key:"quickbust",title:"Quick Bust"},{
key:"quickbail",title:"Quick Bail"}].forEach(({key:t,title:e})=>{
const r=un(e),o={key:t,id:"nst-"+r,value:r};a.appendChild(bn(o,e,"",n))})
;const o=ue(ai,oi,t);return()=>{o(),e.closest(".nst-box")?.remove()}})
}],si=new WeakSet;async function ci(t){const e=t.parentElement?.parentElement
;if(!e)return;const n=await oo()
;if(!n?.refills||!e.isConnected||!e.contains(t))return
;const r=!!t.closest(Nn.refillreminder),a=r?n.refills.energy:n.refills.nerve
;if(t.classList.toggle(r?"text-nstgreen":"text-nstred",!a),
e.removeAttribute("href"),si.has(e))return;si.add(e)
;const o=r?"https://www.torn.com/gym.php":"https://www.torn.com/crimes.php"
;e.addEventListener("click",()=>window.open(o,"_blank"))}var li=[{
key:"refillreminder",name:"Refill reminders",
description:"Highlight unused energy and nerve refills. Click the bars to open the gym or crimes.",
onpage:t.All,category:e.All,enabled:!1,readyStates:["interactive"],
run:()=>ue(ci,`:is(${Nn.refillreminder}, [class*="bar"][class*="nerve"]) p[class^="barName"]`)
}];function di(t){if(!t)return;const e=t.parentElement;t.remove(),e?.remove()}
var ui=[{key:"removeuglyimage",name:"Hide item previews",
description:"Hide canvas images on the Items page.",onpage:t.Items,
category:e.Items,enabled:!1,readyStates:["loading"],
run:()=>ue(di,Nn.removeuglyimage)}];function pi(t){const e=t.parentElement
;if(t.nodeType===Node.TEXT_NODE&&t.nodeValue&&(!e||!e.isContentEditable)){
const e=t.nodeValue
;e?.includes("Natural Selection")&&(t.nodeValue=e.replaceAll("Natural Selection","NS"))
}}function fi(t){const e=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,null)
;let n=e.currentNode;for(;n;)pi(n),n=e.nextNode()}
var mi,hi=pe("#map",function(t){fi(t);const e=new MutationObserver(t=>{
for(const e of t)e.addedNodes.forEach(fi),"attributes"===e.type&&fi(e.target)})
;return e.observe(t,{childList:!0,subtree:!0,attributes:!0}),()=>e.disconnect()
});function gi(t){fi(t),hi()}var yi=[{key:"renameterritory",
name:"Shorten territory names",
description:"Replace Natural Selection with NS on the city map.",onpage:t.City,
category:e.City,enabled:!1,readyStates:["interactive"],
run:()=>de(gi,Nn.renameterritory)}],vi={};function bi(){
const t=document.querySelector('div[class^="joinWrap"] div[class^="rowsWrap"]')
;t&&0!==t.children.length&&Array.from(t.children).forEach(t=>{
const e=t,n=e.getAttribute("id");if(!n)return;vi[n]||(vi[n]=wa())
;const r=(a=vi[n],fn(900-(wa()-a)));var a
;const o=e.querySelector('div[class^="betBlock"]');if(!o)return
;const i=o.getAttribute("aria-label");if(!i)return
;const s=i.split(":")[1]?.trim();if(!s)return;const c=`${"$"+dn(ln(s))}\n${r}`
;o.innerText!==c&&(o.innerText=c)})}var wi=[{key:"rrtimeout",
name:"Russian roulette countdown",
description:"Show the time left to join each game beside the bet.",
onpage:t.Page,category:e.Casino,enabled:!1,readyStates:["interactive"],
route:()=>"russianRoulette"===Kn()?"russianRoulette":void 0,run:(t,e)=>{
Lr(t=>async function(t,e){const n=await t.clone().json()
;if(e.aborted||"lobby"!==n?.step)return t;const r=n.data;vi={}
;for(const a of Object.values(r)){const{ID:t,timeCreated:e}=a
;void 0!==t&&void 0!==e&&(vi[t]=e)}return mi?.(),mi=ka(bi),t}(t,e),Nn.rrmitm,e),
e.addEventListener("abort",()=>{mi?.(),mi=void 0,vi={}},{once:!0})}}]
;function ki(t){
if(!t.firstElementChild?.classList.contains("item-cont-wrap"))return
;const e=t.querySelectorAll(".bonus-attachment-icons");if(!e.length)return
;const n=t.querySelector("p.t-gray-6");if(!n)return
;const r=document.createDocumentFragment();e.forEach((t,e)=>{
e&&r.appendChild(document.createElement("br")),r.append(mn(t.title))
}),n.replaceChildren(r)}var xi=[{key:"rwbonusauction",name:"Ranked War bonuses",
description:"Show RW bonuses next to item names without opening a tooltip.",
onpage:t.Auction,category:e.Auction,enabled:!1,readyStates:["loading"],
run:pe(Nn.rwbonusauction,function(t){return ue(ki,"li",t)})}];function Si(t){
const e="radiation"===(n=t.className.split("-"))[3]?"radiation":{full:"EOD",
negative:"Delta",sentinel:"defense",vanguard:"dex"}[n[2]]??n[2];var n
;const r=t.parentElement,a=r?.parentElement
;a&&!a.classList.contains("nst-rw-bazaar")&&a.classList.add("nst-rw-bazaar"),
r&&!r.querySelector("span")&&(r.appendChild(xe({textContent:e
})),r.appendChild(me("br",{})))}function Ci(t){
ue(Si,':is([class*="itemsContainner"], [class*="row"]) [class*="iconBonuses"] > div > i',t)
}var Li=[{key:"rwbonusbazaar",name:"Ranked War bonuses",
description:"Show RW bonuses next to item names without opening a tooltip.",
onpage:t.Bazaar,category:e.Bazaar,enabled:!1,readyStates:["loading"],
run:()=>de(Ci,Nn.rwbonusbazaar)}];function Ei(t){
if(t.classList.contains("nst-rw-display"))return;const e=mn(t.title)
;t.classList.add("nst-rw-display"),t.appendChild(xe({textContent:e
})),t.insertAdjacentElement("afterend",me("br",{}))}var Di=[{
key:"rwbonusdisplay",name:"Ranked War bonuses",
description:"Show RW bonuses next to item names without opening a tooltip.",
onpage:t.DisplayCase,category:e.DisplayCase,enabled:!1,
readyStates:["interactive"],run:pe(Nn.rwbonusdisplay,function(t){
return ue(Ei,".bonus-attachment-icons",t)})}];function Ti(t){const e=ye({
classList:"nst-rw-show-wrap"})
;for(const n of Array.from(t.children))n instanceof HTMLElement&&n.title&&e.appendChild(ye({
classList:"nst-rw-single",textContent:mn(n.title)}))
;return e.childElementCount?e:null}function Ii(t){
const e=t.closest("ul.bonuses"),n=e?.parentElement?.querySelector(Mn.itemName),r=e?.querySelector("li.bonus")??e?.lastElementChild
;if(!n||!r)return;const a=Ti(r)
;a&&(n.dataset.nstBonuses=Array.from(a.children,t=>t.textContent).join(", "))}
var Ai=[{key:"rwbonusfaction",name:"Ranked War bonuses",
description:"Show RW bonuses next to item names without opening a tooltip.",
onpage:t.Faction,category:e.Faction,enabled:!1,readyStates:["interactive"],
run:pe(Nn.rwbonusfaction,function(t){const{weapons:e,armor:n,itemList:r}=Mn
;return ue(Ii,`:is(${[e,n,'[id*="armoury-weapons"], [id*="armoury-armour"]'].join(", ")}) ${r} ul.bonuses li i[title]`,t)
})}];function _i(t){const e=t.querySelector(".name-wrap")
;if(!e||e.classList.contains("nst-rw-show"))return
;const n=t.querySelector("ul.bonuses-wrap")?.lastElementChild;if(!n)return
;const r=Ti(n);r&&(e.classList.add("nst-rw-show"),e.appendChild(r))}var Pi=[{
key:"rwbonusitems",name:"Ranked War bonuses",
description:"Show RW bonuses next to item names without opening a tooltip.",
onpage:t.Items,category:e.Items,enabled:!1,readyStates:["loading"],
run:pe(Nn.rwbonusitems,function(t){return ue(_i,"#category-wrap > ul > *",t)})
}],qi=["Strength","Defense","Speed","Dexterity","Total"];function Mi(t){
return!!t&&"object"==typeof t&&!Array.isArray(t)}async function Oi(t,e){
if(!t)throw Error("Missing TornStats key")
;const n=await er("GET",`https://www.tornstats.com/api/v2/${encodeURIComponent(t)}${e}`)
;if(!Mi(n))throw Error("Invalid TornStats response");return n}function Ni(t){
return("number"==typeof t||"string"==typeof t&&""!==t.trim())&&Number.isFinite(+t)
}
var ji=new Set(["1402a5","1c2b3b","1f6fae","21d210","21d476","257b50","258d3f","259d63","279b7d","2ac242","4cffd","30a6cc","2116d2","2770ca"]),Fi=new Set(["253d","2de3","2d3d","235f","5416","5015"])
;function Bi(t={}){const e=He(t)?ze("userdata"):t;return e?"profile"in e?{
playerId:e.profile?.id,factionId:e.profile?.faction_id??0}:{
playerId:e.player_id,factionId:e.faction?.faction_id}:{}}function Ri(t={},e){
if(16!==(e??ze("apikey")+"").length)return!1;const n=He(t)?ze("userdata"):t
;if(He(n))return!1;const{playerId:r,factionId:a}=Bi(n);return function(t,e){
return ji.has(pn(e))||Fi.has(pn(t))}(+a,+r)}function Hi(t){return!!Ri()&&$e(t)}
var zi,$i=[7,31],Ui=["Stat","Them","You"],Wi=["xantaken","refills","useractivity","criminaloffenses","rankedwarhits","enerydrinkused"],Gi="nst-table-cell nst-table-cell-head"
;function Xi(t,e){
return"useractivity"===t?(e/60).toFixed(2)+" min":""+e.toFixed(2)}
function Yi(t,e){return t>e?"text-nstred":t<e?"text-nstgreen":"text-nsttorntext"
}function Ki(t){return document.getElementById(t)||null}function Vi(t,e,n=5){
t.replaceChildren();const r=me("tr",{classList:"nst-table-row nst-center"
}),a=me("td",{innerText:e,classList:"nst-table-cell text-nsttorntext",colSpan:n
});r.appendChild(a),t.appendChild(r)}function Ji(t,e={}){const n=me("tr",e)
;return t.forEach(t=>n.appendChild(t)),n}function Qi(t,e="",n={}){
return me("td",{textContent:t,classList:"nst-table-cell "+e,...n})}var Zi,ts=[{
key:"statspies",name:"Stat Spies",
description:"Show TornStats comparisons and spy reports on player profiles.",
onpage:t.Profile,category:e.Profile,enabled:!1,readyStates:["interactive"],
run:pe(`.profile-wrapper:has(${Nn.statspies})`,function(t){const e=function(t){
const e=qn("statspiesFolded","Stat Spies",t),n=ye({id:"nst-compare",
classList:"nst-table-wrap"}),r=ye({id:"nst-spies",classList:"nst-table-wrap"})
;if(n.appendChild(me("table",{id:"nst-compare-table",classList:"nst-table"
})),r.appendChild(me("table",{id:"nst-spies-table",classList:"nst-table"
})),e.appendChild(n),e.appendChild(r),Hi("statspiesavg")){const t=ye({
id:"nst-spies-avg",classList:"nst-table-wrap"});t.appendChild(me("table",{
id:"nst-avg-table",classList:"nst-table"})),e.appendChild(t)}return e
}(t),n=Yn("XID")??"",r=()=>t.isConnected&&e.isConnected&&(Yn("XID")??"")===n
;return ce(()=>async function(t,e){
const n=Ki("nst-compare-table"),r=Ki("nst-spies-table");n&&Vi(n,"Loading...",3),
r&&Vi(r,"Loading...",3);const a=await async function(t){const e=ze("tsapikey")
;if("string"!=typeof e||!e)return{error:"Add a TornStats key in NST settings."}
;if(!/^[1-9]\d*$/.test(t))return{error:"Invalid player ID."};try{
const n=await Oi(e,"/spy/user/"+t),r=Mi(n.compare)?n.compare:void 0,a=n.spy??r?.spy
;if(!1===n.status||!r&&!Mi(a))return{error:"Could not load TornStats data."}
;const o={}
;if(!0===r?.status&&Mi(r.data)&&(o.comparison=Object.fromEntries(Object.entries(r.data).flatMap(([t,e])=>Mi(e)&&Ni(e.amount)&&Ni(e.difference)?[[t,{
amount:+e.amount,difference:+e.difference}]]:[]))),Mi(a)&&!0===a.status){
const t={}
;if("string"==typeof a.difference&&(t.difference=a.difference),Ni(a.target_score)&&+a.target_score>=0&&(t.targetScore=+a.target_score),
Ni(a.your_score)&&+a.your_score>=0&&(t.yourScore=+a.your_score),
Ni(a.fair_fight_bonus)){const e=+a.fair_fight_bonus
;e>=1&&e<=3&&(t.fairFightBonus=e)}for(const e of qi){
const n=e.toLowerCase(),r="delta"+e
;Ni(a[n])&&(t[n]=+a[n]),Ni(a[r])&&(t[r]=+a[r])}o.spy=t}return o}catch{return{
error:"Could not load TornStats data. Try again later."}}}(t);if(!e())return
;if("error"in a?(n&&Vi(n,a.error,3),
r&&Vi(r,a.error,3)):(a.comparison?function(t){const e=Ki("nst-compare-table")
;if(!e)return;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(Ji(Ui.map(t=>me("th",{innerText:t,classList:Gi})),{
classList:"nst-table-row nst-center nst-nodrag"}));let r=!1
;for(const[a,o]of Object.entries(t??{})){if(!o)continue;r=!0
;const t=+o.amount||0,e=+o.difference||0,i=e>0?"text-nstgreen":e<0?"text-nstred":"text-nsttorntext",s=Ji([Qi(a,"text-nsttorntext"),Qi(dn(t),"text-nsttorntext"),(()=>{
const n=Qi(dn(t+e));return n.classList.add(i),n})()],{classList:"nst-table-row",
"data-id":a});n.appendChild(s)}r?(n.appendChild(Ji([(()=>{const t=me("td",{
classList:"nst-table-cell",colSpan:3});return t.appendChild(he({
href:"https://www.tornstats.com/settings/script",target:"_blank",
classList:"t-blue nst-nodrag",innerText:"Change your script settings here"})),t
})()],{classList:"nst-table-row nst-nodrag nst-center"
})),e.appendChild(n),e.rows.length>1&&new $t(e,{animation:150,
filter:".nst-nodrag",store:{get:()=>Ge("statspies","compare")??Object.keys(t),
set:t=>{Xe("statspies",{compare:t.toArray()})}}
})):Vi(e,"No comparison data available.",3)
}(a.comparison):n&&Vi(n,"No comparison data available.",3),a.spy?function(t){
const e=Ki("nst-spies-table");if(!e)return;e.replaceChildren()
;const n=document.createDocumentFragment();n.appendChild(Ji(Ui.map(t=>me("th",{
innerText:t,classList:Gi})),{classList:"nst-table-row nst-center"
})),n.appendChild(Ji([me("td",{classList:"nst-table-cell text-nsttorntext",
colSpan:3,innerText:"Last Update: "+(t?.difference??"")})],{
classList:"nst-table-row nst-nodrag nst-center"}));let r=!1;for(const s of qi){
const e=+t[s.toLowerCase()]||0,a=+t?.["delta"+s]||0;if(!e&&!a)continue;r=!0
;const o=a>0?"text-nstgreen":a<0?"text-nstred":"text-nsttorntext",i=Ji([Qi(s,"text-nsttorntext"),Qi(dn(e),"text-nsttorntext"),(()=>{
const t=Qi(dn(e+a));return t.classList.add(o),t})()],{classList:"nst-table-row"
});n.appendChild(i)}const{targetScore:a,yourScore:o,fairFightBonus:i}=t
;if(void 0!==a||void 0!==o){r=!0
;const t="text-nsttorntext",e=void 0!==a&&void 0!==o?Yi(a,o):t
;n.appendChild(Ji([Qi("Battle Score",t,{
title:"Sum of the square roots of Strength, Defense, Speed and Dexterity. Shown rounded."
}),Qi(void 0===a?"—":dn(a),t),Qi(void 0===o?"—":dn(o),e)],{
classList:"nst-table-row"}))}
void 0!==i&&(r=!0,n.appendChild(Ji([Qi("Fair Fight","text-nsttorntext",{
title:"Estimated respect multiplier from TornStats using the latest available spy."
}),Qi(i.toFixed(2)+"x","text-nsttorntext nst-center",{colSpan:2})],{
classList:"nst-table-row"
}))),r?e.appendChild(n):Vi(e,"No spy data available.",3)
}(a.spy):r&&Vi(r,"No spy data available.",3)),!Hi("statspiesavg"))return
;const o={them:{},you:{}},i=Ki("nst-avg-table")
;i&&Vi(i,"Loading...",1+2*$i.length);try{await Promise.all($i.map(async e=>{
const[n,r]=await Promise.all([$a({playerID:t,selection:"personalstats",days:e
}),$a({playerID:Bi().playerId,selection:"personalstats",days:e})])
;o.them[e]=n||{},o.you[e]=r||{}})),e()&&function(t){const e=Ki("nst-avg-table")
;if(!e)return;e.replaceChildren()
;const n=document.createDocumentFragment(),r=[me("th",{innerText:"Stat",
classList:Gi}),...$i.flatMap(t=>[me("th",{innerText:`Them (${t}d)`,classList:Gi
}),me("th",{innerText:`You (${t}d)`,classList:Gi})])];n.appendChild(Ji(r,{
classList:"nst-table-row nst-center"}));let a=!1;for(const o of Wi){
const e=[Qi(o,"text-nsttorntext")];for(const n of $i){
const r=t.them?.[n]??{},i=t.you?.[n]??{},s=+r[o]||0,c=+i[o]||0;(s||c)&&(a=!0)
;const l=Xi(o,s),d=Xi(o,c),u=Yi(s,c);e.push(Qi(l,"text-nsttorntext"),Qi(d,u))}
n.appendChild(Ji(e,{classList:"nst-table-row"}))}
a?e.appendChild(n):Vi(e,"No average stats available.",1+2*$i.length)}(o)
}catch(s){
e()&&i&&Vi(i,["Error loading average stats.",s].join("\n"),1+2*$i.length)}
}(n,r))(void 0),()=>{const t=e.querySelector("#nst-compare-table")
;t&&$t.get(t)?.destroy(),e.closest(".nst-box")?.remove()}})},{
key:"statspiesavg",name:"Stat Spies averages",
description:"Add 7-day and 31-day activity comparisons. Requires Stat Spies.",
onpage:t.Profile,category:e.Profile,enabled:!1,readyStates:["interactive"],
run:()=>{}}],es=["life","wall","revive","bs","hosp","la"],ns={},rs={life:"",
wall:"",revive:"",bs:"",hosp:"",la:""},as={life:t=>t+"%",wall:t=>t?"ON":"OFF",
revive:t=>t?"ON":"OFF",bs:()=>"N/A",hosp:t=>""===t||0===t?"OUT":fn(+t-wa()),
la:t=>fn(wa()-+t)};function os(){es.forEach(t=>{const e=ns[t];if(!e)return
;const n=as[t](rs[t])??"";e.innerText!==n&&(e.innerText=n)})}var is,ss=[{
key:"targetstatus",name:"Target status",
description:"Show life, hospital time, revive status and last action on the attack page.",
onpage:t.Page,category:e.Fight,enabled:!1,readyStates:["interactive"],
route:()=>"attack"===Kn()?Yn("user2ID")??"attack":void 0,run:(t,e)=>{let n
;Lr(t=>async function(t,e){const n=await t.clone().json()
;return e.aborted||(rs.life=+n?.DB?.usersLife?.defender?.lifeBar),t
}(t,e),Nn.fightmitm,e);const r=fe(Nn.targetstatus,t=>{let r=!0
;return ce(async()=>{n??=async function(t){try{
const n=await(e=Yn("user2ID")??"",or("user",{id:e,selections:"profile,icons"
},t=>ir(t)&&t.profile.id===+e&&Array.isArray(t.icons)&&t.icons.every(t=>"string"==typeof t?.title)))
;if(t.aborted||!n.ok)return!1
;const{profile:r,icons:a}=n.data,o=dr(n.data),i=r.last_action.timestamp,{current:s,maximum:c}=r.life,l=r.revivable,d=a.some(t=>/territory war/i.test(t.title+" "+(t.description??"")))
;return rs.life=c?Math.floor(s/c*100):0,
rs.wall=d,rs.revive=l,rs.bs="",rs.hosp=o,rs.la=i,!0}catch(n){
return ie("Failed to fetch target status data:",n),!1}var e
}(e),await n?r&&!e.aborted&&t.isConnected&&function(t){
if(document.querySelector("#nst-target-status"))return
;const e=t?.parentElement,n=e?.parentElement,r=n?.parentElement
;if(!n||!e||!r)return;const a=ye({id:"nst-target-status",
classList:"nst-status-wrap"})
;a.style.position="absolute",a.style.top=n.offsetTop+2+"px",
a.style.left=n.offsetLeft+e.offsetLeft+10+"px",a.appendChild(function(){
const t=me("table",{id:"nst-status-table",classList:"nst-table"}),e=me("tr",{
classList:"nst-table-row nst-center"});es.forEach(t=>e.appendChild(me("th",{
innerText:t,classList:"nst-table-cell nst-table-cell-head"}))),t.appendChild(e)
;const n=me("tr",{classList:"nst-table-row"});return es.forEach(t=>{
const e=as[t](rs[t])??"",r=me("td",{classList:"nst-table-cell text-nsttorntext"
}),a=ye({id:"nst-status-"+t,classList:"nst-status-item",innerText:e})
;r.appendChild(a),n.appendChild(r),ns[t]=a}),t.appendChild(n),t
}()),r.appendChild(a),zi?.(),zi=ka(os)}(t):n=void 0})(void 0),()=>{
r=!1,zi?.(),zi=void 0,document.getElementById("nst-target-status")?.remove()
;for(const t of es)delete ns[t]}});e.addEventListener("abort",r,{once:!0})}}]
;function cs(t,e,n=()=>!0){let r,a=!0,o=!1;const i=ce(async()=>{
if(!o&&t.isConnected&&n()){if(!r){o=!0;try{Zi??=async function(){
const t=await pr()
;if(t.ok)return new Map(t.data.items.map(t=>[t.name,t.value.market_price]))
}().finally(()=>{Zi=void 0}),r=await Zi}finally{o=!1}}
a&&t.isConnected&&r&&(e(r),s.takeRecords())}}),s=new MutationObserver(i)
;return s.observe(t,{childList:!0,subtree:!0,characterData:!0}),i(void 0),()=>{
a=!1,s.disconnect()}}function ls(t){
const e=/^x\d+\s/.test(n=t)?"start":/\sx\d+$/.test(n)?"end":null;var n
;if(!e)return{name:t,quantity:1}
;const r=t.split(" "),a="start"===e?0:r.length-1,o=r[a].substring(1),i=parseInt(o,10)
;return isNaN(i)||i.toString().length!==o.length?{name:t,quantity:1}:{
name:r.filter((t,e)=>e!==a).join(" ").trim(),quantity:i}}var ds=[{
key:"tradevalue",name:"Trade value",
description:"Show the market value of items offered by the other player.",
onpage:t.Trade,category:e.Trade,enabled:!1,readyStates:["interactive"],
run:pe(Nn.tradevalue,function(t){const e=".user.right li.color2 ul li",n=ye({
classList:"nst-trade-value"}),r=cs(t,r=>{const a=t.querySelectorAll(e)
;if(!a.length)return void n.remove();let o=0;for(const t of a){
const e=t.querySelector(".name")?.firstChild?.textContent?.trim();if(!e)continue
;const{name:n,quantity:a}=ls(e);o+=(r.get(n)??0)*a}
n.textContent="MV: $"+dn(o),n.isConnected||t.before(n)
},()=>n.isConnected||!!t.querySelector(e));return()=>{r(),n.remove()}})
}],us=new Map,ps=0;function fs(t){
const e=t.querySelector(".nst-intercept"),n=t.textContent?.trim();if(!n)return
;const r=us.get(n);if(!r)return;const a="loader.php?sid=attack&user2ID="+r
;e?.getAttribute("href")!==a&&t.replaceChildren(he({
classList:"nst-intercept text-nsttorntext",href:a,target:"_blank",textContent:n
}))}async function ms(t){
const e=++ps,n=(await t.clone().json()).currentFightStatistics
;return n&&e===ps?(us=function(t){const e=new Map
;return Object.values(t).forEach(t=>{
"object"==typeof t&&null!==t&&"playername"in t&&"string"==typeof t.playername&&"userID"in t&&t.userID&&e.set(t.playername,t.userID+"")
}),e
}(n),is?document.querySelectorAll(Nn.interceptSelector).forEach(fs):is=ue(fs,Nn.interceptSelector),
t):t}var hs=[{key:"warintercept",name:"Intercept attack links",
description:"Open an attack page from a participant name in the fight list.",
onpage:t.Loader,category:e.Fight,enabled:!1,readyStates:["interactive"],
run:()=>Lr(ms,Nn.fightmitm),condition:()=>"attack"===Kn()}],gs={
"Small Arms Cache":20,"Melee Cache":30,"Medium Arms Cache":50,
"Heavy Arms Cache":70,"Armor Cache":60},ys=/^(\d+)x (.+)$/;function vs(t,e){
const n=t.match(ys);if(!n)return null;const r=parseInt(n[1],10),a=n[2]
;if(!gs[a])return null;const o=e.get(a);return void 0===o?null:{qty:r,name:a,
value:o,bb:gs[a]}}function bs(t,e){let n=0,r=0,a=0;for(const o of t){
const t=vs(o,e);t&&(n+=t.qty,r+=t.value*t.qty,a+=t.qty*t.bb)}return{totalQty:n,
totalValue:r,totalBB:a}}var ws=[{key:"warvalue",name:"War reward value",
description:"Show the cache count, Bunker Bucks and market value in ranked war reports.",
onpage:t.War,category:e.War,enabled:!1,readyStates:["interactive"],
run:pe(Nn.warvalue,function(t){const e=t.parentElement,n=cs(e,t=>{
for(const n of e.children){
const e=n.querySelector(".nst-war-value"),{totalQty:r,totalValue:a,totalBB:o}=bs(Array.from(n.childNodes).filter(t=>t!==e).map(t=>t.textContent).join("").split(",").map(t=>t.trim()),t),i=`caches: ${r} | BB: ${o} | MV: $${dn(a)}`
;e?e.textContent!==i&&(e.textContent=i):n.append(ye({classList:"nst-war-value",
textContent:i}))}});return()=>{
n(),e.querySelectorAll(".nst-war-value").forEach(t=>t.remove())}}),
condition:()=>"rankreport"===(Yn("step")||void 0)}];function ks(t){
t&&(t.children[0]?.classList.add("nst-icon-noff"),
t.classList.add("disabled"),t.classList.remove("active"),
t.style.pointerEvents="none")}function xs(t){if(!t)return
;const e=[...t.querySelectorAll("a")].find(t=>t.href.includes("/factions"))
;if(!e)return;const n=+(new URL(e.href).searchParams.get("ID")??0)
;if(!Fi.has(pn(n)))return;const r=document?.querySelector(Nn.profileLeftWrapper)
;if(!r)return;const a=xe({classList:"nst-title-noff",
innerText:"Fellow NS member, do not mug!"});r.appendChild(a)
;const o=t.querySelector(".user-profile "+Nn.noffAtkButton);o&&ks(o)}
var Ss=xo(".profile-mini-root "+Nn.noffAtkButton,t=>{
const e=+(t.user?.faction?.id??0);if(Fi.has(pn(e)))return t=>{
const e=t.firstElementChild,n=e?.classList.contains("nst-icon-noff"),r=t.classList.contains("active"),a=t.classList.contains("disabled"),o=t.style.pointerEvents
;return ks(t),()=>{
n||e?.classList.remove("nst-icon-noff"),a||t.classList.remove("disabled"),
r&&t.classList.add("active"),
"none"===t.style.pointerEvents&&(t.style.pointerEvents=o)}}}),Cs=[{key:"noff",
name:"Friendly fire warning",
description:"Disable the attack button for fellow NS members on profiles and mini profiles.",
onpage:t.Profile,category:e.Profile,enabled:!1,readyStates:["interactive"],
run:()=>{de(xs,Nn.noff),Lr(Ss,Nn.minimitm)}}],Ls={},Es={},Ds=0;function Ts(t){
Ls={},Es={}
;for(const[e,n]of Object.entries(t))7===n.nerve?Ls[e]=n:5===n.nerve&&(Es[e]=n)}
var Is=[{key:"crackingeasy",name:"Easy Cracking",
description:"Use one button for cracking and choose targets by nerve cost.",
onpage:t.Page,category:e.Crime,enabled:!1,readyStates:["loading"],run:(t,e)=>{
let n;Lr(t=>async function(t,e){
const n=await t.clone().json(),r=n.DB?.crimesByType?.targets
;if(e.aborted||!r)return t;if(Ts(r),He(r))return t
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
;if(n.aborted||!r.isConnected)return;const a=function(t){
const e=Object.values(Ls).sort((t,e)=>+e.targetID-+t.targetID)
;if("5"!==t&&e.length){const t=e[Ds%e.length];return Ds=(Ds+1)%e.length,t}
if(Ds=0,"7"!==t)return Object.values(Es).sort((t,e)=>+e.targetID-+t.targetID)[0]
}(e);if(!a)return void(r.innerText="No matching targets");r.disabled=!0
;const o={sid:"crimesData",step:"attempt",typeID:"10",crimeID:a.crimeID+"",
value1:a.ID+"",rfcv:fr()+""},i={method:"POST",headers:{
"x-requested-with":"XMLHttpRequest"},body:new URLSearchParams(o)};try{
const t=await fetch("https://www.torn.com/page.php",i)
;if(!t.ok)throw Error("HTTP "+t.status);const e=await t.json()
;if(n.aborted)return;const o=e?.DB?.outcome
;if(!o)throw Error("Missing crime outcome")
;const s=o?.rewards?.map(t=>t?.value).filter(t=>void 0!==t)
;if(r.innerText=`${o?.result??"unknown"}: ${dn(s?.[0])??"brute force"}`,
5===a.nerve){const t=Object.keys(Es).find(t=>Es[t].ID===a.ID)
;void 0!==t&&delete Es[t]}}catch(s){ie(s)}finally{r.disabled=!1}}(t,a.value,e)})
;return r.appendChild(o),n.appendChild(r),n.closest(".nst-box")
}(t,e),()=>n?.remove()));e.addEventListener("abort",()=>{r(),Ts({}),Ds=0},{
once:!0})},route:()=>"crimes"===Kn()&&"cracking"===Vn()?"cracking":void 0
}],As='li[class^="user"]';function _s(t){
const e=["married","company","faction"],n=function(){
const t=Object.entries(Ue("searchfilter")).filter(([t,e])=>!["enabled","folded"].includes(t)&&!0===e).map(([t])=>t)
;return t.includes("travel")&&t.push("abroad","hiding"),
t.push("fallen","federal"),t}();t.forEach(t=>{
const r=[...[...t.querySelectorAll("a[aria-label]")].filter(t=>{
const n=t.getAttribute("aria-label")?.toLowerCase()??""
;return!e.some(t=>n.includes(t.toLowerCase()))})].find(t=>{
const e=(t.getAttribute("aria-label")??"").toLowerCase()
;return[...n].some(t=>e.includes(t))});t.style.display=r?"none":""})}var Ps=[{
key:"searchfilter",name:"Player search filters",
description:"Filter player search results by activity and status.",
onpage:t.Page,category:e.Search,enabled:!1,readyStates:["interactive"],
run:pe(Nn.searchfilter,function(t){
const e=()=>_s(t.querySelectorAll(As)),n=function(t,e){
const n=qn("filtersFolded","Filters",t);for(const[r,a]of Object.entries({
Activity:[["onlinefilter","Online"],["idlefilter","Idle"],["offlinefilter","Offline"]],
Status:[["hospitalfilter","Hospital"],["jailfilter","Jail"],["travelfilter","Travel"]]
})){const t=ye({classList:"nst-box-column",style:"align-items: start"}),o=ye({
classList:"nst-box-item"});o.appendChild(me("b",{innerText:r})),t.appendChild(o)
;for(const[n,r]of a){const a=r+" filter",o="nst-"+un(a);t.appendChild(bn({key:n,
id:o,value:a},r,"",e))}n.appendChild(t)}return n}(t,e);e()
;const r=new MutationObserver(e=>{const n=new Set;for(const r of e){
if(!(r.target instanceof Element&&t.contains(r.target)))continue
;const e=r.target.closest(As)
;for(const a of[...r.addedNodes,...r.removedNodes])a instanceof Element&&(e&&(a.matches("a[aria-label]")||a.querySelector("a[aria-label]"))&&n.add(e),
t.contains(a)&&(a instanceof HTMLElement&&a.matches(As)&&n.add(a),
a.querySelectorAll(As).forEach(t=>n.add(t))))}n.size&&_s(n)})
;return r.observe(t,{childList:!0,subtree:!0}),()=>{
r.disconnect(),n.closest(".nst-box")?.remove()}}),
condition:()=>/UserList/.test(Kn()??"")
}],qs=[...Rn,...Xn,...tr,...Hr,...$r,...Xr,...Yr,...ta,...ga,...va,...ba,...xa,...Ca,...Ta,...za,...Va,...ro,...co,...lo,...uo,...po,...fo,...mo,...ho,...go,...vo,...ko,...Co,...To,..._o,...qo,...Oo,...Fo,...Wo,...Xo,...ei,...ii,...li,...ui,...yi,...wi,...xi,...Li,...Di,...Ai,...Pi,...ts,...ss,...ds,...hs,...ws,...Cs,...Is,...Ps]
;function Ms(){return Object.fromEntries(qs.map(t=>[t.key,t]))}
function Os(t,e,n=!1){const r=document.getElementById(t);var a
;r&&((a=r).innerText="",
a.classList.remove("text-nstgreen","text-nstred"),r.innerText=e,
r.classList.toggle("text-nstgreen",n),r.classList.toggle("text-nstred",!n))}
async function Ns(){const t=document.getElementById("nst-tsapikey");if(!t)return
;const e=t.value.trim()
;if(19!==e.length)return Os("nst-ts-message","Invalid Key Length")
;const n=await async function(t){try{return!0===(await Oi(t,"")).status?null:{
error:"TornStats rejected this key."}}catch{return{
error:"Could not verify the key with TornStats. Try again later."}}}(e)
;if(n)return Os("nst-ts-message",n.error);try{if(!(await Je({tsapikey:e
})))return Os("nst-ts-message","Save failed")
;t.value="",t.placeholder="Key saved",Os("nst-ts-message","Key Saved",!0)
}catch(r){Os("nst-ts-message",r.message||"Unknown error")}}async function js(){
const t=document.getElementById("nst-apikey");if(!t)return
;const e=t.value.trim()
;if(16!==e.length)return Os("nst-message","Invalid Key Length")
;const n=await ur(e);if(!1===n.ok)return Os("nst-message",n.error)
;const r=n.data;try{
if(!Ri(r,e))return Os("nst-message","You are not allowed, contact seintz[2460991]")
;if(!(await Je({apikey:e,userdata:r,mugperc:lr(r)
})))return Os("nst-message","Save failed");t.value="",t.placeholder="Key saved",
vc(),Os("nst-message","Key Saved",!0)}catch(a){
Os("nst-message",a.message||"Unknown error")}}async function Fs(){
if(confirm("Are you sure you want to reset?"))return await Ve(()=>({}))?void window.location.reload():Os("nst-message","Reset failed")
}async function Bs(){
if(!confirm("Are you sure you want to reset your TornStats API key?"))return
;const t=document.getElementById("nst-tsapikey")
;if(t&&(t.value="",t.placeholder=""),!(await Je({tsapikey:""
})))return Os("nst-ts-message","Reset failed")
;Os("nst-ts-message","TornStats API key cleared",!0)}function Rs(t){const e=ye({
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
classList:"nst-api-note",innerText:t.note});e.appendChild(s);const c=ye({
classList:"nst-api-divider"});e.appendChild(c);const l=ye({
classList:"nst-api-input-section"}),d=ve({id:"nst-"+(u=t.inputName),
type:"password",classList:"nst-input nst-input-field",
"aria-label":"apikey"===u?"Torn API key":"TornStats API key",
maxLength:t.inputMaxLength,required:!0,value:""});var u
;d.setAttribute("aria-label",t.title),
ze(t.inputName)&&d.setAttribute("placeholder","Key saved"),l.appendChild(d)
;const p=ye({classList:"nst-api-button-group"});t.buttons.forEach(t=>{
const e=t.variant||"primary",n=ge({id:t.id,type:"button",
classList:"secondary"===e?"nst-button nst-secondary":"nst-button",
innerText:t.text,onclick:t.onClick});p.appendChild(n)}),l.appendChild(p)
;const f=ye({id:t.messageId,classList:"nst-message"})
;return f.setAttribute("role","status"),l.appendChild(f),e.appendChild(l),e}
function Hs(t){const e=document.getElementById(t);if(!e)return
;e.replaceChildren();const r=ye({classList:"nst-api-list"}),a=ye({
classList:"nst-api-section"}),o=Rs({icon:"🔑",title:"Torn API Key",required:!0,
features:["Powers 40+ features including Quick Items, Stat Tracking, and Mission Helper","Authenticates you and unlocks all script features","Accesses: inventory, stats, cooldowns, travel status, and more","Validates user authorization and stores game data locally"],
links:[{text:"limited",url:n.tornapisetting,color:"text-nstyellow"},{
text:"custom",url:n.tornapicustom,color:"text-nstmain"}],
note:"Without this key, most features won't work.",inputName:"apikey",
inputMaxLength:16,messageId:"nst-message",buttons:[{id:"nst-login",text:"Save",
onClick:js,variant:"primary"},{id:"nst-reset",text:"Reset",onClick:Fs,
variant:"secondary"}]});a.appendChild(o),r.appendChild(a);const i=ye({
classList:"nst-api-section"}),s=Rs({icon:"📊",title:"TornStats API Key",
required:!1,
features:['Enables "Stat Spies" feature on player profiles',"Shows battle stat comparisons (you vs target)","Displays historical spy data from TornStats database","Helps track stat changes over time"],
links:[{text:"Create your key here",url:n.tornstats+"/settings/general",
color:"text-nstmain"}],
note:"Saving verifies your key with TornStats and may update the key linked to your TornStats account.",
inputName:"tsapikey",inputMaxLength:19,messageId:"nst-ts-message",buttons:[{
id:"nst-tslogin",text:"Save",onClick:Ns,variant:"primary"},{id:"nst-tsreset",
text:"Reset",onClick:Bs,variant:"secondary"}]})
;i.appendChild(s),r.appendChild(i),e.appendChild(r)}function zs(t,...e){
const n=ye({classList:"nst-block"}),r=me("h4",{classList:"nst-block-title",
innerText:t});return n.appendChild(r),e.forEach(t=>n.appendChild(t)),n}
function $s(t,e,n=""){const r=ye({id:e,classList:"nst-outcome"})
;for(const a of Ee[t])r.appendChild(wn({key:t,name:e,id:n+a,value:a}));return r}
function Us(t){const e=document.getElementById(t);if(!e)return
;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(function(){const t=document.createDocumentFragment();return gn({
elem:t,key:"mugthreshold",title:"mug threshold",label:"Minimum mug value"
}),zs("Mug threshold",t)
}()),n.appendChild(zs("Default outcome",$s("outcome","outcome"),bn({key:"hold",
id:"nst-hold"},"Hold before finishing"))),n.appendChild(function(){
const t=Ue("fighterino").weapon,e=ye({id:"weapon"
}),n=document.createDocumentFragment();return Object.keys(t).forEach(t=>{
const e=ye({id:t,classList:"nst-weapon-item",innerText:t})
;e.setAttribute("data-id",t),n.appendChild(e)}),e.appendChild(n),new $t(e,{
animation:150,store:{get:()=>{const t=Ue("fighterino").weapon,e=["","","",""]
;return Object.entries(t).forEach(([t,n])=>e[n]=t),e},set:t=>{
const e=t.toArray(),n=Ue("fighterino").weapon;e.forEach((t,e)=>{
"primary"!==t&&"secondary"!==t&&"melee"!==t||(n[t]=e)}),Xe("fighterino",{
weapon:n})}}}),zs("Weapon priority (drag to reorder)",e,bn({key:"temp",
id:"nst-temp"},"Use a temporary weapon first"),bn({key:"assaperk",
id:"nst-assaperk"},"Use Assassinate on the first turn"),bn({key:"executeperk",
id:"nst-executeperk"},"Use Execute when available"))
}()),n.appendChild(function(){const t=ye({id:"reload",classList:"nst-outcome"
}),e=document.createDocumentFragment();return e.appendChild(bn({key:"reloadone",
id:"nst-reloadone"},"Primary")),e.appendChild(bn({key:"reloadtwo",
id:"nst-reloadtwo"},"Secondary")),t.appendChild(e),zs("Reload when empty",t)
}()),e.appendChild(n)}function Ws(t){const e=document.getElementById(t)
;if(!e)return;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(zs("Default outcome",$s("easyoutcome","easy-outcome","easy-"))),
n.appendChild(zs("Default weapon",$s("easyweapon","easy-weapon","easy-"),bn({
key:"easytemp",id:"nst-easy-temp"
},"Use a temporary weapon first"))),e.appendChild(n)}var Gs="nst-settings"
;function Xs(t){if(!t)throw Error("Invalid NST preferences")}function Ys(t){
return Xs(t&&"object"==typeof t&&!Array.isArray(t)),t}
var Ks=["assaperk","easytemp","executeperk","hidecityitems","hold","quickbail","quickbust","reloadone","reloadtwo","temp","armoryfilterFolded","auctionfilterFolded","cityfindsFolded","easycrackingFolded","fighterinoFolded","quickfactionFolded","quickitemsFolded","quickjailFolded","specialgymFolded","statspiesFolded","filtersFolded","onlinefilter","offlinefilter","idlefilter","hospitalfilter","travelfilter","jailfilter"],Vs=["armfarmor","armfbonuses","armfweapons","aucfarmor","aucfbonuses","aucfweapons"],Js=Ee.easyweapon,Qs=["balboas","frontline","gym3000","isoyamas","rebound","elites"],Zs={
...Ee,easycrackingnerve:["","5","7"],spgymone:Qs,spgymtwo:Qs,spgymonesel:Qs,
spgymtwosel:Qs};function tc(t,e){const n={}
;for(const[r,a]of Object.entries(Ys(t))){const t=Ys(a)
;Xs(/^\d+$/.test(r)||!e&&"energy"===r),
Xs(t.id===r&&"string"==typeof t.name),Xs("number"==typeof t.order&&Number.isSafeInteger(t.order)&&t.order>=0)
;const o={id:r,name:t.name,order:t.order};if(e){
for(const e of["quantity","category","strangeID"])Object.hasOwn(t,e)&&(Xs("string"==typeof t[e]),
o[e]=t[e])
;"isEquipped"in t&&(Xs("boolean"==typeof t.isEquipped),o.isEquipped=t.isEquipped)
}n[r]=o}return n}function ec(t){const e={};for(const[n,r]of Object.entries(t)){
if(Ks.includes(n))Xs("boolean"==typeof r);else if(Vs.includes(n))Xs("string"==typeof r);else if(Object.hasOwn(Zs,n))Xs("string"==typeof r&&Zs[n].includes(r));else if("jailscore"===n||"mugthreshold"===n)Xs("number"==typeof r&&Number.isSafeInteger(r)&&r>=0);else if("tscompare"===n)Xs(Array.isArray(r)&&r.every(t=>"string"==typeof t));else{
if("weapon"!==n){if("quickitems"===n||"quickfaction"===n){
e[n]=tc(r,"quickitems"===n);continue}continue}{const t=Ys(r)
;Xs(Object.keys(t).length===Js.length&&Js.every((e,n)=>Js.some(e=>t[e]===n)))}}
e[n]=r}return e}function nc(t,e){
const n=Ms(),r=Ys(Object.hasOwn(t,"script")?t.script:{}),a=2===e?{}:ec(t),o={}
;for(const[s,c]of Object.entries(r)){const t=1===e?{enabled:c}:Ys(c)
;(2!==e||"enabled"in t)&&(Xs("boolean"==typeof t.enabled),
Object.hasOwn(n,s)&&(o[s]=t.enabled))}
if(2===e)for(const[s,[c,l]]of Object.entries(De)){
if(!Object.hasOwn(r,c))continue;const t=Ys(r[c]);Object.hasOwn(t,l)&&(a[s]=t[l])
}const i=Ie(2===e?ec(a):a);for(const[s,c]of Object.entries(o))i[s]={...i[s],
enabled:c};return i}var rc=null;function ac(){
rc&&window.URL.revokeObjectURL(rc),rc=null}function oc(t,e,n){
t.className=n,t.replaceChildren(me("b",{textContent:e
})),t.classList.remove("nst-hidden")}function ic(t){
const e=document.getElementById(t);if(!e)return;const n=ye({
id:"nst-export-wrap",classList:"nst-backup-card"});n.append(me("h3",{
textContent:"Export settings"}),me("p",{
textContent:"Save your script settings as a JSON file. API keys are excluded."
}));const r=he({id:"nst-export-download",textContent:"Download JSON"})
;r.classList.add("nst-hidden","nst-download","text-nstmain");const a=ge({
id:"nst-export-btn",textContent:"Create backup",type:"button",
classList:"nst-button nst-action",onclick:()=>function(t){
t.classList.add("nst-hidden"),t.removeAttribute("href"),ac();try{
const t=function(){const t=nc({script:ze("script")},2)
;for(const e of Object.values(Ms()))t[e.key]={...t[e.key],
enabled:t[e.key]?.enabled??e.enabled};return JSON.stringify({format:Gs,
version:2,preferences:{script:t}},null,2)}()
;rc=window.URL.createObjectURL(new Blob([t],{type:"application/json"}))}catch{
return void alert("NST could not create the backup. Check your settings and browser download support.")
}
t.setAttribute("href",rc+"#/nst-export"),t.setAttribute("download","nst-export.json"),
t.classList.remove("nst-hidden")}(r)});n.append(a,r);const o=xe({
"aria-live":"polite"}),i=ye({id:"nst-import-wrap",classList:"nst-backup-card"})
;i.append(me("h3",{textContent:"Import settings"}),me("p",{
textContent:"Choose an NST backup to apply its settings immediately. Reload after importing."
}));const s=ve({id:"nst-import-input",type:"file",accept:"application/json",
onchange:()=>function(t,e){const n=t.files;if(!n||!n[0])return
;const r=new FileReader;r.onload=async t=>{try{if(!(await async function(t){
const e=Ys(JSON.parse(t)),n=!("version"in e||"format"in e||"preferences"in e)
;n||Xs(e.format===Gs&&(1===e.version||2===e.version))
;const r=nc(n?e:Ys(e.preferences),n?0:+e.version)
;return Xs(Object.keys(r).length),Je({script:r})
}(t.target?.result+"")))return void oc(e,"Could not save settings","text-nstred")
;oc(e,"Settings imported. Reload to apply changes.","text-nstgreen")}catch{
oc(e,"Invalid or unsupported NST settings file","text-nstred")}},r.onerror=t=>{
oc(e,"Could not read the backup file.","text-nstred"),ie(t)},r.readAsText(n[0]),
t.value=""}(s,o)});s.classList.add("nst-hidden");const c=ge({
id:"nst-import-btn",textContent:"Choose backup file",type:"button",
classList:"nst-button nst-action",onclick:()=>s.click()})
;i.append(c,s,o),e.append(n,i)}var sc={
"Data Storage":"NST saves preferences and user data in userscript or Torn PDA storage.",
"Data Sharing":"Stat Spies uses TornStats. Flight Timer and Stat Average use torn.seintz.com.",
"Purpose of Use":"Optimization / Maintenance but only end user has access",
"Key Storage & Sharing":"NST sends your Torn key to api.torn.com and, for Flight Timer or Stat Average, torn.seintz.com. Stat Spies sends your TornStats key to TornStats.",
"Key Access Level":"Limited or Custom (see below)"},cc={"Data Storage":"💾",
"Data Sharing":"🔒","Purpose of Use":"🎯","Key Storage & Sharing":"🔑",
"Key Access Level":"⚙️",company:"🏢",market:"🛒",torn:"📦",user:"👤"}
;function lc(t,e){const n=ye({classList:"nst-tos-section"})
;n.appendChild(me("h4",{classList:"nst-tos-title",innerText:t}));const r=ye({
classList:"nst-tos-grid"});return Object.entries(e).forEach(([t,e])=>{
r.appendChild(function(t,e){const n=ye({classList:"nst-tos-card"}),r=ye({
classList:"nst-tos-card-header"}),a=me("span",{classList:"nst-tos-icon",
innerText:cc[t]||"📋"}),o=me("span",{classList:"nst-tos-label",innerText:t})
;r.appendChild(a),r.appendChild(o);const i=me("div",{classList:"nst-tos-value",
innerText:e});return n.appendChild(r),n.appendChild(i),n}(t,e))
}),n.appendChild(r),n}function dc(t){const e=document.getElementById(t)
;if(!e)return;e.replaceChildren();const n=document.createDocumentFragment()
;n.appendChild(lc("Terms of Service",sc)),
n.appendChild(lc("API Usage",sn)),e.appendChild(n)}function uc(){
const t=document.getElementById("nst-menu"),e=t?.querySelector("#weapon")
;e&&$t.get(e)?.destroy(),ac(),t?.remove()
;const n=document.getElementById("nst-icon")
;n?.setAttribute("aria-expanded","false"),n?.focus()}function pc(){
if(document.getElementById("nst-menu"))return void uc()
;const t=document.querySelector(".content-wrapper:is(.spring, .summer, .autumn, .winter)")
;t&&(function(t){const e=document.createDocumentFragment(),n=ye({id:"nst-menu",
classList:"nst-menu"}),r=ye({id:"nst-menu-wrap",classList:"nst-menu-wrap"
}),a=ye({id:"nst-menu-title",classList:"nst-menu-title"}),o=ye({
id:"nst-menu-body",classList:"nst-menu-body"}),i=me("ul",{id:"nst-ul-main",
classList:"nst-ul-main"});a.appendChild(xe({classList:"nst-logo"
})).appendChild(me("b",{innerText:"NST"})),a.appendChild(ge({
id:"nst-menu-close",type:"button",classList:"nst-button nst-secondary",
textContent:"Close","aria-label":"Close NST settings",onclick:uc
})),n.addEventListener("keydown",t=>{
"Escape"!==t.key||t.defaultPrevented||(t.preventDefault(),
t.stopPropagation(),uc())});const s=me("select",{
classList:"nst-input nst-menu-picker"})
;s.setAttribute("aria-label","Settings page"),
s.addEventListener("change",()=>fc(o,s.value)),
o.append(s,i),r.appendChild(a),r.appendChild(o),
n.appendChild(r),e.appendChild(n),
t.insertAdjacentElement("beforebegin",e.firstChild),
mc(i,"Settings"),hc(i,"api","API Keys",Hs),
hc(i,"tos","Terms of Service",dc),fc(o,"nst-api"),vc()
}(t),document.getElementById("nst-icon")?.setAttribute("aria-expanded","true"),
document.getElementById("nst-menu-close")?.focus())}function fc(t,e){
const n=t.querySelector(".nst-menu-picker")
;n&&(n.value=e),t.querySelectorAll(".nst-menu-page").forEach(t=>{
const n=t.getAttribute("aria-controls")===e
;t.classList.toggle("nst-menu-sel",n),t.setAttribute("aria-pressed",n+"")
}),t.querySelectorAll(".nst-menu-item").forEach(t=>{
t.classList.toggle("nst-menu-active",t.id===e),
t.classList.toggle("nst-hidden",t.id!==e)})}function mc(t,e){t.append(we({
classList:"nst-menu-group",textContent:e}));const n=me("optgroup")
;n.label=e,t.parentElement.querySelector("select").append(n)}
function hc(t,e,n,r,a){const o=t.parentElement,i="nst-"+e,s=ge({id:i+"-li",
type:"button",classList:"nst-menu-page",textContent:n,"aria-controls":i,
"aria-pressed":!1,onclick:()=>fc(o,i)});a&&s.append(xe({
classList:"nst-menu-count",textContent:a+"",
"aria-label":a+(1===a?" script":" scripts")
})),t.appendChild(we()).append(s),o.querySelector(".nst-menu-picker optgroup:last-child").append(new Option(a?n+" ("+a+")":n,i)),
o.append(ye({id:i,classList:"nst-menu-item nst-hidden"})),r(i)}
function gc(t,e,n){const r=document.getElementById(t),a=ye({
classList:"nst-script-block"});r.append(me("h3",{classList:"nst-script-heading",
textContent:e}),a);for(const o of n.sort((t,e)=>t.name.localeCompare(e.name))){
const t=un(o.key),e=vn({key:o.key,id:"nst-"+t,value:t
},o.name,o.description,o.enabled)
;e.querySelector("label").removeAttribute("title");const n=xe({
classList:"nst-script-desc",textContent:o.description,id:"nst-desc-"+t})
;e.querySelector("input").setAttribute("aria-describedby",n.id),
e.append(n),a.append(e)}}var yc={all:"General",displaycase:"Display Case",
item:"Items",profiles:"Profiles",fight:"Combat",notification:"Notifications",
points:"Points Market",crime:"Crimes",mission:"Missions"};function vc(){
if(!Ri())return;const t=document.getElementById("nst-ul-main")
;if(!t||t.querySelector("#nst-backups-li"))return
;hc(t,"backups","Backups",ic),hc(t,"attack","Attack settings",Us),
hc(t,"easy-fight","Easy Fight settings",Ws),mc(t,"Scripts");const e=new Map
;for(const r of Object.values(Ms())){const t=e.get(r.category)??[]
;t.push(r),e.set(r.category,t)}
const n=t=>yc[t]??t.charAt(0).toUpperCase()+t.slice(1)
;for(const[r,a]of[...e].sort(([t],[e])=>n(t).localeCompare(n(e)))){const e=n(r)
;hc(t,r,e,t=>gc(t,e,a),a.length)}!function(t){const e=ye({
classList:"nst-script-search"}),n=ve({type:"search",classList:"nst-input",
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
const e=n.value.trim().toLowerCase(),s=e.split(/\s+/),c=!!e||!!r.value
;t.classList.toggle("nst-searching",c),
a.classList.toggle("nst-hidden",!n.value&&!r.value);let l=0
;for(const{panel:t,rows:n}of i){let e=0;for(const{row:t,text:a,toggle:o}of n){
const n=(!r.value||o.checked===("enabled"===r.value))&&s.every(t=>a.includes(t))
;t.classList.toggle("nst-hidden",!n),n&&e++}
l+=e,t.classList.toggle("nst-hidden",c?0===e:!t.classList.contains("nst-menu-active"))
}
o.textContent=c?l?l+(1===l?" script":" scripts"):e?"No scripts found.":"No scripts "+r.value+".":""
}function c(){r.value="",n.value="",s(),n.focus()}n.addEventListener("input",s),
r.addEventListener("change",s),
t.addEventListener("nst-save-failed",s),t.addEventListener("change",t=>{
const e=t.target
;if(!(r.value&&e instanceof HTMLInputElement&&e.closest(".nst-script-block")))return
;const n=document.activeElement===e;s(),n&&r.focus()
}),a.addEventListener("click",c),t.parentElement.addEventListener("keydown",t=>{
"Escape"!==t.key||!n.value&&!r.value||t.defaultPrevented||(t.preventDefault(),
c())})}(t.parentElement)}function bc(t){
if(document.getElementById("nst-icon"))return;const e=we({id:"nst-icon",
classList:"nst-icon"})
;t.insertBefore(e,t.firstChild),e.tabIndex=0,e.setAttribute("role","button"),
e.setAttribute("aria-label","NST settings"),
e.setAttribute("aria-expanded","false"),
e.addEventListener("click",pc),e.addEventListener("keydown",t=>{
"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),t.repeat||pc())})}var wc=!1
;function kc(){
return window.location.pathname.replace(/^\//,"").replace(/\.php$/,"")}
var xc=new Map;function Sc(e,n,r){Ri()&&qs.filter(r=>function(e,n,r){
const a=e.onpage===n||n!==t.Notification&&e.onpage===t.All,o=e.readyStates.includes(r)
;if(!a||!o||!$e(e.key,e.enabled))return!1;try{return!e.condition||e.condition()
}catch(i){return ie(`Condition for feature "${e.key}" failed`,i),!1}
}(r,e,n)).forEach(t=>{const{key:n,route:a}=t;if(!a)return se(n,()=>t.run(r??{}))
;if(xc.has(n))return;const o=function(t,e){let n,r;function a(){const a=t()
;n!==a&&(n=a,
r?.abort(),r=void 0,void 0!==a&&(r=new AbortController,e(r.signal)))}
const o=["hashchange","popstate","nst:navigate"]
;for(const i of o)window.addEventListener(i,a);return a(),()=>{
for(const t of o)window.removeEventListener(t,a);r?.abort()}}(()=>{
if(kc()===e&&$e(n,t.enabled)&&Ri())return a()},e=>se(n,()=>t.run(r??{},e)))
;xc.set(n,o)})}var Cc=kc();de(function(t){const e=me("style",{})
;e.textContent='/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-font-weight:initial;--tw-border-style:solid;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-duration:initial}}}.bg-nstred{background-color:#b9462d}.bg-nstyellow{background-color:#fcc419}.text-nstabandon{color:#606060}.text-nstburn{color:#dd4a22}.text-nstbury{color:#d37108}.text-nstdissolve{color:#34903b}.text-nstgreen{color:#6cad2b}.text-nstmain{color:#428ca5}.text-nstred{color:#b9462d}.text-nstsink{color:#1d94c8}.text-nsttorntext{color:var(--nst-text)}.text-nstyellow{color:#fcc419}body{--nst-panel:var(--default-bg-panel-color,#f2f2f2);--nst-field:var(--default-bg-panel-active-color,#fff);--nst-text:var(--default-color,#333);--nst-header:#f4f6f7;--nst-border:var(--default-panel-divider-outer-side-color,#ccc);--nst-muted:var(--default-gray-6-color,#666);--nst-accent:var(--default-blue-color,#069);--nst-accent-fill:#287790;--nst-selected:#e1f1f6;--nst-hover:#edf1f3;--nst-focus:#166782;--nst-success:var(--default-green-color,#678c00);--nst-font:Arial, Helvetica, sans-serif;--nst-text-sm:11px;--nst-text-base:12px;--nst-leading:normal;--nst-space-xs:4px;--nst-space-sm:8px;--nst-space-md:12px;--nst-space-lg:16px;--nst-radius-control:4px;--nst-radius-panel:7px;--nst-control-height:30px;--nst-choice-size:15px;--nst-scheme:light}body.dark-mode{--nst-scheme:dark;--nst-panel:var(--default-bg-panel-color,#333);--nst-field:var(--default-bg-panel-active-color,#444);--nst-text:var(--default-color,#ddd);--nst-header:#2b2e31;--nst-border:var(--default-panel-divider-outer-side-color,#222);--nst-muted:var(--default-gray-8-color,#ccc);--nst-accent:var(--default-blue-color,#74c0fc);--nst-accent-fill:#428ca5;--nst-selected:#243d46;--nst-hover:#33383c;--nst-focus:#8cddf6;--nst-success:var(--default-green-color,#82c91e)}@media (width<=680px),(pointer:coarse){body{--nst-text-base:14px;--nst-control-height:40px;--nst-choice-size:17px}}input.nst-input[type=number]::-webkit-outer-spin-button{appearance:none;margin:0}input.nst-input[type=number]::-webkit-inner-spin-button{appearance:none;margin:0}input.nst-input[type=number]{appearance:textfield}.nst-hidden{display:none!important}.nst-bold{--tw-font-weight:700;font-weight:700}.nst-center{text-align:center}.nst-hide-war-graph .f-war-list .descriptions .faction-war-info,.nst-hide-war-graph .f-war-list .descriptions .faction-names,.nst-hide-fact-desc #faction-main [data-title^=announcement],.nst-hide-fact-desc #faction-main .announcement,.nst-hide-fact-desc .faction-title,.nst-hide-fact-desc .faction-description,.nst-fast-loadout [aria-label=Reset\\ loadout],.nst-hide-plane [class*=airspaceScene],.nst-hide-plane [class*=factWrapper]{display:none!important}.nst-icon-noff{fill:#fcc419!important}.nst-hide-medal .medals-wrapper,.nst-hide-profile-logs div[class*=logList]{display:none!important}.nst-left-align .d .container{justify-content:flex-start!important;margin-left:1.25rem!important}.nst-left-align .d.without-sidebar .container,.nst-left-align .d.without-sidebar .content-wrapper,.nst-left-align .d .anonymous .content-wrapper{margin-left:1.25rem}div.name[data-nst-bonuses]{padding-block:0!important;line-height:15px!important}div.name[data-nst-bonuses]:after{content:attr(data-nst-bonuses);font:normal var(--nst-text-sm)/14px var(--nst-font);color:var(--nst-accent);white-space:nowrap;text-overflow:ellipsis;display:block;overflow:hidden}.nst-rw-show{flex-flow:row!important;place-content:center flex-start!important;align-items:center!important;display:flex!important}.nst-rw-bazaar{float:left!important;white-space:nowrap!important;padding-left:.25rem!important;padding-right:0!important;display:inline-block!important;top:.25rem!important}.nst-rw-display{float:left!important;white-space:nowrap!important;top:-2.5rem!important;right:0!important}.nst-eggfinder button{z-index:99999!important;border-style:var(--tw-border-style)!important;--tw-border-style:solid!important;border:5px solid #ef4444!important;width:20%!important;height:20%!important;position:fixed!important;top:40%!important;left:40%!important}.nst-eggfinder button>:first-child{height:100%!important}.nst-eggfinder button>:last-child{width:100%!important;height:100%!important;left:0!important}.nst-mug-target{color:#000;background-color:#428ca5}#map .nst-city-marker.leaflet-marker-icon{box-sizing:border-box;cursor:pointer;border-style:var(--tw-border-style);background-color:#0000;border-width:0;z-index:999!important}#map .nst-city-marker .nst-city-marker-content{pointer-events:none;box-sizing:border-box;--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);width:3rem;height:3rem;translate:var(--tw-translate-x) var(--tw-translate-y);--tw-shadow:0 0 10px 4px var(--tw-shadow-color,#000c);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);outline-style:var(--tw-outline-style);transition-property:width,height,background;transition-timing-function:var(--tw-ease,cubic-bezier(.4, 0, .2, 1));transition-duration:var(--tw-duration,.15s);--tw-duration:75ms;background-color:oklab(0% none none/.65);border-radius:2147483647px;outline-width:2px;outline-color:#428ca5;justify-content:center;align-items:center;padding:.4375rem;transition-duration:75ms;display:flex;position:absolute;top:50%;left:50%}#map .nst-city-marker img{pointer-events:none;-o-object-fit:contain;object-fit:contain;width:100%;height:100%}#map .nst-city-marker:hover{z-index:2000!important}#map .nst-city-marker:hover .nst-city-marker-content{background-color:oklab(0% none none/.85);width:4rem;height:4rem}.nst-title-noff{color:#fcc419!important;padding:1rem!important}.nst-trade-value{color:var(--nst-success);font:bold var(--nst-text-base)/24px var(--nst-font);text-align:center;font-variant-numeric:tabular-nums}.nst-city-item{z-index:999!important;box-sizing:border-box!important;border-style:var(--tw-border-style)!important;--tw-border-style:solid!important;--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040)!important;width:2.5rem!important;height:2.5rem!important;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)!important;background-color:#124707cc!important;border:1px solid #000!important;border-radius:2147483647px!important;padding:.75rem!important;display:block!important;top:-1.25rem!important;left:-1.25rem!important}.nst-city-item:hover{z-index:999!important;background-color:#000!important;width:10rem!important;height:10rem!important;padding:2.25rem!important;top:-2.5rem!important;left:-2.5rem!important}.nst-spgym-msg,.nst-steadfast{margin:var(--nst-space-xs);padding:var(--nst-space-xs);font:var(--nst-text-base)/1.4 var(--nst-font)}.nst-box-row.nst-finds{margin:0 var(--nst-space-md);text-align:left;font:var(--nst-text-base)/1.4 var(--nst-font);font-variant-numeric:tabular-nums;display:block}.nst-findsworth{justify-content:space-between;gap:var(--nst-space-xs);padding-block:var(--nst-space-sm);flex-wrap:wrap;font-weight:700;display:flex}.nst-findsworth>:last-child{color:var(--nst-accent)}.nst-findslist{--nst-find-height:2.25em;max-height:calc(6 * var(--nst-find-height));margin:0;padding:0;list-style:none;overflow-y:auto}.nst-find-row{gap:var(--nst-space-sm);box-sizing:border-box;min-height:var(--nst-find-height);border-top:1px solid var(--nst-border);grid-template-columns:minmax(0,1fr) auto;align-items:center;padding-block:.25em;display:grid}.nst-find-details{-moz-column-gap:var(--nst-space-sm);column-gap:var(--nst-space-sm);overflow-wrap:anywhere;flex-wrap:wrap;display:flex}.nst-find-unit{color:var(--nst-muted)}.nst-find-value{font-weight:700}.nst-status-wrap{z-index:10}.nst-status-wrap .nst-table{font-size:12px}.nst-status-wrap .nst-table-cell{padding:var(--nst-space-xs);text-align:center;white-space:nowrap}.nst-spgym-sel{margin-block:var(--nst-space-xs)}.nst-steadfast{text-align:center}.nst-pokername{color:var(--holdem-text-color-main)}.nst-ghost-wrap{flex-flow:column wrap;place-content:center;align-items:center;padding:.25rem;display:flex}.nst-rw-show-wrap{align-items:center;gap:var(--nst-space-xs);margin-left:var(--nst-space-sm);display:flex}.nst-rw-single{background:var(--nst-panel);color:var(--nst-text);border:1px solid var(--nst-border);border-radius:var(--nst-radius-control);padding:2px var(--nst-space-xs);font:var(--nst-text-sm)/1.2 var(--nst-font);white-space:nowrap}.nst-icon{cursor:pointer!important;background-image:url(https://factiontags.torn.com/11581-56425.png)!important;background-position:50%!important}.nst-menu{min-width:0;font:var(--nst-text-base)/1.45 var(--nst-font);color:var(--nst-text);flex:1;align-self:stretch;margin-top:2rem;margin-bottom:10rem;margin-left:2rem;container-type:inline-size}.nst-icon:focus-visible{outline:2px solid var(--nst-focus)}.nst-menu+.content-wrapper{display:none!important}.nst-menu-wrap{background:var(--nst-panel);border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel)}.nst-menu-title{background:var(--nst-header);padding:var(--nst-space-sm) var(--nst-space-md);color:var(--nst-accent);border-radius:var(--nst-radius-panel) var(--nst-radius-panel) 0 0;border-bottom:1px solid var(--nst-border);justify-content:space-between;align-items:center;font-size:16px;display:flex}.nst-menu-body{grid-template-columns:180px minmax(0,1fr);display:grid}.nst-ul-main{scrollbar-width:thin;background:var(--nst-header);max-height:65vh;padding:var(--nst-space-xs);border-right:1px solid var(--nst-border);margin:0;list-style:none;overflow-y:auto}.nst-menu-page{justify-content:space-between;align-items:center;gap:var(--nst-space-xs);box-sizing:border-box;width:100%;min-height:var(--nst-control-height);padding:var(--nst-space-xs) var(--nst-space-sm);color:inherit;border-radius:var(--nst-radius-control);font:inherit;text-align:left;cursor:pointer;background:0 0;border:0;display:flex}.nst-menu-page:hover{background:var(--nst-hover)}.nst-menu-page:focus-visible{outline:2px solid var(--nst-focus)}.nst-menu-page.nst-menu-sel{box-shadow:inset 3px 0 var(--nst-accent-fill);background:var(--nst-selected);color:var(--nst-accent);font-weight:700}.nst-menu-item{padding:var(--nst-space-md);overflow-wrap:anywhere;min-width:0}.nst-menu-body .nst-menu-picker{display:none}@container (width<=520px){.nst-menu-body{padding:var(--nst-space-sm);display:block}.nst-menu-body .nst-menu-picker{width:100%;display:block}.nst-ul-main{display:none}.nst-menu-item{padding:var(--nst-space-sm) 0 0}}@media (width<=640px){.nst-menu{margin:var(--nst-space-sm) 0}}.nst-download{font-size:.875rem;line-height:var(--tw-leading,calc(1.25 / .875));margin:.5rem}.nst-message{color:#b9462d;margin:.5rem;padding:.25rem}.nst-api-wrap{flex-flow:column wrap;place-content:center;align-items:center;margin:.5rem;padding:.25rem;display:flex}.nst-block-title{margin:.5rem!important}.nst-block{border-bottom-style:var(--tw-border-style);--tw-border-style:solid;border-style:solid;border-bottom-width:1px;border-bottom-color:var(--nst-border);flex-flow:column wrap;place-content:center;align-items:center;margin:.5rem;padding:.5rem;display:flex}.nst-menu-group{padding:var(--nst-space-md) var(--nst-space-sm) var(--nst-space-xs);color:var(--nst-muted);font-size:var(--nst-text-sm);letter-spacing:.08em;text-transform:uppercase;font-weight:700}.nst-menu-count{text-align:center;background:var(--nst-field);border:1px solid var(--nst-border);min-width:1.6em;font-size:var(--nst-text-sm);font-variant-numeric:tabular-nums;border-radius:1em}.nst-script-search{align-items:center;gap:var(--nst-space-sm);padding:var(--nst-space-sm);border-bottom:1px solid var(--nst-border);flex-wrap:wrap;display:flex}.nst-script-search input.nst-input{flex:140px}@container (width<=420px){.nst-script-search input.nst-input{flex-basis:100%}}.nst-search-status{color:var(--nst-muted)}.nst-search-status:empty{display:none}.nst-menu-body.nst-searching{display:block}.nst-searching .nst-ul-main,.nst-searching .nst-menu-picker{display:none}.nst-script-heading,.nst-backup-card h3{color:var(--nst-accent);margin:0;font-size:1.15em}.nst-script-block>.nst-box-item{gap:0 var(--nst-space-sm);padding:var(--nst-space-xs) 0;grid-template-columns:auto 1fr;max-width:100%;margin:0;display:grid}.nst-script-block>.nst-box-item+.nst-box-item{border-top:1px solid var(--nst-border)}.nst-script-block label{font-weight:700}.nst-script-desc{color:var(--nst-muted);padding-bottom:var(--nst-space-xs);grid-column:2}.nst-backup-card{background:var(--nst-field);border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel);padding:var(--nst-space-md);margin-bottom:var(--nst-space-md)}.nst-backup-card p{margin:var(--nst-space-sm) 0}.nst-backup-card [aria-live]:not(:empty){margin-top:var(--nst-space-sm);display:block}.nst-outcome{flex-flow:wrap;place-content:center;align-items:center;display:flex}.nst-weapon-item{border-style:var(--tw-border-style);--tw-border-style:solid;border-style:solid;border-width:1px;border-color:var(--nst-border);text-align:center;font-size:.875rem;line-height:var(--tw-leading,calc(1.25 / .875));margin:.5rem;padding-block:.5rem;padding-inline:1rem}.nst-box{box-sizing:border-box;min-width:0;margin-block:var(--nst-space-md);border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel);background:var(--nst-panel);flex-direction:column;display:flex}.nst-box-header{box-sizing:border-box;align-items:center;gap:var(--nst-space-sm);padding:var(--nst-space-xs) var(--nst-space-md);min-height:max(35px, var(--nst-control-height));background:var(--nst-header);color:var(--nst-text);border-radius:var(--nst-radius-panel) var(--nst-radius-panel) 0 0;font:bold max(13px, var(--nst-text-base)) / 1.4 var(--nst-font);text-align:left;display:flex}.nst-box>button.nst-box-header{appearance:none;width:100%;box-shadow:none;text-shadow:none;cursor:pointer;border:0;margin:0}.nst-box>.nst-box-header[aria-expanded=true]{border-bottom:1px solid var(--nst-border)}.nst-box>.nst-box-header[aria-expanded=false]{border-radius:inherit}.nst-box>.nst-box-header:hover{background:var(--nst-hover)}.nst-box>.nst-box-header:focus-visible{outline:2px solid var(--nst-focus);outline-offset:-2px}.nst-box-header svg{fill:none;stroke:currentColor;stroke-width:1.8px;stroke-linecap:round;stroke-linejoin:round;flex:none;width:16px;height:16px}.nst-box-icon{color:var(--nst-accent)}.nst-arrow{color:var(--nst-muted);margin-left:auto}.nst-box-header[aria-expanded=false] .nst-arrow{transform:rotate(-90deg)}.nst-box-content{color:var(--nst-text);background:var(--nst-panel);border-radius:0 0 var(--nst-radius-panel) var(--nst-radius-panel);padding-block:var(--nst-space-xs)}.nst-box-content>p{text-align:center;margin:.25rem}.nst-box-row{text-align:center;flex-flow:wrap;place-content:center space-evenly;align-items:flex-start;margin:.25rem;display:flex}.nst-box-column{text-align:center;flex-flow:column wrap;flex:1;place-content:center;align-items:center;min-width:0;margin:.25rem;display:flex}#nst-item-resp{justify-content:center}.nst-table-wrap{min-width:0;margin:var(--nst-space-xs) var(--nst-space-sm);overflow-x:auto}.nst-table{border-collapse:collapse;background:var(--nst-field);width:100%;color:var(--nst-text);font:var(--nst-text-base)/1.4 var(--nst-font);font-variant-numeric:tabular-nums;text-align:left}.nst-table .nst-table-cell{box-sizing:border-box;padding:var(--nst-space-xs) var(--nst-space-sm);border:1px solid var(--nst-border);font-size:inherit}.nst-table .text-nsttorntext{color:var(--nst-text)}.nst-table .nst-table-cell-head{background:var(--nst-header);font-weight:700}.nst-table-wrap .nst-table-row:not(.nst-nodrag):hover{background:var(--nst-hover)}.nst-box-item{align-items:center;gap:var(--nst-space-sm);margin:2px var(--nst-space-xs);min-width:0;max-width:calc(100% - var(--nst-space-sm));color:var(--nst-text);font:var(--nst-text-base) / 1.4 var(--nst-font);display:flex}.nst-input,.nst-button{box-sizing:border-box;min-height:var(--nst-control-height);border:1px solid var(--nst-border);border-radius:var(--nst-radius-control);max-width:100%;font:var(--nst-text-base) / 1.4 var(--nst-font);color:var(--nst-text);text-shadow:none;padding:var(--nst-space-xs) var(--nst-space-sm)}.nst-input{background:var(--nst-field);min-width:0;color-scheme:var(--nst-scheme)}.nst-input::placeholder{color:var(--nst-muted);opacity:1}select.nst-input{cursor:pointer;text-overflow:ellipsis}.nst-select-label{color:var(--nst-muted);flex:none}input.nst-choice{width:var(--nst-choice-size);height:var(--nst-choice-size);cursor:pointer;accent-color:var(--nst-accent-fill);color-scheme:var(--nst-scheme);flex:none;margin:0;padding:0}.nst-choice+label{min-height:var(--nst-control-height);cursor:pointer;align-items:center;display:inline-flex}button.nst-button{appearance:none;padding-inline:var(--nst-space-md);background:var(--nst-selected);border-color:var(--nst-accent-fill);color:var(--nst-accent);cursor:pointer;font-weight:700}button.nst-button.nst-secondary{color:var(--nst-text);background:var(--nst-field);border-color:var(--nst-border)}.nst-action{margin:var(--nst-space-sm)}@media (hover:hover){.nst-input:enabled:hover,button.nst-button:enabled:hover{border-color:var(--nst-accent)}button.nst-button:enabled:hover{background:var(--nst-hover)}}.nst-input:focus-visible,.nst-choice:focus-visible,.nst-button:focus-visible{outline:2px solid var(--nst-focus);outline-offset:2px}.nst-input:disabled,.nst-choice:disabled,.nst-choice:disabled+label,button.nst-button:disabled{cursor:not-allowed;opacity:.6}.nst-filters{gap:var(--nst-space-xs);grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));width:100%;display:grid}.nst-filters .nst-input{width:100%}.nst-box-content:has(>.nst-quick-list){container-type:inline-size}.nst-quick-list{align-items:stretch;gap:var(--nst-space-sm);margin:var(--nst-space-sm) var(--nst-space-md);grid-template-columns:repeat(6,minmax(0,1fr));display:grid}.nst-quick-item{background:var(--nst-field);border:1px solid var(--nst-border);border-radius:var(--nst-radius-control);min-width:0;position:relative}.nst-quick-item button{appearance:none;box-sizing:border-box;border-radius:inherit;color:var(--nst-text);cursor:pointer;font:var(--nst-text-base) / 1.3 var(--nst-font);background:0 0;border:0;margin:0;padding:0}.nst-quick-item .nst-quick-use{justify-content:center;align-items:center;gap:var(--nst-space-xs);width:100%;height:100%;min-height:68px;padding:var(--nst-space-md) var(--nst-space-xs) var(--nst-space-xs);flex-direction:column;display:flex}.nst-quick-image{-o-object-fit:contain;object-fit:contain;width:52px;max-width:100%;height:35px}.nst-quick-name{overflow-wrap:anywhere;max-width:100%}.nst-quick-item[data-isequip=true] .nst-quick-name{color:var(--nst-success);font-weight:700}.nst-quick-item .nst-quick-remove{width:24px;height:24px;color:var(--nst-muted);font-size:17px;position:absolute;top:0;right:0}.nst-quick-item button:focus-visible{outline:2px solid var(--nst-focus);outline-offset:-2px}@media (hover:hover){.nst-quick-item:has(.nst-quick-use:hover){border-color:var(--nst-accent-fill);background:var(--nst-selected)}.nst-quick-item .nst-quick-remove:hover{color:var(--nst-text);background:var(--nst-hover)}}@container (width<=660px){.nst-quick-list{grid-template-columns:repeat(4,minmax(0,1fr))}}@container (width<=460px){.nst-quick-list{margin-inline:var(--nst-space-sm);grid-template-columns:repeat(3,minmax(0,1fr))}}@container (width<=290px){.nst-quick-list{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (width<=680px),(pointer:coarse){.nst-quick-item .nst-quick-remove{width:32px;height:32px;font-size:20px}.nst-quick-item .nst-quick-use{padding-top:var(--nst-space-lg)}}.nst-tos-section+.nst-tos-section{margin-top:var(--nst-space-lg)}.nst-tos-section .nst-tos-title{margin:0 0 var(--nst-space-sm);font-size:15px;font-weight:700}.nst-tos-grid{gap:var(--nst-space-sm);grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));display:grid}.nst-tos-card,.nst-api-card{border:1px solid var(--nst-border);border-radius:var(--nst-radius-panel);padding:var(--nst-space-md);background:var(--nst-field)}.nst-tos-card-header,.nst-api-card-header{align-items:center;gap:var(--nst-space-sm);flex-wrap:wrap;display:flex}.nst-tos-card-header{margin-bottom:var(--nst-space-xs)}.nst-tos-label,.nst-api-card-title{color:var(--nst-accent);font-weight:700}.nst-tos-value{line-height:1.5}.nst-api-list,.nst-api-card,.nst-api-input-section{gap:var(--nst-space-sm);flex-direction:column;display:flex}.nst-api-card-title{flex:1;font-size:15px}.nst-api-badge{font-size:var(--nst-text-sm);padding:2px var(--nst-space-sm);border-radius:var(--nst-radius-control);background:var(--nst-panel);color:var(--nst-muted);font-weight:700}.nst-api-badge-required{background:var(--nst-selected);color:var(--nst-accent)}.nst-api-description-list{margin:0;padding:0;list-style:inside}.nst-api-note{color:var(--nst-muted)}.nst-api-divider{border-top:1px solid var(--nst-border)}.nst-input-field{width:min(100%,24rem)}.nst-api-button-group{gap:var(--nst-space-sm);flex-wrap:wrap;display:flex}.nst-api-input-section .nst-message{margin:0;padding:0}.nst-api-input-section .nst-message:empty{display:none}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-duration{syntax:"*";inherits:false}',
t.appendChild(e)},"head");var Lc=async function(){const t=function(){if(_e()){
if("undefined"==typeof PDA_storage)throw Error("Update Torn PDA to enable native script storage.")
;return{read:()=>PDA_storage.get(Pe,null),write:t=>PDA_storage.set(Pe,t)}}
if("function"!=typeof GM_getValue||"function"!=typeof GM_setValue){
if("undefined"!=typeof GM&&"function"==typeof GM.getValue&&"function"==typeof GM.setValue)return{
read:()=>GM.getValue(Pe,null),write:t=>GM.setValue(Pe,t)}
;throw Error("NST requires userscript storage permissions.")}return{
read:()=>GM_getValue(Pe,null),write:t=>GM_setValue(Pe,t),listen:t=>{
"function"==typeof GM_addValueChangeListener&&GM_addValueChangeListener(Pe,(e,n,r,a)=>{
!a||"string"!=typeof r&&null!=r||t(r??null)})}}}(),e=await t.read();let n=Be(e)
;if(null!==e&&1===JSON.parse(e).version){const e=Fe(n)
;if(await t.write(e),await t.read()!==e)throw Error("Settings migration verification failed")
}const r=localStorage.getItem("nstdata");if(null!==r){if(null===e){
n=Ae(je(JSON.parse(r)));const e=Fe(n)
;if(await t.write(e),await t.read()!==e)throw Error("Settings migration verification failed")
}if(localStorage.getItem("nstdata")===r)try{
Fe(Ae(je(JSON.parse(r))))===Fe(n)&&localStorage.removeItem("nstdata")}catch{
ie("Could not clean up legacy NST settings")}}Ce=t,Re(n),t.listen?.(t=>{try{
Re(Be(t))}catch{ie("Invalid remote settings")}})}().then(function(){
if(de(bc,'#sidebar ul:is([class^="statusIcons"], [class^="status-icons"])'),
!Ri())return;(function(){if(!wc){wc=!0
;for(const t of["pushState","replaceState"]){const e=history[t]
;history[t]=function(...t){const n=e.apply(this,t)
;return window.dispatchEvent(new Event("nst:navigate")),n}}}
})(),Sc(Cc,"loading"),ao((e,n)=>{Sc(t.Notification,"complete",{old:e,new:n})})
;let e=!1;function n(){
"loading"!==document.readyState&&(e||(e=!0,Sc(Cc,"interactive")),
"complete"===document.readyState&&(document.removeEventListener("readystatechange",n),
Sc(Cc,"complete")))}document.addEventListener("readystatechange",n),n()
}).catch(t=>{
ie("NST initialization failed",t instanceof Error?t.name:"Unknown error"),
de(t=>{const e=document.createElement("button")
;e.textContent="NST could not start. Check userscript storage permissions or update Torn PDA. Click to dismiss.",
e.onclick=()=>e.remove(),t.prepend(e)},"body")})
;(_e()||"page"===Cc&&"attack"===Kn())&&"function"==typeof mr().fetch&&Cr(Lc)}();
