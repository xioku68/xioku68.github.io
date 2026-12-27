const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./SortingPerformancePage-DtTUKgZV.js","./sortingPerformance-DWafYmcP.js","./SortingRunMetrics-Cqk_YASv.js"])))=>i.map(i=>d[i]);
var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.provider`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.iterator,p={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m=Object.assign,h={};function g(e,t,n){this.props=e,this.context=t,this.refs=h,this.updater=n||p}g.prototype.isReactComponent={},g.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`setState(...): takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},g.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function _(){}_.prototype=g.prototype;function v(e,t,n){this.props=e,this.context=t,this.refs=h,this.updater=n||p}var y=v.prototype=new _;y.constructor=v,m(y,g.prototype),y.isPureReactComponent=!0;var b=Array.isArray,x=Object.prototype.hasOwnProperty,S={current:null},C={key:!0,ref:!0,__self:!0,__source:!0};function ee(e,n,r){var i,a={},o=null,s=null;if(n!=null)for(i in n.ref!==void 0&&(s=n.ref),n.key!==void 0&&(o=``+n.key),n)x.call(n,i)&&!C.hasOwnProperty(i)&&(a[i]=n[i]);var c=arguments.length-2;if(c===1)a.children=r;else if(1<c){for(var l=Array(c),u=0;u<c;u++)l[u]=arguments[u+2];a.children=l}if(e&&e.defaultProps)for(i in c=e.defaultProps)a[i]===void 0&&(a[i]=c[i]);return{$$typeof:t,type:e,key:o,ref:s,props:a,_owner:S.current}}function te(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ne=/\/+/g;function re(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function ie(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0}}if(c)return c=e,o=o(c),e=a===``?`.`+re(c,0):a,b(o)?(i=``,e!=null&&(i=e.replace(ne,`$&/`)+`/`),ie(o,r,i,``,function(e){return e})):o!=null&&(te(o)&&(o=function(e,n){return{$$typeof:t,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}(o,i+(!o.key||c&&c.key===o.key?``:(``+o.key).replace(ne,`$&/`)+`/`)+e)),r.push(o)),1;if(c=0,a=a===``?`.`:a+`:`,b(e))for(var l=0;l<e.length;l++){s=e[l];var u=a+re(s,l);c+=ie(s,r,i,u,o)}else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=f&&e[f]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),l=0;!(s=e.next()).done;)s=s.value,u=a+re(s,l++),c+=ie(s,r,i,u,o);else if(s===`object`)throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`);return c}function w(e,t,n){if(e==null)return e;var r=[],i=0;return ie(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ae(e){if(e._status===-1){var t=e._result;(t=t()).then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var T={current:null},E={transition:null},oe={ReactCurrentDispatcher:T,ReactCurrentBatchConfig:E,ReactCurrentOwner:S};function se(){throw Error(`act(...) is not supported in production builds of React.`)}e.Children={map:w,forEach:function(e,t,n){w(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return w(e,function(){t++}),t},toArray:function(e){return w(e,function(e){return e})||[]},only:function(e){if(!te(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}},e.Component=g,e.Fragment=r,e.Profiler=a,e.PureComponent=v,e.StrictMode=i,e.Suspense=l,e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oe,e.act=se,e.cloneElement=function(e,n,r){if(e==null)throw Error(`React.cloneElement(...): The argument must be a React element, but you passed `+e+`.`);var i=m({},e.props),a=e.key,o=e.ref,s=e._owner;if(n!=null){if(n.ref!==void 0&&(o=n.ref,s=S.current),n.key!==void 0&&(a=``+n.key),e.type&&e.type.defaultProps)var c=e.type.defaultProps;for(l in n)x.call(n,l)&&!C.hasOwnProperty(l)&&(i[l]=n[l]===void 0&&c!==void 0?c[l]:n[l])}var l=arguments.length-2;if(l===1)i.children=r;else if(1<l){c=Array(l);for(var u=0;u<l;u++)c[u]=arguments[u+2];i.children=c}return{$$typeof:t,type:e.type,key:a,ref:o,props:i,_owner:s}},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:o,_context:e},e.Consumer=e},e.createElement=ee,e.createFactory=function(e){var t=ee.bind(null,e);return t.type=e,t},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=te,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ae}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=E.transition;E.transition={};try{e()}finally{E.transition=t}},e.unstable_act=se,e.useCallback=function(e,t){return T.current.useCallback(e,t)},e.useContext=function(e){return T.current.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e){return T.current.useDeferredValue(e)},e.useEffect=function(e,t){return T.current.useEffect(e,t)},e.useId=function(){return T.current.useId()},e.useImperativeHandle=function(e,t,n){return T.current.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.current.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.current.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.current.useMemo(e,t)},e.useReducer=function(e,t,n){return T.current.useReducer(e,t,n)},e.useRef=function(e){return T.current.useRef(e)},e.useState=function(e){return T.current.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.current.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.current.useTransition()},e.version=`18.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=typeof setTimeout==`function`?setTimeout:null,_=typeof clearTimeout==`function`?clearTimeout:null,v=typeof setImmediate<`u`?setImmediate:null;typeof navigator<`u`&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function b(e){if(h=!1,y(e),!m){if(n(c)!==null)m=!0,E(x);else{var t=n(l);t!==null&&oe(b,t.startTime-e)}}}function x(t,i){m=!1,h&&(h=!1,_(ee),ee=-1),p=!0;var a=f;try{for(y(i),d=n(c);d!==null&&(!(d.expirationTime>i)||t&&!re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=i);i=e.unstable_now(),typeof s==`function`?d.callback=s:d===n(c)&&r(c),y(i)}else r(c);d=n(c)}if(d!==null)var u=!0;else{var g=n(l);g!==null&&oe(b,g.startTime-i),u=!1}return u}finally{d=null,f=a,p=!1}}var S=!1,C=null,ee=-1,te=5,ne=-1;function re(){return!(e.unstable_now()-ne<te)}function ie(){if(C!==null){var t=e.unstable_now();ne=t;var n=!0;try{n=C(!0,t)}finally{n?w():(S=!1,C=null)}}else S=!1}var w;if(typeof v==`function`)w=function(){v(ie)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,T=ae.port2;ae.port1.onmessage=ie,w=function(){T.postMessage(null)}}else w=function(){g(ie,0)};function E(e){C=e,S||(S=!0,w())}function oe(t,n){ee=g(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_continueExecution=function(){m||p||(m=!0,E(x))},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):te=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(_(ee),ee=-1):h=!0,oe(b,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,E(x))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u(),n=f();function r(e){for(var t=`https://reactjs.org/docs/error-decoder.html?invariant=`+e,n=1;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n]);return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}var i=new Set,a={};function o(e,t){s(e,t),s(e+`Capture`,t)}function s(e,t){for(a[e]=t,e=0;e<t.length;e++)i.add(t[e])}var c=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,l=Object.prototype.hasOwnProperty,d=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},m={};function h(e){return l.call(m,e)?!0:l.call(p,e)?!1:d.test(e)?m[e]=!0:(p[e]=!0,!1)}function g(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case`function`:case`symbol`:return!0;case`boolean`:return r?!1:n===null?(e=e.toLowerCase().slice(0,5))!==`data-`&&e!==`aria-`:!n.acceptsBooleans;default:return!1}}function _(e,t,n,r){if(t==null||g(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return!1===t;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function v(e,t,n,r,i,a,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var y={};`children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`.split(` `).forEach(function(e){y[e]=new v(e,0,!1,e,null,!1,!1)}),[[`acceptCharset`,`accept-charset`],[`className`,`class`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`]].forEach(function(e){var t=e[0];y[t]=new v(t,1,!1,e[1],null,!1,!1)}),[`contentEditable`,`draggable`,`spellCheck`,`value`].forEach(function(e){y[e]=new v(e,2,!1,e.toLowerCase(),null,!1,!1)}),[`autoReverse`,`externalResourcesRequired`,`focusable`,`preserveAlpha`].forEach(function(e){y[e]=new v(e,2,!1,e,null,!1,!1)}),`allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`.split(` `).forEach(function(e){y[e]=new v(e,3,!1,e.toLowerCase(),null,!1,!1)}),[`checked`,`multiple`,`muted`,`selected`].forEach(function(e){y[e]=new v(e,3,!0,e,null,!1,!1)}),[`capture`,`download`].forEach(function(e){y[e]=new v(e,4,!1,e,null,!1,!1)}),[`cols`,`rows`,`size`,`span`].forEach(function(e){y[e]=new v(e,6,!1,e,null,!1,!1)}),[`rowSpan`,`start`].forEach(function(e){y[e]=new v(e,5,!1,e.toLowerCase(),null,!1,!1)});var b=/[\-:]([a-z])/g;function x(e){return e[1].toUpperCase()}`accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`.split(` `).forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,null,!1,!1)}),`xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`.split(` `).forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,`http://www.w3.org/1999/xlink`,!1,!1)}),[`xml:base`,`xml:lang`,`xml:space`].forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,`http://www.w3.org/XML/1998/namespace`,!1,!1)}),[`tabIndex`,`crossOrigin`].forEach(function(e){y[e]=new v(e,1,!1,e.toLowerCase(),null,!1,!1)}),y.xlinkHref=new v(`xlinkHref`,1,!1,`xlink:href`,`http://www.w3.org/1999/xlink`,!0,!1),[`src`,`href`,`action`,`formAction`].forEach(function(e){y[e]=new v(e,1,!1,e.toLowerCase(),null,!0,!0)});function S(e,t,n,r){var i=y.hasOwnProperty(t)?y[t]:null;(i===null?r||!(2<t.length)||t[0]!==`o`&&t[0]!==`O`||t[1]!==`n`&&t[1]!==`N`:i.type!==0)&&(_(t,n,i,r)&&(n=null),r||i===null?h(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,``+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type!==3&&``:n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&!0===n?``:``+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var C=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ee=Symbol.for(`react.element`),te=Symbol.for(`react.portal`),ne=Symbol.for(`react.fragment`),re=Symbol.for(`react.strict_mode`),ie=Symbol.for(`react.profiler`),w=Symbol.for(`react.provider`),ae=Symbol.for(`react.context`),T=Symbol.for(`react.forward_ref`),E=Symbol.for(`react.suspense`),oe=Symbol.for(`react.suspense_list`),se=Symbol.for(`react.memo`),ce=Symbol.for(`react.lazy`),le=Symbol.for(`react.offscreen`),D=Symbol.iterator;function ue(e){return typeof e!=`object`||!e?null:typeof(e=D&&e[D]||e[`@@iterator`])==`function`?e:null}var O=Object.assign,de;function k(e){if(de===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);de=t&&t[1]||``}return`
`+de+e}var A=!1;function fe(e,t){if(!e||A)return``;A=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t){if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(t,[])}catch(e){var r=e}Reflect.construct(e,[],t)}else{try{t.call()}catch(e){r=e}e.call(t.prototype)}}else{try{throw Error()}catch(e){r=e}e()}}catch(t){if(t&&r&&typeof t.stack==`string`){for(var i=t.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(o!==1||s!==1)do if(o--,s--,0>s||i[o]!==a[s]){var c=`
`+i[o].replace(` at new `,` at `);return e.displayName&&c.includes(`<anonymous>`)&&(c=c.replace(`<anonymous>`,e.displayName)),c}while(1<=o&&0<=s);break}}}finally{A=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:``)?k(e):``}function pe(e){switch(e.tag){case 5:return k(e.type);case 16:return k(`Lazy`);case 13:return k(`Suspense`);case 19:return k(`SuspenseList`);case 0:case 2:case 15:return e=fe(e.type,!1);case 11:return e=fe(e.type.render,!1);case 1:return e=fe(e.type,!0);default:return``}}function me(e){if(e==null)return null;if(typeof e==`function`)return e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ne:return`Fragment`;case te:return`Portal`;case ie:return`Profiler`;case re:return`StrictMode`;case E:return`Suspense`;case oe:return`SuspenseList`}if(typeof e==`object`)switch(e.$$typeof){case ae:return(e.displayName||`Context`)+`.Consumer`;case w:return(e._context.displayName||`Context`)+`.Provider`;case T:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case se:return(t=e.displayName||null)===null?me(e.type)||`Memo`:t;case ce:t=e._payload,e=e._init;try{return me(e(t))}catch{}}return null}function he(e){var t=e.type;switch(e.tag){case 24:return`Cache`;case 9:return(t.displayName||`Context`)+`.Consumer`;case 10:return(t._context.displayName||`Context`)+`.Provider`;case 18:return`DehydratedFragment`;case 11:return e=t.render,e=e.displayName||e.name||``,t.displayName||(e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case 7:return`Fragment`;case 5:return t;case 4:return`Portal`;case 3:return`Root`;case 6:return`Text`;case 16:return me(t);case 8:return t===re?`StrictMode`:`Mode`;case 22:return`Offscreen`;case 12:return`Profiler`;case 21:return`Scope`;case 13:return`Suspense`;case 19:return`SuspenseList`;case 25:return`TracingMarker`;case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t==`function`)return t.displayName||t.name||null;if(typeof t==`string`)return t}return null}function ge(e){switch(typeof e){case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function _e(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function et(e){var t=_e(e)?`checked`:`value`,n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=``+e[t];if(!e.hasOwnProperty(t)&&n!==void 0&&typeof n.get==`function`&&typeof n.set==`function`){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){r=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function tt(e){e._valueTracker||=et(e)}function nt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=_e(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}function rt(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function it(e,t){return O({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t.checked??e._wrapperState.initialChecked})}function at(e,t){var n=t.defaultValue==null?``:t.defaultValue,r=t.checked==null?t.defaultChecked:t.checked;n=ge(t.value==null?n:t.value),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type===`checkbox`||t.type===`radio`?t.checked!=null:t.value!=null}}function ot(e,t){(t=t.checked)!=null&&S(e,`checked`,t,!1)}function st(e,t){ot(e,t);var n=ge(t.value),r=t.type;if(n!=null)r===`number`?(n===0&&e.value===``||e.value!=n)&&(e.value=``+n):e.value!==``+n&&(e.value=``+n);else if(r===`submit`||r===`reset`){e.removeAttribute(`value`);return}t.hasOwnProperty(`value`)?lt(e,t.type,n):t.hasOwnProperty(`defaultValue`)&&lt(e,t.type,ge(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ct(e,t,n){if(t.hasOwnProperty(`value`)||t.hasOwnProperty(`defaultValue`)){var r=t.type;if(!(r!==`submit`&&r!==`reset`||t.value!==void 0&&t.value!==null))return;t=``+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}(n=e.name)!==``&&(e.name=``),e.defaultChecked=!!e._wrapperState.initialChecked,n!==``&&(e.name=n)}function lt(e,t,n){(t!==`number`||rt(e.ownerDocument)!==e)&&(n==null?e.defaultValue=``+e._wrapperState.initialValue:e.defaultValue!==``+n&&(e.defaultValue=``+n))}var ut=Array.isArray;function dt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ge(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ft(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(r(91));return O({},t,{value:void 0,defaultValue:void 0,children:``+e._wrapperState.initialValue})}function pt(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(r(92));if(ut(n)){if(1<n.length)throw Error(r(93));n=n[0]}t=n}n=t??=``}e._wrapperState={initialValue:ge(n)}}function mt(e,t){var n=ge(t.value),r=ge(t.defaultValue);n!=null&&((n=``+n)!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=``+r)}function ht(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==``&&t!==null&&(e.value=t)}function gt(e){switch(e){case`svg`:return`http://www.w3.org/2000/svg`;case`math`:return`http://www.w3.org/1998/Math/MathML`;default:return`http://www.w3.org/1999/xhtml`}}function _t(e,t){return e==null||e===`http://www.w3.org/1999/xhtml`?gt(t):e===`http://www.w3.org/2000/svg`&&t===`foreignObject`?`http://www.w3.org/1999/xhtml`:e}var en,tn=function(e){return typeof MSApp<`u`&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!==`http://www.w3.org/2000/svg`||`innerHTML`in e)e.innerHTML=t;else{for(en||=document.createElement(`div`),en.innerHTML=`<svg>`+t.valueOf().toString()+`</svg>`,t=en.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function nn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var rn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},an=[`Webkit`,`ms`,`Moz`,`O`];Object.keys(rn).forEach(function(e){an.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),rn[t]=rn[e]})});function on(e,t,n){return t==null||typeof t==`boolean`||t===``?``:n||typeof t!=`number`||t===0||rn.hasOwnProperty(e)&&rn[e]?(``+t).trim():t+`px`}function sn(e,t){for(var n in e=e.style,t)if(t.hasOwnProperty(n)){var r=n.indexOf(`--`)===0,i=on(n,t[n],r);n===`float`&&(n=`cssFloat`),r?e.setProperty(n,i):e[n]=i}}var cn=O({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ln(e,t){if(t){if(cn[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(r(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(r(60));if(typeof t.dangerouslySetInnerHTML!=`object`||!(`__html`in t.dangerouslySetInnerHTML))throw Error(r(61))}if(t.style!=null&&typeof t.style!=`object`)throw Error(r(62))}}function un(e,t){if(e.indexOf(`-`)===-1)return typeof t.is==`string`;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var dn=null;function fn(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pn=null,mn=null,hn=null;function gn(e){if(e=dm(e)){if(typeof pn!=`function`)throw Error(r(280));var t=e.stateNode;t&&(t=pm(t),pn(e.stateNode,e.type,t))}}function _n(e){mn?hn?hn.push(e):hn=[e]:mn=e}function er(){if(mn){var e=mn,t=hn;if(hn=mn=null,gn(e),t)for(e=0;e<t.length;e++)gn(t[e])}}function tr(e,t){return e(t)}function nr(){}var j=!1;function rr(e,t,n){if(j)return e(t,n);j=!0;try{return tr(e,t,n)}finally{j=!1,(mn!==null||hn!==null)&&(nr(),er())}}function ir(e,t){var n=e.stateNode;if(n===null)return null;var i=pm(n);if(i===null)return null;switch(n=i[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(i=!i.disabled)||(e=e.type,i=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!i;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(r(231,t,typeof n));return n}var ar=!1;if(c)try{var or={};Object.defineProperty(or,"passive",{get:function(){ar=!0}}),window.addEventListener(`test`,or,or),window.removeEventListener(`test`,or,or)}catch{ar=!1}function sr(e,t,n,r,i,a,o,s,c){var l=Array.prototype.slice.call(arguments,3);try{t.apply(n,l)}catch(e){this.onError(e)}}var cr=!1,lr=null,ur=!1,dr=null,fr={onError:function(e){cr=!0,lr=e}};function pr(e,t,n,r,i,a,o,s,c){cr=!1,lr=null,sr.apply(fr,arguments)}function mr(e,t,n,i,a,o,s,c,l){if(pr.apply(this,arguments),cr){if(cr){var u=lr;cr=!1,lr=null}else throw Error(r(198));ur||(ur=!0,dr=u)}}function hr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do(t=e).flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function gr(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function _r(e){if(hr(e)!==e)throw Error(r(188))}function ei(e){var t=e.alternate;if(!t){if((t=hr(e))===null)throw Error(r(188));return t===e?e:null}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if((i=a.return)!==null){n=i;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return _r(a),e;if(o===i)return _r(a),t;o=o.sibling}throw Error(r(188))}if(n.return!==i.return)n=a,i=o;else{for(var s=!1,c=a.child;c;){if(c===n){s=!0,n=a,i=o;break}if(c===i){s=!0,i=a,n=o;break}c=c.sibling}if(!s){for(c=o.child;c;){if(c===n){s=!0,n=o,i=a;break}if(c===i){s=!0,i=o,n=a;break}c=c.sibling}if(!s)throw Error(r(189))}}if(n.alternate!==i)throw Error(r(190))}if(n.tag!==3)throw Error(r(188));return n.stateNode.current===n?e:t}function ti(e){return(e=ei(e))===null?null:ni(e)}function ni(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ni(e);if(t!==null)return t;e=e.sibling}return null}var ri=n.unstable_scheduleCallback,ii=n.unstable_cancelCallback,ai=n.unstable_shouldYield,oi=n.unstable_requestPaint,M=n.unstable_now,si=n.unstable_getCurrentPriorityLevel,ci=n.unstable_ImmediatePriority,li=n.unstable_UserBlockingPriority,ui=n.unstable_NormalPriority,di=n.unstable_LowPriority,fi=n.unstable_IdlePriority,pi=null,mi=null,hi=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(gi(e)/_i|0)|0},gi=Math.log,_i=Math.LN2,ea=64,ta=4194304;function na(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&0x7c00000;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0x40000000;default:return e}}function ra(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=n&0xfffffff;if(o!==0){var s=o&~i;s===0?(a&=o)!==0&&(r=na(a)):r=na(s)}else(o=n&~i)===0?a!==0&&(r=na(a)):r=na(o);if(r===0)return 0;if(t!==0&&t!==r&&(t&i)===0&&(i=r&-r,a=t&-t,i>=a||i===16&&a&4194240))return t;if(r&4&&(r|=n&16),(t=e.entangledLanes)!==0)for(e=e.entanglements,t&=r;0<t;)n=31-hi(t),i=1<<n,r|=e[n],t&=~i;return r}function ia(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function aa(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-hi(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ia(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}}function oa(e){return(e=e.pendingLanes&-0x40000001)==0?e&0x40000000?0x40000000:0:e}function sa(){var e=ea;return!((ea<<=1)&4194240)&&(ea=64),e}function ca(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function la(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-hi(t),e[t]=n}function ua(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-hi(n),a=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~a}}function da(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-hi(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var N=0;function fa(e){return e&=-e,1<e?4<e?e&0xfffffff?16:536870912:4:1}var pa,ma,ha,ga,_a,eo=!1,to=[],no=null,ro=null,io=null,ao=new Map,oo=new Map,so=[],co=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(` `);function lo(e,t){switch(e){case`focusin`:case`focusout`:no=null;break;case`dragenter`:case`dragleave`:ro=null;break;case`mouseover`:case`mouseout`:io=null;break;case`pointerover`:case`pointerout`:ao.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:oo.delete(t.pointerId)}}function uo(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=dm(t))!==null&&ma(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function fo(e,t,n,r,i){switch(t){case`focusin`:return no=uo(no,e,t,n,r,i),!0;case`dragenter`:return ro=uo(ro,e,t,n,r,i),!0;case`mouseover`:return io=uo(io,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return ao.set(a,uo(ao.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,oo.set(a,uo(oo.get(a)||null,e,t,n,r,i)),!0}return!1}function po(e){var t=um(e.target);if(t!==null){var n=hr(t);if(n!==null){if((t=n.tag)===13){if((t=gr(n))!==null){e.blockedOn=t,_a(e.priority,function(){ha(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function mo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ss(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);dn=r,n.target.dispatchEvent(r),dn=null}else return(t=dm(n))!==null&&ma(t),e.blockedOn=n,!1;t.shift()}return!0}function ho(e,t,n){mo(e)&&n.delete(t)}function go(){eo=!1,no!==null&&mo(no)&&(no=null),ro!==null&&mo(ro)&&(ro=null),io!==null&&mo(io)&&(io=null),ao.forEach(ho),oo.forEach(ho)}function _o(e,t){e.blockedOn===t&&(e.blockedOn=null,eo||(eo=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,go)))}function es(e){function t(t){return _o(t,e)}if(0<to.length){_o(to[0],e);for(var n=1;n<to.length;n++){var r=to[n];r.blockedOn===e&&(r.blockedOn=null)}}for(no!==null&&_o(no,e),ro!==null&&_o(ro,e),io!==null&&_o(io,e),ao.forEach(t),oo.forEach(t),n=0;n<so.length;n++)(r=so[n]).blockedOn===e&&(r.blockedOn=null);for(;0<so.length&&(n=so[0]).blockedOn===null;)po(n),n.blockedOn===null&&so.shift()}var ts=C.ReactCurrentBatchConfig,ns=!0;function rs(e,t,n,r){var i=N,a=ts.transition;ts.transition=null;try{N=1,as(e,t,n,r)}finally{N=i,ts.transition=a}}function is(e,t,n,r){var i=N,a=ts.transition;ts.transition=null;try{N=4,as(e,t,n,r)}finally{N=i,ts.transition=a}}function as(e,t,n,r){if(ns){var i=ss(e,t,n,r);if(i===null)ep(e,t,r,os,n),lo(e,r);else if(fo(i,e,t,n,r))r.stopPropagation();else if(lo(e,r),t&4&&-1<co.indexOf(e)){for(;i!==null;){var a=dm(i);if(a!==null&&pa(a),(a=ss(e,t,n,r))===null&&ep(e,t,r,os,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else ep(e,t,r,null,n)}}var os=null;function ss(e,t,n,r){if(os=null,e=fn(r),(e=um(e))!==null){if((t=hr(e))===null)e=null;else if((n=t.tag)===13){if((e=gr(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}return os=e,null}function cs(e){switch(e){case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 1;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`toggle`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 4;case`message`:switch(si()){case ci:return 1;case li:return 4;case ui:case di:return 16;case fi:return 536870912;default:return 16}default:return 16}}var ls=null,us=null,ds=null;function fs(){if(ds)return ds;var e,t=us,n=t.length,r,i=`value`in ls?ls.value:ls.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return ds=i.slice(e,1<r?1-r:void 0)}function ps(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ms(){return!0}function hs(){return!1}function gs(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ms:hs,this.isPropagationStopped=hs,this}return O(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ms)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ms)},persist:function(){},isPersistent:ms}),t}var _s={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ec=gs(_s),tc=O({},_s,{view:0,detail:0}),nc=gs(tc),rc,ic,ac,oc=O({},tc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_c,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==ac&&(ac&&e.type===`mousemove`?(rc=e.screenX-ac.screenX,ic=e.screenY-ac.screenY):ic=rc=0,ac=e),rc)},movementY:function(e){return`movementY`in e?e.movementY:ic}}),sc=gs(oc),cc=gs(O({},oc,{dataTransfer:0})),lc=gs(O({},tc,{relatedTarget:0})),uc=gs(O({},_s,{animationName:0,elapsedTime:0,pseudoElement:0})),dc=gs(O({},_s,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),fc=gs(O({},_s,{data:0})),pc={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},mc={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},hc={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function gc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=hc[e])?!!t[e]:!1}function _c(){return gc}var el=gs(O({},tc,{key:function(e){if(e.key){var t=pc[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=ps(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?mc[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_c,charCode:function(e){return e.type===`keypress`?ps(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?ps(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),tl=gs(O({},oc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),nl=gs(O({},tc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_c})),rl=gs(O({},_s,{propertyName:0,elapsedTime:0,pseudoElement:0})),il=gs(O({},oc,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),al=[9,13,27,32],ol=c&&`CompositionEvent`in window,sl=null;c&&`documentMode`in document&&(sl=document.documentMode);var cl=c&&`TextEvent`in window&&!sl,ll=c&&(!ol||sl&&8<sl&&11>=sl),ul=` `,dl=!1;function fl(e,t){switch(e){case`keyup`:return al.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function pl(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var ml=!1;function hl(e,t){switch(e){case`compositionend`:return pl(t);case`keypress`:return t.which===32?(dl=!0,ul):null;case`textInput`:return(e=t.data)===ul&&dl?null:e;default:return null}}function gl(e,t){if(ml)return e===`compositionend`||!ol&&fl(e,t)?(e=fs(),ds=us=ls=null,ml=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ll&&t.locale!==`ko`?null:t.data;default:return null}}var _l={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function eu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!_l[e.type]:t===`textarea`}function tu(e,t,n,r){_n(r),t=np(t,`onChange`),0<t.length&&(n=new ec(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var nu=null,ru=null;function iu(e){pf(e,0)}function au(e){if(nt(fm(e)))return e}function ou(e,t){if(e===`change`)return t}var su=!1;if(c){var cu;if(c){var lu=`oninput`in document;if(!lu){var uu=document.createElement(`div`);uu.setAttribute(`oninput`,`return;`),lu=typeof uu.oninput==`function`}cu=lu}else cu=!1;su=cu&&(!document.documentMode||9<document.documentMode)}function du(){nu&&(nu.detachEvent(`onpropertychange`,fu),ru=nu=null)}function fu(e){if(e.propertyName===`value`&&au(ru)){var t=[];tu(t,ru,e,fn(e)),rr(iu,t)}}function pu(e,t,n){e===`focusin`?(du(),nu=t,ru=n,nu.attachEvent(`onpropertychange`,fu)):e===`focusout`&&du()}function mu(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return au(ru)}function hu(e,t){if(e===`click`)return au(t)}function gu(e,t){if(e===`input`||e===`change`)return au(t)}var _u=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function ed(e,t){if(_u(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!l.call(t,i)||!_u(e[i],t[i]))return!1}return!0}function td(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function nd(e,t){var n=td(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=td(n)}}function rd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?rd(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function id(){for(var e=window,t=rt();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=rt(e.document)}return t}function ad(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}function od(e){var t=id(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&rd(n.ownerDocument.documentElement,n)){if(r!==null&&ad(n)){if(t=r.start,(e=r.end)===void 0&&(e=t),`selectionStart`in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if((e=(t=n.ownerDocument||document)&&t.defaultView||window).getSelection){e=e.getSelection();var i=n.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=nd(n,a);var o=nd(n,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&((t=t.createRange()).setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus==`function`&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var sd=c&&`documentMode`in document&&11>=document.documentMode,cd=null,ld=null,ud=null,dd=!1;function fd(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;dd||cd==null||cd!==rt(r)||(r=cd,`selectionStart`in r&&ad(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ud&&ed(ud,r)||(ud=r,r=np(ld,`onSelect`),0<r.length&&(t=new ec(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=cd)))}function pd(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var md={animationend:pd(`Animation`,`AnimationEnd`),animationiteration:pd(`Animation`,`AnimationIteration`),animationstart:pd(`Animation`,`AnimationStart`),transitionend:pd(`Transition`,`TransitionEnd`)},hd={},gd={};c&&(gd=document.createElement(`div`).style,`AnimationEvent`in window||(delete md.animationend.animation,delete md.animationiteration.animation,delete md.animationstart.animation),`TransitionEvent`in window||delete md.transitionend.transition);function _d(e){if(hd[e])return hd[e];if(!md[e])return e;var t=md[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in gd)return hd[e]=t[n];return e}var ef=_d(`animationend`),tf=_d(`animationiteration`),nf=_d(`animationstart`),rf=_d(`transitionend`),af=new Map,of=`abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);function sf(e,t){af.set(e,t),o(t,[e])}for(var cf=0;cf<of.length;cf++){var lf=of[cf];sf(lf.toLowerCase(),`on`+(lf[0].toUpperCase()+lf.slice(1)))}sf(ef,`onAnimationEnd`),sf(tf,`onAnimationIteration`),sf(nf,`onAnimationStart`),sf(`dblclick`,`onDoubleClick`),sf(`focusin`,`onFocus`),sf(`focusout`,`onBlur`),sf(rf,`onTransitionEnd`),s(`onMouseEnter`,[`mouseout`,`mouseover`]),s(`onMouseLeave`,[`mouseout`,`mouseover`]),s(`onPointerEnter`,[`pointerout`,`pointerover`]),s(`onPointerLeave`,[`pointerout`,`pointerover`]),o(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),o(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),o(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),o(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),o(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),o(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var uf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),df=new Set(`cancel close invalid load scroll toggle`.split(` `).concat(uf));function ff(e,t,n){var r=e.type||`unknown-event`;e.currentTarget=n,mr(r,t,void 0,e),e.currentTarget=null}function pf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;ff(i,s,l),a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;ff(i,s,l),a=c}}}if(ur)throw e=dr,ur=!1,dr=null,e}function P(e,t){var n=t[sm];n===void 0&&(n=t[sm]=new Set);var r=e+`__bubble`;n.has(r)||(_f(t,e,2,!1),n.add(r))}function mf(e,t,n){var r=0;t&&(r|=4),_f(n,e,r,t)}var hf=`_reactListening`+Math.random().toString(36).slice(2);function gf(e){if(!e[hf]){e[hf]=!0,i.forEach(function(t){t!==`selectionchange`&&(df.has(t)||mf(t,!1,e),mf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[hf]||(t[hf]=!0,mf(`selectionchange`,!1,t))}}function _f(e,t,n,r){switch(cs(t)){case 1:var i=rs;break;case 4:i=is;break;default:i=as}n=i.bind(null,t,n,e),i=void 0,!ar||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function ep(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&((c=o.stateNode.containerInfo)===i||c.nodeType===8&&c.parentNode===i))return;o=o.return}for(;s!==null;){if((o=um(s))===null)return;if((c=o.tag)===5||c===6){r=a=o;continue e}s=s.parentNode}}r=r.return}rr(function(){var r=a,i=fn(n),o=[];e:{var s=af.get(e);if(s!==void 0){var c=ec,l=e;switch(e){case`keypress`:if(ps(n)===0)break e;case`keydown`:case`keyup`:c=el;break;case`focusin`:l=`focus`,c=lc;break;case`focusout`:l=`blur`,c=lc;break;case`beforeblur`:case`afterblur`:c=lc;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=sc;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=cc;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=nl;break;case ef:case tf:case nf:c=uc;break;case rf:c=rl;break;case`scroll`:c=nc;break;case`wheel`:c=il;break;case`copy`:case`cut`:case`paste`:c=dc;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=tl}var u=!!(t&4),d=!u&&e===`scroll`,f=u?s===null?null:s+`Capture`:s;u=[];for(var p=r,m;p!==null;){m=p;var h=m.stateNode;if(m.tag===5&&h!==null&&(m=h,f!==null&&(h=ir(p,f))!=null&&u.push(tp(p,h,m))),d)break;p=p.return}0<u.length&&(s=new c(s,l,null,n,i),o.push({event:s,listeners:u}))}}if(!(t&7)){e:{if(s=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,s&&n!==dn&&(l=n.relatedTarget||n.fromElement)&&(um(l)||l[om]))break e;if((c||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?um(l):null)!==null&&(d=hr(l),l!==d||l.tag!==5&&l.tag!==6)&&(l=null)):(c=null,l=r),c!==l)){if(u=sc,h=`onMouseLeave`,f=`onMouseEnter`,p=`mouse`,(e===`pointerout`||e===`pointerover`)&&(u=tl,h=`onPointerLeave`,f=`onPointerEnter`,p=`pointer`),d=c==null?s:fm(c),m=l==null?s:fm(l),s=new u(h,p+`leave`,c,n,i),s.target=d,s.relatedTarget=m,h=null,um(i)===r&&(u=new u(f,p+`enter`,l,n,i),u.target=m,u.relatedTarget=d,h=u),d=h,c&&l)t:{for(u=c,f=l,p=0,m=u;m;m=rp(m))p++;for(m=0,h=f;h;h=rp(h))m++;for(;0<p-m;)u=rp(u),p--;for(;0<m-p;)f=rp(f),m--;for(;p--;){if(u===f||f!==null&&u===f.alternate)break t;u=rp(u),f=rp(f)}u=null}else u=null;c!==null&&ip(o,s,c,u,!1),l!==null&&d!==null&&ip(o,d,l,u,!0)}}e:{if(s=r?fm(r):window,(c=s.nodeName&&s.nodeName.toLowerCase())===`select`||c===`input`&&s.type===`file`)var g=ou;else if(eu(s)){if(su)g=gu;else{g=mu;var _=pu}}else(c=s.nodeName)&&c.toLowerCase()===`input`&&(s.type===`checkbox`||s.type===`radio`)&&(g=hu);if(g&&=g(e,r)){tu(o,g,n,i);break e}_&&_(e,s,r),e===`focusout`&&(_=s._wrapperState)&&_.controlled&&s.type===`number`&&lt(s,`number`,s.value)}switch(_=r?fm(r):window,e){case`focusin`:(eu(_)||_.contentEditable===`true`)&&(cd=_,ld=r,ud=null);break;case`focusout`:ud=ld=cd=null;break;case`mousedown`:dd=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:dd=!1,fd(o,n,i);break;case`selectionchange`:if(sd)break;case`keydown`:case`keyup`:fd(o,n,i)}var v;if(ol)e:{switch(e){case`compositionstart`:var y=`onCompositionStart`;break e;case`compositionend`:y=`onCompositionEnd`;break e;case`compositionupdate`:y=`onCompositionUpdate`;break e}y=void 0}else ml?fl(e,n)&&(y=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(y=`onCompositionStart`);y&&(ll&&n.locale!==`ko`&&(ml||y!==`onCompositionStart`?y===`onCompositionEnd`&&ml&&(v=fs()):(ls=i,us=`value`in ls?ls.value:ls.textContent,ml=!0)),_=np(r,y),0<_.length&&(y=new fc(y,e,null,n,i),o.push({event:y,listeners:_}),(v||(v=pl(n))!==null)&&(y.data=v))),(v=cl?hl(e,n):gl(e,n))&&(r=np(r,`onBeforeInput`),0<r.length&&(i=new fc(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:i,listeners:r}),i.data=v))}pf(o,t)})}function tp(e,t,n){return{instance:e,listener:t,currentTarget:n}}function np(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,(a=ir(e,n))!=null&&r.unshift(tp(e,a,i)),(a=ir(e,t))!=null&&r.push(tp(e,a,i))),e=e.return}return r}function rp(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ip(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(c!==null&&c===r)break;s.tag===5&&l!==null&&(s=l,i?(c=ir(n,a))!=null&&o.unshift(tp(n,c,s)):i||(c=ir(n,a))!=null&&o.push(tp(n,c,s))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var ap=/\r\n?/g,op=/\u0000|\uFFFD/g;function sp(e){return(typeof e==`string`?e:``+e).replace(ap,`
`).replace(op,``)}function cp(e,t,n){if(t=sp(t),sp(e)!==t&&n)throw Error(r(425))}function lp(){}var up=null,dp=null;function fp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var pp=typeof setTimeout==`function`?setTimeout:void 0,mp=typeof clearTimeout==`function`?clearTimeout:void 0,hp=typeof Promise==`function`?Promise:void 0,gp=typeof queueMicrotask==`function`?queueMicrotask:hp===void 0?pp:function(e){return hp.resolve(null).then(e).catch(_p)};function _p(e){setTimeout(function(){throw e})}function em(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`){if(r===0){e.removeChild(i),es(t);return}r--}else n!==`$`&&n!==`$?`&&n!==`$!`||r++}n=i}while(n);es(t)}function tm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`)break;if(t===`/$`)return null}}return e}function nm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`){if(t===0)return e;t--}else n===`/$`&&t++}e=e.previousSibling}return null}var rm=Math.random().toString(36).slice(2),im=`__reactFiber$`+rm,am=`__reactProps$`+rm,om=`__reactContainer$`+rm,sm=`__reactEvents$`+rm,cm=`__reactListeners$`+rm,lm=`__reactHandles$`+rm;function um(e){var t=e[im];if(t)return t;for(var n=e.parentNode;n;){if(t=n[om]||n[im]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=nm(e);e!==null;){if(n=e[im])return n;e=nm(e)}return t}e=n,n=e.parentNode}return null}function dm(e){return!(e=e[im]||e[om])||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function fm(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(r(33))}function pm(e){return e[am]||null}var mm=[],hm=-1;function gm(e){return{current:e}}function F(e){0>hm||(e.current=mm[hm],mm[hm]=null,hm--)}function I(e,t){hm++,mm[hm]=e.current,e.current=t}var _m={},L=gm(_m),eh=gm(!1),th=_m;function nh(e,t){var n=e.type.contextTypes;if(!n)return _m;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in n)i[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function rh(e){return(e=e.childContextTypes)!=null}function ih(){F(eh),F(L)}function ah(e,t,n){if(L.current!==_m)throw Error(r(168));I(L,t),I(eh,n)}function oh(e,t,n){var i=e.stateNode;if(t=t.childContextTypes,typeof i.getChildContext!=`function`)return n;for(var a in i=i.getChildContext())if(!(a in t))throw Error(r(108,he(e)||`Unknown`,a));return O({},n,i)}function sh(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||_m,th=L.current,I(L,e),I(eh,eh.current),!0}function ch(e,t,n){var i=e.stateNode;if(!i)throw Error(r(169));n?(e=oh(e,t,th),i.__reactInternalMemoizedMergedChildContext=e,F(eh),F(L),I(L,e)):F(eh),I(eh,n)}var lh=null,uh=!1,dh=!1;function fh(e){lh===null?lh=[e]:lh.push(e)}function ph(){if(!dh&&lh!==null){dh=!0;var e=0,t=N;try{var n=lh;for(N=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}lh=null,uh=!1}catch(t){throw lh!==null&&(lh=lh.slice(e+1)),ri(ci,ph),t}finally{N=t,dh=!1}}return null}var mh=[],hh=0,gh=null,_h=0,eg=[],tg=0,ng=null,rg=1,ig=``;function ag(e,t){mh[hh++]=_h,mh[hh++]=gh,gh=e,_h=t}function og(e,t,n){eg[tg++]=rg,eg[tg++]=ig,eg[tg++]=ng,ng=e;var r=rg;e=ig;var i=32-hi(r)-1;r&=~(1<<i),n+=1;var a=32-hi(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,rg=1<<32-hi(t)+i|n<<i|r,ig=a+e}else rg=1<<a|n<<i|r,ig=e}function sg(e){e.return!==null&&(ag(e,1),og(e,1,0))}function cg(e){for(;e===gh;)gh=mh[--hh],mh[hh]=null,_h=mh[--hh],mh[hh]=null;for(;e===ng;)ng=eg[--tg],eg[tg]=null,ig=eg[--tg],eg[tg]=null,rg=eg[--tg],eg[tg]=null}var lg=null,ug=null,R=!1,dg=null;function fg(e,t){var n=o5(5,null,null,0);n.elementType=`DELETED`,n.stateNode=t,n.return=e,(t=e.deletions)===null?(e.deletions=[n],e.flags|=16):t.push(n)}function pg(e,t){switch(e.tag){case 5:var n=e.type;return(t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t)!==null&&(e.stateNode=t,lg=e,ug=tm(t.firstChild),!0);case 6:return(t=e.pendingProps===``||t.nodeType!==3?null:t)!==null&&(e.stateNode=t,lg=e,ug=null,!0);case 13:return(t=t.nodeType===8?t:null)!==null&&(n=ng===null?null:{id:rg,overflow:ig},e.memoizedState={dehydrated:t,treeContext:n,retryLane:0x40000000},n=o5(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,lg=e,ug=null,!0);default:return!1}}function mg(e){return!!(e.mode&1)&&!(e.flags&128)}function hg(e){if(R){var t=ug;if(t){var n=t;if(!pg(e,t)){if(mg(e))throw Error(r(418));t=tm(n.nextSibling);var i=lg;t&&pg(e,t)?fg(i,n):(e.flags=e.flags&-4097|2,R=!1,lg=e)}}else{if(mg(e))throw Error(r(418));e.flags=e.flags&-4097|2,R=!1,lg=e}}}function gg(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;lg=e}function _g(e){if(e!==lg)return!1;if(!R)return gg(e),R=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!==`head`&&t!==`body`&&!fp(e.type,e.memoizedProps)),t&&=ug){if(mg(e))throw e_(),Error(r(418));for(;t;)fg(e,t),t=tm(t.nextSibling)}if(gg(e),e.tag===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(r(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`){if(t===0){ug=tm(e.nextSibling);break e}t--}else n!==`$`&&n!==`$!`&&n!==`$?`||t++}e=e.nextSibling}ug=null}}else ug=lg?tm(e.stateNode.nextSibling):null;return!0}function e_(){for(var e=ug;e;)e=tm(e.nextSibling)}function t_(){ug=lg=null,R=!1}function n_(e){dg===null?dg=[e]:dg.push(e)}var r_=C.ReactCurrentBatchConfig;function i_(e,t,n){if((e=n.ref)!==null&&typeof e!=`function`&&typeof e!=`object`){if(n._owner){if(n=n._owner){if(n.tag!==1)throw Error(r(309));var i=n.stateNode}if(!i)throw Error(r(147,e));var a=i,o=``+e;return t!==null&&t.ref!==null&&typeof t.ref==`function`&&t.ref._stringRef===o?t.ref:(t=function(e){var t=a.refs;e===null?delete t[o]:t[o]=e},t._stringRef=o,t)}if(typeof e!=`string`)throw Error(r(284));if(!n._owner)throw Error(r(290,e))}return e}function a_(e,t){throw e=Object.prototype.toString.call(t),Error(r(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e))}function o_(e){return(0,e._init)(e._payload)}function s_(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function i(e,t){for(e=new Map;t!==null;)t.key===null?e.set(t.index,t):e.set(t.key,t),t=t.sibling;return e}function a(e,t){return e=l5(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null||(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=2),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=p5(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ne?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ce&&o_(i)===t.type)?(r=a(t,n.props),r.ref=i_(e,t,n),r.return=e,r):(r=u5(n.type,n.key,n.props,null,e.mode,r),r.ref=i_(e,t,n),r.return=e,r)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=m5(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=d5(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`)return t=p5(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ee:return n=u5(t.type,t.key,t.props,null,e.mode,n),n.ref=i_(e,null,t),n.return=e,n;case te:return t=m5(t,e.mode,n),t.return=e,t;case ce:return f(e,(0,t._init)(t._payload),n)}if(ut(t)||ue(t))return t=d5(t,e.mode,n,null),t.return=e,t;a_(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ee:return n.key===i?l(e,t,n,r):null;case te:return n.key===i?u(e,t,n,r):null;case ce:return i=n._init,p(e,t,i(n._payload),r)}if(ut(n)||ue(n))return i===null?d(e,t,n,r,null):null;a_(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ee:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case te:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ce:var a=r._init;return m(e,t,n,a(r._payload),i)}if(ut(r)||ue(r))return e=e.get(n)||null,d(t,e,r,i,null);a_(t,r)}return null}function h(r,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(r,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(r,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(r,d),R&&ag(r,h),l;if(d===null){for(;h<s.length;h++)(d=f(r,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return R&&ag(r,h),l}for(d=i(r,d);h<s.length;h++)(g=m(d,r,h,s[h],c))!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(r,e)}),R&&ag(r,h),l}function g(a,s,c,l){var u=ue(c);if(typeof u!=`function`)throw Error(r(150));if((c=u.call(c))==null)throw Error(r(151));for(var d=u=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),R&&ag(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return R&&ag(a,g),u}for(h=i(a,h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),R&&ag(a,g),u}function _(e,r,i,o){if(typeof i==`object`&&i&&i.type===ne&&i.key===null&&(i=i.props.children),typeof i==`object`&&i){switch(i.$$typeof){case ee:e:{for(var c=i.key,l=r;l!==null;){if(l.key===c){if((c=i.type)===ne){if(l.tag===7){n(e,l.sibling),r=a(l,i.props.children),r.return=e,e=r;break e}}else if(l.elementType===c||typeof c==`object`&&c&&c.$$typeof===ce&&o_(c)===l.type){n(e,l.sibling),r=a(l,i.props),r.ref=i_(e,l,i),r.return=e,e=r;break e}n(e,l);break}t(e,l),l=l.sibling}i.type===ne?(r=d5(i.props.children,e.mode,o,i.key),r.return=e,e=r):(o=u5(i.type,i.key,i.props,null,e.mode,o),o.ref=i_(e,r,i),o.return=e,e=o)}return s(e);case te:e:{for(l=i.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===i.containerInfo&&r.stateNode.implementation===i.implementation){n(e,r.sibling),r=a(r,i.children||[]),r.return=e,e=r;break e}n(e,r);break}t(e,r),r=r.sibling}r=m5(i,e.mode,o),r.return=e,e=r}return s(e);case ce:return l=i._init,_(e,r,l(i._payload),o)}if(ut(i))return h(e,r,i,o);if(ue(i))return g(e,r,i,o);a_(e,i)}return typeof i==`string`&&i!==``||typeof i==`number`?(i=``+i,r!==null&&r.tag===6?(n(e,r.sibling),r=a(r,i),r.return=e,e=r):(n(e,r),r=p5(i,e.mode,o),r.return=e,e=r),s(e)):n(e,r)}return _}var c_=s_(!0),l_=s_(!1),u_=gm(null),d_=null,f_=null,p_=null;function m_(){p_=f_=d_=null}function h_(e){var t=u_.current;F(u_),e._currentValue=t}function g_(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function __(e,t){d_=e,p_=f_=null,(e=e.dependencies)!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(t4=!0),e.firstContext=null)}function e1(e){var t=e._currentValue;if(p_!==e){if(e={context:e,memoizedValue:t,next:null},f_===null){if(d_===null)throw Error(r(308));f_=e,d_.dependencies={lanes:0,firstContext:e}}else f_=f_.next=e}return t}var t1=null;function n1(e){t1===null?t1=[e]:t1.push(e)}function r1(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,n1(t)):(n.next=i.next,i.next=n),t.interleaved=n,i1(e,r)}function i1(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,(n=e.alternate)!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var a1=!1;function o1(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function s1(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function c1(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function l1(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,i1(e,n)}return(i=r.interleaved)===null?(t.next=t,n1(r)):(t.next=i.next,i.next=t),r.interleaved=t,i1(e,n)}function u1(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194240)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,da(e,n)}}function d1(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function f1(e,t,n,r){var i=e.updateQueue;a1=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane,p=s.eventTime;if((r&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var m=e,h=s;switch(f=t,p=n,h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(p,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(p,d,f):m)==null)break e;d=O({},d,f);break e;case 2:a1=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,(f=i.effects)===null?i.effects=[s]:f.push(s))}else p={eventTime:p,lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;f=s,s=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(1);if(u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,(t=i.shared.interleaved)!==null){i=t;do o|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);lb|=o,e.lanes=o,e.memoizedState=d}}function p1(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var i=e[t],a=i.callback;if(a!==null){if(i.callback=null,i=n,typeof a!=`function`)throw Error(r(191,a));a.call(i)}}}var m1={},h1=gm(m1),g1=gm(m1),_1=gm(m1);function e0(e){if(e===m1)throw Error(r(174));return e}function t0(e,t){switch(I(_1,t),I(g1,e),I(h1,m1),e=t.nodeType){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:_t(null,``);break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=_t(t,e)}F(h1),I(h1,t)}function n0(){F(h1),F(g1),F(_1)}function r0(e){e0(_1.current);var t=e0(h1.current),n=_t(t,e.type);t!==n&&(I(g1,e),I(h1,n))}function i0(e){g1.current===e&&(F(h1),F(g1))}var z=gm(0);function a0(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||n.data===`$?`||n.data===`$!`))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var o0=[];function s0(){for(var e=0;e<o0.length;e++)o0[e]._workInProgressVersionPrimary=null;o0.length=0}var c0=C.ReactCurrentDispatcher,l0=C.ReactCurrentBatchConfig,u0=0,B=null,V=null,H=null,d0=!1,f0=!1,p0=0,m0=0;function U(){throw Error(r(321))}function h0(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!_u(e[n],t[n]))return!1;return!0}function g0(e,t,n,i,a,o){if(u0=o,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,c0.current=e===null||e.memoizedState===null?_y:e2,e=n(i,a),f0){o=0;do{if(f0=!1,p0=0,25<=o)throw Error(r(301));o+=1,H=V=null,t.updateQueue=null,c0.current=t2,e=n(i,a)}while(f0)}if(c0.current=gy,t=V!==null&&V.next!==null,u0=0,H=V=B=null,d0=!1,t)throw Error(r(300));return e}function _0(){var e=p0!==0;return p0=0,e}function ev(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return H===null?B.memoizedState=H=e:H=H.next=e,H}function tv(){if(V===null){var e=B.alternate;e=e===null?null:e.memoizedState}else e=V.next;var t=H===null?B.memoizedState:H.next;if(t!==null)H=t,V=e;else{if(e===null)throw Error(r(310));V=e,e={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},H===null?B.memoizedState=H=e:H=H.next=e}return H}function nv(e,t){return typeof t==`function`?t(e):t}function rv(e){var t=tv(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var i=V,a=i.baseQueue,o=n.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}i.baseQueue=a=o,n.pending=null}if(a!==null){o=a.next,i=i.baseState;var c=s=null,l=null,u=o;do{var d=u.lane;if((u0&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:e(i,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(c=l=f,s=i):l=l.next=f,B.lanes|=d,lb|=d}u=u.next}while(u!==null&&u!==o);l===null?s=i:l.next=c,_u(i,t.memoizedState)||(t4=!0),t.memoizedState=i,t.baseState=s,t.baseQueue=l,n.lastRenderedState=i}if((e=n.interleaved)!==null){a=e;do o=a.lane,B.lanes|=o,lb|=o,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function iv(e){var t=tv(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);_u(o,t.memoizedState)||(t4=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,i]}function av(){}function ov(e,t){var n=B,i=tv(),a=t(),o=!_u(i.memoizedState,a);if(o&&(i.memoizedState=a,t4=!0),i=i.queue,ey(lv.bind(null,n,i,e),[e]),i.getSnapshot!==t||o||H!==null&&H.memoizedState.tag&1){if(n.flags|=2048,pv(9,cv.bind(null,n,i,a,t),void 0,null),Y===null)throw Error(r(349));u0&30||sv(n,t,a)}return a}function sv(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=B.updateQueue)===null?(t={lastEffect:null,stores:null},B.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function cv(e,t,n,r){t.value=n,t.getSnapshot=r,uv(t)&&dv(e)}function lv(e,t,n){return n(function(){uv(t)&&dv(e)})}function uv(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!_u(e,n)}catch{return!0}}function dv(e){var t=i1(e,1);t!==null&&d8(t,e,1,-1)}function fv(e){var t=ev();return typeof e==`function`&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:nv,lastRenderedState:e},t.queue=e,e=e.dispatch=fy.bind(null,B,e),[t.memoizedState,e]}function pv(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},(t=B.updateQueue)===null?(t={lastEffect:null,stores:null},B.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function mv(){return tv().memoizedState}function hv(e,t,n,r){var i=ev();B.flags|=e,i.memoizedState=pv(1|t,n,void 0,r===void 0?null:r)}function gv(e,t,n,r){var i=tv();r=r===void 0?null:r;var a=void 0;if(V!==null){var o=V.memoizedState;if(a=o.destroy,r!==null&&h0(r,o.deps)){i.memoizedState=pv(t,n,a,r);return}}B.flags|=e,i.memoizedState=pv(1|t,n,a,r)}function _v(e,t){return hv(8390656,8,e,t)}function ey(e,t){return gv(2048,8,e,t)}function ty(e,t){return gv(4,2,e,t)}function ny(e,t){return gv(4,4,e,t)}function ry(e,t){if(typeof t==`function`)return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function iy(e,t,n){return n=n==null?null:n.concat([e]),gv(4,4,ry.bind(null,t,e),n)}function ay(){}function oy(e,t){var n=tv();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&h0(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function sy(e,t){var n=tv();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&h0(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function cy(e,t,n){return u0&21?(_u(n,t)||(n=sa(),B.lanes|=n,lb|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,t4=!0),e.memoizedState=n)}function ly(e,t){var n=N;N=n!==0&&4>n?n:4,e(!0);var r=l0.transition;l0.transition={};try{e(!1),t()}finally{N=n,l0.transition=r}}function uy(){return tv().memoizedState}function dy(e,t,n){var r=u8(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},py(e))my(t,n);else if((n=r1(e,t,n,r))!==null){var i=l8();d8(n,e,r,i),hy(n,t,r)}}function fy(e,t,n){var r=u8(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(py(e))my(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,_u(s,o)){var c=t.interleaved;c===null?(i.next=i,n1(t)):(i.next=c.next,c.next=i),t.interleaved=i;return}}catch{}(n=r1(e,t,i,r))!==null&&(i=l8(),d8(n,e,r,i),hy(n,t,r))}}function py(e){var t=e.alternate;return e===B||t!==null&&t===B}function my(e,t){f0=d0=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hy(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,da(e,n)}}var gy={readContext:e1,useCallback:U,useContext:U,useEffect:U,useImperativeHandle:U,useInsertionEffect:U,useLayoutEffect:U,useMemo:U,useReducer:U,useRef:U,useState:U,useDebugValue:U,useDeferredValue:U,useTransition:U,useMutableSource:U,useSyncExternalStore:U,useId:U,unstable_isNewReconciler:!1},_y={readContext:e1,useCallback:function(e,t){return ev().memoizedState=[e,t===void 0?null:t],e},useContext:e1,useEffect:_v,useImperativeHandle:function(e,t,n){return n=n==null?null:n.concat([e]),hv(4194308,4,ry.bind(null,t,e),n)},useLayoutEffect:function(e,t){return hv(4194308,4,e,t)},useInsertionEffect:function(e,t){return hv(4,2,e,t)},useMemo:function(e,t){var n=ev();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=ev();return t=n===void 0?t:n(t),r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=dy.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=ev();return e={current:e},t.memoizedState=e},useState:fv,useDebugValue:ay,useDeferredValue:function(e){return ev().memoizedState=e},useTransition:function(){var e=fv(!1),t=e[0];return e=ly.bind(null,e[1]),ev().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var i=B,a=ev();if(R){if(n===void 0)throw Error(r(407));n=n()}else{if(n=t(),Y===null)throw Error(r(349));u0&30||sv(i,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,_v(lv.bind(null,i,o,e),[e]),i.flags|=2048,pv(9,cv.bind(null,i,o,n,t),void 0,null),n},useId:function(){var e=ev(),t=Y.identifierPrefix;if(R){var n=ig,r=rg;n=(r&~(1<<32-hi(r)-1)).toString(32)+n,t=`:`+t+`R`+n,n=p0++,0<n&&(t+=`H`+n.toString(32)),t+=`:`}else n=m0++,t=`:`+t+`r`+n.toString(32)+`:`;return e.memoizedState=t},unstable_isNewReconciler:!1},e2={readContext:e1,useCallback:oy,useContext:e1,useEffect:ey,useImperativeHandle:iy,useInsertionEffect:ty,useLayoutEffect:ny,useMemo:sy,useReducer:rv,useRef:mv,useState:function(){return rv(nv)},useDebugValue:ay,useDeferredValue:function(e){return cy(tv(),V.memoizedState,e)},useTransition:function(){return[rv(nv)[0],tv().memoizedState]},useMutableSource:av,useSyncExternalStore:ov,useId:uy,unstable_isNewReconciler:!1},t2={readContext:e1,useCallback:oy,useContext:e1,useEffect:ey,useImperativeHandle:iy,useInsertionEffect:ty,useLayoutEffect:ny,useMemo:sy,useReducer:iv,useRef:mv,useState:function(){return iv(nv)},useDebugValue:ay,useDeferredValue:function(e){var t=tv();return V===null?t.memoizedState=e:cy(t,V.memoizedState,e)},useTransition:function(){return[iv(nv)[0],tv().memoizedState]},useMutableSource:av,useSyncExternalStore:ov,useId:uy,unstable_isNewReconciler:!1};function n2(e,t){if(e&&e.defaultProps){for(var n in t=O({},t),e=e.defaultProps)t[n]===void 0&&(t[n]=e[n]);return t}return t}function r2(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:O({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var i2={isMounted:function(e){return(e=e._reactInternals)?hr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=l8(),i=u8(e),a=c1(r,i);a.payload=t,n!=null&&(a.callback=n),(t=l1(e,a,i))!==null&&(d8(t,e,i,r),u1(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=l8(),i=u8(e),a=c1(r,i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),(t=l1(e,a,i))!==null&&(d8(t,e,i,r),u1(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=l8(),r=u8(e),i=c1(n,r);i.tag=2,t!=null&&(i.callback=t),(t=l1(e,i,r))!==null&&(d8(t,e,r,n),u1(t,e,r))}};function a2(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!ed(n,r)||!ed(i,a):!0}function o2(e,t,n){var r=!1,i=_m,a=t.contextType;return typeof a==`object`&&a?a=e1(a):(i=rh(t)?th:L.current,r=t.contextTypes,a=(r=r!=null)?nh(e,i):_m),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=i2,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function s2(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&i2.enqueueReplaceState(t,t.state,null)}function c2(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},o1(e);var a=t.contextType;typeof a==`object`&&a?i.context=e1(a):(a=rh(t)?th:L.current,i.context=nh(e,a)),i.state=e.memoizedState,typeof(a=t.getDerivedStateFromProps)==`function`&&(r2(e,t,a,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps==`function`||typeof i.getSnapshotBeforeUpdate==`function`||typeof i.UNSAFE_componentWillMount!=`function`&&typeof i.componentWillMount!=`function`||(t=i.state,typeof i.componentWillMount==`function`&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==`function`&&i.UNSAFE_componentWillMount(),t!==i.state&&i2.enqueueReplaceState(i,i.state,null),f1(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount==`function`&&(e.flags|=4194308)}function l2(e,t){try{var n=``,r=t;do n+=pe(r),r=r.return;while(r);var i=n}catch(e){i=`
Error generating stack: `+e.message+`
`+e.stack}return{value:e,source:t,stack:i,digest:null}}function u2(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function d2(e,t){try{console.error(t.value)}catch(e){setTimeout(function(){throw e})}}var f2=typeof WeakMap==`function`?WeakMap:Map;function p2(e,t,n){n=c1(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){_b||(_b=!0,e8=r),d2(e,t)},n}function m2(e,t,n){n=c1(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r==`function`){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){d2(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch==`function`&&(n.callback=function(){d2(e,t),typeof r!=`function`&&(t8===null?t8=new Set([this]):t8.add(this));var n=t.stack;this.componentDidCatch(t.value,{componentStack:n===null?``:n})}),n}function h2(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new f2;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=_x.bind(null,e,t,n),t.then(e,e))}function g2(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t===null||t.dehydrated!==null),t)return e;e=e.return}while(e!==null);return null}function _2(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=c1(-1,1),t.tag=2,l1(n,t,1))),n.lanes|=1),e)}var e4=C.ReactCurrentOwner,t4=!1;function n4(e,t,n,r){t.child=e===null?l_(t,null,n,r):c_(t,e.child,n,r)}function r4(e,t,n,r,i){n=n.render;var a=t.ref;return __(t,i),r=g0(e,t,n,r,a,i),n=_0(),e!==null&&!t4?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,a3(e,t,i)):(R&&n&&sg(t),t.flags|=1,n4(e,t,r,i),t.child)}function i4(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!s5(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,a4(e,t,a,r,i)):(e=u5(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&i)===0){var o=a.memoizedProps;if(n=n.compare,n=n===null?ed:n,n(o,r)&&e.ref===t.ref)return a3(e,t,i)}return t.flags|=1,e=l5(a,r),e.ref=t.ref,e.return=t,t.child=e}function a4(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(ed(a,r)&&e.ref===t.ref){if(t4=!1,t.pendingProps=r=a,(e.lanes&i)!==0)e.flags&131072&&(t4=!0);else return t.lanes=e.lanes,a3(e,t,i)}}return c4(e,t,n,r,i)}function o4(e,t,n){var r=t.pendingProps,i=r.children,a=e===null?null:e.memoizedState;if(r.mode===`hidden`){if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},I(sb,ob),ob|=n;else{if(!(n&0x40000000))return e=a===null?n:a.baseLanes|n,t.lanes=t.childLanes=0x40000000,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,I(sb,ob),ob|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a===null?n:a.baseLanes,I(sb,ob),ob|=r}}else a===null?r=n:(r=a.baseLanes|n,t.memoizedState=null),I(sb,ob),ob|=r;return n4(e,t,i,n),t.child}function s4(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function c4(e,t,n,r,i){var a=rh(n)?th:L.current;return a=nh(t,a),__(t,i),n=g0(e,t,n,r,a,i),r=_0(),e!==null&&!t4?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,a3(e,t,i)):(R&&r&&sg(t),t.flags|=1,n4(e,t,n,i),t.child)}function l4(e,t,n,r,i){if(rh(n)){var a=!0;sh(t)}else a=!1;if(__(t,i),t.stateNode===null)i3(e,t),o2(t,n,r),c2(t,n,r,i),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var c=o.context,l=n.contextType;typeof l==`object`&&l?l=e1(l):(l=rh(n)?th:L.current,l=nh(t,l));var u=n.getDerivedStateFromProps,d=typeof u==`function`||typeof o.getSnapshotBeforeUpdate==`function`;d||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==r||c!==l)&&s2(t,o,r,l),a1=!1;var f=t.memoizedState;o.state=f,f1(t,r,o,i),c=t.memoizedState,s!==r||f!==c||eh.current||a1?(typeof u==`function`&&(r2(t,n,u,r),c=t.memoizedState),(s=a1||a2(t,n,s,r,f,c,l))?(d||typeof o.UNSAFE_componentWillMount!=`function`&&typeof o.componentWillMount!=`function`||(typeof o.componentWillMount==`function`&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount==`function`&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount==`function`&&(t.flags|=4194308)):(typeof o.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),o.props=r,o.state=c,o.context=l,r=s):(typeof o.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,s1(e,t),s=t.memoizedProps,l=t.type===t.elementType?s:n2(t.type,s),o.props=l,d=t.pendingProps,f=o.context,typeof(c=n.contextType)==`object`&&c?c=e1(c):(c=rh(n)?th:L.current,c=nh(t,c));var p=n.getDerivedStateFromProps;(u=typeof p==`function`||typeof o.getSnapshotBeforeUpdate==`function`)||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==d||f!==c)&&s2(t,o,r,c),a1=!1,f=t.memoizedState,o.state=f,f1(t,r,o,i);var m=t.memoizedState;s!==d||f!==m||eh.current||a1?(typeof p==`function`&&(r2(t,n,p,r),m=t.memoizedState),(l=a1||a2(t,n,l,r,f,m,c)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!=`function`&&typeof o.componentWillUpdate!=`function`||(typeof o.componentWillUpdate==`function`&&o.componentWillUpdate(r,m,c),typeof o.UNSAFE_componentWillUpdate==`function`&&o.UNSAFE_componentWillUpdate(r,m,c)),typeof o.componentDidUpdate==`function`&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=m),o.props=r,o.state=m,o.context=c,r=l):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return u4(e,t,n,r,a,i)}function u4(e,t,n,r,i,a){s4(e,t);var o=!!(t.flags&128);if(!r&&!o)return i&&ch(t,n,!1),a3(e,t,a);r=t.stateNode,e4.current=t;var s=o&&typeof n.getDerivedStateFromError!=`function`?null:r.render();return t.flags|=1,e!==null&&o?(t.child=c_(t,e.child,null,a),t.child=c_(t,null,s,a)):n4(e,t,s,a),t.memoizedState=r.state,i&&ch(t,n,!0),t.child}function d4(e){var t=e.stateNode;t.pendingContext?ah(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ah(e,t.context,!1),t0(e,t.containerInfo)}function f4(e,t,n,r,i){return t_(),n_(i),t.flags|=256,n4(e,t,n,r),t.child}var p4={dehydrated:null,treeContext:null,retryLane:0};function m4(e){return{baseLanes:e,cachePool:null,transitions:null}}function h4(e,t,n){var r=t.pendingProps,i=z.current,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(i&2)),s?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),I(z,i&1),e===null)return hg(t),(e=t.memoizedState)!==null&&(e=e.dehydrated)!==null?(t.lanes=t.mode&1?e.data===`$!`?8:0x40000000:1,null):(o=r.children,e=r.fallback,a?(r=t.mode,a=t.child,o={mode:`hidden`,children:o},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=f5(o,r,0,null),e=d5(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=m4(n),t.memoizedState=p4,e):g4(t,o));if((i=e.memoizedState)!==null&&(s=i.dehydrated)!==null)return e3(e,t,o,r,s,i,n);if(a){a=r.fallback,o=t.mode,i=e.child,s=i.sibling;var c={mode:`hidden`,children:r.children};return!(o&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=l5(i,c),r.subtreeFlags=i.subtreeFlags&0xe00000),s===null?(a=d5(a,o,n,null),a.flags|=2):a=l5(s,a),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,o=e.child.memoizedState,o=o===null?m4(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=e.childLanes&~n,t.memoizedState=p4,r}return a=e.child,e=a.sibling,r=l5(a,{mode:`visible`,children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&((n=t.deletions)===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function g4(e,t){return t=f5({mode:`visible`,children:t},e.mode,0,null),t.return=e,e.child=t}function _4(e,t,n,r){return r!==null&&n_(r),c_(t,e.child,null,n),e=g4(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function e3(e,t,n,i,a,o,s){if(n)return t.flags&256?(t.flags&=-257,i=u2(Error(r(422))),_4(e,t,s,i)):t.memoizedState===null?(o=i.fallback,a=t.mode,i=f5({mode:`visible`,children:i.children},a,0,null),o=d5(o,a,s,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,t.mode&1&&c_(t,e.child,null,s),t.child.memoizedState=m4(s),t.memoizedState=p4,o):(t.child=e.child,t.flags|=128,null);if(!(t.mode&1))return _4(e,t,s,null);if(a.data===`$!`){if(i=a.nextSibling&&a.nextSibling.dataset)var c=i.dgst;return i=c,o=Error(r(419)),i=u2(o,i,void 0),_4(e,t,s,i)}if(c=(s&e.childLanes)!==0,t4||c){if((i=Y)!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}(a=(a&(i.suspendedLanes|s))===0?a:0)!==0&&a!==o.retryLane&&(o.retryLane=a,i1(e,a),d8(i,e,a,-1))}return sx(),i=u2(Error(r(421))),_4(e,t,s,i)}return a.data===`$?`?(t.flags|=128,t.child=e.child,t=t5.bind(null,e),a._reactRetry=t,null):(e=o.treeContext,ug=tm(a.nextSibling),lg=t,R=!0,dg=null,e!==null&&(eg[tg++]=rg,eg[tg++]=ig,eg[tg++]=ng,rg=e.id,ig=e.overflow,ng=t),t=g4(t,i.children),t.flags|=4096,t)}function t3(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),g_(e.return,t,n)}function n3(e,t,n,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=i)}function r3(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(n4(e,t,r.children,n),(r=z.current)&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&t3(e,n,t);else if(e.tag===19)t3(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(I(z,r),!(t.mode&1))t.memoizedState=null;else switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)(e=n.alternate)!==null&&a0(e)===null&&(i=n),n=n.sibling;(n=i)===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),n3(t,!1,i,n,a);break;case`backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&a0(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}n3(t,!0,n,null,a);break;case`together`:n3(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function i3(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function a3(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),lb|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,n=l5(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=l5(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function o3(e,t,n){switch(t.tag){case 3:d4(t),t_();break;case 5:r0(t);break;case 1:rh(t.type)&&sh(t);break;case 4:t0(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;I(u_,r._currentValue),r._currentValue=i;break;case 13:if((r=t.memoizedState)!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(I(z,z.current&1),(e=a3(e,t,n))===null?null:e.sibling):h4(e,t,n):(I(z,z.current&1),t.flags|=128,null);I(z,z.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return r3(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),I(z,z.current),r)break;return null;case 22:case 23:return t.lanes=0,o4(e,t,n)}return a3(e,t,n)}var s3=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},c3=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,e0(h1.current);var o=null;switch(n){case`input`:i=it(e,i),r=it(e,r),o=[];break;case`select`:i=O({},i,{value:void 0}),r=O({},r,{value:void 0}),o=[];break;case`textarea`:i=ft(e,i),r=ft(e,r),o=[];break;default:typeof i.onClick!=`function`&&typeof r.onClick==`function`&&(e.onclick=lp)}ln(n,r);var s;for(u in n=null,i)if(!r.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null){if(u===`style`){var c=i[u];for(s in c)c.hasOwnProperty(s)&&(n||={},n[s]=``)}else u!==`dangerouslySetInnerHTML`&&u!==`children`&&u!==`suppressContentEditableWarning`&&u!==`suppressHydrationWarning`&&u!==`autoFocus`&&(a.hasOwnProperty(u)?o||=[]:(o||=[]).push(u,null))}for(u in r){var l=r[u];if(c=i?.[u],r.hasOwnProperty(u)&&l!==c&&(l!=null||c!=null)){if(u===`style`){if(c){for(s in c)!c.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||={},n[s]=``);for(s in l)l.hasOwnProperty(s)&&c[s]!==l[s]&&(n||={},n[s]=l[s])}else n||(o||=[]).push(u,n),n=l}else u===`dangerouslySetInnerHTML`?(l=l?l.__html:void 0,c=c?c.__html:void 0,l!=null&&c!==l&&(o||=[]).push(u,l)):u===`children`?typeof l!=`string`&&typeof l!=`number`||(o||=[]).push(u,``+l):u!==`suppressContentEditableWarning`&&u!==`suppressHydrationWarning`&&(a.hasOwnProperty(u)?(l!=null&&u===`onScroll`&&P(`scroll`,e),o||c===l||(o=[])):(o||=[]).push(u,l))}}n&&(o||=[]).push(`style`,n);var u=o;(t.updateQueue=u)&&(t.flags|=4)}},l3=function(e,t,n,r){n!==r&&(t.flags|=4)};function u3(e,t){if(!R)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function W(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0xe00000,r|=i.flags&0xe00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function d3(e,t,n){var i=t.pendingProps;switch(cg(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return W(t),null;case 1:return rh(t.type)&&ih(),W(t),null;case 3:return i=t.stateNode,n0(),F(eh),F(L),s0(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(_g(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,dg!==null&&(h8(dg),dg=null))),W(t),null;case 5:i0(t);var o=e0(_1.current);if(n=t.type,e!==null&&t.stateNode!=null)c3(e,t,n,i,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!i){if(t.stateNode===null)throw Error(r(166));return W(t),null}if(e=e0(h1.current),_g(t)){i=t.stateNode,n=t.type;var s=t.memoizedProps;switch(i[im]=t,i[am]=s,e=!!(t.mode&1),n){case`dialog`:P(`cancel`,i),P(`close`,i);break;case`iframe`:case`object`:case`embed`:P(`load`,i);break;case`video`:case`audio`:for(o=0;o<uf.length;o++)P(uf[o],i);break;case`source`:P(`error`,i);break;case`img`:case`image`:case`link`:P(`error`,i),P(`load`,i);break;case`details`:P(`toggle`,i);break;case`input`:at(i,s),P(`invalid`,i);break;case`select`:i._wrapperState={wasMultiple:!!s.multiple},P(`invalid`,i);break;case`textarea`:pt(i,s),P(`invalid`,i)}for(var c in ln(n,s),o=null,s)if(s.hasOwnProperty(c)){var l=s[c];c===`children`?typeof l==`string`?i.textContent!==l&&(!0!==s.suppressHydrationWarning&&cp(i.textContent,l,e),o=[`children`,l]):typeof l==`number`&&i.textContent!==``+l&&(!0!==s.suppressHydrationWarning&&cp(i.textContent,l,e),o=[`children`,``+l]):a.hasOwnProperty(c)&&l!=null&&c===`onScroll`&&P(`scroll`,i)}switch(n){case`input`:tt(i),ct(i,s,!0);break;case`textarea`:tt(i),ht(i);break;case`select`:case`option`:break;default:typeof s.onClick==`function`&&(i.onclick=lp)}i=o,t.updateQueue=i,i!==null&&(t.flags|=4)}else{c=o.nodeType===9?o:o.ownerDocument,e===`http://www.w3.org/1999/xhtml`&&(e=gt(n)),e===`http://www.w3.org/1999/xhtml`?n===`script`?(e=c.createElement(`div`),e.innerHTML=`<script><\/script>`,e=e.removeChild(e.firstChild)):typeof i.is==`string`?e=c.createElement(n,{is:i.is}):(e=c.createElement(n),n===`select`&&(c=e,i.multiple?c.multiple=!0:i.size&&(c.size=i.size))):e=c.createElementNS(e,n),e[im]=t,e[am]=i,s3(e,t,!1,!1),t.stateNode=e;e:{switch(c=un(n,i),n){case`dialog`:P(`cancel`,e),P(`close`,e),o=i;break;case`iframe`:case`object`:case`embed`:P(`load`,e),o=i;break;case`video`:case`audio`:for(o=0;o<uf.length;o++)P(uf[o],e);o=i;break;case`source`:P(`error`,e),o=i;break;case`img`:case`image`:case`link`:P(`error`,e),P(`load`,e),o=i;break;case`details`:P(`toggle`,e),o=i;break;case`input`:at(e,i),o=it(e,i),P(`invalid`,e);break;case`option`:o=i;break;case`select`:e._wrapperState={wasMultiple:!!i.multiple},o=O({},i,{value:void 0}),P(`invalid`,e);break;case`textarea`:pt(e,i),o=ft(e,i),P(`invalid`,e);break;default:o=i}for(s in ln(n,o),l=o)if(l.hasOwnProperty(s)){var u=l[s];s===`style`?sn(e,u):s===`dangerouslySetInnerHTML`?(u=u?u.__html:void 0)!=null&&tn(e,u):s===`children`?typeof u==`string`?(n!==`textarea`||u!==``)&&nn(e,u):typeof u==`number`&&nn(e,``+u):s!==`suppressContentEditableWarning`&&s!==`suppressHydrationWarning`&&s!==`autoFocus`&&(a.hasOwnProperty(s)?u!=null&&s===`onScroll`&&P(`scroll`,e):u!=null&&S(e,s,u,c))}switch(n){case`input`:tt(e),ct(e,i,!1);break;case`textarea`:tt(e),ht(e);break;case`option`:i.value!=null&&e.setAttribute(`value`,``+ge(i.value));break;case`select`:e.multiple=!!i.multiple,(s=i.value)==null?i.defaultValue!=null&&dt(e,!!i.multiple,i.defaultValue,!0):dt(e,!!i.multiple,s,!1);break;default:typeof o.onClick==`function`&&(e.onclick=lp)}switch(n){case`button`:case`input`:case`select`:case`textarea`:i=!!i.autoFocus;break e;case`img`:i=!0;break e;default:i=!1}}i&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return W(t),null;case 6:if(e&&t.stateNode!=null)l3(e,t,e.memoizedProps,i);else{if(typeof i!=`string`&&t.stateNode===null)throw Error(r(166));if(n=e0(_1.current),e0(h1.current),_g(t)){if(i=t.stateNode,n=t.memoizedProps,i[im]=t,(s=i.nodeValue!==n)&&(e=lg)!==null)switch(e.tag){case 3:cp(i.nodeValue,n,!!(e.mode&1));break;case 5:!0!==e.memoizedProps.suppressHydrationWarning&&cp(i.nodeValue,n,!!(e.mode&1))}s&&(t.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[im]=t,t.stateNode=i}return W(t),null;case 13:if(F(z),i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(R&&ug!==null&&t.mode&1&&!(t.flags&128))e_(),t_(),t.flags|=98560,s=!1;else if(s=_g(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(r(318));if(s=t.memoizedState,!(s=s===null?null:s.dehydrated))throw Error(r(317));s[im]=t}else t_(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),s=!1}else dg!==null&&(h8(dg),dg=null),s=!0;if(!s)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):((i=i!==null)!=(e!==null&&e.memoizedState!==null)&&i&&(t.child.flags|=8192,t.mode&1&&(e===null||z.current&1?Q===0&&(Q=3):sx())),t.updateQueue!==null&&(t.flags|=4),W(t),null);case 4:return n0(),e===null&&gf(t.stateNode.containerInfo),W(t),null;case 10:return h_(t.type._context),W(t),null;case 17:return rh(t.type)&&ih(),W(t),null;case 19:if(F(z),(s=t.memoizedState)===null)return W(t),null;if(i=!!(t.flags&128),(c=s.rendering)===null){if(i)u3(s,!1);else{if(Q!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((c=a0(e))!==null){for(t.flags|=128,u3(s,!1),(i=c.updateQueue)!==null&&(t.updateQueue=i,t.flags|=4),t.subtreeFlags=0,i=n,n=t.child;n!==null;)s=n,e=i,s.flags&=0xe00002,(c=s.alternate)===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=c.childLanes,s.lanes=c.lanes,s.child=c.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=c.memoizedProps,s.memoizedState=c.memoizedState,s.updateQueue=c.updateQueue,s.type=c.type,e=c.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return I(z,z.current&1|2),t.child}e=e.sibling}s.tail!==null&&M()>hb&&(t.flags|=128,i=!0,u3(s,!1),t.lanes=4194304)}}else{if(!i){if((e=a0(c))!==null){if(t.flags|=128,i=!0,(n=e.updateQueue)!==null&&(t.updateQueue=n,t.flags|=4),u3(s,!0),s.tail===null&&s.tailMode===`hidden`&&!c.alternate&&!R)return W(t),null}else 2*M()-s.renderingStartTime>hb&&n!==0x40000000&&(t.flags|=128,i=!0,u3(s,!1),t.lanes=4194304)}s.isBackwards?(c.sibling=t.child,t.child=c):((n=s.last)===null?t.child=c:n.sibling=c,s.last=c)}return s.tail===null?(W(t),null):(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=M(),t.sibling=null,n=z.current,I(z,i?n&1|2:n&1),t);case 22:case 23:return rx(),i=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(t.flags|=8192),i&&t.mode&1?ob&0x40000000&&(W(t),t.subtreeFlags&6&&(t.flags|=8192)):W(t),null;case 24:case 25:return null}throw Error(r(156,t.tag))}function f3(e,t){switch(cg(t),t.tag){case 1:return rh(t.type)&&ih(),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return n0(),F(eh),F(L),s0(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return i0(t),null;case 13:if(F(z),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));t_()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return F(z),null;case 4:return n0(),null;case 10:return h_(t.type._context),null;case 22:case 23:return rx(),null;default:return null}}var p3=!1,G=!1,m3=typeof WeakSet==`function`?WeakSet:Set,K=null;function h3(e,t){var n=e.ref;if(n!==null){if(typeof n==`function`)try{n(null)}catch(n){$(e,t,n)}else n.current=null}}function g3(e,t,n){try{n()}catch(n){$(e,t,n)}}var _3=!1;function e6(e,t){if(up=ns,e=id(),ad(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===n&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(dp={focusedElem:e,selectionRange:n},ns=!1,K=t;K!==null;)if(t=K,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,K=e;else for(;K!==null;){t=K;try{var h=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(h!==null){var g=h.memoizedProps,_=h.memoizedState,v=t.stateNode;v.__reactInternalSnapshotBeforeUpdate=v.getSnapshotBeforeUpdate(t.elementType===t.type?g:n2(t.type,g),_)}break;case 3:var y=t.stateNode.containerInfo;y.nodeType===1?y.textContent=``:y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(r(163))}}catch(e){$(t,t.return,e)}if((e=t.sibling)!==null){e.return=t.return,K=e;break}K=t.return}return h=_3,_3=!1,h}function t6(e,t,n){var r=t.updateQueue;if((r=r===null?null:r.lastEffect)!==null){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&g3(t,n,a)}i=i.next}while(i!==r)}}function n6(e,t){if(t=t.updateQueue,(t=t===null?null:t.lastEffect)!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function r6(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t==`function`?t(e):t.current=e}}function i6(e){var t=e.alternate;t!==null&&(e.alternate=null,i6(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&(delete t[im],delete t[am],delete t[sm],delete t[cm],delete t[lm]),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function a6(e){return e.tag===5||e.tag===3||e.tag===4}function o6(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||a6(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function s6(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode).insertBefore(e,n):(t=n).appendChild(e),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=lp));else if(r!==4&&(e=e.child)!==null)for(s6(e,t,n),e=e.sibling;e!==null;)s6(e,t,n),e=e.sibling}function c6(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child)!==null)for(c6(e,t,n),e=e.sibling;e!==null;)c6(e,t,n),e=e.sibling}var q=null,l6=!1;function u6(e,t,n){for(n=n.child;n!==null;)d6(e,t,n),n=n.sibling}function d6(e,t,n){if(mi&&typeof mi.onCommitFiberUnmount==`function`)try{mi.onCommitFiberUnmount(pi,n)}catch{}switch(n.tag){case 5:G||h3(n,t);case 6:var r=q,i=l6;q=null,u6(e,t,n),q=r,l6=i,q!==null&&(l6?(e=q,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):q.removeChild(n.stateNode));break;case 18:q!==null&&(l6?(e=q,n=n.stateNode,e.nodeType===8?em(e.parentNode,n):e.nodeType===1&&em(e,n),es(e)):em(q,n.stateNode));break;case 4:r=q,i=l6,q=n.stateNode.containerInfo,l6=!0,u6(e,t,n),q=r,l6=i;break;case 0:case 11:case 14:case 15:if(!G&&(r=n.updateQueue)!==null&&(r=r.lastEffect)!==null){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&g3(n,t,o),i=i.next}while(i!==r)}u6(e,t,n);break;case 1:if(!G&&(h3(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(e){$(n,t,e)}u6(e,t,n);break;case 21:u6(e,t,n);break;case 22:n.mode&1?(G=(r=G)||n.memoizedState!==null,u6(e,t,n),G=r):u6(e,t,n);break;default:u6(e,t,n)}}function f6(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new m3),t.forEach(function(t){var r=n5.bind(null,e,t);n.has(t)||(n.add(t),t.then(r,r))})}}function p6(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];try{var o=e,s=t,c=s;e:for(;c!==null;){switch(c.tag){case 5:q=c.stateNode,l6=!1;break e;case 3:case 4:q=c.stateNode.containerInfo,l6=!0;break e}c=c.return}if(q===null)throw Error(r(160));d6(o,s,a),q=null,l6=!1;var l=a.alternate;l!==null&&(l.return=null),a.return=null}catch(e){$(a,t,e)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)m6(t,e),t=t.sibling}function m6(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(p6(t,e),h6(e),i&4){try{t6(3,e,e.return),n6(3,e)}catch(t){$(e,e.return,t)}try{t6(5,e,e.return)}catch(t){$(e,e.return,t)}}break;case 1:p6(t,e),h6(e),i&512&&n!==null&&h3(n,n.return);break;case 5:if(p6(t,e),h6(e),i&512&&n!==null&&h3(n,n.return),e.flags&32){var a=e.stateNode;try{nn(a,``)}catch(t){$(e,e.return,t)}}if(i&4&&(a=e.stateNode)!=null){var o=e.memoizedProps,s=n===null?o:n.memoizedProps,c=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{c===`input`&&o.type===`radio`&&o.name!=null&&ot(a,o),un(c,s);var u=un(c,o);for(s=0;s<l.length;s+=2){var d=l[s],f=l[s+1];d===`style`?sn(a,f):d===`dangerouslySetInnerHTML`?tn(a,f):d===`children`?nn(a,f):S(a,d,f,u)}switch(c){case`input`:st(a,o);break;case`textarea`:mt(a,o);break;case`select`:var p=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var m=o.value;m==null?p!==!!o.multiple&&(o.defaultValue==null?dt(a,!!o.multiple,o.multiple?[]:``,!1):dt(a,!!o.multiple,o.defaultValue,!0)):dt(a,!!o.multiple,m,!1)}a[am]=o}catch(t){$(e,e.return,t)}}break;case 6:if(p6(t,e),h6(e),i&4){if(e.stateNode===null)throw Error(r(162));a=e.stateNode,o=e.memoizedProps;try{a.nodeValue=o}catch(t){$(e,e.return,t)}}break;case 3:if(p6(t,e),h6(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{es(t.containerInfo)}catch(t){$(e,e.return,t)}break;case 4:p6(t,e),h6(e);break;case 13:p6(t,e),h6(e),(a=e.child).flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(mb=M())),i&4&&f6(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(G=(u=G)||d,p6(t,e),G=u):p6(t,e),h6(e),i&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(K=e,d=e.child;d!==null;){for(f=K=d;K!==null;){switch(p=K,m=p.child,p.tag){case 0:case 11:case 14:case 15:t6(4,p,p.return);break;case 1:h3(p,p.return);var h=p.stateNode;if(typeof h.componentWillUnmount==`function`){i=p,n=p.return;try{t=i,h.props=t.memoizedProps,h.state=t.memoizedState,h.componentWillUnmount()}catch(e){$(i,n,e)}}break;case 5:h3(p,p.return);break;case 22:if(p.memoizedState!==null){eb(f);continue}}m===null?eb(f):(m.return=p,K=m)}d=d.sibling}e:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{a=f.stateNode,u?typeof(o=a.style).setProperty==`function`?o.setProperty(`display`,`none`,`important`):o.display=`none`:(c=f.stateNode,l=f.memoizedProps.style,s=l!=null&&l.hasOwnProperty(`display`)?l.display:null,c.style.display=on(`display`,s))}catch(t){$(e,e.return,t)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?``:f.memoizedProps}catch(t){$(e,e.return,t)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:p6(t,e),h6(e),i&4&&f6(e);break;case 21:break;default:p6(t,e),h6(e)}}function h6(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(a6(n)){var i=n;break e}n=n.return}throw Error(r(160))}switch(i.tag){case 5:var a=i.stateNode;i.flags&32&&(nn(a,``),i.flags&=-33),c6(e,o6(e),a);break;case 3:case 4:var o=i.stateNode.containerInfo;s6(e,o6(e),o);break;default:throw Error(r(161))}}catch(t){$(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function g6(e,t,n){for(var r=!!(e.mode&1);K!==null;){var i=K,a=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||p3;if(!o){var s=i.alternate,c=s!==null&&s.memoizedState!==null||G;s=p3;var l=G;if(p3=o,(G=c)&&!l)for(K=i;K!==null;)o=K,c=o.child,o.tag===22&&o.memoizedState!==null||c===null?tb(i):(c.return=o,K=c);for(;a!==null;)K=a,g6(a,t,n),a=a.sibling;K=i,p3=s,G=l}_6(e,t,n)}else i.subtreeFlags&8772&&a!==null?(a.return=i,K=a):_6(e,t,n)}}function _6(e){for(;K!==null;){var t=K;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:G||n6(5,t);break;case 1:var i=t.stateNode;if(t.flags&4&&!G){if(n===null)i.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:n2(t.type,n.memoizedProps);i.componentDidUpdate(a,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}}var o=t.updateQueue;o!==null&&p1(t,o,i);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:case 1:n=t.child.stateNode}p1(t,s,n)}break;case 5:var c=t.stateNode;if(n===null&&t.flags&4){n=c;var l=t.memoizedProps;switch(t.type){case`button`:case`input`:case`select`:case`textarea`:l.autoFocus&&n.focus();break;case`img`:l.src&&(n.src=l.src)}}break;case 6:case 4:case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&es(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(r(163))}G||t.flags&512&&r6(t)}catch(e){$(t,t.return,e)}}if(t===e){K=null;break}if((n=t.sibling)!==null){n.return=t.return,K=n;break}K=t.return}}function eb(e){for(;K!==null;){var t=K;if(t===e){K=null;break}var n=t.sibling;if(n!==null){n.return=t.return,K=n;break}K=t.return}}function tb(e){for(;K!==null;){var t=K;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{n6(4,t)}catch(e){$(t,n,e)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount==`function`){var i=t.return;try{r.componentDidMount()}catch(e){$(t,i,e)}}var a=t.return;try{r6(t)}catch(e){$(t,a,e)}break;case 5:var o=t.return;try{r6(t)}catch(e){$(t,o,e)}}}catch(e){$(t,t.return,e)}if(t===e){K=null;break}var s=t.sibling;if(s!==null){s.return=t.return,K=s;break}K=t.return}}var nb=Math.ceil,rb=C.ReactCurrentDispatcher,ib=C.ReactCurrentOwner,ab=C.ReactCurrentBatchConfig,J=0,Y=null,X=null,Z=0,ob=0,sb=gm(0),Q=0,cb=null,lb=0,ub=0,db=0,fb=null,pb=null,mb=0,hb=1/0,gb=null,_b=!1,e8=null,t8=null,n8=!1,r8=null,i8=0,a8=0,o8=null,s8=-1,c8=0;function l8(){return J&6?M():s8===-1?s8=M():s8}function u8(e){return e.mode&1?J&2&&Z!==0?Z&-Z:r_.transition===null?(e=N)===0?(e=window.event,e=e===void 0?16:cs(e.type)):e:(c8===0&&(c8=sa()),c8):1}function d8(e,t,n,i){if(50<a8)throw a8=0,o8=null,Error(r(185));la(e,n,i),J&2&&e===Y||(e===Y&&(!(J&2)&&(ub|=n),Q===4&&_8(e,Z)),f8(e,i),n===1&&J===0&&!(t.mode&1)&&(hb=M()+500,uh&&ph()))}function f8(e,t){var n=e.callbackNode;aa(e,t);var r=ra(e,e===Y?Z:0);if(r===0)n!==null&&ii(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ii(n),t===1)e.tag===0?function(e){uh=!0,fh(e)}(ex.bind(null,e)):fh(ex.bind(null,e)),gp(function(){!(J&6)&&ph()}),n=null;else{switch(fa(r)){case 1:n=ci;break;case 4:n=li;break;case 16:n=ui;break;case 536870912:n=fi;break;default:n=ui}n=i5(n,p8.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function p8(e,t){if(s8=-1,c8=0,J&6)throw Error(r(327));var n=e.callbackNode;if(hx()&&e.callbackNode!==n)return null;var i=ra(e,e===Y?Z:0);if(i===0)return null;if(i&30||(i&e.expiredLanes)!==0||t)t=cx(e,i);else{t=i;var a=J;J|=2;var o=ox();(Y!==e||Z!==t)&&(gb=null,hb=M()+500,ix(e,t));do try{ux();break}catch(t){ax(e,t)}while(1);m_(),rb.current=o,J=a,X===null?(Y=null,Z=0,t=Q):t=0}if(t!==0){if(t===2&&(a=oa(e))!==0&&(i=a,t=m8(e,a)),t===1)throw n=cb,ix(e,0),_8(e,i),f8(e,M()),n;if(t===6)_8(e,i);else{if(a=e.current.alternate,!(i&30)&&!g8(a)&&((t=cx(e,i))===2&&(o=oa(e))!==0&&(i=o,t=m8(e,o)),t===1))throw n=cb,ix(e,0),_8(e,i),f8(e,M()),n;switch(e.finishedWork=a,e.finishedLanes=i,t){case 0:case 1:throw Error(r(345));case 2:px(e,pb,gb);break;case 3:if(_8(e,i),(i&0x7c00000)===i&&(t=mb+500-M(),10<t)){if(ra(e,0)!==0)break;if(((a=e.suspendedLanes)&i)!==i){l8(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=pp(px.bind(null,e,pb,gb),t);break}px(e,pb,gb);break;case 4:if(_8(e,i),(i&4194240)===i)break;for(t=e.eventTimes,a=-1;0<i;){var s=31-hi(i);o=1<<s,(s=t[s])>a&&(a=s),i&=~o}if(i=a,i=M()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*nb(i/1960))-i,10<i){e.timeoutHandle=pp(px.bind(null,e,pb,gb),i);break}px(e,pb,gb);break;case 5:px(e,pb,gb);break;default:throw Error(r(329))}}}return f8(e,M()),e.callbackNode===n?p8.bind(null,e):null}function m8(e,t){var n=fb;return e.current.memoizedState.isDehydrated&&(ix(e,t).flags|=256),(e=cx(e,t))!==2&&(t=pb,pb=n,t!==null&&h8(t)),e}function h8(e){pb===null?pb=e:pb.push.apply(pb,e)}function g8(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!_u(a(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function _8(e,t){for(t&=~db,t&=~ub,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-hi(t),r=1<<n;e[n]=-1,t&=~r}}function ex(e){if(J&6)throw Error(r(327));hx();var t=ra(e,0);if(!(t&1))return f8(e,M()),null;var n=cx(e,t);if(e.tag!==0&&n===2){var i=oa(e);i!==0&&(t=i,n=m8(e,i))}if(n===1)throw n=cb,ix(e,0),_8(e,t),f8(e,M()),n;if(n===6)throw Error(r(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,px(e,pb,gb),f8(e,M()),null}function tx(e,t){var n=J;J|=1;try{return e(t)}finally{(J=n)===0&&(hb=M()+500,uh&&ph())}}function nx(e){r8!==null&&r8.tag===0&&!(J&6)&&hx();var t=J;J|=1;var n=ab.transition,r=N;try{if(ab.transition=null,N=1,e)return e()}finally{N=r,ab.transition=n,!((J=t)&6)&&ph()}}function rx(){ob=sb.current,F(sb)}function ix(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,mp(n)),X!==null)for(n=X.return;n!==null;){var r=n;switch(cg(r),r.tag){case 1:(r=r.type.childContextTypes)!=null&&ih();break;case 3:n0(),F(eh),F(L),s0();break;case 5:i0(r);break;case 4:n0();break;case 13:case 19:F(z);break;case 10:h_(r.type._context);break;case 22:case 23:rx()}n=n.return}if(Y=e,X=e=l5(e.current,null),Z=ob=t,Q=0,cb=null,db=ub=lb=0,pb=fb=null,t1!==null){for(t=0;t<t1.length;t++)if(n=t1[t],(r=n.interleaved)!==null){n.interleaved=null;var i=r.next,a=n.pending;if(a!==null){var o=a.next;a.next=i,r.next=o}n.pending=r}t1=null}return e}function ax(e,t){do{var n=X;try{if(m_(),c0.current=gy,d0){for(var i=B.memoizedState;i!==null;){var a=i.queue;a!==null&&(a.pending=null),i=i.next}d0=!1}if(u0=0,H=V=B=null,f0=!1,p0=0,ib.current=null,n===null||n.return===null){Q=1,cb=t,X=null;break}e:{var o=e,s=n.return,c=n,l=t;if(t=Z,c.flags|=32768,typeof l==`object`&&l&&typeof l.then==`function`){var u=l,d=c,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var p=d.alternate;p?(d.updateQueue=p.updateQueue,d.memoizedState=p.memoizedState,d.lanes=p.lanes):(d.updateQueue=null,d.memoizedState=null)}var m=g2(s);if(m!==null){m.flags&=-257,_2(m,s,c,o,t),m.mode&1&&h2(o,u,t),t=m,l=u;var h=t.updateQueue;if(h===null){var g=new Set;g.add(l),t.updateQueue=g}else h.add(l);break e}if(!(t&1)){h2(o,u,t),sx();break e}l=Error(r(426))}else if(R&&c.mode&1){var _=g2(s);if(_!==null){!(_.flags&65536)&&(_.flags|=256),_2(_,s,c,o,t),n_(l2(l,c));break e}}o=l=l2(l,c),Q!==4&&(Q=2),fb===null?fb=[o]:fb.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var v=p2(o,l,t);d1(o,v);break e;case 1:c=l;var y=o.type,b=o.stateNode;if(!(o.flags&128)&&(typeof y.getDerivedStateFromError==`function`||b!==null&&typeof b.componentDidCatch==`function`&&(t8===null||!t8.has(b)))){o.flags|=65536,t&=-t,o.lanes|=t;var x=m2(o,c,t);d1(o,x);break e}}o=o.return}while(o!==null)}fx(n)}catch(e){t=e,X===n&&n!==null&&(X=n=n.return);continue}break}while(1)}function ox(){var e=rb.current;return rb.current=gy,e===null?gy:e}function sx(){(Q===0||Q===3||Q===2)&&(Q=4),Y===null||!(lb&0xfffffff)&&!(ub&0xfffffff)||_8(Y,Z)}function cx(e,t){var n=J;J|=2;var i=ox();(Y!==e||Z!==t)&&(gb=null,ix(e,t));do try{lx();break}catch(t){ax(e,t)}while(1);if(m_(),J=n,rb.current=i,X!==null)throw Error(r(261));return Y=null,Z=0,Q}function lx(){for(;X!==null;)dx(X)}function ux(){for(;X!==null&&!ai();)dx(X)}function dx(e){var t=r5(e.alternate,e,ob);e.memoizedProps=e.pendingProps,t===null?fx(e):X=t,ib.current=null}function fx(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if((n=f3(n,t))!==null){n.flags&=32767,X=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Q=6,X=null;return}}else if((n=d3(n,t,ob))!==null){X=n;return}if((t=t.sibling)!==null){X=t;return}X=t=e}while(t!==null);Q===0&&(Q=5)}function px(e,t,n){var r=N,i=ab.transition;try{ab.transition=null,N=1,mx(e,t,n,r)}finally{ab.transition=i,N=r}return null}function mx(e,t,n,i){do hx();while(r8!==null);if(J&6)throw Error(r(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(r(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(ua(e,o),e===Y&&(X=Y=null,Z=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||n8||(n8=!0,i5(ui,function(){return hx(),null})),o=!!(n.flags&15990),n.subtreeFlags&15990||o){o=ab.transition,ab.transition=null;var s=N;N=1;var c=J;J|=4,ib.current=null,e6(e,n),m6(n,e),od(dp),ns=!!up,dp=up=null,e.current=n,function(e,t,n){K=e,g6(e,t,n)}(n,e,a),oi(),J=c,N=s,ab.transition=o}else e.current=n;if(n8&&(n8=!1,r8=e,i8=a),(o=e.pendingLanes)===0&&(t8=null),function(e){if(mi&&typeof mi.onCommitFiberRoot==`function`)try{mi.onCommitFiberRoot(pi,e,void 0,(e.current.flags&128)==128)}catch{}}(n.stateNode,i),f8(e,M()),t!==null)for(i=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],i(a.value,{componentStack:a.stack,digest:a.digest});if(_b)throw _b=!1,e=e8,e8=null,e;return i8&1&&e.tag!==0&&hx(),(o=e.pendingLanes)&1?e===o8?a8++:(a8=0,o8=e):a8=0,ph(),null}function hx(){if(r8!==null){var e=fa(i8),t=ab.transition,n=N;try{if(ab.transition=null,N=16>e?16:e,r8===null)var i=!1;else{if(e=r8,r8=null,i8=0,J&6)throw Error(r(331));var a=J;for(J|=4,K=e.current;K!==null;){var o=K,s=o.child;if(K.flags&16){var c=o.deletions;if(c!==null){for(var l=0;l<c.length;l++){var u=c[l];for(K=u;K!==null;){var d=K;switch(d.tag){case 0:case 11:case 15:t6(8,d,o)}var f=d.child;if(f!==null)f.return=d,K=f;else for(;K!==null;){d=K;var p=d.sibling,m=d.return;if(i6(d),d===u){K=null;break}if(p!==null){p.return=m,K=p;break}K=m}}}var h=o.alternate;if(h!==null){var g=h.child;if(g!==null){h.child=null;do{var _=g.sibling;g.sibling=null,g=_}while(g!==null)}}K=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,K=s;else for(;K!==null;){if((o=K).flags&2048)switch(o.tag){case 0:case 11:case 15:t6(9,o,o.return)}var v=o.sibling;if(v!==null){v.return=o.return,K=v;break}K=o.return}}var y=e.current;for(K=y;K!==null;){s=K;var b=s.child;if(s.subtreeFlags&2064&&b!==null)b.return=s,K=b;else for(s=y;K!==null;){if((c=K).flags&2048)try{switch(c.tag){case 0:case 11:case 15:n6(9,c)}}catch(e){$(c,c.return,e)}if(c===s){K=null;break}var x=c.sibling;if(x!==null){x.return=c.return,K=x;break}K=c.return}}if(J=a,ph(),mi&&typeof mi.onPostCommitFiberRoot==`function`)try{mi.onPostCommitFiberRoot(pi,e)}catch{}i=!0}return i}finally{N=n,ab.transition=t}}return!1}function gx(e,t,n){t=l2(n,t),t=p2(e,t,1),e=l1(e,t,1),t=l8(),e!==null&&(la(e,1,t),f8(e,t))}function $(e,t,n){if(e.tag===3)gx(e,e,n);else for(;t!==null;){if(t.tag===3){gx(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(t8===null||!t8.has(r))){e=l2(n,e),e=m2(t,e,1),t=l1(t,e,1),e=l8(),t!==null&&(la(t,1,e),f8(t,e));break}}t=t.return}}function _x(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=l8(),e.pingedLanes|=e.suspendedLanes&n,Y===e&&(Z&n)===n&&(Q===4||Q===3&&(Z&0x7c00000)===Z&&500>M()-mb?ix(e,0):db|=n),f8(e,t)}function e5(e,t){t===0&&(e.mode&1?(t=ta,!((ta<<=1)&0x7c00000)&&(ta=4194304)):t=1);var n=l8();(e=i1(e,t))!==null&&(la(e,t,n),f8(e,n))}function t5(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),e5(e,n)}function n5(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(r(314))}i!==null&&i.delete(t),e5(e,n)}var r5=function(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps||eh.current)t4=!0;else{if((e.lanes&n)===0&&!(t.flags&128))return t4=!1,o3(e,t,n);t4=!!(e.flags&131072)}}else t4=!1,R&&t.flags&1048576&&og(t,_h,t.index);switch(t.lanes=0,t.tag){case 2:var i=t.type;i3(e,t),e=t.pendingProps;var a=nh(t,L.current);__(t,n),a=g0(null,t,i,e,a,n);var o=_0();return t.flags|=1,typeof a==`object`&&a&&typeof a.render==`function`&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,rh(i)?(o=!0,sh(t)):o=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,o1(t),a.updater=i2,t.stateNode=a,a._reactInternals=t,c2(t,i,e,n),t=u4(null,t,i,!0,o,n)):(t.tag=0,R&&o&&sg(t),n4(null,t,a,n),t=t.child),t;case 16:i=t.elementType;e:{switch(i3(e,t),e=t.pendingProps,a=i._init,i=a(i._payload),t.type=i,a=t.tag=c5(i),e=n2(i,e),a){case 0:t=c4(null,t,i,e,n);break e;case 1:t=l4(null,t,i,e,n);break e;case 11:t=r4(null,t,i,e,n);break e;case 14:t=i4(null,t,i,n2(i.type,e),n);break e}throw Error(r(306,i,``))}return t;case 0:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:n2(i,a),c4(e,t,i,a,n);case 1:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:n2(i,a),l4(e,t,i,a,n);case 3:e:{if(d4(t),e===null)throw Error(r(387));i=t.pendingProps,o=t.memoizedState,a=o.element,s1(e,t),f1(t,i,null,n);var s=t.memoizedState;if(i=s.element,o.isDehydrated){if(o={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){a=l2(Error(r(423)),t),t=f4(e,t,i,n,a);break e}if(i!==a){a=l2(Error(r(424)),t),t=f4(e,t,i,n,a);break e}for(ug=tm(t.stateNode.containerInfo.firstChild),lg=t,R=!0,dg=null,n=l_(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(t_(),i===a){t=a3(e,t,n);break e}n4(e,t,i,n)}t=t.child}return t;case 5:return r0(t),e===null&&hg(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,s=a.children,fp(i,a)?s=null:o!==null&&fp(i,o)&&(t.flags|=32),s4(e,t),n4(e,t,s,n),t.child;case 6:return e===null&&hg(t),null;case 13:return h4(e,t,n);case 4:return t0(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=c_(t,null,i,n):n4(e,t,i,n),t.child;case 11:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:n2(i,a),r4(e,t,i,a,n);case 7:return n4(e,t,t.pendingProps,n),t.child;case 8:case 12:return n4(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(i=t.type._context,a=t.pendingProps,o=t.memoizedProps,s=a.value,I(u_,i._currentValue),i._currentValue=s,o!==null){if(_u(o.value,s)){if(o.children===a.children&&!eh.current){t=a3(e,t,n);break e}}else for((o=t.child)!==null&&(o.return=t);o!==null;){var c=o.dependencies;if(c!==null){s=o.child;for(var l=c.firstContext;l!==null;){if(l.context===i){if(o.tag===1){l=c1(-1,n&-n),l.tag=2;var u=o.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}o.lanes|=n,(l=o.alternate)!==null&&(l.lanes|=n),g_(o.return,n,t),c.lanes|=n;break}l=l.next}}else if(o.tag===10)s=o.type===t.type?null:o.child;else if(o.tag===18){if((s=o.return)===null)throw Error(r(341));s.lanes|=n,(c=s.alternate)!==null&&(c.lanes|=n),g_(s,n,t),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===t){s=null;break}if((o=s.sibling)!==null){o.return=s.return,s=o;break}s=s.return}o=s}}n4(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,i=t.pendingProps.children,__(t,n),a=e1(a),i=i(a),t.flags|=1,n4(e,t,i,n),t.child;case 14:return i=t.type,a=n2(i,t.pendingProps),a=n2(i.type,a),i4(e,t,i,a,n);case 15:return a4(e,t,t.type,t.pendingProps,n);case 17:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:n2(i,a),i3(e,t),t.tag=1,rh(i)?(e=!0,sh(t)):e=!1,__(t,n),o2(t,i,a),c2(t,i,a,n),u4(null,t,i,!0,e,n);case 19:return r3(e,t,n);case 22:return o4(e,t,n)}throw Error(r(156,t.tag))};function i5(e,t){return ri(e,t)}function a5(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function o5(e,t,n,r){return new a5(e,t,n,r)}function s5(e){return!(!(e=e.prototype)||!e.isReactComponent)}function c5(e){if(typeof e==`function`)return+!!s5(e);if(e!=null){if((e=e.$$typeof)===T)return 11;if(e===se)return 14}return 2}function l5(e,t){var n=e.alternate;return n===null?(n=o5(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0xe00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function u5(e,t,n,i,a,o){var s=2;if(i=e,typeof e==`function`)s5(e)&&(s=1);else if(typeof e==`string`)s=5;else e:switch(e){case ne:return d5(n.children,a,o,t);case re:s=8,a|=8;break;case ie:return e=o5(12,n,t,a|2),e.elementType=ie,e.lanes=o,e;case E:return e=o5(13,n,t,a),e.elementType=E,e.lanes=o,e;case oe:return e=o5(19,n,t,a),e.elementType=oe,e.lanes=o,e;case le:return f5(n,a,o,t);default:if(typeof e==`object`&&e)switch(e.$$typeof){case w:s=10;break e;case ae:s=9;break e;case T:s=11;break e;case se:s=14;break e;case ce:s=16,i=null;break e}throw Error(r(130,e==null?e:typeof e,``))}return t=o5(s,n,t,a),t.elementType=e,t.type=i,t.lanes=o,t}function d5(e,t,n,r){return e=o5(7,e,r,t),e.lanes=n,e}function f5(e,t,n,r){return e=o5(22,e,r,t),e.elementType=le,e.lanes=n,e.stateNode={isHidden:!1},e}function p5(e,t,n){return e=o5(6,e,null,t),e.lanes=n,e}function m5(e,t,n){return t=o5(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function h5(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ca(0),this.expirationTimes=ca(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ca(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function g5(e,t,n,r,i,a,o,s,c){return e=new h5(e,t,n,s,c),t===1?(t=1,!0===a&&(t|=8)):t=0,a=o5(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},o1(a),e}function _5(e){if(!e)return _m;e=e._reactInternals;e:{if(hr(e)!==e||e.tag!==1)throw Error(r(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(rh(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(r(171))}if(e.tag===1){var n=e.type;if(rh(n))return oh(e,n,t)}return t}function e7(e,t,n,r,i,a,o,s,c){return e=g5(n,r,!0,e,i,a,o,s,c),e.context=_5(null),n=e.current,r=l8(),i=u8(n),a=c1(r,i),a.callback=t??null,l1(n,a,i),e.current.lanes=i,la(e,i,r),f8(e,r),e}function t7(e,t,n,r){var i=t.current,a=l8(),o=u8(i);return n=_5(n),t.context===null?t.context=n:t.pendingContext=n,t=c1(a,o),t.payload={element:e},(r=r===void 0?null:r)!==null&&(t.callback=r),(e=l1(i,t,o))!==null&&(d8(e,i,o,a),u1(e,i,o)),o}function n7(e){return(e=e.current).child?(e.child.tag,e.child.stateNode):null}function r7(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function i7(e,t){r7(e,t),(e=e.alternate)&&r7(e,t)}var a7=typeof reportError==`function`?reportError:function(e){console.error(e)};function o7(e){this._internalRoot=e}s7.prototype.render=o7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));t7(e,t,null,null)},s7.prototype.unmount=o7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;nx(function(){t7(null,e,null,null)}),t[om]=null}};function s7(e){this._internalRoot=e}s7.prototype.unstable_scheduleHydration=function(e){if(e){var t=ga();e={blockedOn:null,target:e,priority:t};for(var n=0;n<so.length&&t!==0&&t<so[n].priority;n++);so.splice(n,0,e),n===0&&po(e)}};function c7(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l7(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==` react-mount-point-unstable `))}function u7(){}function d7(e,t,n,r,i){if(i){if(typeof r==`function`){var a=r;r=function(){var e=n7(o);a.call(e)}}var o=e7(t,r,e,0,null,!1,!1,``,u7);return e._reactRootContainer=o,e[om]=o.current,gf(e.nodeType===8?e.parentNode:e),nx(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r==`function`){var s=r;r=function(){var e=n7(c);s.call(e)}}var c=g5(e,0,!1,null,null,!1,!1,``,u7);return e._reactRootContainer=c,e[om]=c.current,gf(e.nodeType===8?e.parentNode:e),nx(function(){t7(t,c,n,r)}),c}function f7(e,t,n,r,i){var a=n._reactRootContainer;if(a){var o=a;if(typeof i==`function`){var s=i;i=function(){var e=n7(o);s.call(e)}}t7(t,o,e,i)}else o=d7(n,t,e,i,r);return n7(o)}pa=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=na(t.pendingLanes);n!==0&&(da(t,n|1),f8(t,M()),!(J&6)&&(hb=M()+500,ph()))}break;case 13:nx(function(){var t=i1(e,1);t!==null&&d8(t,e,1,l8())}),i7(e,1)}},ma=function(e){if(e.tag===13){var t=i1(e,0x8000000);t!==null&&d8(t,e,0x8000000,l8()),i7(e,0x8000000)}},ha=function(e){if(e.tag===13){var t=u8(e),n=i1(e,t);n!==null&&d8(n,e,t,l8()),i7(e,t)}},ga=function(){return N},_a=function(e,t){var n=N;try{return N=e,t()}finally{N=n}},pn=function(e,t,n){switch(t){case`input`:if(st(e,n),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name=`+JSON.stringify(``+t)+`][type="radio"]`),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=pm(i);if(!a)throw Error(r(90));nt(i),st(i,a)}}}break;case`textarea`:mt(e,n);break;case`select`:(t=n.value)!=null&&dt(e,!!n.multiple,t,!1)}},tr=tx,nr=nx;var p7={usingClientEntryPoint:!1,Events:[dm,fm,pm,_n,er,tx]},m7={findFiberByHostInstance:um,bundleType:0,version:`18.3.1`,rendererPackageName:`react-dom`},h7={bundleType:m7.bundleType,version:m7.version,rendererPackageName:m7.rendererPackageName,rendererConfig:m7.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return(e=ti(e))===null?null:e.stateNode},findFiberByHostInstance:m7.findFiberByHostInstance||function(){return null},findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:`18.3.1-next-f1338f8080-20240426`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var g7=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!g7.isDisabled&&g7.supportsFiber)try{pi=g7.inject(h7),mi=g7}catch{}}e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=p7,e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!c7(t))throw Error(r(200));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:te,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,n)},e.createRoot=function(e,t){if(!c7(e))throw Error(r(299));var n=!1,i=``,a=a7;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=g5(e,1,!1,null,null,n,!1,i,a),e[om]=t.current,gf(e.nodeType===8?e.parentNode:e),new o7(t)},e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(r(188)):(e=Object.keys(e).join(`,`),Error(r(268,e)));return e=ti(t),e=e===null?null:e.stateNode},e.flushSync=function(e){return nx(e)},e.hydrate=function(e,t,n){if(!l7(t))throw Error(r(200));return f7(null,e,t,!0,n)},e.hydrateRoot=function(e,t,n){if(!c7(e))throw Error(r(405));var i=n!=null&&n.hydratedSources||null,a=!1,o=``,s=a7;if(n!=null&&(!0===n.unstable_strictMode&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=e7(t,null,e,1,n??null,a,!1,o,s),e[om]=t.current,gf(e),i)for(e=0;e<i.length;e++)n=i[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new s7(t)},e.render=function(e,t,n){if(!l7(t))throw Error(r(200));return f7(null,e,t,!1,n)},e.unmountComponentAtNode=function(e){if(!l7(e))throw Error(r(40));return e._reactRootContainer?(nx(function(){f7(null,null,e,!1,function(){e._reactRootContainer=null,e[om]=null})}),!0):!1},e.unstable_batchedUpdates=tx,e.unstable_renderSubtreeIntoContainer=function(e,t,n,i){if(!l7(n))throw Error(r(200));if(e==null||e._reactInternals===void 0)throw Error(r(38));return f7(e,t,n,!1,i)},e.version=`18.3.1-next-f1338f8080-20240426`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=m();e.createRoot=t.createRoot,e.hydrateRoot=t.hydrateRoot})),g=o((e=>{var t=u(),n=Symbol.for(`react.element`),r=Symbol.for(`react.fragment`),i=Object.prototype.hasOwnProperty,a=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function s(e,t,r){var s,c={},l=null,u=null;for(s in r!==void 0&&(l=``+r),t.key!==void 0&&(l=``+t.key),t.ref!==void 0&&(u=t.ref),t)i.call(t,s)&&!o.hasOwnProperty(s)&&(c[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)c[s]===void 0&&(c[s]=t[s]);return{$$typeof:n,type:e,key:l,ref:u,props:c,_owner:a.current}}e.Fragment=r,e.jsx=s,e.jsxs=s})),_=o(((e,t)=>{t.exports=g()})),v=c(u(),1),y=c(h(),1),b=_(),x={arrow:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`M5 12h14`}),b.jsx(`path`,{d:`m13 6 6 6-6 6`})]}),book:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`M4 19.5A2.5 2.5 0 0 1 6.5 17H20`}),b.jsx(`path`,{d:`M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z`})]}),check:b.jsx(`path`,{d:`m5 12 4 4L19 6`}),chevron:b.jsx(`path`,{d:`m9 18 6-6-6-6`}),close:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`m6 6 12 12`}),b.jsx(`path`,{d:`m18 6-12 12`})]}),code:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`m8 9-4 3 4 3`}),b.jsx(`path`,{d:`m16 9 4 3-4 3`}),b.jsx(`path`,{d:`m14 5-4 14`})]}),layers:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`m12 2 9 5-9 5-9-5 9-5Z`}),b.jsx(`path`,{d:`m3 12 9 5 9-5`}),b.jsx(`path`,{d:`m3 17 9 5 9-5`})]}),menu:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`M4 6h16`}),b.jsx(`path`,{d:`M4 12h16`}),b.jsx(`path`,{d:`M4 18h16`})]}),moon:b.jsx(`path`,{d:`M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z`}),pause:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`M8 5v14`}),b.jsx(`path`,{d:`M16 5v14`})]}),play:b.jsx(`path`,{d:`m7 4 13 8-13 8V4Z`}),reset:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`M3 12a9 9 0 1 0 3-6.7L3 8`}),b.jsx(`path`,{d:`M3 3v5h5`})]}),spark:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`m12 3-1.4 4.1L6.5 8.5l4.1 1.4L12 14l1.4-4.1 4.1-1.4-4.1-1.4L12 3Z`}),b.jsx(`path`,{d:`m5 15-.8 2.2L2 18l2.2.8L5 21l.8-2.2L8 18l-2.2-.8L5 15Z`})]}),stepBack:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`M6 5v14`}),b.jsx(`path`,{d:`m18 6-8 6 8 6V6Z`})]}),stepForward:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`M18 5v14`}),b.jsx(`path`,{d:`m6 6 8 6-8 6V6Z`})]}),sun:b.jsxs(b.Fragment,{children:[b.jsx(`circle`,{cx:`12`,cy:`12`,r:`4`}),b.jsx(`path`,{d:`M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42`})]}),terminal:b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`m4 17 6-5-6-5`}),b.jsx(`path`,{d:`M12 19h8`})]}),tree:b.jsxs(b.Fragment,{children:[b.jsx(`circle`,{cx:`12`,cy:`5`,r:`2`}),b.jsx(`circle`,{cx:`6`,cy:`18`,r:`2`}),b.jsx(`circle`,{cx:`18`,cy:`18`,r:`2`}),b.jsx(`path`,{d:`M12 7v4M6 16v-3h12v3`})]})};function S({name:e,size:t=18}){return b.jsx(`svg`,{"aria-hidden":`true`,width:t,height:t,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:x[e]})}function C({lines:e,step:t,fullCode:n,fileName:r}){let[i,a]=v.useState(`core`),[o,s]=v.useState(`idle`),c=v.useRef(null),l=v.useRef(new Map),u=new Set(t.lineIds),d=i===`core`?e:n.replace(/\r\n/g,`
`).split(`
`).map((e,t)=>({id:/\s*\/\* @([\w:-]+) \*\/\s*$/.exec(e)?.[1]??`full:${t}`,text:e||` `}));return v.useLayoutEffect(()=>{let e=c.current,t=d.map(e=>l.current.get(e.id)).filter(e=>e?.classList.contains(`active`)),n=t[0],r=t.at(-1);if(!e||!n||!r)return;let i=e.getBoundingClientRect(),a=n.getBoundingClientRect(),o=r.getBoundingClientRect(),s=e.scrollTop;if(a.top<i.top+16)s+=a.top-i.top-16;else if(o.bottom>i.bottom-16)s+=o.bottom-i.bottom+16;else return;if(typeof e.scrollTo==`function`){let t=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1;e.scrollTo({top:Math.max(0,s),behavior:t?`auto`:`smooth`})}else e.scrollTop=Math.max(0,s)},[e,n,i,t.id]),b.jsxs(`section`,{className:`panel code-panel`,children:[b.jsxs(`header`,{className:`panel-title`,children:[b.jsxs(`div`,{children:[b.jsx(S,{name:`code`}),b.jsx(`span`,{children:i===`core`?`动画核心代码`:r})]}),b.jsxs(`div`,{className:`code-panel-actions`,children:[b.jsxs(`div`,{className:`code-mode-switch`,role:`group`,"aria-label":`代码视图`,children:[b.jsx(`button`,{type:`button`,className:i===`core`?`active`:``,"aria-pressed":i===`core`,onClick:()=>a(`core`),children:`核心`}),b.jsx(`button`,{type:`button`,className:i===`full`?`active`:``,"aria-pressed":i===`full`,onClick:()=>a(`full`),children:`完整`})]}),i===`full`&&b.jsx(`button`,{className:`copy-code-button`,type:`button`,onClick:async()=>{try{await navigator.clipboard.writeText(n),s(`copied`),window.setTimeout(()=>s(`idle`),1600)}catch{s(`failed`)}},children:o===`copied`?`已复制`:o===`failed`?`复制失败`:`复制`}),b.jsx(`span`,{className:`language-badge`,children:`C11`})]})]}),i===`core`?b.jsx(`div`,{ref:c,className:`code-lines`,tabIndex:0,"aria-label":`动画核心代码，可横向和纵向滚动`,children:e.map((e,t)=>b.jsxs(`div`,{ref:t=>{t?l.current.set(e.id,t):l.current.delete(e.id)},"data-code-line-id":e.id,"data-code-line-index":t,className:`code-line ${u.has(e.id)?`active`:``}`,children:[b.jsx(`span`,{className:`line-number`,children:String(t+1).padStart(2,`0`)}),b.jsx(`code`,{style:{paddingLeft:`${(e.indent??0)*16}px`},children:e.text})]},e.id))}):b.jsx(`div`,{ref:c,className:`code-lines full-code-lines`,tabIndex:0,"aria-label":`完整代码 ${r}，可横向和纵向滚动`,children:d.map((e,t)=>b.jsxs(`div`,{ref:t=>{t?l.current.set(e.id,t):l.current.delete(e.id)},"data-code-line-id":e.id,className:`code-line ${u.has(e.id)?`active`:``}`,children:[b.jsx(`span`,{className:`line-number`,children:String(t+1).padStart(2,`0`)}),b.jsx(`code`,{children:e.text})]},e.id))})]})}function ee({step:e}){return b.jsxs(`section`,{className:`panel state-panel`,children:[b.jsxs(`header`,{className:`panel-title`,children:[b.jsxs(`div`,{children:[b.jsx(S,{name:`terminal`}),b.jsx(`span`,{children:`运行状态`})]}),b.jsx(`span`,{className:`step-action`,children:e.action})]}),b.jsx(`div`,{className:`variables-grid`,children:Object.entries(e.variables).map(([e,t])=>b.jsxs(`div`,{className:`variable`,children:[b.jsx(`span`,{children:e}),b.jsx(`code`,{children:String(t)})]},e))}),e.callStack&&e.callStack.length>0&&b.jsxs(`div`,{className:`call-stack`,children:[b.jsx(`div`,{className:`subsection-title`,children:`调用栈`}),[...e.callStack].reverse().map((e,t)=>b.jsxs(`div`,{className:`stack-frame ${e.active?`active`:``}`,children:[b.jsxs(`strong`,{children:[e.name,`()`]}),b.jsx(`code`,{children:e.detail})]},`${e.name}-${t}`))]})]})}function te({index:e,steps:t,playing:n,speed:r,onPrev:i,onNext:a,onToggle:o,onReset:s,onSeek:c,onSpeed:l}){let u=t.length,d=u<=1?0:e/(u-1)*100,f=t.flatMap((e,t)=>e.isKeyStep?[{step:e,stepIndex:t}]:[]),p=f.find(({stepIndex:t})=>t>e)?.stepIndex??-1,m=t[e]?.chapter??`执行过程`;return v.useEffect(()=>{let e=e=>{let t=e.target,n=t?.tagName;t?.isContentEditable||n===`INPUT`||n===`TEXTAREA`||n===`SELECT`||n===`BUTTON`||n===`A`||(e.code===`Space`?(e.preventDefault(),o()):e.key===`ArrowLeft`?(e.preventDefault(),i()):e.key===`ArrowRight`&&(e.preventDefault(),a()))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a,i,o]),b.jsxs(`div`,{className:`player`,"aria-keyshortcuts":`Space ArrowLeft ArrowRight`,children:[b.jsx(`button`,{type:`button`,className:`icon-button`,onClick:s,"aria-label":`重置`,children:b.jsx(S,{name:`reset`})}),b.jsx(`button`,{type:`button`,className:`icon-button`,onClick:i,disabled:e===0,"aria-label":`上一步`,children:b.jsx(S,{name:`stepBack`})}),b.jsx(`button`,{type:`button`,className:`play-button`,onClick:o,"aria-label":n?`暂停`:`播放`,"aria-pressed":n,children:b.jsx(S,{name:n?`pause`:`play`,size:19})}),b.jsx(`button`,{type:`button`,className:`icon-button`,onClick:a,disabled:e>=u-1,"aria-label":`下一步`,children:b.jsx(S,{name:`stepForward`})}),b.jsxs(`button`,{className:`key-step-button`,onClick:()=>c(p),disabled:p<0,"aria-label":`关键步，下一个关键步骤`,children:[`关键步 `,b.jsx(`span`,{children:`→`})]}),b.jsxs(`div`,{className:`timeline`,children:[b.jsxs(`div`,{className:`timeline-meta`,children:[b.jsx(`strong`,{children:m}),b.jsxs(`span`,{children:[f.length,` 个关键步`]}),b.jsx(`small`,{children:`空格 播放 · ← → 单步`})]}),b.jsx(`input`,{"aria-label":`执行进度`,type:`range`,min:`0`,max:Math.max(u-1,0),value:e,onChange:e=>c(Number(e.target.value)),style:{"--progress":`${d}%`}}),b.jsx(`div`,{className:`timeline-markers`,"aria-hidden":`true`,children:f.map(({step:t,stepIndex:n})=>b.jsx(`i`,{className:n===e?`active`:n<e?`passed`:``,style:{left:`${u<=1?0:n/(u-1)*100}%`},title:t.title},t.id))}),b.jsxs(`div`,{children:[b.jsxs(`span`,{children:[`步骤 `,e+1]}),b.jsxs(`span`,{children:[`共 `,u,` 步`]})]})]}),b.jsxs(`select`,{value:r,onChange:e=>l(Number(e.target.value)),"aria-label":`播放速度`,children:[b.jsx(`option`,{value:1600,children:`0.5×`}),b.jsx(`option`,{value:900,children:`1×`}),b.jsx(`option`,{value:520,children:`1.5×`}),b.jsx(`option`,{value:280,children:`2×`})]})]})}function ne({prompt:e,onResolved:t}){let[n,r]=v.useState(null);return b.jsxs(`div`,{className:`prediction-card`,children:[b.jsxs(`div`,{className:`prediction-kicker`,children:[b.jsx(S,{name:`spark`}),`预测下一步`]}),b.jsx(`strong`,{children:e.question}),b.jsx(`div`,{className:`prediction-options`,children:e.options.map((i,a)=>b.jsxs(`button`,{type:`button`,"aria-label":`${String.fromCharCode(65+a)}. ${i}`,"aria-pressed":n===a,className:n===null?``:a===e.answer?`correct`:n===a?`wrong`:``,onClick:()=>{r(a),t?.()},disabled:n!==null,children:[b.jsxs(`span`,{children:[String.fromCharCode(65+a),`.`]}),i]},`${a}-${i}`))}),n!==null&&b.jsxs(`p`,{"aria-live":`polite`,children:[n===e.answer?`判断正确。`:`这一步需要再留意。`,e.explanation]})]})}function re(e){return String.fromCharCode(65+e)}function ie({questions:e,onComplete:t}){let n=e.length,[r,i]=v.useState(()=>e.map(()=>null)),[a,o]=v.useState(0),[s,c]=v.useState(`quiz`),l=v.useRef(!1),u=e[a],d=u?r[a]:null,f=e.reduce((e,t,n)=>e+ +(r[n]===t.answer),0),p=n>0&&f===n;if(!n||!u)return null;let m=e=>{r[a]===null&&i(t=>t.map((t,n)=>n===a?e:t))},h=()=>{c(`result`),p&&!l.current&&(l.current=!0,t())};return s===`result`?b.jsxs(`section`,{className:`final-quiz quiz-result`,children:[b.jsx(`div`,{className:`section-eyebrow`,children:`即时练习结果`}),b.jsxs(`div`,{className:`quiz-score${p?` all-correct`:``}`,role:`status`,children:[b.jsxs(`strong`,{children:[f,` / `,n]}),b.jsx(`span`,{children:p?`全部答对`:`还有 ${n-f} 题需要复习`})]}),p&&b.jsxs(`div`,{className:`quiz-complete`,children:[b.jsx(`div`,{className:`complete-mark`,children:b.jsx(S,{name:`check`,size:26})}),b.jsxs(`div`,{children:[b.jsx(`strong`,{children:`本节复习完成`}),b.jsxs(`p`,{children:[`全部 `,n,` 题答对，进度已记录。`]})]})]}),b.jsxs(`div`,{className:`quiz-result-actions`,children:[!p&&b.jsx(`button`,{type:`button`,className:`primary-button`,onClick:()=>{let t=r.findIndex((t,n)=>t!==e[n].answer);i(t=>t.map((t,n)=>t===e[n].answer?t:null)),o(t>=0?t:0),c(`quiz`)},children:`重做错题`}),b.jsx(`button`,{type:`button`,className:`secondary-button`,onClick:()=>{i(e.map(()=>null)),o(0),c(`quiz`)},children:`重做全部`}),!p&&b.jsx(`span`,{className:`quiz-hint`,children:`全部答对后才会记录本节完成。`})]}),b.jsx(`div`,{className:`quiz-review`,children:e.map((e,t)=>{let n=r[t],i=n===e.answer;return b.jsxs(`article`,{className:`quiz-review-item ${i?`is-correct`:`is-wrong`}`,children:[b.jsxs(`header`,{children:[b.jsx(`span`,{children:String(t+1).padStart(2,`0`)}),b.jsx(`strong`,{children:e.question}),b.jsx(`b`,{children:i?`正确`:`错误`})]}),b.jsxs(`p`,{children:[`你的答案：`,n===null?`未作答`:`${re(n)}. ${e.options[n]}`]}),!i&&b.jsxs(`p`,{children:[`正确答案：`,re(e.answer),`. `,e.options[e.answer]]}),b.jsx(`p`,{className:`quiz-review-explanation`,children:e.explanation})]},`${t}-${e.question}`)})})]}):b.jsxs(`section`,{className:`final-quiz`,children:[b.jsxs(`div`,{className:`quiz-progress`,children:[b.jsxs(`span`,{className:`section-eyebrow`,children:[`即时练习 · `,a+1,`/`,n]}),b.jsxs(`span`,{children:[`已答对 `,f,` 题`]})]}),b.jsx(`h3`,{children:u.question}),b.jsx(`div`,{className:`quiz-options`,children:u.options.map((e,t)=>{let n=d===t,r=d===null?``:t===u.answer?`correct`:n?`wrong`:`dim`;return b.jsxs(`button`,{type:`button`,"aria-label":`${re(t)}. ${e}`,"aria-pressed":n,className:r,onClick:()=>m(t),disabled:d!==null,children:[b.jsxs(`span`,{children:[re(t),`.`]}),e]},`${t}-${e}`)})}),d!==null&&b.jsxs(`div`,{className:`quiz-feedback`,"aria-live":`polite`,children:[b.jsx(`strong`,{children:d===u.answer?`回答正确`:`答案需要修正`}),b.jsxs(`p`,{children:[u.explanation,d!==u.answer&&` 正确答案是 ${re(u.answer)}。`]}),b.jsxs(`button`,{className:`text-button`,type:`button`,onClick:()=>{a<n-1?o(a+1):h()},children:[a<n-1?`下一题`:`查看结果`,` `,b.jsx(S,{name:`arrow`})]})]})]})}function w(e,t,n=72){if(!e||!t||e.length!==t.length)return new Map;let r=new Map(e.map((e,t)=>[e,t])),i=t.flatMap((t,n)=>e[n]===t?[]:[{id:t,from:r.get(t),to:n}]);if(i.length!==2||i.some(e=>e.from===void 0||e.id.includes(`-hole-`)))return new Map;let[a,o]=i;if(a.from!==o.to||o.from!==a.to)return new Map;let[s,c]=[a.id,o.id].sort((e,t)=>e.localeCompare(t));return new Map([[s,-n],[c,n]])}function ae(e){return typeof e.getAnimations==`function`?e.getAnimations().filter(e=>e.playState===`running`||e.playState===`paused`):[]}function T({state:e}){let t=e.values.length,n=54+(Math.max(1,Math.ceil(Math.log2(t+1)))-1)*88+34,r=e=>{let t=Math.floor(Math.log2(e+1)),n=e-(2**t-1),r=2**t;return{x:(n+.5)/r*1e3,y:44+t*88}};return b.jsxs(`section`,{className:`heap-tree-view`,"aria-label":`堆的完全二叉树视图`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:`完全二叉树`}),b.jsx(`span`,{children:`左孩子：2i+1　右孩子：2i+2　父节点：⌊(i−1)/2⌋`}),b.jsx(`small`,{children:`窄屏可横向滑动查看节点`})]}),b.jsxs(`svg`,{viewBox:`0 0 1000 ${n}`,role:`img`,"aria-label":`堆结构树图，共 ${t} 个数组元素`,children:[e.values.map((n,i)=>{let a=Math.floor((i-1)/2);if(i===0||i>=(e.heapLength??t)||a>=(e.heapLength??t))return null;let o=r(a),s=r(i);return b.jsx(`line`,{x1:o.x,y1:o.y+22,x2:s.x,y2:s.y-22,className:`heap-edge ${e.comparing.includes(i)||e.active.includes(a)?`is-active`:``}`},`edge-${i}`)}),e.values.map((n,i)=>{let{x:a,y:o}=r(i),s=i>=(e.heapLength??t),c=e.vacantIndex===i,l=[s?`is-sorted`:``,e.active.includes(i)?`is-active`:``,e.comparing.includes(i)?`is-comparing`:``,c?`is-vacant`:``].filter(Boolean).join(` `),u=e.markers?.filter(e=>e.index===i)??[];return b.jsxs(`g`,{"data-heap-item-id":e.itemIds?.[i],transform:`translate(${a} ${o})`,className:`heap-node ${l}`,children:[b.jsx(`circle`,{r:`23`}),b.jsx(`text`,{className:`heap-value`,textAnchor:`middle`,dominantBaseline:`central`,children:c?`□`:n}),b.jsxs(`text`,{className:`heap-index`,textAnchor:`middle`,y:`39`,children:[`[`,i,`]`,u.length?` · ${u.map(e=>e.label).join(`/`)}`:``]})]},e.itemIds?.[i]??`heap-node-${i}`)})]}),e.heldItem&&b.jsxs(`div`,{className:`heap-temp`,children:[b.jsxs(`span`,{children:[`暂存 `,e.heldItem.label??`temp`]}),b.jsx(`strong`,{children:e.heldItem.value})]}),b.jsxs(`div`,{className:`heap-tree-legend`,children:[b.jsxs(`span`,{children:[b.jsx(`i`,{className:`heap-legend-active`}),`当前调整`]}),b.jsxs(`span`,{children:[b.jsx(`i`,{className:`heap-legend-compare`}),`比较孩子`]}),b.jsxs(`span`,{children:[b.jsx(`i`,{className:`heap-legend-sorted`}),`已归位（不再属于堆）`]})]})]})}function E({state:e,previous:t,view:n}){let r=v.useRef(new Map),i=v.useRef(void 0),a=v.useRef(new Map),o=v.useRef(null);v.useLayoutEffect(()=>{if(!e.itemIds){r.current.clear(),i.current=void 0,a.current.clear();return}let n=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,s=o.current;if(e.heapTree){let e=new Map;s?.querySelectorAll(`[data-heap-item-id]`).forEach(t=>{let r=t.dataset.heapItemId,i=t.getAttribute(`transform`)?.match(/translate\(([-\d.]+)\s+([-\d.]+)\)/);if(!r||!i)return;let o={x:Number(i[1]),y:Number(i[2])},s=ae(t),c=getComputedStyle(t).transform.match(/^matrix\([^,]+,\s*[^,]+,\s*[^,]+,\s*[^,]+,\s*([-\d.]+),\s*([-\d.]+)\)$/),l=s.length&&c?{x:Number(c[1]),y:Number(c[2])}:a.current.get(r);if(s.forEach(e=>e.cancel()),e.set(r,o),l&&!n&&(Math.abs(l.x-o.x)>1||Math.abs(l.y-o.y)>1)){let e=Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--motion-duration`))||420;if(typeof t.animate==`function`){let n=t.animate([{transform:`translate(${l.x}px, ${l.y}px)`},{transform:`translate(${o.x}px, ${o.y}px)`}],{duration:Math.min(Math.max(e,280),720),easing:`cubic-bezier(.22,.72,.18,1)`});n.onfinish=()=>n.cancel()}}}),a.current=e}else a.current.clear();let c=new Map,l=w(i.current??t?.itemIds,e.itemIds);s?.querySelectorAll(`[data-sort-id]`).forEach(e=>{let t=e.dataset.sortId;if(!t)return;let i=ae(e),a=e.getBoundingClientRect(),o=r.current.get(t);i.forEach(e=>e.cancel());let s=e.getBoundingClientRect();c.set(t,{left:s.left,top:s.top});let u=function(e,t,n,r){return(r&&e!==void 0?e+(t-n):e??n)-n}(o?.left,a.left,s.left,i.length>0),d=i.length?a.top-s.top:(o?.top??s.top)-s.top;if(!n&&(Math.abs(u)>1||Math.abs(d)>1)){let n=Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--motion-duration`))||420,r=l.get(t),i=r===void 0?[{transform:`translate(${u}px, ${d}px)`},{transform:`translate(0, 0)`}]:[{transform:`translate(${u}px, ${d}px)`,offset:0},{transform:`translate(${u*.68}px, ${r*.92}px)`,offset:.38},{transform:`translate(${u*.32}px, ${r}px)`,offset:.62},{transform:`translate(0, 0)`,offset:1}];if(typeof e.animate==`function`){let t=e.animate(i,{duration:Math.min(Math.max(n,280),720),easing:`cubic-bezier(.22,.72,.18,1)`});t.onfinish=()=>t.cancel()}}}),r.current=c,i.current=[...e.itemIds]},[e,t]);let s=Math.max(...e.values.map(e=>Math.abs(e)),1),c=e.layout===`cells`||e.layout===`stack`,l=t&&e.changeMode!==`none`?e.values.flatMap((n,r)=>{let i=t.occupied?.[r]??!0,a=e.occupied?.[r]??!0,o=t.values[r];if(o===n&&i===a)return[];let s=t.values.flatMap((e,t)=>e===n&&t!==r?[t]:[]);return[{index:r,oldValue:o,value:n,wasOccupied:i,occupied:a,source:e.changeMode!==`values`&&s.length===1?s[0]:void 0}]}):[],u=new Set(l.map(e=>e.index));return b.jsxs(`div`,{ref:o,className:`array-stage layout-${e.layout??`bars`}`,"aria-label":`数组可视化`,children:[e.heapTree&&b.jsx(T,{state:e}),e.sequence&&b.jsx(oe,{...e.sequence,verb:`已入栈`}),b.jsx(`div`,{className:`array-bars`,children:e.values.map((t,r)=>{let i=e.vacantIndex===r?!1:e.occupied?.[r]??!0,a=e.markers?.filter(e=>e.index===r)??[],o=[`array-item`,c?`is-cell`:``,i?``:`is-empty`,e.active.includes(r)?`is-active`:``,e.comparing.includes(r)?`is-comparing`:``,e.sorted.includes(r)?`is-sorted`:``,e.pivot===r?`is-pivot`:``,e.range&&r>=e.range[0]&&r<=e.range[1]?`in-range`:``].filter(Boolean).join(` `);return b.jsxs(`div`,{className:`array-column ${u.has(r)?`has-value-change`:``}`,"data-sort-id":e.itemIds?.[r],children:[b.jsxs(`div`,{className:`array-pointer-row`,children:[e.low===r&&b.jsx(`span`,{className:`pointer-chip`,children:e.lowLabel??`low`}),e.high===r&&b.jsx(`span`,{className:`pointer-chip secondary`,children:e.highLabel??`high`}),a.map(e=>b.jsx(`span`,{className:`pointer-chip ${e.tone??`primary`}`,children:e.label},e.label))]}),b.jsxs(`div`,{className:o,style:{height:c?`58px`:`${58+Math.abs(t)/s*92}px`},children:[b.jsx(`span`,{children:e.tombstones?.includes(r)?`已删`:i?t:e.vacantIndex===r?`空`:`—`}),u.has(r)&&b.jsx(`i`,{className:`value-change-pulse`,"aria-hidden":`true`})]}),!e.hideIndexes&&b.jsx(`span`,{className:`array-index`,children:n===`memory`?`0x${(256+r*4).toString(16)}`:`[${r}]`})]},e.itemIds?.[r]??r)})}),e.auxiliary&&b.jsxs(`section`,{className:`array-auxiliary`,"aria-label":e.auxiliary.label,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:e.auxiliary.label}),e.auxiliary.range&&b.jsxs(`span`,{children:[`当前归并区间 [`,e.auxiliary.range[0],`, `,e.auxiliary.range[1],`]`]})]}),b.jsx(`div`,{className:`array-auxiliary-cells`,children:e.auxiliary.values.map((t,n)=>{let r=!e.auxiliary?.range||n>=e.auxiliary.range[0]&&n<=e.auxiliary.range[1],i=e.auxiliary?.active?.includes(n)??!1;return b.jsxs(`div`,{className:`array-auxiliary-cell ${r?`in-range`:`out-of-range`} ${i?`is-active`:``}`,children:[b.jsx(`strong`,{children:t??`·`}),b.jsxs(`small`,{children:[e.auxiliary?.slotName??`temp`,`[`,n,`]`]})]},n)})})]}),e.heldItem&&!e.heapTree&&b.jsxs(`div`,{className:`sort-held-item`,"aria-label":`暂存 ${e.heldItem.label??`temp`} ${e.heldItem.value}`,children:[b.jsxs(`span`,{children:[`暂存 `,e.heldItem.label??`temp`]}),b.jsx(`strong`,{children:e.heldItem.value})]}),l.length>0&&b.jsxs(`div`,{className:`array-change-strip`,"aria-label":`本步数组变化`,children:[b.jsx(`span`,{children:`本步变化`}),l.slice(0,4).map(e=>b.jsx(`code`,{children:e.source===void 0?`A[${e.index}]：${e.wasOccupied?e.oldValue:`空`} → ${e.occupied?e.value:`空`}`:`A[${e.source}] → A[${e.index}]：${e.value}`},e.index))]}),b.jsx(`div`,{className:`visual-legend`,children:(e.legend??[{label:`当前操作`,tone:`current`},{label:`枢轴`,tone:`pivot`},{label:`位置已确定`,tone:`done`}]).map(e=>b.jsxs(`span`,{children:[b.jsx(`i`,{className:`legend-dot ${e.tone}`}),e.label]},e.label))})]})}function oe({input:e,target:t,consumed:n,matched:r,verb:i}){return b.jsx(`div`,{className:`deque-sequence`,"aria-label":`输入和输出进度`,children:[[`输入序列`,e,n,i,`下一项输入`],[`目标输出`,t,r,`已匹配`,`下一项要输出`]].map(([e,t,n,r,i])=>b.jsxs(`div`,{className:`deque-sequence-row`,children:[b.jsxs(`div`,{children:[b.jsx(`strong`,{children:e}),` `,b.jsxs(`small`,{children:[r,` `,n,`/`,t.length]})]}),b.jsx(`ul`,{"aria-label":e,children:t.map((e,t)=>b.jsxs(`li`,{className:t<n?`is-done`:t===n?`is-next`:void 0,"aria-label":`第 ${t+1} 项：${e}，${t<n?r:t===n?i:`等待`}`,children:[t<n?`✓ `:t===n?`→ `:``,e]},t))}),!t.length&&b.jsx(`span`,{children:`空序列`})]},e))})}function se({state:e,view:t}){let n=e.label??`循环队列`,r=e.cells.map((t,n)=>{let r=-Math.PI/2+n*(Math.PI*2/e.cells.length);return[180+Math.cos(r)*116,180+Math.sin(r)*116]});return b.jsxs(`div`,{className:`queue-stage`,role:`group`,"aria-label":`${n}可视化`,children:[e.sequence&&b.jsx(oe,{...e.sequence,verb:`已入队`}),b.jsxs(`svg`,{viewBox:`0 0 360 360`,role:`img`,"aria-label":`${n}的数组槽位、队头和队尾位置`,children:[b.jsx(`circle`,{cx:180,cy:180,r:152,className:`queue-track`}),e.cells.map((n,i)=>{let[a,o]=r[i],s=e.active.includes(i);return b.jsxs(`g`,{transform:`translate(${a} ${o})`,className:`queue-cell ${s?`is-active`:``} ${n===null?`is-empty`:``}`,children:[b.jsx(`circle`,{r:`30`}),b.jsx(`text`,{textAnchor:`middle`,dominantBaseline:`central`,children:n??`—`}),b.jsx(`text`,{className:`queue-index`,textAnchor:`middle`,y:`45`,children:t===`memory`?`0x${(768+i*4).toString(16)}`:`[${i}]`})]},i)}),b.jsxs(`g`,{className:`queue-center`,children:[b.jsx(`text`,{x:180,y:171,textAnchor:`middle`,children:n}),b.jsx(`text`,{x:180,y:194,textAnchor:`middle`,children:`长度 ${(e.rear-e.front+e.cells.length)%e.cells.length}`})]}),[`front`,`rear`].map(t=>{let n=e[t],[i,a]=r[n];return e.front===e.rear?t===`front`?b.jsx(`text`,{x:i,y:a-41,textAnchor:`middle`,className:`queue-pointer front`,children:`front = rear ↓`},t):null:b.jsxs(`text`,{x:i,y:a-41,textAnchor:`middle`,className:`queue-pointer ${t}`,children:[t,` ↓`]},t)})]}),e.removed!==void 0&&b.jsxs(`div`,{className:`queue-removed`,children:[`出队元素 `,b.jsx(`strong`,{children:e.removed})]})]})}function ce({state:e}){return b.jsxs(`div`,{className:`string-stage`,"aria-label":`KMP 字符串可视化`,children:[b.jsx(`div`,{className:`string-row-label`,children:`主串 S`}),b.jsx(`div`,{className:`string-row`,children:e.text.map((t,n)=>b.jsxs(`div`,{className:`char-cell ${e.textActive.includes(n)?`is-active`:``}`,children:[b.jsx(`span`,{children:t}),b.jsx(`small`,{children:n})]},`${t}-${n}`))}),b.jsx(`div`,{className:`string-row-label`,children:`模式串 P`}),b.jsx(`div`,{className:`pattern-viewport`,children:b.jsx(`div`,{className:`string-row pattern-row`,style:{"--offset":e.offset},children:e.pattern.map((t,n)=>b.jsxs(`div`,{className:`char-cell ${e.patternActive.includes(n)?`is-active`:``} ${e.matched.includes(n)?`is-matched`:``}`,children:[b.jsx(`span`,{children:t}),b.jsx(`small`,{children:n})]},`${t}-${n}`))})}),b.jsxs(`div`,{className:`next-strip`,children:[b.jsx(`span`,{children:e.nextLabel??`next`}),e.next.map((t,n)=>b.jsxs(`div`,{className:e.nextActive===n?`active`:``,children:[b.jsx(`small`,{children:n}),b.jsx(`strong`,{children:t})]},n))]}),b.jsx(`div`,{className:`phase-badge phase-${e.phase}`,children:e.phase===`next`?`构造 next 数组`:e.phase===`match`?`模式匹配`:`执行完成`})]})}function le(e){let t=new Map(e.nodes.map(e=>[e.id,e])),n=e.start===void 0?`head`:e.start,r=[],i=new Set,a=n;for(;a&&t.has(a)&&!i.has(a);){let e=t.get(a);r.push(e),i.add(a),a=e.next}let o=new Set(e.nodes.filter(e=>!i.has(e.id)).map(e=>e.id)),s=e.nodes.filter(e=>!i.has(e.id)),c=!0;for(;c&&s.length;){c=!1;for(let e of[...s]){let n=-1;e.prev&&t.has(e.prev)&&(n=r.findIndex(t=>t.id===e.prev))>=0&&(n+=1),n<0&&e.next&&t.has(e.next)&&(n=r.findIndex(t=>t.id===e.next)),n>=0&&(r.splice(n,0,e),s=s.filter(t=>t.id!==e.id),c=!0)}}return r.push(...s),{ordered:r,pendingIds:o}}var D=68,ue=44,O=30,de=98,k=12,A=100,fe=208,pe=300,me=252,he=380,ge=344,_e=326,et=3;function tt(e){let t=v.useRef(null),n=v.useRef(e),[r,i]=v.useState(e);return v.useLayoutEffect(()=>{let r=n.current,a=e=>{n.current=e,i(e)};if(![...e].some(([e,t])=>{let n=r.get(e);return n&&(n.x!==t.x||n.y!==t.y)})||window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){a(e);return}let o=parseFloat(getComputedStyle(t.current).getPropertyValue(`--motion-duration`))||380,s=performance.now(),c,l=t=>{let n=Math.min(1,Math.max(0,(t-s)/o));if(n===1){a(e);return}let i=n*n*(3-2*n);a(new Map([...e].map(([e,t])=>{let n=r.get(e)??t;return[e,{x:n.x+(t.x-n.x)*i,y:n.y+(t.y-n.y)*i}]}))),c=requestAnimationFrame(l)};return c=requestAnimationFrame(l),()=>cancelAnimationFrame(c)},[e]),{board:t,frame:r}}function nt(e,t,n,r=0,i=244){let a=n===`next`?-4:4,o=n===`next`?e.x+D+et:e.x-et,s=n===`next`?t.x-et:t.x+D+et,c=e.y+ue/2+a,l=t.y+ue/2+a;if(r>0){let e=Math.sign(s-o)*Math.min(12,Math.abs(s-o)/4);return`M ${o} ${c} Q ${o+e} ${c} ${o+e} ${c-r} H ${s-e} Q ${s-e} ${l} ${s} ${l}`}if(e.y!==t.y&&(n===`next`?o>s:o<s)){let r=t.y>e.y,i=e.x+(n===`next`?59:9),a=t.x+(n===`next`?9:59),o=e.y+(r?47:-3),s=t.y+(r?-3:47);return`M ${i} ${o} C ${i} ${(o+s)/2} ${a} ${(o+s)/2} ${a} ${s}`}if(n===`next`&&t.y===e.y&&t.x<=e.x)return`M ${o} ${c} V 20 H ${s} V ${l}`;if(n===`prev`&&t.y>=e.y&&t.x>e.x)return`M ${o} ${c} V ${i} H ${s} V ${l}`;let u=o+(s-o)*.45;return`M ${o} ${c} C ${u} ${c} ${u} ${l} ${s} ${l}`}function rt(e,t,n){let r=[],i=e;for(;i&&t.has(i)&&!n.has(i);){let e=t.get(i);n.add(i),r.push(e),i=e.next}return r}function it(e,t){let n=new Set,r=rt(e.start===void 0?`head`:e.start,t,n),i=new Set(n),a=[];for(let n of[e.pointers.p,e.pointers.r]){let e=rt(n,t,i);e.length&&a.push(e)}for(let n of e.nodes){if(i.has(n.id))continue;let e=rt(n.id,t,i);e.length&&a.push(e)}let o=new Map;r.forEach((e,t)=>o.set(e.id,{x:k+t*de,y:A}));let s=0;a.forEach((e,t)=>{t>0&&(s+=1),e.forEach(e=>{o.set(e.id,{x:k+s*de,y:me}),s+=1})});let c=a.flat(),l=[{label:c.length?r.length>1?`已逆置部分`:`HEAD`:`HEAD 链`,nodes:r,y:A,labelY:26}];return c.length&&l.push({label:`未处理部分`,nodes:c,y:me,labelY:348}),{ordered:[...r,...c],pendingIds:new Set,rowNodes:r,target:o,groups:l}}function at(e){if(e.operation===`reverse`&&e.variant===void 0)return it(e,new Map(e.nodes.map(e=>[e.id,e])));let{ordered:t,pendingIds:n}=le(e),r=t.filter(e=>n.has(e.id)),i=t.filter(e=>!n.has(e.id)),a=r.find(t=>(e.variant===`doubly`||e.variant===`circular-doubly`)&&t.id===e.pointers.s),o=a?i.findIndex(t=>t.id===e.pointers.p)+1:-1,s=new Map(i.map((e,t)=>[e.id,{x:k+(t+Number(o>=0&&t>=o))*de,y:A}])),c=new Map(s);return r.forEach(e=>{if(e===a){c.set(e.id,{x:k+o*de,y:fe});return}let t=e.prev?i.findIndex(t=>t.id===e.prev):-1,n=e.next?i.findIndex(t=>t.id===e.next):-1,r=t>=0?t+1:n>=0?n:i.length,l=i[r-1],u=i[r],d=k;l&&u?d=(l?s.get(l.id).x+D:0)+(u?s.get(u.id).x-(l?s.get(l.id).x+D:0):0)/2-D/2:l?d=s.get(l.id).x+D+O:u&&(d=s.get(u.id).x-D-O),c.set(e.id,{x:d,y:fe})}),{ordered:t,pendingIds:n,rowNodes:i,target:c,groups:null}}function ot({state:e,previous:t,view:n}){let{ordered:r,pendingIds:i,rowNodes:a,target:o,groups:s}=v.useMemo(()=>at(e),[e]),{board:c,frame:l}=tt(o),u=new Map([...o].map(([e,t])=>[e,l.get(e)??t])),d=e.variant===`doubly`||e.variant===`circular-doubly`,f=e.variant===`circular-doubly`,p=Math.max(...Array.from(o.values(),e=>e.x+D),...Array.from(u.values()).map(e=>e.x+D),80),m=Math.max(p+k+44,600),h=s?he:f?ge:d||i.size||[...u.values()].some(e=>e.y>A)?pe:190,g=(e,t)=>e.nodes.find(e=>e.id===t)?.address??`NULL`,_=t?Object.keys({...t.pointers,...e.pointers}).flatMap(n=>{let r=t.pointers[n]??null,i=e.pointers[n]??null;return r===i?[]:[`${n}: ${g(t,r)} → ${g(e,i)}`]}):[],y=t?e.nodes.flatMap(n=>{let r=t.nodes.find(e=>e.id===n.id);if(!r)return[];let i=n.id===`head`?`HEAD`:n.value;return[...r.next===n.next?[]:[`${i}.next: ${g(t,r.next)} → ${g(e,n.next)}`],...r.prev===n.prev?[]:[`${i}.prev: ${g(t,r.prev)} → ${g(e,n.prev)}`]]}):[],x=t?t.nodes.filter(t=>!e.nodes.some(e=>e.id===t.id)).map(e=>`${e.address} 已释放`):[],S=[..._,...y,...x],C=new Map;Object.entries(e.pointers).forEach(([e,t])=>{if(!t||!u.has(t))return;let n=C.get(t)??[];n.push(e),C.set(t,n)});let ee=r.flatMap(e=>[`next`,`prev`].flatMap(n=>{let r=e[n];if(!r||!u.has(r))return[];let i=u.get(e.id),a=u.get(r),o=0;if(d&&i.y===a.y)for(let[t,s]of u)t===e.id||t===r||s.x<=Math.min(i.x,a.x)||s.x>=Math.max(i.x,a.x)||(o=Math.max(o,Math.max(0,1-Math.abs(s.y-i.y)/58)*(n===`next`?43:37)));let s=t?.nodes.find(t=>t.id===e.id);return[{key:`${e.id}-${n}-${r}`,kind:n,d:nt(i,a,n,o,f?_e:244),changed:!!s&&s[n]!==r}]})),te=a[a.length-1],ne=te?u.get(te.id):void 0,re=s?r.filter(e=>!e.next&&u.has(e.id)):[],ie=e.variant===`doubly`?`双链表`:e.variant===`circular`?`循环单链表`:e.variant===`circular-doubly`?`循环双链表`:e.variant===`linked-stack`?`链栈`:e.variant===`linked-queue`?`链队列`:`单链表`;return b.jsxs(`div`,{className:`linked-stage ${e.variant?`is-${e.variant}`:``}`,"aria-label":`${ie}可视化`,children:[e.message&&b.jsxs(`div`,{className:`linked-message is-${e.phase??`locate`}`,children:[b.jsx(`span`,{children:e.phase}),b.jsx(`p`,{children:e.message})]}),b.jsx(`div`,{className:`linked-scroll`,tabIndex:0,"aria-label":`${ie}画布，可横向滚动查看全部节点`,children:b.jsxs(`div`,{ref:c,className:`linked-board`,style:{width:m,height:h},children:[b.jsxs(`svg`,{className:`ll-links`,width:m,height:h,"aria-hidden":`true`,children:[b.jsxs(`defs`,{children:[b.jsx(`marker`,{id:`ll-next-arrow`,markerWidth:`9`,markerHeight:`9`,viewBox:`0 0 8 8`,refX:`8`,refY:`4`,orient:`auto`,markerUnits:`userSpaceOnUse`,children:b.jsx(`path`,{d:`M 0 0 L 8 4 L 0 8 Z`,fill:`var(--green-2)`})}),b.jsx(`marker`,{id:`ll-prev-arrow`,markerWidth:`9`,markerHeight:`9`,viewBox:`0 0 8 8`,refX:`8`,refY:`4`,orient:`auto`,markerUnits:`userSpaceOnUse`,children:b.jsx(`path`,{d:`M 0 0 L 8 4 L 0 8 Z`,fill:`var(--orange)`})})]}),ee.map(e=>b.jsx(`path`,{"data-edge":e.key,d:e.d,className:`ll-link ll-link-${e.kind}${e.changed?` is-changed`:``}`,markerEnd:e.kind===`next`?`url(#ll-next-arrow)`:e.kind===`prev`?`url(#ll-prev-arrow)`:void 0},e.key))]}),s?.map(e=>b.jsxs(`div`,{className:`ll-group-label`,style:{left:k,top:e.labelY},children:[b.jsx(`span`,{children:e.label}),b.jsxs(`small`,{children:[e.nodes.length,` 个节点`]})]},e.label)),r.map(e=>{let t=u.get(e.id),r=i.has(e.id),a=C.get(e.id)??[],o=t.y-46;return b.jsxs(`div`,{children:[a.map((e,n)=>b.jsxs(`div`,{className:`ll-pointer`,style:{left:t.x+D/2,top:o-n*18},children:[e,b.jsx(`b`,{children:`↓`})]},e)),b.jsxs(`div`,{"data-node":e.id,className:`ll-node${d?` is-doubly`:``}${e.id===`head`?` is-head`:``}${e.state?` is-${e.state}`:``}${r?` is-pending`:``}`,style:{left:t.x,top:t.y,width:D,height:ue},children:[d&&b.jsx(`span`,{className:`ll-cell ll-cell-prev`,title:`prev`}),b.jsx(`span`,{className:`ll-cell ll-cell-data`,children:e.id===`head`?`HEAD`:e.value}),b.jsx(`span`,{className:`ll-cell ll-cell-next`,title:`next`}),r&&b.jsx(`span`,{className:`ll-pending-badge`,children:`待接入`})]}),b.jsx(`div`,{className:`ll-node-meta`,style:{left:t.x+D/2,top:t.y+ue+28},children:r&&!e.next?`next=NULL`:n===`memory`?e.address:e.id===`head`?`头结点`:`节点 ${e.value}`})]},e.id)}),!s&&te&&ne&&!te.next&&b.jsx(`span`,{className:`ll-null-mark`,style:{left:ne.x+D+8,top:ne.y+14},children:`NULL`}),re.map(e=>{let t=u.get(e.id);return b.jsx(`span`,{className:`ll-null-mark`,style:{left:t.x+D+8,top:t.y+14},children:`NULL`},`null-${e.id}`)})]})}),b.jsxs(`div`,{className:`ll-legend`,"aria-hidden":`true`,children:[d&&b.jsxs(`span`,{children:[b.jsx(`i`,{className:`ll-legend-prev`}),`prev 字段`]}),b.jsxs(`span`,{children:[b.jsx(`i`,{className:`ll-legend-next`}),`next 字段`]}),b.jsxs(`span`,{children:[b.jsx(`i`,{className:`ll-legend-pointer`}),`指针`]}),b.jsxs(`span`,{children:[b.jsx(`i`,{className:`ll-legend-pending`}),`待接入`]})]}),e.variant===`circular`&&b.jsxs(`div`,{className:`circular-link`,children:[b.jsx(`span`,{children:`尾节点.next`}),b.jsx(`b`,{children:`↩ HEAD`}),b.jsx(`small`,{children:`以回到头结点作为遍历结束条件`})]}),e.variant===`circular-doubly`&&b.jsxs(`div`,{className:`circular-link`,children:[b.jsx(`span`,{children:`尾节点.next ↔ 首元.prev`}),b.jsx(`b`,{children:`↩ HEAD`}),b.jsx(`small`,{children:`HEAD.next = 首元，HEAD.prev = 尾元；空表时 HEAD.next = HEAD.prev = HEAD`})]}),e.visited&&e.visited.length>0&&b.jsxs(`div`,{className:`linked-visited`,children:[b.jsx(`span`,{children:`访问序列`}),b.jsx(`code`,{children:e.visited.join(` → `)})]}),S.length>0&&b.jsxs(`div`,{className:`pointer-diff-panel`,"aria-label":`本步指针变化`,children:[b.jsx(`span`,{children:`指针变化`}),S.slice(0,5).map(e=>b.jsx(`code`,{children:e},e))]}),n===`memory`&&b.jsxs(`div`,{className:`memory-note`,children:[b.jsx(`span`,{children:`栈变量`}),Object.entries(e.pointers).map(([t,n])=>b.jsxs(`code`,{children:[t,` = `,e.nodes.find(e=>e.id===n)?.address??`NULL`]},t))]})]})}function st(e){let t=new Map(e.nodes.map(e=>[e.id,e])),n=[],r=new Set,i=(e,a)=>{if(!e||r.has(e)||!t.has(e))return;r.add(e);let o=t.get(e);i(o.left,a+1),n.push({id:e,depth:a}),i(o.right,a+1)};i(e.root,0),e.nodes.forEach(e=>{r.has(e.id)||n.push({id:e.id,depth:0})});let a=500/Math.max(n.length,1);return Object.fromEntries(n.map((e,t)=>[e.id,[50+a/2+t*a,52+e.depth*88]]))}function ct({state:e,reference:t,view:n}){let r=new Map(e.nodes.map(e=>[e.id,e])),i=st(e),a=JSON.stringify(i),[o,s]=v.useState(i),c=v.useRef(o),l=v.useRef(null);v.useLayoutEffect(()=>{let e=c.current,t=i,n=new Set([...Object.keys(e),...Object.keys(t)]),r=Object.fromEntries([...n].map(n=>[n,e[n]??t[n]])),a=Object.fromEntries([...n].map(n=>[n,t[n]??e[n]])),o=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,u=l.current?getComputedStyle(l.current).getPropertyValue(`--motion-duration`).trim():`380ms`,d=Number.parseFloat(u)||380,f=o?0:u.endsWith(`s`)&&!u.endsWith(`ms`)?d*1e3:d,p=0,m=0,h=e=>{c.current=e,s(e)};if(f<=0||JSON.stringify(r)===JSON.stringify(a)){h(t);return}let g=e=>{m||=e;let i=Math.min(1,(e-m)/f),o=1-(1-i)**3,s=Object.fromEntries([...n].map(e=>{let t=r[e],n=a[e];return[e,[t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o]]}));h(s),i<1?p=requestAnimationFrame(g):h(t)};return p=requestAnimationFrame(g),()=>cancelAnimationFrame(p)},[a]);let u=[],d=e=>[...e.left&&e.ltag!==1?[e.left]:[],...e.right&&e.rtag!==1?[e.right]:[]];e.nodes.forEach(e=>{d(e).forEach(t=>u.push([e.id,t]))});let f=t?st(t):{},p=[],m=e.nodes.flatMap(e=>[...e.ltag===1&&(e.threadLeft??e.left)?[{from:e.id,to:e.threadLeft??e.left,side:`prev`}]:[],...e.rtag===1&&(e.threadRight??e.right)?[{from:e.id,to:e.threadRight??e.right,side:`next`}]:[]]);return t?.nodes.forEach(e=>{e.left&&e.ltag!==1&&p.push([e.id,e.left]),e.right&&e.rtag!==1&&p.push([e.id,e.right])}),b.jsxs(`div`,{className:`tree-stage ${e.variant?`is-${e.variant}`:``}`,"aria-label":e.variant===`red-black`?`红黑树可视化`:e.variant===`bst`?`二叉搜索树可视化`:e.variant===`threaded`?`线索二叉树可视化`:`二叉树可视化`,children:[e.message&&b.jsxs(`div`,{className:`tree-message is-${e.phase??`search`}`,children:[b.jsx(`span`,{children:e.phase}),b.jsx(`p`,{children:e.message})]}),e.rebuild&&b.jsx(`div`,{className:`deque-sequence`,"aria-label":`当前递归区间`,children:[[e.rebuild.mode,e.rebuild.order,e.rebuild.orderStart,e.rebuild.orderStart+e.rebuild.hi-e.rebuild.lo],[`中序`,e.rebuild.inorder,e.rebuild.lo,e.rebuild.hi]].map(([t,n,r,i])=>b.jsxs(`div`,{className:`deque-sequence-row`,children:[b.jsxs(`strong`,{children:[t,` [`,r,`, `,i,`)`]}),b.jsx(`ul`,{"aria-label":`${t}区间`,children:n.map((n,a)=>b.jsxs(`li`,{className:a<r||a>=i?`is-outside`:t===`中序`&&a===e.rebuild?.split?`is-next`:void 0,children:[n,b.jsxs(`small`,{children:[` [`,a,`]`]})]},a))})]},t))}),b.jsxs(`svg`,{ref:l,viewBox:`0 0 600 ${e.rebuild?Math.max(360,...Object.values(i).map(([,e])=>e+45)):360}`,role:`img`,"aria-label":`${e.variant===`threaded`?`中序线索二叉树`:e.variant===`red-black`?`红黑树`:e.variant===`bst`?`二叉搜索树`:`二叉树`}节点与指针结构`,children:[e.variant===`threaded`&&b.jsxs(`defs`,{children:[b.jsx(`marker`,{id:`thread-arrow-prev`,markerWidth:`7`,markerHeight:`7`,refX:`6`,refY:`3.5`,orient:`auto`,children:b.jsx(`path`,{d:`M0,0 L7,3.5 L0,7 z`})}),b.jsx(`marker`,{id:`thread-arrow-next`,markerWidth:`7`,markerHeight:`7`,refX:`6`,refY:`3.5`,orient:`auto`,children:b.jsx(`path`,{d:`M0,0 L7,3.5 L0,7 z`})})]}),t&&b.jsxs(`g`,{className:`tree-reference`,"aria-label":`旋转前结构`,children:[p.map(([e,t])=>{let[n,r]=f[e],[i,a]=f[t];return b.jsx(`line`,{x1:n,y1:r+20,x2:i,y2:a-20},`old-${e}-${t}`)}),t.nodes.map(e=>{let[t,n]=f[e.id];return b.jsxs(`g`,{transform:`translate(${t} ${n})`,children:[b.jsx(`circle`,{r:`21`}),b.jsx(`text`,{textAnchor:`middle`,dominantBaseline:`central`,children:e.value})]},`old-${e.id}`)})]}),u.map(([e,t])=>{let[n,r]=o[e]??i[e],[a,s]=o[t]??i[t];return b.jsx(`line`,{"data-edge":`${e}-${t}`,x1:n,y1:r+22,x2:a,y2:s-22,className:`tree-edge`},`${e}-${t}`)}),m.map(({from:e,to:t,side:n})=>{let[r,a]=o[e]??i[e],[s,c]=o[t]??i[t],l=n===`prev`?42:-42;return b.jsx(`path`,{d:`M ${r} ${a} Q ${(r+s)/2} ${(a+c)/2+l} ${s} ${c}`,className:`tree-thread is-${n}`,markerEnd:`url(#thread-arrow-${n})`},`thread-${n}-${e}-${t}`)}),e.nodes.map(t=>{let[a,s]=o[t.id]??i[t.id];return b.jsxs(`g`,{transform:`translate(${a} ${s})`,className:`tree-node-group is-${t.state??`idle`} ${t.color?`color-${t.color}`:``}`,children:[b.jsx(`circle`,{r:`25`}),b.jsx(`text`,{textAnchor:`middle`,dominantBaseline:`central`,children:t.value}),e.variant===`threaded`&&b.jsx(`text`,{className:`tree-tag`,textAnchor:`middle`,y:`38`,children:`L${t.ltag??`-`} R${t.rtag??`-`}`}),n===`memory`&&b.jsx(`text`,{className:`tree-address`,textAnchor:`middle`,y:e.variant===`threaded`?50:40,children:`0x${(512+[...r.keys()].indexOf(t.id)*24).toString(16)}`})]},t.id)})]}),t&&b.jsxs(`div`,{className:`tree-transition-note`,children:[b.jsx(`span`,{children:`虚线：旋转前`}),b.jsx(`strong`,{children:`实线：旋转后`})]}),e.variant===`threaded`&&b.jsxs(`div`,{className:`thread-legend`,children:[b.jsxs(`span`,{children:[b.jsx(`i`,{className:`child`}),`孩子指针（tag=0）`]}),b.jsxs(`span`,{children:[b.jsx(`i`,{className:`prev`}),`前驱线索`]}),b.jsxs(`span`,{children:[b.jsx(`i`,{className:`next`}),`后继线索`]})]}),e.invariants&&b.jsxs(`div`,{className:`tree-invariants`,"aria-label":`树性质校验`,children:[b.jsxs(`div`,{className:e.invariants.validBst?`pass`:`fail`,children:[b.jsx(`small`,{children:`BST 次序`}),b.jsx(`strong`,{children:e.invariants.validBst?`✓`:`×`})]}),e.variant===`red-black`&&b.jsxs(b.Fragment,{children:[b.jsxs(`div`,{className:e.invariants.rootBlack?`pass`:`fail`,children:[b.jsx(`small`,{children:`根为黑`}),b.jsx(`strong`,{children:e.invariants.rootBlack?`✓`:`×`})]}),b.jsxs(`div`,{className:e.invariants.noRedRed?`pass`:`fail`,children:[b.jsx(`small`,{children:`无红红`}),b.jsx(`strong`,{children:e.invariants.noRedRed?`✓`:`×`})]}),b.jsxs(`div`,{className:e.invariants.equalBlackHeight?`pass`:`fail`,children:[b.jsx(`small`,{children:`等黑高`}),b.jsx(`strong`,{children:e.invariants.equalBlackHeight?`✓ ${e.invariants.blackHeight}`:`×`})]})]})]}),b.jsxs(`div`,{className:`visited-sequence`,children:[b.jsx(`span`,{children:e.sequenceLabel??`访问序列`}),b.jsx(`strong`,{children:e.visited.length?e.visited.join(` → `):`尚未访问节点`})]})]})}function lt({state:e,variables:t}){let n=e.nodes.some(e=>e.distance!==void 0),r=e.edges.some(e=>e.state&&e.state!==`idle`),i=t?.queue??t?.stack,a=t?.stack===void 0?`队列`:`递归栈`;return b.jsxs(`div`,{className:`graph-stage`,"aria-label":`图算法可视化`,children:[b.jsxs(`svg`,{viewBox:`0 0 600 350`,role:`img`,"aria-label":`图的顶点、边与当前算法状态`,children:[e.edges.map(t=>{let n=e.nodes.find(e=>e.id===t.from),r=e.nodes.find(e=>e.id===t.to),i=(n.x+r.x)/2,a=(n.y+r.y)/2;return b.jsxs(`g`,{"data-edge":`${t.from}-${t.to}`,className:`graph-edge is-${t.state??`idle`}`,children:[b.jsx(`line`,{x1:n.x,y1:n.y,x2:r.x,y2:r.y}),b.jsx(`circle`,{cx:i,cy:a,r:`11`}),b.jsx(`text`,{x:i,y:a,textAnchor:`middle`,dominantBaseline:`central`,children:t.weight})]},`${t.from}-${t.to}`)}),e.nodes.map(e=>b.jsxs(`g`,{transform:`translate(${e.x} ${e.y})`,className:`graph-node is-${e.state??`idle`}`,children:[b.jsx(`circle`,{r:`27`}),b.jsx(`text`,{textAnchor:`middle`,dominantBaseline:`central`,children:e.label}),e.distance!==void 0&&b.jsxs(`text`,{className:`graph-distance`,textAnchor:`middle`,y:`44`,children:[`dist=`,e.distance===null?`∞`:e.distance]})]},e.id))]}),r&&b.jsxs(`div`,{className:`graph-edge-legend`,"aria-label":`边状态图例`,children:[e.edges.some(e=>e.state===`checking`)&&b.jsxs(`span`,{children:[b.jsx(`i`,{className:`checking`}),`正在考察`]}),e.edges.some(e=>e.state===`selected`)&&b.jsxs(`span`,{children:[b.jsx(`i`,{className:`selected`}),e.mst?`已选择边`:n?`最短路径树边`:`遍历树边`]}),e.edges.some(e=>e.state===`rejected`)&&b.jsxs(`span`,{children:[b.jsx(`i`,{className:`rejected`}),e.mst?`已跳过边`:`非树边`]})]}),b.jsx(`div`,{className:`graph-aux-panel`,"aria-label":`图算法辅助状态`,children:e.mst?b.jsxs(`div`,{className:`mst-panel`,children:[b.jsx(`div`,{className:`mst-candidates`,"aria-label":`候选边与已处理边`,children:e.mst.candidates.length?e.mst.candidates.map(e=>b.jsxs(`code`,{className:e.status,children:[e.label,`:`,e.weight]},e.id)):b.jsx(`code`,{children:`候选边为空`})}),b.jsx(`div`,{className:`mst-components`,"aria-label":`连通分量`,children:e.mst.components.map((e,t)=>b.jsx(`code`,{children:`{${e.join(`,`)}}`},`${t}-${e.join(``)}`))}),b.jsxs(`div`,{className:`mst-message`,children:[b.jsx(`span`,{children:e.mst.message}),b.jsxs(`strong`,{children:[`总权值 `,e.mst.totalWeight]})]})]}):n?b.jsxs(b.Fragment,{children:[b.jsx(`span`,{children:`距离表`}),b.jsx(`div`,{className:`distance-table`,children:e.nodes.map(e=>b.jsxs(`div`,{className:e.state===`visited`?`final`:``,children:[b.jsx(`small`,{children:e.label}),b.jsx(`strong`,{children:e.distance===null?`∞`:e.distance}),b.jsx(`i`,{children:e.distance===null?`未发现`:e.state===`visited`?`已确定`:e.state===`active`?`当前`:`候选`}),e.predecessor!==void 0&&b.jsxs(`small`,{className:`distance-predecessor`,children:[`前驱 `,e.predecessor??`—`]})]},e.id))})]}):b.jsxs(b.Fragment,{children:[b.jsx(`span`,{children:a}),b.jsx(`strong`,{children:i===void 0||i===``?`空`:String(i)}),b.jsxs(`small`,{children:[`已访问 `,e.sequence.length,` / `,e.nodes.length]})]})}),b.jsxs(`div`,{className:`visited-sequence`,children:[b.jsx(`span`,{children:e.sequenceLabel}),b.jsx(`strong`,{children:e.sequence.length?e.sequence.join(` → `):e.sequenceLabel.includes(`边`)?`尚未选择边`:`尚未确定顶点`})]})]})}function ut({state:e}){let t=e.mode===`matrix`?`邻接矩阵`:e.mode===`adjacency-list`?`邻接表`:e.mode===`orthogonal-list`?`十字链表`:`邻接多重表`;return b.jsxs(`div`,{className:`graph-storage-stage`,"aria-label":`${t}可视化`,children:[b.jsx(`div`,{className:`graph-storage-graph`,children:b.jsxs(`svg`,{viewBox:`0 0 600 350`,role:`img`,"aria-label":e.directed?`有向图`:`无向图`,children:[b.jsx(`defs`,{children:b.jsx(`marker`,{id:`storage-arrow`,viewBox:`0 0 10 10`,refX:`8`,refY:`5`,markerWidth:`5`,markerHeight:`5`,orient:`auto-start-reverse`,children:b.jsx(`path`,{d:`M 0 0 L 10 5 L 0 10 z`})})}),e.edges.map((t,n)=>{let r=e.nodes.find(e=>e.id===t.from),i=e.nodes.find(e=>e.id===t.to),a=(r.x+i.x)/2,o=(r.y+i.y)/2,s=i.x-r.x,c=i.y-r.y,l=Math.hypot(s,c)||1,u=e.directed?i.x-s/l*31:i.x,d=e.directed?i.y-c/l*31:i.y;return b.jsxs(`g`,{className:`graph-edge is-${t.state??`idle`}`,children:[b.jsx(`line`,{x1:r.x,y1:r.y,x2:u,y2:d,markerEnd:e.directed?`url(#storage-arrow)`:void 0}),b.jsx(`circle`,{cx:a,cy:o,r:`11`}),b.jsx(`text`,{x:a,y:o,textAnchor:`middle`,dominantBaseline:`central`,children:t.weight}),b.jsx(`title`,{children:`e${n}: ${t.from}${e.directed?`→`:`—`}${t.to}`})]},`${t.from}-${t.to}`)}),e.nodes.map(e=>b.jsxs(`g`,{transform:`translate(${e.x} ${e.y})`,className:`graph-node is-${e.state??`idle`}`,children:[b.jsx(`circle`,{r:`27`}),b.jsx(`text`,{textAnchor:`middle`,dominantBaseline:`central`,children:e.label})]},e.id))]})}),b.jsxs(`section`,{className:`storage-representation`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:t}),b.jsx(`span`,{children:e.directed?`有向图 · 每条弧一份记录`:e.mode===`matrix`?`无向图 · 矩阵对称写入`:e.mode===`adjacency-list`?`无向图 · 每条边两个表节点`:`无向图 · 每条边一份记录`})]}),e.matrix&&b.jsxs(`div`,{className:`storage-matrix`,style:{"--storage-size":e.headers.length},children:[b.jsx(`b`,{}),e.headers.map(e=>b.jsx(`b`,{children:e},`h-${e}`)),e.matrix.flatMap((t,n)=>[b.jsx(`b`,{children:e.headers[n]},`r-${n}`),...t.map((t,r)=>{let i=e.headers[n],a=e.headers[r],o=e.activeCell?e.activeCell[0]===i&&e.activeCell[1]===a:i!==a&&e.activeVertices.includes(i)&&e.activeVertices.includes(a);return b.jsx(`code`,{"data-cell":`${i}-${a}`,className:o?`active`:``,children:t},`${n}-${r}`)})])]}),e.lists&&b.jsx(`div`,{className:`storage-lists`,children:e.lists.map(t=>b.jsxs(`div`,{"data-vertex":t.vertex,className:!e.activeListItem&&e.activeVertices.includes(t.vertex)?`active`:``,children:[b.jsx(`b`,{children:t.vertex}),b.jsx(`span`,{children:`firstarc`}),t.items.length?t.items.map((n,r)=>b.jsx(`code`,{className:e.activeListItem?.[0]===t.vertex&&n.startsWith(`${e.activeListItem[1]}(`)?`active`:``,children:n},`${t.vertex}-${n}-${r}`)):b.jsx(`i`,{children:`NULL`})]},t.vertex))}),e.orthogonalHeads&&b.jsx(`div`,{className:`storage-heads`,"aria-label":`十字链表顶点入口`,children:e.orthogonalHeads.map(({vertex:e,firstout:t,firstin:n})=>b.jsxs(`div`,{"data-vertex":e,children:[b.jsx(`b`,{children:e}),b.jsxs(`code`,{children:[`firstout=`,t]}),b.jsxs(`code`,{children:[`firstin=`,n]})]},e))}),e.records&&b.jsx(`div`,{className:`storage-records`,children:e.records.length?e.records.map(t=>b.jsxs(`div`,{"data-record":t.id,className:e.activeRecords.includes(t.id)?`active`:``,children:[b.jsx(`b`,{children:t.id}),t.fields.map(e=>b.jsx(`code`,{children:e},e))]},t.id)):b.jsx(`p`,{children:`尚未建立边记录`})}),e.degrees&&b.jsx(`div`,{className:`storage-summary`,"aria-label":`各顶点度数`,children:e.degrees.map(({vertex:e,degree:t})=>b.jsxs(`code`,{"data-degree":e,children:[e,`: `,t]},e))}),e.neighbors&&b.jsxs(`div`,{className:`storage-summary`,"aria-label":`已输出的邻接点`,children:[`邻接点：`,e.neighbors.join(` → `)||`空`]}),b.jsx(`footer`,{children:e.message})]})]})}var dt=48,ft=78,pt=82,mt=55,ht=-22,gt=52;function _t(e){let t=new Map(e.nodes.map(e=>[e.id,e])),n=e.nodes.filter(e=>!e.left&&!e.right).map(e=>e.id),r=new Map(n.map((e,t)=>[e,t])),i=new Map,a=e=>{let n=i.get(e);if(n!==void 0)return n;let o=t.get(e),s=o?o.left?Math.min(a(o.left),o.right?a(o.right):2**53-1):r.get(e)??2**53-1:2**53-1;return i.set(e,s),s},o=[...e.roots].filter(e=>t.has(e)).sort((e,t)=>a(e)-a(t)||e.localeCompare(t)),s={},c=[],l=(e,n)=>{let r=t.get(e);if(!r)return 0;let i=[r.left,r.right].filter(e=>!!e&&t.has(e)),a;return i.length?a=i.map(e=>l(e,n+1)).reduce((e,t)=>e+t,0)/i.length:(a=mt+c.length*pt,c.push(e)),s[e]={x:a,y:dt+n*ft},a};o.forEach(e=>l(e,0));let u=Math.max(1,c.length);return{positions:s,rootOrder:o,leafOrder:c,width:Math.max(600,u*pt+50),height:Math.max(230,...Object.values(s).map(e=>e.y+22+26))+48}}function en(e,t,n,r=22){let i=e[t],a=e[n];if(!i||!a)return null;let o=a.x-i.x,s=a.y-i.y,c=Math.hypot(o,s);return c<=r*2+.001?{x1:i.x,y1:i.y,x2:a.x,y2:a.y}:{x1:i.x+o/c*r,y1:i.y+s/c*r,x2:a.x-o/c*r,y2:a.y-s/c*r}}function tn(e,t,n,r=420){let i=n.positions;if(!(e&&Object.keys(e).length)){let e={};return Object.keys(i).forEach(t=>{e[t]={...i[t]}}),{from:e,to:i,created:[],duration:r,segments:[]}}let a=new Map(t.nodes.map(e=>[e.id,e])),o={},s=[];return Object.keys(i).forEach(t=>{let n=e?.[t];if(n){o[t]={...n};return}let r=a.get(t);o[t]=r?function(e,t){return e.left||e.right?{x:t.x,y:ht}:{...t}}(r,i[t]):{...i[t]},(r?.left||r?.right)&&s.push(t)}),{from:o,to:i,created:s,duration:r,segments:Object.keys(i).filter(e=>{let t=o[e],n=i[e];return Math.abs(t.x-n.x)>.01||Math.abs(t.y-n.y)>.01}).map(e=>({id:e,from:{...o[e]},to:{...i[e]},duration:r}))}}function nn(e){let t=Object.keys(e);for(let n=0;n<80;n+=1){let n=!1;for(let r=0;r<t.length;r+=1)for(let i=r+1;i<t.length;i+=1){let a=e[t[r]],o=e[t[i]],s=o.x-a.x,c=o.y-a.y,l=Math.hypot(s,c);if(l>=gt)continue;n=!0,l<.001&&(s=0,c=1,l=1);let u=(gt-l)/2,d=s/l,f=c/l;a.x-=d*u,a.y-=f*u,o.x+=d*u,o.y+=f*u}if(!n)return}}function rn(e,t){if(t>=1)return e.to;if(t<=0)return e.from;let n=t*t*(3-2*t),r={};return Object.keys(e.to).forEach(t=>{let i=e.from[t]??e.to[t],a=e.to[t];r[t]={x:i.x+(a.x-i.x)*n,y:i.y+(a.y-i.y)*n}}),nn(r),r}function an({state:e}){let t=t=>e.blocks.find(e=>t>=e.start&&t<=e.end);return b.jsxs(`div`,{className:`search-stage mode-${e.mode}`,"aria-label":`顺序查找与分块查找可视化`,children:[e.mode===`block`&&b.jsxs(`section`,{className:`search-index`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:`索引表`}),b.jsx(`small`,{children:`按块最大关键字递增`})]}),b.jsx(`div`,{children:e.blocks.map(t=>b.jsxs(`span`,{className:`${t.state} ${e.indexActive===t.id?`active`:``}`,children:[b.jsxs(`b`,{children:[`块 `,t.id+1]}),b.jsxs(`code`,{children:[`max `,t.max]}),b.jsxs(`i`,{children:[`[`,t.start,`, `,t.end,`]`]})]},t.id))})]}),b.jsx(`div`,{className:`search-array`,tabIndex:0,"aria-label":`待查找序列，可横向滚动`,children:e.values.map((n,r)=>{let i=t(r);return b.jsxs(`div`,{className:`${e.active.includes(r)?`active`:``} ${e.scanned.includes(r)?`scanned`:``} ${e.sentinelIndex===r?`sentinel`:``} ${i?`block-${i.id%4}`:``}`,children:[b.jsx(`span`,{children:n}),b.jsx(`small`,{children:e.sentinelIndex===r?`哨兵`:`[${e.mode===`sequential`?r-1:r}]`}),i&&r===i.start&&b.jsxs(`i`,{children:[`块 `,i.id+1]})]},r)})}),b.jsxs(`div`,{className:`search-message ${e.phase}`,children:[b.jsx(`b`,{children:e.phase}),b.jsx(`span`,{children:e.message})]}),b.jsxs(`section`,{className:`search-metrics`,children:[b.jsxs(`div`,{children:[b.jsx(`small`,{children:`目标 key`}),b.jsx(`strong`,{children:e.key})]}),b.jsxs(`div`,{children:[b.jsx(`small`,{children:`索引比较`}),b.jsx(`strong`,{children:e.indexComparisons})]}),b.jsxs(`div`,{children:[b.jsx(`small`,{children:`数据比较`}),b.jsx(`strong`,{children:e.dataComparisons})]}),b.jsxs(`div`,{children:[b.jsx(`small`,{children:`总比较`}),b.jsx(`strong`,{children:e.comparisons})]}),b.jsxs(`div`,{className:`asl`,children:[b.jsx(`small`,{children:`平均查找长度`}),b.jsx(`code`,{children:e.asl})]})]})]})}function on({state:e}){let t=new Set(e.processedEdges),n=new Map(e.indegree.map(e=>[e.vertex,e])),r=(t,n)=>{let r=e.nodes.find(e=>e.id===t),i=e.nodes.find(e=>e.id===n),a=i.x-r.x,o=i.y-r.y,s=Math.hypot(a,o)||1;return{x1:r.x+a/s*24,y1:r.y+o/s*24,x2:i.x-a/s*30,y2:i.y-o/s*30}};return b.jsxs(`div`,{className:`dag-stage`,"aria-label":`拓扑排序与关键路径可视化`,children:[b.jsx(`div`,{className:`dag-graph`,tabIndex:0,"aria-label":`拓扑排序图，可滚动查看完整结构`,children:b.jsxs(`svg`,{viewBox:`15 35 550 250`,role:`img`,"aria-label":`AOV 与 AOE 有向图`,children:[b.jsx(`defs`,{children:[`ordinary`,`processed`,`active`,`residual`].map(e=>b.jsx(`marker`,{id:`dag-arrow-${e}`,className:e,markerWidth:`8`,markerHeight:`8`,refX:`7`,refY:`4`,orient:`auto`,children:b.jsx(`path`,{d:`M0,0 L8,4 L0,8 z`})},e))}),e.edges.map(n=>{let i=`${n.from}-${n.to}`,a=r(n.from,n.to),o=t.has(i),s=n.state===`checking`||n.state===`selected`?`active`:n.state===`rejected`?`residual`:o?`processed`:`ordinary`;return b.jsxs(`g`,{className:`${n.state??`idle`}${o?` processed`:``}`,"data-edge":i,"data-processed":o||void 0,children:[b.jsx(`line`,{...a,markerEnd:`url(#dag-arrow-${s})`}),e.mode===`critical`&&b.jsx(`text`,{x:(a.x1+a.x2)/2,y:(a.y1+a.y2)/2-6,children:n.weight}),b.jsxs(`title`,{children:[n.from,` → `,n.to,o?`（已处理）`:n.state===`rejected`?`（残余边）`:``]})]},i)}),e.nodes.map(t=>{let r=n.get(t.id);return b.jsxs(`g`,{className:t.state??`idle`,transform:`translate(${t.x} ${t.y})`,children:[b.jsx(`circle`,{r:`22`}),b.jsx(`text`,{y:`5`,children:t.label}),(e.mode===`topological`||[`indegree`,`enqueue`,`remove`,`decrement`,`failure`].includes(e.phase))&&b.jsx(`text`,{className:`dag-degree-label${r.changed?` changed`:``}`,y:`-28`,children:r.before===void 0?`入度 ${r.value}`:`${r.before} → ${r.value}`})]},t.id)})]})}),b.jsxs(`div`,{className:`dag-message ${e.hasCycle?`danger`:``}`,children:[b.jsx(`b`,{children:e.phase}),b.jsx(`span`,{children:e.message})]}),b.jsxs(`section`,{className:`dag-indegree`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:`入度表`}),b.jsx(`small`,{children:e.phase===`indegree`?`正在统计，不入队`:`虚线表示已处理的边`})]}),b.jsx(`div`,{children:e.indegree.map(t=>b.jsxs(`span`,{className:t.changed?`changed`:e.zeroSet.includes(t.vertex)?`zero`:``,"data-vertex":t.vertex,"data-value":t.value,children:[b.jsx(`b`,{children:t.vertex}),b.jsx(`code`,{children:t.before===void 0?t.value:`${t.before} → ${t.value}`})]},t.vertex))})]}),b.jsxs(`section`,{className:`dag-sequences`,children:[b.jsxs(`div`,{children:[b.jsx(`small`,{children:`零入度队列（左队头 · 右队尾）`}),b.jsx(`p`,{children:e.zeroSet.length?e.zeroSet.map(e=>b.jsx(`b`,{children:e},e)):b.jsx(`i`,{children:`空`})})]}),b.jsxs(`div`,{children:[b.jsx(`small`,{children:`拓扑序列`}),b.jsx(`p`,{children:e.topoOrder.length?e.topoOrder.map((t,n)=>b.jsxs(`span`,{children:[b.jsx(`b`,{children:t}),n<e.topoOrder.length-1&&b.jsx(`i`,{children:`→`})]},t)):b.jsx(`i`,{children:`等待输出`})})]})]}),e.mode===`critical`&&b.jsxs(b.Fragment,{children:[b.jsxs(`section`,{className:`dag-times`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:`事件时间`}),b.jsx(`small`,{children:`正向 ve / 逆向 vl`})]}),b.jsx(`div`,{children:e.nodes.map(t=>b.jsxs(`span`,{className:e.activeVertices.includes(t.id)?`active`:``,children:[b.jsx(`b`,{children:t.id}),b.jsxs(`code`,{children:[`ve `,e.ve[t.id]??`—`]}),b.jsxs(`code`,{children:[`vl `,e.vl[t.id]??`—`]})]},t.id))})]}),b.jsxs(`section`,{className:`dag-activities`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:`活动余量`}),b.jsx(`small`,{children:`e = l 即关键`})]}),b.jsx(`div`,{children:e.activities.map(e=>b.jsxs(`span`,{className:e.critical?`critical`:e.slack===null?``:`calculated`,children:[b.jsxs(`b`,{children:[e.label,b.jsx(`i`,{children:e.duration})]}),b.jsxs(`code`,{children:[`e `,e.earliest??`—`]}),b.jsxs(`code`,{children:[`l `,e.latest??`—`]}),b.jsxs(`code`,{children:[`余量 `,e.slack??`—`]})]},e.id))})]})]})]})}function sn({state:e}){let t=new Set(e.route.slice(0,-1).map((t,n)=>`${t}-${e.route[n+1]}`)),n=(t,n)=>{let r=e.nodes.find(e=>e.id===t),i=e.nodes.find(e=>e.id===n),a=i.x-r.x,o=i.y-r.y,s=Math.hypot(a,o)||1,c=e.directed?29:24;return{x1:r.x+a/s*24,y1:r.y+o/s*24,x2:i.x-a/s*c,y2:i.y-o/s*c}},r=(n,r)=>t.has(`${n}-${r}`)||!e.directed&&t.has(`${r}-${n}`),i=(t,n,r=!1)=>b.jsxs(`section`,{className:`floyd-matrix-panel ${r?`path`:`dist`}`,tabIndex:0,"aria-label":`${t}矩阵，可横向滚动查看`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:t}),b.jsx(`small`,{children:r?`下一跳`:`最短距离`})]}),b.jsxs(`div`,{className:`floyd-matrix`,style:{gridTemplateColumns:`36px repeat(${e.vertices.length}, minmax(42px, 1fr))`},children:[b.jsx(`i`,{}),e.vertices.map((t,n)=>b.jsx(`b`,{className:e.k===n?`pivot`:``,children:t},`col-${t}`)),n.flatMap((t,n)=>[b.jsx(`b`,{className:e.k===n?`pivot`:``,children:e.vertices[n]},`row-${n}`),...t.map((t,r)=>{let i=e.active?.[0]===n&&e.active?.[1]===r,a=!i&&e.via&&(r===e.via[1]&&n===e.via[0]||n===e.via[1]&&r===e.via[2]);return b.jsx(`span`,{className:`${i?`active`:``} ${a?`via`:``} ${t===null?`infinite`:``}`,children:t===null?`∞`:t},`${n}-${r}`)})])]})]});return b.jsxs(`div`,{className:`floyd-stage`,"aria-label":`Floyd 多源最短路可视化`,children:[b.jsx(`div`,{className:`floyd-graph`,children:b.jsxs(`svg`,{viewBox:`35 25 530 305`,role:`img`,"aria-label":e.directed?`有向带权图`:`无向带权图`,children:[b.jsx(`defs`,{children:b.jsx(`marker`,{id:`floyd-arrow`,markerWidth:`8`,markerHeight:`8`,refX:`7`,refY:`4`,orient:`auto`,children:b.jsx(`path`,{d:`M0,0 L8,4 L0,8 z`})})}),e.edges.map(t=>{let i=n(t.from,t.to),a=r(t.from,t.to);return b.jsxs(`g`,{className:a?`route`:``,children:[b.jsx(`line`,{...i,markerEnd:e.directed?`url(#floyd-arrow)`:void 0}),b.jsx(`text`,{x:(i.x1+i.x2)/2,y:(i.y1+i.y2)/2-7,children:t.weight})]},`${t.from}-${t.to}`)}),e.nodes.map(t=>b.jsxs(`g`,{className:e.route.includes(t.id)?`route`:e.k>=0&&e.vertices[e.k]===t.id?`pivot`:``,transform:`translate(${t.x} ${t.y})`,children:[b.jsx(`circle`,{r:`22`}),b.jsx(`text`,{y:`5`,children:t.label})]},t.id))]})}),b.jsxs(`div`,{className:`floyd-status ${e.negativeCycle?`danger`:``}`,children:[b.jsx(`b`,{children:e.phase===`init`?`初始化`:e.phase===`complete`?`计算完成`:e.negativeCycle?`负环检测`:`当前 k = ${e.vertices[e.k]}`}),b.jsx(`span`,{children:e.message})]}),b.jsxs(`div`,{className:`floyd-matrices`,children:[i(`dist`,e.dist),i(`path`,e.path,!0)]}),b.jsxs(`div`,{className:`floyd-comparison ${e.updated?`updated`:``}`,children:[b.jsx(`small`,{children:`状态转移`}),b.jsx(`code`,{children:e.comparison})]}),e.route.length>0&&b.jsxs(`div`,{className:`floyd-route`,children:[b.jsx(`small`,{children:`恢复路径`}),e.route.map((t,n)=>b.jsxs(`span`,{children:[b.jsx(`b`,{children:t}),n<e.route.length-1&&b.jsx(`i`,{children:`→`})]},`${t}-${n}`))]})]})}function cn({state:e}){let t=e.mode??`infix`,n=(e,t,n,r,i,a)=>b.jsxs(`section`,{className:`expression-stack-panel ${e===`operator`?`operator-stack`:`operand-stack`} ${r?`is-active`:`is-unused`}`,"data-stack-panel":e,"aria-label":t,children:[b.jsx(`small`,{children:t}),r?b.jsxs(b.Fragment,{children:[b.jsxs(`div`,{className:`stack-frame`,"data-stack":e,children:[b.jsx(`span`,{className:`stack-cap top`,children:`栈顶 / TOP`}),b.jsx(`div`,{className:`vertical-stack ${e===`operand`?`operands`:``} ${n.length?``:`is-empty`}`,role:`list`,"aria-label":`${t}（从栈顶到栈底）`,children:n.length?[...n].reverse().map((e,t)=>b.jsxs(`b`,{className:t===0?`is-top`:``,role:`listitem`,"data-stack-item":String(e),"data-from-top":t,children:[b.jsx(`span`,{children:e}),t===0&&b.jsx(`em`,{children:`TOP`})]},`${String(e)}-${t}`)):b.jsx(`i`,{role:`listitem`,children:`空`})}),b.jsx(`span`,{className:`stack-cap bottom`,children:`栈底 / BOTTOM`})]}),b.jsx(`p`,{className:`stack-note`,children:i})]}):b.jsxs(`div`,{className:`stack-unused`,role:`note`,children:[b.jsx(`b`,{children:`本模式不使用`}),b.jsx(`span`,{children:a})]})]});return b.jsxs(`div`,{className:`expression-stage`,"aria-label":`表达式可视化`,"data-mode":t,children:[b.jsxs(`div`,{className:`expression-mode-note`,children:[b.jsx(`b`,{children:t===`infix`?`中缀转后缀`:`后缀表达式求值`}),b.jsx(`span`,{children:t===`infix`?`只使用运算符栈；操作数直接输出，运算符按优先级与结合性入栈/弹栈。`:`只使用操作数栈；每个运算符先弹出 right，再弹出 left，按 left op right 计算后压回结果。`})]}),b.jsxs(`div`,{className:`token-track-wrap`,children:[b.jsx(`span`,{className:`token-scan-label`,children:`从左到右扫描 →`}),b.jsx(`div`,{className:`token-track`,role:`list`,"aria-label":`表达式 token 序列（从左到右）`,children:e.tokens.map((t,n)=>b.jsx(`span`,{role:`listitem`,"data-token-index":n,className:n===e.activeIndex?`active`:n<e.activeIndex?`done`:``,children:t},`${t}-${n}`))})]}),b.jsxs(`div`,{className:`expression-columns`,children:[n(`operator`,`运算符栈`,e.operators,t===`infix`,`中缀转后缀过程中，栈顶（TOP）优先级最高，括号作为边界。`,`后缀求值只使用操作数栈。`),n(`operand`,`操作数栈`,e.operands,t===`postfix`,`栈顶（TOP）是下一个被弹出的元素：先 right，再 left。`,`中缀转后缀只使用运算符栈。`),b.jsxs(`section`,{className:`expression-output`,"aria-label":t===`postfix`?`计算记录`:`后缀输出`,children:[b.jsx(`small`,{children:t===`postfix`?`计算记录`:`后缀输出`}),b.jsx(`div`,{children:e.output.length?e.output.map((e,t)=>b.jsx(`code`,{children:e},`${e}-${t}`)):b.jsx(`i`,{children:`等待输出`})})]})]})]})}function ln({state:e}){return b.jsxs(`div`,{className:`matrix-stage`,"aria-label":`矩阵存储可视化`,children:[b.jsxs(`div`,{className:`matrix-main`,children:[b.jsx(`div`,{className:`matrix-grid`,style:{gridTemplateColumns:`repeat(${e.cells[0]?.length??1}, minmax(42px, 1fr))`},children:e.cells.flatMap((t,n)=>t.map((t,r)=>b.jsxs(`div`,{className:e.active?.[0]===n&&e.active?.[1]===r?`active`:t===0?`zero`:``,children:[b.jsx(`span`,{children:t}),b.jsxs(`small`,{children:[`(`,n,`,`,r,`)`]})]},`${n}-${r}`)))}),e.sourceTriplets&&b.jsxs(`div`,{className:`triplet-table source`,children:[b.jsx(`strong`,{children:`转置前`}),e.sourceTriplets.map((e,t)=>b.jsxs(`code`,{children:[t,`: (`,e.row,`, `,e.col,`, `,e.value,`)`]},`source-${e.row}-${e.col}`))]}),e.triplets&&b.jsxs(`div`,{className:`triplet-table`,children:[b.jsx(`strong`,{children:e.tripletLabel??`三元组表`}),e.triplets.map((e,t)=>b.jsxs(`code`,{children:[t,`: (`,e.row,`, `,e.col,`, `,e.value,`)`]},`${e.row}-${e.col}`))]})]}),b.jsxs(`div`,{className:`linear-storage`,children:[b.jsx(`small`,{children:`线性存储`}),b.jsx(`div`,{children:e.linearCells.map((t,n)=>b.jsxs(`span`,{className:n===e.linearActive?`active`:``,children:[b.jsx(`b`,{children:t??`—`}),b.jsxs(`i`,{children:[`[`,n,`]`]})]},n))})]}),b.jsxs(`div`,{className:`mapping-formula`,children:[b.jsx(`span`,{children:e.mappingLabel}),b.jsx(`code`,{children:e.formula})]})]})}function un({state:e}){let t={"--uf-count":e.parent.length};return b.jsxs(`div`,{className:`union-find-stage`,"aria-label":`并查集可视化`,children:[e.previousParent&&b.jsxs(`div`,{className:`uf-before`,children:[b.jsx(`span`,{children:`压缩前 parent`}),b.jsx(`code`,{children:e.previousParent.join(`  `)})]}),b.jsxs(`div`,{className:`uf-array`,style:t,children:[b.jsx(`small`,{children:`下标`}),e.parent.map((e,t)=>b.jsx(`span`,{children:t},`index-${t}`))]}),b.jsxs(`div`,{className:`uf-array parent`,style:t,children:[b.jsx(`small`,{children:`parent`}),e.parent.map((t,n)=>b.jsx(`span`,{className:e.active.includes(n)?`active`:e.path.includes(n)?`path`:``,children:t},`parent-${n}`))]}),b.jsxs(`div`,{className:`uf-array rank`,style:t,children:[b.jsx(`small`,{children:`rank`}),e.rank.map((e,t)=>b.jsx(`span`,{children:e},`rank-${t}`))]}),b.jsx(`div`,{className:`uf-components`,children:e.components.map(t=>{let n=t.find(t=>e.parent[t]===t)??t[0];return b.jsxs(`div`,{children:[b.jsxs(`strong`,{children:[`集合 `,n]}),t.map(t=>b.jsx(`code`,{className:e.active.includes(t)?`active`:``,children:t===n?`${t} (根)`:`${t} → ${e.parent[t]}`},t))]},n)})}),e.path.length>0&&b.jsxs(`div`,{className:`uf-path`,children:[b.jsx(`span`,{children:`查找路径`}),b.jsx(`code`,{children:e.path.join(` → `)})]})]})}function dn(e){let t=v.useRef(null),n=v.useMemo(()=>_t(e),[e]),r=v.useRef(n.positions),[i,a]=v.useState({positions:n.positions,created:[],enter:1});return v.useLayoutEffect(()=>{let i=tn(r.current,e,n),o=i.segments.length>0||i.created.length>0,s=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,c=()=>{r.current=n.positions,a({positions:n.positions,created:[],enter:1})};if(!o||s){c();return}let l=parseFloat(getComputedStyle(t.current).getPropertyValue(`--motion-duration`))||420;r.current=i.from,a({positions:i.from,created:i.created,enter:+!i.created.length});let u=performance.now(),d=0,f=e=>{let t=Math.min(1,Math.max(0,(e-u)/l));if(t>=1){c();return}let n=rn(i,t);r.current=n,a({positions:n,created:i.created,enter:t}),d=requestAnimationFrame(f)};return d=requestAnimationFrame(f),()=>cancelAnimationFrame(d)},[n,e]),{stage:t,layout:n,frame:i}}function fn({state:e}){let{stage:t,layout:n,frame:r}=dn(e),{positions:i,created:a,enter:o}=r,s=function(e){let t={};return Object.entries(e).forEach(([e,n])=>{t[e]=`translate(${n.x} ${n.y})`}),t}(i),c=new Set(a),l=e.nodes.flatMap(e=>[e.left,e.right].filter(Boolean).map(t=>{let n=en(i,e.id,t);return n?b.jsx(`line`,{"data-edge":`huffman-${e.id}-${t}`,"data-from":e.id,"data-to":t,...n},`${e.id}-${t}`):null}));return b.jsxs(`div`,{className:`huffman-stage`,ref:t,"aria-label":`Huffman 树可视化`,"data-huffman-phase":e.phase,children:[b.jsxs(`div`,{className:`huffman-queue`,children:[b.jsx(`small`,{children:`候选权值队列`}),e.queue.map(t=>b.jsxs(`span`,{className:e.active.includes(t.id)?`active`:``,"data-queue-id":t.id,children:[b.jsx(`b`,{children:t.label}),b.jsx(`i`,{children:t.weight})]},t.id))]}),b.jsx(`div`,{className:`huffman-tree-scroll`,tabIndex:0,"aria-label":`Huffman 树画布，可横向滚动查看`,children:b.jsxs(`svg`,{viewBox:`0 -48 ${n.width} ${n.height}`,style:{minWidth:`${n.width}px`},role:`img`,"aria-label":`Huffman 森林`,"data-motion-created":a.join(` `),children:[l,e.nodes.filter(e=>i[e.id]).map(t=>{let n=t.id,r=c.has(n);return b.jsx(`g`,{className:`${e.active.includes(n)?`active`:t.left?`internal`:`leaf`}${r?` is-created`:``}`,transform:s[n],"data-node-id":n,"data-node-label":t.label,"data-node-weight":t.weight,"data-created":r?`true`:void 0,children:b.jsxs(`g`,{transform:r?`scale(${.72+.28*o})`:void 0,opacity:r?.35+.65*o:void 0,children:[b.jsx(`circle`,{r:`22`}),b.jsx(`text`,{y:`-2`,children:t.label}),b.jsx(`text`,{className:`weight`,y:`13`,children:t.weight})]})},n)})]})}),e.codes.length>0&&b.jsxs(`div`,{className:`huffman-codes`,children:[b.jsx(`strong`,{children:`编码与 WPL`}),e.codes.map(e=>b.jsxs(`code`,{children:[e.symbol,`: `,e.code,`　`,e.weight,`×`,e.code.length,`=`,e.contribution]},e.symbol)),b.jsxs(`b`,{children:[`WPL = `,e.wpl]})]})]})}function pn(e){let t=new Map(e.nodes.map(e=>[e.id,e])),n={},r=0,i=Math.max(125,e.order*31+36),a=(e,o)=>{let s=t.get(e),c=s.children.length?s.children.map(e=>a(e,o+1)).reduce((e,t)=>e+t,0)/s.children.length:i/2+r++*i;return n[e]=[c,50+o*105],c};return a(e.root,0),{positions:n,width:Math.max(650,r*i)}}function mn({state:e,reference:t}){let{positions:n,width:r}=pn(e),i=new Map(e.nodes.map(e=>[e.id,e])),a=Math.max(220,...Object.values(n).map(([,e])=>e+55));return b.jsxs(`div`,{className:`multiway-stage`,"aria-label":e.variant===`b-tree`?`B 树可视化`:`B+ 树可视化`,children:[t&&b.jsxs(`div`,{className:`multiway-reference`,children:[b.jsx(`strong`,{children:`操作前参照`}),t.nodes.filter(t=>!e.nodes.some(e=>e.id===t.id&&e.keys.join()===t.keys.join())).map(e=>b.jsxs(`code`,{children:[e.id,`: [`,e.keys.join(` | `),`]`]},e.id))]}),b.jsxs(`div`,{className:`multiway-message`,children:[b.jsx(`span`,{children:e.phase}),b.jsx(`p`,{children:e.message})]}),b.jsx(`div`,{className:`multiway-scroll`,children:b.jsxs(`svg`,{viewBox:`0 0 ${r} ${a}`,role:`img`,"aria-label":`多路平衡树`,children:[e.nodes.flatMap(e=>e.children.map(t=>{let[r,i]=n[e.id],[a,o]=n[t];return b.jsx(`line`,{x1:r,y1:i+18,x2:a,y2:o-18},`${e.id}-${t}`)})),e.variant===`b-plus`&&e.leafChain.slice(0,-1).map((t,r)=>{let i=e.leafChain[r+1],[a,o]=n[t],[s]=n[i];return b.jsx(`line`,{className:`leaf-link`,x1:a+34,y1:o+26,x2:s-34,y2:o+26},`leaf-${t}`)}),Object.entries(n).map(([t,[n,r]])=>{let a=i.get(t),o=Math.max(54,a.keys.length*31+16),s=e.activeNodes.includes(t);return b.jsxs(`g`,{className:`${a.leaf?`leaf`:`internal`} ${s?`active`:``} ${a.state??``}`,transform:`translate(${n} ${r})`,children:[b.jsx(`rect`,{x:-o/2,y:`-19`,width:o,height:`38`,rx:`2`}),b.jsx(`text`,{children:a.keys.join(` | `)||`∅`}),b.jsx(`text`,{className:`node-id`,y:`31`,children:t})]},t)})]})}),b.jsxs(`div`,{className:`multiway-aux`,children:[e.path.length>0&&b.jsxs(`div`,{children:[b.jsx(`small`,{children:`访问路径`}),b.jsx(`code`,{children:e.path.join(` → `)})]}),e.variant===`b-plus`&&b.jsxs(`div`,{children:[b.jsx(`small`,{children:`叶节点链`}),b.jsx(`code`,{children:e.leafChain.map(e=>`[${i.get(e)?.keys.join(`,`)}]`).join(` → `)})]}),e.rangeResult.length>0&&b.jsxs(`div`,{className:`range-result`,children:[b.jsx(`small`,{children:`范围结果`}),b.jsx(`code`,{children:e.rangeResult.join(`, `)})]})]})]})}function hn({state:e}){let t=new Map(e.nodes.map(e=>[e.id,e])),n=e.nodes.filter(e=>e.parent).map(e=>({from:e.parent,to:e.id})),r=(e.binaryTargetEdges??[]).filter(t=>!e.binaryEdges.some(e=>e.from===t.from&&e.to===t.to&&e.type===t.type)),i=e=>e.join(` → `);return b.jsxs(`div`,{className:`forest-stage mode-${e.mode}`,"aria-label":`树、森林与二叉树转换可视化`,children:[b.jsxs(`div`,{className:`forest-message is-${e.phase}`,children:[b.jsx(`span`,{children:e.phase}),b.jsx(`p`,{children:e.message})]}),b.jsxs(`div`,{className:`forest-diagram`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:`原树 / 森林`}),b.jsx(`i`,{children:`孩子边`}),b.jsx(`strong`,{children:`左孩子右兄弟二叉树`}),b.jsx(`i`,{children:`左=第一个孩子　右=下一个兄弟`})]}),b.jsxs(`svg`,{viewBox:`0 0 760 370`,role:`img`,"aria-label":`原树或森林与左孩子右兄弟二叉树的节点和指针连接`,children:[b.jsxs(`defs`,{children:[b.jsx(`marker`,{id:`forest-arrow-child`,markerWidth:`7`,markerHeight:`7`,refX:`6`,refY:`3.5`,orient:`auto`,children:b.jsx(`path`,{d:`M0,0 L7,3.5 L0,7 z`})}),b.jsx(`marker`,{id:`forest-arrow-sibling`,markerWidth:`7`,markerHeight:`7`,refX:`6`,refY:`3.5`,orient:`auto`,children:b.jsx(`path`,{d:`M0,0 L7,3.5 L0,7 z`})})]}),b.jsx(`line`,{className:`forest-divider`,x1:`335`,y1:`12`,x2:`335`,y2:`355`}),n.map(e=>{let n=t.get(e.from),r=t.get(e.to);return b.jsx(`line`,{className:`forest-source-edge`,"data-edge":`source-${e.from}-${e.to}`,x1:n.forestX,y1:n.forestY+18,x2:r.forestX,y2:r.forestY-18},`source-${e.from}-${e.to}`)}),r.map(e=>{let n=t.get(e.from),r=t.get(e.to);return b.jsx(`g`,{className:`forest-binary-edge is-${e.type} is-pending`,children:b.jsx(`line`,{x1:n.binaryX,y1:n.binaryY+18,x2:r.binaryX,y2:r.binaryY-18})},`pending-${e.type}-${e.from}-${e.to}`)}),e.binaryEdges.map(e=>{let n=t.get(e.from),r=t.get(e.to);return b.jsxs(`g`,{className:`forest-binary-edge is-${e.type}`,"data-edge":`${e.type}-${e.from}-${e.to}`,children:[b.jsx(`line`,{x1:n.binaryX,y1:n.binaryY+18,x2:r.binaryX,y2:r.binaryY-18,markerEnd:e.type===`first-child`?`url(#forest-arrow-child)`:`url(#forest-arrow-sibling)`}),b.jsx(`text`,{x:(n.binaryX+r.binaryX)/2+5,y:(n.binaryY+r.binaryY)/2-5,children:e.type===`first-child`?`L`:`R`})]},`${e.type}-${e.from}-${e.to}`)}),e.nodes.map(e=>b.jsxs(`g`,{className:`forest-node source ${e.state??`idle`}`,transform:`translate(${e.forestX} ${e.forestY})`,children:[b.jsx(`circle`,{r:`20`}),b.jsx(`text`,{y:`5`,children:e.label})]},`source-${e.id}`)),e.nodes.map(e=>b.jsxs(`g`,{className:`forest-node binary ${e.state??`idle`}`,transform:`translate(${e.binaryX} ${e.binaryY})`,children:[b.jsx(`circle`,{r:`20`}),b.jsx(`text`,{y:`5`,children:e.label})]},`binary-${e.id}`))]})]}),e.mode===`parent`&&b.jsxs(`section`,{className:`forest-parent-table`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:`双亲表示数组`}),b.jsx(`small`,{children:`根节点 parent = -1`})]}),b.jsx(`div`,{children:e.parentRows.map(e=>b.jsxs(`span`,{className:e.visible?`visible`:`pending`,children:[b.jsx(`i`,{children:e.index}),b.jsx(`b`,{children:e.node}),b.jsx(`code`,{children:e.visible?e.parent:`?`})]},e.node))})]}),e.mode===`traversal`&&b.jsxs(`section`,{className:`forest-orders`,children:[b.jsxs(`div`,{children:[b.jsx(`small`,{children:`森林先根 = 二叉树先序`}),b.jsx(`code`,{children:i(e.forestPreorder)}),b.jsx(`b`,{children:i(e.forestPreorder)===i(e.binaryPreorder)?`一致`:`待验证`})]}),b.jsxs(`div`,{children:[b.jsx(`small`,{children:`森林后根 = 二叉树中序`}),b.jsx(`code`,{children:i(e.forestPostorder)}),b.jsx(`b`,{children:i(e.forestPostorder)===i(e.binaryInorder)?`一致`:`待验证`})]})]})]})}function gn({state:e}){return b.jsxs(`div`,{className:`sort-pipeline-stage mode-${e.mode}`,"aria-label":`基数排序与外部排序可视化`,children:[b.jsxs(`div`,{className:`sort-pipeline-message is-${e.phase}`,children:[b.jsx(`span`,{children:e.phase}),b.jsx(`p`,{children:e.message})]}),b.jsxs(`section`,{className:`sort-pipeline-input`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:e.mode===`loser-tree`?`当前 k 路段首`:`输入 / 当前序列`}),e.mode===`radix`&&b.jsxs(`small`,{children:[`第 `,e.pass||1,` 趟 · 位权 `,e.digitPlace]})]}),b.jsx(`div`,{children:e.values.map((t,n)=>b.jsxs(`span`,{className:e.activeValue===t?`active`:``,children:[b.jsx(`b`,{children:t>=1e3?`∞`:t}),b.jsx(`i`,{children:n})]},`${t}-${n}`))})]}),e.mode===`radix`&&b.jsxs(`section`,{className:`radix-buckets`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:`10 个链式队列`}),b.jsx(`small`,{children:`分配保持先后次序，收集按桶号递增`})]}),b.jsx(`div`,{children:e.buckets.map(t=>b.jsxs(`article`,{className:t.state,children:[b.jsx(`b`,{children:t.label}),b.jsx(`p`,{children:t.values.map((t,n)=>b.jsx(`span`,{className:e.activeValue===t?`active`:``,children:t},`${t}-${n}`))})]},t.id))})]}),e.mode===`run-generation`&&b.jsxs(`section`,{className:`replacement-area`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:`工作区 M=3`}),b.jsx(`small`,{children:`冻结记录留到下一归并段`})]}),b.jsx(`div`,{children:e.workArea.length?e.workArea.map((e,t)=>b.jsxs(`span`,{className:`${e.frozen?`frozen`:``} ${e.active?`active`:``}`,children:[b.jsx(`b`,{children:e.value}),b.jsx(`i`,{children:e.frozen?`冻结`:`可选`})]},`${e.value}-${t}`)):b.jsx(`em`,{children:`输入已读完`})})]}),e.mode===`loser-tree`&&b.jsxs(`section`,{className:`loser-tree`,children:[b.jsxs(`div`,{className:`loser-root`,children:[b.jsx(`small`,{children:`ls[0] 胜者`}),b.jsx(`strong`,{children:e.winner??`?`})]}),b.jsx(`div`,{className:`loser-slots`,children:e.treeSlots.map(e=>b.jsxs(`span`,{className:e.state,children:[b.jsxs(`small`,{children:[`ls[`,e.index,`] 败者`]}),b.jsx(`strong`,{children:e.value===null?`?`:e.value>=1e3?`∞`:e.value})]},e.index))}),b.jsx(`p`,{children:`内部节点保存败者，胜者继续向根；替换后只调整一条路径。`})]}),(e.mode===`run-generation`||e.mode===`k-way-merge`)&&b.jsxs(`section`,{className:`external-runs`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:e.mode===`run-generation`?`初始归并段`:`${e.runs.length} 路有序段`}),b.jsx(`small`,{children:`游标指向当前段首`})]}),b.jsx(`div`,{children:e.runs.map(e=>b.jsxs(`article`,{className:e.state,children:[b.jsx(`b`,{children:e.id}),b.jsx(`p`,{children:e.values.map((t,n)=>b.jsx(`span`,{className:`${n===e.cursor?`cursor`:``} ${n<e.cursor?`consumed`:``}`,children:t},`${t}-${n}`))}),b.jsxs(`code`,{children:[e.cursor,`/`,e.values.length]})]},e.id))})]}),b.jsxs(`section`,{className:`sort-pipeline-output`,children:[b.jsxs(`header`,{children:[b.jsx(`strong`,{children:e.mode===`run-generation`?`记录输出流`:`输出序列`}),b.jsxs(`small`,{children:[e.output.length,` 个记录`]})]}),b.jsx(`div`,{children:e.output.length?e.output.map((t,n)=>b.jsx(`span`,{className:n===e.output.length-1?`latest`:``,children:t},`${t}-${n}`)):b.jsx(`i`,{children:`等待输出`})})]})]})}function _n({state:e}){return b.jsxs(`div`,{className:`hash-chain-stage`,"aria-label":`散列表链地址法可视化`,children:[b.jsxs(`div`,{className:`hash-chain-message is-${e.phase}`,children:[b.jsx(`span`,{children:e.phase}),b.jsx(`p`,{children:e.message})]}),b.jsxs(`div`,{className:`hash-chain-metrics`,children:[b.jsxs(`span`,{children:[b.jsx(`small`,{children:`key`}),b.jsx(`b`,{children:e.key})]}),b.jsxs(`span`,{children:[b.jsx(`small`,{children:`桶地址`}),b.jsx(`b`,{children:e.activeBucket})]}),b.jsxs(`span`,{children:[b.jsx(`small`,{children:`比较次数`}),b.jsx(`b`,{children:e.comparisons})]}),b.jsxs(`span`,{children:[b.jsx(`small`,{children:`装填因子 α`}),b.jsx(`b`,{children:e.loadFactor.toFixed(2)})]})]}),b.jsx(`section`,{className:`hash-chain-buckets`,children:e.buckets.map((t,n)=>b.jsxs(`article`,{className:n===e.activeBucket?`active`:``,children:[b.jsx(`b`,{children:n}),b.jsx(`div`,{children:t.length?t.map((t,r)=>b.jsxs(`span`,{className:n===e.activeBucket&&r===e.activeIndex?`current`:``,children:[t,b.jsx(`i`,{children:`next`})]},`${t}-${r}`)):b.jsx(`em`,{children:`NULL`})})]},n))})]})}function er({step:e,previousStep:t,view:n}){let r=e.visualState,i=t?.visualState;switch(r.kind){case`array`:return b.jsx(E,{state:r,previous:i?.kind===`array`?i:void 0,view:n});case`linked`:return b.jsx(ot,{state:r,previous:i?.kind===`linked`?i:void 0,view:n});case`tree`:return b.jsx(ct,{state:r,reference:e.referenceState?.kind===`tree`?e.referenceState:void 0,view:n});case`queue`:return b.jsx(se,{state:r,view:n});case`string`:return b.jsx(ce,{state:r});case`graph`:return b.jsx(lt,{state:r,variables:e.variables});case`graph-storage`:return b.jsx(ut,{state:r});case`floyd`:return b.jsx(sn,{state:r});case`dag`:return b.jsx(on,{state:r});case`search`:return b.jsx(an,{state:r});case`expression`:return b.jsx(cn,{state:r});case`matrix`:return b.jsx(ln,{state:r});case`union-find`:return b.jsx(un,{state:r});case`huffman`:return b.jsx(fn,{state:r});case`multiway-tree`:return b.jsx(mn,{state:r,reference:e.referenceState?.kind===`multiway-tree`?e.referenceState:void 0});case`forest`:return b.jsx(hn,{state:r});case`sort-pipeline`:return b.jsx(gn,{state:r});case`hash-chain`:return b.jsx(_n,{state:r})}}var tr=`quick-sort.linked-list.tree-traversal.sequential-list.sequential-stack.circular-queue.kmp.binary-search.heap-sort.avl-tree.hash-table.graph-algorithms.sorting-center.adt-complexity.expression-evaluation.matrix-storage.union-find.huffman-tree.b-tree-family.graph-storage.minimum-spanning-tree.floyd-shortest-path.dag-applications.sequential-block-search.bst-red-black.linked-family.threaded-tree.forest-conversion.radix-external-sort`.split(`.`);function nr(e){return tr.includes(e)}var j={basics:`绪论与复杂度`,"linear-list":`线性表`,"stack-queue-array":`栈、队列和数组`,string:`串`,tree:`树与二叉树`,graph:`图`,search:`查找`,sorting:`排序`},rr=[{id:`quick-sort`,chapter:j.sorting,index:`01`,title:`快速排序`,subtitle:`沿着 low 与 high 的移动，理解一趟划分如何确定枢轴位置。`,tag:`数组 · 分治`,difficulty:`重点`,duration:`12 min`,concepts:[`一趟划分`,`递归边界`,`枢轴选择`],examPoints:[`一趟划分结束后，枢轴元素到达最终位置`,`平均时间复杂度为 O(n log n)，最坏为 O(n²)`,`递归栈平均占用 O(log n)，极端不均衡时可达 O(n)`,`快速排序是不稳定的内部排序`],pitfalls:[`忘记先保存枢轴值`,`递归区间仍包含枢轴位置`,`误认为每一趟都能确定多个元素`],complexity:[{label:`平均时间`,value:`O(n log n)`},{label:`最坏时间`,value:`O(n²)`},{label:`递归空间`,value:`平均 O(log n)`},{label:`稳定性`,value:`不稳定`}],questions:[{question:`一趟快速排序划分结束后，可以确定什么？`,options:[`所有元素已有序`,`枢轴元素的最终位置`,`左右子序列内部已有序`],answer:1,explanation:`划分只保证枢轴左侧不大于它、右侧不小于它，并确定枢轴的最终位置。`},{question:`初始序列越接近哪种状态，固定取首元素作枢轴时越可能退化？`,options:[`随机`,`基本有序`,`含有重复元素`],answer:1,explanation:`基本有序时划分可能极不均衡，递归深度达到 n，时间复杂度退化为 O(n²)。`}]},{id:`linked-list`,chapter:j[`linear-list`],index:`02`,title:`单链表操作`,subtitle:`从头插/尾插建表、按值查找到插删逆置，逐步看清每次 next 指针变化。`,tag:`链表 · 指针`,difficulty:`核心`,duration:`15 min`,concepts:[`头插与尾插建表`,`插入与删除`,`查找与逆置`],examPoints:[`删除节点前必须保存待删节点地址`,`头插法建立链表所得次序与输入相反`,`单链表寻找前驱需要从头结点顺序扫描`],pitfalls:[`先改前驱指针导致丢失待删节点`,`漏掉 free(q)`,`没有处理首节点或空链表`],complexity:[{label:`按位查找`,value:`O(n)`},{label:`已知节点后插`,value:`O(1)`},{label:`逆置`,value:`O(n)`},{label:`额外空间`,value:`O(1)`}],questions:[{question:`删除 p 的后继节点时，第一条关键语句应当是？`,options:[`free(p->next)`,`q = p->next`,`p->next = p->next->next`],answer:1,explanation:`应先用 q 保存待删除节点地址，之后才能安全修改链接并释放 q。`},{question:`带头结点单链表中，头结点的主要作用是？`,options:[`保存表长`,`统一首节点与其他节点的操作`,`保存最后一个元素`],answer:1,explanation:`头结点不存放有效数据，主要用于统一空表、首节点插入和删除等边界操作。`}]},{id:`tree-traversal`,chapter:j.tree,index:`03`,title:`二叉树遍历`,subtitle:`对照递归栈、显式栈和层序队列，理解七种遍历过程的访问时机。`,tag:`树 · 遍历`,difficulty:`核心`,duration:`14 min`,concepts:[`递归遍历`,`非递归遍历`,`层序遍历`],examPoints:[`三种遍历的区别只在访问根节点的时机`,`递归遍历的辅助空间与树高 h 有关`,`层序遍历使用队列；非递归深度遍历使用显式栈`],pitfalls:[`把进入节点当成访问节点`,`忽略空子树也会触发递归返回`,`混淆访问顺序与函数调用顺序`],complexity:[{label:`时间`,value:`O(n)`},{label:`递归空间`,value:`O(h)`},{label:`最坏空间`,value:`O(n)`},{label:`访问次数`,value:`n`}],questions:[{question:`中序遍历的访问顺序是？`,options:[`根—左—右`,`左—根—右`,`左—右—根`],answer:1,explanation:`中序遍历先递归访问左子树，再访问根节点，最后访问右子树。`},{question:`递归遍历一棵高度为 h 的二叉树，辅助空间复杂度是？`,options:[`O(1)`,`O(log n)`,`O(h)`],answer:2,explanation:`递归调用栈的最大深度由树高决定，因此是 O(h)。`}]},{id:`sequential-list`,chapter:j[`linear-list`],index:`04`,title:`顺序表基本操作`,subtitle:`对照插入删除的搬移、按位读写的直接定位，以及按值查找的逐项比较。`,tag:`顺序表 · 搬移`,difficulty:`基础`,duration:`10 min`,concepts:[`连续存储`,`元素后移`,`元素前移`],examPoints:[`第 i 个位置插入时，需要将第 i～n 个元素依次后移`,`插入必须从表尾向前搬移，避免覆盖尚未保存的元素`,`顺序表按位访问为 O(1)，插入和删除平均为 O(n)`],pitfalls:[`混淆逻辑位序 i 与数组下标 i-1`,`插入时从前向后移动导致数据覆盖`,`删除后忘记令 length 减 1`],complexity:[{label:`按位访问`,value:`O(1)`},{label:`插入`,value:`O(n)`},{label:`删除`,value:`O(n)`},{label:`查找`,value:`O(n)`}],questions:[{question:`在顺序表第 i 个位置插入元素时，搬移方向应当是？`,options:[`从 i 向表尾`,`从表尾向 i`,`方向任意`],answer:1,explanation:`必须从后向前移动，否则前面的赋值会覆盖尚未搬走的后继元素。`},{question:`顺序表能够在 O(1) 时间完成哪种操作？`,options:[`按位访问`,`按值查找`,`任意位置插入`],answer:0,explanation:`地址连续，可以通过首地址和下标直接计算元素地址。`}]},{id:`sequential-stack`,chapter:j[`stack-queue-array`],index:`05`,title:`顺序栈操作`,subtitle:`围绕 top 的定义拆解入栈和出栈，辨清空栈、栈满与操作次序。`,tag:`栈 · LIFO`,difficulty:`基础`,duration:`9 min`,concepts:[`栈顶指针`,`入栈`,`出栈`],examPoints:[`top 指向栈顶元素时，初始值为 -1`,`入栈执行 data[++top] = e，出栈执行 e = data[top--]`,`n 个不同元素进栈，其合法出栈序列数为 Catalan 数`],pitfalls:[`混淆 top 指向栈顶元素还是下一空位`,`未判栈满就入栈`,`读取栈顶后忘记移动 top`],complexity:[{label:`入栈`,value:`O(1)`},{label:`出栈`,value:`O(1)`},{label:`读取栈顶`,value:`O(1)`},{label:`空间`,value:`O(n)`}],questions:[{question:`若 top 指向栈顶元素，空栈时 top 的值是？`,options:[`0`,`-1`,`MaxSize`],answer:1,explanation:`第一个元素入栈前执行 ++top，因此空栈初始化为 -1。`},{question:`栈的基本访问原则是？`,options:[`先进先出`,`先进后出`,`随机访问`],answer:1,explanation:`栈只允许在栈顶进行插入和删除，因此是 LIFO。`}]},{id:`circular-queue`,chapter:j[`stack-queue-array`],index:`06`,title:`循环队列与双端队列`,subtitle:`对比循环数组的双端操作、输入输出限制，并逐步判断目标出队序列能否得到。`,tag:`队列 · 取模`,difficulty:`重点`,duration:`12 min`,concepts:[`front/rear`,`循环取模`,`牺牲单元`],examPoints:[`牺牲一个单元时，队空条件为 front == rear`,`队满条件为 (rear + 1) % MaxSize == front`,`队列长度为 (rear - front + MaxSize) % MaxSize`,`输入受限双端队列只允许一端入队；输出受限双端队列只允许一端出队`],pitfalls:[`把 rear 当作最后一个元素位置`,`忘记下标移动后取模`,`混淆队空与队满条件`],complexity:[{label:`入队`,value:`O(1)`},{label:`出队`,value:`O(1)`},{label:`读取队头`,value:`O(1)`},{label:`有效容量`,value:`MaxSize-1`}],questions:[{question:`牺牲一个单元的循环队列中，队满条件是？`,options:[`front == rear`,`(rear+1)%MaxSize == front`,`rear == MaxSize-1`],answer:1,explanation:`rear 的下一位置等于 front 时队满，以此与 front==rear 的队空状态区分。`},{question:`循环队列长度的通用公式是？`,options:[`rear-front`,`(rear-front+MaxSize)%MaxSize`,`front+rear`],answer:1,explanation:`加上 MaxSize 再取模，可以同时处理 rear 位于 front 前后的情况。`}]},{id:`kmp`,chapter:j.string,index:`07`,title:`串的模式匹配`,subtitle:`并排理解朴素右移、KMP 主串不回退，以及 next 与 nextval 的构造约定。`,tag:`串 · next 数组`,difficulty:`难点`,duration:`16 min`,concepts:[`朴素匹配`,`next 与 nextval`,`KMP 失配回退`],examPoints:[`KMP 失配时主串指针 i 不回退，只调整模式串指针 j`,`next[j] 表示 P[j] 失配后模式串指针的回退位置`,`nextval 可跳过回退后仍会比较同一字符的无效步骤`],pitfalls:[`混用不同教材的 next 数组定义`,`失配后同时回退 i 和 j`,`计算 next 时忽略自身不能作为真前缀`],complexity:[{label:`构造 next`,value:`O(m)`},{label:`模式匹配`,value:`O(n+m)`},{label:`额外空间`,value:`O(m)`},{label:`主串回退`,value:`不回退`}],questions:[{question:`KMP 匹配发生失配时，主串指针 i 如何变化？`,options:[`回到 0`,`保持不动`,`回退一位`],answer:1,explanation:`KMP 利用已匹配信息调整 j，因此 i 无需回退。`},{question:`next[j] 主要决定什么？`,options:[`P[j] 失配后 j 的位置`,`主串长度`,`字符编码`],answer:0,explanation:`next 数组记录模式串内部可复用的前后缀信息。`}]},{id:`binary-search`,chapter:j.search,index:`08`,title:`折半查找`,subtitle:`每次比较后排除一半区间，跟踪 low、mid、high 与判定树。`,tag:`查找 · 有序表`,difficulty:`基础`,duration:`9 min`,concepts:[`有序性`,`区间收缩`,`判定树`],examPoints:[`折半查找仅适用于有序的顺序表`,`成功查找长度不超过 ⌊log₂n⌋+1`,`折半查找判定树是一棵平衡二叉排序树`],pitfalls:[`循环条件误写为 low < high`,`更新边界时仍包含 mid`,`在链表上使用折半查找`],complexity:[{label:`时间`,value:`O(log n)`},{label:`空间`,value:`O(1)`},{label:`前提`,value:`有序顺序表`},{label:`失败返回`,value:`-1`}],questions:[{question:`折半查找不能高效应用于哪种存储结构？`,options:[`有序数组`,`有序顺序表`,`有序单链表`],answer:2,explanation:`链表无法 O(1) 定位中间元素，折半查找失去优势。`},{question:`若 A[mid] > key，下一步如何调整？`,options:[`low=mid+1`,`high=mid-1`,`high=mid`],answer:1,explanation:`mid 已确定不等于 key，应从新区间中排除 mid。`}]},{id:`heap-sort`,chapter:j.sorting,index:`09`,title:`堆排序`,subtitle:`从最后一个非叶节点建堆，重复让堆顶最大值归位并恢复大根堆。`,tag:`堆 · 选择排序`,difficulty:`重点`,duration:`15 min`,concepts:[`大根堆`,`向下调整`,`建堆`],examPoints:[`建立大根堆应从最后一个非叶节点向前调整`,`建堆时间复杂度为 O(n)，整体排序为 O(n log n)`,`堆排序是不稳定的原地排序`],pitfalls:[`把叶节点也纳入初始建堆循环`,`调整时未选择较大孩子`,`交换堆顶后仍按原堆长度调整`],complexity:[{label:`建堆`,value:`O(n)`},{label:`排序`,value:`O(n log n)`},{label:`空间`,value:`O(1)`},{label:`稳定性`,value:`不稳定`}],questions:[{question:`含 n 个元素的完全二叉树，最后一个非叶节点的数组下标是？`,options:[`n/2-1`,`n/2`,`n-1`],answer:0,explanation:`使用 0 起始下标时，最后一个非叶节点为 ⌊n/2⌋-1。`},{question:`堆排序建立初始堆的时间复杂度是？`,options:[`O(log n)`,`O(n)`,`O(n log n)`],answer:1,explanation:`自底向上的向下调整总工作量为 O(n)。`}]},{id:`avl-tree`,chapter:j.search,index:`10`,title:`AVL 平衡二叉树`,subtitle:`逐个插入关键字，观察 LL、RR、LR、RL 失衡如何通过旋转恢复。`,tag:`树 · 动态平衡`,difficulty:`难点`,duration:`18 min`,concepts:[`平衡因子`,`单旋`,`双旋`],examPoints:[`AVL 树任一节点的平衡因子只能为 -1、0 或 1`,`LL 与 RR 使用一次单旋，LR 与 RL 需要两次旋转`,`插入和查找的时间复杂度均为 O(log n)`],pitfalls:[`只旋转失衡节点而没有连接新的局部根`,`旋转后忘记更新节点高度`,`把 LR 与 RL 的旋转方向记反`],complexity:[{label:`查找`,value:`O(log n)`},{label:`插入`,value:`O(log n)`},{label:`旋转`,value:`O(1)`},{label:`空间`,value:`O(n)`}],questions:[{question:`向 AVL 树依次插入 30、20、10，出现哪种失衡？`,options:[`LL`,`RR`,`LR`],answer:0,explanation:`新节点插入失衡节点左孩子的左子树，属于 LL 型，对失衡节点右旋。`},{question:`AVL 树节点平衡因子的绝对值最大为？`,options:[`0`,`1`,`2`],answer:1,explanation:`平衡因子定义为左右子树高度差，AVL 条件要求其绝对值不超过 1。`}]},{id:`hash-table`,chapter:j.search,index:`11`,title:`散列表与冲突处理`,subtitle:`比较线性探测与链地址法的冲突结构、查找路径、装填因子和查找长度。`,tag:`查找 · 冲突处理`,difficulty:`重点`,duration:`13 min`,concepts:[`散列函数`,`开放定址法`,`链地址法与装填因子`],examPoints:[`开放定址法查找时不能跨过从未使用的空单元`,`线性探测容易产生一次聚集现象`,`链地址法把同义词保存在同一桶链中，装填因子可以大于 1`],pitfalls:[`发生冲突后没有对表长取模`,`删除元素后直接标记为空导致查找链断裂`,`认为散列查找最坏一定是 O(1)`],complexity:[{label:`平均查找`,value:`O(1)`},{label:`最坏查找`,value:`O(n)`},{label:`空间`,value:`O(m)`},{label:`冲突方法`,value:`开放定址 / 链地址`}],questions:[{question:`线性探测法最典型的问题是？`,options:[`一次聚集`,`无法查找`,`不能取模`],answer:0,explanation:`连续被占用的位置会形成聚集区，后续关键字更容易加入该区。`},{question:`开放定址散列表删除元素时通常如何处理？`,options:[`直接置为空`,`设置删除标记`,`移动所有后继元素`],answer:1,explanation:`删除标记可保留探测链，同时允许后续插入复用该位置。`}]},{id:`graph-algorithms`,chapter:j.graph,index:`12`,title:`图的遍历与最短路`,subtitle:`在同一张带权图上切换 BFS、DFS 与 Dijkstra，比较队列、递归和松弛。`,tag:`图 · 遍历与路径`,difficulty:`核心`,duration:`20 min`,concepts:[`BFS`,`DFS`,`Dijkstra`],examPoints:[`BFS 使用队列，DFS 通常使用递归或栈`,`非连通图需要从未访问顶点再次启动遍历`,`Dijkstra 不适用于含负权边的图`],pitfalls:[`顶点出队时才首次标记导致重复入队`,`DFS 忽略非连通分量`,`用 Dijkstra 处理负权边`],complexity:[{label:`邻接表遍历`,value:`O(V+E)`},{label:`邻接矩阵遍历`,value:`O(V²)`},{label:`朴素 Dijkstra`,value:`O(V²)`},{label:`空间`,value:`O(V)`}],questions:[{question:`广度优先搜索的辅助数据结构是？`,options:[`栈`,`队列`,`优先队列`],answer:1,explanation:`BFS 按层扩展，先发现的顶点先处理，因此使用队列。`},{question:`Dijkstra 算法不能处理哪类图？`,options:[`无向图`,`含负权边的图`,`稠密图`],answer:1,explanation:`一旦存在负权边，已确定顶点的最短距离可能被后续路径再次降低。`}]},{id:`sorting-center`,chapter:j.sorting,index:`13`,title:`排序算法比较中心`,subtitle:`使用同一输入切换直接/折半插入、希尔、冒泡、选择与归并，比较关键操作。`,tag:`排序 · 横向比较`,difficulty:`综合`,duration:`22 min`,concepts:[`比较与移动`,`稳定性`,`时间复杂度`],examPoints:[`直接插入与冒泡排序稳定，希尔与简单选择排序不稳定`,`归并排序时间复杂度稳定为 O(n log n)，需要 O(n) 辅助空间`,`折半插入减少关键字比较次数，但元素移动次数仍为 O(n²)`],pitfalls:[`只记平均复杂度而忽略最好与最坏情况`,`把原地排序误认为稳定排序`,`归并时相等元素优先取右段导致失稳`],complexity:[{label:`插入/冒泡/选择`,value:`O(n²)`},{label:`希尔`,value:`依增量而定`},{label:`归并`,value:`O(n log n)`},{label:`归并空间`,value:`O(n)`}],questions:[{question:`下列排序中，时间复杂度始终为 O(n log n) 且稳定的是？`,options:[`希尔排序`,`归并排序`,`快速排序`],answer:1,explanation:`归并排序最好、平均、最坏均为 O(n log n)，并可保持相等元素的相对次序。`},{question:`基本有序时，哪种算法可接近 O(n)？`,options:[`直接插入排序`,`简单选择排序`,`堆排序`],answer:0,explanation:`基本有序时待插入元素几乎无需后移，直接插入排序接近线性。`}]},{id:`adt-complexity`,chapter:j.basics,index:`14`,title:`ADT 与复杂度推演`,subtitle:`改变输入规模 n，直接比较常见时间量级、循环次数和辅助空间的增长速度。`,tag:`基础 · 算法分析`,difficulty:`基础`,duration:`12 min`,concepts:[`逻辑与存储结构`,`时间复杂度`,`空间复杂度`],examPoints:[`时间复杂度关注基本操作次数随输入规模 n 的增长量级`,`顺序执行取最大量级，嵌套循环通常相乘`,`递归算法的空间复杂度必须计入递归调用栈`],pitfalls:[`把程序运行秒数当作时间复杂度`,`忽略循环变量的倍增变化`,`只统计动态数组而遗漏递归栈`],complexity:[{label:`常数`,value:`O(1)`},{label:`对数`,value:`O(log n)`},{label:`线性`,value:`O(n)`},{label:`平方`,value:`O(n²)`}],questions:[{question:`循环变量每次乘 2，直到达到 n，循环次数的量级是？`,options:[`O(1)`,`O(log n)`,`O(n)`],answer:1,explanation:`执行 k 次后循环变量约为 2^k，令 2^k ≥ n，可得 k = O(log n)。`},{question:`递归折半处理规模 n，递归深度通常是多少？`,options:[`O(log n)`,`O(n)`,`O(n²)`],answer:0,explanation:`每层将问题规模减半，经过约 log₂n 层到达基本情况。`}]},{id:`expression-evaluation`,chapter:j[`stack-queue-array`],index:`15`,title:`表达式转换与求值`,subtitle:`从左到右扫描并竖向观察运算符栈或操作数栈，理解优先级、括号和左右操作数顺序。`,tag:`栈 · 表达式`,difficulty:`核心`,duration:`18 min`,concepts:[`括号匹配`,`中缀转后缀`,`后缀求值`],examPoints:[`中缀转后缀时操作数直接输出，运算符按优先级处理`,`后缀求值弹栈时先弹出右操作数，再弹出左操作数`,`括号只控制运算顺序，不出现在后缀表达式中`,`扫描方向始终从左到右；中缀转换只用运算符栈，后缀求值只用操作数栈`],pitfalls:[`把同优先级左结合运算符直接压栈`,`减法和除法颠倒左右操作数`,`右括号处理后忘记丢弃左括号`,`误以为后缀求值还需要运算符栈，或把两种模式的栈混用`],complexity:[{label:`转换时间`,value:`O(n)`},{label:`求值时间`,value:`O(n)`},{label:`辅助栈`,value:`O(n)`},{label:`扫描次数`,value:`1 趟`}],questions:[{question:`中缀表达式遇到操作数时应当如何处理？`,options:[`直接输出`,`压入运算符栈`,`丢弃`],answer:0,explanation:`操作数在后缀表达式中的相对次序不变，因此直接输出。`},{question:`后缀求值遇到减号时，先弹出的数是什么？`,options:[`左操作数`,`右操作数`,`最终结果`],answer:1,explanation:`栈顶是后出现的右操作数，必须先保存 right，再弹出 left。`},{question:`后缀表达式求值时，运算符栈处于什么状态？`,options:[`继续压入运算符`,`本模式不使用，只使用操作数栈`,`与操作数栈同步交换`],answer:1,explanation:`后缀表达式已经确定运算顺序，求值只需操作数栈；界面会明确标注本模式不使用。`}]},{id:`matrix-storage`,chapter:j[`stack-queue-array`],index:`16`,title:`多维数组与特殊矩阵`,subtitle:`把二维坐标映射为线性下标，并观察对称/三角矩阵压缩与稀疏矩阵转置。`,tag:`数组 · 存储映射`,difficulty:`核心`,duration:`18 min`,concepts:[`行列优先`,`对称/三角矩阵`,`稀疏矩阵转置`],examPoints:[`行优先下标为 i×列数+j，列优先下标为 j×行数+i`,`n 阶对称或三角矩阵的有效区域有 n(n+1)/2 个元素`,`稀疏矩阵转置要交换三元组行列并按新行序重排`],pitfalls:[`地址公式混用行数和列数`,`上下三角映射时忘记交换下标`,`三元组表遗漏矩阵形状信息`],complexity:[{label:`普通矩阵空间`,value:`O(mn)`},{label:`对称矩阵`,value:`O(n²/2)`},{label:`三元组空间`,value:`O(t)`},{label:`坐标映射`,value:`O(1)`}],questions:[{question:`m×n 矩阵按行优先存储时，A[i][j] 的线性偏移是？`,options:[`i×n+j`,`j×m+i`,`i+j`],answer:0,explanation:`前 i 行共有 i×n 个元素，再加本行列偏移 j。`},{question:`n 阶对称矩阵压缩存储需要多少个槽位？`,options:[`n`,`n(n+1)/2`,`n²`],answer:1,explanation:`只存上三角或下三角（包含主对角线），元素数为 n(n+1)/2。`}]},{id:`union-find`,chapter:j.tree,index:`17`,title:`并查集`,subtitle:`同步观察 parent/rank 数组与集合森林，比较按秩合并和路径压缩。`,tag:`树 · 集合`,difficulty:`核心`,duration:`18 min`,concepts:[`Find`,`按秩合并`,`路径压缩`],examPoints:[`Find 沿 parent 指针到达自指根节点`,`按秩合并把较矮树挂到较高树下`,`路径压缩不改变集合划分，只缩短后续查找路径`],pitfalls:[`把普通节点当作根直接合并`,`秩不等时仍错误增加秩`,`路径压缩后破坏根节点自指`],complexity:[{label:`朴素 Find`,value:`O(n)`},{label:`优化均摊`,value:`O(α(n))`},{label:`空间`,value:`O(n)`},{label:`集合判定`,value:`根相同`}],questions:[{question:`并查集中两个元素属于同一集合的判据是什么？`,options:[`下标相邻`,`Find 后根相同`,`rank 相同`],answer:1,explanation:`并查集用代表元区分集合，两个元素最终找到同一个根才表示连通。`},{question:`路径压缩会改变什么？`,options:[`集合划分`,`节点权值`,`部分 parent 指针`],answer:2,explanation:`路径上的节点改为直接指向根，但连通关系保持不变。`}]},{id:`huffman-tree`,chapter:j.tree,index:`18`,title:`Huffman 树与编码`,subtitle:`逐轮合并两个最小权值节点，生成前缀编码并核对带权路径长度 WPL。`,tag:`树 · 贪心`,difficulty:`核心`,duration:`20 min`,concepts:[`最优二叉树`,`WPL`,`前缀编码`],examPoints:[`每轮选择权值最小的两棵树合并`,`Huffman 树的带权路径长度达到最小`,`字符只放在叶节点可保证任一编码不是另一编码的前缀`],pitfalls:[`选择两个最小权值后忘记将和重新入队`,`把内部节点也当作字符编码`,`计算 WPL 时把根深度记为 1`],complexity:[{label:`建树时间`,value:`O(n log n)`},{label:`节点数`,value:`2n-1`},{label:`编码性质`,value:`前缀码`},{label:`WPL`,value:`最小`}],questions:[{question:`构造 Huffman 树时每轮选取什么？`,options:[`权值最大的两棵树`,`权值最小的两棵树`,`深度最大的两个叶子`],answer:1,explanation:`贪心策略每轮合并当前森林中权值最小的两棵树。`},{question:`为什么 Huffman 编码不会产生前缀冲突？`,options:[`编码长度都相同`,`符号只对应叶节点`,`权值互不相同`],answer:1,explanation:`叶节点不可能是另一个叶节点的祖先，所以一个完整编码不会成为另一编码的前缀。`}]},{id:`b-tree-family`,chapter:j.search,index:`19`,title:`B 树与 B+ 树`,subtitle:`推演多路查找、上溢分裂、删除借位/合并，以及 B+ 树叶链范围扫描。`,tag:`查找 · 多路树`,difficulty:`难点`,duration:`25 min`,concepts:[`多路平衡查找`,`分裂/借位/合并`,`B+ 叶节点链`],examPoints:[`m 阶 B 树节点最多有 m 个子树和 m-1 个关键字`,`B 树上溢时提升中间关键字，删除下溢时先借位再合并`,`B+ 树数据只在叶节点，叶链适合范围查找`],pitfalls:[`混淆阶数与节点最大关键字数`,`分裂后忘记把中间关键字提升到父节点`,`把 B+ 内部索引关键字当作最终数据记录`],complexity:[{label:`查找/更新`,value:`O(logₘ n)`},{label:`节点最大子树`,value:`m`},{label:`节点最大关键字`,value:`m-1`},{label:`B+ 范围扫描`,value:`O(log n+k)`}],questions:[{question:`m 阶 B 树中一个节点最多有多少个关键字？`,options:[`m`,`m-1`,`⌈m/2⌉`],answer:1,explanation:`m 阶表示最多有 m 个子树，因此最多有 m-1 个分隔关键字。`},{question:`B+ 树范围查询定位首个叶节点后，应如何继续？`,options:[`每个关键字都重新从根查找`,`沿叶节点链顺序扫描`,`遍历所有内部节点`],answer:1,explanation:`B+ 树叶节点按关键字有序链接，沿 next 指针扫描即可连续输出范围结果。`}]},{id:`graph-storage`,chapter:j.graph,index:`20`,title:`图的存储结构`,subtitle:`逐步观察四种图存储，并在邻接矩阵和邻接表上对比增删顶点、增删边、边权和邻接点操作。`,tag:`图 · 存储表示`,difficulty:`核心`,duration:`20 min`,concepts:[`邻接矩阵`,`邻接表`,`十字/多重表`],examPoints:[`无向图的邻接矩阵关于主对角线对称`,`无向图邻接表中每条边对应两个边表节点`,`十字链表适合有向图，邻接多重表让无向边只保存一份`],pitfalls:[`把不存在的边权与权值 0 混淆`,`计算无向图邻接表边节点数时忘记乘 2`,`混淆十字链表的入弧链、出弧链与邻接多重表的端点链`],complexity:[{label:`矩阵空间`,value:`O(|V|²)`},{label:`邻接表空间`,value:`O(|V|+|E|)`},{label:`矩阵判边`,value:`O(1)`},{label:`表中找邻边`,value:`O(deg(v))`}],questions:[{question:`含 e 条边的无向图，其邻接表共有多少个边表节点？`,options:[`e`,`2e`,`e²`],answer:1,explanation:`每条无向边分别出现在两个端点的边表中，因此共有 2e 个边表节点。`},{question:`哪种存储结构让无向边只保留一份边记录？`,options:[`普通邻接表`,`邻接多重表`,`十字链表`],answer:1,explanation:`邻接多重表的一条边记录同时通过 ilink、jlink 接入两个端点的边链。`}]},{id:`minimum-spanning-tree`,chapter:j.graph,index:`21`,title:`Prim 与 Kruskal`,subtitle:`对照跨割顶点扩张和全局边排序，观察候选边、并查集分量、成环拒绝与非连通失败。`,tag:`图 · 最小生成树`,difficulty:`重点`,duration:`22 min`,concepts:[`Prim 与割`,`Kruskal 边排序`,`并查集判环`],examPoints:[`Prim 每轮选择连接已选集与未选集的最小跨割边`,`Kruskal 按边权升序选择不成环的边`,`连通图 MST 恰有 |V|-1 条边；非连通图只能得到生成森林`],pitfalls:[`Prim 从全图选最小边而忽略跨割条件`,`Kruskal 只按权值选择却不判环`,`边数不足 |V|-1 时仍宣称得到 MST`],complexity:[{label:`Prim（矩阵）`,value:`O(|V|²)`},{label:`Kruskal`,value:`O(|E| log |E|)`},{label:`MST 边数`,value:`|V|-1`},{label:`默认图权值`,value:`13`}],questions:[{question:`Prim 当前已选顶点集为 S，下一条边必须满足什么？`,options:[`两个端点都在 S`,`恰有一个端点在 S`,`全图权值最大`],answer:1,explanation:`Prim 选择跨越割 (S, V-S) 的最小边，因此恰有一个端点在 S。`},{question:`Kruskal 遇到两个端点已属于同一分量的边时应当？`,options:[`加入 MST`,`拒绝该边`,`删除已有边`],answer:1,explanation:`端点已连通时加入该边必然形成回路，所以应拒绝。`}]},{id:`floyd-shortest-path`,chapter:j.graph,index:`22`,title:`Floyd 多源最短路`,subtitle:`让图、dist 与 path 矩阵随中间点 k 同步推进，并恢复路径、识别不可达与负权回路。`,tag:`图 · 动态规划`,difficulty:`重点`,duration:`24 min`,concepts:[`动态规划分层`,`dist/path 矩阵`,`路径恢复与负环`],examPoints:[`第 k 轮允许编号不超过 k 的顶点作为中间点`,`状态转移为 dist[i][j]=min(dist[i][j], dist[i][k]+dist[k][j])`,`算法结束后主对角线存在负值说明图中存在负权回路`],pitfalls:[`把 Floyd 误写成只从一个源点扩张`,`更新距离却没有同步更新下一跳 path[i][j]`,`两段子路径有一段不可达时仍直接相加`],complexity:[{label:`时间`,value:`O(|V|³)`},{label:`空间`,value:`O(|V|²)`},{label:`支持负边`,value:`是`},{label:`负环`,value:`对角元检测`}],questions:[{question:`Floyd 第 k 轮的核心含义是什么？`,options:[`只计算从 k 出发的路径`,`允许 k 作为新增中间点`,`删除顶点 k`],answer:1,explanation:`第 k 轮比较原路径与经 k 中转的两段路径，形成逐层扩大中间点集合的动态规划。`},{question:`Floyd 运行后 dist[v][v] < 0 说明什么？`,options:[`v 不可达`,`存在可达负权回路`,`矩阵未初始化`],answer:1,explanation:`从 v 出发沿负环回到 v 会得到负长度闭合路径，因此有限最短路不再有定义。`}]},{id:`dag-applications`,chapter:j.graph,index:`23`,title:`拓扑排序与关键路径`,subtitle:`从零入度顶点出发逐边递减，并沿拓扑序和逆拓扑序计算 ve、vl 与活动余量。`,tag:`图 · DAG 应用`,difficulty:`难点`,duration:`26 min`,concepts:[`AOV 网拓扑排序`,`AOE 网 ve/vl`,`关键活动与工期`],examPoints:[`Kahn 算法输出顶点数少于 |V| 时说明存在有向环`,`事件最早时间 ve 按拓扑序取前驱路径最大值，vl 按逆拓扑序取后继约束最小值`,`活动最早开始时间 e=ve[u]，最迟开始时间 l=vl[v]-w；e=l 的活动为关键活动`],pitfalls:[`删除顶点后忘记把所有出边终点的入度分别减一`,`计算 ve 时取最小值或计算 vl 时取最大值`,`把关键路径误认为唯一，或只凭最长单边判断关键活动`],complexity:[{label:`拓扑排序`,value:`O(|V|+|E|)`},{label:`关键路径`,value:`O(|V|+|E|)`},{label:`默认工期`,value:`10`},{label:`环检测`,value:`输出计数`}],questions:[{question:`拓扑排序结束后只输出了部分顶点，说明什么？`,options:[`图不连通`,`图中存在有向环`,`边权出现负数`],answer:1,explanation:`剩余顶点的入度始终无法归零，说明它们处于有向环约束中。`},{question:`AOE 网中活动 <u,v> 权值为 w，其最迟开始时间是？`,options:[`ve[u]+w`,`vl[v]-w`,`vl[u]+w`],answer:1,explanation:`为了不延误事件 v 的最迟发生时间，活动最迟必须在 vl[v]-w 时开始。`}]},{id:`sequential-block-search`,chapter:j.search,index:`24`,title:`顺序查找与分块查找`,subtitle:`从表尾哨兵扫描到索引表定位，观察比较次数、候选块与平均查找长度 ASL。`,tag:`查找 · 线性与索引`,difficulty:`基础`,duration:`20 min`,concepts:[`哨兵顺序查找`,`分块索引表`,`成功/失败 ASL`],examPoints:[`哨兵设置在 A[0]，从表尾向前扫描，可省去循环中的越界判断`,`分块查找要求块间有序、块内可以无序，先查索引再在候选块内顺序查找`,`等长分块的成功 ASL 近似等于索引查找 ASL 与块内查找 ASL 之和`],pitfalls:[`把命中 A[0] 的哨兵误判为查找成功`,`误认为分块查找要求每一块内部也有序`,`只统计块内比较次数而漏掉索引表比较次数`],complexity:[{label:`顺序查找`,value:`O(n)`},{label:`分块查找`,value:`O(m+s)`},{label:`顺序成功 ASL`,value:`(n+1)/2`},{label:`块内顺序`,value:`无需有序`}],questions:[{question:`哨兵顺序查找最终停在 A[0] 表示什么？`,options:[`找到第一个元素`,`查找失败`,`数组越界`],answer:1,explanation:`A[0] 是人为写入的 key，不属于原表；停在哨兵说明真实记录中没有目标。`},{question:`分块查找对数据次序的基本要求是？`,options:[`块间有序、块内可无序`,`块间无序、块内有序`,`全表严格有序`],answer:0,explanation:`索引表依赖各块最大关键字递增，而候选块内部仍可使用顺序查找。`}]},{id:`bst-red-black`,chapter:j.search,index:`25`,title:`BST 与红黑树`,subtitle:`沿比较路径完成 BST 查找、插入和三类删除，再观察红黑树变色与单旋/双旋修复。`,tag:`查找 · 动态树表`,difficulty:`难点`,duration:`26 min`,concepts:[`BST 插入与删除`,`红黑树四条性质`,`变色与旋转修复`],examPoints:[`BST 中序遍历得到严格递增序列`,`删除双孩子节点时可用中序后继替换，再转化为删除至多一个孩子的节点`,`红黑树从根到叶的各路径黑高相同，插入红节点后通过变色和旋转消除红红冲突`],pitfalls:[`只复制后继关键字却忘记删除后继原节点`,`把空指针 NIL 漏算为黑色`,`双旋时颠倒先旋父节点、再旋祖父节点的顺序`],complexity:[{label:`BST 平均查找`,value:`O(log n)`},{label:`BST 最坏查找`,value:`O(n)`},{label:`红黑树查改`,value:`O(log n)`},{label:`插入旋转`,value:`至多 2 次`}],questions:[{question:`BST 删除有两个孩子的节点时，常用哪种节点替换？`,options:[`任意叶节点`,`中序后继或中序前驱`,`根节点`],answer:1,explanation:`中序后继是右子树最小节点，中序前驱是左子树最大节点，替换后仍保持 BST 次序。`},{question:`红黑树插入后父节点和叔节点都为红色，应先怎样修复？`,options:[`直接删除父节点`,`父叔变黑、祖父变红并向上检查`,`只旋转新节点`],answer:1,explanation:`叔红对应变色情形；若祖父成为根，最终还要把根重新置黑。`}]},{id:`linked-family`,chapter:j[`linear-list`],index:`26`,title:`链式结构家族`,subtitle:`对照双链表、循环单链表、循环双链表、链栈和链队列，逐条核对 next、prev、top、front 与 rear。`,tag:`链表 · 指针结构`,difficulty:`核心`,duration:`25 min`,concepts:[`双链表四指针`,`循环单/双链表回指`,`链栈与链队列`],examPoints:[`双链表插入和删除必须成对维护前驱、后继方向的指针`,`循环单链表尾节点 next 指向头结点，遍历以再次到达头结点结束`,`带头结点循环双链表满足 HEAD.next=首元、HEAD.prev=尾元，首元.prev=HEAD、尾元.next=HEAD；空表时 HEAD.next=HEAD.prev=HEAD`,`链栈在表头执行入栈/出栈；带头结点链队空时 front==rear，删除最后节点后 rear 必须回到 front`],pitfalls:[`只修改双链表的 next 而遗漏 prev`,`循环表仍使用 p!=NULL 导致死循环`,`循环双链表插入或删除尾元后忘记同步 HEAD.prev，删除唯一节点后忘记恢复 HEAD 自环`,`链队删除唯一数据节点后留下悬空 rear`],complexity:[{label:`已知位置插删`,value:`O(1)`},{label:`按位定位`,value:`O(n)`},{label:`链栈 push/pop`,value:`O(1)`},{label:`链队入队/出队`,value:`O(1)`}],questions:[{question:`在节点 p 后插入 s 的双链表操作中，为什么要先保存并连接原后继？`,options:[`避免丢失后半条链`,`减少节点数量`,`让 p 成为尾节点`],answer:0,explanation:`先让 s 接住 p 的原后继并修复回指，最后再令 p->next=s，才能保持全过程可达。`},{question:`带头结点循环双链表在删除唯一数据节点后，HEAD 的两个指针应是什么状态？`,options:[`HEAD.next=NULL 且 HEAD.prev=NULL`,`HEAD.next=HEAD 且 HEAD.prev=HEAD`,`HEAD.next=NULL 且 HEAD.prev=HEAD`],answer:1,explanation:`循环双链表不出现 NULL 终止；删除唯一数据节点后令 HEAD.next=HEAD.prev=HEAD，恢复空表自环。`},{question:`带头结点链队删除唯一数据节点后，rear 应指向哪里？`,options:[`被释放节点`,`NULL`,`front（头结点）`],answer:2,explanation:`队空条件为 front==rear，因此删除最后节点必须令 rear=front。`}]},{id:`threaded-tree`,chapter:j.tree,index:`27`,title:`中序线索二叉树`,subtitle:`把空孩子指针改造成前驱/后继线索，再用 FirstNode 与 NextNode 完成无栈中序遍历。`,tag:`树 · 线索化`,difficulty:`重点`,duration:`24 min`,concepts:[`中序线索化`,`前驱与后继`,`无栈遍历`],examPoints:[`ltag/rtag=0 表示孩子指针，等于 1 表示前驱/后继线索`,`中序首节点是一路沿左孩子到达的节点；若 rtag=1 可直接得到后继，否则后继是右子树最左节点`,`线索遍历不需要递归栈，但线索化过程本身通常仍按中序递归完成`],pitfalls:[`把非空孩子指针错误改造成线索`,`遍历时不检查 tag，沿线索再次进入子树`,`混淆线索化算法的 pre（前一个访问节点）与父节点`],complexity:[{label:`线索化`,value:`O(n)`},{label:`完整遍历`,value:`O(n)`},{label:`求直接后继`,value:`均摊 O(1)`},{label:`遍历辅助空间`,value:`O(1)`}],questions:[{question:`中序线索树中 p->rtag==1 表示什么？`,options:[`p->right 是右孩子`,`p->right 是中序后继线索`,`p 没有前驱`],answer:1,explanation:`rtag=1 表示原右指针为空，已改为指向中序后继。`},{question:`若 p->rtag==0，p 的中序后继如何取得？`,options:[`直接取 p->right`,`取右子树最左节点`,`取左子树最右节点`],answer:1,explanation:`rtag=0 表示存在真实右子树，中序后继是该右子树中第一个被访问的最左节点。`}]},{id:`forest-conversion`,chapter:j.tree,index:`28`,title:`树、森林与二叉树转换`,subtitle:`并排观察原森林与左孩子右兄弟二叉树，逐指针完成转换并验证遍历对应关系。`,tag:`树 · 存储转换`,difficulty:`重点`,duration:`22 min`,concepts:[`双亲表示`,`左孩子右兄弟`,`遍历对应`],examPoints:[`孩子兄弟表示中左指针指向第一个孩子，右指针指向下一个兄弟`,`森林转换时各棵树的根依次作为右兄弟`,`森林先根遍历对应二叉树先序，森林后根遍历对应二叉树中序`],pitfalls:[`把右指针误认为最后一个孩子`,`转换森林时遗漏根节点之间的右兄弟连接`,`误把森林后根遍历对应成二叉树后序`],complexity:[{label:`建立双亲表`,value:`O(n)`},{label:`结构转换`,value:`O(n)`},{label:`完整遍历`,value:`O(n)`},{label:`双亲查询`,value:`O(1)`}],questions:[{question:`孩子兄弟表示法中节点的右指针表示什么？`,options:[`第一个孩子`,`下一个兄弟`,`双亲节点`],answer:1,explanation:`右指针 nextSibling 指向同一双亲下的下一个兄弟。`},{question:`森林的后根遍历对应其二叉树表示的哪种遍历？`,options:[`先序`,`中序`,`后序`],answer:1,explanation:`左孩子右兄弟表示下，森林后根遍历恰好等于对应二叉树的中序遍历。`}]},{id:`radix-external-sort`,chapter:j.sorting,index:`29`,title:`基数排序与外部排序`,subtitle:`从稳定的按位分配/收集走到初始归并段、k 路归并与败者树路径调整。`,tag:`排序 · 外存`,difficulty:`综合`,duration:`30 min`,concepts:[`LSD 基数排序`,`置换选择与归并段`,`k 路归并与败者树`],examPoints:[`LSD 每一趟必须稳定分配与收集，最低位到最高位依次进行`,`增大归并路数 k 可减少归并趟数，但普通选择最小段首的比较代价会上升`,`败者树使每输出一个记录后的重新选择只需 O(log k) 次比较`],pitfalls:[`把各桶当成栈导致同一关键字次序被逆转`,`置换选择时忘记冻结小于当前归并段最后输出值的记录`,`混淆败者树内部节点保存败者、根保存胜者`],complexity:[{label:`LSD 时间`,value:`O(d(n+r))`},{label:`LSD 空间`,value:`O(n+r)`},{label:`k 路选择`,value:`O(log k)/记录`},{label:`归并趟数`,value:`⌈logₖ r⌉`}],questions:[{question:`LSD 基数排序每一趟分配和收集必须满足什么性质？`,options:[`原地`,`稳定`,`比较次数固定`],answer:1,explanation:`低位排序结果要被更高位排序保留，因此每一趟必须稳定。`},{question:`败者树中内部节点通常保存什么？`,options:[`本场比较的胜者`,`本场比较的败者`,`已经输出的记录`],answer:1,explanation:`败者留在内部节点，胜者继续向根比较，根位置记录总胜者。`}]}],ir=function(e=rr){return Object.values(j).map(t=>({label:t,labs:e.filter(e=>e.chapter===t)})).filter(e=>e.labs.length>0)}();function ar(e){return rr.find(t=>t.id===e)??rr[0]}var or=`#include <stdbool.h>
#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

#define DEGREE 2
#define MAX_KEYS (2 * DEGREE - 1)
#define MAX_CHILDREN (2 * DEGREE)

typedef struct BTreeNode {
    int count;
    int keys[MAX_KEYS];
    struct BTreeNode *children[MAX_CHILDREN];
    bool leaf;
} BTreeNode;

#define BP_MAX_ORDER 6

typedef struct BPlusNode {
    int count;
    int keys[BP_MAX_ORDER];
    struct BPlusNode *children[BP_MAX_ORDER + 1];
    struct BPlusNode *next;
    bool leaf;
} BPlusNode;

static BTreeNode *new_node(bool leaf) {
    BTreeNode *node = calloc(1U, sizeof(*node));
    if (node == NULL) {
        fprintf(stderr, "allocation failed\\n");
        exit(EXIT_FAILURE);
    }
    node->leaf = leaf;
    return node;
}

static BTreeNode *search(BTreeNode *node, int key) {
    int index = 0;
    while (index < node->count && key > node->keys[index]) ++index;
    if (index < node->count && node->keys[index] == key) return node;
    return node->leaf ? NULL : search(node->children[index], key);
}

static void split_child(BTreeNode *parent, int index) {
    BTreeNode *left = parent->children[index];
    BTreeNode *right = new_node(left->leaf);
    right->count = DEGREE - 1;
    for (int i = 0; i < DEGREE - 1; ++i) right->keys[i] = left->keys[i + DEGREE];
    if (!left->leaf) {
        for (int i = 0; i < DEGREE; ++i) right->children[i] = left->children[i + DEGREE];
    }
    left->count = DEGREE - 1;
    for (int i = parent->count; i >= index + 1; --i) parent->children[i + 1] = parent->children[i];
    parent->children[index + 1] = right;
    for (int i = parent->count - 1; i >= index; --i) parent->keys[i + 1] = parent->keys[i];
    parent->keys[index] = left->keys[DEGREE - 1];
    ++parent->count;
}

static void insert_non_full(BTreeNode *node, int key) {
    int index = node->count - 1;
    if (node->leaf) {
        while (index >= 0 && key < node->keys[index]) {
            node->keys[index + 1] = node->keys[index];
            --index;
        }
        node->keys[index + 1] = key;
        ++node->count;
        return;
    }
    while (index >= 0 && key < node->keys[index]) --index;
    ++index;
    if (node->children[index]->count == MAX_KEYS) {
        split_child(node, index);
        if (key > node->keys[index]) ++index;
    }
    insert_non_full(node->children[index], key);
}

static void insert(BTreeNode **root, int key) {
    if (search(*root, key) != NULL) return;
    if ((*root)->count == MAX_KEYS) {
        BTreeNode *new_root = new_node(false);
        new_root->children[0] = *root;
        split_child(new_root, 0);
        *root = new_root;
    }
    insert_non_full(*root, key);
}

static int find_key(const BTreeNode *node, int key) {
    int index = 0;
    while (index < node->count && node->keys[index] < key) ++index;
    return index;
}

static int predecessor(BTreeNode *node) {
    while (!node->leaf) node = node->children[node->count];
    return node->keys[node->count - 1];
}

static int successor(BTreeNode *node) {
    while (!node->leaf) node = node->children[0];
    return node->keys[0];
}

static void remove_key(BTreeNode *node, int key);

static void merge_children(BTreeNode *parent, int index) {
    BTreeNode *left = parent->children[index];
    BTreeNode *right = parent->children[index + 1];
    left->keys[DEGREE - 1] = parent->keys[index];
    for (int i = 0; i < right->count; ++i) left->keys[i + DEGREE] = right->keys[i];
    if (!left->leaf) {
        for (int i = 0; i <= right->count; ++i) left->children[i + DEGREE] = right->children[i];
    }
    for (int i = index + 1; i < parent->count; ++i) parent->keys[i - 1] = parent->keys[i];
    for (int i = index + 2; i <= parent->count; ++i) parent->children[i - 1] = parent->children[i];
    left->count += right->count + 1;
    --parent->count;
    free(right);
}

static void borrow_previous(BTreeNode *parent, int index) {
    BTreeNode *node = parent->children[index];
    BTreeNode *sibling = parent->children[index - 1];
    for (int i = node->count - 1; i >= 0; --i) node->keys[i + 1] = node->keys[i];
    if (!node->leaf) {
        for (int i = node->count; i >= 0; --i) node->children[i + 1] = node->children[i];
    }
    node->keys[0] = parent->keys[index - 1];
    if (!node->leaf) node->children[0] = sibling->children[sibling->count];
    parent->keys[index - 1] = sibling->keys[sibling->count - 1];
    ++node->count;
    --sibling->count;
}

static void borrow_next(BTreeNode *parent, int index) {
    BTreeNode *node = parent->children[index];
    BTreeNode *sibling = parent->children[index + 1];
    node->keys[node->count] = parent->keys[index];
    if (!node->leaf) node->children[node->count + 1] = sibling->children[0];
    parent->keys[index] = sibling->keys[0];
    for (int i = 1; i < sibling->count; ++i) sibling->keys[i - 1] = sibling->keys[i];
    if (!sibling->leaf) {
        for (int i = 1; i <= sibling->count; ++i) sibling->children[i - 1] = sibling->children[i];
    }
    ++node->count;
    --sibling->count;
}

static void fill_child(BTreeNode *parent, int index) {
    if (index > 0 && parent->children[index - 1]->count >= DEGREE) {
        borrow_previous(parent, index);
    } else if (index < parent->count && parent->children[index + 1]->count >= DEGREE) {
        borrow_next(parent, index);
    } else if (index < parent->count) {
        merge_children(parent, index);
    } else {
        merge_children(parent, index - 1);
    }
}

static void remove_from_non_leaf(BTreeNode *node, int index) {
    int key = node->keys[index];
    if (node->children[index]->count >= DEGREE) {
        int replacement = predecessor(node->children[index]);
        node->keys[index] = replacement;
        remove_key(node->children[index], replacement);
    } else if (node->children[index + 1]->count >= DEGREE) {
        int replacement = successor(node->children[index + 1]);
        node->keys[index] = replacement;
        remove_key(node->children[index + 1], replacement);
    } else {
        merge_children(node, index);
        remove_key(node->children[index], key);
    }
}

static void remove_key(BTreeNode *node, int key) {
    int index = find_key(node, key);
    if (index < node->count && node->keys[index] == key) {
        if (node->leaf) {
            for (int i = index + 1; i < node->count; ++i) node->keys[i - 1] = node->keys[i];
            --node->count;
        } else {
            remove_from_non_leaf(node, index);
        }
        return;
    }
    if (node->leaf) return;
    bool last_child = index == node->count;
    if (node->children[index]->count < DEGREE) fill_child(node, index);
    if (last_child && index > node->count) remove_key(node->children[index - 1], key);
    else remove_key(node->children[index], key);
}

static void delete(BTreeNode **root, int key) {
    remove_key(*root, key);
    if ((*root)->count == 0 && !(*root)->leaf) {
        BTreeNode *old_root = *root;
        *root = old_root->children[0];
        free(old_root);
    }
}

static void print_in_order(const BTreeNode *node) {
    for (int i = 0; i < node->count; ++i) {
        if (!node->leaf) print_in_order(node->children[i]);
        printf("%d ", node->keys[i]);
    }
    if (!node->leaf) print_in_order(node->children[node->count]);
}

static void destroy(BTreeNode *node) {
    if (!node->leaf) {
        for (int i = 0; i <= node->count; ++i) destroy(node->children[i]);
    }
    free(node);
}

/* trace-begin: bplus-insert */
static BPlusNode *bp_new(bool leaf) {
    BPlusNode *p = calloc(1, sizeof(*p));
    if (!p) exit(EXIT_FAILURE);
    p->leaf = leaf;
    return p;
}

static int bp_upper(const BPlusNode *p, int key) {
    int i = 0;
    while (i < p->count && key >= p->keys[i]) ++i;
    return i;
}

static void bp_split_child(BPlusNode *parent, int i) {
    BPlusNode *p = parent->children[i];
    BPlusNode *right = bp_new(p->leaf);
    int mid = p->leaf ? (p->count + 1) / 2 : p->count / 2;
    int separator = p->keys[mid];                              /* @bp:separator */
    int start = mid + (p->leaf ? 0 : 1);                       /* @bp:offset */
    for (int j = start; j < p->count; ++j) right->keys[right->count++] = p->keys[j]; /* @bp:copy */
    if (p->leaf) {
        right->next = p->next; p->next = right;                /* @bp:link */
    } else {
        for (int j = 0; j <= right->count; ++j) right->children[j] = p->children[mid + 1 + j]; /* @bp:children */
    }
    p->count = mid;                                            /* @bp:truncate */
    for (int j = parent->count; j > i; --j) {
        parent->keys[j] = parent->keys[j - 1];
        parent->children[j + 1] = parent->children[j];
    }
    parent->keys[i] = separator;                              /* @bp:index */
    parent->children[i + 1] = right; ++parent->count;          /* @bp:attach */
}

static bool bp_insert_at(BPlusNode *p, int order, int key) {
    if (p->leaf) {
        int i = 0;
        while (i < p->count && p->keys[i] < key) ++i;           /* @bp:locate */
        if (i < p->count && p->keys[i] == key) return false;
        for (int j = p->count; j > i; --j) p->keys[j] = p->keys[j - 1];
        p->keys[i] = key; ++p->count;                          /* @bp:write */
        return true;
    }
    int i = bp_upper(p, key);                                 /* @bp:route */
    if (!bp_insert_at(p->children[i], order, key)) return false;
    if (p->children[i]->count >= order) bp_split_child(p, i);  /* @bp:split */
    return true;
}

static bool bp_insert(BPlusNode **root, int order, int key) {   /* @bp:insert-head */
    if (!bp_insert_at(*root, order, key)) return false;
    if ((*root)->count >= order) {
        BPlusNode *new_root = bp_new(false);
        new_root->children[0] = *root;                         /* @bp:old-root */
        bp_split_child(new_root, 0);                          /* @bp:root-split */
        *root = new_root;                                     /* @bp:new-root */
    }
    return true;                                              /* @bp:insert-end */
}
/* trace-end: bplus-insert */

static void bp_destroy(BPlusNode *p) {
    if (!p->leaf) for (int i = 0; i <= p->count; ++i) bp_destroy(p->children[i]);
    free(p);
}

static const BPlusNode *bp_locate(const BPlusNode *p, int key) {
    while (!p->leaf) p = p->children[bp_upper(p, key)];
    return p;
}

static int bp_min(const BPlusNode *p) {
    while (!p->leaf) p = p->children[0];
    return p->keys[0];
}

static bool bp_valid(const BPlusNode *p, int order, bool root, int depth, int *leaf_depth) {
    if (p->count >= order || (!root && p->count < (p->leaf ? order / 2 : (order - 1) / 2))) return false;
    for (int i = 1; i < p->count; ++i) if (p->keys[i - 1] >= p->keys[i]) return false;
    if (p->leaf) {
        if (*leaf_depth < 0) *leaf_depth = depth;
        return *leaf_depth == depth;
    }
    for (int i = 0; i <= p->count; ++i)
        if (!bp_valid(p->children[i], order, false, depth + 1, leaf_depth) ||
            (i && p->keys[i - 1] != bp_min(p->children[i]))) return false;
    return true;
}

static bool bp_check_insertions(int order) {
    BPlusNode *root = bp_new(true);
    bool ok = true;
    for (int i = 0; i < 25; ++i) {
        int depth = -1;
        if (!bp_insert(&root, order, (i * 13) % 25) || !bp_valid(root, order, true, 0, &depth)) { ok = false; break; }
    }
    int expected = 0;
    if (ok) {
        for (const BPlusNode *leaf = bp_locate(root, -1); leaf; leaf = leaf->next) {
            for (int i = 0; i < leaf->count; ++i) if (leaf->keys[i] != expected++) ok = false;
        }
        ok = ok && expected == 25 && !bp_insert(&root, order, 13);
    }
    bp_destroy(root);
    return ok;
}

static void range_scan(const BPlusNode *leaf, int low, int high) {
    while (leaf != NULL) {
        for (int i = 0; i < leaf->count; ++i) {
            if (leaf->keys[i] >= low && leaf->keys[i] <= high) printf("%d ", leaf->keys[i]);
            if (leaf->keys[i] > high) return;
        }
        leaf = leaf->next;
    }
}

int main(void) {
    const int initial[] = {10, 20, 5, 6, 12, 30, 7, 17};
    BTreeNode *root = new_node(true);
    for (size_t i = 0; i < sizeof(initial) / sizeof(initial[0]); ++i) insert(&root, initial[i]);
    insert(&root, 3);
    printf("search(17)=%s\\n", search(root, 17) != NULL ? "found" : "missing");
    delete(&root, 30);
    printf("B-tree: ");
    print_in_order(root);
    putchar('\\n');

    BPlusNode *plus = bp_new(true);
    for (size_t i = 0; i < sizeof(initial) / sizeof(initial[0]); ++i) (void)bp_insert(&plus, 4, initial[i]);
    printf("B+ range [7,20]: ");
    range_scan(bp_locate(plus, 7), 7, 20);
    putchar('\\n');
    bp_destroy(plus);
    destroy(root);
    for (int order = 3; order <= BP_MAX_ORDER; ++order)
        if (!bp_check_insertions(order)) return EXIT_FAILURE;
    puts("B+ insert: orders 3..6, separators, leaf chain and duplicate rejection OK");
    return 0;
}
`,sr=`#include <stdio.h>

#define N 6
#define E 8
#define MAX_EDGES (E + 1)

typedef struct { int from, to, weight; } Edge;

static const Edge edges[E] = {
    {0, 1, 3}, {0, 2, 2}, {1, 3, 4}, {1, 4, 2},
    {2, 3, 2}, {2, 4, 3}, {3, 5, 3}, {4, 5, 4}
};

/* trace-begin: topological-sort */
static int topological_sort(const Edge graph[], int edge_count, int topo[N]) {
    int indegree[N] = {0}, queue[N], head = 0, tail = 0, count = 0; /* @t:init */
    int first[N], last[N], next[MAX_EDGES];
    for (int u = 0; u < N; ++u) first[u] = last[u] = -1;
    for (int i = 0; i < edge_count; ++i) {
        int u = graph[i].from, v = graph[i].to;
        /* 追加到出边链尾，保留输入顺序。 */
        next[i] = -1;
        if (last[u] == -1) first[u] = i;
        else next[last[u]] = i;
        last[u] = i;
        ++indegree[v];                                      /* @t:count */
    }
    for (int v = 0; v < N; ++v)
        if (indegree[v] == 0) queue[tail++] = v;               /* @t:seed */
    while (head < tail) {
        int u = queue[head++];                               /* @t:pop */
        topo[count++] = u;                                   /* @t:emit */
        for (int i = first[u]; i != -1; i = next[i]) {
            int v = graph[i].to;
            --indegree[v];                                   /* @t:decrement */
            if (indegree[v] == 0) queue[tail++] = v;            /* @t:enqueue */
        }
    }
    return count;                                            /* @t:result */
}
/* trace-end: topological-sort */

/* trace-begin: critical-path */
static void critical_path(const int topo[N]) {                /* @c:start */
    int ve[N] = {0}, vl[N], i, j;
    for (i = 0; i < N; ++i) {
        int u = topo[i];
        for (j = 0; j < E; ++j) {
            if (edges[j].from == u && ve[edges[j].to] < ve[u] + edges[j].weight)
                ve[edges[j].to] = ve[u] + edges[j].weight;      /* @c:forward */
        }
    }
    for (i = 0; i < N; ++i) vl[i] = ve[topo[N - 1]];            /* @c:init */
    for (i = N - 1; i >= 0; --i) {
        int u = topo[i];
        for (j = 0; j < E; ++j) {
            if (edges[j].from == u && vl[u] > vl[edges[j].to] - edges[j].weight)
                vl[u] = vl[edges[j].to] - edges[j].weight;      /* @c:backward */
        }
    }
    printf("duration=%d critical=", ve[5]);
    for (i = 0; i < E; ++i) {
        int earliest = ve[edges[i].from];
        int latest = vl[edges[i].to] - edges[i].weight;        /* @c:slack */
        if (earliest == latest) printf("%c-%c ", "SABCDT"[edges[i].from], "SABCDT"[edges[i].to]); /* @c:activity */
    }
    putchar('\\n');                                           /* @c:done */
}
/* trace-end: critical-path */

int main(void) {
    int topo[N], count = topological_sort(edges, E, topo), i;
    if (count != N) { puts("cycle"); return 1; }                /* @t:cycle */
    printf("topo=");
    for (i = 0; i < N; ++i) printf("%c%s", "SABCDT"[topo[i]], i + 1 == N ? "\\n" : "-");
    critical_path(topo);
    Edge cycle[MAX_EDGES];
    for (i = 0; i < E; ++i) cycle[i] = edges[i];
    cycle[E] = (Edge){5, 1, 1};
    if (topological_sort(cycle, E + 1, topo) != 2) return 1;
    puts("cycle test: only S and B can be output");
    return 0;
}
`,cr=`#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define V 6
#define E 8
#define INF 9999

typedef struct ArcNode {
    int adjvex;
    int weight;
    struct ArcNode *next;
} ArcNode;

typedef struct {
    ArcNode *first;
} VertexNode;

typedef struct {
    int ivex;
    int jvex;
    int weight;
    int ilink;
    int jlink;
} EdgeBox;

typedef struct ArcBox {
    int tailvex;
    int headvex;
    int weight;
    struct ArcBox *tlink;
    struct ArcBox *hlink;
} ArcBox;

typedef struct {
    ArcBox *firstin;
    ArcBox *firstout;
} OrthogonalVertex;

static const int edges[E][3] = {
    {0, 1, 4}, {0, 5, 2}, {1, 2, 5}, {1, 5, 1},
    {2, 3, 3}, {2, 4, 2}, {3, 4, 4}, {4, 5, 6}
};

/* 同一条记录在无向结构中解释为边，在十字链表中按 u -> v 解释为弧。 */

static void build_matrix(int matrix[V][V]) {
    for (int i = 0; i < V; ++i) {
        for (int j = 0; j < V; ++j) matrix[i][j] = (i == j) ? 0 : INF;
    }
    for (int k = 0; k < E; ++k) {
        int u = edges[k][0], v = edges[k][1], w = edges[k][2];
        matrix[u][v] = matrix[v][u] = w;
    }
}

static void add_arc(VertexNode list[V], int from, int to, int weight) {
    ArcNode *node = (ArcNode *)malloc(sizeof(*node));
    if (node == NULL) exit(EXIT_FAILURE);
    node->adjvex = to;
    node->weight = weight;
    node->next = list[from].first;
    list[from].first = node;
}

static void build_adjacency_list(VertexNode list[V]) {
    for (int i = 0; i < V; ++i) list[i].first = NULL;
    for (int k = E - 1; k >= 0; --k) {
        add_arc(list, edges[k][0], edges[k][1], edges[k][2]);
        add_arc(list, edges[k][1], edges[k][0], edges[k][2]);
    }
}

static void free_list(VertexNode list[V]) {
    for (int i = 0; i < V; ++i) {
        ArcNode *current = list[i].first;
        while (current != NULL) {
            ArcNode *next = current->next;
            free(current);
            current = next;
        }
    }
}

static void build_multilist(EdgeBox boxes[E]) {
    int first[V];
    for (int i = 0; i < V; ++i) first[i] = -1;
    for (int k = 0; k < E; ++k) {
        boxes[k].ivex = edges[k][0];
        boxes[k].jvex = edges[k][1];
        boxes[k].weight = edges[k][2];
        boxes[k].ilink = first[boxes[k].ivex];
        boxes[k].jlink = first[boxes[k].jvex];
        first[boxes[k].ivex] = first[boxes[k].jvex] = k;
    }
}

/* trace-begin: orthogonal-list */
static void add_orthogonal_arc(OrthogonalVertex vertices[V], int tail, int head, int weight) {
    ArcBox *arc = (ArcBox *)malloc(sizeof(*arc));
    if (arc == NULL) exit(EXIT_FAILURE);
    arc->tailvex = tail;
    arc->headvex = head;
    arc->weight = weight;                                    /* @ol:alloc */
    arc->tlink = vertices[tail].firstout;                      /* @ol:tlink */
    arc->hlink = vertices[head].firstin;                       /* @ol:hlink */
    vertices[tail].firstout = arc;                             /* @ol:out */
    vertices[head].firstin = arc;                              /* @ol:in */
}

static void build_orthogonal_list(OrthogonalVertex vertices[V]) {
    for (int i = 0; i < V; ++i) {
        vertices[i].firstin = NULL;
        vertices[i].firstout = NULL;                         /* @ol:init */
    }
    for (int k = 0; k < E; ++k)
        add_orthogonal_arc(vertices, edges[k][0], edges[k][1], edges[k][2]);
}
/* trace-end: orthogonal-list */

static void free_orthogonal_list(OrthogonalVertex vertices[V]) {
    for (int i = 0; i < V; ++i) {
        ArcBox *arc = vertices[i].firstout;
        while (arc != NULL) {
            ArcBox *next = arc->tlink;
            free(arc);
            arc = next;
        }
        vertices[i].firstout = NULL;
        vertices[i].firstin = NULL;
    }
}

/* 无向、无自环；固定槽位 A～G，删除顶点不重新编号。 */
#define CAP (V + 1)
typedef struct {
    bool use_list, live[CAP];
    int matrix[CAP][CAP];
    VertexNode list[CAP];
} EditGraph;

/* trace-begin: graph-operations */
static ArcNode **arc_slot(EditGraph *g, int u, int v) {
    ArcNode **p = &g->list[u].first;
    while (*p && (*p)->adjvex != v) p = &(*p)->next;          /* @go:walk */
    return p;
}

static int edge_value(EditGraph *g, int u, int v) {
    if (!g->live[u] || !g->live[v] || u == v) return INF;      /* @go:guard */
    if (!g->use_list) return g->matrix[u][v];                 /* @go:read-cell */
    ArcNode *p = *arc_slot(g, u, v);
    return p ? p->weight : INF;                              /* @go:read-list */
}

static bool add_vertex(EditGraph *g, int u) {
    if (g->live[u]) return false;                            /* @go:exists */
    g->live[u] = true;                                       /* @go:activate */
    return true;
}

static bool write_edge(EditGraph *g, int u, int v, int w, bool update) {
    if (!g->live[u] || !g->live[v] || u == v || w <= 0 || w >= INF) return false; /* @go:invalid */
    if ((edge_value(g, u, v) != INF) != update) return false; /* @go:presence */
    if (!g->use_list) {
        g->matrix[u][v] = g->matrix[v][u] = w;                /* @go:write-matrix */
    } else if (update) {
        (*arc_slot(g, u, v))->weight = (*arc_slot(g, v, u))->weight = w; /* @go:weight */
    } else {
        add_arc(g->list, u, v, w);                           /* @go:link-u */
        add_arc(g->list, v, u, w);                           /* @go:link-v */
    }
    return true;
}

static void unlink_arc(EditGraph *g, int u, int v) {
    ArcNode **slot = arc_slot(g, u, v);
    ArcNode *p = *slot;
    *slot = p->next;                                        /* @go:unlink */
    free(p);                                                /* @go:free */
}

static bool remove_edge(EditGraph *g, int u, int v) {
    if (edge_value(g, u, v) == INF) return false;              /* @go:no-edge */
    if (g->use_list) {
        unlink_arc(g, u, v);                                 /* @go:unlink-u */
        unlink_arc(g, v, u);                                 /* @go:unlink-v */
    } else {
        g->matrix[u][v] = g->matrix[v][u] = INF;               /* @go:clear */
    }
    return true;
}

static bool remove_vertex(EditGraph *g, int u) {
    if (!g->live[u]) return false;                           /* @go:absent */
    if (g->use_list) {
        while (g->list[u].first) remove_edge(g, u, g->list[u].first->adjvex); /* @go:remove-list */
    } else {
        for (int v = 0; v < CAP; ++v)
            if (edge_value(g, u, v) != INF) remove_edge(g, u, v); /* @go:remove-matrix */
    }
    g->live[u] = false;                                      /* @go:deactivate */
    return true;
}

static int collect_neighbors(EditGraph *g, int u, int out[CAP]) {
    int n = 0;
    if (!g->live[u]) return -1;                             /* @go:no-neighbor */
    if (g->use_list) {
        for (ArcNode *p = g->list[u].first; p; p = p->next)
            out[n++] = p->adjvex;                            /* @go:visit-list */
    } else {
        for (int v = 0; v < CAP; ++v) {
            int weight = edge_value(g, u, v);                /* @go:neighbor-cell */
            if (weight != INF) out[n++] = v;                 /* @go:visit-matrix */
        }
    }
    return n;                                               /* @go:degree */
}
/* trace-end: graph-operations */

static bool check_edit_graph(bool use_list) {
    EditGraph g = {.use_list = use_list};
    for (int u = 0; u < CAP; ++u) {
        g.live[u] = u < V;
        for (int v = 0; v < CAP; ++v) g.matrix[u][v] = u == v ? 0 : INF;
    }
    for (int k = E - 1; k >= 0; --k)
        if (!write_edge(&g, edges[k][0], edges[k][1], edges[k][2], false)) return false;
    int out[CAP];
    bool ok = collect_neighbors(&g, 0, out) == 2 && out[0] == 1 && out[1] == 5 &&
        !add_vertex(&g, 0) && add_vertex(&g, 6) &&
        write_edge(&g, 0, 6, 7, false) && !write_edge(&g, 0, 6, 7, false) &&
        write_edge(&g, 0, 6, 8, true) && edge_value(&g, 6, 0) == 8 &&
        remove_edge(&g, 1, 0) && !remove_edge(&g, 1, 0) && collect_neighbors(&g, 0, out) == 2 &&
        remove_vertex(&g, 5) && collect_neighbors(&g, 5, out) == -1 &&
        edge_value(&g, 0, 5) == INF && collect_neighbors(&g, 0, out) == 1 && out[0] == 6;
    for (int u = 0; u < CAP; ++u) {
        ArcNode *p = g.list[u].first;
        while (p) { ArcNode *next = p->next; free(p); p = next; }
    }
    return ok;
}

int main(void) {
    int matrix[V][V];
    VertexNode list[V];
    EdgeBox boxes[E];
    OrthogonalVertex orthogonal[V];
    int arc_nodes = 0;
    int out_arcs = 0, in_arcs = 0;
    build_matrix(matrix);
    build_adjacency_list(list);
    build_multilist(boxes);
    build_orthogonal_list(orthogonal);
    for (int i = 0; i < V; ++i) {
        for (ArcNode *p = list[i].first; p != NULL; p = p->next) ++arc_nodes;
    }
    printf("matrix[A][B]=%d matrix[A][C]=INF\\n", matrix[0][1]);
    printf("adjacency-list arc nodes=%d\\n", arc_nodes);
    printf("adjacency-multilist edge records=%d first=%c-%c\\n", E,
           (char)('A' + boxes[0].ivex), (char)('A' + boxes[0].jvex));
    for (int i = 0; i < V; ++i) {
        for (ArcBox *p = orthogonal[i].firstout; p != NULL; p = p->tlink) {
            if (p->tailvex != i || ++out_arcs > E) return 1;
        }
        for (ArcBox *p = orthogonal[i].firstin; p != NULL; p = p->hlink) {
            if (p->headvex != i || ++in_arcs > E) return 1;
        }
    }
    printf("orthogonal-list arcs=%d out-links=%d in-links=%d first=%c->%c\\n", E, out_arcs, in_arcs,
           (char)('A' + edges[0][0]), (char)('A' + edges[0][1]));
    free_list(list);
    free_orthogonal_list(orthogonal);
    if (out_arcs != E || in_arcs != E || !check_edit_graph(false) || !check_edit_graph(true)) return 1;
    puts("matrix and adjacency list: add/remove vertex, add/remove edge, weight and neighbors OK");
    return 0;
}
`,lr=`#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

#define TABLE_SIZE 11

typedef enum { EMPTY, OCCUPIED, DELETED } State;
typedef struct {
    int data[TABLE_SIZE];
    State state[TABLE_SIZE];
} HashTable;

typedef struct HashNode {
    int key;
    struct HashNode *next;
} HashNode;

static bool HashInsert(HashTable *table, int key) {
    int pos = key % TABLE_SIZE;
    for (int count = 0; count < TABLE_SIZE; ++count) {
        if (table->state[pos] != OCCUPIED) {
            table->data[pos] = key;
            table->state[pos] = OCCUPIED;
            return true;
        }
        pos = (pos + 1) % TABLE_SIZE;
    }
    return false;
}

/* trace-begin: hash-delete-search */
static int HashSearch(HashTable table, int key) {
    int pos = key % TABLE_SIZE;                              /* @hd:start */
    for (int count = 0; count < TABLE_SIZE; ++count) {
        if (table.state[pos] == EMPTY) return -1;            /* @hd:empty */
        if (table.state[pos] == OCCUPIED && table.data[pos] == key) return pos; /* @hd:hit */
        pos = (pos + 1) % TABLE_SIZE;                         /* @hd:advance */
    }
    return -1;                                              /* @hd:full */
}

static bool HashDelete(HashTable *table, int key) {
    int pos = HashSearch(*table, key);                       /* @hd:locate */
    if (pos < 0) return false;                               /* @hd:missing */
    table->state[pos] = DELETED;                             /* @hd:mark */
    return true;
}

static int SearchAfterDelete(HashTable *table, int removed, int key) {
    (void)HashDelete(table, removed);                         /* @hd:delete */
    return HashSearch(*table, key);                          /* @hd:after */
}
/* trace-end: hash-delete-search */

static bool ChainInsert(HashNode *buckets[], int key) {
    int bucket = key % TABLE_SIZE;
    HashNode *node = malloc(sizeof(*node));
    if (node == NULL) return false;
    node->key = key;
    node->next = buckets[bucket];
    buckets[bucket] = node;
    return true;
}

static HashNode *ChainSearch(HashNode *buckets[], int key) {
    for (HashNode *node = buckets[key % TABLE_SIZE]; node != NULL; node = node->next)
        if (node->key == key) return node;
    return NULL;
}

static void DestroyChains(HashNode *buckets[]) {
    for (int bucket = 0; bucket < TABLE_SIZE; ++bucket) {
        while (buckets[bucket] != NULL) {
            HashNode *next = buckets[bucket]->next;
            free(buckets[bucket]);
            buckets[bucket] = next;
        }
    }
}

int main(void) {
    HashTable table = {{0}, {EMPTY}};
    HashNode *buckets[TABLE_SIZE] = {NULL};
    int keys[] = {18, 29, 40, 22, 51};
    for (size_t i = 0; i < sizeof(keys) / sizeof(keys[0]); ++i) {
        HashInsert(&table, keys[i]);
        if (!ChainInsert(buckets, keys[i])) { DestroyChains(buckets); return 1; }
    }
    printf("51 at: %d\\n", HashSearch(table, 51));
    printf("99 at: %d\\n", HashSearch(table, 99));
    printf("chain 51: %s\\n", ChainSearch(buckets, 51) != NULL ? "found" : "missing");
    DestroyChains(buckets);
    int found = SearchAfterDelete(&table, 29, 40);
    if (found != 9 || table.state[8] != DELETED || HashSearch(table, 29) != -1 ||
        HashSearch(table, 62) != -1 || HashDelete(&table, 99)) return 1;
    printf("after deleting 29: 40 at %d, 29 missing; DELETED is not EMPTY\\n", found);
    return 0;
}
`,ur=`#include <stdbool.h>
#include <stdio.h>

#define MAX_SIZE 7
typedef int ElemType;

typedef struct {
    ElemType data[MAX_SIZE];
    int top;
} SqStack;

static bool push(SqStack *stack, ElemType value) {
    if (stack == NULL || stack->top == MAX_SIZE - 1) {
        return false;
    }
    stack->data[++stack->top] = value;
    return true;
}

static bool pop(SqStack *stack, ElemType *value) {
    if (stack == NULL || value == NULL || stack->top == -1) {
        return false;
    }
    *value = stack->data[stack->top--];
    return true;
}

static bool get_top(const SqStack *stack, ElemType *value) {
    if (stack == NULL || value == NULL || stack->top == -1) return false;
    *value = stack->data[stack->top];
    return true;
}

/* 前提：两个序列均为 n 个互异的同一组关键字，且 n <= MAX_SIZE。 */
/* trace-begin: stack-sequence */
static bool stack_sequence(const int input[], const int target[], int n) {
    SqStack s = {{0}, -1};                    /* @ss:init */
    int in = 0, out = 0;
    while (out < n) {
        if (s.top >= 0 && s.data[s.top] == target[out]) {
            int value;
            if (!pop(&s, &value)) return false; /* @ss:pop */
            ++out;                             /* @ss:output */
        } else if (in < n) {
            if (!push(&s, input[in])) return false; /* @ss:push */
            ++in;                                  /* @ss:input */
        } else {
            return false;                      /* @ss:failure */
        }
    }
    return true;                               /* @ss:success */
}
/* trace-end: stack-sequence */

int main(void) {
    SqStack stack = {{12, 28, 35}, 2};
    ElemType popped = 0;

    (void)push(&stack, 42);
    (void)pop(&stack, &popped);
    ElemType top_value = 0;
    if (!get_top(&stack, &top_value) || top_value != 35 || stack.top != 2) return 1;
    printf("popped: %d, top: %d\\n", popped, top_value);
    const int input[] = {1, 2, 3, 4};
    const int reachable[] = {2, 1, 4, 3};
    const int blocked[] = {3, 1, 2, 4};
    if (!stack_sequence(input, reachable, 4) || stack_sequence(input, blocked, 4)) return 1;
    puts("stack sequence: reachable and blocked cases OK");
    return 0;
}
`,dr=`#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

typedef char ElemType;

typedef struct BiTNode {
    ElemType data;
    struct BiTNode *left;
    struct BiTNode *right;
} BiTNode, *BiTree;

static BiTree new_node(ElemType value) {
    BiTree node = malloc(sizeof(BiTNode));
    if (node != NULL) {
        node->data = value;
        node->left = NULL;
        node->right = NULL;
    }
    return node;
}

static void pre_order(BiTree tree) {
    if (tree != NULL) {
        printf("%c ", tree->data);
        pre_order(tree->left);
        pre_order(tree->right);
    }
}

static void in_order(BiTree tree) {
    if (tree != NULL) {
        in_order(tree->left);
        printf("%c ", tree->data);
        in_order(tree->right);
    }
}

static void post_order(BiTree tree) {
    if (tree != NULL) {
        post_order(tree->left);
        post_order(tree->right);
        printf("%c ", tree->data);
    }
}

static void pre_order_iterative(BiTree tree) {
    BiTree stack[16];
    int top = 0;
    if (tree != NULL) stack[top++] = tree;
    while (top > 0) {
        BiTree node = stack[--top];
        printf("%c ", node->data);
        if (node->right != NULL) stack[top++] = node->right;
        if (node->left != NULL) stack[top++] = node->left;
    }
}

static void in_order_iterative(BiTree tree) {
    BiTree stack[16];
    int top = 0;
    while (tree != NULL || top > 0) {
        while (tree != NULL) { stack[top++] = tree; tree = tree->left; }
        tree = stack[--top];
        printf("%c ", tree->data);
        tree = tree->right;
    }
}

typedef struct {
    BiTree node;
    bool seen;
} PostFrame;

/* 32 个栈项足够容纳本例的七个节点。第一次弹出只安排左右子树。 */
static void post_order_iterative(BiTree tree) {
    PostFrame stack[32];
    int top = 0;
    if (tree != NULL) stack[top++] = (PostFrame){tree, false};
    while (top > 0) {
        PostFrame frame = stack[--top];
        BiTree node = frame.node;
        if (frame.seen) {
            printf("%c ", node->data);
        } else {
            stack[top++] = (PostFrame){node, true};
            if (node->right != NULL) stack[top++] = (PostFrame){node->right, false};
            if (node->left != NULL) stack[top++] = (PostFrame){node->left, false};
        }
    }
}

static void level_order(BiTree tree) {
    BiTree queue[16];
    int front = 0, rear = 0;
    if (tree != NULL) queue[rear++] = tree;
    while (front < rear) {
        BiTree node = queue[front++];
        printf("%c ", node->data);
        if (node->left != NULL) queue[rear++] = node->left;
        if (node->right != NULL) queue[rear++] = node->right;
    }
}

static void destroy_tree(BiTree tree) {
    if (tree != NULL) {
        destroy_tree(tree->left);
        destroy_tree(tree->right);
        free(tree);
    }
}

/* 前提：两个序列等长、含同一组互异节点。失败时调用者释放已建子树。 */
/* trace-begin: rebuild-tree */
static bool rebuild_tree(BiTree *slot, const char order[], const char inorder[],
                         int begin, int lo, int hi, bool from_post) {
    if (lo >= hi) { *slot = NULL; return true; }                 /* @tr:empty */
    char root = order[from_post ? begin + hi - lo - 1 : begin]; /* @tr:root */
    int split = lo;
    while (split < hi && inorder[split] != root) ++split;        /* @tr:scan */
    if (split == hi) return false;                               /* @tr:invalid */
    *slot = new_node(root);                                     /* @tr:make */
    if (*slot == NULL) return false;
    int left = split - lo;
    int first = begin + (from_post ? 0 : 1);                    /* @tr:split */
    if (!rebuild_tree(&(*slot)->left, order, inorder, first, lo, split, from_post)) return false; /* @tr:left */
    if (!rebuild_tree(&(*slot)->right, order, inorder, first + left, split + 1, hi, from_post)) return false; /* @tr:right */
    return true;                                                /* @tr:done */
}
/* trace-end: rebuild-tree */

static bool same_tree(BiTree a, BiTree b) {
    if (a == NULL || b == NULL) return a == b;
    return a->data == b->data && same_tree(a->left, b->left) && same_tree(a->right, b->right);
}

int main(void) {
    BiTree a = new_node('A');
    BiTree b = new_node('B');
    BiTree c = new_node('C');
    BiTree d = new_node('D');
    BiTree e = new_node('E');
    BiTree f = new_node('F');
    BiTree g = new_node('G');
    if (a == NULL || b == NULL || c == NULL || d == NULL ||
        e == NULL || f == NULL || g == NULL) {
        destroy_tree(a);
        destroy_tree(b);
        destroy_tree(c);
        destroy_tree(d);
        destroy_tree(e);
        destroy_tree(f);
        destroy_tree(g);
        return EXIT_FAILURE;
    }

    a->left = b;
    a->right = c;
    b->left = d;
    b->right = e;
    c->right = f;
    e->left = g;

    printf("pre:  ");
    pre_order(a);
    printf("\\nin:   ");
    in_order(a);
    printf("\\npost: ");
    post_order(a);
    printf("\\npre(iter): ");
    pre_order_iterative(a);
    printf("\\nin(iter):  ");
    in_order_iterative(a);
    printf("\\npost(iter): ");
    post_order_iterative(a);
    printf("\\nlevel:     ");
    level_order(a);
    printf("\\n");
    BiTree from_pre = NULL, from_post = NULL, invalid = NULL;
    bool pre_ok = rebuild_tree(&from_pre, "ABDEGCF", "DBGEACF", 0, 0, 7, false);
    bool post_ok = rebuild_tree(&from_post, "DGEBFCA", "DBGEACF", 0, 0, 7, true);
    bool invalid_ok = rebuild_tree(&invalid, "ABC", "CAB", 0, 0, 3, false);
    bool consistent = pre_ok && post_ok && same_tree(a, from_pre) && same_tree(a, from_post) && !invalid_ok;
    destroy_tree(from_pre);
    destroy_tree(from_post);
    destroy_tree(invalid);
    destroy_tree(a);
    if (consistent) puts("rebuild: pre/in and post/in match; invalid split rejected");
    return consistent ? EXIT_SUCCESS : EXIT_FAILURE;
}
`,fr={"quick-sort":{fileName:`quick_sort.c`,source:`#include <stdio.h>

static int partition(int values[], int low, int high) {
    int pivot = values[low];

    while (low < high) {
        while (low < high && values[high] >= pivot) {
            --high;
        }
        if (low < high) {
            values[low] = values[high];
        }

        while (low < high && values[low] <= pivot) {
            ++low;
        }
        if (low < high) {
            values[high] = values[low];
        }
    }

    values[low] = pivot;
    return low;
}

static void quick_sort(int values[], int low, int high) {
    if (low < high) {
        int position = partition(values, low, high);
        quick_sort(values, low, position - 1);
        quick_sort(values, position + 1, high);
    }
}

static void print_array(const int values[], int length) {
    for (int index = 0; index < length; ++index) {
        printf("%d%s", values[index], index == length - 1 ? "\\n" : " ");
    }
}

int main(void) {
    int values[] = {49, 38, 65, 12, 27, 76};
    int length = (int)(sizeof(values) / sizeof(values[0]));

    quick_sort(values, 0, length - 1);
    print_array(values, length);
    return 0;
}
`},"linked-list":{fileName:`linked_list.c`,source:`#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

typedef int ElemType;

typedef struct LNode {
    ElemType data;
    struct LNode *next;
} LNode, *LinkList;

static LinkList create_list(const ElemType values[], int length) {
    LinkList list = malloc(sizeof(LNode));
    if (list == NULL) {
        return NULL;
    }
    list->next = NULL;

    LNode *tail = list;
    for (int index = 0; index < length; ++index) {
        LNode *node = malloc(sizeof(LNode));
        if (node == NULL) {
            while (list != NULL) {
                LNode *next = list->next;
                free(list);
                list = next;
            }
            return NULL;
        }
        node->data = values[index];
        node->next = NULL;
        tail->next = node;
        tail = node;
    }
    return list;
}

static LinkList create_list_head(const ElemType values[], int length) {
    LinkList list = malloc(sizeof(LNode));
    if (list == NULL) return NULL;
    list->next = NULL;
    for (int index = 0; index < length; ++index) {
        LNode *node = malloc(sizeof(LNode));
        if (node == NULL) { while (list != NULL) { LNode *next = list->next; free(list); list = next; } return NULL; }
        node->data = values[index];
        node->next = list->next;
        list->next = node;
    }
    return list;
}

static int locate_value(LinkList list, ElemType value) {
    int position = 1;
    for (LNode *node = list == NULL ? NULL : list->next; node != NULL; node = node->next, ++position)
        if (node->data == value) return position;
    return 0;
}

static bool get_elem(const LNode *list, int i, ElemType *value) {
    const LNode *p = list->next;
    for (int j = 1; p != NULL && j < i; ++j) p = p->next;
    if (i < 1 || p == NULL) return false;
    *value = p->data;
    return true;
}

static bool set_elem(LinkList list, int i, ElemType value) {
    LNode *p = list->next;
    for (int j = 1; p != NULL && j < i; ++j) p = p->next;
    if (i < 1 || p == NULL) return false;
    p->data = value;
    return true;
}

static bool list_insert(LinkList list, int position, ElemType value) {
    if (list == NULL || position < 1) {
        return false;
    }

    LNode *previous = list;
    for (int index = 0; index < position - 1; ++index) {
        previous = previous->next;
        if (previous == NULL) {
            return false;
        }
    }

    LNode *node = malloc(sizeof(LNode));
    if (node == NULL) {
        return false;
    }
    node->data = value;
    node->next = previous->next;
    previous->next = node;
    return true;
}

static bool list_delete(LinkList list, int position, ElemType *deleted_value) {
    if (list == NULL || deleted_value == NULL || position < 1) {
        return false;
    }

    LNode *previous = list;
    for (int index = 0; index < position - 1; ++index) {
        previous = previous->next;
        if (previous == NULL) {
            return false;
        }
    }
    if (previous->next == NULL) {
        return false;
    }

    LNode *removed = previous->next;
    *deleted_value = removed->data;
    previous->next = removed->next;
    free(removed);
    return true;
}

static void reverse_list(LinkList list) {
    if (list == NULL) {
        return;
    }

    LNode *current = list->next;
    list->next = NULL;
    while (current != NULL) {
        LNode *remaining = current->next;
        current->next = list->next;
        list->next = current;
        current = remaining;
    }
}

static void print_list(LinkList list) {
    for (LNode *node = list == NULL ? NULL : list->next; node != NULL; node = node->next) {
        printf("%d%s", node->data, node->next == NULL ? "\\n" : " -> ");
    }
}

static void destroy_list(LinkList list) {
    while (list != NULL) {
        LNode *next = list->next;
        free(list);
        list = next;
    }
}

int main(void) {
    const ElemType initial[] = {12, 28, 35, 47};
    LinkList list = create_list(initial, 4);
    LinkList head_list = create_list_head(initial, 4);
    if (list == NULL || head_list == NULL) {
        destroy_list(list);
        destroy_list(head_list);
        return EXIT_FAILURE;
    }

    (void)list_insert(list, 2, 42);
    ElemType deleted = 0;
    (void)list_delete(list, 3, &deleted);
    reverse_list(list);
    print_list(list);
    printf("deleted: %d\\n", deleted);
    printf("35 at: %d\\n", locate_value(head_list, 35));
    ElemType read = 0;
    bool access_ok = set_elem(list, 2, 21) && get_elem(list, 2, &read) &&
        read == 21 && !set_elem(list, 9, 21);
    printf("updated: %d\\n", read);
    destroy_list(list);
    destroy_list(head_list);
    return access_ok ? EXIT_SUCCESS : EXIT_FAILURE;
}
`},"tree-traversal":{fileName:`tree_traversal.c`,source:dr},"sequential-list":{fileName:`sequential_list.c`,source:`#include <stdbool.h>
#include <stdio.h>

#define MAX_SIZE 8
typedef int ElemType;

typedef struct {
    ElemType data[MAX_SIZE];
    int length;
} SqList;

static bool list_insert(SqList *list, int position, ElemType value) {
    if (list == NULL || position < 1 || position > list->length + 1 ||
        list->length == MAX_SIZE) {
        return false;
    }
    for (int index = list->length; index >= position; --index) {
        list->data[index] = list->data[index - 1];
    }
    list->data[position - 1] = value;
    ++list->length;
    return true;
}

static bool list_delete(SqList *list, int position, ElemType *deleted_value) {
    if (list == NULL || deleted_value == NULL ||
        position < 1 || position > list->length) {
        return false;
    }
    *deleted_value = list->data[position - 1];
    for (int index = position; index < list->length; ++index) {
        list->data[index - 1] = list->data[index];
    }
    --list->length;
    return true;
}

static bool get_elem(const SqList *list, int i, ElemType *value) {
    if (list == NULL || value == NULL || i < 1 || i > list->length) return false;
    *value = list->data[i - 1];
    return true;
}

static bool set_elem(SqList *list, int i, ElemType value) {
    if (list == NULL || i < 1 || i > list->length) return false;
    list->data[i - 1] = value;
    return true;
}

static int locate_elem(const SqList *list, ElemType value) {
    for (int j = 0; j < list->length; ++j)
        if (list->data[j] == value) return j + 1;
    return 0;
}

static void print_list(const SqList *list) {
    for (int index = 0; index < list->length; ++index) {
        printf("%d%s", list->data[index], index == list->length - 1 ? "\\n" : " ");
    }
}

int main(void) {
    SqList list = {{12, 28, 35, 47}, 4};
    ElemType deleted = 0;

    (void)list_insert(&list, 2, 42);
    (void)list_delete(&list, 4, &deleted);
    print_list(&list);
    printf("deleted: %d\\n", deleted);
    ElemType read = 0;
    if (!set_elem(&list, 2, 21) || !get_elem(&list, 2, &read) ||
        read != 21 || locate_elem(&list, 21) != 2 || locate_elem(&list, 999) != 0 ||
        set_elem(&list, 0, 0)) return 1;
    printf("updated: %d, position: %d\\n", read, locate_elem(&list, read));
    return 0;
}
`},"sequential-stack":{fileName:`sequential_stack.c`,source:ur},"circular-queue":{fileName:`circular_queue.c`,source:`#include <assert.h>
#include <errno.h>
#include <stdbool.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_SIZE 6
typedef int ElemType;

typedef struct {
    ElemType data[MAX_SIZE];
    int front;
    int rear;
} SqQueue;

static bool enqueue(SqQueue *queue, ElemType value) {
    if (queue == NULL || (queue->rear + 1) % MAX_SIZE == queue->front) {
        return false;
    }
    queue->data[queue->rear] = value;
    queue->rear = (queue->rear + 1) % MAX_SIZE;
    return true;
}

static bool dequeue(SqQueue *queue, ElemType *value) {
    if (queue == NULL || value == NULL || queue->front == queue->rear) {
        return false;
    }
    *value = queue->data[queue->front];
    queue->front = (queue->front + 1) % MAX_SIZE;
    return true;
}

static int queue_length(const SqQueue *queue) {
    return (queue->rear - queue->front + MAX_SIZE) % MAX_SIZE;
}

static bool get_head(const SqQueue *queue, ElemType *value) {
    if (queue == NULL || value == NULL || queue->front == queue->rear) return false;
    *value = queue->data[queue->front];
    return true;
}

typedef enum { DEQUE, INPUT_RESTRICTED, OUTPUT_RESTRICTED } DequeMode;

static bool push_front(SqQueue *q, DequeMode mode, ElemType value) {
    if (mode == INPUT_RESTRICTED || (q->rear + 1) % MAX_SIZE == q->front) return false;
    q->front = (q->front + MAX_SIZE - 1) % MAX_SIZE;
    q->data[q->front] = value;
    return true;
}

static bool pop_back(SqQueue *q, DequeMode mode, ElemType *value) {
    if (mode == OUTPUT_RESTRICTED || q->front == q->rear) return false;
    q->rear = (q->rear + MAX_SIZE - 1) % MAX_SIZE;
    *value = q->data[q->rear];
    return true;
}

typedef enum { POP_FRONT, POP_BACK, PUSH_BACK, PUSH_FRONT } Move;

typedef struct {
    const int *input;
    const int *target;
    int n;
    DequeMode mode;
    Move path[2 * (MAX_SIZE - 1)];
    Move best[2 * (MAX_SIZE - 1)];
    int best_len;
    int best_out;
} Sequence;

/* 值传递复制循环队列，失败分支不会污染兄弟分支。 */
static bool search_sequence(Sequence *s, SqQueue q, int in, int out) {
    if (out == s->n) return true;
    bool moved = false;
    for (Move op = POP_FRONT; op <= PUSH_FRONT; ++op) {
        SqQueue next = q;
        int ni = in, no = out;
        int value = 0;
        switch (op) {
        case POP_FRONT:
            if (!get_head(&q, &value) || value != s->target[out]) continue;
            if (!dequeue(&next, &value)) continue;
            ++no;
            break;
        case POP_BACK:
            if (!pop_back(&next, s->mode, &value) || value != s->target[out]) continue;
            ++no;
            break;
        case PUSH_BACK:
            if (in == s->n || !enqueue(&next, s->input[in])) continue;
            ++ni;
            break;
        case PUSH_FRONT:
            if (in == s->n || !push_front(&next, s->mode, s->input[in])) continue;
            ++ni;
            break;
        }
        moved = true;
        s->path[in + out] = op;
        if (search_sequence(s, next, ni, no)) return true;
    }
    if (!moved && out > s->best_out) {
        s->best_out = out;
        s->best_len = in + out;
        for (int i = 0; i < s->best_len; ++i) s->best[i] = s->path[i];
    }
    return false;
}

static bool same_values(const Sequence *s) {
    bool used[MAX_SIZE - 1] = {false};
    for (int i = 0; i < s->n; ++i) {
        int j = 0;
        while (j < s->n && (used[j] || s->input[j] != s->target[i])) ++j;
        if (j == s->n) return false;
        used[j] = true;
    }
    return true;
}

static bool print_sequence(Sequence *s) {
    if (!same_values(s)) {
        puts("invalid: input and target must have the same values and counts");
        return false;
    }
    SqQueue q = {{0}, 0, 0};
    s->best_out = -1;
    bool reachable = search_sequence(s, q, 0, 0);
    const Move *moves = reachable ? s->path : s->best;
    int len = reachable ? 2 * s->n : s->best_len;
    int in = 0, out = 0, value = 0;
    const char *names[] = {"pop front", "pop back", "push back", "push front"};
    printf("%s\\n", reachable ? "reachable" : "unreachable");
    for (int i = 0; i < len; ++i) {
        switch (moves[i]) {
        case POP_FRONT: (void)dequeue(&q, &value); ++out; break;
        case POP_BACK: (void)pop_back(&q, s->mode, &value); ++out; break;
        case PUSH_BACK: value = s->input[in++]; (void)enqueue(&q, value); break;
        case PUSH_FRONT: value = s->input[in++]; (void)push_front(&q, s->mode, value); break;
        }
        printf("%d. %s %d [front=%d, rear=%d]\\n", i + 1, names[moves[i]], value, q.front, q.rear);
    }
    if (!reachable) {
        printf("stuck at target #%d (%d), unread=%d", out + 1, s->target[out], s->n - in);
        if (q.front != q.rear) {
            printf(", front=%d", q.data[q.front]);
            if (s->mode != OUTPUT_RESTRICTED)
                printf(", back=%d", q.data[(q.rear + MAX_SIZE - 1) % MAX_SIZE]);
            else
                printf(", back pop is disabled");
        }
        putchar('\\n');
    }
    return reachable;
}

static bool parse_int(const char *str, int *value) {
    char *end = NULL;
    errno = 0;
    long number = strtol(str, &end, 10);
    if (end == str || *end || errno == ERANGE || number < INT_MIN || number > INT_MAX) return false;
    *value = (int)number;
    return true;
}

static int sequence_cli(int argc, char *argv[]) {
    int n, input[MAX_SIZE - 1], target[MAX_SIZE - 1];
    if (argc < 4 || strcmp(argv[1], "--sequence") != 0 ||
        !parse_int(argv[3], &n) || n < 0 || n >= MAX_SIZE || argc != 4 + 2 * n) {
        fprintf(stderr, "usage: %s --sequence deque|input|output N [N input values] [N target values]\\n", argv[0]);
        return 2;
    }
    DequeMode mode;
    if (strcmp(argv[2], "deque") == 0) mode = DEQUE;
    else if (strcmp(argv[2], "input") == 0) mode = INPUT_RESTRICTED;
    else if (strcmp(argv[2], "output") == 0) mode = OUTPUT_RESTRICTED;
    else { fputs("invalid deque mode\\n", stderr); return 2; }
    for (int i = 0; i < n; ++i) {
        if (!parse_int(argv[4 + i], &input[i]) || !parse_int(argv[4 + n + i], &target[i])) {
            fputs("invalid integer\\n", stderr);
            return 2;
        }
    }
    Sequence s = {.input = input, .target = target, .n = n, .mode = mode};
    if (!same_values(&s)) {
        puts("invalid: input and target must have the same values and counts");
        return 2;
    }
    return print_sequence(&s) ? 0 : 1;
}

/* push_back 与 pop_front 在三种模式下均允许，复用 enqueue/dequeue。 */
int main(int argc, char *argv[]) {
    if (argc > 1) return sequence_cli(argc, argv);
    SqQueue queue = {{0}, 4, 4};
    ElemType removed = 0;

    (void)enqueue(&queue, 12);
    (void)enqueue(&queue, 28);
    (void)enqueue(&queue, 35);
    (void)dequeue(&queue, &removed);
    printf("removed: %d, length: %d, front: %d, rear: %d\\n",
           removed, queue_length(&queue), queue.front, queue.rear);
    ElemType value = 0;
    assert(get_head(&queue, &value) && value == 28 && queue.front == 5);
    SqQueue deque = {{12, 28}, 0, 2};
    assert(!push_front(&deque, INPUT_RESTRICTED, 42) && deque.front == 0);
    assert(push_front(&deque, OUTPUT_RESTRICTED, 42) && deque.front == MAX_SIZE - 1);
    assert(!pop_back(&deque, OUTPUT_RESTRICTED, &value) && deque.rear == 2);
    assert(pop_back(&deque, INPUT_RESTRICTED, &value) && value == 28);
    assert(dequeue(&deque, &value) && value == 42 && deque.front == 0);
    assert(push_front(&deque, DEQUE, 99) && enqueue(&deque, 100));
    assert(dequeue(&deque, &value) && value == 99);
    assert(pop_back(&deque, DEQUE, &value) && value == 100);
    puts("deque: front wrap, restrictions, both ends OK");
    const int input[] = {1, 2, 3, 4};
    const int target[] = {4, 2, 3, 1};
    Sequence s = {.input = input, .target = target, .n = 4, .mode = DEQUE};
    if (!print_sequence(&s)) return EXIT_FAILURE;
    s.mode = INPUT_RESTRICTED;
    if (print_sequence(&s)) return EXIT_FAILURE;
    return 0;
}
`},kmp:{fileName:`kmp.c`,source:`#include <stdio.h>
#include <string.h>

static void get_next(const char pattern[], int next[]) {
    int j = 0;
    int k = -1;
    int length = (int)strlen(pattern);
    next[0] = -1;

    while (j < length - 1) {
        if (k == -1 || pattern[j] == pattern[k]) {
            ++j;
            ++k;
            next[j] = k;
        } else {
            k = next[k];
        }
    }
}

static void get_nextval(const char pattern[], const int next[], int nextval[]) {
    int length = (int)strlen(pattern);
    nextval[0] = -1;
    for (int j = 1; j < length; ++j) {
        int k = next[j];
        nextval[j] = (k >= 0 && pattern[j] == pattern[k]) ? nextval[k] : k;
    }
}

static int naive_match(const char text[], const char pattern[]) {
    int i = 0, j = 0;
    int n = (int)strlen(text), m = (int)strlen(pattern);
    while (i < n && j < m) {
        if (text[i] == pattern[j]) { ++i; ++j; }
        else { i = i - j + 1; j = 0; }
    }
    return j == m ? i - j : -1;
}

static int kmp(const char text[], const char pattern[], const int next[]) {
    int i = 0;
    int j = 0;
    int text_length = (int)strlen(text);
    int pattern_length = (int)strlen(pattern);

    while (i < text_length && j < pattern_length) {
        if (j == -1 || text[i] == pattern[j]) {
            ++i;
            ++j;
        } else {
            j = next[j];
        }
    }
    return j == pattern_length ? i - j : -1;
}

int main(void) {
    const char text[] = "ababcabcacbab";
    const char pattern[] = "abcac";
    int next[sizeof(pattern) - 1];
    int nextval[sizeof(pattern) - 1];

    get_next(pattern, next);
    get_nextval(pattern, next, nextval);
    printf("next:");
    for (size_t index = 0; index < strlen(pattern); ++index) {
        printf(" %d", next[index]);
    }
    printf("\\nnextval:");
    for (size_t index = 0; index < strlen(pattern); ++index) printf(" %d", nextval[index]);
    printf("\\nposition: %d (naive %d)\\n", kmp(text, pattern, next), naive_match(text, pattern));
    return 0;
}
`},"binary-search":{fileName:`binary_search.c`,source:`#include <stdio.h>

static int binary_search(const int values[], int length, int key) {
    int low = 0;
    int high = length - 1;

    while (low <= high) {
        int middle = low + (high - low) / 2;
        if (values[middle] == key) {
            return middle;
        }
        if (values[middle] > key) {
            high = middle - 1;
        } else {
            low = middle + 1;
        }
    }
    return -1;
}

int main(void) {
    const int values[] = {7, 12, 18, 25, 31, 42, 56, 63};
    int length = (int)(sizeof(values) / sizeof(values[0]));

    printf("31 at: %d\\n", binary_search(values, length, 31));
    printf("30 at: %d\\n", binary_search(values, length, 30));
    return 0;
}
`},"heap-sort":{fileName:`heap_sort.c`,source:`#include <stdio.h>

static void swap(int *left, int *right) {
    int temporary = *left;
    *left = *right;
    *right = temporary;
}

static void adjust_down(int values[], int root, int length) {
    int temporary = values[root];

    for (int child = 2 * root + 1; child < length; child = 2 * child + 1) {
        if (child + 1 < length && values[child] < values[child + 1]) {
            ++child;
        }
        if (temporary >= values[child]) {
            break;
        }
        values[root] = values[child];
        root = child;
    }
    values[root] = temporary;
}

static void heap_sort(int values[], int length) {
    for (int root = length / 2 - 1; root >= 0; --root) {
        adjust_down(values, root, length);
    }
    for (int end = length - 1; end > 0; --end) {
        swap(&values[0], &values[end]);
        adjust_down(values, 0, end);
    }
}

int main(void) {
    int values[] = {53, 17, 78, 9, 45, 65, 87};
    int length = (int)(sizeof(values) / sizeof(values[0]));

    heap_sort(values, length);
    for (int index = 0; index < length; ++index) {
        printf("%d%s", values[index], index == length - 1 ? "\\n" : " ");
    }
    return 0;
}
`},"avl-tree":{fileName:`avl_tree.c`,source:`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int key;
    int height;
    struct Node *left;
    struct Node *right;
} Node;

static int Height(const Node *p) {
    return p == NULL ? 0 : p->height;
}

static int Max(int a, int b) {
    return a > b ? a : b;
}

static void UpdateHeight(Node *p) {
    p->height = Max(Height(p->left), Height(p->right)) + 1;
}

static Node *NewNode(int key) {
    Node *node = malloc(sizeof(*node));
    if (node == NULL) exit(EXIT_FAILURE);
    node->key = key;
    node->height = 1;
    node->left = NULL;
    node->right = NULL;
    return node;
}

static Node *RotateRight(Node *y) {
    Node *x = y->left;
    y->left = x->right;
    x->right = y;
    UpdateHeight(y);
    UpdateHeight(x);
    return x;
}

static Node *RotateLeft(Node *x) {
    Node *y = x->right;
    x->right = y->left;
    y->left = x;
    UpdateHeight(x);
    UpdateHeight(y);
    return y;
}

static Node *InsertAVL(Node *root, int key) {
    if (root == NULL) return NewNode(key);
    if (key < root->key) root->left = InsertAVL(root->left, key);
    else if (key > root->key) root->right = InsertAVL(root->right, key);
    else return root;

    UpdateHeight(root);
    int bf = Height(root->left) - Height(root->right);
    if (bf > 1 && key < root->left->key) return RotateRight(root);
    if (bf < -1 && key > root->right->key) return RotateLeft(root);
    if (bf > 1 && key > root->left->key) {
        root->left = RotateLeft(root->left);
        return RotateRight(root);
    }
    if (bf < -1 && key < root->right->key) {
        root->right = RotateRight(root->right);
        return RotateLeft(root);
    }
    return root;
}

static void InOrder(const Node *root) {
    if (root == NULL) return;
    InOrder(root->left);
    printf("%d ", root->key);
    InOrder(root->right);
}

static void Destroy(Node *root) {
    if (root == NULL) return;
    Destroy(root->left);
    Destroy(root->right);
    free(root);
}

int main(void) {
    int keys[] = {30, 20, 10, 25, 28, 40, 50};
    Node *root = NULL;
    for (size_t i = 0; i < sizeof(keys) / sizeof(keys[0]); ++i) {
        root = InsertAVL(root, keys[i]);
    }
    InOrder(root);
    putchar('\\n');
    Destroy(root);
    return 0;
}
`},"hash-table":{fileName:`hash_table.c`,source:lr},"graph-algorithms":{fileName:`graph_algorithms.c`,source:`#include <stdbool.h>
#include <stdio.h>

#define V 6
#define INF 1000000

static const int graph[V][V] = {
    {0, 4, INF, INF, INF, 2},
    {4, 0, 5, INF, INF, 1},
    {INF, 5, 0, 3, 2, INF},
    {INF, INF, 3, 0, 4, INF},
    {INF, INF, 2, 4, 0, 6},
    {2, 1, INF, INF, 6, 0}
};

static void BFS(int start) {
    bool visited[V] = {false};
    int queue[V], front = 0, rear = 0;
    visited[start] = true;
    queue[rear++] = start;
    while (front < rear) {
        int v = queue[front++];
        printf("%c ", 'A' + v);
        for (int w = 0; w < V; ++w) {
            if (graph[v][w] < INF && v != w && !visited[w]) {
                visited[w] = true;
                queue[rear++] = w;
            }
        }
    }
    putchar('\\n');
}

static void DFSVisit(int v, bool visited[V]) {
    visited[v] = true;
    printf("%c ", 'A' + v);
    for (int w = 0; w < V; ++w) {
        if (graph[v][w] < INF && v != w && !visited[w]) DFSVisit(w, visited);
    }
}

static void Dijkstra(int source, int dist[V]) {
    bool final[V] = {false};
    for (int i = 0; i < V; ++i) dist[i] = INF;
    dist[source] = 0;
    for (int i = 0; i < V; ++i) {
        int v = -1;
        for (int w = 0; w < V; ++w) {
            if (!final[w] && (v == -1 || dist[w] < dist[v])) v = w;
        }
        final[v] = true;
        for (int w = 0; w < V; ++w) {
            if (!final[w] && graph[v][w] < INF && dist[v] + graph[v][w] < dist[w]) {
                dist[w] = dist[v] + graph[v][w];
            }
        }
    }
}

int main(void) {
    bool visited[V] = {false};
    int dist[V];
    BFS(0);
    DFSVisit(0, visited);
    putchar('\\n');
    Dijkstra(0, dist);
    for (int i = 0; i < V; ++i) printf("%c:%d ", 'A' + i, dist[i]);
    putchar('\\n');
    return 0;
}
`},"sorting-center":{fileName:`sorting_center.c`,source:`#include <stdbool.h>
#include <stdio.h>
#include <string.h>

static void Swap(int *a, int *b) {
    int temp = *a; *a = *b; *b = temp;
}

static void InsertSort(int a[], int n) {
    for (int i = 1; i < n; ++i) {
        int temp = a[i], j = i - 1;
        while (j >= 0 && a[j] > temp) {
            a[j + 1] = a[j];
            --j;
        }
        a[j + 1] = temp;
    }
}

static void BinaryInsertSort(int a[], int n) {
    for (int i = 1; i < n; ++i) {
        int temp = a[i], low = 0, high = i - 1;
        while (low <= high) {
            int mid = (low + high) / 2;
            if (a[mid] > temp) high = mid - 1;
            else low = mid + 1;
        }
        for (int j = i - 1; j >= low; --j) a[j + 1] = a[j];
        a[low] = temp;
    }
}

static void ShellSort(int a[], int n) {
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; ++i) {
            int temp = a[i], j = i;
            while (j >= gap && a[j - gap] > temp) {
                a[j] = a[j - gap];
                j -= gap;
            }
            a[j] = temp;
        }
    }
}

static void BubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; ++i) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; ++j) {
            if (a[j] > a[j + 1]) {
                Swap(&a[j], &a[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

static void SelectSort(int a[], int n) {
    for (int i = 0; i < n - 1; ++i) {
        int min = i;
        for (int j = i + 1; j < n; ++j) if (a[j] < a[min]) min = j;
        if (min != i) Swap(&a[i], &a[min]);
    }
}

static void Merge(int a[], int temp[], int low, int mid, int high) {
    int i = low, j = mid + 1, k = low;
    while (i <= mid && j <= high) {
        if (a[i] <= a[j]) temp[k++] = a[i++];
        else temp[k++] = a[j++];
    }
    while (i <= mid) temp[k++] = a[i++];
    while (j <= high) temp[k++] = a[j++];
    for (k = low; k <= high; ++k) a[k] = temp[k];
}

static void MergeSortImpl(int a[], int temp[], int low, int high) {
    if (low >= high) return;
    int mid = (low + high) / 2;
    MergeSortImpl(a, temp, low, mid);
    MergeSortImpl(a, temp, mid + 1, high);
    Merge(a, temp, low, mid, high);
}

int main(void) {
    const int source[] = {49, 38, 65, 12, 27, 76};
    int data[6][6], temp[6];
    for (int i = 0; i < 6; ++i) memcpy(data[i], source, sizeof(source));
    InsertSort(data[0], 6);
    BinaryInsertSort(data[1], 6);
    ShellSort(data[2], 6);
    BubbleSort(data[3], 6);
    SelectSort(data[4], 6);
    MergeSortImpl(data[5], temp, 0, 5);
    for (int row = 0; row < 6; ++row) {
        for (int i = 0; i < 6; ++i) printf("%d%c", data[row][i], i == 5 ? '\\n' : ' ');
    }
    return 0;
}
`},"adt-complexity":{fileName:`adt_complexity.c`,source:`#include <stdio.h>
#include <stdlib.h>

static int ceil_log2(int n) {
    int power = 1;
    int count = 0;
    while (power < n) {
        power *= 2;
        ++count;
    }
    return count;
}

static void compare_growth(int n) {
    int logarithmic = ceil_log2(n);
    long linear = n;
    long linearithmic = (long)n * logarithmic;
    long quadratic = (long)n * n;

    printf("n=%d: O(1)=1, O(log n)=%d, O(n)=%ld, O(n log n)=%ld, O(n^2)=%ld\\n",
           n, logarithmic, linear, linearithmic, quadratic);
}

static void compare_space(int n) {
    int temporary = 0;
    int *buffer = malloc((size_t)n * sizeof(*buffer));
    if (buffer == NULL) {
        fprintf(stderr, "allocation failed\\n");
        return;
    }

    buffer[0] = temporary;
    printf("space units: local=1, array=%d, divide-stack=%d\\n", n, ceil_log2(n));
    free(buffer);
}

int main(void) {
    compare_growth(16);
    compare_growth(64);
    compare_space(16);
    return 0;
}
`},"expression-evaluation":{fileName:`expression_evaluation.c`,source:`#include <assert.h>
#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_TOKENS 24
#define MAX_TOKEN_LENGTH 32

typedef enum {
    EXPR_OK = 0,
    EXPR_EMPTY,
    EXPR_UNSUPPORTED,
    EXPR_MISPLACED_OPERATOR,
    EXPR_MISSING_OPERATOR,
    EXPR_PAREN,
    EXPR_TRAILING_OPERATOR,
    EXPR_TOO_LONG,
    EXPR_OVERFLOW,
    EXPR_POSTFIX_EMPTY,
    EXPR_POSTFIX_UNSUPPORTED,
    EXPR_UNDERFLOW,
    EXPR_EXTRA_OPERANDS,
    EXPR_DIV_ZERO
} ExprError;

typedef struct {
    char data[MAX_TOKENS][MAX_TOKEN_LENGTH];
    int size;
} TokenList;

typedef struct {
    char data[MAX_TOKENS][MAX_TOKEN_LENGTH];
    int size;
} TokenStack;

static const char *expr_error_text(ExprError error) {
    switch (error) {
        case EXPR_OK: return "OK";
        case EXPR_EMPTY: return "表达式不能为空";
        case EXPR_UNSUPPORTED: return "表达式包含不支持的字符";
        case EXPR_MISPLACED_OPERATOR: return "运算符位置不合法或存在连续运算符";
        case EXPR_MISSING_OPERATOR: return "操作数之间缺少运算符";
        case EXPR_PAREN: return "括号不匹配";
        case EXPR_TRAILING_OPERATOR: return "表达式不能以运算符结尾";
        case EXPR_TOO_LONG: return "为保证动画清晰，最多输入 24 个 token";
        case EXPR_OVERFLOW: return "栈溢出";
        case EXPR_POSTFIX_EMPTY: return "后缀表达式不能为空";
        case EXPR_POSTFIX_UNSUPPORTED: return "后缀求值仅支持数字和 + - * /";
        case EXPR_UNDERFLOW: return "后缀表达式缺少操作数";
        case EXPR_EXTRA_OPERANDS: return "后缀表达式包含多余操作数";
        case EXPR_DIV_ZERO: return "除数不能为 0";
        default: return "未知错误";
    }
}

static ExprError append_token(TokenList *list, const char *token) {
    size_t length = strlen(token);
    if (list->size >= MAX_TOKENS || length == 0 || length >= MAX_TOKEN_LENGTH) return EXPR_TOO_LONG;
    memcpy(list->data[list->size], token, length + 1);
    ++list->size;
    return EXPR_OK;
}

static int push_operator(TokenStack *stack, const char *token) {
    if (stack->size >= MAX_TOKENS) return 0;
    snprintf(stack->data[stack->size], MAX_TOKEN_LENGTH, "%s", token);
    ++stack->size;
    return 1;
}

static int is_operator_token(const char *token) {
    return token[0] != '\\0' && token[1] == '\\0' && strchr("+-*/", token[0]) != NULL;
}

static int priority(const char *token) {
    return (token[0] == '*' || token[0] == '/') ? 2 : 1;
}

static int is_number_token(const char *token) {
    const char *p = token;
    if (*p == '-') ++p;
    if (!isdigit((unsigned char)*p)) return 0;
    while (isdigit((unsigned char)*p)) ++p;
    if (*p == '.') {
        ++p;
        if (!isdigit((unsigned char)*p)) return 0;
        while (isdigit((unsigned char)*p)) ++p;
    }
    return *p == '\\0';
}

static int parse_number(const char *token, double *value) {
    char *end = NULL;
    if (!is_number_token(token)) return 0;
    *value = strtod(token, &end);
    return end != token && *end == '\\0';
}

/* 中缀词法分析：拒绝一元运算符、函数调用、隐式乘法和未配对括号。 */
static ExprError tokenize_infix(const char *expression, TokenList *tokens) {
    const char *cursor = expression;
    int expect_operand = 1;
    int balance = 0;
    tokens->size = 0;
    while (*cursor != '\\0') {
        char buffer[MAX_TOKEN_LENGTH];
        int length = 0;
        if (isspace((unsigned char)*cursor)) {
            ++cursor;
            continue;
        }
        if (isalpha((unsigned char)*cursor)) {
            if (!expect_operand) return EXPR_MISSING_OPERATOR;
            while (isalpha((unsigned char)*cursor)) {
                if (length + 1 >= MAX_TOKEN_LENGTH) return EXPR_TOO_LONG;
                buffer[length++] = *cursor++;
            }
            buffer[length] = '\\0';
            expect_operand = 0;
        } else if (isdigit((unsigned char)*cursor)) {
            if (!expect_operand) return EXPR_MISSING_OPERATOR;
            while (isdigit((unsigned char)*cursor)) {
                if (length + 1 >= MAX_TOKEN_LENGTH) return EXPR_TOO_LONG;
                buffer[length++] = *cursor++;
            }
            if (*cursor == '.') {
                if (length + 1 >= MAX_TOKEN_LENGTH) return EXPR_TOO_LONG;
                buffer[length++] = *cursor++;
                if (!isdigit((unsigned char)*cursor)) return EXPR_UNSUPPORTED;
                while (isdigit((unsigned char)*cursor)) {
                    if (length + 1 >= MAX_TOKEN_LENGTH) return EXPR_TOO_LONG;
                    buffer[length++] = *cursor++;
                }
            }
            buffer[length] = '\\0';
            expect_operand = 0;
        } else if (*cursor == '(') {
            if (!expect_operand) return EXPR_MISSING_OPERATOR;
            buffer[0] = *cursor++;
            buffer[1] = '\\0';
            ++balance;
        } else if (*cursor == ')') {
            if (expect_operand) return EXPR_MISPLACED_OPERATOR;
            if (--balance < 0) return EXPR_PAREN;
            buffer[0] = *cursor++;
            buffer[1] = '\\0';
        } else if (strchr("+-*/", *cursor) != NULL) {
            if (expect_operand) return EXPR_MISPLACED_OPERATOR;
            buffer[0] = *cursor++;
            buffer[1] = '\\0';
            expect_operand = 1;
        } else {
            return EXPR_UNSUPPORTED;
        }
        {
            ExprError error = append_token(tokens, buffer);
            if (error != EXPR_OK) return error;
        }
    }
    if (tokens->size == 0) return EXPR_EMPTY;
    if (balance != 0) return EXPR_PAREN;
    if (expect_operand) return EXPR_TRAILING_OPERATOR;
    return EXPR_OK;
}

/* 中缀转后缀：只使用运算符栈；括号不进入后缀序列。 */
static ExprError infix_to_postfix(const char *expression, TokenList *postfix) {
    TokenList tokens;
    TokenStack operators;
    ExprError error;
    tokens.size = 0;
    operators.size = 0;
    postfix->size = 0;
    error = tokenize_infix(expression, &tokens);
    if (error != EXPR_OK) return error;
    for (int i = 0; i < tokens.size; ++i) {
        const char *token = tokens.data[i];
        if (!is_operator_token(token) && strcmp(token, "(") != 0 && strcmp(token, ")") != 0) {
            error = append_token(postfix, token);
            if (error != EXPR_OK) return error;
        } else if (strcmp(token, "(") == 0) {
            if (!push_operator(&operators, token)) return EXPR_OVERFLOW;
        } else if (strcmp(token, ")") == 0) {
            while (operators.size > 0 && strcmp(operators.data[operators.size - 1], "(") != 0) {
                error = append_token(postfix, operators.data[operators.size - 1]);
                if (error != EXPR_OK) return error;
                --operators.size;
            }
            if (operators.size == 0) return EXPR_PAREN;
            --operators.size;
        } else {
            while (operators.size > 0 && strcmp(operators.data[operators.size - 1], "(") != 0 &&
                   priority(operators.data[operators.size - 1]) >= priority(token)) {
                error = append_token(postfix, operators.data[operators.size - 1]);
                if (error != EXPR_OK) return error;
                --operators.size;
            }
            if (!push_operator(&operators, token)) return EXPR_OVERFLOW;
        }
    }
    while (operators.size > 0) {
        const char *top = operators.data[operators.size - 1];
        if (strcmp(top, "(") == 0) return EXPR_PAREN;
        error = append_token(postfix, top);
        if (error != EXPR_OK) return error;
        --operators.size;
    }
    return EXPR_OK;
}

/* 后缀词法分析：以空白分隔 token，只允许数字和 + - * /。 */
static ExprError tokenize_postfix(const char *expression, TokenList *tokens) {
    const char *cursor = expression;
    tokens->size = 0;
    while (*cursor != '\\0') {
        char buffer[MAX_TOKEN_LENGTH];
        int length = 0;
        while (isspace((unsigned char)*cursor)) ++cursor;
        if (*cursor == '\\0') break;
        while (*cursor != '\\0' && !isspace((unsigned char)*cursor)) {
            if (length + 1 >= MAX_TOKEN_LENGTH) return EXPR_TOO_LONG;
            buffer[length++] = *cursor++;
        }
        buffer[length] = '\\0';
        {
            ExprError error = append_token(tokens, buffer);
            if (error != EXPR_OK) return error;
        }
    }
    if (tokens->size == 0) return EXPR_POSTFIX_EMPTY;
    for (int i = 0; i < tokens->size; ++i) {
        if (!is_operator_token(tokens->data[i]) && !is_number_token(tokens->data[i])) return EXPR_POSTFIX_UNSUPPORTED;
    }
    return EXPR_OK;
}

/* 后缀求值：栈顶先弹出 right，再弹出 left，再按 left op right 计算。 */
static ExprError evaluate_postfix_text(const char *expression, double *result) {
    TokenList tokens;
    double stack[MAX_TOKENS];
    int top = -1;
    ExprError error = tokenize_postfix(expression, &tokens);
    if (error != EXPR_OK) return error;
    for (int i = 0; i < tokens.size; ++i) {
        const char *token = tokens.data[i];
        double value;
        if (parse_number(token, &value)) {
            if (top + 1 >= MAX_TOKENS) return EXPR_OVERFLOW;
            stack[++top] = value;
        } else if (is_operator_token(token)) {
            double right;
            double left;
            if (top < 1) return EXPR_UNDERFLOW;
            right = stack[top--];
            left = stack[top--];
            switch (token[0]) {
                case '+': value = left + right; break;
                case '-': value = left - right; break;
                case '*': value = left * right; break;
                case '/':
                    if (right == 0.0) return EXPR_DIV_ZERO;
                    value = left / right;
                    break;
                default: return EXPR_POSTFIX_UNSUPPORTED;
            }
            stack[++top] = value;
        } else {
            return EXPR_POSTFIX_UNSUPPORTED;
        }
    }
    if (top < 0) return EXPR_UNDERFLOW;
    if (top > 0) return EXPR_EXTRA_OPERANDS;
    *result = stack[top];
    return EXPR_OK;
}

static void print_tokens(const char *label, const TokenList *tokens) {
    printf("%s", label);
    for (int i = 0; i < tokens->size; ++i) printf("%s%s", i == 0 ? "" : " ", tokens->data[i]);
    putchar('\\n');
}

static int tokens_equal(const TokenList *tokens, const char *expected[], int count) {
    if (tokens->size != count) return 0;
    for (int i = 0; i < count; ++i) {
        if (strcmp(tokens->data[i], expected[i]) != 0) return 0;
    }
    return 1;
}

static int nearly_equal(double a, double b) {
    return (a > b ? a - b : b - a) < 1e-9;
}

int main(void) {
    TokenList postfix;
    ExprError error;
    double result;
    const char *expected_precedence[] = {"A", "B", "C", "D", "-", "*", "+"};
    const char *expected_left[] = {"A", "B", "-", "C", "+"};
    const char *expected_mixed[] = {"total", "12", "rate", "3.5", "-", "*", "+"};

    error = infix_to_postfix("A+B*(C-D)", &postfix);
    assert(error == EXPR_OK && tokens_equal(&postfix, expected_precedence, 7));
    print_tokens("infix A+B*(C-D) => ", &postfix);
    error = infix_to_postfix("A-B+C", &postfix);
    assert(error == EXPR_OK && tokens_equal(&postfix, expected_left, 5));
    print_tokens("infix A-B+C => ", &postfix);
    error = infix_to_postfix("total + 12 * (rate - 3.5)", &postfix);
    assert(error == EXPR_OK && tokens_equal(&postfix, expected_mixed, 7));
    print_tokens("infix total + 12 * (rate - 3.5) => ", &postfix);

    error = infix_to_postfix("(A+B", &postfix);
    assert(error == EXPR_PAREN);
    error = infix_to_postfix("A +", &postfix);
    assert(error == EXPR_TRAILING_OPERATOR);
    error = infix_to_postfix("", &postfix);
    assert(error == EXPR_EMPTY);
    error = infix_to_postfix("A^B", &postfix);
    assert(error == EXPR_UNSUPPORTED);
    error = infix_to_postfix("A(B+C)", &postfix);
    assert(error == EXPR_MISSING_OPERATOR);
    error = infix_to_postfix("-A+B", &postfix);
    assert(error == EXPR_MISPLACED_OPERATOR);
    printf("infix errors: %s | %s | %s | %s\\n",
           expr_error_text(EXPR_PAREN), expr_error_text(EXPR_TRAILING_OPERATOR),
           expr_error_text(EXPR_MISSING_OPERATOR), expr_error_text(EXPR_MISPLACED_OPERATOR));

    error = evaluate_postfix_text("8 2 3 * + 4 -", &result);
    assert(error == EXPR_OK && nearly_equal(result, 10.0));
    printf("postfix 8 2 3 * + 4 - = %.2f\\n", result);
    error = evaluate_postfix_text("20 4 / 3 +", &result);
    assert(error == EXPR_OK && nearly_equal(result, 8.0));
    printf("postfix 20 4 / 3 + = %.2f\\n", result);
    error = evaluate_postfix_text("-2 3 *", &result);
    assert(error == EXPR_OK && nearly_equal(result, -6.0));
    error = evaluate_postfix_text("1.5 2 +", &result);
    assert(error == EXPR_OK && nearly_equal(result, 3.5));

    error = evaluate_postfix_text("8 0 /", &result);
    assert(error == EXPR_DIV_ZERO);
    error = evaluate_postfix_text("1 +", &result);
    assert(error == EXPR_UNDERFLOW);
    error = evaluate_postfix_text("1 2", &result);
    assert(error == EXPR_EXTRA_OPERANDS);
    error = evaluate_postfix_text("1 x +", &result);
    assert(error == EXPR_POSTFIX_UNSUPPORTED);
    error = evaluate_postfix_text("   ", &result);
    assert(error == EXPR_POSTFIX_EMPTY);
    printf("postfix errors: %s | %s | %s | %s\\n",
           expr_error_text(EXPR_DIV_ZERO), expr_error_text(EXPR_UNDERFLOW),
           expr_error_text(EXPR_EXTRA_OPERANDS), expr_error_text(EXPR_POSTFIX_UNSUPPORTED));
    return 0;
}
`},"matrix-storage":{fileName:`matrix_storage.c`,source:`#include <stdio.h>

#define N 4

typedef struct {
    int row;
    int col;
    int value;
} Triplet;

static int row_major_offset(int row, int col, int columns) {
    return row * columns + col;
}

static int column_major_offset(int row, int col, int rows) {
    return col * rows + row;
}

static int symmetric_offset(int row, int col) {
    if (row < col) {
        int temporary = row;
        row = col;
        col = temporary;
    }
    return row * (row + 1) / 2 + col;
}

static int lower_offset(int row, int col, int size) {
    return row >= col ? row * (row + 1) / 2 + col : size * (size + 1) / 2;
}

static int upper_offset(int row, int col, int size) {
    return row <= col ? row * (2 * size - row + 1) / 2 + col - row : size * (size + 1) / 2;
}

static int store_triplets(const int matrix[N][N], Triplet output[N * N]) {
    int count = 0;
    for (int row = 0; row < N; ++row) {
        for (int col = 0; col < N; ++col) {
            if (matrix[row][col] != 0) {
                output[count++] = (Triplet){row, col, matrix[row][col]};
            }
        }
    }
    return count;
}

static void transpose_triplets(const Triplet source[N * N], int count, Triplet target[N * N]) {
    int output = 0;
    for (int new_row = 0; new_row < N; ++new_row) {
        for (int index = 0; index < count; ++index) {
            if (source[index].col == new_row) {
                target[output++] = (Triplet){source[index].col, source[index].row, source[index].value};
            }
        }
    }
}

int main(void) {
    const int sparse[N][N] = {{0, 2, 0, 0}, {0, 0, 0, 8}, {9, 0, 0, 0}, {0, 14, 0, 0}};
    Triplet triplets[N * N];
    Triplet transposed[N * N];
    int count = store_triplets(sparse, triplets);
    transpose_triplets(triplets, count, transposed);

    printf("row-major=%d, column-major=%d, symmetric=%d, lower=%d, upper=%d\\n",
           row_major_offset(2, 3, N), column_major_offset(2, 3, N), symmetric_offset(1, 3),
           lower_offset(3, 1, N), upper_offset(1, 3, N));
    puts("source:");
    for (int i = 0; i < count; ++i) printf("(%d, %d, %d)\\n", triplets[i].row, triplets[i].col, triplets[i].value);
    puts("transposed:");
    for (int i = 0; i < count; ++i) printf("(%d, %d, %d)\\n", transposed[i].row, transposed[i].col, transposed[i].value);
    return 0;
}
`},"union-find":{fileName:`union_find.c`,source:`#include <stdio.h>

#define N 6

static int parent[N];
static int rank_value[N];

static void initialize(void) {
    for (int i = 0; i < N; ++i) {
        parent[i] = i;
        rank_value[i] = 0;
    }
}

static int find_root(int node) {
    while (parent[node] != node) node = parent[node];
    return node;
}

static int find_compress(int node) {
    if (parent[node] != node) parent[node] = find_compress(parent[node]);
    return parent[node];
}

static void union_by_rank(int left, int right) {
    int left_root = find_root(left);
    int right_root = find_root(right);
    if (left_root == right_root) return;
    if (rank_value[left_root] < rank_value[right_root]) {
        parent[left_root] = right_root;
    } else {
        parent[right_root] = left_root;
        if (rank_value[left_root] == rank_value[right_root]) ++rank_value[left_root];
    }
}

int main(void) {
    initialize();
    union_by_rank(0, 1);
    union_by_rank(2, 3);
    union_by_rank(0, 2);
    union_by_rank(4, 5);
    printf("root(3)=%d\\n", find_compress(3));
    for (int i = 0; i < N; ++i) printf("parent[%d]=%d rank=%d\\n", i, parent[i], rank_value[i]);
    return 0;
}
`},"huffman-tree":{fileName:`huffman_tree.c`,source:`#include <stdio.h>
#include <string.h>

#define LEAVES 6
#define NODES (2 * LEAVES - 1)

typedef struct {
    char symbol;
    int weight;
    int parent;
    int left;
    int right;
} HuffmanNode;

static void select_two_minimum(const HuffmanNode nodes[NODES], int limit, int *first, int *second) {
    *first = -1;
    *second = -1;
    for (int i = 0; i < limit; ++i) {
        if (nodes[i].parent != -1) continue;
        if (*first == -1 || nodes[i].weight < nodes[*first].weight) {
            *second = *first;
            *first = i;
        } else if (*second == -1 || nodes[i].weight < nodes[*second].weight) {
            *second = i;
        }
    }
}

static void build_huffman(HuffmanNode nodes[NODES]) {
    for (int next = LEAVES; next < NODES; ++next) {
        int left;
        int right;
        select_two_minimum(nodes, next, &left, &right);
        nodes[left].parent = next;
        nodes[right].parent = next;
        nodes[next] = (HuffmanNode){'\\0', nodes[left].weight + nodes[right].weight, -1, left, right};
    }
}

static int make_code(const HuffmanNode nodes[NODES], int leaf, char code[LEAVES + 1]) {
    char reversed[LEAVES + 1];
    int length = 0;
    int current = leaf;
    while (nodes[current].parent != -1) {
        int parent_index = nodes[current].parent;
        reversed[length++] = nodes[parent_index].left == current ? '0' : '1';
        current = parent_index;
    }
    for (int i = 0; i < length; ++i) code[i] = reversed[length - i - 1];
    code[length] = '\\0';
    return length;
}

int main(void) {
    const char symbols[LEAVES] = {'A', 'B', 'C', 'D', 'E', 'F'};
    const int weights[LEAVES] = {5, 9, 12, 13, 16, 45};
    HuffmanNode nodes[NODES];
    memset(nodes, 0, sizeof(nodes));
    for (int i = 0; i < LEAVES; ++i) nodes[i] = (HuffmanNode){symbols[i], weights[i], -1, -1, -1};
    build_huffman(nodes);

    int wpl = 0;
    for (int i = 0; i < LEAVES; ++i) {
        char code[LEAVES + 1];
        int length = make_code(nodes, i, code);
        wpl += nodes[i].weight * length;
        printf("%c: %s\\n", nodes[i].symbol, code);
    }
    printf("WPL=%d\\n", wpl);
    return 0;
}
`},"b-tree-family":{fileName:`b_tree_family.c`,source:or},"graph-storage":{fileName:`graph_storage.c`,source:cr},"minimum-spanning-tree":{fileName:`minimum_spanning_tree.c`,source:`#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

#define V 6
#define E 8
#define INF 9999

typedef struct { int u, v, w; } Edge;

static const Edge base_edges[E] = {
    {0, 1, 4}, {0, 5, 2}, {1, 2, 5}, {1, 5, 1},
    {2, 3, 3}, {2, 4, 2}, {3, 4, 4}, {4, 5, 6}
};

static int find_root(int parent[V], int x) {
    if (parent[x] != x) parent[x] = find_root(parent, parent[x]);
    return parent[x];
}

static int compare_edge(const void *left, const void *right) {
    const Edge *a = (const Edge *)left;
    const Edge *b = (const Edge *)right;
    if (a->w != b->w) return a->w - b->w;
    if (a->u != b->u) return a->u - b->u;
    return a->v - b->v;
}

static int kruskal(const Edge edges[E], int edge_count, bool *connected) {
    Edge sorted[E];
    int parent[V], selected = 0, total = 0;
    for (int i = 0; i < edge_count; ++i) sorted[i] = edges[i];
    for (int i = 0; i < V; ++i) parent[i] = i;
    qsort(sorted, (size_t)edge_count, sizeof(sorted[0]), compare_edge);
    for (int i = 0; i < edge_count && selected < V - 1; ++i) {
        int ru = find_root(parent, sorted[i].u);
        int rv = find_root(parent, sorted[i].v);
        if (ru != rv) {
            parent[rv] = ru;
            total += sorted[i].w;
            ++selected;
        }
    }
    *connected = selected == V - 1;
    return total;
}

static int prim(const Edge edges[E], int edge_count, int start, bool *connected) {
    bool selected[V] = {false};
    int total = 0, count = 1;
    selected[start] = true;
    while (count < V) {
        int best = -1, best_weight = INF;
        for (int i = 0; i < edge_count; ++i) {
            bool crossing = selected[edges[i].u] != selected[edges[i].v];
            if (crossing && edges[i].w < best_weight) {
                best = i;
                best_weight = edges[i].w;
            }
        }
        if (best < 0) { *connected = false; return total; }
        selected[edges[best].u] = selected[edges[best].v] = true;
        total += edges[best].w;
        ++count;
    }
    *connected = true;
    return total;
}

int main(void) {
    bool prim_connected, kruskal_connected, forest_connected;
    Edge disconnected[E];
    int disconnected_count = 0;
    int prim_total, kruskal_total;
    for (int i = 0; i < E; ++i) {
        if (base_edges[i].u != 3 && base_edges[i].v != 3) disconnected[disconnected_count++] = base_edges[i];
    }
    prim_total = prim(base_edges, E, 0, &prim_connected);
    kruskal_total = kruskal(base_edges, E, &kruskal_connected);
    printf("Prim total=%d connected=%d\\n", prim_total, prim_connected ? 1 : 0);
    printf("Kruskal total=%d connected=%d\\n", kruskal_total, kruskal_connected ? 1 : 0);
    (void)kruskal(disconnected, disconnected_count, &forest_connected);
    printf("Disconnected graph has MST=%d\\n", forest_connected ? 1 : 0);
    return 0;
}
`},"floyd-shortest-path":{fileName:`floyd_warshall.c`,source:`#include <stdio.h>

#define N 6
#define INF 1000000

static void init_graph(int dist[N][N], int next[N][N]) {
    const int edges[][3] = {
        {0, 1, 4}, {0, 5, 2}, {1, 2, 5}, {1, 5, 1},
        {2, 3, 3}, {2, 4, 2}, {3, 4, 4}, {4, 5, 6}
    };
    int i, j;
    for (i = 0; i < N; ++i) {
        for (j = 0; j < N; ++j) {
            dist[i][j] = (i == j) ? 0 : INF;
            next[i][j] = (i == j) ? i : -1;
        }
    }
    for (i = 0; i < (int)(sizeof(edges) / sizeof(edges[0])); ++i) {
        int u = edges[i][0], v = edges[i][1], w = edges[i][2];
        dist[u][v] = dist[v][u] = w;
        next[u][v] = v;
        next[v][u] = u;
    }
}

static int floyd(int dist[N][N], int next[N][N]) {
    int i, j, k;
    for (k = 0; k < N; ++k) {
        for (i = 0; i < N; ++i) {
            for (j = 0; j < N; ++j) {
                if (dist[i][k] != INF && dist[k][j] != INF &&
                    dist[i][j] > dist[i][k] + dist[k][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                    next[i][j] = next[i][k];
                }
            }
        }
    }
    for (i = 0; i < N; ++i) {
        if (dist[i][i] < 0) return 0;
    }
    return 1;
}

static void print_path(int next[N][N], int source, int target) {
    int guard = 0, current = source;
    if (next[source][target] == -1) {
        printf("unreachable");
        return;
    }
    printf("%c", 'A' + current);
    while (current != target && guard++ < N) {
        current = next[current][target];
        printf("-%c", 'A' + current);
    }
}

int main(void) {
    int dist[N][N], next[N][N];
    init_graph(dist, next);
    if (!floyd(dist, next)) {
        puts("negative cycle");
        return 1;
    }
    printf("A-D distance=%d path=", dist[0][3]);
    print_path(next, 0, 3);
    putchar('\\n');
    return 0;
}
`},"dag-applications":{fileName:`dag_applications.c`,source:sr},"sequential-block-search":{fileName:`sequential_block_search.c`,source:`#include <stdio.h>

#define N 12
#define BLOCK_SIZE 4
#define BLOCKS 3

typedef struct { int max_key, start, end; } IndexEntry;

static int search_sentinel(int table[N + 1], int key, int *comparisons) {
    int i = N;
    table[0] = key;
    *comparisons = 0;
    do {
        ++*comparisons;
        if (table[i] == key) return i;
        --i;
    } while (1);
}

static int block_search(const int data[N], const IndexEntry index[BLOCKS], int key,
                        int *index_comparisons, int *data_comparisons) {
    int b = 0, i;
    *index_comparisons = 0;
    *data_comparisons = 0;
    while (b < BLOCKS) {
        ++*index_comparisons;
        if (key <= index[b].max_key) break;
        ++b;
    }
    if (b == BLOCKS) return -1;
    for (i = index[b].start; i <= index[b].end; ++i) {
        ++*data_comparisons;
        if (data[i] == key) return i;
    }
    return -1;
}

int main(void) {
    const int data[N] = {8, 14, 6, 10, 22, 19, 17, 25, 31, 28, 35, 39};
    int table[N + 1] = {0};
    const IndexEntry index[BLOCKS] = {{14, 0, 3}, {25, 4, 7}, {39, 8, 11}};
    int i, comparisons, index_comparisons, data_comparisons, position;
    for (i = 0; i < N; ++i) table[i + 1] = data[i];
    position = search_sentinel(table, 19, &comparisons);
    printf("sentinel position=%d comparisons=%d\\n", position == 0 ? -1 : position - 1, comparisons);
    position = block_search(data, index, 19, &index_comparisons, &data_comparisons);
    printf("block position=%d index=%d data=%d asl=4.5\\n", position, index_comparisons, data_comparisons);
    return 0;
}
`},"bst-red-black":{fileName:`bst_red_black.c`,source:`#include <assert.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

typedef enum { RED, BLACK } Color;
typedef struct Node {
    int key;
    Color color;
    struct Node *left;
    struct Node *right;
    struct Node *parent;
} Node;

static Node *new_node(int key, Color color) {
    Node *node = (Node *)malloc(sizeof(*node));
    assert(node != NULL);
    node->key = key;
    node->color = color;
    node->left = NULL;
    node->right = NULL;
    node->parent = NULL;
    return node;
}

static Node *bst_insert(Node *root, Node *node) {
    Node *parent = NULL;
    Node *current = root;
    while (current != NULL) {
        parent = current;
        if (node->key < current->key) current = current->left;
        else if (node->key > current->key) current = current->right;
        else { free(node); return root; }
    }
    node->parent = parent;
    if (parent == NULL) return node;
    if (node->key < parent->key) parent->left = node;
    else parent->right = node;
    return root;
}

static Node *minimum(Node *root) {
    while (root->left != NULL) root = root->left;
    return root;
}

static Node *bst_delete(Node *root, int key) {
    Node *node = root;
    Node *child;
    while (node != NULL && node->key != key)
        node = key < node->key ? node->left : node->right;
    if (node == NULL) return root;
    if (node->left != NULL && node->right != NULL) {
        Node *successor = minimum(node->right);
        node->key = successor->key;
        node = successor;
    }
    child = node->left != NULL ? node->left : node->right;
    if (child != NULL) child->parent = node->parent;
    if (node->parent == NULL) root = child;
    else if (node == node->parent->left) node->parent->left = child;
    else node->parent->right = child;
    free(node);
    return root;
}

static Node *left_rotate(Node *root, Node *x) {
    Node *y = x->right;
    assert(y != NULL);
    x->right = y->left;
    if (y->left != NULL) y->left->parent = x;
    y->parent = x->parent;
    if (x->parent == NULL) root = y;
    else if (x == x->parent->left) x->parent->left = y;
    else x->parent->right = y;
    y->left = x;
    x->parent = y;
    return root;
}

static Node *right_rotate(Node *root, Node *y) {
    Node *x = y->left;
    assert(x != NULL);
    y->left = x->right;
    if (x->right != NULL) x->right->parent = y;
    x->parent = y->parent;
    if (y->parent == NULL) root = x;
    else if (y == y->parent->left) y->parent->left = x;
    else y->parent->right = x;
    x->right = y;
    y->parent = x;
    return root;
}

static Color color_of(const Node *node) { return node == NULL ? BLACK : node->color; }

static Node *rb_insert(Node *root, int key) {
    Node *current = root;
    Node *z;
    while (current != NULL) {
        if (key == current->key) return root;
        current = key < current->key ? current->left : current->right;
    }
    z = new_node(key, RED);
    root = bst_insert(root, z);
    while (z->parent != NULL && z->parent->color == RED) {
        Node *parent = z->parent;
        Node *grand = parent->parent;
        int parent_on_left = parent == grand->left;
        Node *uncle = parent_on_left ? grand->right : grand->left;
        if (color_of(uncle) == RED) {
            parent->color = BLACK;
            uncle->color = BLACK;
            grand->color = RED;
            z = grand;
        } else {
            if (parent_on_left && z == parent->right) {
                z = parent;
                root = left_rotate(root, z);
            } else if (!parent_on_left && z == parent->left) {
                z = parent;
                root = right_rotate(root, z);
            }
            parent = z->parent;
            grand = parent->parent;
            parent->color = BLACK;
            grand->color = RED;
            root = parent == grand->left ? right_rotate(root, grand) : left_rotate(root, grand);
        }
    }
    root->color = BLACK;
    return root;
}

static int valid_bst(const Node *node, long low, long high) {
    if (node == NULL) return 1;
    return node->key > low && node->key < high &&
           valid_bst(node->left, low, node->key) &&
           valid_bst(node->right, node->key, high);
}

static int no_red_red(const Node *node) {
    if (node == NULL) return 1;
    if (node->color == RED && (color_of(node->left) == RED || color_of(node->right) == RED)) return 0;
    return no_red_red(node->left) && no_red_red(node->right);
}

static int black_height(const Node *node) {
    int left;
    int right;
    if (node == NULL) return 1;
    left = black_height(node->left);
    right = black_height(node->right);
    if (left == 0 || right == 0 || left != right) return 0;
    return left + (node->color == BLACK ? 1 : 0);
}

static void inorder(const Node *node) {
    if (node == NULL) return;
    inorder(node->left);
    printf("%d ", node->key);
    inorder(node->right);
}

static void destroy(Node *node) {
    if (node == NULL) return;
    destroy(node->left);
    destroy(node->right);
    free(node);
}

int main(void) {
    const int bst_values[] = {40, 20, 60, 10, 30, 50, 70, 25};
    const int rb_values[] = {30, 10, 20, 40, 50, 5, 1};
    Node *bst = NULL;
    Node *rb = NULL;
    size_t i;
    for (i = 0; i < sizeof(bst_values) / sizeof(bst_values[0]); ++i)
        bst = bst_insert(bst, new_node(bst_values[i], BLACK));
    bst = bst_delete(bst, 20);
    assert(valid_bst(bst, LONG_MIN, LONG_MAX));
    printf("BST delete 20: ");
    inorder(bst);
    putchar('\\n');

    for (i = 0; i < sizeof(rb_values) / sizeof(rb_values[0]); ++i)
        rb = rb_insert(rb, rb_values[i]);
    assert(valid_bst(rb, LONG_MIN, LONG_MAX));
    assert(rb->color == BLACK);
    assert(no_red_red(rb));
    assert(black_height(rb) > 0);
    printf("RB inorder: ");
    inorder(rb);
    printf("\\nblack-height=%d, invariants=OK\\n", black_height(rb));

    destroy(bst);
    destroy(rb);
    return 0;
}
`},"linked-family":{fileName:`linked_family.c`,source:`#include <assert.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct DNode {
    int data;
    struct DNode *prev;
    struct DNode *next;
} DNode;

typedef struct Node {
    int data;
    struct Node *next;
} Node;

typedef struct {
    Node *top;
} LinkStack;

typedef struct {
    Node *front;
    Node *rear;
} LinkQueue;

static DNode *new_dnode(int value) {
    DNode *node = (DNode *)malloc(sizeof(*node));
    assert(node != NULL);
    node->data = value;
    node->prev = NULL;
    node->next = NULL;
    return node;
}

static Node *new_node(int value) {
    Node *node = (Node *)malloc(sizeof(*node));
    assert(node != NULL);
    node->data = value;
    node->next = NULL;
    return node;
}

/* 普通双链表以 NULL 为终点，循环双链表以头结点为终点。 */
static DNode *dnode_at(DNode *head, int i, bool circular) {
    DNode *end = circular ? head : NULL;
    DNode *p = head->next;
    if (i < 1) return NULL;
    for (int j = 1; p != end && j < i; ++j) p = p->next;
    return p == end ? NULL : p;
}

static int dlocate(const DNode *head, int value, bool circular) {
    const DNode *end = circular ? head : NULL;
    int j = 1;
    for (const DNode *p = head->next; p != end; p = p->next, ++j)
        if (p->data == value) return j;
    return 0;
}

static Node *cnode_at(Node *head, int i) {
    Node *p = head->next;
    if (i < 1) return NULL;
    for (int j = 1; p != head && j < i; ++j) p = p->next;
    return p == head ? NULL : p;
}

static int clocate(const Node *head, int value) {
    int j = 1;
    for (const Node *p = head->next; p != head; p = p->next, ++j)
        if (p->data == value) return j;
    return 0;
}

static bool dget(DNode *head, int i, bool circular, int *value) {
    const DNode *p = dnode_at(head, i, circular);
    if (!p) return false;
    *value = p->data;
    return true;
}

static bool dset(DNode *head, int i, bool circular, int value) {
    DNode *p = dnode_at(head, i, circular);
    if (!p) return false;
    p->data = value;
    return true;
}

static bool cget(Node *head, int i, int *value) {
    const Node *p = cnode_at(head, i);
    if (!p) return false;
    *value = p->data;
    return true;
}

static bool cset(Node *head, int i, int value) {
    Node *p = cnode_at(head, i);
    if (!p) return false;
    p->data = value;
    return true;
}

static bool stack_peek(const LinkStack *stack, int *value) {
    if (!stack->top) return false;
    *value = stack->top->data;
    return true;
}

static bool queue_peek(const LinkQueue *queue, int *value) {
    if (queue->front == queue->rear) return false;
    *value = queue->front->next->data;
    return true;
}

static void dinsert_after(DNode *p, int value) {
    DNode *s = new_dnode(value);
    s->prev = p;
    s->next = p->next;
    if (p->next != NULL) p->next->prev = s;
    p->next = s;
}

static int ddelete_after(DNode *p) {
    DNode *q = p->next;
    int value;
    assert(q != NULL);
    value = q->data;
    p->next = q->next;
    if (q->next != NULL) q->next->prev = p;
    free(q);
    return value;
}

static int valid_double(const DNode *head) {
    const DNode *previous = head;
    const DNode *current = head->next;
    while (current != NULL) {
        if (current->prev != previous) return 0;
        previous = current;
        current = current->next;
    }
    return 1;
}

static void init_circular_double(DNode **head) {
    *head = new_dnode(0);
    (*head)->next = *head;
    (*head)->prev = *head;
}

static int circular_double_empty(const DNode *head) {
    return head->next == head && head->prev == head;
}

static int valid_circular_double(const DNode *head) {
    const DNode *p = head->next;
    int count = 0;
    if (head->next == head) return head->prev == head;
    while (p != head && count < 100) {
        if (p->next->prev != p || p->prev->next != p) return 0;
        ++count;
        p = p->next;
    }
    return p == head && head->next->prev == head && head->prev->next == head;
}

static void cd_insert_after(DNode *p, int value) {
    DNode *s = new_dnode(value);
    s->prev = p;
    s->next = p->next;
    p->next->prev = s;
    p->next = s;
}

static int cd_delete_after(DNode *head, DNode *p, int *value) {
    DNode *q;
    if (head->next == head) return 0;
    q = p->next;
    if (q == head) return 0;
    *value = q->data;
    q->next->prev = p;
    p->next = q->next;
    free(q);
    return 1;
}

static int cd_traverse_forward(const DNode *head, const int *expected, int count) {
    const DNode *p = head->next;
    int index = 0;
    while (p != head) {
        if (index >= count || p->data != expected[index]) return 0;
        ++index;
        p = p->next;
    }
    return index == count;
}

static int cd_traverse_reverse(const DNode *head, const int *expected, int count) {
    const DNode *p = head->prev;
    int index = 0;
    while (p != head) {
        if (index >= count || p->data != expected[index]) return 0;
        ++index;
        p = p->prev;
    }
    return index == count;
}

static void destroy_circular_double(DNode *head) {
    DNode *p = head->next;
    while (p != head) {
        DNode *next = p->next;
        free(p);
        p = next;
    }
    free(head);
}

static void push(LinkStack *stack, int value) {
    Node *s = new_node(value);
    s->next = stack->top;
    stack->top = s;
}

static int pop(LinkStack *stack, int *value) {
    Node *q;
    if (stack->top == NULL) return 0;
    q = stack->top;
    stack->top = q->next;
    *value = q->data;
    free(q);
    return 1;
}

static void init_queue(LinkQueue *queue) {
    queue->front = new_node(0);
    queue->rear = queue->front;
}

static void enqueue(LinkQueue *queue, int value) {
    Node *s = new_node(value);
    queue->rear->next = s;
    queue->rear = s;
}

static int dequeue(LinkQueue *queue, int *value) {
    Node *q;
    if (queue->front == queue->rear) return 0;
    q = queue->front->next;
    queue->front->next = q->next;
    if (queue->rear == q) queue->rear = queue->front;
    *value = q->data;
    free(q);
    return 1;
}

static void destroy_double(DNode *head) {
    while (head != NULL) {
        DNode *next = head->next;
        free(head);
        head = next;
    }
}

static void destroy_chain(Node *node) {
    while (node != NULL) {
        Node *next = node->next;
        free(node);
        node = next;
    }
}

int main(void) {
    DNode *dhead = new_dnode(0);
    Node chead = {0, NULL};
    Node *ctail = &chead;
    LinkStack stack = {NULL};
    LinkQueue queue;
    int value;
    int visits = 0;
    Node *p;
    DNode *cd = NULL;

    dinsert_after(dhead, 12);
    dinsert_after(dhead->next, 35);
    dinsert_after(dhead->next, 28);
    assert(valid_double(dhead));
    assert(ddelete_after(dhead->next) == 28);
    assert(valid_double(dhead));
    printf("double: %d <-> %d\\n", dhead->next->data, dhead->next->next->data);
    assert(dset(dhead, 2, false, 42) && dget(dhead, 2, false, &value) && value == 42);
    assert(dlocate(dhead, 42, false) == 2 && !dget(dhead, 3, false, &value) && valid_double(dhead));

    ctail->next = new_node(12); ctail = ctail->next;
    ctail->next = new_node(28); ctail = ctail->next;
    ctail->next = new_node(35); ctail = ctail->next;
    ctail->next = &chead;
    for (p = chead.next; p != &chead; p = p->next) ++visits;
    assert(visits == 3 && ctail->next == &chead);
    printf("circular visits=%d, tail->next=head\\n", visits);
    assert(cset(&chead, 2, 42) && cget(&chead, 2, &value) && value == 42);
    assert(clocate(&chead, 42) == 2 && clocate(&chead, 999) == 0 && !cget(&chead, 4, &value));

    init_circular_double(&cd);
    assert(circular_double_empty(cd) && valid_circular_double(cd));
    cd_insert_after(cd, 12);                 /* 头插/首插 */
    cd_insert_after(cd->prev, 35);           /* 尾插 */
    cd_insert_after(cd->next, 28);           /* 中间插入：在首元后 */
    cd_insert_after(cd->prev, 47);           /* 再次尾插 */
    {
        const int forward[] = {12, 28, 35, 47};
        const int reverse[] = {47, 35, 28, 12};
        assert(valid_circular_double(cd));
        assert(cd_traverse_forward(cd, forward, 4));
        assert(cd_traverse_reverse(cd, reverse, 4));
        assert(cd->next->prev == cd && cd->prev->next == cd);
    }
    assert(cd_delete_after(cd, cd->next->next, &value) && value == 35); /* 中间删除 */
    assert(cd_delete_after(cd, cd, &value) && value == 12);              /* 删除首元 */
    {
        const int forward[] = {28, 47};
        assert(valid_circular_double(cd) && cd_traverse_forward(cd, forward, 2));
    }
    assert(cd_delete_after(cd, cd->prev->prev, &value) && value == 47);  /* 删除尾元 */
    assert(cd_delete_after(cd, cd, &value) && value == 28);               /* 删除唯一数据节点 */
    assert(circular_double_empty(cd) && valid_circular_double(cd));
    cd_insert_after(cd, 9);
    assert(cd->next == cd->prev && cd->next->data == 9);
    assert(cd_delete_after(cd, cd, &value) && value == 9 && circular_double_empty(cd));
    assert(!dget(cd, 1, true, &value) && dlocate(cd, 0, true) == 0);
    cd_insert_after(cd, 9);
    assert(dset(cd, 1, true, 42) && dget(cd, 1, true, &value) && value == 42);
    assert(dlocate(cd, 42, true) == 1 && valid_circular_double(cd));
    printf("circular double: head insert, tail insert, middle insert, head/mid/tail/single delete, forward+reverse OK\\n");
    destroy_circular_double(cd);

    push(&stack, 12); push(&stack, 28); push(&stack, 35);
    assert(stack_peek(&stack, &value) && value == 35 && stack.top->data == 35);
    assert(pop(&stack, &value) && value == 35 && stack.top->data == 28);
    printf("stack pop=%d, top=%d\\n", value, stack.top->data);

    init_queue(&queue); enqueue(&queue, 12);
    assert(queue_peek(&queue, &value) && value == 12 && queue.front != queue.rear);
    assert(dequeue(&queue, &value) && value == 12);
    assert(queue.front == queue.rear);
    assert(!queue_peek(&queue, &value));
    printf("queue dequeue=%d, front==rear\\n", value);

    ctail->next = NULL;
    destroy_chain(chead.next);
    destroy_chain(stack.top);
    destroy_chain(queue.front);
    destroy_double(dhead);
    return 0;
}
`},"threaded-tree":{fileName:`threaded_tree.c`,source:`#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct ThreadNode {
    char data;
    int ltag;
    int rtag;
    struct ThreadNode *left;
    struct ThreadNode *right;
} ThreadNode;

static ThreadNode *new_node(char data) {
    ThreadNode *node = (ThreadNode *)malloc(sizeof(*node));
    assert(node != NULL);
    node->data = data;
    node->ltag = 0;
    node->rtag = 0;
    node->left = NULL;
    node->right = NULL;
    return node;
}

static void in_thread(ThreadNode *node, ThreadNode **previous) {
    if (node == NULL) return;
    in_thread(node->left, previous);
    if (node->left == NULL) {
        node->ltag = 1;
        node->left = *previous;
    }
    if (*previous != NULL && (*previous)->right == NULL) {
        (*previous)->rtag = 1;
        (*previous)->right = node;
    }
    *previous = node;
    in_thread(node->right, previous);
}

static void create_inorder_threads(ThreadNode *root) {
    ThreadNode *previous = NULL;
    in_thread(root, &previous);
    if (previous != NULL && previous->right == NULL) {
        previous->rtag = 1;
        previous->right = NULL;
    }
}

static ThreadNode *first_node(ThreadNode *node) {
    if (node == NULL) return NULL;
    while (node->ltag == 0 && node->left != NULL) node = node->left;
    return node;
}

static ThreadNode *last_node(ThreadNode *node) {
    if (node == NULL) return NULL;
    while (node->rtag == 0 && node->right != NULL) node = node->right;
    return node;
}

static ThreadNode *next_node(ThreadNode *node) {
    if (node->rtag == 1) return node->right;
    return first_node(node->right);
}

static ThreadNode *previous_node(ThreadNode *node) {
    if (node->ltag == 1) return node->left;
    return last_node(node->left);
}

static void destroy(ThreadNode *node) {
    ThreadNode *left;
    ThreadNode *right;
    if (node == NULL) return;
    left = node->ltag == 0 ? node->left : NULL;
    right = node->rtag == 0 ? node->right : NULL;
    destroy(left);
    destroy(right);
    free(node);
}

int main(void) {
    ThreadNode *a = new_node('A');
    ThreadNode *b = new_node('B');
    ThreadNode *c = new_node('C');
    ThreadNode *d = new_node('D');
    ThreadNode *e = new_node('E');
    ThreadNode *f = new_node('F');
    ThreadNode *current;
    const char expected[] = "DBEACF";
    int index = 0;

    a->left = b; a->right = c;
    b->left = d; b->right = e;
    c->right = f;
    create_inorder_threads(a);

    for (current = first_node(a); current != NULL; current = next_node(current)) {
        putchar(current->data);
        assert(current->data == expected[index++]);
    }
    putchar('\\n');
    assert(index == 6);
    assert(previous_node(b) == d && next_node(b) == e);
    assert(previous_node(e) == b && next_node(e) == a);
    assert(d->ltag == 1 && d->left == NULL);
    assert(f->rtag == 1 && f->right == NULL);
    puts("threads, predecessor and successor: OK");
    destroy(a);
    return 0;
}
`},"forest-conversion":{fileName:`forest_conversion.c`,source:`#include <assert.h>
#include <stdio.h>
#include <string.h>

typedef struct Node {
    char data;
    int parent;
    int first_child;
    int next_sibling;
} Node;

static const Node forest[] = {
    {'A', -1, 1, 7}, {'B', 0, 4, 2}, {'C', 0, -1, 3}, {'D', 0, 6, -1},
    {'E', 1, -1, 5}, {'F', 1, -1, -1}, {'G', 3, -1, -1},
    {'H', -1, 8, -1}, {'I', 7, -1, 9}, {'J', 7, -1, -1}
};

static void binary_preorder(int root, char *out, int *length) {
    if (root < 0) return;
    out[(*length)++] = forest[root].data;
    binary_preorder(forest[root].first_child, out, length);
    binary_preorder(forest[root].next_sibling, out, length);
}

static void binary_inorder(int root, char *out, int *length) {
    if (root < 0) return;
    binary_inorder(forest[root].first_child, out, length);
    out[(*length)++] = forest[root].data;
    binary_inorder(forest[root].next_sibling, out, length);
}

int main(void) {
    char preorder[11] = {0};
    char inorder[11] = {0};
    int pre_len = 0, in_len = 0;
    binary_preorder(0, preorder, &pre_len);
    binary_inorder(0, inorder, &in_len);
    assert(strcmp(preorder, "ABEFCDGHIJ") == 0);
    assert(strcmp(inorder, "EFBCGDAIJH") == 0);
    assert(forest[4].parent == 1);
    assert(forest[0].next_sibling == 7);
    printf("forest preorder = binary preorder: %s\\n", preorder);
    printf("forest postorder = binary inorder: %s\\n", inorder);
    return 0;
}
`},"radix-external-sort":{fileName:`radix_external_sort.c`,source:`#include <assert.h>
#include <stdio.h>

#define N 9
#define WORK_AREA 3
#define K 4
#define INF 9999

static void radix_sort(int a[], int n) {
    int max = a[0], output[N], count[10];
    for (int i = 1; i < n; ++i) if (a[i] > max) max = a[i];
    for (int place = 1; max / place > 0; place *= 10) {
        for (int i = 0; i < 10; ++i) count[i] = 0;
        for (int i = 0; i < n; ++i) ++count[(a[i] / place) % 10];
        for (int i = 1; i < 10; ++i) count[i] += count[i - 1];
        for (int i = n - 1; i >= 0; --i) {
            int digit = (a[i] / place) % 10;
            output[--count[digit]] = a[i];
        }
        for (int i = 0; i < n; ++i) a[i] = output[i];
    }
}

typedef struct {
    int value;
    int active;
    int frozen;
} WorkRecord;

static int replacement_selection(const int input[N], int runs[N][N], int lengths[N]) {
    WorkRecord work[WORK_AREA] = {{0, 0, 0}};
    int input_index = 0, run_count = 1;
    for (int i = 0; i < WORK_AREA && input_index < N; ++i)
        work[i] = (WorkRecord){input[input_index++], 1, 0};

    while (1) {
        int active_count = 0, selected = -1;
        for (int i = 0; i < WORK_AREA; ++i) {
            if (!work[i].active) continue;
            ++active_count;
            if (!work[i].frozen && (selected < 0 || work[i].value < work[selected].value)) selected = i;
        }
        if (active_count == 0) break;
        if (selected < 0) {
            ++run_count;
            for (int i = 0; i < WORK_AREA; ++i) work[i].frozen = 0;
            continue;
        }

        int last_output = work[selected].value;
        int run = run_count - 1;
        runs[run][lengths[run]++] = last_output;
        if (input_index < N) {
            int incoming = input[input_index++];
            work[selected] = (WorkRecord){incoming, 1, incoming < last_output};
        } else {
            work[selected].active = 0;
            work[selected].frozen = 0;
        }
    }
    return run_count;
}

static void store_match(int node, int left, int right, const int keys[K], int winner[2 * K], int loser[K]) {
    if (keys[left] <= keys[right]) {
        winner[node] = left;
        loser[node] = right;
    } else {
        winner[node] = right;
        loser[node] = left;
    }
}

static void build_loser_tree(const int keys[K], int loser[K], int *root_winner) {
    int winner[2 * K] = {0};
    for (int i = 0; i < K; ++i) winner[K + i] = i;
    for (int node = K - 1; node > 0; --node)
        store_match(node, winner[node * 2], winner[node * 2 + 1], keys, winner, loser);
    *root_winner = winner[1];
}

static void adjust_loser_tree(int player, const int keys[K], int loser[K], int *root_winner) {
    int winner = player;
    int node = (K + player) / 2;
    while (node > 0) {
        int opponent = loser[node];
        if (keys[winner] > keys[opponent]) {
            loser[node] = winner;
            winner = opponent;
        }
        node /= 2;
    }
    *root_winner = winner;
}

static void merge_with_loser_tree(int runs[N][N], const int lengths[N], int run_count, int output[N]) {
    int cursor[K] = {0};
    int keys[K];
    assert(run_count > 0 && run_count <= K);
    for (int i = 0; i < K; ++i) keys[i] = i < run_count && lengths[i] > 0 ? runs[i][0] : INF;
    int loser[K] = {0}, winner;
    build_loser_tree(keys, loser, &winner);
    for (int out = 0; out < N; ++out) {
        int selected = winner;
        assert(selected < run_count && cursor[selected] < lengths[selected]);
        output[out] = keys[selected];
        ++cursor[selected];
        keys[selected] = cursor[selected] < lengths[selected] ? runs[selected][cursor[selected]] : INF;
        adjust_loser_tree(selected, keys, loser, &winner);
    }
}

int main(void) {
    int values[N] = {53, 3, 542, 748, 14, 214, 154, 63, 616};
    const int expected[N] = {3, 14, 53, 63, 154, 214, 542, 616, 748};
    int generated_runs[N][N] = {{0}};
    int run_lengths[N] = {0};
    int run_count = replacement_selection(values, generated_runs, run_lengths);
    int merged[N];
    radix_sort(values, N);
    assert(run_count <= K);
    merge_with_loser_tree(generated_runs, run_lengths, run_count, merged);
    int generated_count = 0;
    for (int run = 0; run < run_count; ++run) {
        for (int i = 1; i < run_lengths[run]; ++i) assert(generated_runs[run][i - 1] <= generated_runs[run][i]);
        generated_count += run_lengths[run];
    }
    assert(generated_count == N);
    for (int i = 0; i < N; ++i) { assert(values[i] == expected[i]); assert(merged[i] == expected[i]); }
    printf("LSD radix sort: OK\\n");
    printf("replacement selection: %d sorted runs\\n", run_count);
    printf("loser tree merge: %d records, O(log k) adjustment\\n", N);
    return 0;
}
`}},pr={compare:`比较`,read:`读取`,write:`写入`,move:`移动`,link:`连接指针`,unlink:`断开指针`,visit:`访问`,enqueue:`入队`,dequeue:`出队`,rotate:`旋转`,split:`分裂`,merge:`合并`},mr=new Set([`write`,`move`,`link`,`unlink`,`enqueue`,`dequeue`,`rotate`,`split`,`merge`]);function hr(e){let t=e.toLowerCase();return t.includes(`rotate`)?`rotate`:t.includes(`split`)?`split`:t.includes(`merge`)?`merge`:t.includes(`enqueue`)?`enqueue`:t.includes(`dequeue`)?`dequeue`:t.includes(`unlink`)||t.includes(`free`)||t.includes(`delete`)?`unlink`:t.includes(`link`)||t.includes(`pointer`)||t.includes(`insert`)?`link`:t.includes(`swap`)||t.includes(`move`)?`move`:t.includes(`assign`)||t.includes(`write`)||t.includes(`place`)||t.includes(`relax`)?`write`:t.includes(`visit`)||t.includes(`finalize`)?`visit`:t.includes(`compare`)||t.includes(`check`)||t.includes(`scan`)?`compare`:`read`}function gr(e,t){if(!e||e.kind!==`array`)return t.values.map((e,t)=>`cell-${t}`);let n=new Set([...t.active,...t.comparing,...t.sorted,...e.active,...e.comparing,...e.sorted]);return t.values.forEach((t,r)=>{e.values[r]!==t&&n.add(r)}),[...n].sort((e,t)=>e-t).map(e=>`cell-${e}`)}function _r(e,t){if(t.kind===`array`)return gr(e,t);if(t.kind===`queue`)return!e||e.kind!==`queue`?t.cells.map((e,t)=>`queue-${t}`):t.cells.flatMap((n,r)=>e.cells[r]!==n||e.front!==t.front||e.rear!==t.rear||t.active.includes(r)?[`queue-${r}`]:[]);if(t.kind===`linked`){let n=e?.kind===`linked`?new Map(e.nodes.map(e=>[e.id,JSON.stringify(e)])):new Map;return t.nodes.filter(e=>n.get(e.id)!==JSON.stringify(e)).map(e=>e.id)}if(t.kind===`tree`){let n=e?.kind===`tree`?new Map(e.nodes.map(e=>[e.id,JSON.stringify(e)])):new Map;return t.nodes.filter(e=>n.get(e.id)!==JSON.stringify(e)).map(e=>e.id)}if(t.kind===`graph`){let n=e?.kind===`graph`?new Map(e.nodes.map(e=>[e.id,JSON.stringify(e)])):new Map,r=t.nodes.filter(e=>n.get(e.id)!==JSON.stringify(e)).map(e=>e.id),i=t.edges.filter(e=>e.state&&e.state!==`idle`).map(e=>`${e.from}-${e.to}`);return[...r,...i]}if(t.kind===`graph-storage`)return[...t.activeVertices,...t.activeRecords];if(t.kind===`floyd`){let e=t.active?[`floyd-${t.active[0]}-${t.active[1]}`]:[];return t.k>=0&&e.push(`floyd-k-${t.k}`),t.route.forEach(t=>e.push(`floyd-route-${t}`)),e}if(t.kind===`dag`)return[...t.activeVertices.map(e=>`dag-${e}`),...t.indegree.filter(e=>e.changed).map(e=>`indegree-${e.vertex}`),...t.edges.filter(e=>e.state&&e.state!==`idle`).map(e=>`dag-edge-${e.from}-${e.to}`)];if(t.kind===`search`)return[...t.active.map(e=>`search-${e}`),...t.indexActive===void 0?[]:[`search-index-${t.indexActive}`]];if(t.kind===`expression`){let e=t.activeIndex<t.tokens.length?[`token-${t.activeIndex}`]:[];return t.operators.forEach((t,n)=>e.push(`operator-${n}`)),t.operands.forEach((t,n)=>e.push(`operand-${n}`)),t.output.forEach((t,n)=>e.push(`output-${n}`)),e}if(t.kind===`matrix`){let e=[];return t.active&&e.push(`matrix-${t.active[0]}-${t.active[1]}`),t.linearActive!==void 0&&e.push(`linear-${t.linearActive}`),t.triplets?.length&&e.push(`triplet-${t.triplets.length-1}`),e}if(t.kind===`union-find`)return[...new Set([...t.active,...t.path])].map(e=>`uf-${e}`);if(t.kind===`huffman`)return[...t.active.map(e=>`huffman-${e}`),...t.codes.map(e=>`code-${e.symbol}`)];if(t.kind===`multiway-tree`)return[...t.activeNodes.map(e=>`multiway-${e}`),...t.activeKeys.map(e=>`key-${e}`)];if(t.kind===`forest`){let n=e?.kind===`forest`?new Set(e.binaryEdges.map(e=>`${e.type}-${e.from}-${e.to}`)):new Set,r=t.binaryEdges.map(e=>`${e.type}-${e.from}-${e.to}`).filter(e=>!n.has(e));return[...t.activeNodes.map(e=>`forest-${e}`),...r]}if(t.kind===`sort-pipeline`)return[...t.activeValue===null?[]:[`sort-value-${t.activeValue}`],...t.buckets.filter(e=>e.state===`active`).map(e=>`sort-bucket-${e.id}`),...t.runs.filter(e=>e.state===`active`).map(e=>`sort-run-${e.id}`),...t.treeSlots.filter(e=>e.state!==`idle`).map(e=>`loser-${e.index}`)];if(t.kind===`hash-chain`)return[`hash-bucket-${t.activeBucket}`,...t.activeIndex<0?[]:[`hash-node-${t.activeIndex}`]];let n=[...t.textActive.map(e=>`text-${e}`),...t.patternActive.map(e=>`pattern-${e}`)];return t.nextActive!==void 0&&n.push(`next-${t.nextActive}`),n}function ei(e){return e.map((t,n)=>{let r=t.event?.type??hr(t.action),i=t.phase??function(e,t,n,r){return n===0||/init|trace|prepare/.test(t)?`locate`:n===r-1||/complete|return|finish/.test(t)?`settle`:mr.has(e)?`mutate`:`inspect`}(r,t.action.toLowerCase(),n,e.length),a=t.changedEntities??_r(e[n-1]?.visualState,t.visualState),o=t.isKeyStep??(mr.has(r)||n===0||n===e.length-1);return{...t,phase:i,chapter:t.chapter??function(e,t){return e===`locate`?`初始化`:e===`settle`?`结果确认`:t===`compare`||t===`read`||t===`visit`?`扫描与判断`:`结构修改`}(i,r),changedEntities:a,isKeyStep:o,event:t.event??{type:r,entities:a,before:{visualKind:e[n-1]?.visualState.kind??null},after:{visualKind:t.visualState.kind},emphasis:o?`key`:`normal`}}})}var ti=`1.0.0-beta.1`,ni=50,ri=[],ii=!1;function ai(e){if(e instanceof Error)return{message:e.message,stack:e.stack};if(typeof e==`string`)return{message:e};try{return{message:JSON.stringify(e)}}catch{return{message:String(e)}}}function oi(e){if(e!==void 0)try{return JSON.stringify(e)}catch{return String(e)}}function M(e,t,n){let{message:r,stack:i}=ai(t);ri.push({at:new Date().toISOString(),type:e,message:r,stack:i,context:oi(n)}),ri.length>ni&&ri.splice(0,ri.length-ni)}function si(){return JSON.stringify({app:`408 数据结构实验室`,version:ti,at:new Date().toISOString(),url:typeof window>`u`?``:window.location.href,userAgent:typeof navigator>`u`?``:navigator.userAgent,entries:ri},null,2)}async function ci(){try{return await navigator.clipboard.writeText(si()),!0}catch(e){return M(`diagnostics.copy-failed`,e),!1}}function li(){try{let e=new Blob([si()],{type:`application/json;charset=utf-8`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`408-lab-diagnostics-${new Date().toISOString().replace(/[:.]/g,`-`)}.json`,document.body.appendChild(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}catch(e){M(`diagnostics.download-failed`,e)}}var ui=`408-bank-session`,di=`408-bank-return`,fi=2;function pi(){return{selected:{},chapter:`all`,query:``,page:0,wrongOnly:!1}}function mi(e){try{return window.sessionStorage.getItem(e)}catch{return null}}function hi(e,t){try{window.sessionStorage.setItem(e,t)}catch{}}function gi(){if(typeof window>`u`)return pi();let e=mi(ui);if(!e)return pi();try{let t=JSON.parse(e),n=t.contentRevision===fi,r=t.chapter===`all`||Number.isInteger(t.chapter)&&Number(t.chapter)>=1&&Number(t.chapter)<=8?t.chapter:`all`,i={};if(t.selected&&typeof t.selected==`object`)for(let[e,n]of Object.entries(t.selected))typeof n==`number`&&Number.isInteger(n)&&n>=0&&n<=3&&(i[e]=n);return{selected:n?i:{},chapter:r,query:typeof t.query==`string`?t.query:``,page:typeof t.page==`number`&&Number.isInteger(t.page)&&t.page>=0?t.page:0,wrongOnly:n&&t.wrongOnly===!0}}catch{return pi()}}function _i(e){hi(ui,JSON.stringify({...e,contentRevision:fi}))}function ea(){hi(di,`1`)}function ta(){return typeof window>`u`?!1:mi(di)===`1`}function na(){{let e=di;try{window.sessionStorage.removeItem(e)}catch{}}}var ra={progress:`408-progress`,last:`408-last`,theme:`408-theme`,fontSize:`408-font-size`,fontSizeV2:`408-font-size-v2`},ia=1,aa=1,oa=`408 数据结构实验室`;function sa(e){try{return window.localStorage.getItem(e)}catch(t){return M(`storage.read-failed`,t,{key:e}),null}}function ca(e,t){try{return window.localStorage.setItem(e,t),!0}catch(t){return M(`storage.write-failed`,t,{key:e}),!1}}function la(e){try{window.localStorage.removeItem(e)}catch(t){M(`storage.remove-failed`,t,{key:e})}}function ua(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t=e,n=`completed`in t?t.completed:t;if(!n||typeof n!=`object`||Array.isArray(n))return{};let r={};for(let[e,t]of Object.entries(n))t===!0&&e!==`__proto__`&&e!==`constructor`&&e!==`prototype`&&(r[e]=!0);return r}function da(){let e=sa(ra.progress);if(!e)return{};try{return ua(JSON.parse(e))}catch(e){return M(`storage.invalid-progress`,e),{}}}function N(e){let t={version:ia,completed:e};return ca(ra.progress,JSON.stringify(t))}function fa(){la(ra.progress)}function pa(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e,n=t.labId,r=t.step;return typeof n!=`string`||n.trim()===``||typeof r!=`number`||!Number.isFinite(r)||r<1||r>1e4?null:{labId:n,step:Math.floor(r),at:typeof t.at==`string`?t.at:new Date().toISOString()}}function ma(){let e=sa(ra.last);if(!e)return null;try{return pa(JSON.parse(e))}catch(e){return M(`storage.invalid-last-position`,e),null}}function ha(e){return ca(ra.last,JSON.stringify(e))}function ga(){la(ra.last)}function _a(e,t){let n={app:oa,version:aa,exportedAt:new Date().toISOString(),progress:e,last:t};return JSON.stringify(n,null,2)}function eo(e){let t;try{t=JSON.parse(e)}catch{return null}if(!t||typeof t!=`object`||Array.isArray(t))return null;let n=t;return!(`progress`in n)&&!(`last`in n)?null:{progress:ua(n.progress),last:pa(n.last)}}function to(){let e=sa(ra.fontSizeV2);return e===`small`||e===`medium`||e===`large`?e:sa(ra.fontSize)===`xlarge`?`large`:`medium`}var no=`modulepreload`,ro=function(e,t){return new URL(e,t).href},io={},ao={},oo=function(e){return e.pathname.endsWith(`.css`)},so=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},co=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ro(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=oo(i);return so(io,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ao[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:no,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ao[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ao[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},lo=v.lazy(()=>co(()=>import(`./SortingPerformancePage-DtTUKgZV.js`).then(e=>({default:e.SortingPerformancePage})),__vite__mapDeps([0,1]),import.meta.url)),uo=v.lazy(()=>co(()=>import(`./QuestionBankPage--xD66W-g.js`).then(e=>({default:e.QuestionBankPage})),[],import.meta.url)),fo=v.lazy(()=>co(()=>import(`./SortingRunMetrics-Cqk_YASv.js`).then(e=>({default:e.SortingRunMetrics})),__vite__mapDeps([2,1]),import.meta.url));function po(e=window.location.hash){let t=e.replace(/^#\/?/,``);if(t.startsWith(`lab/`)){let[,e,n,r]=t.split(`/`),i=e??``,a=nr(i)?i:`quick-sort`;return n===`section`&&r?{page:`lab`,labId:a,section:function(e){try{return decodeURIComponent(e)}catch{return e}}(r)}:{page:`lab`,labId:a,step:n&&/^[1-9]\d*$/.test(n)?Number(n):void 0}}if(t===`catalog`)return{page:`catalog`};if(t.startsWith(`catalog/`)){let[,e,n]=t.split(`/`);if(e===`chapter`&&n&&/^\d+$/.test(n)){let e=Number(n);if(e<ir.length)return{page:`catalog`,catalogChapterIndex:e}}let r=n??``;return e===`lab`&&nr(r)?{page:`catalog`,catalogLabId:r}:{page:`catalog`}}return t===`sorting-performance`?{page:`sorting-performance`}:t===`bank`?{page:`bank`}:t===`about`?{page:`about`}:{page:`home`}}function mo({page:e,dark:t,fontSize:n,onTheme:r,onFontSize:i}){let[a,o]=v.useState(!1),s=v.useRef(null);v.useEffect(()=>{o(!1)},[e]),v.useEffect(()=>{if(!a)return;let e=e=>{e.key===`Escape`&&(o(!1),s.current?.focus())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a]);let c=t=>e===t?`page`:void 0;return b.jsxs(`header`,{className:`site-header`,children:[b.jsxs(`a`,{className:`brand`,href:`#/`,children:[b.jsx(`span`,{className:`brand-mark`,children:`408`}),b.jsxs(`span`,{children:[b.jsx(`strong`,{children:`数据结构实验室`}),b.jsx(`small`,{children:`DATA LAB`})]})]}),b.jsx(`button`,{type:`button`,ref:s,className:`icon-button menu-toggle`,"aria-label":a?`关闭导航菜单`:`打开导航菜单`,"aria-expanded":a,"aria-controls":`site-nav`,onClick:()=>o(e=>!e),children:b.jsx(S,{name:a?`close`:`menu`})}),b.jsxs(`nav`,{id:`site-nav`,className:a?`is-open`:``,children:[b.jsx(`a`,{href:`#/`,"aria-current":c(`home`),onClick:()=>o(!1),children:`首页`}),b.jsx(`a`,{href:`#/catalog`,"aria-current":c(`catalog`),onClick:()=>o(!1),children:`实验目录`}),b.jsx(`a`,{href:`#/bank`,"aria-current":c(`bank`),onClick:()=>o(!1),children:`题库`}),b.jsx(`a`,{href:`#/lab/quick-sort`,"aria-current":c(`lab`),onClick:()=>o(!1),children:`实验室`}),b.jsx(`a`,{href:`#/sorting-performance`,"aria-current":c(`sorting-performance`),onClick:()=>o(!1),children:`排序对比`})]}),b.jsxs(`div`,{className:`header-actions`,children:[b.jsx(`span`,{className:`c-standard`,children:`C · C11`}),b.jsxs(`label`,{className:`font-size-control`,children:[b.jsx(`span`,{children:`字号`}),b.jsxs(`select`,{"aria-label":`界面字号`,value:n,onChange:e=>i(e.target.value),children:[b.jsx(`option`,{value:`small`,children:`小`}),b.jsx(`option`,{value:`medium`,children:`中`}),b.jsx(`option`,{value:`large`,children:`大`})]})]}),b.jsx(`button`,{className:`icon-button`,onClick:r,"aria-label":`切换主题`,"aria-pressed":t,children:b.jsx(S,{name:t?`sun`:`moon`})})]})]})}function ho({progress:e}){let t=rr.slice(0,3),n=rr.filter(t=>e[t.id]).length,r=ma(),i=r&&nr(r.labId)?ar(r.labId):null;return b.jsxs(`main`,{children:[b.jsxs(`section`,{className:`hero`,children:[b.jsxs(`div`,{className:`hero-copy`,children:[b.jsxs(`div`,{className:`eyebrow`,children:[b.jsx(`span`,{}),`408 数据结构 · C 语言可视化实验室`]}),b.jsxs(`h1`,{children:[`别只背代码，`,b.jsx(`br`,{}),b.jsx(`em`,{children:`看见它如何运行。`})]}),b.jsx(`p`,{children:`每一步都同步展示 C 代码、数据结构、变量与调用栈。把抽象的指针和递归，变成真正能跟上的执行过程。`}),b.jsxs(`div`,{className:`hero-actions`,children:[b.jsxs(`a`,{className:`primary-button`,href:`#/lab/quick-sort`,children:[`进入实验室 `,b.jsx(S,{name:`arrow`})]}),b.jsx(`a`,{className:`secondary-button`,href:`#/catalog`,children:`浏览实验目录`})]}),b.jsxs(`div`,{className:`hero-stats`,children:[b.jsxs(`div`,{children:[b.jsx(`strong`,{children:rr.length}),b.jsx(`span`,{children:`可交互核心实验`})]}),b.jsxs(`div`,{children:[b.jsx(`strong`,{children:`C11`}),b.jsx(`span`,{children:`统一语言标准`})]}),b.jsxs(`div`,{children:[b.jsxs(`strong`,{children:[n,`/`,rr.length]}),b.jsx(`span`,{children:`已完成实验`})]})]})]}),b.jsxs(`div`,{className:`hero-visual`,children:[b.jsxs(`div`,{className:`code-window`,children:[b.jsxs(`div`,{className:`window-bar`,children:[b.jsx(`span`,{}),b.jsx(`span`,{}),b.jsx(`span`,{}),b.jsx(`small`,{children:`partition.c`})]}),b.jsxs(`pre`,{children:[b.jsx(`i`,{children:`01`}),` `,b.jsx(`span`,{className:`kw`,children:`int`}),` Partition(`,b.jsx(`span`,{className:`kw`,children:`int`}),` A[], `,b.jsx(`span`,{className:`kw`,children:`int`}),` low, `,b.jsx(`span`,{className:`kw`,children:`int`}),` high) `,`{`,b.jsx(`br`,{}),b.jsx(`i`,{children:`02`}),`   `,b.jsx(`span`,{className:`kw`,children:`int`}),` pivot = A[low];`,b.jsx(`br`,{}),b.jsxs(`b`,{children:[b.jsx(`i`,{children:`03`}),`   `,b.jsx(`span`,{className:`kw`,children:`while`}),` (low < high) `,`{`]}),b.jsx(`br`,{}),b.jsx(`i`,{children:`04`}),`     `,b.jsx(`span`,{className:`kw`,children:`while`}),` (low < high && A[high] >= pivot)`,b.jsx(`br`,{}),b.jsx(`i`,{children:`05`}),`       --high;`,b.jsx(`br`,{}),b.jsx(`i`,{children:`06`}),`     `,b.jsx(`span`,{className:`kw`,children:`if`}),` (low < high) A[low] = A[high];`,b.jsx(`br`,{}),b.jsx(`i`,{children:`07`}),`     `,b.jsx(`span`,{className:`kw`,children:`while`}),` (low < high && A[low] <= pivot)`,b.jsx(`br`,{}),b.jsx(`i`,{children:`08`}),`       ++low;`,b.jsx(`br`,{}),b.jsx(`i`,{children:`09`}),`     `,b.jsx(`span`,{className:`kw`,children:`if`}),` (low < high) A[high] = A[low];`,b.jsx(`br`,{}),b.jsx(`i`,{children:`10`}),`   `,`}`,b.jsx(`br`,{}),b.jsx(`i`,{children:`11`}),`   A[low] = pivot;`,b.jsx(`br`,{}),b.jsx(`i`,{children:`12`}),`   `,b.jsx(`span`,{className:`kw`,children:`return`}),` low;`,b.jsx(`br`,{}),b.jsx(`i`,{children:`13`}),` `,`}`]})]}),b.jsxs(`div`,{className:`hero-array`,children:[[49,38,65,12,27].map((e,t)=>b.jsxs(`div`,{className:t===3?`hot`:t===0?`pivot`:``,children:[b.jsx(`span`,{children:e}),b.jsxs(`small`,{children:[`[`,t,`]`]})]},e)),b.jsx(`div`,{className:`scan-label`,children:`high 向左扫描`})]}),b.jsxs(`div`,{className:`floating-note`,children:[b.jsx(`span`,{children:`当前步骤`}),b.jsx(`strong`,{children:`找到比 pivot 小的元素`}),b.jsx(`small`,{children:`12 < 49，准备填入左侧空位`})]})]})]}),r&&i&&b.jsx(`section`,{className:`continue-strip`,children:b.jsxs(`a`,{href:`#/lab/${i.id}/${r.step}`,children:[b.jsx(`span`,{children:e[i.id]?`再次复习`:`继续上次`}),b.jsx(`strong`,{children:i.title}),b.jsxs(`small`,{children:[`第 `,r.step,` 步 · `,i.chapter]}),b.jsx(S,{name:`arrow`})]})}),b.jsxs(`section`,{className:`home-section`,children:[b.jsxs(`div`,{className:`section-heading`,children:[b.jsxs(`div`,{children:[b.jsx(`span`,{className:`section-eyebrow`,children:`从这里开始`}),b.jsx(`h2`,{children:`三个实验，建立三种关键直觉`})]}),b.jsxs(`a`,{href:`#/catalog`,children:[`查看完整路线 `,b.jsx(S,{name:`arrow`})]})]}),b.jsx(`div`,{className:`lab-cards`,children:t.map(t=>b.jsxs(`a`,{className:`lab-card`,href:`#/lab/${t.id}`,children:[b.jsxs(`div`,{className:`lab-card-top`,children:[b.jsx(`span`,{children:t.index}),e[t.id]&&b.jsxs(`b`,{children:[b.jsx(S,{name:`check`}),` 已完成`]})]}),b.jsxs(`div`,{className:`lab-illustration ${t.id}`,children:[t.id===`quick-sort`&&[40,68,28,82,54].map((e,t)=>b.jsx(`i`,{style:{height:e}},t)),t.id===`linked-list`&&b.jsxs(b.Fragment,{children:[b.jsx(`i`,{children:`HEAD`}),b.jsx(`b`,{children:`→`}),b.jsx(`i`,{children:`12`}),b.jsx(`b`,{children:`→`}),b.jsx(`i`,{children:`28`})]}),t.id===`tree-traversal`&&b.jsx(S,{name:`tree`,size:72})]}),b.jsx(`span`,{className:`card-tag`,children:t.tag}),b.jsx(`h3`,{children:t.title}),b.jsx(`p`,{children:t.subtitle}),b.jsxs(`div`,{className:`card-footer`,children:[b.jsx(`span`,{children:t.duration}),b.jsxs(`strong`,{children:[`开始实验 `,b.jsx(S,{name:`chevron`})]})]})]},t.id))})]}),b.jsxs(`section`,{className:`method-section`,children:[b.jsx(`div`,{className:`method-number`,children:`04`}),b.jsxs(`div`,{className:`method-copy`,children:[b.jsx(`span`,{className:`section-eyebrow`,children:`不是动画播放器`}),b.jsx(`h2`,{children:`一条时间线，四种视角。`}),b.jsx(`p`,{children:`算法的每个语义步骤都生成完整快照。代码行、图形状态、变量与解释来自同一个事实源，因此可以稳定前进、后退和切换视图。`})]}),b.jsx(`div`,{className:`method-grid`,children:[[`01`,`C 代码`,`当前执行行精确高亮`],[`02`,`结构视图`,`节点、数组和指针变化`],[`03`,`运行状态`,`变量与递归调用栈`],[`04`,`408 考点`,`步骤回到考试结论`]].map(([e,t,n])=>b.jsxs(`div`,{children:[b.jsx(`span`,{children:e}),b.jsx(`strong`,{children:t}),b.jsx(`p`,{children:n})]},e))})]})]})}function go(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(typeof r.result==`string`?r.result:``),r.onerror=()=>n(r.error??Error(`文件读取失败`)),r.readAsText(e)})}function _o({progress:e,onExport:t,onImport:n,onReset:r}){let i=rr.filter(t=>e[t.id]).length,[a,o]=v.useState(``);return b.jsxs(`main`,{className:`catalog-page`,children:[b.jsxs(`div`,{className:`page-intro`,children:[b.jsxs(`div`,{className:`eyebrow`,children:[b.jsx(`span`,{}),`代码可视化实验室`]}),b.jsxs(`h1`,{id:`catalog-title`,children:[`选择一个实验，`,b.jsx(`br`,{}),`沿着代码看运行。`]}),b.jsx(`p`,{children:`这里只列出已经实现、可以实际运行的代码可视化，并按数据结构与算法主题归类。`}),b.jsx(`a`,{className:`secondary-button catalog-performance-link`,href:`#/sorting-performance`,children:`打开排序性能比较`})]}),b.jsxs(`div`,{className:`catalog-layout`,children:[b.jsx(`div`,{className:`catalog-list`,children:ir.map((t,n)=>b.jsxs(`section`,{className:`catalog-chapter`,id:`catalog-chapter-${n}`,children:[b.jsxs(`header`,{className:`catalog-chapter-heading`,children:[b.jsxs(`div`,{children:[b.jsxs(`span`,{children:[`主题 `,String(n+1).padStart(2,`0`)]}),b.jsx(`h2`,{children:t.label})]}),b.jsxs(`small`,{children:[t.labs.length,` 个可视化实验`]})]}),t.labs.map((t,n)=>{let r=b.jsxs(b.Fragment,{children:[b.jsx(`span`,{className:`catalog-index`,children:String(n+1).padStart(2,`0`)}),b.jsxs(`div`,{children:[b.jsxs(`small`,{children:[t.difficulty,` · `,t.duration]}),b.jsx(`h2`,{children:t.title}),b.jsx(`p`,{children:t.subtitle})]}),b.jsx(`div`,{className:`catalog-tags`,children:t.concepts.slice(0,3).map(e=>b.jsx(`span`,{children:e},e))}),b.jsx(`div`,{className:`status${e[t.id]?` done`:``}`,children:e[t.id]?`已完成`:`进入实验`}),b.jsx(S,{name:`chevron`})]});return b.jsx(`a`,{href:`#/lab/${t.id}`,className:`catalog-row`,id:`catalog-lab-${t.id}`,children:r},t.id)})]},t.label))}),b.jsxs(`aside`,{children:[b.jsx(`span`,{children:`学习进度`}),b.jsxs(`strong`,{children:[i,` / `,rr.length]}),b.jsx(`div`,{className:`progress-track`,children:b.jsx(`i`,{style:{width:`${i/rr.length*100}%`}})}),b.jsx(`small`,{children:`完成实验与即时练习后记录进度`}),b.jsxs(`div`,{className:`data-tools`,children:[b.jsx(`span`,{children:`学习数据`}),b.jsx(`p`,{children:`进度只保存在本机，换机前建议导出备份。`}),b.jsxs(`div`,{className:`data-tool-actions`,children:[b.jsx(`button`,{type:`button`,onClick:t,children:`导出`}),b.jsxs(`label`,{className:`data-import`,children:[`导入`,b.jsx(`input`,{type:`file`,accept:`application/json,.json`,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){if(t.size>1048576)o(`文件过大，备份文件应小于 1 MB。`);else try{o(n(await go(t)))}catch{o(`读取文件失败，请重试。`)}}}})]}),b.jsx(`button`,{type:`button`,onClick:()=>{window.confirm(`确定要清除所有学习进度和上次位置吗？此操作不可撤销。`)&&r()},children:`重置`})]}),a&&b.jsx(`p`,{className:`data-import-message`,role:`status`,children:a})]})]})]})]})}function es({labId:e,runtime:t,initialStep:n,initialSection:r,onComplete:i}){let a=ar(e),o=ir.findIndex(e=>e.label===a.chapter),s=function(e){return fr[e]}(e),c=v.useRef(n??1),[l,u]=v.useState(`structure`),[d,f]=v.useState(`study`),[p,m]=v.useState(()=>({...t.defaults})),[h,g]=v.useState(()=>({...t.defaults})),[_,y]=v.useState(``),[x,re]=v.useState(0),[w,ae]=v.useState(()=>Math.max(0,(n??1)-1)),[T,E]=v.useState(!1),[oe,se]=v.useState(900),[ce]=v.useState(ta),le=v.useRef(null),D=v.useRef(null),ue=`listOperation.traversal.treeTask.sequentialOperation.stackOperation.stackTask.queueOperation.queueMode.dequeOperation.dequeTask.kmpMode.hashOperation.graphMode.sortMode.complexityMode.expressionMode.matrixMode.unionFindMode.multiwayVariant.multiwayOperation.graphStorageMode.graphOperation.mstMode.mstScenario.floydScenario.dagMode.dagScenario.searchMode.searchTreeVariant.searchTreeOperation.linkedFamilyVariant.linkedFamilyOperation.threadedTreeMode`.split(`.`),O=e=>m(t=>{let n={...t,...e};return Object.keys(e).some(e=>ue.includes(e))&&g(n),n}),de=v.useMemo(()=>{try{return t.generate(h)}catch(e){return{steps:[{id:`input-error`,lineIds:[],action:`input-error`,title:`等待有效输入`,description:`请修正左侧实验参数，然后重新生成执行轨迹。`,variables:{},visualState:{kind:`array`,values:[],active:[],comparing:[],sorted:[]}}],code:[],error:e instanceof Error?e.message:`输入无效`}}},[t,h,x]),k=v.useMemo(()=>ei(de.steps),[de.steps]),A=k[w]??k[0],fe=w>0?k[w-1]:void 0;v.useEffect(()=>{let e=Math.max(k.length-1,0),t=Math.max(0,Math.min(c.current-1,e));ae(t),c.current=1,E(!1),y(de.error??``)},[de,x,e,k.length]),v.useEffect(()=>{k.length&&ha({labId:e,step:Math.min(w+1,k.length),at:new Date().toISOString()})},[e,w,k.length]),v.useEffect(()=>{if(!T||!k.length)return;if(w>=k.length-1){E(!1);return}let e=window.setTimeout(()=>ae(e=>Math.min(e+1,k.length-1)),oe);return()=>window.clearTimeout(e)},[T,w,oe,k.length]);let pe=()=>{ae(0),E(!1),y(de.error??``),g({...p}),re(e=>e+1)},me=(e,t,n)=>{let r=Math.min(Math.max(t,480),n-270),i=Math.max(270,n-r);return e.style.setProperty(`--visual-track`,`${r}fr`),e.style.setProperty(`--code-track`,`${i}fr`),{visualWidth:r,codeWidth:i}},he=e=>{if(window.matchMedia(`(max-width: 1180px)`).matches)return;let t=le.current,n=t?.querySelector(`.visual-column`),r=t?.querySelector(`.lab-sidebar`),i=e.currentTarget;if(!t||!n||!r)return;let a=Number.parseFloat(getComputedStyle(t).columnGap)||12,o=t.clientWidth-r.getBoundingClientRect().width-i.getBoundingClientRect().width-a*3;D.current={pointerX:e.clientX,visualWidth:n.getBoundingClientRect().width,budget:o},i.setPointerCapture(e.pointerId),i.setAttribute(`aria-grabbed`,`true`)},ge=e=>{let t=D.current,n=le.current;if(!t||!n)return;let{visualWidth:r}=me(n,t.visualWidth+e.clientX-t.pointerX,t.budget);e.currentTarget.setAttribute(`aria-valuenow`,String(Math.round(r/t.budget*100)))},_e=e=>{D.current=null,e.currentTarget.setAttribute(`aria-grabbed`,`false`)};return A?b.jsxs(`main`,{className:`lab-page`,children:[b.jsxs(`div`,{className:`lab-breadcrumb`,children:[b.jsx(`a`,{href:`#/catalog`,children:`实验目录`}),b.jsx(`span`,{children:`/`}),b.jsx(`a`,{href:o>=0?`#/catalog/chapter/${o}`:`#/catalog`,children:a.chapter}),b.jsx(`span`,{children:`/`}),b.jsx(`a`,{className:`breadcrumb-current`,"aria-label":`在实验目录中定位：${a.title}`,href:`#/catalog/lab/${e}`,children:a.title}),ce&&b.jsx(`a`,{className:`bank-return-link`,href:`#/bank`,onClick:na,children:`返回题库`})]}),b.jsxs(`div`,{className:`lab-heading`,children:[b.jsxs(`div`,{children:[b.jsx(`span`,{className:`lab-index`,children:a.index}),b.jsxs(`div`,{children:[b.jsx(`small`,{children:a.chapter}),b.jsx(`h1`,{children:a.title}),b.jsx(`p`,{children:a.subtitle})]})]}),b.jsxs(`div`,{className:`mode-switch`,role:`group`,"aria-label":`学习模式`,children:[b.jsx(`button`,{type:`button`,className:d===`study`?`active`:``,"aria-pressed":d===`study`,onClick:()=>f(`study`),children:`学习模式`}),b.jsx(`button`,{type:`button`,className:d===`quiz`?`active`:``,"aria-pressed":d===`quiz`,onClick:()=>f(`quiz`),children:`自测模式`})]})]}),b.jsxs(`div`,{className:`lab-workspace`,ref:le,children:[b.jsxs(`div`,{className:`visual-column`,children:[b.jsxs(`section`,{className:`panel visual-panel`,children:[b.jsxs(`header`,{className:`panel-title`,children:[b.jsxs(`div`,{children:[b.jsx(`span`,{className:`live-dot`}),b.jsx(`span`,{children:`执行画布`})]}),b.jsxs(`div`,{className:`view-switch`,role:`group`,"aria-label":`视图模式`,children:[b.jsx(`button`,{type:`button`,className:l===`structure`?`active`:``,"aria-pressed":l===`structure`,onClick:()=>u(`structure`),children:`结构视图`}),b.jsx(`button`,{type:`button`,className:l===`memory`?`active`:``,"aria-pressed":l===`memory`,onClick:()=>u(`memory`),children:`内存视图`})]})]}),b.jsxs(`div`,{className:`visual-canvas`,tabIndex:0,"aria-label":`算法可视化画布，可滚动查看完整结构`,style:{"--motion-duration":`${Math.min(680,Math.max(140,oe*.42))}ms`},children:[b.jsxs(`div`,{className:`step-context`,children:[b.jsx(`span`,{children:A.chapter}),b.jsx(`strong`,{children:A.event?pr[A.event.type]:A.action}),A.isKeyStep&&b.jsx(`b`,{children:`关键步`}),b.jsxs(`small`,{children:[A.changedEntities?.length??0,` 个对象变化`]})]},A.id),b.jsx(er,{step:A,previousStep:fe,view:l})]}),b.jsxs(`div`,{className:`step-explanation`,children:[b.jsx(`span`,{children:String(w+1).padStart(2,`0`)}),b.jsxs(`div`,{"aria-live":`polite`,"aria-atomic":`true`,children:[b.jsx(`small`,{children:A.title}),b.jsx(`p`,{children:d===`quiz`&&A.prediction?`先完成下方预测，再核对本步解释。`:A.description})]})]}),d===`quiz`&&A.prediction&&b.jsx(ne,{prompt:A.prediction},A.id)]}),b.jsx(te,{index:w,steps:k,playing:T,speed:oe,onPrev:()=>{E(!1),ae(Math.max(0,w-1))},onNext:()=>{E(!1),ae(Math.min(k.length-1,w+1))},onToggle:()=>E(!T),onReset:()=>{E(!1),ae(0)},onSeek:e=>{E(!1),ae(e)},onSpeed:se})]}),b.jsxs(`aside`,{className:`lab-sidebar`,children:[b.jsxs(`section`,{children:[b.jsxs(`div`,{className:`sidebar-title`,children:[b.jsx(S,{name:`layers`}),`实验设置`]}),t.renderSettings({inputs:p,update:O}),_&&b.jsx(`div`,{className:`input-error`,children:_}),b.jsxs(`button`,{className:`run-button`,onClick:pe,children:[`生成执行轨迹 `,b.jsx(S,{name:`arrow`})]}),b.jsx(v.Suspense,{fallback:null,children:b.jsx(fo,{labId:e,inputs:h})})]}),b.jsxs(`section`,{children:[b.jsxs(`div`,{className:`sidebar-title`,children:[b.jsx(S,{name:`book`}),`本节关键`]}),b.jsx(`div`,{className:`concept-list`,children:a.concepts.map((e,t)=>b.jsxs(`div`,{children:[b.jsxs(`span`,{children:[`0`,t+1]}),e]},e))})]}),b.jsxs(`section`,{className:`exam-card`,children:[b.jsx(`span`,{children:`408 高频考点`}),b.jsx(`p`,{children:a.examPoints[0]})]})]}),b.jsx(`div`,{className:`workspace-resizer`,role:`separator`,"aria-orientation":`vertical`,"aria-label":`调整可视化画布与代码区宽度`,"aria-valuemin":45,"aria-valuemax":78,"aria-valuenow":68,"aria-grabbed":`false`,tabIndex:0,onPointerDown:he,onPointerMove:ge,onPointerUp:_e,onPointerCancel:_e,onKeyDown:e=>{if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;let t=le.current,n=t?.querySelector(`.visual-column`),r=t?.querySelector(`.lab-sidebar`);if(!t||!n||!r)return;e.preventDefault();let i=Number.parseFloat(getComputedStyle(t).columnGap)||12,a=t.clientWidth-r.getBoundingClientRect().width-e.currentTarget.getBoundingClientRect().width-i*3,{visualWidth:o}=me(t,n.getBoundingClientRect().width+(e.key===`ArrowRight`?32:-32),a);e.currentTarget.setAttribute(`aria-valuenow`,String(Math.round(o/a*100)))}}),b.jsxs(`div`,{className:`code-column`,children:[b.jsx(C,{lines:de.code,step:A,fullCode:s.source,fileName:s.fileName}),b.jsx(ee,{step:A})]})]}),b.jsxs(`section`,{className:`knowledge-wrap`,id:`knowledge`,"data-section":r,children:[b.jsxs(`div`,{className:`knowledge-main`,children:[b.jsx(`span`,{className:`section-eyebrow`,children:`实验总结`}),b.jsx(`h2`,{children:`把过程收束成考试结论`}),b.jsx(`div`,{className:`complexity-grid`,children:a.complexity.map(e=>b.jsxs(`div`,{children:[b.jsx(`span`,{children:e.label}),b.jsx(`strong`,{children:e.value})]},e.label))}),b.jsxs(`div`,{className:`exam-points`,children:[b.jsx(`h3`,{children:`必须记住`}),a.examPoints.map(e=>b.jsxs(`p`,{children:[b.jsx(S,{name:`check`}),e]},e))]})]}),b.jsxs(`div`,{className:`pitfall-card`,children:[b.jsx(`span`,{children:`易错警报`}),b.jsx(`h3`,{children:`代码会写，边界也要看清。`}),b.jsx(`ol`,{children:a.pitfalls.map(e=>b.jsx(`li`,{children:e},e))})]})]}),b.jsx(ie,{questions:a.questions,onComplete:()=>i(a.id)})]}):b.jsxs(`main`,{className:`error-page`,children:[b.jsx(`h1`,{children:`无法生成实验`}),b.jsx(`p`,{children:de.error}),b.jsx(`a`,{href:`#/catalog`,children:`返回实验目录`})]})}function ts(){let[e,t]=v.useState(`idle`);return b.jsxs(`main`,{className:`about-page`,children:[b.jsxs(`div`,{className:`page-intro about-intro`,children:[b.jsxs(`div`,{className:`eyebrow`,children:[b.jsx(`span`,{}),`关于`]}),b.jsx(`h1`,{children:`408 数据结构实验室`}),b.jsx(`p`,{children:`面向计算机考研 408 的 C 语言数据结构可视化桌面实验室。每个语义步骤同步展示 C 代码、数据结构、变量、调用栈与考点解释。`}),b.jsxs(`span`,{className:`version-badge`,children:[`v`,ti,` · 2027 冲刺内测`]})]}),b.jsxs(`div`,{className:`about-grid`,children:[b.jsxs(`section`,{className:`about-card`,children:[b.jsx(`h2`,{children:`离线与隐私`}),b.jsx(`p`,{children:`应用完全离线运行，不发起网络请求，也不收集个人信息。`}),b.jsxs(`ul`,{children:[b.jsx(`li`,{children:`学习进度、主题与字号保存在本机 localStorage`}),b.jsx(`li`,{children:`可以在实验目录导出、导入或重置学习数据`}),b.jsx(`li`,{children:`卸载不会主动删除用户数据`})]})]}),b.jsxs(`section`,{className:`about-card`,children:[b.jsx(`h2`,{children:`内测反馈`}),b.jsx(`p`,{children:`内测期间请在微信群反馈，或填写群公告中的问卷；正式反馈渠道会在公测前补充。`}),b.jsxs(`div`,{className:`about-actions`,children:[b.jsx(`button`,{type:`button`,className:`secondary-button`,onClick:async()=>{let e=await ci();t(e?`copied`:`failed`)},children:e===`copied`?`已复制诊断信息`:e===`failed`?`复制失败，可下载日志`:`复制诊断信息`}),b.jsx(`button`,{type:`button`,className:`secondary-button`,onClick:li,children:`下载诊断日志`})]})]}),b.jsxs(`section`,{className:`about-card`,children:[b.jsx(`h2`,{children:`第三方组件`}),b.jsx(`p`,{children:`本项目使用以下开源组件，完整许可文本将在正式发布包的 THIRD-PARTY-NOTICES 中提供。`}),b.jsxs(`ul`,{children:[b.jsx(`li`,{children:`React / React DOM — MIT`}),b.jsx(`li`,{children:`Vite / Vitest — MIT`}),b.jsx(`li`,{children:`Electron — MIT`}),b.jsx(`li`,{children:`Chromium — BSD 3-Clause 等开源许可`})]})]}),b.jsxs(`section`,{className:`about-card`,children:[b.jsx(`h2`,{children:`版本`}),b.jsxs(`p`,{children:[`当前版本 v`,ti,`，2027 冲刺内测。`]}),b.jsx(`p`,{children:`© 2026 408 数据结构实验室`})]})]}),b.jsx(`a`,{className:`secondary-button about-back`,href:`#/catalog`,children:`返回实验目录`})]})}function ns(){return b.jsxs(`footer`,{children:[b.jsxs(`a`,{className:`brand`,href:`#/`,children:[b.jsx(`span`,{className:`brand-mark`,children:`408`}),b.jsxs(`span`,{children:[b.jsx(`strong`,{children:`数据结构实验室`}),b.jsx(`small`,{children:`DATA LAB`})]})]}),b.jsx(`p`,{children:`用可执行的过程，重建数据结构直觉。`}),b.jsxs(`div`,{className:`footer-meta`,children:[b.jsxs(`span`,{children:[rr.length,` 个实验 · C11`]}),b.jsx(`a`,{href:`#/about`,children:`关于`})]})]})}var rs=class extends v.Component{state={error:null,copyState:`idle`};static getDerivedStateFromError(e){return{error:e}}componentDidCatch(e,t){M(`react.error-boundary`,e,{componentStack:t.componentStack})}reload=()=>{window.location.reload()};resetProgress=()=>{fa(),window.location.reload()};copy=async()=>{let e=await ci();this.setState({copyState:e?`copied`:`failed`})};render(){let{error:e,copyState:t}=this.state;return e?b.jsx(`main`,{className:`error-page crash-page`,children:b.jsxs(`section`,{className:`crash-card`,role:`alert`,children:[b.jsx(`span`,{className:`section-eyebrow`,children:`运行异常`}),b.jsx(`h1`,{children:`页面遇到了一点问题`}),b.jsx(`p`,{children:`诊断信息已经记录。你可以先重新加载；如果反复出现，重置学习进度通常能恢复。`}),b.jsx(`pre`,{className:`crash-error`,children:`${e.name}: ${e.message}`}),b.jsxs(`div`,{className:`crash-actions`,children:[b.jsx(`button`,{type:`button`,className:`primary-button`,onClick:this.reload,children:`重新加载`}),b.jsx(`button`,{type:`button`,className:`secondary-button`,onClick:this.resetProgress,children:`重置学习进度并重启`}),b.jsx(`button`,{type:`button`,className:`secondary-button`,onClick:this.copy,children:t===`copied`?`已复制诊断信息`:t===`failed`?`复制失败，可下载日志`:`复制诊断信息`}),b.jsx(`button`,{type:`button`,className:`secondary-button`,onClick:li,children:`下载诊断日志`})]}),b.jsx(`p`,{className:`crash-hint`,children:`重置只清除学习进度，不会清除主题、字号或其他本地设置。`})]})}):this.props.children}};ii||typeof window>`u`||(ii=!0,window.addEventListener(`error`,e=>{M(`window.error`,e.error??e.message,{filename:e.filename,lineno:e.lineno,colno:e.colno})}),window.addEventListener(`unhandledrejection`,e=>{M(`unhandledrejection`,e.reason)})),y.createRoot(document.getElementById(`root`)).render(b.jsx(v.StrictMode,{children:b.jsx(rs,{children:b.jsx(function(){let[e,t]=v.useState(po),[n,r]=v.useState(()=>(sa(ra.theme)===`dark`?`dark`:`light`)==`dark`),[i,a]=v.useState(to),[o,s]=v.useState(da),[c,l]=v.useState(!1),[u,d]=v.useState(null),[f,p]=v.useState(null);v.useEffect(()=>{let e=()=>t(po());return window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},[]),v.useEffect(()=>{if(e.page!==`lab`||!e.labId)return;let t=e.labId,n=!0;return p(null),co(async()=>{let{getLabRuntime:e}=await import(`./registry-DlpMO9wh.js`);return{getLabRuntime:e}},[],import.meta.url).then(({getLabRuntime:e})=>{n&&d({labId:t,runtime:e(t)})}).catch(()=>{n&&p(t)}),()=>{n=!1}},[e.page,e.labId]),v.useEffect(()=>{let t=e.page===`lab`&&e.section===`knowledge`?`knowledge`:e.page===`catalog`?e.catalogLabId?`catalog-lab-${e.catalogLabId}`:e.catalogChapterIndex===void 0?`catalog-title`:`catalog-chapter-${e.catalogChapterIndex}`:null,n=t?document.getElementById(t):null;n?n.scrollIntoView?.({block:`start`,behavior:`auto`}):window.scrollTo({top:0,left:0,behavior:`auto`})},[e.page,e.labId,e.step,e.section,e.catalogChapterIndex,e.catalogLabId]),v.useEffect(()=>{let t=`408 数据结构实验室`;e.page===`lab`?document.title=`${ar(e.labId??`quick-sort`).title} · ${t}`:e.page===`catalog`?document.title=`代码可视化实验 · ${t}`:e.page===`sorting-performance`?document.title=`排序对比 · ${t}`:e.page===`bank`?document.title=`题库 · ${t}`:e.page===`about`?document.title=`关于 · ${t}`:document.title=t},[e.page,e.labId]),v.useEffect(()=>{document.documentElement.dataset.theme=n?`dark`:`light`,function(e){ca(ra.theme,e)}(n?`dark`:`light`)},[n]),v.useEffect(()=>{document.documentElement.dataset.fontSize=i,function(e){ca(ra.fontSizeV2,e)}(i)},[i]),v.useEffect(()=>{N(o)||l(!0)},[o]);let m=e=>{s(t=>t[e]?t:{...t,[e]:!0})},h=()=>{try{let e=_a(o,ma()),t=new Blob([e],{type:`application/json;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`408-lab-progress-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3)}catch{}},g=e=>{let t=eo(e);if(!t)return`文件格式不正确，请选择本应用导出的 JSON 备份。`;let n={};for(let[e,r]of Object.entries(t.progress))r&&nr(e)&&(n[e]=!0);let r=t.last&&nr(t.last.labId)?t.last:null;return s(n),N(n)||l(!0),r?ha(r)||l(!0):ga(),`已导入 ${Object.keys(n).length} 个实验进度。`},_=()=>{fa(),ga(),s({})},y=e.page===`lab`&&e.labId&&u?.labId===e.labId?u.runtime:null,x=e.page===`lab`&&e.labId===f;return b.jsxs(`div`,{className:`app-shell`,children:[b.jsx(`a`,{className:`skip-link`,href:`#main-content`,children:`跳到主要内容`}),c&&b.jsx(`div`,{className:`storage-warning`,role:`status`,children:`本地存储不可用，学习进度可能无法保存。可以继续学习，但建议检查浏览器隐私设置。`}),b.jsx(mo,{page:e.page,dark:n,fontSize:i,onTheme:()=>r(!n),onFontSize:a}),b.jsxs(`div`,{id:`main-content`,className:`app-main`,tabIndex:-1,children:[e.page===`home`&&b.jsx(ho,{progress:o}),e.page===`catalog`&&b.jsx(_o,{progress:o,onExport:h,onImport:g,onReset:_}),e.page===`sorting-performance`&&b.jsx(v.Suspense,{fallback:b.jsx(`main`,{className:`page-loading`,children:`正在加载排序性能数据…`}),children:b.jsx(lo,{})}),e.page===`bank`&&b.jsx(v.Suspense,{fallback:b.jsx(`main`,{className:`page-loading`,children:`正在加载题库…`}),children:b.jsx(uo,{})}),e.page===`about`&&b.jsx(ts,{}),e.page===`lab`&&y&&b.jsx(es,{labId:e.labId??`quick-sort`,runtime:y,initialStep:e.step,initialSection:e.section,onComplete:m},`${e.labId??`quick-sort`}:${e.step??0}`),e.page===`lab`&&!y&&(x?b.jsxs(`main`,{className:`page-loading`,role:`alert`,children:[`实验代码加载失败，请刷新页面重试。`,b.jsx(`a`,{href:`#/catalog`,children:`返回实验目录`})]}):b.jsx(`main`,{className:`page-loading`,role:`status`,"aria-live":`polite`,children:`正在加载实验代码与可视化…`}))]}),b.jsx(ns,{})]})},{})})}));export{ur as a,sr as c,_ as d,u as f,dr as i,or as l,gi as n,lr as o,c as p,_i as r,cr as s,ea as t,ar as u};