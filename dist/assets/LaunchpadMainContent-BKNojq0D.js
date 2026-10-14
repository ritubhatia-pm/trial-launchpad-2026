import{n as e,t}from"./rolldown-runtime-Bh1tDfsg.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=t((e=>{var t=Symbol.for(`react.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.provider`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.iterator;function p(e){return typeof e!=`object`||!e?null:(e=f&&e[f]||e[`@@iterator`],typeof e==`function`?e:null)}var m={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},h=Object.assign,g={};function _(e,t,n){this.props=e,this.context=t,this.refs=g,this.updater=n||m}_.prototype.isReactComponent={},_.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`setState(...): takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},_.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function v(){}v.prototype=_.prototype;function y(e,t,n){this.props=e,this.context=t,this.refs=g,this.updater=n||m}var b=y.prototype=new v;b.constructor=y,h(b,_.prototype),b.isPureReactComponent=!0;var x=Array.isArray,S=Object.prototype.hasOwnProperty,C={current:null},w={key:!0,ref:!0,__self:!0,__source:!0};function T(e,n,r){var i,a={},o=null,s=null;if(n!=null)for(i in n.ref!==void 0&&(s=n.ref),n.key!==void 0&&(o=``+n.key),n)S.call(n,i)&&!w.hasOwnProperty(i)&&(a[i]=n[i]);var c=arguments.length-2;if(c===1)a.children=r;else if(1<c){for(var l=Array(c),u=0;u<c;u++)l[u]=arguments[u+2];a.children=l}if(e&&e.defaultProps)for(i in c=e.defaultProps,c)a[i]===void 0&&(a[i]=c[i]);return{$$typeof:t,type:e,key:o,ref:s,props:a,_owner:C.current}}function ee(e,n){return{$$typeof:t,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function E(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function te(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ne=/\/+/g;function D(e,t){return typeof e==`object`&&e&&e.key!=null?te(``+e.key):t.toString(36)}function re(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0}}if(c)return c=e,o=o(c),e=a===``?`.`+D(c,0):a,x(o)?(i=``,e!=null&&(i=e.replace(ne,`$&/`)+`/`),re(o,r,i,``,function(e){return e})):o!=null&&(E(o)&&(o=ee(o,i+(!o.key||c&&c.key===o.key?``:(``+o.key).replace(ne,`$&/`)+`/`)+e)),r.push(o)),1;if(c=0,a=a===``?`.`:a+`:`,x(e))for(var l=0;l<e.length;l++){s=e[l];var u=a+D(s,l);c+=re(s,r,i,u,o)}else if(u=p(e),typeof u==`function`)for(e=u.call(e),l=0;!(s=e.next()).done;)s=s.value,u=a+D(s,l++),c+=re(s,r,i,u,o);else if(s===`object`)throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`);return c}function ie(e,t,n){if(e==null)return e;var r=[],i=0;return re(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ae(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var O={current:null},oe={transition:null},se={ReactCurrentDispatcher:O,ReactCurrentBatchConfig:oe,ReactCurrentOwner:C};function ce(){throw Error(`act(...) is not supported in production builds of React.`)}e.Children={map:ie,forEach:function(e,t,n){ie(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ie(e,function(){t++}),t},toArray:function(e){return ie(e,function(e){return e})||[]},only:function(e){if(!E(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}},e.Component=_,e.Fragment=r,e.Profiler=a,e.PureComponent=y,e.StrictMode=i,e.Suspense=l,e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=se,e.act=ce,e.cloneElement=function(e,n,r){if(e==null)throw Error(`React.cloneElement(...): The argument must be a React element, but you passed `+e+`.`);var i=h({},e.props),a=e.key,o=e.ref,s=e._owner;if(n!=null){if(n.ref!==void 0&&(o=n.ref,s=C.current),n.key!==void 0&&(a=``+n.key),e.type&&e.type.defaultProps)var c=e.type.defaultProps;for(l in n)S.call(n,l)&&!w.hasOwnProperty(l)&&(i[l]=n[l]===void 0&&c!==void 0?c[l]:n[l])}var l=arguments.length-2;if(l===1)i.children=r;else if(1<l){c=Array(l);for(var u=0;u<l;u++)c[u]=arguments[u+2];i.children=c}return{$$typeof:t,type:e.type,key:a,ref:o,props:i,_owner:s}},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:o,_context:e},e.Consumer=e},e.createElement=T,e.createFactory=function(e){var t=T.bind(null,e);return t.type=e,t},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=E,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ae}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=oe.transition;oe.transition={};try{e()}finally{oe.transition=t}},e.unstable_act=ce,e.useCallback=function(e,t){return O.current.useCallback(e,t)},e.useContext=function(e){return O.current.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e){return O.current.useDeferredValue(e)},e.useEffect=function(e,t){return O.current.useEffect(e,t)},e.useId=function(){return O.current.useId()},e.useImperativeHandle=function(e,t,n){return O.current.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return O.current.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return O.current.useLayoutEffect(e,t)},e.useMemo=function(e,t){return O.current.useMemo(e,t)},e.useReducer=function(e,t,n){return O.current.useReducer(e,t,n)},e.useRef=function(e){return O.current.useRef(e)},e.useState=function(e){return O.current.useState(e)},e.useSyncExternalStore=function(e,t,n){return O.current.useSyncExternalStore(e,t,n)},e.useTransition=function(){return O.current.useTransition()},e.version=`18.3.1`})),r=t(((e,t)=>{t.exports=n()})),i=t((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=typeof setTimeout==`function`?setTimeout:null,_=typeof clearTimeout==`function`?clearTimeout:null,v=typeof setImmediate<`u`?setImmediate:null;typeof navigator<`u`&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function b(e){if(h=!1,y(e),!m)if(n(c)!==null)m=!0,ie(x);else{var t=n(l);t!==null&&ae(b,t.startTime-e)}}function x(t,i){m=!1,h&&(h=!1,_(w),w=-1),p=!0;var a=f;try{for(y(i),d=n(c);d!==null&&(!(d.expirationTime>i)||t&&!E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=i);i=e.unstable_now(),typeof s==`function`?d.callback=s:d===n(c)&&r(c),y(i)}else r(c);d=n(c)}if(d!==null)var u=!0;else{var g=n(l);g!==null&&ae(b,g.startTime-i),u=!1}return u}finally{d=null,f=a,p=!1}}var S=!1,C=null,w=-1,T=5,ee=-1;function E(){return!(e.unstable_now()-ee<T)}function te(){if(C!==null){var t=e.unstable_now();ee=t;var n=!0;try{n=C(!0,t)}finally{n?ne():(S=!1,C=null)}}else S=!1}var ne;if(typeof v==`function`)ne=function(){v(te)};else if(typeof MessageChannel<`u`){var D=new MessageChannel,re=D.port2;D.port1.onmessage=te,ne=function(){re.postMessage(null)}}else ne=function(){g(te,0)};function ie(e){C=e,S||(S=!0,ne())}function ae(t,n){w=g(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_continueExecution=function(){m||p||(m=!0,ie(x))},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):T=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(_(w),w=-1):h=!0,ae(b,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ie(x))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),a=t(((e,t)=>{t.exports=i()})),o=t((e=>{var t=r(),n=a();function i(e){for(var t=`https://reactjs.org/docs/error-decoder.html?invariant=`+e,n=1;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n]);return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}var o=new Set,s={};function c(e,t){l(e,t),l(e+`Capture`,t)}function l(e,t){for(s[e]=t,e=0;e<t.length;e++)o.add(t[e])}var u=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),d=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},m={};function h(e){return d.call(m,e)?!0:d.call(p,e)?!1:f.test(e)?m[e]=!0:(p[e]=!0,!1)}function g(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case`function`:case`symbol`:return!0;case`boolean`:return r?!1:n===null?(e=e.toLowerCase().slice(0,5),e!==`data-`&&e!==`aria-`):!n.acceptsBooleans;default:return!1}}function _(e,t,n,r){if(t==null||g(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return!1===t;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function v(e,t,n,r,i,a,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var y={};`children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`.split(` `).forEach(function(e){y[e]=new v(e,0,!1,e,null,!1,!1)}),[[`acceptCharset`,`accept-charset`],[`className`,`class`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`]].forEach(function(e){var t=e[0];y[t]=new v(t,1,!1,e[1],null,!1,!1)}),[`contentEditable`,`draggable`,`spellCheck`,`value`].forEach(function(e){y[e]=new v(e,2,!1,e.toLowerCase(),null,!1,!1)}),[`autoReverse`,`externalResourcesRequired`,`focusable`,`preserveAlpha`].forEach(function(e){y[e]=new v(e,2,!1,e,null,!1,!1)}),`allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`.split(` `).forEach(function(e){y[e]=new v(e,3,!1,e.toLowerCase(),null,!1,!1)}),[`checked`,`multiple`,`muted`,`selected`].forEach(function(e){y[e]=new v(e,3,!0,e,null,!1,!1)}),[`capture`,`download`].forEach(function(e){y[e]=new v(e,4,!1,e,null,!1,!1)}),[`cols`,`rows`,`size`,`span`].forEach(function(e){y[e]=new v(e,6,!1,e,null,!1,!1)}),[`rowSpan`,`start`].forEach(function(e){y[e]=new v(e,5,!1,e.toLowerCase(),null,!1,!1)});var b=/[\-:]([a-z])/g;function x(e){return e[1].toUpperCase()}`accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`.split(` `).forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,null,!1,!1)}),`xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`.split(` `).forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,`http://www.w3.org/1999/xlink`,!1,!1)}),[`xml:base`,`xml:lang`,`xml:space`].forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,`http://www.w3.org/XML/1998/namespace`,!1,!1)}),[`tabIndex`,`crossOrigin`].forEach(function(e){y[e]=new v(e,1,!1,e.toLowerCase(),null,!1,!1)}),y.xlinkHref=new v(`xlinkHref`,1,!1,`xlink:href`,`http://www.w3.org/1999/xlink`,!0,!1),[`src`,`href`,`action`,`formAction`].forEach(function(e){y[e]=new v(e,1,!1,e.toLowerCase(),null,!0,!0)});function S(e,t,n,r){var i=y.hasOwnProperty(t)?y[t]:null;(i===null?r||!(2<t.length)||t[0]!==`o`&&t[0]!==`O`||t[1]!==`n`&&t[1]!==`N`:i.type!==0)&&(_(t,n,i,r)&&(n=null),r||i===null?h(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,``+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type!==3&&``:n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&!0===n?``:``+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var C=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,w=Symbol.for(`react.element`),T=Symbol.for(`react.portal`),ee=Symbol.for(`react.fragment`),E=Symbol.for(`react.strict_mode`),te=Symbol.for(`react.profiler`),ne=Symbol.for(`react.provider`),D=Symbol.for(`react.context`),re=Symbol.for(`react.forward_ref`),ie=Symbol.for(`react.suspense`),ae=Symbol.for(`react.suspense_list`),O=Symbol.for(`react.memo`),oe=Symbol.for(`react.lazy`),se=Symbol.for(`react.offscreen`),ce=Symbol.iterator;function k(e){return typeof e!=`object`||!e?null:(e=ce&&e[ce]||e[`@@iterator`],typeof e==`function`?e:null)}var A=Object.assign,le;function ue(e){if(le===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);le=t&&t[1]||``}return`
`+le+e}var de=!1;function fe(e,t){if(!e||de)return``;de=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(t,[])}catch(e){var r=e}Reflect.construct(e,[],t)}else{try{t.call()}catch(e){r=e}e.call(t.prototype)}else{try{throw Error()}catch(e){r=e}e()}}catch(t){if(t&&r&&typeof t.stack==`string`){for(var i=t.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(o!==1||s!==1)do if(o--,s--,0>s||i[o]!==a[s]){var c=`
`+i[o].replace(` at new `,` at `);return e.displayName&&c.includes(`<anonymous>`)&&(c=c.replace(`<anonymous>`,e.displayName)),c}while(1<=o&&0<=s);break}}}finally{de=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:``)?ue(e):``}function pe(e){switch(e.tag){case 5:return ue(e.type);case 16:return ue(`Lazy`);case 13:return ue(`Suspense`);case 19:return ue(`SuspenseList`);case 0:case 2:case 15:return e=fe(e.type,!1),e;case 11:return e=fe(e.type.render,!1),e;case 1:return e=fe(e.type,!0),e;default:return``}}function me(e){if(e==null)return null;if(typeof e==`function`)return e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ee:return`Fragment`;case T:return`Portal`;case te:return`Profiler`;case E:return`StrictMode`;case ie:return`Suspense`;case ae:return`SuspenseList`}if(typeof e==`object`)switch(e.$$typeof){case D:return(e.displayName||`Context`)+`.Consumer`;case ne:return(e._context.displayName||`Context`)+`.Provider`;case re:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case O:return t=e.displayName||null,t===null?me(e.type)||`Memo`:t;case oe:t=e._payload,e=e._init;try{return me(e(t))}catch{}}return null}function he(e){var t=e.type;switch(e.tag){case 24:return`Cache`;case 9:return(t.displayName||`Context`)+`.Consumer`;case 10:return(t._context.displayName||`Context`)+`.Provider`;case 18:return`DehydratedFragment`;case 11:return e=t.render,e=e.displayName||e.name||``,t.displayName||(e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case 7:return`Fragment`;case 5:return t;case 4:return`Portal`;case 3:return`Root`;case 6:return`Text`;case 16:return me(t);case 8:return t===E?`StrictMode`:`Mode`;case 22:return`Offscreen`;case 12:return`Profiler`;case 21:return`Scope`;case 13:return`Suspense`;case 19:return`SuspenseList`;case 25:return`TracingMarker`;case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t==`function`)return t.displayName||t.name||null;if(typeof t==`string`)return t}return null}function ge(e){switch(typeof e){case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function _e(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ve(e){var t=_e(e)?`checked`:`value`,n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=``+e[t];if(!e.hasOwnProperty(t)&&n!==void 0&&typeof n.get==`function`&&typeof n.set==`function`){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){r=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ye(e){e._valueTracker||=ve(e)}function be(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=_e(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function xe(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Se(e,t){var n=t.checked;return A({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Ce(e,t){var n=t.defaultValue==null?``:t.defaultValue,r=t.checked==null?t.defaultChecked:t.checked;n=ge(t.value==null?n:t.value),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type===`checkbox`||t.type===`radio`?t.checked!=null:t.value!=null}}function we(e,t){t=t.checked,t!=null&&S(e,`checked`,t,!1)}function Te(e,t){we(e,t);var n=ge(t.value),r=t.type;if(n!=null)r===`number`?(n===0&&e.value===``||e.value!=n)&&(e.value=``+n):e.value!==``+n&&(e.value=``+n);else if(r===`submit`||r===`reset`){e.removeAttribute(`value`);return}t.hasOwnProperty(`value`)?De(e,t.type,n):t.hasOwnProperty(`defaultValue`)&&De(e,t.type,ge(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ee(e,t,n){if(t.hasOwnProperty(`value`)||t.hasOwnProperty(`defaultValue`)){var r=t.type;if(!(r!==`submit`&&r!==`reset`||t.value!==void 0&&t.value!==null))return;t=``+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==``&&(e.name=``),e.defaultChecked=!!e._wrapperState.initialChecked,n!==``&&(e.name=n)}function De(e,t,n){(t!==`number`||xe(e.ownerDocument)!==e)&&(n==null?e.defaultValue=``+e._wrapperState.initialValue:e.defaultValue!==``+n&&(e.defaultValue=``+n))}var Oe=Array.isArray;function ke(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ge(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Ae(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(i(91));return A({},t,{value:void 0,defaultValue:void 0,children:``+e._wrapperState.initialValue})}function je(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(i(92));if(Oe(n)){if(1<n.length)throw Error(i(93));n=n[0]}t=n}t??=``,n=t}e._wrapperState={initialValue:ge(n)}}function Me(e,t){var n=ge(t.value),r=ge(t.defaultValue);n!=null&&(n=``+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=``+r)}function Ne(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==``&&t!==null&&(e.value=t)}function Pe(e){switch(e){case`svg`:return`http://www.w3.org/2000/svg`;case`math`:return`http://www.w3.org/1998/Math/MathML`;default:return`http://www.w3.org/1999/xhtml`}}function Fe(e,t){return e==null||e===`http://www.w3.org/1999/xhtml`?Pe(t):e===`http://www.w3.org/2000/svg`&&t===`foreignObject`?`http://www.w3.org/1999/xhtml`:e}var Ie,Le=function(e){return typeof MSApp<`u`&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!==`http://www.w3.org/2000/svg`||`innerHTML`in e)e.innerHTML=t;else{for(Ie||=document.createElement(`div`),Ie.innerHTML=`<svg>`+t.valueOf().toString()+`</svg>`,t=Ie.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function j(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Re={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=[`Webkit`,`ms`,`Moz`,`O`];Object.keys(Re).forEach(function(e){ze.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Re[t]=Re[e]})});function Be(e,t,n){return t==null||typeof t==`boolean`||t===``?``:n||typeof t!=`number`||t===0||Re.hasOwnProperty(e)&&Re[e]?(``+t).trim():t+`px`}function Ve(e,t){for(var n in e=e.style,t)if(t.hasOwnProperty(n)){var r=n.indexOf(`--`)===0,i=Be(n,t[n],r);n===`float`&&(n=`cssFloat`),r?e.setProperty(n,i):e[n]=i}}var He=A({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ue(e,t){if(t){if(He[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(i(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(i(60));if(typeof t.dangerouslySetInnerHTML!=`object`||!(`__html`in t.dangerouslySetInnerHTML))throw Error(i(61))}if(t.style!=null&&typeof t.style!=`object`)throw Error(i(62))}}function We(e,t){if(e.indexOf(`-`)===-1)return typeof t.is==`string`;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Ge=null;function Ke(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var qe=null,Je=null,Ye=null;function Xe(e){if(e=Ki(e)){if(typeof qe!=`function`)throw Error(i(280));var t=e.stateNode;t&&(t=Ji(t),qe(e.stateNode,e.type,t))}}function Ze(e){Je?Ye?Ye.push(e):Ye=[e]:Je=e}function Qe(){if(Je){var e=Je,t=Ye;if(Ye=Je=null,Xe(e),t)for(e=0;e<t.length;e++)Xe(t[e])}}function $e(e,t){return e(t)}function et(){}var tt=!1;function nt(e,t,n){if(tt)return e(t,n);tt=!0;try{return $e(e,t,n)}finally{tt=!1,(Je!==null||Ye!==null)&&(et(),Qe())}}function rt(e,t){var n=e.stateNode;if(n===null)return null;var r=Ji(n);if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var it=!1;if(u)try{var at={};Object.defineProperty(at,"passive",{get:function(){it=!0}}),window.addEventListener(`test`,at,at),window.removeEventListener(`test`,at,at)}catch{it=!1}function ot(e,t,n,r,i,a,o,s,c){var l=Array.prototype.slice.call(arguments,3);try{t.apply(n,l)}catch(e){this.onError(e)}}var st=!1,ct=null,lt=!1,ut=null,dt={onError:function(e){st=!0,ct=e}};function ft(e,t,n,r,i,a,o,s,c){st=!1,ct=null,ot.apply(dt,arguments)}function pt(e,t,n,r,a,o,s,c,l){if(ft.apply(this,arguments),st){if(st){var u=ct;st=!1,ct=null}else throw Error(i(198));lt||(lt=!0,ut=u)}}function mt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ht(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function gt(e){if(mt(e)!==e)throw Error(i(188))}function _t(e){var t=e.alternate;if(!t){if(t=mt(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return gt(a),e;if(o===r)return gt(a),t;o=o.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=o;else{for(var s=!1,c=a.child;c;){if(c===n){s=!0,n=a,r=o;break}if(c===r){s=!0,r=a,n=o;break}c=c.sibling}if(!s){for(c=o.child;c;){if(c===n){s=!0,n=o,r=a;break}if(c===r){s=!0,r=o,n=a;break}c=c.sibling}if(!s)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function vt(e){return e=_t(e),e===null?null:yt(e)}function yt(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=yt(e);if(t!==null)return t;e=e.sibling}return null}var bt=n.unstable_scheduleCallback,xt=n.unstable_cancelCallback,St=n.unstable_shouldYield,Ct=n.unstable_requestPaint,wt=n.unstable_now,Tt=n.unstable_getCurrentPriorityLevel,Et=n.unstable_ImmediatePriority,Dt=n.unstable_UserBlockingPriority,Ot=n.unstable_NormalPriority,kt=n.unstable_LowPriority,At=n.unstable_IdlePriority,jt=null,Mt=null;function Nt(e){if(Mt&&typeof Mt.onCommitFiberRoot==`function`)try{Mt.onCommitFiberRoot(jt,e,void 0,(e.current.flags&128)==128)}catch{}}var Pt=Math.clz32?Math.clz32:Lt,Ft=Math.log,It=Math.LN2;function Lt(e){return e>>>=0,e===0?32:31-(Ft(e)/It|0)|0}var Rt=64,zt=4194304;function Bt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Vt(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=n&268435455;if(o!==0){var s=o&~i;s===0?(a&=o,a!==0&&(r=Bt(a))):r=Bt(s)}else o=n&~i,o===0?a!==0&&(r=Bt(a)):r=Bt(o);if(r===0)return 0;if(t!==0&&t!==r&&(t&i)===0&&(i=r&-r,a=t&-t,i>=a||i===16&&a&4194240))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Pt(t),i=1<<n,r|=e[n],t&=~i;return r}function Ht(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ut(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-Pt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Ht(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}}function Wt(e){return e=e.pendingLanes&-1073741825,e===0?e&1073741824?1073741824:0:e}function Gt(){var e=Rt;return Rt<<=1,!(Rt&4194240)&&(Rt=64),e}function Kt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function qt(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Pt(t),e[t]=n}function Jt(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-Pt(n),a=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~a}}function Yt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Pt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var M=0;function Xt(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Zt,Qt,$t,en,tn,nn=!1,rn=[],an=null,on=null,sn=null,cn=new Map,ln=new Map,un=[],dn=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(` `);function fn(e,t){switch(e){case`focusin`:case`focusout`:an=null;break;case`dragenter`:case`dragleave`:on=null;break;case`mouseover`:case`mouseout`:sn=null;break;case`pointerover`:case`pointerout`:cn.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:ln.delete(t.pointerId)}}function pn(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ki(t),t!==null&&Qt(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function mn(e,t,n,r,i){switch(t){case`focusin`:return an=pn(an,e,t,n,r,i),!0;case`dragenter`:return on=pn(on,e,t,n,r,i),!0;case`mouseover`:return sn=pn(sn,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return cn.set(a,pn(cn.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,ln.set(a,pn(ln.get(a)||null,e,t,n,r,i)),!0}return!1}function hn(e){var t=Gi(e.target);if(t!==null){var n=mt(t);if(n!==null){if(t=n.tag,t===13){if(t=ht(n),t!==null){e.blockedOn=t,tn(e.priority,function(){$t(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function gn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Dn(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ge=r,n.target.dispatchEvent(r),Ge=null}else return t=Ki(n),t!==null&&Qt(t),e.blockedOn=n,!1;t.shift()}return!0}function _n(e,t,n){gn(e)&&n.delete(t)}function vn(){nn=!1,an!==null&&gn(an)&&(an=null),on!==null&&gn(on)&&(on=null),sn!==null&&gn(sn)&&(sn=null),cn.forEach(_n),ln.forEach(_n)}function yn(e,t){e.blockedOn===t&&(e.blockedOn=null,nn||(nn=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,vn)))}function bn(e){function t(t){return yn(t,e)}if(0<rn.length){yn(rn[0],e);for(var n=1;n<rn.length;n++){var r=rn[n];r.blockedOn===e&&(r.blockedOn=null)}}for(an!==null&&yn(an,e),on!==null&&yn(on,e),sn!==null&&yn(sn,e),cn.forEach(t),ln.forEach(t),n=0;n<un.length;n++)r=un[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<un.length&&(n=un[0],n.blockedOn===null);)hn(n),n.blockedOn===null&&un.shift()}var xn=C.ReactCurrentBatchConfig,Sn=!0;function Cn(e,t,n,r){var i=M,a=xn.transition;xn.transition=null;try{M=1,Tn(e,t,n,r)}finally{M=i,xn.transition=a}}function wn(e,t,n,r){var i=M,a=xn.transition;xn.transition=null;try{M=4,Tn(e,t,n,r)}finally{M=i,xn.transition=a}}function Tn(e,t,n,r){if(Sn){var i=Dn(e,t,n,r);if(i===null)_i(e,t,r,En,n),fn(e,r);else if(mn(i,e,t,n,r))r.stopPropagation();else if(fn(e,r),t&4&&-1<dn.indexOf(e)){for(;i!==null;){var a=Ki(i);if(a!==null&&Zt(a),a=Dn(e,t,n,r),a===null&&_i(e,t,r,En,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else _i(e,t,r,null,n)}}var En=null;function Dn(e,t,n,r){if(En=null,e=Ke(r),e=Gi(e),e!==null)if(t=mt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ht(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return En=e,null}function On(e){switch(e){case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 1;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`toggle`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 4;case`message`:switch(Tt()){case Et:return 1;case Dt:return 4;case Ot:case kt:return 16;case At:return 536870912;default:return 16}default:return 16}}var kn=null,An=null,jn=null;function Mn(){if(jn)return jn;var e,t=An,n=t.length,r,i=`value`in kn?kn.value:kn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return jn=i.slice(e,1<r?1-r:void 0)}function Nn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function N(){return!0}function Pn(){return!1}function Fn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?N:Pn,this.isPropagationStopped=Pn,this}return A(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=N)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=N)},persist:function(){},isPersistent:N}),t}var P={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},In=Fn(P),Ln=A({},P,{view:0,detail:0}),Rn=Fn(Ln),zn,Bn,Vn,Hn=A({},Ln,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$n,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Vn&&(Vn&&e.type===`mousemove`?(zn=e.screenX-Vn.screenX,Bn=e.screenY-Vn.screenY):Bn=zn=0,Vn=e),zn)},movementY:function(e){return`movementY`in e?e.movementY:Bn}}),Un=Fn(Hn),Wn=Fn(A({},Hn,{dataTransfer:0})),Gn=Fn(A({},Ln,{relatedTarget:0})),Kn=Fn(A({},P,{animationName:0,elapsedTime:0,pseudoElement:0})),qn=Fn(A({},P,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Jn=Fn(A({},P,{data:0})),Yn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Xn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Zn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Qn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Zn[e])?!!t[e]:!1}function $n(){return Qn}var er=Fn(A({},Ln,{key:function(e){if(e.key){var t=Yn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Nn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Xn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$n,charCode:function(e){return e.type===`keypress`?Nn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Nn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),tr=Fn(A({},Hn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),nr=Fn(A({},Ln,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$n})),rr=Fn(A({},P,{propertyName:0,elapsedTime:0,pseudoElement:0})),ir=Fn(A({},Hn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ar=[9,13,27,32],or=u&&`CompositionEvent`in window,sr=null;u&&`documentMode`in document&&(sr=document.documentMode);var cr=u&&`TextEvent`in window&&!sr,F=u&&(!or||sr&&8<sr&&11>=sr),lr=` `,ur=!1;function dr(e,t){switch(e){case`keyup`:return ar.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function fr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var pr=!1;function mr(e,t){switch(e){case`compositionend`:return fr(t);case`keypress`:return t.which===32?(ur=!0,lr):null;case`textInput`:return e=t.data,e===lr&&ur?null:e;default:return null}}function hr(e,t){if(pr)return e===`compositionend`||!or&&dr(e,t)?(e=Mn(),jn=An=kn=null,pr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return F&&t.locale!==`ko`?null:t.data;default:return null}}var gr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _r(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!gr[e.type]:t===`textarea`}function vr(e,t,n,r){Ze(r),t=yi(t,`onChange`),0<t.length&&(n=new In(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var yr=null,br=null;function xr(e){di(e,0)}function Sr(e){if(be(qi(e)))return e}function Cr(e,t){if(e===`change`)return t}var wr=!1;if(u){var Tr;if(u){var Er=`oninput`in document;if(!Er){var Dr=document.createElement(`div`);Dr.setAttribute(`oninput`,`return;`),Er=typeof Dr.oninput==`function`}Tr=Er}else Tr=!1;wr=Tr&&(!document.documentMode||9<document.documentMode)}function Or(){yr&&(yr.detachEvent(`onpropertychange`,kr),br=yr=null)}function kr(e){if(e.propertyName===`value`&&Sr(br)){var t=[];vr(t,br,e,Ke(e)),nt(xr,t)}}function Ar(e,t,n){e===`focusin`?(Or(),yr=t,br=n,yr.attachEvent(`onpropertychange`,kr)):e===`focusout`&&Or()}function jr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Sr(br)}function Mr(e,t){if(e===`click`)return Sr(t)}function Nr(e,t){if(e===`input`||e===`change`)return Sr(t)}function Pr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Fr=typeof Object.is==`function`?Object.is:Pr;function Ir(e,t){if(Fr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!d.call(t,i)||!Fr(e[i],t[i]))return!1}return!0}function Lr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Rr(e,t){var n=Lr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Lr(n)}}function zr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?zr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Br(){for(var e=window,t=xe();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=xe(e.document)}return t}function Vr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}function Hr(e){var t=Br(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&zr(n.ownerDocument.documentElement,n)){if(r!==null&&Vr(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),`selectionStart`in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=Rr(n,a);var o=Rr(n,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus==`function`&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ur=u&&`documentMode`in document&&11>=document.documentMode,Wr=null,Gr=null,Kr=null,qr=!1;function Jr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;qr||Wr==null||Wr!==xe(r)||(r=Wr,`selectionStart`in r&&Vr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Kr&&Ir(Kr,r)||(Kr=r,r=yi(Gr,`onSelect`),0<r.length&&(t=new In(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Wr)))}function Yr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Xr={animationend:Yr(`Animation`,`AnimationEnd`),animationiteration:Yr(`Animation`,`AnimationIteration`),animationstart:Yr(`Animation`,`AnimationStart`),transitionend:Yr(`Transition`,`TransitionEnd`)},Zr={},Qr={};u&&(Qr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Xr.animationend.animation,delete Xr.animationiteration.animation,delete Xr.animationstart.animation),`TransitionEvent`in window||delete Xr.transitionend.transition);function I(e){if(Zr[e])return Zr[e];if(!Xr[e])return e;var t=Xr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Qr)return Zr[e]=t[n];return e}var $r=I(`animationend`),ei=I(`animationiteration`),ti=I(`animationstart`),ni=I(`transitionend`),ri=new Map,ii=`abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);function ai(e,t){ri.set(e,t),c(t,[e])}for(var oi=0;oi<ii.length;oi++){var si=ii[oi];ai(si.toLowerCase(),`on`+(si[0].toUpperCase()+si.slice(1)))}ai($r,`onAnimationEnd`),ai(ei,`onAnimationIteration`),ai(ti,`onAnimationStart`),ai(`dblclick`,`onDoubleClick`),ai(`focusin`,`onFocus`),ai(`focusout`,`onBlur`),ai(ni,`onTransitionEnd`),l(`onMouseEnter`,[`mouseout`,`mouseover`]),l(`onMouseLeave`,[`mouseout`,`mouseover`]),l(`onPointerEnter`,[`pointerout`,`pointerover`]),l(`onPointerLeave`,[`pointerout`,`pointerover`]),c(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),c(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),c(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),c(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),c(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),c(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var ci=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),li=new Set(`cancel close invalid load scroll toggle`.split(` `).concat(ci));function ui(e,t,n){var r=e.type||`unknown-event`;e.currentTarget=n,pt(r,t,void 0,e),e.currentTarget=null}function di(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;ui(i,s,l),a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;ui(i,s,l),a=c}}}if(lt)throw e=ut,lt=!1,ut=null,e}function fi(e,t){var n=t[Hi];n===void 0&&(n=t[Hi]=new Set);var r=e+`__bubble`;n.has(r)||(gi(t,e,2,!1),n.add(r))}function pi(e,t,n){var r=0;t&&(r|=4),gi(n,e,r,t)}var mi=`_reactListening`+Math.random().toString(36).slice(2);function hi(e){if(!e[mi]){e[mi]=!0,o.forEach(function(t){t!==`selectionchange`&&(li.has(t)||pi(t,!1,e),pi(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[mi]||(t[mi]=!0,pi(`selectionchange`,!1,t))}}function gi(e,t,n,r){switch(On(t)){case 1:var i=Cn;break;case 4:i=wn;break;default:i=Tn}n=i.bind(null,t,n,e),i=void 0,!it||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function _i(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===i||c.nodeType===8&&c.parentNode===i))return;o=o.return}for(;s!==null;){if(o=Gi(s),o===null)return;if(c=o.tag,c===5||c===6){r=a=o;continue a}s=s.parentNode}}r=r.return}nt(function(){var r=a,i=Ke(n),o=[];a:{var s=ri.get(e);if(s!==void 0){var c=In,l=e;switch(e){case`keypress`:if(Nn(n)===0)break a;case`keydown`:case`keyup`:c=er;break;case`focusin`:l=`focus`,c=Gn;break;case`focusout`:l=`blur`,c=Gn;break;case`beforeblur`:case`afterblur`:c=Gn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Un;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Wn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=nr;break;case $r:case ei:case ti:c=Kn;break;case ni:c=rr;break;case`scroll`:c=Rn;break;case`wheel`:c=ir;break;case`copy`:case`cut`:case`paste`:c=qn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=tr}var u=(t&4)!=0,d=!u&&e===`scroll`,f=u?s===null?null:s+`Capture`:s;u=[];for(var p=r,m;p!==null;){m=p;var h=m.stateNode;if(m.tag===5&&h!==null&&(m=h,f!==null&&(h=rt(p,f),h!=null&&u.push(vi(p,h,m)))),d)break;p=p.return}0<u.length&&(s=new c(s,l,null,n,i),o.push({event:s,listeners:u}))}}if(!(t&7)){a:{if(s=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,s&&n!==Ge&&(l=n.relatedTarget||n.fromElement)&&(Gi(l)||l[Vi]))break a;if((c||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Gi(l):null,l!==null&&(d=mt(l),l!==d||l.tag!==5&&l.tag!==6)&&(l=null)):(c=null,l=r),c!==l)){if(u=Un,h=`onMouseLeave`,f=`onMouseEnter`,p=`mouse`,(e===`pointerout`||e===`pointerover`)&&(u=tr,h=`onPointerLeave`,f=`onPointerEnter`,p=`pointer`),d=c==null?s:qi(c),m=l==null?s:qi(l),s=new u(h,p+`leave`,c,n,i),s.target=d,s.relatedTarget=m,h=null,Gi(i)===r&&(u=new u(f,p+`enter`,l,n,i),u.target=m,u.relatedTarget=d,h=u),d=h,c&&l)b:{for(u=c,f=l,p=0,m=u;m;m=bi(m))p++;for(m=0,h=f;h;h=bi(h))m++;for(;0<p-m;)u=bi(u),p--;for(;0<m-p;)f=bi(f),m--;for(;p--;){if(u===f||f!==null&&u===f.alternate)break b;u=bi(u),f=bi(f)}u=null}else u=null;c!==null&&xi(o,s,c,u,!1),l!==null&&d!==null&&xi(o,d,l,u,!0)}}a:{if(s=r?qi(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var g=Cr;else if(_r(s))if(wr)g=Nr;else{g=jr;var _=Ar}else(c=s.nodeName)&&c.toLowerCase()===`input`&&(s.type===`checkbox`||s.type===`radio`)&&(g=Mr);if(g&&=g(e,r)){vr(o,g,n,i);break a}_&&_(e,s,r),e===`focusout`&&(_=s._wrapperState)&&_.controlled&&s.type===`number`&&De(s,`number`,s.value)}switch(_=r?qi(r):window,e){case`focusin`:(_r(_)||_.contentEditable===`true`)&&(Wr=_,Gr=r,Kr=null);break;case`focusout`:Kr=Gr=Wr=null;break;case`mousedown`:qr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:qr=!1,Jr(o,n,i);break;case`selectionchange`:if(Ur)break;case`keydown`:case`keyup`:Jr(o,n,i)}var v;if(or)b:{switch(e){case`compositionstart`:var y=`onCompositionStart`;break b;case`compositionend`:y=`onCompositionEnd`;break b;case`compositionupdate`:y=`onCompositionUpdate`;break b}y=void 0}else pr?dr(e,n)&&(y=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(y=`onCompositionStart`);y&&(F&&n.locale!==`ko`&&(pr||y!==`onCompositionStart`?y===`onCompositionEnd`&&pr&&(v=Mn()):(kn=i,An=`value`in kn?kn.value:kn.textContent,pr=!0)),_=yi(r,y),0<_.length&&(y=new Jn(y,e,null,n,i),o.push({event:y,listeners:_}),v?y.data=v:(v=fr(n),v!==null&&(y.data=v)))),(v=cr?mr(e,n):hr(e,n))&&(r=yi(r,`onBeforeInput`),0<r.length&&(i=new Jn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:i,listeners:r}),i.data=v))}di(o,t)})}function vi(e,t,n){return{instance:e,listener:t,currentTarget:n}}function yi(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=rt(e,n),a!=null&&r.unshift(vi(e,a,i)),a=rt(e,t),a!=null&&r.push(vi(e,a,i))),e=e.return}return r}function bi(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function xi(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(c!==null&&c===r)break;s.tag===5&&l!==null&&(s=l,i?(c=rt(n,a),c!=null&&o.unshift(vi(n,c,s))):i||(c=rt(n,a),c!=null&&o.push(vi(n,c,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Si=/\r\n?/g,Ci=/\u0000|\uFFFD/g;function wi(e){return(typeof e==`string`?e:``+e).replace(Si,`
`).replace(Ci,``)}function Ti(e,t,n){if(t=wi(t),wi(e)!==t&&n)throw Error(i(425))}function Ei(){}var Di=null,Oi=null;function ki(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ai=typeof setTimeout==`function`?setTimeout:void 0,ji=typeof clearTimeout==`function`?clearTimeout:void 0,Mi=typeof Promise==`function`?Promise:void 0,Ni=typeof queueMicrotask==`function`?queueMicrotask:Mi===void 0?Ai:function(e){return Mi.resolve(null).then(e).catch(Pi)};function Pi(e){setTimeout(function(){throw e})}function Fi(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`){if(r===0){e.removeChild(i),bn(t);return}r--}else n!==`$`&&n!==`$?`&&n!==`$!`||r++;n=i}while(n);bn(t)}function Ii(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`)break;if(t===`/$`)return null}}return e}function Li(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`){if(t===0)return e;t--}else n===`/$`&&t++}e=e.previousSibling}return null}var Ri=Math.random().toString(36).slice(2),zi=`__reactFiber$`+Ri,Bi=`__reactProps$`+Ri,Vi=`__reactContainer$`+Ri,Hi=`__reactEvents$`+Ri,Ui=`__reactListeners$`+Ri,Wi=`__reactHandles$`+Ri;function Gi(e){var t=e[zi];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Vi]||n[zi]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Li(e);e!==null;){if(n=e[zi])return n;e=Li(e)}return t}e=n,n=e.parentNode}return null}function Ki(e){return e=e[zi]||e[Vi],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function qi(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(i(33))}function Ji(e){return e[Bi]||null}var Yi=[],Xi=-1;function Zi(e){return{current:e}}function L(e){0>Xi||(e.current=Yi[Xi],Yi[Xi]=null,Xi--)}function R(e,t){Xi++,Yi[Xi]=e.current,e.current=t}var Qi={},$i=Zi(Qi),ea=Zi(!1),ta=Qi;function na(e,t){var n=e.type.contextTypes;if(!n)return Qi;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in n)i[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function ra(e){return e=e.childContextTypes,e!=null}function ia(){L(ea),L($i)}function aa(e,t,n){if($i.current!==Qi)throw Error(i(168));R($i,t),R(ea,n)}function oa(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!=`function`)return n;for(var a in r=r.getChildContext(),r)if(!(a in t))throw Error(i(108,he(e)||`Unknown`,a));return A({},n,r)}function sa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Qi,ta=$i.current,R($i,e),R(ea,ea.current),!0}function ca(e,t,n){var r=e.stateNode;if(!r)throw Error(i(169));n?(e=oa(e,t,ta),r.__reactInternalMemoizedMergedChildContext=e,L(ea),L($i),R($i,e)):L(ea),R(ea,n)}var la=null,ua=!1,da=!1;function fa(e){la===null?la=[e]:la.push(e)}function pa(e){ua=!0,fa(e)}function ma(){if(!da&&la!==null){da=!0;var e=0,t=M;try{var n=la;for(M=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}la=null,ua=!1}catch(t){throw la!==null&&(la=la.slice(e+1)),bt(Et,ma),t}finally{M=t,da=!1}}return null}var ha=[],ga=0,_a=null,va=0,ya=[],ba=0,xa=null,z=1,Sa=``;function Ca(e,t){ha[ga++]=va,ha[ga++]=_a,_a=e,va=t}function wa(e,t,n){ya[ba++]=z,ya[ba++]=Sa,ya[ba++]=xa,xa=e;var r=z;e=Sa;var i=32-Pt(r)-1;r&=~(1<<i),n+=1;var a=32-Pt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,z=1<<32-Pt(t)+i|n<<i|r,Sa=a+e}else z=1<<a|n<<i|r,Sa=e}function Ta(e){e.return!==null&&(Ca(e,1),wa(e,1,0))}function Ea(e){for(;e===_a;)_a=ha[--ga],ha[ga]=null,va=ha[--ga],ha[ga]=null;for(;e===xa;)xa=ya[--ba],ya[ba]=null,Sa=ya[--ba],ya[ba]=null,z=ya[--ba],ya[ba]=null}var Da=null,Oa=null,B=!1,ka=null;function Aa(e,t){var n=Xl(5,null,null,0);n.elementType=`DELETED`,n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ja(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t===null?!1:(e.stateNode=t,Da=e,Oa=Ii(t.firstChild),!0);case 6:return t=e.pendingProps===``||t.nodeType!==3?null:t,t===null?!1:(e.stateNode=t,Da=e,Oa=null,!0);case 13:return t=t.nodeType===8?t:null,t===null?!1:(n=xa===null?null:{id:z,overflow:Sa},e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Xl(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Da=e,Oa=null,!0);default:return!1}}function Ma(e){return(e.mode&1)!=0&&(e.flags&128)==0}function Na(e){if(B){var t=Oa;if(t){var n=t;if(!ja(e,t)){if(Ma(e))throw Error(i(418));t=Ii(n.nextSibling);var r=Da;t&&ja(e,t)?Aa(r,n):(e.flags=e.flags&-4097|2,B=!1,Da=e)}}else{if(Ma(e))throw Error(i(418));e.flags=e.flags&-4097|2,B=!1,Da=e}}}function Pa(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Da=e}function Fa(e){if(e!==Da)return!1;if(!B)return Pa(e),B=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!==`head`&&t!==`body`&&!ki(e.type,e.memoizedProps)),t&&=Oa){if(Ma(e))throw V(),Error(i(418));for(;t;)Aa(e,t),t=Ii(t.nextSibling)}if(Pa(e),e.tag===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));a:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`){if(t===0){Oa=Ii(e.nextSibling);break a}t--}else n!==`$`&&n!==`$!`&&n!==`$?`||t++}e=e.nextSibling}Oa=null}}else Oa=Da?Ii(e.stateNode.nextSibling):null;return!0}function V(){for(var e=Oa;e;)e=Ii(e.nextSibling)}function Ia(){Oa=Da=null,B=!1}function La(e){ka===null?ka=[e]:ka.push(e)}var Ra=C.ReactCurrentBatchConfig;function za(e,t,n){if(e=n.ref,e!==null&&typeof e!=`function`&&typeof e!=`object`){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(i(309));var r=n.stateNode}if(!r)throw Error(i(147,e));var a=r,o=``+e;return t!==null&&t.ref!==null&&typeof t.ref==`function`&&t.ref._stringRef===o?t.ref:(t=function(e){var t=a.refs;e===null?delete t[o]:t[o]=e},t._stringRef=o,t)}if(typeof e!=`string`)throw Error(i(284));if(!n._owner)throw Error(i(290,e))}return e}function Ba(e,t){throw e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e))}function Va(e){var t=e._init;return t(e._payload)}function Ha(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e,t){for(e=new Map;t!==null;)t.key===null?e.set(t.index,t):e.set(t.key,t),t=t.sibling;return e}function a(e,t){return e=$l(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=2,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=2),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=ru(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ee?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===oe&&Va(i)===t.type)?(r=a(t,n.props),r.ref=za(e,t,n),r.return=e,r):(r=eu(n.type,n.key,n.props,null,e.mode,r),r.ref=za(e,t,n),r.return=e,r)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=iu(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=tu(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`)return t=ru(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case w:return n=eu(t.type,t.key,t.props,null,e.mode,n),n.ref=za(e,null,t),n.return=e,n;case T:return t=iu(t,e.mode,n),t.return=e,t;case oe:var r=t._init;return f(e,r(t._payload),n)}if(Oe(t)||k(t))return t=tu(t,e.mode,n,null),t.return=e,t;Ba(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case w:return n.key===i?l(e,t,n,r):null;case T:return n.key===i?u(e,t,n,r):null;case oe:return i=n._init,p(e,t,i(n._payload),r)}if(Oe(n)||k(n))return i===null?d(e,t,n,r,null):null;Ba(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case w:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case T:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case oe:var a=r._init;return m(e,t,n,a(r._payload),i)}if(Oe(r)||k(r))return e=e.get(n)||null,d(t,e,r,i,null);Ba(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),B&&Ca(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return B&&Ca(i,h),l}for(d=r(i,d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),B&&Ca(i,h),l}function g(a,s,c,l){var u=k(c);if(typeof u!=`function`)throw Error(i(150));if(c=u.call(c),c==null)throw Error(i(151));for(var d=u=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),B&&Ca(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return B&&Ca(a,g),u}for(h=r(a,h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),B&&Ca(a,g),u}function _(e,r,i,o){if(typeof i==`object`&&i&&i.type===ee&&i.key===null&&(i=i.props.children),typeof i==`object`&&i){switch(i.$$typeof){case w:a:{for(var c=i.key,l=r;l!==null;){if(l.key===c){if(c=i.type,c===ee){if(l.tag===7){n(e,l.sibling),r=a(l,i.props.children),r.return=e,e=r;break a}}else if(l.elementType===c||typeof c==`object`&&c&&c.$$typeof===oe&&Va(c)===l.type){n(e,l.sibling),r=a(l,i.props),r.ref=za(e,l,i),r.return=e,e=r;break a}n(e,l);break}else t(e,l);l=l.sibling}i.type===ee?(r=tu(i.props.children,e.mode,o,i.key),r.return=e,e=r):(o=eu(i.type,i.key,i.props,null,e.mode,o),o.ref=za(e,r,i),o.return=e,e=o)}return s(e);case T:a:{for(l=i.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===i.containerInfo&&r.stateNode.implementation===i.implementation){n(e,r.sibling),r=a(r,i.children||[]),r.return=e,e=r;break a}else{n(e,r);break}else t(e,r);r=r.sibling}r=iu(i,e.mode,o),r.return=e,e=r}return s(e);case oe:return l=i._init,_(e,r,l(i._payload),o)}if(Oe(i))return h(e,r,i,o);if(k(i))return g(e,r,i,o);Ba(e,i)}return typeof i==`string`&&i!==``||typeof i==`number`?(i=``+i,r!==null&&r.tag===6?(n(e,r.sibling),r=a(r,i),r.return=e,e=r):(n(e,r),r=ru(i,e.mode,o),r.return=e,e=r),s(e)):n(e,r)}return _}var Ua=Ha(!0),Wa=Ha(!1),Ga=Zi(null),Ka=null,qa=null,Ja=null;function Ya(){Ja=qa=Ka=null}function Xa(e){var t=Ga.current;L(Ga),e._currentValue=t}function Za(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Qa(e,t){Ka=e,Ja=qa=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(zs=!0),e.firstContext=null)}function $a(e){var t=e._currentValue;if(Ja!==e)if(e={context:e,memoizedValue:t,next:null},qa===null){if(Ka===null)throw Error(i(308));qa=e,Ka.dependencies={lanes:0,firstContext:e}}else qa=qa.next=e;return t}var eo=null;function to(e){eo===null?eo=[e]:eo.push(e)}function no(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,to(t)):(n.next=i.next,i.next=n),t.interleaved=n,ro(e,r)}function ro(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var io=!1;function ao(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function oo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function so(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function co(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,ro(e,n)}return i=r.interleaved,i===null?(t.next=t,to(r)):(t.next=i.next,i.next=t),r.interleaved=t,ro(e,n)}function lo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194240)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Yt(e,n)}}function uo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function fo(e,t,n,r){var i=e.updateQueue;io=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane,p=s.eventTime;if((r&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});a:{var m=e,h=s;switch(f=t,p=n,h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(p,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(p,d,f):m,f==null)break a;d=A({},d,f);break a;case 2:io=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,f=i.effects,f===null?i.effects=[s]:f.push(s))}else p={eventTime:p,lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;f=s,s=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(1);if(u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,t=i.shared.interleaved,t!==null){i=t;do o|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);Qc|=o,e.lanes=o,e.memoizedState=d}}function po(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!=`function`)throw Error(i(191,a));a.call(r)}}}var mo={},ho=Zi(mo),go=Zi(mo),_o=Zi(mo);function vo(e){if(e===mo)throw Error(i(174));return e}function yo(e,t){switch(R(_o,t),R(go,e),R(ho,mo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Fe(null,``);break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Fe(t,e)}L(ho),R(ho,t)}function bo(){L(ho),L(go),L(_o)}function xo(e){vo(_o.current);var t=vo(ho.current),n=Fe(t,e.type);t!==n&&(R(go,e),R(ho,n))}function So(e){go.current===e&&(L(ho),L(go))}var H=Zi(0);function Co(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data===`$?`||n.data===`$!`))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var wo=[];function To(){for(var e=0;e<wo.length;e++)wo[e]._workInProgressVersionPrimary=null;wo.length=0}var Eo=C.ReactCurrentDispatcher,Do=C.ReactCurrentBatchConfig,Oo=0,ko=null,Ao=null,jo=null,Mo=!1,No=!1,Po=0,Fo=0;function Io(){throw Error(i(321))}function Lo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Fr(e[n],t[n]))return!1;return!0}function Ro(e,t,n,r,a,o){if(Oo=o,ko=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Eo.current=e===null||e.memoizedState===null?ys:bs,e=n(r,a),No){o=0;do{if(No=!1,Po=0,25<=o)throw Error(i(301));o+=1,jo=Ao=null,t.updateQueue=null,Eo.current=xs,e=n(r,a)}while(No)}if(Eo.current=vs,t=Ao!==null&&Ao.next!==null,Oo=0,jo=Ao=ko=null,Mo=!1,t)throw Error(i(300));return e}function zo(){var e=Po!==0;return Po=0,e}function Bo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return jo===null?ko.memoizedState=jo=e:jo=jo.next=e,jo}function Vo(){if(Ao===null){var e=ko.alternate;e=e===null?null:e.memoizedState}else e=Ao.next;var t=jo===null?ko.memoizedState:jo.next;if(t!==null)jo=t,Ao=e;else{if(e===null)throw Error(i(310));Ao=e,e={memoizedState:Ao.memoizedState,baseState:Ao.baseState,baseQueue:Ao.baseQueue,queue:Ao.queue,next:null},jo===null?ko.memoizedState=jo=e:jo=jo.next=e}return jo}function Ho(e,t){return typeof t==`function`?t(e):t}function Uo(e){var t=Vo(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=Ao,a=r.baseQueue,o=n.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}r.baseQueue=a=o,n.pending=null}if(a!==null){o=a.next,r=r.baseState;var c=s=null,l=null,u=o;do{var d=u.lane;if((Oo&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(c=l=f,s=r):l=l.next=f,ko.lanes|=d,Qc|=d}u=u.next}while(u!==null&&u!==o);l===null?s=r:l.next=c,Fr(r,t.memoizedState)||(zs=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=l,n.lastRenderedState=r}if(e=n.interleaved,e!==null){a=e;do o=a.lane,ko.lanes|=o,Qc|=o,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Wo(e){var t=Vo(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Fr(o,t.memoizedState)||(zs=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function U(){}function W(e,t){var n=ko,r=Vo(),a=t(),o=!Fr(r.memoizedState,a);if(o&&(r.memoizedState=a,zs=!0),r=r.queue,ns(qo.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||jo!==null&&jo.memoizedState.tag&1){if(n.flags|=2048,Zo(9,Ko.bind(null,n,r,a,t),void 0,null),Jc===null)throw Error(i(349));Oo&30||Go(n,t,a)}return a}function Go(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ko.updateQueue,t===null?(t={lastEffect:null,stores:null},ko.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ko(e,t,n,r){t.value=n,t.getSnapshot=r,Jo(t)&&Yo(e)}function qo(e,t,n){return n(function(){Jo(t)&&Yo(e)})}function Jo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Fr(e,n)}catch{return!0}}function Yo(e){var t=ro(e,1);t!==null&&vl(t,e,1,-1)}function Xo(e){var t=Bo();return typeof e==`function`&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ho,lastRenderedState:e},t.queue=e,e=e.dispatch=ms.bind(null,ko,e),[t.memoizedState,e]}function Zo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ko.updateQueue,t===null?(t={lastEffect:null,stores:null},ko.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Qo(){return Vo().memoizedState}function $o(e,t,n,r){var i=Bo();ko.flags|=e,i.memoizedState=Zo(1|t,n,void 0,r===void 0?null:r)}function es(e,t,n,r){var i=Vo();r=r===void 0?null:r;var a=void 0;if(Ao!==null){var o=Ao.memoizedState;if(a=o.destroy,r!==null&&Lo(r,o.deps)){i.memoizedState=Zo(t,n,a,r);return}}ko.flags|=e,i.memoizedState=Zo(1|t,n,a,r)}function ts(e,t){return $o(8390656,8,e,t)}function ns(e,t){return es(2048,8,e,t)}function rs(e,t){return es(4,2,e,t)}function is(e,t){return es(4,4,e,t)}function as(e,t){if(typeof t==`function`)return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function os(e,t,n){return n=n==null?null:n.concat([e]),es(4,4,as.bind(null,t,e),n)}function ss(){}function cs(e,t){var n=Vo();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Lo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ls(e,t){var n=Vo();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Lo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function us(e,t,n){return Oo&21?(Fr(n,t)||(n=Gt(),ko.lanes|=n,Qc|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,zs=!0),e.memoizedState=n)}function ds(e,t){var n=M;M=n!==0&&4>n?n:4,e(!0);var r=Do.transition;Do.transition={};try{e(!1),t()}finally{M=n,Do.transition=r}}function fs(){return Vo().memoizedState}function ps(e,t,n){var r=_l(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},hs(e))gs(t,n);else if(n=no(e,t,n,r),n!==null){var i=gl();vl(n,e,r,i),_s(n,t,r)}}function ms(e,t,n){var r=_l(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(hs(e))gs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Fr(s,o)){var c=t.interleaved;c===null?(i.next=i,to(t)):(i.next=c.next,c.next=i),t.interleaved=i;return}}catch{}n=no(e,t,i,r),n!==null&&(i=gl(),vl(n,e,r,i),_s(n,t,r))}}function hs(e){var t=e.alternate;return e===ko||t!==null&&t===ko}function gs(e,t){No=Mo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _s(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Yt(e,n)}}var vs={readContext:$a,useCallback:Io,useContext:Io,useEffect:Io,useImperativeHandle:Io,useInsertionEffect:Io,useLayoutEffect:Io,useMemo:Io,useReducer:Io,useRef:Io,useState:Io,useDebugValue:Io,useDeferredValue:Io,useTransition:Io,useMutableSource:Io,useSyncExternalStore:Io,useId:Io,unstable_isNewReconciler:!1},ys={readContext:$a,useCallback:function(e,t){return Bo().memoizedState=[e,t===void 0?null:t],e},useContext:$a,useEffect:ts,useImperativeHandle:function(e,t,n){return n=n==null?null:n.concat([e]),$o(4194308,4,as.bind(null,t,e),n)},useLayoutEffect:function(e,t){return $o(4194308,4,e,t)},useInsertionEffect:function(e,t){return $o(4,2,e,t)},useMemo:function(e,t){var n=Bo();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Bo();return t=n===void 0?t:n(t),r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=ps.bind(null,ko,e),[r.memoizedState,e]},useRef:function(e){var t=Bo();return e={current:e},t.memoizedState=e},useState:Xo,useDebugValue:ss,useDeferredValue:function(e){return Bo().memoizedState=e},useTransition:function(){var e=Xo(!1),t=e[0];return e=ds.bind(null,e[1]),Bo().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ko,a=Bo();if(B){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Jc===null)throw Error(i(349));Oo&30||Go(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ts(qo.bind(null,r,o,e),[e]),r.flags|=2048,Zo(9,Ko.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Bo(),t=Jc.identifierPrefix;if(B){var n=Sa,r=z;n=(r&~(1<<32-Pt(r)-1)).toString(32)+n,t=`:`+t+`R`+n,n=Po++,0<n&&(t+=`H`+n.toString(32)),t+=`:`}else n=Fo++,t=`:`+t+`r`+n.toString(32)+`:`;return e.memoizedState=t},unstable_isNewReconciler:!1},bs={readContext:$a,useCallback:cs,useContext:$a,useEffect:ns,useImperativeHandle:os,useInsertionEffect:rs,useLayoutEffect:is,useMemo:ls,useReducer:Uo,useRef:Qo,useState:function(){return Uo(Ho)},useDebugValue:ss,useDeferredValue:function(e){return us(Vo(),Ao.memoizedState,e)},useTransition:function(){return[Uo(Ho)[0],Vo().memoizedState]},useMutableSource:U,useSyncExternalStore:W,useId:fs,unstable_isNewReconciler:!1},xs={readContext:$a,useCallback:cs,useContext:$a,useEffect:ns,useImperativeHandle:os,useInsertionEffect:rs,useLayoutEffect:is,useMemo:ls,useReducer:Wo,useRef:Qo,useState:function(){return Wo(Ho)},useDebugValue:ss,useDeferredValue:function(e){var t=Vo();return Ao===null?t.memoizedState=e:us(t,Ao.memoizedState,e)},useTransition:function(){return[Wo(Ho)[0],Vo().memoizedState]},useMutableSource:U,useSyncExternalStore:W,useId:fs,unstable_isNewReconciler:!1};function Ss(e,t){if(e&&e.defaultProps){for(var n in t=A({},t),e=e.defaultProps,e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Cs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:A({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ws={isMounted:function(e){return(e=e._reactInternals)?mt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=gl(),i=_l(e),a=so(r,i);a.payload=t,n!=null&&(a.callback=n),t=co(e,a,i),t!==null&&(vl(t,e,i,r),lo(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=gl(),i=_l(e),a=so(r,i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=co(e,a,i),t!==null&&(vl(t,e,i,r),lo(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=gl(),r=_l(e),i=so(n,r);i.tag=2,t!=null&&(i.callback=t),t=co(e,i,r),t!==null&&(vl(t,e,r,n),lo(t,e,r))}};function Ts(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Ir(n,r)||!Ir(i,a):!0}function Es(e,t,n){var r=!1,i=Qi,a=t.contextType;return typeof a==`object`&&a?a=$a(a):(i=ra(t)?ta:$i.current,r=t.contextTypes,a=(r=r!=null)?na(e,i):Qi),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ws,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function Ds(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ws.enqueueReplaceState(t,t.state,null)}function Os(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},ao(e);var a=t.contextType;typeof a==`object`&&a?i.context=$a(a):(a=ra(t)?ta:$i.current,i.context=na(e,a)),i.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a==`function`&&(Cs(e,t,a,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps==`function`||typeof i.getSnapshotBeforeUpdate==`function`||typeof i.UNSAFE_componentWillMount!=`function`&&typeof i.componentWillMount!=`function`||(t=i.state,typeof i.componentWillMount==`function`&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==`function`&&i.UNSAFE_componentWillMount(),t!==i.state&&ws.enqueueReplaceState(i,i.state,null),fo(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount==`function`&&(e.flags|=4194308)}function ks(e,t){try{var n=``,r=t;do n+=pe(r),r=r.return;while(r);var i=n}catch(e){i=`
Error generating stack: `+e.message+`
`+e.stack}return{value:e,source:t,stack:i,digest:null}}function As(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function js(e,t){try{console.error(t.value)}catch(e){setTimeout(function(){throw e})}}var Ms=typeof WeakMap==`function`?WeakMap:Map;function Ns(e,t,n){n=so(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ol||(ol=!0,sl=r),js(e,t)},n}function Ps(e,t,n){n=so(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r==`function`){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){js(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch==`function`&&(n.callback=function(){js(e,t),typeof r!=`function`&&(cl===null?cl=new Set([this]):cl.add(this));var n=t.stack;this.componentDidCatch(t.value,{componentStack:n===null?``:n})}),n}function Fs(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ms;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Ul.bind(null,e,t,n),t.then(e,e))}function Is(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t===null||t.dehydrated!==null),t)return e;e=e.return}while(e!==null);return null}function Ls(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=so(-1,1),t.tag=2,co(n,t,1))),n.lanes|=1),e)}var Rs=C.ReactCurrentOwner,zs=!1;function Bs(e,t,n,r){t.child=e===null?Wa(t,null,n,r):Ua(t,e.child,n,r)}function Vs(e,t,n,r,i){n=n.render;var a=t.ref;return Qa(t,i),r=Ro(e,t,n,r,a,i),n=zo(),e!==null&&!zs?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,sc(e,t,i)):(B&&n&&Ta(t),t.flags|=1,Bs(e,t,r,i),t.child)}function Hs(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Zl(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Us(e,t,a,r,i)):(e=eu(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&i)===0){var o=a.memoizedProps;if(n=n.compare,n=n===null?Ir:n,n(o,r)&&e.ref===t.ref)return sc(e,t,i)}return t.flags|=1,e=$l(a,r),e.ref=t.ref,e.return=t,t.child=e}function Us(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Ir(a,r)&&e.ref===t.ref)if(zs=!1,t.pendingProps=r=a,(e.lanes&i)!==0)e.flags&131072&&(zs=!0);else return t.lanes=e.lanes,sc(e,t,i)}return Ks(e,t,n,r,i)}function Ws(e,t,n){var r=t.pendingProps,i=r.children,a=e===null?null:e.memoizedState;if(r.mode===`hidden`)if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},R(Xc,J),J|=n;else{if(!(n&1073741824))return e=a===null?n:a.baseLanes|n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,R(Xc,J),J|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a===null?n:a.baseLanes,R(Xc,J),J|=r}else a===null?r=n:(r=a.baseLanes|n,t.memoizedState=null),R(Xc,J),J|=r;return Bs(e,t,i,n),t.child}function Gs(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ks(e,t,n,r,i){var a=ra(n)?ta:$i.current;return a=na(t,a),Qa(t,i),n=Ro(e,t,n,r,a,i),r=zo(),e!==null&&!zs?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,sc(e,t,i)):(B&&r&&Ta(t),t.flags|=1,Bs(e,t,n,i),t.child)}function qs(e,t,n,r,i){if(ra(n)){var a=!0;sa(t)}else a=!1;if(Qa(t,i),t.stateNode===null)oc(e,t),Es(t,n,r),Os(t,n,r,i),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var c=o.context,l=n.contextType;typeof l==`object`&&l?l=$a(l):(l=ra(n)?ta:$i.current,l=na(t,l));var u=n.getDerivedStateFromProps,d=typeof u==`function`||typeof o.getSnapshotBeforeUpdate==`function`;d||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==r||c!==l)&&Ds(t,o,r,l),io=!1;var f=t.memoizedState;o.state=f,fo(t,r,o,i),c=t.memoizedState,s!==r||f!==c||ea.current||io?(typeof u==`function`&&(Cs(t,n,u,r),c=t.memoizedState),(s=io||Ts(t,n,s,r,f,c,l))?(d||typeof o.UNSAFE_componentWillMount!=`function`&&typeof o.componentWillMount!=`function`||(typeof o.componentWillMount==`function`&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount==`function`&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount==`function`&&(t.flags|=4194308)):(typeof o.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),o.props=r,o.state=c,o.context=l,r=s):(typeof o.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,oo(e,t),s=t.memoizedProps,l=t.type===t.elementType?s:Ss(t.type,s),o.props=l,d=t.pendingProps,f=o.context,c=n.contextType,typeof c==`object`&&c?c=$a(c):(c=ra(n)?ta:$i.current,c=na(t,c));var p=n.getDerivedStateFromProps;(u=typeof p==`function`||typeof o.getSnapshotBeforeUpdate==`function`)||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==d||f!==c)&&Ds(t,o,r,c),io=!1,f=t.memoizedState,o.state=f,fo(t,r,o,i);var m=t.memoizedState;s!==d||f!==m||ea.current||io?(typeof p==`function`&&(Cs(t,n,p,r),m=t.memoizedState),(l=io||Ts(t,n,l,r,f,m,c)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!=`function`&&typeof o.componentWillUpdate!=`function`||(typeof o.componentWillUpdate==`function`&&o.componentWillUpdate(r,m,c),typeof o.UNSAFE_componentWillUpdate==`function`&&o.UNSAFE_componentWillUpdate(r,m,c)),typeof o.componentDidUpdate==`function`&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=m),o.props=r,o.state=m,o.context=c,r=l):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return Js(e,t,n,r,a,i)}function Js(e,t,n,r,i,a){Gs(e,t);var o=(t.flags&128)!=0;if(!r&&!o)return i&&ca(t,n,!1),sc(e,t,a);r=t.stateNode,Rs.current=t;var s=o&&typeof n.getDerivedStateFromError!=`function`?null:r.render();return t.flags|=1,e!==null&&o?(t.child=Ua(t,e.child,null,a),t.child=Ua(t,null,s,a)):Bs(e,t,s,a),t.memoizedState=r.state,i&&ca(t,n,!0),t.child}function Ys(e){var t=e.stateNode;t.pendingContext?aa(e,t.pendingContext,t.pendingContext!==t.context):t.context&&aa(e,t.context,!1),yo(e,t.containerInfo)}function Xs(e,t,n,r,i){return Ia(),La(i),t.flags|=256,Bs(e,t,n,r),t.child}var Zs={dehydrated:null,treeContext:null,retryLane:0};function Qs(e){return{baseLanes:e,cachePool:null,transitions:null}}function $s(e,t,n){var r=t.pendingProps,i=H.current,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!=0),s?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),R(H,i&1),e===null)return Na(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data===`$!`?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,a?(r=t.mode,a=t.child,o={mode:`hidden`,children:o},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=nu(o,r,0,null),e=tu(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Qs(n),t.memoizedState=Zs,e):ec(t,o));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return nc(e,t,o,r,s,i,n);if(a){a=r.fallback,o=t.mode,i=e.child,s=i.sibling;var c={mode:`hidden`,children:r.children};return!(o&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=$l(i,c),r.subtreeFlags=i.subtreeFlags&14680064),s===null?(a=tu(a,o,n,null),a.flags|=2):a=$l(s,a),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,o=e.child.memoizedState,o=o===null?Qs(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=e.childLanes&~n,t.memoizedState=Zs,r}return a=e.child,e=a.sibling,r=$l(a,{mode:`visible`,children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ec(e,t){return t=nu({mode:`visible`,children:t},e.mode,0,null),t.return=e,e.child=t}function tc(e,t,n,r){return r!==null&&La(r),Ua(t,e.child,null,n),e=ec(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function nc(e,t,n,r,a,o,s){if(n)return t.flags&256?(t.flags&=-257,r=As(Error(i(422))),tc(e,t,s,r)):t.memoizedState===null?(o=r.fallback,a=t.mode,r=nu({mode:`visible`,children:r.children},a,0,null),o=tu(o,a,s,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&Ua(t,e.child,null,s),t.child.memoizedState=Qs(s),t.memoizedState=Zs,o):(t.child=e.child,t.flags|=128,null);if(!(t.mode&1))return tc(e,t,s,null);if(a.data===`$!`){if(r=a.nextSibling&&a.nextSibling.dataset,r)var c=r.dgst;return r=c,o=Error(i(419)),r=As(o,r,void 0),tc(e,t,s,r)}if(c=(s&e.childLanes)!==0,zs||c){if(r=Jc,r!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(r.suspendedLanes|s))===0?a:0,a!==0&&a!==o.retryLane&&(o.retryLane=a,ro(e,a),vl(r,e,a,-1))}return Ml(),r=As(Error(i(421))),tc(e,t,s,r)}return a.data===`$?`?(t.flags|=128,t.child=e.child,t=Gl.bind(null,e),a._reactRetry=t,null):(e=o.treeContext,Oa=Ii(a.nextSibling),Da=t,B=!0,ka=null,e!==null&&(ya[ba++]=z,ya[ba++]=Sa,ya[ba++]=xa,z=e.id,Sa=e.overflow,xa=t),t=ec(t,r.children),t.flags|=4096,t)}function rc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Za(e.return,t,n)}function ic(e,t,n,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=i)}function ac(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(Bs(e,t,r.children,n),r=H.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&rc(e,n,t);else if(e.tag===19)rc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(R(H,r),!(t.mode&1))t.memoizedState=null;else switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Co(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),ic(t,!1,i,n,a);break;case`backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Co(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}ic(t,!0,n,null,a);break;case`together`:ic(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function oc(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function sc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Qc|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=$l(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=$l(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function cc(e,t,n){switch(t.tag){case 3:Ys(t),Ia();break;case 5:xo(t);break;case 1:ra(t.type)&&sa(t);break;case 4:yo(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;R(Ga,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(R(H,H.current&1),e=sc(e,t,n),e===null?null:e.sibling):$s(e,t,n):(R(H,H.current&1),t.flags|=128,null);R(H,H.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return ac(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),R(H,H.current),r)break;return null;case 22:case 23:return t.lanes=0,Ws(e,t,n)}return sc(e,t,n)}var lc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},uc=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,vo(ho.current);var a=null;switch(n){case`input`:i=Se(e,i),r=Se(e,r),a=[];break;case`select`:i=A({},i,{value:void 0}),r=A({},r,{value:void 0}),a=[];break;case`textarea`:i=Ae(e,i),r=Ae(e,r),a=[];break;default:typeof i.onClick!=`function`&&typeof r.onClick==`function`&&(e.onclick=Ei)}Ue(n,r);var o;for(u in n=null,i)if(!r.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null)if(u===`style`){var c=i[u];for(o in c)c.hasOwnProperty(o)&&(n||={},n[o]=``)}else u!==`dangerouslySetInnerHTML`&&u!==`children`&&u!==`suppressContentEditableWarning`&&u!==`suppressHydrationWarning`&&u!==`autoFocus`&&(s.hasOwnProperty(u)?a||=[]:(a||=[]).push(u,null));for(u in r){var l=r[u];if(c=i?.[u],r.hasOwnProperty(u)&&l!==c&&(l!=null||c!=null))if(u===`style`)if(c){for(o in c)!c.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||={},n[o]=``);for(o in l)l.hasOwnProperty(o)&&c[o]!==l[o]&&(n||={},n[o]=l[o])}else n||(a||=[],a.push(u,n)),n=l;else u===`dangerouslySetInnerHTML`?(l=l?l.__html:void 0,c=c?c.__html:void 0,l!=null&&c!==l&&(a||=[]).push(u,l)):u===`children`?typeof l!=`string`&&typeof l!=`number`||(a||=[]).push(u,``+l):u!==`suppressContentEditableWarning`&&u!==`suppressHydrationWarning`&&(s.hasOwnProperty(u)?(l!=null&&u===`onScroll`&&fi(`scroll`,e),a||c===l||(a=[])):(a||=[]).push(u,l))}n&&(a||=[]).push(`style`,n);var u=a;(t.updateQueue=u)&&(t.flags|=4)}},dc=function(e,t,n,r){n!==r&&(t.flags|=4)};function fc(e,t){if(!B)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function pc(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function mc(e,t,n){var r=t.pendingProps;switch(Ea(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pc(t),null;case 1:return ra(t.type)&&ia(),pc(t),null;case 3:return r=t.stateNode,bo(),L(ea),L($i),To(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Fa(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ka!==null&&(Sl(ka),ka=null))),pc(t),null;case 5:So(t);var a=vo(_o.current);if(n=t.type,e!==null&&t.stateNode!=null)uc(e,t,n,r,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(i(166));return pc(t),null}if(e=vo(ho.current),Fa(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[zi]=t,r[Bi]=o,e=(t.mode&1)!=0,n){case`dialog`:fi(`cancel`,r),fi(`close`,r);break;case`iframe`:case`object`:case`embed`:fi(`load`,r);break;case`video`:case`audio`:for(a=0;a<ci.length;a++)fi(ci[a],r);break;case`source`:fi(`error`,r);break;case`img`:case`image`:case`link`:fi(`error`,r),fi(`load`,r);break;case`details`:fi(`toggle`,r);break;case`input`:Ce(r,o),fi(`invalid`,r);break;case`select`:r._wrapperState={wasMultiple:!!o.multiple},fi(`invalid`,r);break;case`textarea`:je(r,o),fi(`invalid`,r)}for(var c in Ue(n,o),a=null,o)if(o.hasOwnProperty(c)){var l=o[c];c===`children`?typeof l==`string`?r.textContent!==l&&(!0!==o.suppressHydrationWarning&&Ti(r.textContent,l,e),a=[`children`,l]):typeof l==`number`&&r.textContent!==``+l&&(!0!==o.suppressHydrationWarning&&Ti(r.textContent,l,e),a=[`children`,``+l]):s.hasOwnProperty(c)&&l!=null&&c===`onScroll`&&fi(`scroll`,r)}switch(n){case`input`:ye(r),Ee(r,o,!0);break;case`textarea`:ye(r),Ne(r);break;case`select`:case`option`:break;default:typeof o.onClick==`function`&&(r.onclick=Ei)}r=a,t.updateQueue=r,r!==null&&(t.flags|=4)}else{c=a.nodeType===9?a:a.ownerDocument,e===`http://www.w3.org/1999/xhtml`&&(e=Pe(n)),e===`http://www.w3.org/1999/xhtml`?n===`script`?(e=c.createElement(`div`),e.innerHTML=`<script><\/script>`,e=e.removeChild(e.firstChild)):typeof r.is==`string`?e=c.createElement(n,{is:r.is}):(e=c.createElement(n),n===`select`&&(c=e,r.multiple?c.multiple=!0:r.size&&(c.size=r.size))):e=c.createElementNS(e,n),e[zi]=t,e[Bi]=r,lc(e,t,!1,!1),t.stateNode=e;a:{switch(c=We(n,r),n){case`dialog`:fi(`cancel`,e),fi(`close`,e),a=r;break;case`iframe`:case`object`:case`embed`:fi(`load`,e),a=r;break;case`video`:case`audio`:for(a=0;a<ci.length;a++)fi(ci[a],e);a=r;break;case`source`:fi(`error`,e),a=r;break;case`img`:case`image`:case`link`:fi(`error`,e),fi(`load`,e),a=r;break;case`details`:fi(`toggle`,e),a=r;break;case`input`:Ce(e,r),a=Se(e,r),fi(`invalid`,e);break;case`option`:a=r;break;case`select`:e._wrapperState={wasMultiple:!!r.multiple},a=A({},r,{value:void 0}),fi(`invalid`,e);break;case`textarea`:je(e,r),a=Ae(e,r),fi(`invalid`,e);break;default:a=r}for(o in Ue(n,a),l=a,l)if(l.hasOwnProperty(o)){var u=l[o];o===`style`?Ve(e,u):o===`dangerouslySetInnerHTML`?(u=u?u.__html:void 0,u!=null&&Le(e,u)):o===`children`?typeof u==`string`?(n!==`textarea`||u!==``)&&j(e,u):typeof u==`number`&&j(e,``+u):o!==`suppressContentEditableWarning`&&o!==`suppressHydrationWarning`&&o!==`autoFocus`&&(s.hasOwnProperty(o)?u!=null&&o===`onScroll`&&fi(`scroll`,e):u!=null&&S(e,o,u,c))}switch(n){case`input`:ye(e),Ee(e,r,!1);break;case`textarea`:ye(e),Ne(e);break;case`option`:r.value!=null&&e.setAttribute(`value`,``+ge(r.value));break;case`select`:e.multiple=!!r.multiple,o=r.value,o==null?r.defaultValue!=null&&ke(e,!!r.multiple,r.defaultValue,!0):ke(e,!!r.multiple,o,!1);break;default:typeof a.onClick==`function`&&(e.onclick=Ei)}switch(n){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return pc(t),null;case 6:if(e&&t.stateNode!=null)dc(e,t,e.memoizedProps,r);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(n=vo(_o.current),vo(ho.current),Fa(t)){if(r=t.stateNode,n=t.memoizedProps,r[zi]=t,(o=r.nodeValue!==n)&&(e=Da,e!==null))switch(e.tag){case 3:Ti(r.nodeValue,n,(e.mode&1)!=0);break;case 5:!0!==e.memoizedProps.suppressHydrationWarning&&Ti(r.nodeValue,n,(e.mode&1)!=0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[zi]=t,t.stateNode=r}return pc(t),null;case 13:if(L(H),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(B&&Oa!==null&&t.mode&1&&!(t.flags&128))V(),Ia(),t.flags|=98560,o=!1;else if(o=Fa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(i(318));if(o=t.memoizedState,o=o===null?null:o.dehydrated,!o)throw Error(i(317));o[zi]=t}else Ia(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;pc(t),o=!1}else ka!==null&&(Sl(ka),ka=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||H.current&1?Y===0&&(Y=3):Ml())),t.updateQueue!==null&&(t.flags|=4),pc(t),null);case 4:return bo(),e===null&&hi(t.stateNode.containerInfo),pc(t),null;case 10:return Xa(t.type._context),pc(t),null;case 17:return ra(t.type)&&ia(),pc(t),null;case 19:if(L(H),o=t.memoizedState,o===null)return pc(t),null;if(r=(t.flags&128)!=0,c=o.rendering,c===null)if(r)fc(o,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(c=Co(e),c!==null){for(t.flags|=128,fc(o,!1),r=c.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,c=o.alternate,c===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=c.childLanes,o.lanes=c.lanes,o.child=c.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=c.memoizedProps,o.memoizedState=c.memoizedState,o.updateQueue=c.updateQueue,o.type=c.type,e=c.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return R(H,H.current&1|2),t.child}e=e.sibling}o.tail!==null&&wt()>il&&(t.flags|=128,r=!0,fc(o,!1),t.lanes=4194304)}else{if(!r)if(e=Co(c),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),fc(o,!0),o.tail===null&&o.tailMode===`hidden`&&!c.alternate&&!B)return pc(t),null}else 2*wt()-o.renderingStartTime>il&&n!==1073741824&&(t.flags|=128,r=!0,fc(o,!1),t.lanes=4194304);o.isBackwards?(c.sibling=t.child,t.child=c):(n=o.last,n===null?t.child=c:n.sibling=c,o.last=c)}return o.tail===null?(pc(t),null):(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=wt(),t.sibling=null,n=H.current,R(H,r?n&1|2:n&1),t);case 22:case 23:return Ol(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?J&1073741824&&(pc(t),t.subtreeFlags&6&&(t.flags|=8192)):pc(t),null;case 24:return null;case 25:return null}throw Error(i(156,t.tag))}function hc(e,t){switch(Ea(t),t.tag){case 1:return ra(t.type)&&ia(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return bo(),L(ea),L($i),To(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return So(t),null;case 13:if(L(H),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Ia()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return L(H),null;case 4:return bo(),null;case 10:return Xa(t.type._context),null;case 22:case 23:return Ol(),null;case 24:return null;default:return null}}var gc=!1,_c=!1,vc=typeof WeakSet==`function`?WeakSet:Set,G=null;function yc(e,t){var n=e.ref;if(n!==null)if(typeof n==`function`)try{n(null)}catch(n){Hl(e,t,n)}else n.current=null}function bc(e,t,n){try{n()}catch(n){Hl(e,t,n)}}var xc=!1;function Sc(e,t){if(Di=Sn,e=Br(),Vr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(Oi={focusedElem:e,selectionRange:n},Sn=!1,G=t;G!==null;)if(t=G,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,G=e;else for(;G!==null;){t=G;try{var h=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(h!==null){var g=h.memoizedProps,_=h.memoizedState,v=t.stateNode;v.__reactInternalSnapshotBeforeUpdate=v.getSnapshotBeforeUpdate(t.elementType===t.type?g:Ss(t.type,g),_)}break;case 3:var y=t.stateNode.containerInfo;y.nodeType===1?y.textContent=``:y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(e){Hl(t,t.return,e)}if(e=t.sibling,e!==null){e.return=t.return,G=e;break}G=t.return}return h=xc,xc=!1,h}function Cc(e,t,n){var r=t.updateQueue;if(r=r===null?null:r.lastEffect,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&bc(t,n,a)}i=i.next}while(i!==r)}}function wc(e,t){if(t=t.updateQueue,t=t===null?null:t.lastEffect,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Tc(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t==`function`?t(e):t.current=e}}function Ec(e){var t=e.alternate;t!==null&&(e.alternate=null,Ec(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[zi],delete t[Bi],delete t[Hi],delete t[Ui],delete t[Wi])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Dc(e){return e.tag===5||e.tag===3||e.tag===4}function Oc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Dc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function kc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ei));else if(r!==4&&(e=e.child,e!==null))for(kc(e,t,n),e=e.sibling;e!==null;)kc(e,t,n),e=e.sibling}function Ac(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ac(e,t,n),e=e.sibling;e!==null;)Ac(e,t,n),e=e.sibling}var jc=null,Mc=!1;function Nc(e,t,n){for(n=n.child;n!==null;)Pc(e,t,n),n=n.sibling}function Pc(e,t,n){if(Mt&&typeof Mt.onCommitFiberUnmount==`function`)try{Mt.onCommitFiberUnmount(jt,n)}catch{}switch(n.tag){case 5:_c||yc(n,t);case 6:var r=jc,i=Mc;jc=null,Nc(e,t,n),jc=r,Mc=i,jc!==null&&(Mc?(e=jc,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):jc.removeChild(n.stateNode));break;case 18:jc!==null&&(Mc?(e=jc,n=n.stateNode,e.nodeType===8?Fi(e.parentNode,n):e.nodeType===1&&Fi(e,n),bn(e)):Fi(jc,n.stateNode));break;case 4:r=jc,i=Mc,jc=n.stateNode.containerInfo,Mc=!0,Nc(e,t,n),jc=r,Mc=i;break;case 0:case 11:case 14:case 15:if(!_c&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&bc(n,t,o),i=i.next}while(i!==r)}Nc(e,t,n);break;case 1:if(!_c&&(yc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(e){Hl(n,t,e)}Nc(e,t,n);break;case 21:Nc(e,t,n);break;case 22:n.mode&1?(_c=(r=_c)||n.memoizedState!==null,Nc(e,t,n),_c=r):Nc(e,t,n);break;default:Nc(e,t,n)}}function Fc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new vc),t.forEach(function(t){var r=Kl.bind(null,e,t);n.has(t)||(n.add(t),t.then(r,r))})}}function Ic(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];try{var o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 5:jc=c.stateNode,Mc=!1;break a;case 3:jc=c.stateNode.containerInfo,Mc=!0;break a;case 4:jc=c.stateNode.containerInfo,Mc=!0;break a}c=c.return}if(jc===null)throw Error(i(160));Pc(o,s,a),jc=null,Mc=!1;var l=a.alternate;l!==null&&(l.return=null),a.return=null}catch(e){Hl(a,t,e)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Lc(t,e),t=t.sibling}function Lc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ic(t,e),Rc(e),r&4){try{Cc(3,e,e.return),wc(3,e)}catch(t){Hl(e,e.return,t)}try{Cc(5,e,e.return)}catch(t){Hl(e,e.return,t)}}break;case 1:Ic(t,e),Rc(e),r&512&&n!==null&&yc(n,n.return);break;case 5:if(Ic(t,e),Rc(e),r&512&&n!==null&&yc(n,n.return),e.flags&32){var a=e.stateNode;try{j(a,``)}catch(t){Hl(e,e.return,t)}}if(r&4&&(a=e.stateNode,a!=null)){var o=e.memoizedProps,s=n===null?o:n.memoizedProps,c=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{c===`input`&&o.type===`radio`&&o.name!=null&&we(a,o),We(c,s);var u=We(c,o);for(s=0;s<l.length;s+=2){var d=l[s],f=l[s+1];d===`style`?Ve(a,f):d===`dangerouslySetInnerHTML`?Le(a,f):d===`children`?j(a,f):S(a,d,f,u)}switch(c){case`input`:Te(a,o);break;case`textarea`:Me(a,o);break;case`select`:var p=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var m=o.value;m==null?p!==!!o.multiple&&(o.defaultValue==null?ke(a,!!o.multiple,o.multiple?[]:``,!1):ke(a,!!o.multiple,o.defaultValue,!0)):ke(a,!!o.multiple,m,!1)}a[Bi]=o}catch(t){Hl(e,e.return,t)}}break;case 6:if(Ic(t,e),Rc(e),r&4){if(e.stateNode===null)throw Error(i(162));a=e.stateNode,o=e.memoizedProps;try{a.nodeValue=o}catch(t){Hl(e,e.return,t)}}break;case 3:if(Ic(t,e),Rc(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{bn(t.containerInfo)}catch(t){Hl(e,e.return,t)}break;case 4:Ic(t,e),Rc(e);break;case 13:Ic(t,e),Rc(e),a=e.child,a.flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(rl=wt())),r&4&&Fc(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(_c=(u=_c)||d,Ic(t,e),_c=u):Ic(t,e),Rc(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(G=e,d=e.child;d!==null;){for(f=G=d;G!==null;){switch(p=G,m=p.child,p.tag){case 0:case 11:case 14:case 15:Cc(4,p,p.return);break;case 1:yc(p,p.return);var h=p.stateNode;if(typeof h.componentWillUnmount==`function`){r=p,n=p.return;try{t=r,h.props=t.memoizedProps,h.state=t.memoizedState,h.componentWillUnmount()}catch(e){Hl(r,n,e)}}break;case 5:yc(p,p.return);break;case 22:if(p.memoizedState!==null){Hc(f);continue}}m===null?Hc(f):(m.return=p,G=m)}d=d.sibling}a:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{a=f.stateNode,u?(o=a.style,typeof o.setProperty==`function`?o.setProperty(`display`,`none`,`important`):o.display=`none`):(c=f.stateNode,l=f.memoizedProps.style,s=l!=null&&l.hasOwnProperty(`display`)?l.display:null,c.style.display=Be(`display`,s))}catch(t){Hl(e,e.return,t)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?``:f.memoizedProps}catch(t){Hl(e,e.return,t)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break a;for(;f.sibling===null;){if(f.return===null||f.return===e)break a;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Ic(t,e),Rc(e),r&4&&Fc(e);break;case 21:break;default:Ic(t,e),Rc(e)}}function Rc(e){var t=e.flags;if(t&2){try{a:{for(var n=e.return;n!==null;){if(Dc(n)){var r=n;break a}n=n.return}throw Error(i(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(j(a,``),r.flags&=-33),Ac(e,Oc(e),a);break;case 3:case 4:var o=r.stateNode.containerInfo;kc(e,Oc(e),o);break;default:throw Error(i(161))}}catch(t){Hl(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function zc(e,t,n){G=e,Bc(e,t,n)}function Bc(e,t,n){for(var r=(e.mode&1)!=0;G!==null;){var i=G,a=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||gc;if(!o){var s=i.alternate,c=s!==null&&s.memoizedState!==null||_c;s=gc;var l=_c;if(gc=o,(_c=c)&&!l)for(G=i;G!==null;)o=G,c=o.child,o.tag===22&&o.memoizedState!==null||c===null?Uc(i):(c.return=o,G=c);for(;a!==null;)G=a,Bc(a,t,n),a=a.sibling;G=i,gc=s,_c=l}Vc(e,t,n)}else i.subtreeFlags&8772&&a!==null?(a.return=i,G=a):Vc(e,t,n)}}function Vc(e){for(;G!==null;){var t=G;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:_c||wc(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!_c)if(n===null)r.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:Ss(t.type,n.memoizedProps);r.componentDidUpdate(a,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&po(t,o,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}po(t,s,n)}break;case 5:var c=t.stateNode;if(n===null&&t.flags&4){n=c;var l=t.memoizedProps;switch(t.type){case`button`:case`input`:case`select`:case`textarea`:l.autoFocus&&n.focus();break;case`img`:l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&bn(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}_c||t.flags&512&&Tc(t)}catch(e){Hl(t,t.return,e)}}if(t===e){G=null;break}if(n=t.sibling,n!==null){n.return=t.return,G=n;break}G=t.return}}function Hc(e){for(;G!==null;){var t=G;if(t===e){G=null;break}var n=t.sibling;if(n!==null){n.return=t.return,G=n;break}G=t.return}}function Uc(e){for(;G!==null;){var t=G;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{wc(4,t)}catch(e){Hl(t,n,e)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount==`function`){var i=t.return;try{r.componentDidMount()}catch(e){Hl(t,i,e)}}var a=t.return;try{Tc(t)}catch(e){Hl(t,a,e)}break;case 5:var o=t.return;try{Tc(t)}catch(e){Hl(t,o,e)}}}catch(e){Hl(t,t.return,e)}if(t===e){G=null;break}var s=t.sibling;if(s!==null){s.return=t.return,G=s;break}G=t.return}}var Wc=Math.ceil,Gc=C.ReactCurrentDispatcher,Kc=C.ReactCurrentOwner,qc=C.ReactCurrentBatchConfig,K=0,Jc=null,q=null,Yc=0,J=0,Xc=Zi(0),Y=0,Zc=null,Qc=0,$c=0,el=0,tl=null,nl=null,rl=0,il=1/0,al=null,ol=!1,sl=null,cl=null,ll=!1,ul=null,dl=0,fl=0,pl=null,ml=-1,hl=0;function gl(){return K&6?wt():ml===-1?ml=wt():ml}function _l(e){return e.mode&1?K&2&&Yc!==0?Yc&-Yc:Ra.transition===null?(e=M,e===0?(e=window.event,e=e===void 0?16:On(e.type),e):e):(hl===0&&(hl=Gt()),hl):1}function vl(e,t,n,r){if(50<fl)throw fl=0,pl=null,Error(i(185));qt(e,n,r),(!(K&2)||e!==Jc)&&(e===Jc&&(!(K&2)&&($c|=n),Y===4&&wl(e,Yc)),yl(e,r),n===1&&K===0&&!(t.mode&1)&&(il=wt()+500,ua&&ma()))}function yl(e,t){var n=e.callbackNode;Ut(e,t);var r=Vt(e,e===Jc?Yc:0);if(r===0)n!==null&&xt(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&xt(n),t===1)e.tag===0?pa(Tl.bind(null,e)):fa(Tl.bind(null,e)),Ni(function(){!(K&6)&&ma()}),n=null;else{switch(Xt(r)){case 1:n=Et;break;case 4:n=Dt;break;case 16:n=Ot;break;case 536870912:n=At;break;default:n=Ot}n=Jl(n,bl.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function bl(e,t){if(ml=-1,hl=0,K&6)throw Error(i(327));var n=e.callbackNode;if(Bl()&&e.callbackNode!==n)return null;var r=Vt(e,e===Jc?Yc:0);if(r===0)return null;if(r&30||(r&e.expiredLanes)!==0||t)t=Nl(e,r);else{t=r;var a=K;K|=2;var o=jl();(Jc!==e||Yc!==t)&&(al=null,il=wt()+500,kl(e,t));do try{Fl();break}catch(t){Al(e,t)}while(1);Ya(),Gc.current=o,K=a,q===null?(Jc=null,Yc=0,t=Y):t=0}if(t!==0){if(t===2&&(a=Wt(e),a!==0&&(r=a,t=xl(e,a))),t===1)throw n=Zc,kl(e,0),wl(e,r),yl(e,wt()),n;if(t===6)wl(e,r);else{if(a=e.current.alternate,!(r&30)&&!Cl(a)&&(t=Nl(e,r),t===2&&(o=Wt(e),o!==0&&(r=o,t=xl(e,o))),t===1))throw n=Zc,kl(e,0),wl(e,r),yl(e,wt()),n;switch(e.finishedWork=a,e.finishedLanes=r,t){case 0:case 1:throw Error(i(345));case 2:Rl(e,nl,al);break;case 3:if(wl(e,r),(r&130023424)===r&&(t=rl+500-wt(),10<t)){if(Vt(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){gl(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Ai(Rl.bind(null,e,nl,al),t);break}Rl(e,nl,al);break;case 4:if(wl(e,r),(r&4194240)===r)break;for(t=e.eventTimes,a=-1;0<r;){var s=31-Pt(r);o=1<<s,s=t[s],s>a&&(a=s),r&=~o}if(r=a,r=wt()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Wc(r/1960))-r,10<r){e.timeoutHandle=Ai(Rl.bind(null,e,nl,al),r);break}Rl(e,nl,al);break;case 5:Rl(e,nl,al);break;default:throw Error(i(329))}}}return yl(e,wt()),e.callbackNode===n?bl.bind(null,e):null}function xl(e,t){var n=tl;return e.current.memoizedState.isDehydrated&&(kl(e,t).flags|=256),e=Nl(e,t),e!==2&&(t=nl,nl=n,t!==null&&Sl(t)),e}function Sl(e){nl===null?nl=e:nl.push.apply(nl,e)}function Cl(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Fr(a(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function wl(e,t){for(t&=~el,t&=~$c,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Pt(t),r=1<<n;e[n]=-1,t&=~r}}function Tl(e){if(K&6)throw Error(i(327));Bl();var t=Vt(e,0);if(!(t&1))return yl(e,wt()),null;var n=Nl(e,t);if(e.tag!==0&&n===2){var r=Wt(e);r!==0&&(t=r,n=xl(e,r))}if(n===1)throw n=Zc,kl(e,0),wl(e,t),yl(e,wt()),n;if(n===6)throw Error(i(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Rl(e,nl,al),yl(e,wt()),null}function El(e,t){var n=K;K|=1;try{return e(t)}finally{K=n,K===0&&(il=wt()+500,ua&&ma())}}function Dl(e){ul!==null&&ul.tag===0&&!(K&6)&&Bl();var t=K;K|=1;var n=qc.transition,r=M;try{if(qc.transition=null,M=1,e)return e()}finally{M=r,qc.transition=n,K=t,!(K&6)&&ma()}}function Ol(){J=Xc.current,L(Xc)}function kl(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,ji(n)),q!==null)for(n=q.return;n!==null;){var r=n;switch(Ea(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ia();break;case 3:bo(),L(ea),L($i),To();break;case 5:So(r);break;case 4:bo();break;case 13:L(H);break;case 19:L(H);break;case 10:Xa(r.type._context);break;case 22:case 23:Ol()}n=n.return}if(Jc=e,q=e=$l(e.current,null),Yc=J=t,Y=0,Zc=null,el=$c=Qc=0,nl=tl=null,eo!==null){for(t=0;t<eo.length;t++)if(n=eo[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,a=n.pending;if(a!==null){var o=a.next;a.next=i,r.next=o}n.pending=r}eo=null}return e}function Al(e,t){do{var n=q;try{if(Ya(),Eo.current=vs,Mo){for(var r=ko.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}Mo=!1}if(Oo=0,jo=Ao=ko=null,No=!1,Po=0,Kc.current=null,n===null||n.return===null){Y=1,Zc=t,q=null;break}a:{var o=e,s=n.return,c=n,l=t;if(t=Yc,c.flags|=32768,typeof l==`object`&&l&&typeof l.then==`function`){var u=l,d=c,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var p=d.alternate;p?(d.updateQueue=p.updateQueue,d.memoizedState=p.memoizedState,d.lanes=p.lanes):(d.updateQueue=null,d.memoizedState=null)}var m=Is(s);if(m!==null){m.flags&=-257,Ls(m,s,c,o,t),m.mode&1&&Fs(o,u,t),t=m,l=u;var h=t.updateQueue;if(h===null){var g=new Set;g.add(l),t.updateQueue=g}else h.add(l);break a}else{if(!(t&1)){Fs(o,u,t),Ml();break a}l=Error(i(426))}}else if(B&&c.mode&1){var _=Is(s);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Ls(_,s,c,o,t),La(ks(l,c));break a}}o=l=ks(l,c),Y!==4&&(Y=2),tl===null?tl=[o]:tl.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var v=Ns(o,l,t);uo(o,v);break a;case 1:c=l;var y=o.type,b=o.stateNode;if(!(o.flags&128)&&(typeof y.getDerivedStateFromError==`function`||b!==null&&typeof b.componentDidCatch==`function`&&(cl===null||!cl.has(b)))){o.flags|=65536,t&=-t,o.lanes|=t;var x=Ps(o,c,t);uo(o,x);break a}}o=o.return}while(o!==null)}Ll(n)}catch(e){t=e,q===n&&n!==null&&(q=n=n.return);continue}break}while(1)}function jl(){var e=Gc.current;return Gc.current=vs,e===null?vs:e}function Ml(){(Y===0||Y===3||Y===2)&&(Y=4),Jc===null||!(Qc&268435455)&&!($c&268435455)||wl(Jc,Yc)}function Nl(e,t){var n=K;K|=2;var r=jl();(Jc!==e||Yc!==t)&&(al=null,kl(e,t));do try{Pl();break}catch(t){Al(e,t)}while(1);if(Ya(),K=n,Gc.current=r,q!==null)throw Error(i(261));return Jc=null,Yc=0,Y}function Pl(){for(;q!==null;)Il(q)}function Fl(){for(;q!==null&&!St();)Il(q)}function Il(e){var t=ql(e.alternate,e,J);e.memoizedProps=e.pendingProps,t===null?Ll(e):q=t,Kc.current=null}function Ll(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=hc(n,t),n!==null){n.flags&=32767,q=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Y=6,q=null;return}}else if(n=mc(n,t,J),n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);Y===0&&(Y=5)}function Rl(e,t,n){var r=M,i=qc.transition;try{qc.transition=null,M=1,zl(e,t,n,r)}finally{qc.transition=i,M=r}return null}function zl(e,t,n,r){do Bl();while(ul!==null);if(K&6)throw Error(i(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(i(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Jt(e,o),e===Jc&&(q=Jc=null,Yc=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ll||(ll=!0,Jl(Ot,function(){return Bl(),null})),o=(n.flags&15990)!=0,n.subtreeFlags&15990||o){o=qc.transition,qc.transition=null;var s=M;M=1;var c=K;K|=4,Kc.current=null,Sc(e,n),Lc(n,e),Hr(Oi),Sn=!!Di,Oi=Di=null,e.current=n,zc(n,e,a),Ct(),K=c,M=s,qc.transition=o}else e.current=n;if(ll&&(ll=!1,ul=e,dl=a),o=e.pendingLanes,o===0&&(cl=null),Nt(n.stateNode,r),yl(e,wt()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],r(a.value,{componentStack:a.stack,digest:a.digest});if(ol)throw ol=!1,e=sl,sl=null,e;return dl&1&&e.tag!==0&&Bl(),o=e.pendingLanes,o&1?e===pl?fl++:(fl=0,pl=e):fl=0,ma(),null}function Bl(){if(ul!==null){var e=Xt(dl),t=qc.transition,n=M;try{if(qc.transition=null,M=16>e?16:e,ul===null)var r=!1;else{if(e=ul,ul=null,dl=0,K&6)throw Error(i(331));var a=K;for(K|=4,G=e.current;G!==null;){var o=G,s=o.child;if(G.flags&16){var c=o.deletions;if(c!==null){for(var l=0;l<c.length;l++){var u=c[l];for(G=u;G!==null;){var d=G;switch(d.tag){case 0:case 11:case 15:Cc(8,d,o)}var f=d.child;if(f!==null)f.return=d,G=f;else for(;G!==null;){d=G;var p=d.sibling,m=d.return;if(Ec(d),d===u){G=null;break}if(p!==null){p.return=m,G=p;break}G=m}}}var h=o.alternate;if(h!==null){var g=h.child;if(g!==null){h.child=null;do{var _=g.sibling;g.sibling=null,g=_}while(g!==null)}}G=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,G=s;else b:for(;G!==null;){if(o=G,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Cc(9,o,o.return)}var v=o.sibling;if(v!==null){v.return=o.return,G=v;break b}G=o.return}}var y=e.current;for(G=y;G!==null;){s=G;var b=s.child;if(s.subtreeFlags&2064&&b!==null)b.return=s,G=b;else b:for(s=y;G!==null;){if(c=G,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:wc(9,c)}}catch(e){Hl(c,c.return,e)}if(c===s){G=null;break b}var x=c.sibling;if(x!==null){x.return=c.return,G=x;break b}G=c.return}}if(K=a,ma(),Mt&&typeof Mt.onPostCommitFiberRoot==`function`)try{Mt.onPostCommitFiberRoot(jt,e)}catch{}r=!0}return r}finally{M=n,qc.transition=t}}return!1}function Vl(e,t,n){t=ks(n,t),t=Ns(e,t,1),e=co(e,t,1),t=gl(),e!==null&&(qt(e,1,t),yl(e,t))}function Hl(e,t,n){if(e.tag===3)Vl(e,e,n);else for(;t!==null;){if(t.tag===3){Vl(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(cl===null||!cl.has(r))){e=ks(n,e),e=Ps(t,e,1),t=co(t,e,1),e=gl(),t!==null&&(qt(t,1,e),yl(t,e));break}}t=t.return}}function Ul(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=gl(),e.pingedLanes|=e.suspendedLanes&n,Jc===e&&(Yc&n)===n&&(Y===4||Y===3&&(Yc&130023424)===Yc&&500>wt()-rl?kl(e,0):el|=n),yl(e,t)}function Wl(e,t){t===0&&(e.mode&1?(t=zt,zt<<=1,!(zt&130023424)&&(zt=4194304)):t=1);var n=gl();e=ro(e,t),e!==null&&(qt(e,t,n),yl(e,n))}function Gl(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Wl(e,n)}function Kl(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(i(314))}r!==null&&r.delete(t),Wl(e,n)}var ql=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||ea.current)zs=!0;else{if((e.lanes&n)===0&&!(t.flags&128))return zs=!1,cc(e,t,n);zs=!!(e.flags&131072)}else zs=!1,B&&t.flags&1048576&&wa(t,va,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;oc(e,t),e=t.pendingProps;var a=na(t,$i.current);Qa(t,n),a=Ro(null,t,r,e,a,n);var o=zo();return t.flags|=1,typeof a==`object`&&a&&typeof a.render==`function`&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ra(r)?(o=!0,sa(t)):o=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,ao(t),a.updater=ws,t.stateNode=a,a._reactInternals=t,Os(t,r,e,n),t=Js(null,t,r,!0,o,n)):(t.tag=0,B&&o&&Ta(t),Bs(null,t,a,n),t=t.child),t;case 16:r=t.elementType;a:{switch(oc(e,t),e=t.pendingProps,a=r._init,r=a(r._payload),t.type=r,a=t.tag=Ql(r),e=Ss(r,e),a){case 0:t=Ks(null,t,r,e,n);break a;case 1:t=qs(null,t,r,e,n);break a;case 11:t=Vs(null,t,r,e,n);break a;case 14:t=Hs(null,t,r,Ss(r.type,e),n);break a}throw Error(i(306,r,``))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Ss(r,a),Ks(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Ss(r,a),qs(e,t,r,a,n);case 3:a:{if(Ys(t),e===null)throw Error(i(387));r=t.pendingProps,o=t.memoizedState,a=o.element,oo(e,t),fo(t,r,null,n);var s=t.memoizedState;if(r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){a=ks(Error(i(423)),t),t=Xs(e,t,r,n,a);break a}else if(r!==a){a=ks(Error(i(424)),t),t=Xs(e,t,r,n,a);break a}else for(Oa=Ii(t.stateNode.containerInfo.firstChild),Da=t,B=!0,ka=null,n=Wa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ia(),r===a){t=sc(e,t,n);break a}Bs(e,t,r,n)}t=t.child}return t;case 5:return xo(t),e===null&&Na(t),r=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,s=a.children,ki(r,a)?s=null:o!==null&&ki(r,o)&&(t.flags|=32),Gs(e,t),Bs(e,t,s,n),t.child;case 6:return e===null&&Na(t),null;case 13:return $s(e,t,n);case 4:return yo(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ua(t,null,r,n):Bs(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Ss(r,a),Vs(e,t,r,a,n);case 7:return Bs(e,t,t.pendingProps,n),t.child;case 8:return Bs(e,t,t.pendingProps.children,n),t.child;case 12:return Bs(e,t,t.pendingProps.children,n),t.child;case 10:a:{if(r=t.type._context,a=t.pendingProps,o=t.memoizedProps,s=a.value,R(Ga,r._currentValue),r._currentValue=s,o!==null)if(Fr(o.value,s)){if(o.children===a.children&&!ea.current){t=sc(e,t,n);break a}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var c=o.dependencies;if(c!==null){s=o.child;for(var l=c.firstContext;l!==null;){if(l.context===r){if(o.tag===1){l=so(-1,n&-n),l.tag=2;var u=o.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Za(o.return,n,t),c.lanes|=n;break}l=l.next}}else if(o.tag===10)s=o.type===t.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(i(341));s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Za(s,n,t),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===t){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}Bs(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,r=t.pendingProps.children,Qa(t,n),a=$a(a),r=r(a),t.flags|=1,Bs(e,t,r,n),t.child;case 14:return r=t.type,a=Ss(r,t.pendingProps),a=Ss(r.type,a),Hs(e,t,r,a,n);case 15:return Us(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Ss(r,a),oc(e,t),t.tag=1,ra(r)?(e=!0,sa(t)):e=!1,Qa(t,n),Es(t,r,a),Os(t,r,a,n),Js(null,t,r,!0,e,n);case 19:return ac(e,t,n);case 22:return Ws(e,t,n)}throw Error(i(156,t.tag))};function Jl(e,t){return bt(e,t)}function Yl(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xl(e,t,n,r){return new Yl(e,t,n,r)}function Zl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ql(e){if(typeof e==`function`)return+!!Zl(e);if(e!=null){if(e=e.$$typeof,e===re)return 11;if(e===O)return 14}return 2}function $l(e,t){var n=e.alternate;return n===null?(n=Xl(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function eu(e,t,n,r,a,o){var s=2;if(r=e,typeof e==`function`)Zl(e)&&(s=1);else if(typeof e==`string`)s=5;else a:switch(e){case ee:return tu(n.children,a,o,t);case E:s=8,a|=8;break;case te:return e=Xl(12,n,t,a|2),e.elementType=te,e.lanes=o,e;case ie:return e=Xl(13,n,t,a),e.elementType=ie,e.lanes=o,e;case ae:return e=Xl(19,n,t,a),e.elementType=ae,e.lanes=o,e;case se:return nu(n,a,o,t);default:if(typeof e==`object`&&e)switch(e.$$typeof){case ne:s=10;break a;case D:s=9;break a;case re:s=11;break a;case O:s=14;break a;case oe:s=16,r=null;break a}throw Error(i(130,e==null?e:typeof e,``))}return t=Xl(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function tu(e,t,n,r){return e=Xl(7,e,r,t),e.lanes=n,e}function nu(e,t,n,r){return e=Xl(22,e,r,t),e.elementType=se,e.lanes=n,e.stateNode={isHidden:!1},e}function ru(e,t,n){return e=Xl(6,e,null,t),e.lanes=n,e}function iu(e,t,n){return t=Xl(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function au(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Kt(0),this.expirationTimes=Kt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Kt(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function ou(e,t,n,r,i,a,o,s,c){return e=new au(e,t,n,s,c),t===1?(t=1,!0===a&&(t|=8)):t=0,a=Xl(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ao(a),e}function su(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:T,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}function cu(e){if(!e)return Qi;e=e._reactInternals;a:{if(mt(e)!==e||e.tag!==1)throw Error(i(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break a;case 1:if(ra(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break a}}t=t.return}while(t!==null);throw Error(i(171))}if(e.tag===1){var n=e.type;if(ra(n))return oa(e,n,t)}return t}function lu(e,t,n,r,i,a,o,s,c){return e=ou(n,r,!0,e,i,a,o,s,c),e.context=cu(null),n=e.current,r=gl(),i=_l(n),a=so(r,i),a.callback=t??null,co(n,a,i),e.current.lanes=i,qt(e,i,r),yl(e,r),e}function uu(e,t,n,r){var i=t.current,a=gl(),o=_l(i);return n=cu(n),t.context===null?t.context=n:t.pendingContext=n,t=so(a,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=co(i,t,o),e!==null&&(vl(e,i,o,a),lo(e,i,o)),o}function du(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function fu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function pu(e,t){fu(e,t),(e=e.alternate)&&fu(e,t)}function mu(){return null}var hu=typeof reportError==`function`?reportError:function(e){console.error(e)};function gu(e){this._internalRoot=e}_u.prototype.render=gu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));uu(e,t,null,null)},_u.prototype.unmount=gu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Dl(function(){uu(null,e,null,null)}),t[Vi]=null}};function _u(e){this._internalRoot=e}_u.prototype.unstable_scheduleHydration=function(e){if(e){var t=en();e={blockedOn:null,target:e,priority:t};for(var n=0;n<un.length&&t!==0&&t<un[n].priority;n++);un.splice(n,0,e),n===0&&hn(e)}};function vu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function yu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==` react-mount-point-unstable `))}function bu(){}function xu(e,t,n,r,i){if(i){if(typeof r==`function`){var a=r;r=function(){var e=du(o);a.call(e)}}var o=lu(t,r,e,0,null,!1,!1,``,bu);return e._reactRootContainer=o,e[Vi]=o.current,hi(e.nodeType===8?e.parentNode:e),Dl(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r==`function`){var s=r;r=function(){var e=du(c);s.call(e)}}var c=ou(e,0,!1,null,null,!1,!1,``,bu);return e._reactRootContainer=c,e[Vi]=c.current,hi(e.nodeType===8?e.parentNode:e),Dl(function(){uu(t,c,n,r)}),c}function Su(e,t,n,r,i){var a=n._reactRootContainer;if(a){var o=a;if(typeof i==`function`){var s=i;i=function(){var e=du(o);s.call(e)}}uu(t,o,e,i)}else o=xu(n,t,e,i,r);return du(o)}Zt=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Bt(t.pendingLanes);n!==0&&(Yt(t,n|1),yl(t,wt()),!(K&6)&&(il=wt()+500,ma()))}break;case 13:Dl(function(){var t=ro(e,1);t!==null&&vl(t,e,1,gl())}),pu(e,1)}},Qt=function(e){if(e.tag===13){var t=ro(e,134217728);t!==null&&vl(t,e,134217728,gl()),pu(e,134217728)}},$t=function(e){if(e.tag===13){var t=_l(e),n=ro(e,t);n!==null&&vl(n,e,t,gl()),pu(e,t)}},en=function(){return M},tn=function(e,t){var n=M;try{return M=e,t()}finally{M=n}},qe=function(e,t,n){switch(t){case`input`:if(Te(e,n),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name=`+JSON.stringify(``+t)+`][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=Ji(r);if(!a)throw Error(i(90));be(r),Te(r,a)}}}break;case`textarea`:Me(e,n);break;case`select`:t=n.value,t!=null&&ke(e,!!n.multiple,t,!1)}},$e=El,et=Dl;var Cu={usingClientEntryPoint:!1,Events:[Ki,qi,Ji,Ze,Qe,El]},wu={findFiberByHostInstance:Gi,bundleType:0,version:`18.3.1`,rendererPackageName:`react-dom`},Tu={bundleType:wu.bundleType,version:wu.version,rendererPackageName:wu.rendererPackageName,rendererConfig:wu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=vt(e),e===null?null:e.stateNode},findFiberByHostInstance:wu.findFiberByHostInstance||mu,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:`18.3.1-next-f1338f8080-20240426`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Eu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Eu.isDisabled&&Eu.supportsFiber)try{jt=Eu.inject(Tu),Mt=Eu}catch{}}e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Cu,e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vu(t))throw Error(i(200));return su(e,t,null,n)},e.createRoot=function(e,t){if(!vu(e))throw Error(i(299));var n=!1,r=``,a=hu;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=ou(e,1,!1,null,null,n,!1,r,a),e[Vi]=t.current,hi(e.nodeType===8?e.parentNode:e),new gu(t)},e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=vt(t),e=e===null?null:e.stateNode,e},e.flushSync=function(e){return Dl(e)},e.hydrate=function(e,t,n){if(!yu(t))throw Error(i(200));return Su(null,e,t,!0,n)},e.hydrateRoot=function(e,t,n){if(!vu(e))throw Error(i(405));var r=n!=null&&n.hydratedSources||null,a=!1,o=``,s=hu;if(n!=null&&(!0===n.unstable_strictMode&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=lu(t,null,e,1,n??null,a,!1,o,s),e[Vi]=t.current,hi(e),r)for(e=0;e<r.length;e++)n=r[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new _u(t)},e.render=function(e,t,n){if(!yu(t))throw Error(i(200));return Su(null,e,t,!1,n)},e.unmountComponentAtNode=function(e){if(!yu(e))throw Error(i(40));return e._reactRootContainer?(Dl(function(){Su(null,null,e,!1,function(){e._reactRootContainer=null,e[Vi]=null})}),!0):!1},e.unstable_batchedUpdates=El,e.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!yu(n))throw Error(i(200));if(e==null||e._reactInternals===void 0)throw Error(i(38));return Su(e,t,n,!1,r)},e.version=`18.3.1-next-f1338f8080-20240426`})),s=t(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=o()})),c=t((e=>{var t=s();e.createRoot=t.createRoot,e.hydrateRoot=t.hydrateRoot})),l=`-ms-`,u=`-moz-`,d=`-webkit-`,f=`comm`,p=`rule`,m=`decl`,h=`@import`,g=`@namespace`,_=`@keyframes`,v=`@layer`,y=Math.abs,b=String.fromCharCode,x=Object.assign;function S(e,t){return E(e,0)^45?(((t<<2^E(e,0))<<2^E(e,1))<<2^E(e,2))<<2^E(e,3):0}function C(e){return e.trim()}function w(e,t){return(e=t.exec(e))?e[0]:e}function T(e,t,n){return e.replace(t,n)}function ee(e,t,n){return e.indexOf(t,n)}function E(e,t){return e.charCodeAt(t)|0}function te(e,t,n){return e.slice(t,n)}function ne(e){return e.length}function D(e){return e.length}function re(e,t){return t.push(e),e}function ie(e,t){return e.map(t).join(``)}function ae(e,t){return e.filter(function(e){return!w(e,t)})}var O=1,oe=1,se=0,ce=0,k=0,A=``;function le(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:O,column:oe,length:o,return:``,siblings:s}}function ue(e,t){return x(le(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function de(e){for(;e.root;)e=ue(e.root,{children:[e]});re(e,e.siblings)}function fe(){return k}function pe(){return k=ce>0?E(A,--ce):0,oe--,k===10&&(oe=1,O--),k}function me(){return k=ce<se?E(A,ce++):0,oe++,k===10&&(oe=1,O++),k}function he(){return E(A,ce)}function ge(){return ce}function _e(e,t){return te(A,e,t)}function ve(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function ye(e){return O=oe=1,se=ne(A=e),ce=0,[]}function be(e){return A=``,e}function xe(e){return C(_e(ce-1,we(e===91?e+2:e===40?e+1:e)))}function Se(e){for(;(k=he())&&k<33;)me();return ve(e)>2||ve(k)>3?``:` `}function Ce(e,t){for(;--t&&me()&&!(k<48||k>102||k>57&&k<65||k>70&&k<97););return _e(e,ge()+(t<6&&he()==32&&me()==32))}function we(e){for(;me();)switch(k){case e:return ce;case 34:case 39:e!==34&&e!==39&&we(k);break;case 40:e===41&&we(e);break;case 92:me();break}return ce}function Te(e,t){for(;me()&&e+k!==57&&!(e+k===84&&he()===47););return`/*`+_e(t,ce-1)+`*`+b(e===47?e:me())}function Ee(e){for(;!ve(he());)me();return _e(e,ce)}function De(e){return be(Oe(``,null,null,null,[``],e=ye(e),0,[0],e))}function Oe(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,x=``,S=i,C=a,w=r,D=x;g;)switch(m=v,v=me()){case 40:if(m!=108&&E(D,d-1)==58){ee(D+=T(xe(v),`&`,`&\f`),`&\f`,y(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:D+=xe(v);break;case 9:case 10:case 13:case 32:D+=Se(m);break;case 92:D+=Ce(ge()-1,7);continue;case 47:switch(he()){case 42:case 47:re(Ae(Te(me(),ge()),t,n,c),c),(ve(m||1)==5||ve(he()||1)==5)&&ne(D)&&te(D,-1,void 0)!==` `&&(D+=` `);break;default:D+=`/`}break;case 123*h:s[l++]=ne(D)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(D=T(D,/\f/g,``)),p>0&&(ne(D)-d||h===0&&m===47)&&re(p>32?je(D+`;`,r,n,d-1,c):je(T(D,` `,``)+`;`,r,n,d-2,c),c);break;case 59:D+=`;`;default:if(re(w=ke(D,t,n,l,u,i,s,x,S=[],C=[],d,a),a),v===123)if(u===0)Oe(D,t,w,w,S,a,d,s,C);else{switch(f){case 99:if(E(D,3)===110)break;case 108:if(E(D,2)===97)break;default:u=0;case 100:case 109:case 115:}u?Oe(e,w,w,r&&re(ke(e,w,w,0,0,i,s,x,i,S=[],d,C),C),i,C,d,s,r?S:C):Oe(D,w,w,w,[``],C,0,s,C)}}l=u=p=0,h=_=1,x=D=``,d=o;break;case 58:d=1+ne(D),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&pe()==125)continue}switch(D+=b(v),v*h){case 38:_=u>0?1:(D+=`\f`,-1);break;case 44:s[l++]=(ne(D)-1)*_,_=1;break;case 64:he()===45&&(D+=xe(me())),f=he(),u=d=ne(x=D+=Ee(ge())),v++;break;case 45:m===45&&ne(D)==2&&(h=0)}}return a}function ke(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,m=i===0?a:[``],h=D(m),g=0,_=0,v=0;g<r;++g)for(var b=0,x=te(e,f+1,f=y(_=o[g])),S=e;b<h;++b)(S=C(_>0?m[b]+` `+x:T(x,/&\f/g,m[b])))&&(c[v++]=S);return le(e,t,n,i===0?p:s,c,l,u,d)}function Ae(e,t,n,r){return le(e,t,n,f,b(fe()),te(e,2,-2),0,r)}function je(e,t,n,r,i){return le(e,t,n,m,te(e,0,r),te(e,r+1,-1),r,i)}function Me(e,t,n){switch(S(e,t)){case 5103:return d+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return d+e+e;case 4855:return d+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return u+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return d+e+u+e+l+e+e;case 5936:switch(E(e,t+11)){case 114:return d+e+l+T(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return d+e+l+T(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return d+e+l+T(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return d+e+l+e+e;case 6165:return d+e+l+`flex-`+e+e;case 5187:return d+e+T(e,/(\w+).+(:[^]+)/,d+`box-$1$2`+l+`flex-$1$2`)+e;case 5443:return d+e+l+`flex-item-`+T(e,/flex-|-self/g,``)+(w(e,/flex-|baseline/)?``:l+`grid-row-`+T(e,/flex-|-self/g,``))+e;case 4675:return d+e+l+`flex-line-pack`+T(e,/align-content|flex-|-self/g,``)+e;case 5548:return d+e+l+T(e,`shrink`,`negative`)+e;case 5292:return d+e+l+T(e,`basis`,`preferred-size`)+e;case 6060:return d+`box-`+T(e,`-grow`,``)+d+e+l+T(e,`grow`,`positive`)+e;case 4554:return d+T(e,/([^-])(transform)/g,`$1`+d+`$2`)+e;case 6187:return T(T(T(e,/(zoom-|grab)/,d+`$1`),/(image-set)/,d+`$1`),e,``)+e;case 5495:case 3959:return T(e,/(image-set\([^]*)/,d+"$1$`$1");case 4968:return T(T(e,/(.+:)(flex-)?(.*)/,d+`box-pack:$3`+l+`flex-pack:$3`),/space-between/,`justify`)+d+e+e;case 4200:if(!w(e,/flex-|baseline/))return l+`grid-column-align`+te(e,t)+e;break;case 2592:case 3360:return l+T(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,w(e.props,/grid-\w+-end/)})?~ee(e+(n=n[t].value),`span`,0)?e:l+T(e,`-start`,``)+e+l+`grid-row-span:`+(~ee(n,`span`,0)?w(n,/\d+/):w(n,/\d+/)-+w(e,/\d+/))+`;`:l+T(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return w(e.props,/grid-\w+-start/)})?e:l+T(T(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return T(e,/(.+)-inline(.+)/,d+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ne(e)-1-t>6)switch(E(e,t+1)){case 109:if(E(e,t+4)!==45)break;case 102:return T(e,/(.+:)(.+)-([^]+)/,`$1`+d+`$2-$3$1`+u+(E(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~ee(e,`stretch`,0)?Me(T(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return T(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return l+n+`:`+r+s+(i?l+n+`-span:`+(a?o:o-+r)+s:``)+e});case 4949:if(E(e,t+6)===121)return T(e,`:`,`:`+d)+e;break;case 6444:switch(E(e,E(e,14)===45?18:11)){case 120:return T(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+d+(E(e,14)===45?`inline-`:``)+`box$3$1`+d+`$2$3$1`+l+`$2box$3`)+e;case 100:return T(e,`:`,`:`+l)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return T(e,`scroll-`,`scroll-snap-`)+e}return e}function Ne(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function Pe(e,t,n,r){switch(e.type){case v:if(e.children.length)break;case h:case g:case m:return e.return=e.return||e.value;case f:return``;case _:return e.return=e.value+`{`+Ne(e.children,r)+`}`;case p:if(!ne(e.value=e.props.join(`,`)))return``}return ne(n=Ne(e.children,r))?e.return=e.value+`{`+n+`}`:``}function Fe(e){var t=D(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function Ie(e){return function(t){t.root||(t=t.return)&&e(t)}}function Le(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case m:e.return=Me(e.value,e.length,n);return;case _:return Ne([ue(e,{value:T(e.value,`@`,`@`+d)})],r);case p:if(e.length)return ie(n=e.props,function(t){switch(w(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:de(ue(e,{props:[T(t,/:(read-\w+)/,`:`+u+`$1`)]})),de(ue(e,{props:[t]})),x(e,{props:ae(n,r)});break;case`::placeholder`:de(ue(e,{props:[T(t,/:(plac\w+)/,`:`+d+`input-$1`)]})),de(ue(e,{props:[T(t,/:(plac\w+)/,`:`+u+`$1`)]})),de(ue(e,{props:[T(t,/:(plac\w+)/,l+`input-$1`)]})),de(ue(e,{props:[t]})),x(e,{props:ae(n,r)});break}return``})}}var j=e(r()),Re=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,ze=`active`,Be=`data-styled-version`,Ve=`6.4.4`,He=`/*!sc*/
`,Ue=typeof window<`u`&&typeof document<`u`;function We(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var Ge=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:We(`REACT_APP_SC_DISABLE_SPEEDY`)??We(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),Ke=`sc-keyframes-`,qe={};function Je(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var Ye=new Map,Xe=new Map,Ze=1,Qe=e=>{if(Ye.has(e))return Ye.get(e);for(;Xe.has(Ze);)Ze++;let t=Ze++;return Ye.set(e,t),Xe.set(t,e),t},$e=e=>Xe.get(e),et=(e,t)=>{Ze=t+1,Ye.set(e,t),Xe.set(t,e)},tt=Object.freeze([]),nt=Object.freeze({});function rt(e,t,n=nt){return e.theme!==n.theme&&e.theme||t||n.theme}var it=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,at=/(^-|-$)/g;function ot(e){return e.replace(it,`-`).replace(at,``)}var st=/(a)(d)/gi,ct=e=>String.fromCharCode(e+(e>25?39:97));function lt(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=ct(t%52)+n;return(ct(t%52)+n).replace(st,`$1-$2`)}var ut=5381,dt=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},ft=e=>dt(ut,e);function pt(e){return lt(ft(e)>>>0)}function mt(e){return e.displayName||e.name||`Component`}function ht(e){return typeof e==`string`&&!0}function gt(e){return ht(e)?`styled.${e}`:`Styled(${mt(e)})`}var _t=Symbol.for(`react.memo`),vt=Symbol.for(`react.forward_ref`),yt={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},bt={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},xt={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},St={[vt]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[_t]:xt};function Ct(e){return(`type`in(t=e)&&t.type.$$typeof)===_t?xt:`$$typeof`in e?St[e.$$typeof]:yt;var t}var wt=Object.defineProperty,Tt=Object.getOwnPropertyNames,Et=Object.getOwnPropertySymbols,Dt=Object.getOwnPropertyDescriptor,Ot=Object.getPrototypeOf,kt=Object.prototype;function At(e,t,n){if(typeof t!=`string`){let r=Ot(t);r&&r!==kt&&At(e,r,n);let i=Tt(t).concat(Et(t)),a=Ct(e),o=Ct(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in bt||n&&n[s]||o&&s in o||a&&s in a)){let n=Dt(t,s);try{wt(e,s,n)}catch{}}}}return e}function jt(e){return typeof e==`function`}var Mt=Symbol.for(`react.forward_ref`);function Nt(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===Mt&&`styledComponentId`in e}function Pt(e,t){return e&&t?e+` `+t:e||t||``}function Ft(e,t){return e.join(t||``)}function It(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function Lt(e,t,n=!1){if(!n&&!It(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=Lt(e[n],t[n]);else if(It(t))for(let n in t)e[n]=Lt(e[n],t[n]);return e}function Rt(e,t){Object.defineProperty(e,"toString",{value:t})}var zt=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw Je(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+He;return t}},Bt=`style[${Re}][${Be}="${Ve}"]`,Vt=RegExp(`^${Re}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Ht=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,Ut=e=>{if(!e)return document;if(Ht(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(Ht(t))return t}return document},Wt=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},Gt=(e,t)=>{let n=(t.textContent??``).split(He),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(Vt);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(et(n,t),Wt(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},Kt=e=>{let t=Ut(e.options.target).querySelectorAll(Bt);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(Re)!==ze&&(Gt(e,r),r.parentNode&&r.parentNode.removeChild(r))}},qt=!1;function Jt(){if(!1!==qt)return qt;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return qt=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return qt=t.getAttribute(`content`)||void 0}return qt=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var Yt=(e,t)=>{let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${Re}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(Re,ze),i.setAttribute(Be,Ve);let s=t||Jt();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},M=class{constructor(e,t){this.element=Yt(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw Je(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},Xt=class{constructor(e,t){this.element=Yt(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},Zt=Ue,Qt={isServer:!Ue,useCSSOMInjection:!Ge},$t=class e{static registerId(e){return Qe(e)}constructor(e=nt,t={},n){this.options=Object.assign(Object.assign({},Qt),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&Ue&&Zt&&(Zt=!1,Kt(this)),Rt(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=$e(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=Re+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&Ue&&Kt(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Ue&&t.target!==this.options.target&&Ut(this.options.target)!==Ut(t.target)&&Kt(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new M(t,n):new Xt(t,n))(this.options),new zt(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){Qe(e),e.startsWith(Ke)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(Qe(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(Qe(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},en=new WeakSet,tn={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function nn(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||e in tn||e.startsWith(`--`)?String(t).trim():t+`px`}var rn=47;function an(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var on=Symbol.for(`sc-keyframes`);function sn(e){return typeof e==`object`&&!!e&&on in e}function cn(e){return jt(e)&&!(e.prototype&&e.prototype.isReactComponent)}var ln=e=>e==null||!1===e||e===``,un=Symbol.for(`react.client.reference`);function dn(e){return e.$$typeof===un}function fn(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!ln(r)&&(Array.isArray(r)&&en.has(r)||jt(r)?t.push(an(n)+`:`,r,`;`):It(r)?(t.push(n+` {`),fn(r,t),t.push(`}`)):t.push(an(n)+`: `+nn(n,r)+`;`))}}function pn(e,t,n,r,i=[]){if(ln(e))return i;let a=typeof e;if(a===`string`)return i.push(e),i;if(a===`function`)return dn(e)?i:cn(e)&&t?pn(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)pn(e[a],t,n,r,i);return i}return Nt(e)?(i.push(`.${e.styledComponentId}`),i):sn(e)?(n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i):dn(e)?i:It(e)&&e.toString===Object.prototype.toString?(fn(e,i),i):(i.push(e.toString()),i)}var mn=ft(Ve),hn=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=dt(mn,t),this.baseStyle=n,$t.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a)if(cn(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=Ft(pn(r,e,t,n)))}else i+=Ft(pn(a,e,t,n))}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=lt(dt(dt(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=Pt(r,a)}}return r}},gn=/&/g;function _n(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function vn(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==rn||e.charCodeAt(c+1)!==42)if(o)l===42&&e.charCodeAt(c+1)===rn&&(o=!1,c++);else if(l!==34&&l!==39||_n(e,c)){if(a===0)if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}else a===0?a=l:a===l&&(a=0);else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function yn(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&yn(a.children,t)}return e}function bn({options:e=nt,plugins:t=tt}=nt){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(gn,r).replace(i,a))}),e.prefix&&o.push(Le),o.push(Pe);let s=[],c=Fe(o.concat(Ie(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return vn(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||_n(e,o))if(s===0)if(t===rn&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==rn);)o++;o+=2}else if(t!==40)if(t!==41)if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===rn)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===rn&&o+1<r&&e.charCodeAt(o+1)===rn){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++;else c>0&&c--,o++;else c++,o++;else o++;else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:vn(i)):l===0?e:vn(e)}(t),d=De(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=yn(d,e.namespace)),s=[],Ne(d,c),s},u=e,d=ut;for(let e=0;e<t.length;e++)t[e].name||Je(15),d=dt(d,t[e].name);return u!=null&&u.namespace&&(d=dt(d,u.namespace)),u!=null&&u.prefix&&(d=dt(d,`p`)),l.hash=d===ut?``:d.toString(),l}var xn=new $t,Sn=bn(),Cn=j.createContext({shouldForwardProp:void 0,styleSheet:xn,stylis:Sn,stylisPlugins:void 0});Cn.Consumer;function wn(){return j.useContext(Cn)}var Tn=j.createContext(void 0);Tn.Consumer;function En(e){let t=j.useContext(Tn),n=j.useMemo(()=>function(e,t){if(!e)throw Je(14);if(jt(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw Je(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?j.createElement(Tn.Provider,{value:n},e.children):null}var Dn=Object.prototype.hasOwnProperty,On={};function kn(e,t){let n=typeof e==`string`?ot(e):`sc`;On[n]=(On[n]||0)+1;let r=n+`-`+pt(Ve+n+On[n]);return t?t+`-`+r:r}function An(e,t,n){let r=Nt(e),i=e,a=!ht(e),{attrs:o=tt,componentId:s=kn(t.displayName,t.parentComponentId),displayName:c=gt(e)}=t,l=t.displayName&&t.componentId?ot(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new hn(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=j.useContext(Tn),u=wn(),d=e.shouldForwardProp||u.shouldForwardProp,f=rt(t,l,a)||nt,p,m;{let e=j.useRef(null),n=e.current;if(n!==null&&n[1]===f&&n[2]===u.styleSheet&&n[3]===u.stylis&&n[7]===i&&function(e,t,n){let r=e,i=t,a=0;for(let e in i)if(Dn.call(i,e)&&(a++,r[e]!==i[e]))return!1;return a===n}(n[0],t,n[4]))p=n[5],m=n[6];else{p=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=e.length>1;for(let n=0;n<e.length;n++){let a=e[n],o=jt(a)?a(i?Object.assign({},r):r):a;for(let e in o)e===`className`?r.className=Pt(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):e in t&&t[e]===void 0||(r[e]=o[e])}return`className`in t&&typeof t.className==`string`&&(r.className=Pt(r.className,t.className)),r}(r,t,f),m=function(e,t,n,r){return e.generateAndInjectStyles(t,n,r)}(i,p,u.styleSheet,u.stylis);let n=0;for(let e in t)Dn.call(t,e)&&n++;e.current=[t,f,u.styleSheet,u.stylis,n,p,m,i]}}let h=p.as||c,g=function(e,t,n,r){let i={};for(let a in e)e[a]===void 0||a[0]===`$`||a===`as`||a===`theme`&&e.theme===n||(a===`forwardedAs`?i.as=e.forwardedAs:r&&!r(a,t)||(i[a]=e[a]));return i}(p,h,f,d),_=Pt(o,s);return m&&(_+=` `+m),p.className&&(_+=` `+p.className),g[ht(h)&&h.includes(`-`)?`class`:`className`]=_,n&&(g.ref=n),(0,j.createElement)(h,g)}(m,e,t)}p.displayName=c;let m=j.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?Pt(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)Lt(e,n,!0);return e}({},i.defaultProps,e):e}}),Rt(m,()=>`.${m.styledComponentId}`),a&&At(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var jn=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function Mn(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var Nn=e=>(en.add(e),e);function N(e,...t){if(jt(e)||It(e))return Nn(pn(Mn(tt,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?pn(n):Nn(pn(Mn(n,t)))}function Pn(e,t,n=nt){if(!t)throw Je(1,t);let r=(r,...i)=>e(t,n,N(r,...i));return r.attrs=r=>Pn(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>Pn(e,t,Object.assign(Object.assign({},n),r)),r}var Fn=e=>Pn(An,e),P=Fn;jn.forEach(e=>{P[e]=Fn(e)});var In=class{constructor(e,t){this.instanceRules=new Map,this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(jt(n)&&!Nt(n))return!1}return!0}(e),$t.registerId(this.componentId)}removeStyles(e,t){this.instanceRules.delete(e),this.rebuildGroup(t)}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))this.instanceRules.has(e)||this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.instanceRules.get(e);if(this.computeRules(e,t,n,r),!n.server&&a){let t=a.rules,n=this.instanceRules.get(e).rules;if(t.length===n.length){let e=!0;for(let r=0;r<t.length;r++)if(t[r]!==n[r]){e=!1;break}if(e)return}}this.rebuildGroup(n)}computeRules(e,t,n,r){let i=Ft(pn(this.rules,t,n,r)),a={name:this.componentId+e,rules:r(i,``)};return this.instanceRules.set(e,a),a}rebuildGroup(e){let t=this.componentId;e.clearRules(t);for(let n of this.instanceRules.values())e.insertRules(t,n.name,n.rules)}};function Ln(e,...t){let n=N(e,...t),r=`sc-global-${pt(JSON.stringify(n))}`,i=new In(n,r),a=e=>{let t=wn(),n=j.useContext(Tn),a;{let e=j.useRef(null);e.current===null&&(e.current=t.styleSheet.allocateGSInstance(r)),a=e.current}t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis);{let s=i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i],c=j.useRef(i);j.useLayoutEffect(()=>{t.styleSheet.server||(c.current!==i&&(t.styleSheet.clearRules(r),c.current=i),o(a,e,t.styleSheet,n,t.stylis))},s),j.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i])}return t.styleSheet.server&&i.instanceRules.delete(a),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,qe,n,o);else{let s=Object.assign(Object.assign({},t),{theme:rt(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return j.memo(a)}var Rn,zn=class{constructor(e,t){this[Rn]=!0,this.inject=(e,t=Sn)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=Ke+e,this.rules=t,Qe(this.id),Rt(this,()=>{throw Je(12,String(this.name))})}getName(e=Sn){return e.hash?this.name+lt(e.hash>>>0):this.name}};function Bn(e,...t){let n=Ft(N(e,...t));return new zn(pt(n),n)}Rn=on,`${Re}`,`${Re}`,`${Re}`;var Vn=t(((e,t)=>{t.exports=`SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`})),Hn=t(((e,t)=>{var n=Vn();function r(){}function i(){}i.resetWarningCache=r,t.exports=function(){function e(e,t,r,i,a,o){if(o!==n){var s=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw s.name=`Invariant Violation`,s}}e.isRequired=e;function t(){return e}var a={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:i,resetWarningCache:r};return a.PropTypes=a,a}})),Un=t(((e,t)=>{t.exports=Hn()()})),Wn={black:`#000`,white:`#fff`,product:{support:`#00a656`,explore:`#30aabc`,gather:`#f6c8be`,guide:`#eb4962`,chat:`#f79a3e`,talk:`#efc93d`,sell:`#c38f00`},grey:{100:`#f8f9f9`,200:`#e8eaec`,300:`#d8dcde`,400:`#b0b8be`,500:`#919ca5`,600:`#848f99`,700:`#5c6970`,800:`#39434b`,900:`#293239`,1e3:`#1c2227`,1100:`#151a1e`,1200:`#0a0d0e`},blue:{100:`#edf7ff`,200:`#ddecf8`,300:`#cce0f1`,400:`#93bcdc`,500:`#66a0cd`,600:`#2694d6`,700:`#1f73b7`,800:`#13456d`,900:`#0f3655`,1e3:`#0a2338`,1100:`#061420`,1200:`#040d15`},red:{100:`#fff2f3`,200:`#fee3e5`,300:`#f5d5d8`,400:`#f2a1a8`,500:`#ea7881`,600:`#eb5c69`,700:`#cd3642`,800:`#7e1d25`,900:`#671219`,1e3:`#3d1418`,1100:`#1d1011`,1200:`#100b0c`},yellow:{100:`#fff3e4`,200:`#ffe6cb`,300:`#fed6a9`,400:`#fca347`,500:`#e38215`,600:`#d67305`,700:`#ac5918`,800:`#673515`,900:`#4c2c17`,1e3:`#2d1e15`,1100:`#18120f`,1200:`#0e0c0b`},green:{100:`#eef8f4`,200:`#daeee6`,300:`#cae3d9`,400:`#94c1b0`,500:`#4eab89`,600:`#26a178`,700:`#037f52`,800:`#104b35`,900:`#0b3b29`,1e3:`#0c261c`,1100:`#0a1511`,1200:`#080d0c`},kale:{100:`#ecf9f9`,200:`#daeded`,300:`#cbe2e1`,400:`#97bfbf`,500:`#6ba4a5`,600:`#4a9999`,700:`#40787a`,800:`#16494f`,900:`#063940`,1e3:`#03252a`,1100:`#061517`,1200:`#060e0e`},fuschia:{100:`#fbf3f8`,200:`#f7e6f1`,300:`#f2d5e7`,400:`#e3a4cc`,500:`#d77db7`,600:`#d16aac`,700:`#b34496`,800:`#78116c`,900:`#5a0d51`,1e3:`#3f0939`,1100:`#31072c`,1200:`#1b0418`},pink:{100:`#fcf3f4`,200:`#f7e5e8`,300:`#f3d6dc`,400:`#e5a6b4`,500:`#d98193`,600:`#d96b81`,700:`#d62054`,800:`#75263d`,900:`#561d2e`,1e3:`#3c141f`,1100:`#2e0f18`,1200:`#17080c`},crimson:{100:`#fbf3f2`,200:`#f7e7e4`,300:`#f1d7d2`,400:`#e2aaa0`,500:`#d58678`,600:`#cf7464`,700:`#be4938`,800:`#811b12`,900:`#61140d`,1e3:`#440e09`,1100:`#340b07`,1200:`#1c0604`},orange:{100:`#fdf3ed`,200:`#fae7d8`,300:`#f7d7be`,400:`#eda875`,500:`#e58035`,600:`#d57428`,700:`#af5626`,800:`#693317`,900:`#4d2711`,1e3:`#361a0c`,1100:`#291409`,1200:`#150a04`},lemon:{100:`#fff7d4`,200:`#ffea97`,300:`#ffdc4f`,400:`#efab00`,500:`#c79100`,600:`#b68500`,700:`#8f6900`,800:`#563e00`,900:`#3f2e00`,1e3:`#2b2000`,1100:`#221800`,1200:`#110c00`},lime:{100:`#ecfae7`,200:`#d1f3c7`,300:`#b3eda3`,400:`#4fd12b`,500:`#45b025`,600:`#509f2d`,700:`#3d7e19`,800:`#2c491b`,900:`#203614`,1e3:`#16250e`,1100:`#111d0a`,1200:`#090e05`},mint:{100:`#d6ffeb`,200:`#9affce`,300:`#0afe89`,400:`#00d26d`,500:`#01b15c`,600:`#16a260`,700:`#2d7e55`,800:`#1b4b33`,900:`#143726`,1e3:`#0e261a`,1100:`#0b1d14`,1200:`#050e0a`},teal:{100:`#d4fefa`,200:`#88fdf1`,300:`#0bf8e1`,400:`#03cdb8`,500:`#02ad9c`,600:`#2a9d8f`,700:`#367a74`,800:`#254846`,900:`#1b3534`,1e3:`#122423`,1100:`#0e1c1a`,1200:`#070d0d`},azure:{100:`#eff7fe`,200:`#d9ecfc`,300:`#c4e0fa`,400:`#82bcf4`,500:`#4b9fee`,600:`#3191ea`,700:`#2770c3`,800:`#23446b`,900:`#1a3250`,1e3:`#122238`,1100:`#0e1a2a`,1200:`#070d14`},royal:{100:`#f4f5fc`,200:`#e7e9f8`,300:`#d8dcf4`,400:`#acb4e7`,500:`#8a96dd`,600:`#7a88d9`,700:`#4c67d3`,800:`#1833ab`,900:`#122680`,1e3:`#0d1a5a`,1100:`#0a1445`,1200:`#050a25`},purple:{100:`#f9f3fb`,200:`#f2e7f6`,300:`#e9d8f1`,400:`#d0a9e0`,500:`#bb86d3`,600:`#b276cd`,700:`#9256b1`,800:`#58209a`,900:`#411973`,1e3:`#2e1150`,1100:`#230d3f`,1200:`#120720`}},Gn=4,Kn={sm:`${Gn/2}px`,md:`${Gn}px`,lg:`${Gn*2}px`},qn={solid:`solid`},Jn={sm:`1px`,md:`3px`},Yn={sm:`${Jn.sm} ${qn.solid}`,md:`${Jn.md} ${qn.solid}`},Xn={xs:`0px`,sm:`${Gn*144}px`,md:`${Gn*192}px`,lg:`${Gn*248}px`,xl:`${Gn*300}px`},Zn={primaryHue:`blue`,dangerHue:`red`,warningHue:`yellow`,successHue:`green`,neutralHue:`grey`,chromeHue:`kale`,variables:{dark:{background:{default:`neutralHue.1100`,raised:`neutralHue.1000`,recessed:`neutralHue.1200`,subtle:`neutralHue.1000`,emphasis:`neutralHue.600`,success:`successHue.1000`,warning:`warningHue.1000`,danger:`dangerHue.1000`,primaryEmphasis:`primaryHue.600`,successEmphasis:`successHue.600`,warningEmphasis:`warningHue.600`,dangerEmphasis:`dangerHue.600`,disabled:`rgba(white, 100)`},border:{default:`neutralHue.800`,emphasis:`neutralHue.600`,subtle:`neutralHue.900`,success:`successHue.900`,warning:`warningHue.900`,danger:`dangerHue.900`,primaryEmphasis:`primaryHue.600`,successEmphasis:`successHue.600`,warningEmphasis:`warningHue.600`,dangerEmphasis:`dangerHue.600`,disabled:`neutralHue.800`},foreground:{default:`neutralHue.300`,subtle:`neutralHue.500`,onEmphasis:`neutralHue.1100`,primary:`primaryHue.600`,success:`successHue.400`,warning:`warningHue.400`,danger:`dangerHue.400`,successEmphasis:`successHue.300`,warningEmphasis:`warningHue.300`,dangerEmphasis:`dangerHue.300`,disabled:`neutralHue.700`},shadow:{small:`rgba(neutralHue.1200, 1100)`,medium:`rgba(neutralHue.1200, 800)`,large:`rgba(neutralHue.1200, 1000)`}},light:{background:{default:`palette.white`,raised:`palette.white`,recessed:`neutralHue.100`,subtle:`neutralHue.100`,emphasis:`neutralHue.700`,success:`successHue.100`,warning:`warningHue.100`,danger:`dangerHue.100`,primaryEmphasis:`primaryHue.700`,successEmphasis:`successHue.700`,warningEmphasis:`warningHue.700`,dangerEmphasis:`dangerHue.700`,disabled:`rgba(neutralHue.700, 100)`},border:{default:`neutralHue.300`,emphasis:`neutralHue.600`,subtle:`neutralHue.200`,success:`successHue.300`,warning:`warningHue.300`,danger:`dangerHue.300`,primaryEmphasis:`primaryHue.700`,successEmphasis:`successHue.700`,warningEmphasis:`warningHue.700`,dangerEmphasis:`dangerHue.700`,disabled:`neutralHue.300`},foreground:{default:`neutralHue.900`,subtle:`neutralHue.700`,onEmphasis:`palette.white`,primary:`primaryHue.700`,success:`successHue.700`,warning:`warningHue.700`,danger:`dangerHue.700`,successEmphasis:`successHue.900`,warningEmphasis:`warningHue.900`,dangerEmphasis:`dangerHue.900`,disabled:`neutralHue.600`},shadow:{small:`rgba(neutralHue.1200, 200)`,medium:`rgba(neutralHue.1200, 200)`,large:`rgba(neutralHue.1200, 200)`}}}},Qn={mono:[`SFMono-Regular`,`Consolas`,`"Liberation Mono"`,`Menlo`,`Courier`,`monospace`].join(`,`),system:[`system-ui`,`-apple-system`,`BlinkMacSystemFont`,`"Segoe UI"`,`Roboto`,`Oxygen-Sans`,`Ubuntu`,`Cantarell`,`"Helvetica Neue"`,`Arial`,`sans-serif`].join(`,`)},$n={xs:`10px`,sm:`12px`,md:`14px`,lg:`18px`,xl:`22px`,xxl:`26px`,xxxl:`36px`},er={thin:100,extralight:200,light:300,regular:400,medium:500,semibold:600,bold:700,extrabold:800,black:900},tr={sm:`12px`,md:`16px`,lg:`26px`},nr={sm:`${Gn*4}px`,md:`${Gn*5}px`,lg:`${Gn*6}px`,xl:`${Gn*7}px`,xxl:`${Gn*8}px`,xxxl:`${Gn*11}px`},rr={100:.08,200:.16,300:.24,400:.32,500:.4,600:.48,700:.56,800:.64,900:.72,1e3:.8,1100:.88,1200:.96},ir={...Wn};delete ir.product;var ar={xs:`1px`,sm:`2px`,md:`3px`},or={xs:e=>`0 0 0 ${ar.xs} ${e}`,sm:e=>`0 0 0 ${ar.sm} ${e}`,md:e=>`0 0 0 ${ar.md} ${e}`,lg:(e,t,n)=>`0 ${e} ${t} 0 ${n}`},sr={base:Gn,xxs:`${Gn}px`,xs:`${Gn*2}px`,sm:`${Gn*3}px`,md:`${Gn*5}px`,lg:`${Gn*8}px`,xl:`${Gn*10}px`,xxl:`${Gn*12}px`},cr={borders:Yn,borderRadii:Kn,borderStyles:qn,borderWidths:Jn,breakpoints:Xn,colors:{base:`light`,...Zn},components:{},fonts:Qn,fontSizes:$n,fontWeights:er,iconSizes:tr,lineHeights:nr,opacity:rr,palette:ir,rtl:!1,shadowWidths:ar,shadows:or,space:sr},F=e=>{let t,n=e.theme.components,r=e.componentId||e[`data-garden-id`];return n&&r&&(t=n[r],typeof t==`function`&&(t=t(e))),t};function lr(e,t,n){return Math.min(Math.max(e,n),t)}var ur=class extends Error{constructor(e){super(`Failed to parse color: "${e}"`)}};function dr(e){if(typeof e!=`string`)throw new ur(e);if(e.trim().toLowerCase()===`transparent`)return[0,0,0,0];let t=e.trim();t=xr.test(e)?hr(e):e;let n=_r.exec(t);if(n){let e=Array.from(n).slice(1);return[...e.slice(0,3).map(e=>parseInt(gr(e,2),16)),parseInt(gr(e[3]||`f`,2),16)/255]}let r=vr.exec(t);if(r){let e=Array.from(r).slice(1);return[...e.slice(0,3).map(e=>parseInt(e,16)),parseInt(e[3]||`ff`,16)/255]}let i=yr.exec(t);if(i){let e=Array.from(i).slice(1);return[...e.slice(0,3).map(e=>parseInt(e,10)),parseFloat(e[3]||`1`)]}let a=br.exec(t);if(a){let[t,n,r,i]=Array.from(a).slice(1).map(parseFloat);if(lr(0,100,n)!==n||lr(0,100,r)!==r)throw new ur(e);return[...Cr(t,n,r),Number.isNaN(i)?1:i]}throw new ur(e)}function fr(e){let t=5381,n=e.length;for(;n;)t=t*33^e.charCodeAt(--n);return(t>>>0)%2341}var pr=e=>parseInt(e.replace(/_/g,``),36),mr=`1q29ehhb 1n09sgk7 1kl1ekf_ _yl4zsno 16z9eiv3 1p29lhp8 _bd9zg04 17u0____ _iw9zhe5 _to73___ _r45e31e _7l6g016 _jh8ouiv _zn3qba8 1jy4zshs 11u87k0u 1ro9yvyo 1aj3xael 1gz9zjz0 _3w8l4xo 1bf1ekf_ _ke3v___ _4rrkb__ 13j776yz _646mbhl _nrjr4__ _le6mbhl 1n37ehkb _m75f91n _qj3bzfz 1939yygw 11i5z6x8 _1k5f8xs 1509441m 15t5lwgf _ae2th1n _tg1ugcv 1lp1ugcv 16e14up_ _h55rw7n _ny9yavn _7a11xb_ 1ih442g9 _pv442g9 1mv16xof 14e6y7tu 1oo9zkds 17d1cisi _4v9y70f _y98m8kc 1019pq0v 12o9zda8 _348j4f4 1et50i2o _8epa8__ _ts6senj 1o350i2o 1mi9eiuo 1259yrp0 1ln80gnw _632xcoy 1cn9zldc _f29edu4 1n490c8q _9f9ziet 1b94vk74 _m49zkct 1kz6s73a 1eu9dtog _q58s1rz 1dy9sjiq __u89jo3 _aj5nkwg _ld89jo3 13h9z6wx _qa9z2ii _l119xgq _bs5arju 1hj4nwk9 1qt4nwk9 1ge6wau6 14j9zlcw 11p1edc_ _ms1zcxe _439shk6 _jt9y70f _754zsow 1la40eju _oq5p___ _x279qkz 1fa5r3rv _yd2d9ip _424tcku _8y1di2_ _zi2uabw _yy7rn9h 12yz980_ __39ljp6 1b59zg0x _n39zfzp 1fy9zest _b33k___ _hp9wq92 1il50hz4 _io472ub _lj9z3eo 19z9ykg0 _8t8iu3a 12b9bl4a 1ak5yw0o _896v4ku _tb8k8lv _s59zi6t _c09ze0p 1lg80oqn 1id9z8wb _238nba5 1kq6wgdi _154zssg _tn3zk49 _da9y6tc 1sg7cv4f _r12jvtt 1gq5fmkz 1cs9rvci _lp9jn1c _xw1tdnb 13f9zje6 16f6973h _vo7ir40 _bt5arjf _rc45e4t _hr4e100 10v4e100 _hc9zke2 _w91egv_ _sj2r1kk 13c87yx8 _vqpds__ _ni8ggk8 _tj9yqfb 1ia2j4r4 _7x9b10u 1fc9ld4j 1eq9zldr _5j9lhpx _ez9zl6o _md61fzm`.split(` `).reduce((e,t)=>{let n=pr(t.substring(0,3)),r=pr(t.substring(3)).toString(16),i=``;for(let e=0;e<6-r.length;e++)i+=`0`;return e[n]=`${i}${r}`,e},{});function hr(e){let t=mr[fr(e.toLowerCase().trim())];if(!t)throw new ur(e);return`#${t}`}var gr=(e,t)=>Array.from(Array(t)).map(()=>e).join(``),_r=RegExp(`^#${gr(`([a-f0-9])`,3)}([a-f0-9])?$`,`i`),vr=RegExp(`^#${gr(`([a-f0-9]{2})`,3)}([a-f0-9]{2})?$`,`i`),yr=RegExp(`^rgba?\\(\\s*(\\d+)\\s*${gr(`,\\s*(\\d+)\\s*`,2)}(?:,\\s*([\\d.]+))?\\s*\\)$`,`i`),br=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%(?:\s*,\s*([\d.]+))?\s*\)$/i,xr=/^[a-z]+$/i,Sr=e=>Math.round(e*255),Cr=(e,t,n)=>{let r=n/100;if(t===0)return[r,r,r].map(Sr);let i=(e%360+360)%360/60,a=(1-Math.abs(2*r-1))*(t/100),o=a*(1-Math.abs(i%2-1)),s=0,c=0,l=0;i>=0&&i<1?(s=a,c=o):i>=1&&i<2?(s=o,c=a):i>=2&&i<3?(c=a,l=o):i>=3&&i<4?(c=o,l=a):i>=4&&i<5?(s=o,l=a):i>=5&&i<6&&(s=a,l=o);let u=r-a/2;return[s+u,c+u,l+u].map(Sr)};function wr(e,t,n,r){return`rgba(${lr(0,255,e).toFixed()}, ${lr(0,255,t).toFixed()}, ${lr(0,255,n).toFixed()}, ${parseFloat(lr(0,1,r).toFixed(3))})`}function Tr(e,t,n){let r=(e,t)=>t===3?e:e/255,[i,a,o,s]=dr(e).map(r),[c,l,u,d]=dr(t).map(r),f=d-s,p=n*2-1,m=((p*f===-1?p:p+f/(1+p*f))+1)/2,h=1-m;return wr((i*h+c*m)*255,(a*h+l*m)*255,(o*h+u*m)*255,d*n+s*(1-n))}function Er(...e){return t=>{let n=e.length-1,r=lr(0,n,Math.floor(t*n)),i=lr(0,n,Math.ceil(t*n)),a=e[r],o=e[i],s=1/n;return Tr(a,o,(t-s*r)/s)}}function Dr(e){let[t,n,r,i]=dr(e),a=e=>{let t=lr(0,255,e).toString(16);return t.length===1?`0${t}`:t};return`#${a(t)}${a(n)}${a(r)}${i<1?a(Math.round(i*255)):``}`}function Or(){return Or=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Or.apply(null,arguments)}function kr(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function Ar(e,t){return Ar=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},Ar(e,t)}function jr(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,Ar(e,t)}function Mr(e){return Mr=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)},Mr(e)}function Nr(e){try{return Function.toString.call(e).indexOf(`[native code]`)!==-1}catch{return typeof e==`function`}}function Pr(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Pr=function(){return!!e})()}function Fr(e,t,n){if(Pr())return Reflect.construct.apply(null,arguments);var r=[null];r.push.apply(r,t);var i=new(e.bind.apply(e,r));return n&&Ar(i,n.prototype),i}function Ir(e){var t=typeof Map==`function`?new Map:void 0;return Ir=function(e){if(e===null||!Nr(e))return e;if(typeof e!=`function`)throw TypeError(`Super expression must either be null or a function`);if(t!==void 0){if(t.has(e))return t.get(e);t.set(e,n)}function n(){return Fr(e,arguments,Mr(this).constructor)}return n.prototype=Object.create(e.prototype,{constructor:{value:n,enumerable:!1,writable:!0,configurable:!0}}),Ar(n,e)},Ir(e)}function Lr(){var e;return e=arguments.length-1,e<0||arguments.length<=e?void 0:arguments[e]}function Rr(e){return-e}function zr(e,t){return e+t}function Br(e,t){return e-t}function Vr(e,t){return e*t}function Hr(e,t){return e/t}function Ur(){return Math.max.apply(Math,arguments)}function Wr(){return Math.min.apply(Math,arguments)}function Gr(){return Array.of.apply(Array,arguments)}var Kr={symbols:{"*":{infix:{symbol:`*`,f:Vr,notation:`infix`,precedence:4,rightToLeft:0,argCount:2},symbol:`*`,regSymbol:`\\*`},"/":{infix:{symbol:`/`,f:Hr,notation:`infix`,precedence:4,rightToLeft:0,argCount:2},symbol:`/`,regSymbol:`/`},"+":{infix:{symbol:`+`,f:zr,notation:`infix`,precedence:2,rightToLeft:0,argCount:2},prefix:{symbol:`+`,f:Lr,notation:`prefix`,precedence:3,rightToLeft:0,argCount:1},symbol:`+`,regSymbol:`\\+`},"-":{infix:{symbol:`-`,f:Br,notation:`infix`,precedence:2,rightToLeft:0,argCount:2},prefix:{symbol:`-`,f:Rr,notation:`prefix`,precedence:3,rightToLeft:0,argCount:1},symbol:`-`,regSymbol:`-`},",":{infix:{symbol:`,`,f:Gr,notation:`infix`,precedence:1,rightToLeft:0,argCount:2},symbol:`,`,regSymbol:`,`},"(":{prefix:{symbol:`(`,f:Lr,notation:`prefix`,precedence:0,rightToLeft:0,argCount:1},symbol:`(`,regSymbol:`\\(`},")":{postfix:{symbol:`)`,f:void 0,notation:`postfix`,precedence:0,rightToLeft:0,argCount:1},symbol:`)`,regSymbol:`\\)`},min:{func:{symbol:`min`,f:Wr,notation:`func`,precedence:0,rightToLeft:0,argCount:1},symbol:`min`,regSymbol:`min\\b`},max:{func:{symbol:`max`,f:Ur,notation:`func`,precedence:0,rightToLeft:0,argCount:1},symbol:`max`,regSymbol:`max\\b`}}},qr=function(e){jr(t,e);function t(t){return kr(e.call(this,`An error occurred. See https://github.com/styled-components/polished/blob/main/src/internalHelpers/errors.md#`+t+` for more information.`)||this)}return t}(Ir(Error)),Jr=/((?!\w)a|na|hc|mc|dg|me[r]?|xe|ni(?![a-zA-Z])|mm|cp|tp|xp|q(?!s)|hv|xamv|nimv|wv|sm|s(?!\D|$)|ged|darg?|nrut)/g;function Yr(e){var t={};return t.symbols=e?Or({},Kr.symbols,e.symbols):Or({},Kr.symbols),t}function Xr(e,t){var n,r=e.pop();return t.push(r.f.apply(r,(n=[]).concat.apply(n,t.splice(-r.argCount)))),r.precedence}function Zr(e,t){var n=Yr(t),r,i=[n.symbols[`(`].prefix],a=[],o=RegExp(`\\d+(?:\\.\\d+)?|`+Object.keys(n.symbols).map(function(e){return n.symbols[e]}).sort(function(e,t){return t.symbol.length-e.symbol.length}).map(function(e){return e.regSymbol}).join(`|`)+`|(\\S)`,`g`);o.lastIndex=0;var s=!1;do{r=o.exec(e);var c=r||[`)`,void 0],l=c[0],u=c[1],d=n.symbols[l],f=d&&!d.prefix&&!d.func,p=!d||!d.postfix&&!d.infix;if(u||(s?p:f))throw new qr(37,r?r.index:e.length,e);if(s){var m=d.postfix||d.infix;do{var h=i[i.length-1];if((m.precedence-h.precedence||h.rightToLeft)>0)break}while(Xr(i,a));s=m.notation===`postfix`,m.symbol!==`)`&&(i.push(m),s&&Xr(i,a))}else if(d){if(i.push(d.prefix||d.func),d.func&&(r=o.exec(e),!r||r[0]!==`(`))throw new qr(38,r?r.index:e.length,e)}else a.push(+l),s=!0}while(r&&i.length);if(i.length)throw new qr(39,r?r.index:e.length,e);if(r)throw new qr(40,r?r.index:e.length,e);return a.pop()}function Qr(e){return e.split(``).reverse().join(``)}function I(e,t){var n=Qr(e),r=n.match(Jr);if(r&&!r.every(function(e){return e===r[0]}))throw new qr(41);return``+Zr(Qr(n.replace(Jr,``)),t)+(r?Qr(r[0]):``)}function $r(e,t){return e.substr(-t.length)===t}var ei=/^([+-]?(?:\d+|\d*\.\d+))([a-z]*|%)$/;function ti(e){return typeof e==`string`&&e.match(ei)?parseFloat(e):e}var ni=function(e){return function(t,n){n===void 0&&(n=`16px`);var r=t,i=n;if(typeof t==`string`){if(!$r(t,`px`))throw new qr(69,e,t);r=ti(t)}if(typeof n==`string`){if(!$r(n,`px`))throw new qr(70,e,n);i=ti(n)}if(typeof r==`string`)throw new qr(71,t,e);if(typeof i==`string`)throw new qr(72,n,e);return``+r/i+e}}(`em`),ri=/^([+-]?(?:\d+|\d*\.\d+))([a-z]*|%)$/;function ii(e){if(typeof e!=`string`)return[e,``];var t=e.match(ri);return t?[parseFloat(e),t[2]]:[e,void 0]}function ai(){return{border:`0`,clip:`rect(0 0 0 0)`,height:`1px`,margin:`-1px`,overflow:`hidden`,padding:`0`,position:`absolute`,whiteSpace:`nowrap`,width:`1px`}}function oi(e){return Math.round(e*255)}function si(e,t,n){return oi(e)+`,`+oi(t)+`,`+oi(n)}function ci(e,t,n,r){if(r===void 0&&(r=si),t===0)return r(n,n,n);var i=(e%360+360)%360/60,a=(1-Math.abs(2*n-1))*t,o=a*(1-Math.abs(i%2-1)),s=0,c=0,l=0;i>=0&&i<1?(s=a,c=o):i>=1&&i<2?(s=o,c=a):i>=2&&i<3?(c=a,l=o):i>=3&&i<4?(c=o,l=a):i>=4&&i<5?(s=o,l=a):i>=5&&i<6&&(s=a,l=o);var u=n-a/2,d=s+u,f=c+u,p=l+u;return r(d,f,p)}var li={aliceblue:`f0f8ff`,antiquewhite:`faebd7`,aqua:`00ffff`,aquamarine:`7fffd4`,azure:`f0ffff`,beige:`f5f5dc`,bisque:`ffe4c4`,black:`000`,blanchedalmond:`ffebcd`,blue:`0000ff`,blueviolet:`8a2be2`,brown:`a52a2a`,burlywood:`deb887`,cadetblue:`5f9ea0`,chartreuse:`7fff00`,chocolate:`d2691e`,coral:`ff7f50`,cornflowerblue:`6495ed`,cornsilk:`fff8dc`,crimson:`dc143c`,cyan:`00ffff`,darkblue:`00008b`,darkcyan:`008b8b`,darkgoldenrod:`b8860b`,darkgray:`a9a9a9`,darkgreen:`006400`,darkgrey:`a9a9a9`,darkkhaki:`bdb76b`,darkmagenta:`8b008b`,darkolivegreen:`556b2f`,darkorange:`ff8c00`,darkorchid:`9932cc`,darkred:`8b0000`,darksalmon:`e9967a`,darkseagreen:`8fbc8f`,darkslateblue:`483d8b`,darkslategray:`2f4f4f`,darkslategrey:`2f4f4f`,darkturquoise:`00ced1`,darkviolet:`9400d3`,deeppink:`ff1493`,deepskyblue:`00bfff`,dimgray:`696969`,dimgrey:`696969`,dodgerblue:`1e90ff`,firebrick:`b22222`,floralwhite:`fffaf0`,forestgreen:`228b22`,fuchsia:`ff00ff`,gainsboro:`dcdcdc`,ghostwhite:`f8f8ff`,gold:`ffd700`,goldenrod:`daa520`,gray:`808080`,green:`008000`,greenyellow:`adff2f`,grey:`808080`,honeydew:`f0fff0`,hotpink:`ff69b4`,indianred:`cd5c5c`,indigo:`4b0082`,ivory:`fffff0`,khaki:`f0e68c`,lavender:`e6e6fa`,lavenderblush:`fff0f5`,lawngreen:`7cfc00`,lemonchiffon:`fffacd`,lightblue:`add8e6`,lightcoral:`f08080`,lightcyan:`e0ffff`,lightgoldenrodyellow:`fafad2`,lightgray:`d3d3d3`,lightgreen:`90ee90`,lightgrey:`d3d3d3`,lightpink:`ffb6c1`,lightsalmon:`ffa07a`,lightseagreen:`20b2aa`,lightskyblue:`87cefa`,lightslategray:`789`,lightslategrey:`789`,lightsteelblue:`b0c4de`,lightyellow:`ffffe0`,lime:`0f0`,limegreen:`32cd32`,linen:`faf0e6`,magenta:`f0f`,maroon:`800000`,mediumaquamarine:`66cdaa`,mediumblue:`0000cd`,mediumorchid:`ba55d3`,mediumpurple:`9370db`,mediumseagreen:`3cb371`,mediumslateblue:`7b68ee`,mediumspringgreen:`00fa9a`,mediumturquoise:`48d1cc`,mediumvioletred:`c71585`,midnightblue:`191970`,mintcream:`f5fffa`,mistyrose:`ffe4e1`,moccasin:`ffe4b5`,navajowhite:`ffdead`,navy:`000080`,oldlace:`fdf5e6`,olive:`808000`,olivedrab:`6b8e23`,orange:`ffa500`,orangered:`ff4500`,orchid:`da70d6`,palegoldenrod:`eee8aa`,palegreen:`98fb98`,paleturquoise:`afeeee`,palevioletred:`db7093`,papayawhip:`ffefd5`,peachpuff:`ffdab9`,peru:`cd853f`,pink:`ffc0cb`,plum:`dda0dd`,powderblue:`b0e0e6`,purple:`800080`,rebeccapurple:`639`,red:`f00`,rosybrown:`bc8f8f`,royalblue:`4169e1`,saddlebrown:`8b4513`,salmon:`fa8072`,sandybrown:`f4a460`,seagreen:`2e8b57`,seashell:`fff5ee`,sienna:`a0522d`,silver:`c0c0c0`,skyblue:`87ceeb`,slateblue:`6a5acd`,slategray:`708090`,slategrey:`708090`,snow:`fffafa`,springgreen:`00ff7f`,steelblue:`4682b4`,tan:`d2b48c`,teal:`008080`,thistle:`d8bfd8`,tomato:`ff6347`,turquoise:`40e0d0`,violet:`ee82ee`,wheat:`f5deb3`,white:`fff`,whitesmoke:`f5f5f5`,yellow:`ff0`,yellowgreen:`9acd32`};function ui(e){if(typeof e!=`string`)return e;var t=e.toLowerCase();return li[t]?`#`+li[t]:e}var di=/^#[a-fA-F0-9]{6}$/,fi=/^#[a-fA-F0-9]{8}$/,pi=/^#[a-fA-F0-9]{3}$/,mi=/^#[a-fA-F0-9]{4}$/,hi=/^rgb\(\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*\)$/i,gi=/^rgb(?:a)?\(\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,|\/)\s*([-+]?\d*[.]?\d+[%]?)\s*\)$/i,_i=/^hsl\(\s*(\d{0,3}[.]?[0-9]+(?:deg)?)\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*\)$/i,vi=/^hsl(?:a)?\(\s*(\d{0,3}[.]?[0-9]+(?:deg)?)\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,|\/)\s*([-+]?\d*[.]?\d+[%]?)\s*\)$/i;function yi(e){if(typeof e!=`string`)throw new qr(3);var t=ui(e);if(t.match(di))return{red:parseInt(``+t[1]+t[2],16),green:parseInt(``+t[3]+t[4],16),blue:parseInt(``+t[5]+t[6],16)};if(t.match(fi)){var n=parseFloat((parseInt(``+t[7]+t[8],16)/255).toFixed(2));return{red:parseInt(``+t[1]+t[2],16),green:parseInt(``+t[3]+t[4],16),blue:parseInt(``+t[5]+t[6],16),alpha:n}}if(t.match(pi))return{red:parseInt(``+t[1]+t[1],16),green:parseInt(``+t[2]+t[2],16),blue:parseInt(``+t[3]+t[3],16)};if(t.match(mi)){var r=parseFloat((parseInt(``+t[4]+t[4],16)/255).toFixed(2));return{red:parseInt(``+t[1]+t[1],16),green:parseInt(``+t[2]+t[2],16),blue:parseInt(``+t[3]+t[3],16),alpha:r}}var i=hi.exec(t);if(i)return{red:parseInt(``+i[1],10),green:parseInt(``+i[2],10),blue:parseInt(``+i[3],10)};var a=gi.exec(t.substring(0,50));if(a)return{red:parseInt(``+a[1],10),green:parseInt(``+a[2],10),blue:parseInt(``+a[3],10),alpha:parseFloat(``+a[4])>1?parseFloat(``+a[4])/100:parseFloat(``+a[4])};var o=_i.exec(t);if(o){var s=`rgb(`+ci(parseInt(``+o[1],10),parseInt(``+o[2],10)/100,parseInt(``+o[3],10)/100)+`)`,c=hi.exec(s);if(!c)throw new qr(4,t,s);return{red:parseInt(``+c[1],10),green:parseInt(``+c[2],10),blue:parseInt(``+c[3],10)}}var l=vi.exec(t.substring(0,50));if(l){var u=`rgb(`+ci(parseInt(``+l[1],10),parseInt(``+l[2],10)/100,parseInt(``+l[3],10)/100)+`)`,d=hi.exec(u);if(!d)throw new qr(4,t,u);return{red:parseInt(``+d[1],10),green:parseInt(``+d[2],10),blue:parseInt(``+d[3],10),alpha:parseFloat(``+l[4])>1?parseFloat(``+l[4])/100:parseFloat(``+l[4])}}throw new qr(5)}function bi(e){var t=e.red/255,n=e.green/255,r=e.blue/255,i=Math.max(t,n,r),a=Math.min(t,n,r),o=(i+a)/2;if(i===a)return e.alpha===void 0?{hue:0,saturation:0,lightness:o}:{hue:0,saturation:0,lightness:o,alpha:e.alpha};var s,c=i-a,l=o>.5?c/(2-i-a):c/(i+a);switch(i){case t:s=(n-r)/c+(n<r?6:0);break;case n:s=(r-t)/c+2;break;default:s=(t-n)/c+4;break}return s*=60,e.alpha===void 0?{hue:s,saturation:l,lightness:o}:{hue:s,saturation:l,lightness:o,alpha:e.alpha}}function xi(e){return bi(yi(e))}var Si=function(e){return e.length===7&&e[1]===e[2]&&e[3]===e[4]&&e[5]===e[6]?`#`+e[1]+e[3]+e[5]:e};function Ci(e){var t=e.toString(16);return t.length===1?`0`+t:t}function wi(e){return Ci(Math.round(e*255))}function Ti(e,t,n){return Si(`#`+wi(e)+wi(t)+wi(n))}function Ei(e,t,n){return ci(e,t,n,Ti)}function Di(e,t,n){if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`)return Ei(e,t,n);if(typeof e==`object`&&t===void 0&&n===void 0)return Ei(e.hue,e.saturation,e.lightness);throw new qr(1)}function Oi(e,t,n,r){if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`&&typeof r==`number`)return r>=1?Ei(e,t,n):`rgba(`+ci(e,t,n)+`,`+r+`)`;if(typeof e==`object`&&t===void 0&&n===void 0&&r===void 0)return e.alpha>=1?Ei(e.hue,e.saturation,e.lightness):`rgba(`+ci(e.hue,e.saturation,e.lightness)+`,`+e.alpha+`)`;throw new qr(2)}function ki(e,t,n){if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`)return Si(`#`+Ci(e)+Ci(t)+Ci(n));if(typeof e==`object`&&t===void 0&&n===void 0)return Si(`#`+Ci(e.red)+Ci(e.green)+Ci(e.blue));throw new qr(6)}function Ai(e,t,n,r){if(typeof e==`string`&&typeof t==`number`){var i=yi(e);return`rgba(`+i.red+`,`+i.green+`,`+i.blue+`,`+t+`)`}else if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`&&typeof r==`number`)return r>=1?ki(e,t,n):`rgba(`+e+`,`+t+`,`+n+`,`+r+`)`;else if(typeof e==`object`&&t===void 0&&n===void 0&&r===void 0)return e.alpha>=1?ki(e.red,e.green,e.blue):`rgba(`+e.red+`,`+e.green+`,`+e.blue+`,`+e.alpha+`)`;throw new qr(7)}var ji=function(e){return typeof e.red==`number`&&typeof e.green==`number`&&typeof e.blue==`number`&&(typeof e.alpha!=`number`||e.alpha===void 0)},Mi=function(e){return typeof e.red==`number`&&typeof e.green==`number`&&typeof e.blue==`number`&&typeof e.alpha==`number`},Ni=function(e){return typeof e.hue==`number`&&typeof e.saturation==`number`&&typeof e.lightness==`number`&&(typeof e.alpha!=`number`||e.alpha===void 0)},Pi=function(e){return typeof e.hue==`number`&&typeof e.saturation==`number`&&typeof e.lightness==`number`&&typeof e.alpha==`number`};function Fi(e){if(typeof e!=`object`)throw new qr(8);if(Mi(e))return Ai(e);if(ji(e))return ki(e);if(Pi(e))return Oi(e);if(Ni(e))return Di(e);throw new qr(8)}function Ii(e,t,n){return function(){var r=n.concat(Array.prototype.slice.call(arguments));return r.length>=t?e.apply(this,r):Ii(e,t,r)}}function Li(e){return Ii(e,e.length,[])}function Ri(e,t){if(t===`transparent`)return t;var n=xi(t);return Fi(Or({},n,{hue:n.hue+parseFloat(e)}))}Li(Ri);function zi(e,t,n){return Math.max(e,Math.min(t,n))}function Bi(e,t){if(t===`transparent`)return t;var n=xi(t);return Fi(Or({},n,{lightness:zi(0,1,n.lightness-parseFloat(e))}))}var Vi=Li(Bi);function Hi(e,t){if(t===`transparent`)return t;var n=xi(t);return Fi(Or({},n,{saturation:zi(0,1,n.saturation-parseFloat(e))}))}Li(Hi);function Ui(e){if(e===`transparent`)return 0;var t=yi(e),n=Object.keys(t).map(function(e){var n=t[e]/255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4}),r=n[0],i=n[1],a=n[2];return parseFloat((.2126*r+.7152*i+.0722*a).toFixed(3))}function Wi(e,t){var n=Ui(e),r=Ui(t);return parseFloat((n>r?(n+.05)/(r+.05):(r+.05)/(n+.05)).toFixed(2))}function Gi(e,t){if(t===`transparent`)return t;var n=xi(t);return Fi(Or({},n,{lightness:zi(0,1,n.lightness+parseFloat(e))}))}var Ki=Li(Gi);function qi(e,t,n){if(t===`transparent`)return n;if(n===`transparent`)return t;if(e===0)return n;var r=yi(t),i=Or({},r,{alpha:typeof r.alpha==`number`?r.alpha:1}),a=yi(n),o=Or({},a,{alpha:typeof a.alpha==`number`?a.alpha:1}),s=i.alpha-o.alpha,c=parseFloat(e)*2-1,l=((c*s===-1?c:c+s)/(1+c*s)+1)/2,u=1-l;return Ai({red:Math.floor(i.red*l+o.red*u),green:Math.floor(i.green*l+o.green*u),blue:Math.floor(i.blue*l+o.blue*u),alpha:i.alpha*parseFloat(e)+o.alpha*(1-parseFloat(e))})}var Ji=Li(qi);function Yi(e,t){if(t===`transparent`)return t;var n=yi(t);return Ai(Or({},n,{alpha:zi(0,1,((typeof n.alpha==`number`?n.alpha:1)*100+parseFloat(e)*100)/100)}))}Li(Yi);var Xi=`#000`,Zi=`#fff`;function L(e,t,n,r){t===void 0&&(t=Xi),n===void 0&&(n=Zi),r===void 0&&(r=!0);var i=Ui(e)>.179,a=i?t:n;return!r||Wi(e,a)>=4.5?a:i?Xi:Zi}function R(e,t){if(t===`transparent`)return t;var n=xi(t);return Fi(Or({},n,{saturation:zi(0,1,n.saturation+parseFloat(e))}))}Li(R);function Qi(e,t){return t===`transparent`?t:Fi(Or({},xi(t),{hue:parseFloat(e)}))}Li(Qi);function $i(e,t){return t===`transparent`?t:Fi(Or({},xi(t),{lightness:parseFloat(e)}))}Li($i);function ea(e,t){return t===`transparent`?t:Fi(Or({},xi(t),{saturation:parseFloat(e)}))}Li(ea);function ta(e,t){return t===`transparent`?t:Ji(parseFloat(e),`rgb(0, 0, 0)`,t)}Li(ta);function na(e,t){return t===`transparent`?t:Ji(parseFloat(e),`rgb(255, 255, 255)`,t)}Li(na);function ra(e,t){if(t===`transparent`)return t;var n=yi(t);return Ai(Or({},n,{alpha:zi(0,1,((typeof n.alpha==`number`?n.alpha:1)*100-parseFloat(e)*100).toFixed(2)/100)}))}Li(ra);var ia=t(((e,t)=>{var n=`__lodash_hash_undefined__`,r=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,i=/^\w*$/,a=/^\./,o=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,s=/[\\^$.*+?()[\]{}|]/g,c=/\\(\\)?/g,l=/^\[object .+?Constructor\]$/,u=typeof global==`object`&&global&&global.Object===Object&&global,d=typeof self==`object`&&self&&self.Object===Object&&self,f=u||d||Function(`return this`)();function p(e,t){return e?.[t]}function m(e){var t=!1;if(e!=null&&typeof e.toString!=`function`)try{t=!!(e+``)}catch{}return t}var h=Array.prototype,g=Function.prototype,_=Object.prototype,v=f[`__core-js_shared__`],y=function(){var e=/[^.]+$/.exec(v&&v.keys&&v.keys.IE_PROTO||``);return e?`Symbol(src)_1.`+e:``}(),b=g.toString,x=_.hasOwnProperty,S=_.toString,C=RegExp(`^`+b.call(x).replace(s,`\\$&`).replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,`$1.*?`)+`$`),w=f.Symbol,T=h.splice,ee=Ce(f,`Map`),E=Ce(Object,`create`),te=w?w.prototype:void 0,ne=te?te.toString:void 0;function D(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function re(){this.__data__=E?E(null):{}}function ie(e){return this.has(e)&&delete this.__data__[e]}function ae(e){var t=this.__data__;if(E){var r=t[e];return r===n?void 0:r}return x.call(t,e)?t[e]:void 0}function O(e){var t=this.__data__;return E?t[e]!==void 0:x.call(t,e)}function oe(e,t){var r=this.__data__;return r[e]=E&&t===void 0?n:t,this}D.prototype.clear=re,D.prototype.delete=ie,D.prototype.get=ae,D.prototype.has=O,D.prototype.set=oe;function se(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function ce(){this.__data__=[]}function k(e){var t=this.__data__,n=_e(t,e);return n<0?!1:(n==t.length-1?t.pop():T.call(t,n,1),!0)}function A(e){var t=this.__data__,n=_e(t,e);return n<0?void 0:t[n][1]}function le(e){return _e(this.__data__,e)>-1}function ue(e,t){var n=this.__data__,r=_e(n,e);return r<0?n.push([e,t]):n[r][1]=t,this}se.prototype.clear=ce,se.prototype.delete=k,se.prototype.get=A,se.prototype.has=le,se.prototype.set=ue;function de(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function fe(){this.__data__={hash:new D,map:new(ee||se),string:new D}}function pe(e){return Se(this,e).delete(e)}function me(e){return Se(this,e).get(e)}function he(e){return Se(this,e).has(e)}function ge(e,t){return Se(this,e).set(e,t),this}de.prototype.clear=fe,de.prototype.delete=pe,de.prototype.get=me,de.prototype.has=he,de.prototype.set=ge;function _e(e,t){for(var n=e.length;n--;)if(je(e[n][0],t))return n;return-1}function ve(e,t){t=we(t,e)?[t]:xe(t);for(var n=0,r=t.length;e!=null&&n<r;)e=e[Oe(t[n++])];return n&&n==r?e:void 0}function ye(e){return!Pe(e)||Ee(e)?!1:(Ne(e)||m(e)?C:l).test(ke(e))}function be(e){if(typeof e==`string`)return e;if(Ie(e))return ne?ne.call(e):``;var t=e+``;return t==`0`&&1/e==-1/0?`-0`:t}function xe(e){return Me(e)?e:De(e)}function Se(e,t){var n=e.__data__;return Te(t)?n[typeof t==`string`?`string`:`hash`]:n.map}function Ce(e,t){var n=p(e,t);return ye(n)?n:void 0}function we(e,t){if(Me(e))return!1;var n=typeof e;return n==`number`||n==`symbol`||n==`boolean`||e==null||Ie(e)?!0:i.test(e)||!r.test(e)||t!=null&&e in Object(t)}function Te(e){var t=typeof e;return t==`string`||t==`number`||t==`symbol`||t==`boolean`?e!==`__proto__`:e===null}function Ee(e){return!!y&&y in e}var De=Ae(function(e){e=Le(e);var t=[];return a.test(e)&&t.push(``),e.replace(o,function(e,n,r,i){t.push(r?i.replace(c,`$1`):n||e)}),t});function Oe(e){if(typeof e==`string`||Ie(e))return e;var t=e+``;return t==`0`&&1/e==-1/0?`-0`:t}function ke(e){if(e!=null){try{return b.call(e)}catch{}try{return e+``}catch{}}return``}function Ae(e,t){if(typeof e!=`function`||t&&typeof t!=`function`)throw TypeError(`Expected a function`);var n=function(){var r=arguments,i=t?t.apply(this,r):r[0],a=n.cache;if(a.has(i))return a.get(i);var o=e.apply(this,r);return n.cache=a.set(i,o),o};return n.cache=new(Ae.Cache||de),n}Ae.Cache=de;function je(e,t){return e===t||e!==e&&t!==t}var Me=Array.isArray;function Ne(e){var t=Pe(e)?S.call(e):``;return t==`[object Function]`||t==`[object GeneratorFunction]`}function Pe(e){var t=typeof e;return!!e&&(t==`object`||t==`function`)}function Fe(e){return!!e&&typeof e==`object`}function Ie(e){return typeof e==`symbol`||Fe(e)&&S.call(e)==`[object Symbol]`}function Le(e){return e==null?``:be(e)}function j(e,t,n){var r=e==null?void 0:ve(e,t);return r===void 0?n:r}t.exports=j})),aa=t(((e,t)=>{var n=`__lodash_hash_undefined__`,r=/[\\^$.*+?()[\]{}|]/g,i=/^\[object .+?Constructor\]$/,a=typeof global==`object`&&global&&global.Object===Object&&global,o=typeof self==`object`&&self&&self.Object===Object&&self,s=a||o||Function(`return this`)();function c(e,t){return e?.[t]}function l(e){var t=!1;if(e!=null&&typeof e.toString!=`function`)try{t=!!(e+``)}catch{}return t}var u=Array.prototype,d=Function.prototype,f=Object.prototype,p=s[`__core-js_shared__`],m=function(){var e=/[^.]+$/.exec(p&&p.keys&&p.keys.IE_PROTO||``);return e?`Symbol(src)_1.`+e:``}(),h=d.toString,g=f.hasOwnProperty,_=f.toString,v=RegExp(`^`+h.call(g).replace(r,`\\$&`).replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,`$1.*?`)+`$`),y=u.splice,b=fe(s,`Map`),x=fe(Object,`create`);function S(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function C(){this.__data__=x?x(null):{}}function w(e){return this.has(e)&&delete this.__data__[e]}function T(e){var t=this.__data__;if(x){var r=t[e];return r===n?void 0:r}return g.call(t,e)?t[e]:void 0}function ee(e){var t=this.__data__;return x?t[e]!==void 0:g.call(t,e)}function E(e,t){var r=this.__data__;return r[e]=x&&t===void 0?n:t,this}S.prototype.clear=C,S.prototype.delete=w,S.prototype.get=T,S.prototype.has=ee,S.prototype.set=E;function te(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function ne(){this.__data__=[]}function D(e){var t=this.__data__,n=le(t,e);return n<0?!1:(n==t.length-1?t.pop():y.call(t,n,1),!0)}function re(e){var t=this.__data__,n=le(t,e);return n<0?void 0:t[n][1]}function ie(e){return le(this.__data__,e)>-1}function ae(e,t){var n=this.__data__,r=le(n,e);return r<0?n.push([e,t]):n[r][1]=t,this}te.prototype.clear=ne,te.prototype.delete=D,te.prototype.get=re,te.prototype.has=ie,te.prototype.set=ae;function O(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function oe(){this.__data__={hash:new S,map:new(b||te),string:new S}}function se(e){return de(this,e).delete(e)}function ce(e){return de(this,e).get(e)}function k(e){return de(this,e).has(e)}function A(e,t){return de(this,e).set(e,t),this}O.prototype.clear=oe,O.prototype.delete=se,O.prototype.get=ce,O.prototype.has=k,O.prototype.set=A;function le(e,t){for(var n=e.length;n--;)if(_e(e[n][0],t))return n;return-1}function ue(e){return!ye(e)||me(e)?!1:(ve(e)||l(e)?v:i).test(he(e))}function de(e,t){var n=e.__data__;return pe(t)?n[typeof t==`string`?`string`:`hash`]:n.map}function fe(e,t){var n=c(e,t);return ue(n)?n:void 0}function pe(e){var t=typeof e;return t==`string`||t==`number`||t==`symbol`||t==`boolean`?e!==`__proto__`:e===null}function me(e){return!!m&&m in e}function he(e){if(e!=null){try{return h.call(e)}catch{}try{return e+``}catch{}}return``}function ge(e,t){if(typeof e!=`function`||t&&typeof t!=`function`)throw TypeError(`Expected a function`);var n=function(){var r=arguments,i=t?t.apply(this,r):r[0],a=n.cache;if(a.has(i))return a.get(i);var o=e.apply(this,r);return n.cache=a.set(i,o),o};return n.cache=new(ge.Cache||O),n}ge.Cache=O;function _e(e,t){return e===t||e!==e&&t!==t}function ve(e){var t=ye(e)?_.call(e):``;return t==`[object Function]`||t==`[object GeneratorFunction]`}function ye(e){var t=typeof e;return!!e&&(t==`object`||t==`function`)}t.exports=ge})),oa=e(ia()),sa=e(aa()),ca=(e,t,n)=>{if(t!==n){let r=Math.abs(t-n)/100*.05;return t>n?Vi(r,e):Ki(r,e)}return e},la=(e,t,n,r)=>{let i;if(e===void 0)i=r===`dark`?n===void 0?600:500:700;else if(i=parseInt(e.toString(),10),isNaN(i))throw TypeError(`Error: unexpected '${typeof e}' type for color shade "${e}"`);return i+(t||0)},ua=(e,t,n,r,i)=>{let a=la(t,n,r,i),o=e[a];if(!o){let t=Object.keys(e).map(e=>parseInt(e,10)).reduce((e,t)=>Math.abs(t-a)<Math.abs(e-a)?t:e);o=ca(e[t],a,t)}return o},da=e=>{let t=[`currentcolor`,`inherit`,`transparent`].includes(e);if(!t)try{t=!!dr(e)}catch{t=!1}return t};function fa(e,t,n=0){if(typeof e!=`number`||isNaN(e))throw Error(`Target must be a number.`);if(!Array.isArray(t))throw Error(`Second argument must be an array.`);let r=n,i=t.length-1;if(e<t[r])return r;if(e>t[i])return i;for(;r<=i;){let n=Math.floor((r+i)/2);if(t[n]===e)return n;t[n]<e?r=n+1:i=n-1}return t[r]-e<e-t[i]?r:i}var pa={100:1.08,200:1.2,300:1.35,400:2,500:2.8,600:3.3,700:5,800:10,900:13,1e3:16,1100:17.5,1200:19},ma=(0,sa.default)(e=>{let t=Er(`#FFF`,e,`#000`),n=e=>t(e/200),r=[],i=[];for(let e=0;e<=200;e++){let t=Dr(n(e));r.push(t),i.push(Wi(`#FFF`,t))}let a={},o=0;for(let e in pa)if(Object.prototype.hasOwnProperty.call(pa,e)){let t=pa[e],n=fa(t,i,o);o=n+1,a[e]=r[n]}return a}),ha=(e,t,n,r,i,a,o,s)=>{let c,l=e[i]||i;if(Object.prototype.hasOwnProperty.call(t,l)&&(l=t[l]),typeof l==`object`?c=ua(l,a,o,s,r):da(l)&&(a===void 0?c=l:(l=ma(l),c=ua(l,a,o,s,r))),c&&s){let e=s>1?n[s]:s;if(e===void 0)throw Error("Error: invalid `transparency` parameter");c=Ai(c,e)}return c},ga=(e,t)=>{let n=(0,oa.default)(e,t);if(typeof n==`string`)return n;throw n===void 0?ReferenceError(`Error: color variable '${t}' is not defined`):TypeError(`Error: unexpected '${typeof n}' type for color variable "${t}"`)},_a=e=>{let t;try{let[n,r,i,a]=dr(e);t={property:Dr(`rgb(${n}, ${r}, ${i})`),transparency:a}}catch{let n=/rgba\s*\(\s*(?<property>[#\w.]+)\s*,\s*(?<alpha>[\w.]+)\s*\)/gu.exec(e);if(n&&n.groups)t={property:n.groups.property,transparency:parseFloat(n.groups.alpha)};else throw Error(`Error: invalid \`rgba\` value "${e}"`)}return t},va=(e,t,n)=>{let r={},i=ga(t,e);if(i.startsWith(`rgba`)){let e=_a(i);i=e.property,r.transparency=e.transparency}let[a,o]=i.split(/\.(?<value>.*)/u);return a===`palette`?r.hue=ga(n,o):(r.hue=a,o!==void 0&&(r.shade=parseInt(o,10))),r},ya=new WeakMap,ba={colors:0,palette:0,opacity:0};ya.set(cr.colors,ba.colors),ya.set(cr.palette,ba.palette),ya.set(cr.opacity,ba.opacity);var xa=({dark:e,hue:t,light:n,offset:r,shade:i,theme:a,transparency:o,variable:s})=>{let c;a.colors&&(c=ya.get(a.colors),c===void 0&&(c=++ba.colors,ya.set(a.colors,c)));let l;a.opacity&&(l=ya.get(a.opacity),l===void 0&&(l=++ba.opacity,ya.set(a.opacity,l)));let u;a.palette&&(u=ya.get(a.palette),u===void 0&&(u=++ba.palette,ya.set(a.palette,u)));let d=`{${c},${u},${l}}`;return s!==void 0&&(d+=`,${s}`),t!==void 0&&(d+=`,${t}`),i!==void 0&&(d+=`,${i}`),r!==void 0&&(d+=`,${r}`),o!==void 0&&(d+=`,${o}`),e!==void 0&&(d+=`,${JSON.stringify(e)}`),n!==void 0&&(d+=`,${JSON.stringify(n)}`),d},z=(0,sa.default)(({dark:e,hue:t,light:n,offset:r,shade:i,theme:a,transparency:o,variable:s})=>{let c,l=a.palette&&Object.keys(a.palette).length>0?a.palette:cr.palette,{base:u,variables:d,...f}=a.colors&&Object.keys(a.colors).length>0?a.colors:cr.colors,p=u===`dark`?`dark`:`light`,m=p===`dark`?e:n,h=m?.hue||t,g=m?.shade===void 0?i:m.shade,_=m?.offset===void 0?r:m.offset,v=m?.transparency===void 0?o:m.transparency;if(s){let e=va(s,d?.[p]?d[p]:cr.colors.variables[p],l);h=e.hue,g=e.shade,v=v===void 0?e.transparency:v}if(h&&(c=ha(f,l,a.opacity&&Object.keys(a.opacity).length>0?a.opacity:cr.opacity,p,h,g,_,v)),c===void 0)throw Error("Error: invalid `getColor` parameters");return c},({dark:e,hue:t,light:n,offset:r,shade:i,theme:a,transparency:o,variable:s})=>xa({dark:e,hue:t,light:n,offset:r,shade:i,theme:a,transparency:o,variable:s})),Sa={black:`#000`,white:`#fff`,product:{support:`#00a656`,message:`#37b8af`,explore:`#30aabc`,gather:`#f6c8be`,guide:`#eb4962`,connect:`#ff6224`,chat:`#f79a3e`,talk:`#efc93d`,sell:`#c38f00`},grey:{100:`#f8f9f9`,200:`#e9ebed`,300:`#d8dcde`,400:`#c2c8cc`,500:`#87929d`,600:`#68737d`,700:`#49545c`,800:`#2f3941`},blue:{100:`#edf7ff`,200:`#cee2f2`,300:`#adcce4`,400:`#5293c7`,500:`#337fbd`,600:`#1f73b7`,700:`#144a75`,800:`#0f3554`},red:{100:`#fff0f1`,200:`#f5d5d8`,300:`#f5b5ba`,400:`#e35b66`,500:`#d93f4c`,600:`#cc3340`,700:`#8c232c`,800:`#681219`},yellow:{100:`#fff7ed`,200:`#ffeedb`,300:`#fed6a8`,400:`#ffb057`,500:`#f79a3e`,600:`#ed8f1c`,700:`#ad5918`,800:`#703815`},green:{100:`#edf8f4`,200:`#d1e8df`,300:`#aecfc2`,400:`#5eae91`,500:`#228f67`,600:`#038153`,700:`#186146`,800:`#0b3b29`},kale:{100:`#f5fcfc`,200:`#daeded`,300:`#bdd9d7`,400:`#90bbbb`,500:`#498283`,600:`#17494d`,700:`#03363d`,800:`#012b30`},fuschia:{400:`#d653c2`,600:`#a81897`,M400:`#cf62a8`,M600:`#a8458c`},pink:{400:`#ec4d63`,600:`#d42054`,M400:`#d57287`,M600:`#b23a5d`},crimson:{400:`#e34f32`,600:`#c72a1c`,M400:`#cc6c5b`,M600:`#b24a3c`},orange:{400:`#de701d`,600:`#bf5000`,M400:`#d4772c`,M600:`#b35827`},lemon:{400:`#ffd424`,600:`#ffbb10`,M400:`#e7a500`,M600:`#c38f00`},lime:{400:`#43b324`,600:`#2e8200`,M400:`#519e2d`,M600:`#47782c`},mint:{400:`#00a656`,600:`#058541`,M400:`#299c66`,M600:`#2e8057`},teal:{400:`#02a191`,600:`#028079`,M400:`#2d9e8f`,M600:`#3c7873`},azure:{400:`#3091ec`,600:`#1371d6`,M400:`#5f8dcf`,M600:`#3a70b2`},royal:{400:`#5d7df5`,600:`#3353e2`,M400:`#7986d8`,M600:`#4b61c3`},purple:{400:`#b552e2`,600:`#6a27b8`,M400:`#b072cc`,M600:`#9358b0`}},Ca=(e,t,n)=>{if(t!==n){let r=Math.abs(t-n)/100*.05;return t>n?Vi(r,e):Ki(r,e)}return e},wa=new WeakMap,Ta={colors:0,palette:0};wa.set(cr.colors,Ta.colors),wa.set(cr.palette,Ta.palette);var Ea=({hue:e,shade:t,theme:n,transparency:r})=>{let i=`${typeof e==`object`?JSON.stringify(e):e}`;if(t!==void 0&&(i+=`,${t}`),n!==void 0){let e;n.colors&&(e=wa.get(n.colors),e===void 0&&(e=++Ta.colors,wa.set(n.colors,e)));let t;n.palette&&(t=wa.get(n.palette),t===void 0&&(t=++Ta.palette,wa.set(n.palette,t))),i+=`,{${e},${t}}`}return r!==void 0&&(i+=`,${r}`),i},Da=(0,sa.default)((e,t=600,n,r)=>{let i;if(isNaN(t))return;let a={background:Sa.white,foreground:Sa.grey[800],...n&&n.palette?{...n.palette,...Sa}:{...cr.palette,...Sa}},o=n&&n.colors?n.colors:cr.colors,s;if(s=typeof e==`string`&&o[e]||e,Object.prototype.hasOwnProperty.call(a,s)&&(s=a[s]),typeof s==`object`){if(i=s[t],!i){let e=Object.keys(s).map(e=>parseInt(e,10)).reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e);i=Ca(s[e],t,e)}}else i=Ca(s,t,600);return r&&(i=Ai(i,r)),i},(e,t,n,r)=>Ea({hue:e,shade:t,theme:n,transparency:r})),Oa=({boxShadow:e,inset:t=!1,color:n={variable:`border.primaryEmphasis`},shadowWidth:r=`md`,spacerColor:i={variable:`background.default`},spacerWidth:a=`xs`,theme:o=cr,...s})=>{let c=s,l=c.hue?Da(c.hue,c.shade,o):z({...n,theme:o}),u=o.shadows[r](l);if(a===null)return`${t?`inset`:``} ${u}`;let d=c.spacerHue?Da(c.spacerHue,c.spacerShade,o):z({...i,theme:o}),f=`
    ${t?`inset`:``} ${o.shadows[a](d)},
    ${t?`inset`:``} ${u}`;return e?`${f}, ${e}`:f},B=({theme:e,value:t})=>z(/^[a-z]+\.[a-z]+$/giu.test(t)?{variable:t,theme:e}:{hue:t,theme:e});function ka(e,t){let[n,r]=ii(e.toString()),[i,a]=ii(t.toString());if(r&&r!==`px`)throw Error(`Unexpected \`height\` with '${r}' units.`);if(a&&a!==`px`)throw Error(`Unexpected \`fontSize\` with '${a}' units.`);return n/i}var Aa=(e,t,n,r,i=!0)=>{let a=i?t[n]:void 0;return(0,j.useMemo)(()=>{if(i){if(n===`children`)throw Error("Error: `children` is not a valid `useText` prop.");if(a===null||a===``)throw Error(e.displayName?`Error: you must provide a valid \`${n}\` text value for <${e.displayName}>.`:`Error: you must provide a valid \`${n}\` text value.`);if(a===void 0)return r}return a},[e.displayName,a,n,r,i])},ja=`&:focus-visible`,Ma=({condition:e=!0,selector:t=ja,shadowWidth:n=`md`,spacerWidth:r=`xs`,styles:{boxShadow:i,...a}={},theme:o,...s})=>{let c=e?Oa({boxShadow:i,shadowWidth:n,spacerWidth:r,theme:o,...s}):i,l,u;return r===null?l=o.shadowWidths[n]:(l=`${I(`${o.shadowWidths[n]} - ${o.shadowWidths[r]}`)} solid transparent`,u=o.shadowWidths[r]),N([`&:focus{outline:none;}`,`{outline:`,`;outline-offset:`,`;box-shadow:`,`;`,`}`],t,l,u,c,a)},Na=P(({children:e,theme:t,...n})=>(0,j.cloneElement)(j.Children.only(e),n)).withConfig({displayName:`StyledBaseIcon`,componentId:`sc-1moykgb-0`})([``]),Pa=t((e=>{var t=r(),n=Symbol.for(`react.element`),i=Symbol.for(`react.fragment`),a=Object.prototype.hasOwnProperty,o=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,s={key:!0,ref:!0,__self:!0,__source:!0};function c(e,t,r){var i,c={},l=null,u=null;for(i in r!==void 0&&(l=``+r),t.key!==void 0&&(l=``+t.key),t.ref!==void 0&&(u=t.ref),t)a.call(t,i)&&!s.hasOwnProperty(i)&&(c[i]=t[i]);if(e&&e.defaultProps)for(i in t=e.defaultProps,t)c[i]===void 0&&(c[i]=t[i]);return{$$typeof:n,type:e,key:l,ref:u,props:c,_owner:o.current}}e.Fragment=i,e.jsx=c,e.jsxs=c})),Fa=t(((e,t)=>{t.exports=Pa()})),V=e(Un()),Ia=[`small`,`medium`,`large`];[...Ia];var La=`typography.font`;[...Ia];var Ra={small:`sm`,medium:`md`,large:`lg`,extralarge:`xl`,"2xlarge":`xxl`,"3xlarge":`xxxl`},za=({$hue:e,$isBold:t,$isMonospace:n,$size:r,theme:i})=>{let a=r??`inherit`,o=n&&[`inherit`,`small`,`medium`,`large`].indexOf(a)!==-1,s=o&&i.fonts.mono,c=i.rtl?`rtl`:`ltr`,l=e?B({theme:i,value:e}):void 0,u,d,f;if(o)if(a===`inherit`)u=`calc(1em - 1px)`,f=`normal`;else{let e=Ra[a];u=I(`${i.fontSizes[e]} - 1px`),f=I(`${i.lineHeights[e]} - 1px`)}else if(a!==`inherit`){let e=Ra[a];u=i.fontSizes[e],f=i.lineHeights[e]}return t===!0?d=i.fontWeights.semibold:(t===!1||a!==`inherit`)&&(d=i.fontWeights.regular),N([`transition:color 0.1s ease-in-out;line-height:`,`;color:`,`;font-family:`,`;font-size:`,`;font-weight:`,`;direction:`,`;`],f,l,s,u,d,c)},Ba=P.div.attrs(()=>({"data-garden-id":La,"data-garden-version":`9.16.1`})).withConfig({displayName:`StyledFont`,componentId:`sc-1iildbo-0`})([``,`;&[hidden]{display:inline;`,`;}`,`;`],e=>!e.hidden&&za(e),ai(),F),Va=`typography.icon`,Ha=e=>{let t=e.$isStart&&`${e.theme.space.base*2}px`,n=e.theme.iconSizes.md;return N([`margin-`,`:`,`;width:`,`;height:`,`;`],e.theme.rtl?`left`:`right`,t,n,n)},Ua=P(Na).attrs({"data-garden-id":Va,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledIcon`,componentId:`sc-10rfb5b-0`})([`position:relative;top:-1px;vertical-align:middle;`,`;`,`;`],e=>Ha(e),F),Wa=(0,j.forwardRef)(({isBold:e,isMonospace:t,tag:n=`div`,...r},i)=>j.createElement(Ba,Object.assign({$isBold:e,$isMonospace:t,as:n,ref:i,$size:`small`},r)));Wa.displayName=`SM`,Wa.propTypes={tag:V.default.any,isBold:V.default.bool,isMonospace:V.default.bool};var Ga=(0,j.forwardRef)(({isBold:e,isMonospace:t,tag:n=`div`,...r},i)=>j.createElement(Ba,Object.assign({$isBold:e,$isMonospace:t,$size:`medium`,as:n,ref:i},r)));Ga.displayName=`MD`,Ga.propTypes={tag:V.default.any,isBold:V.default.bool,isMonospace:V.default.bool};var Ka=(0,j.forwardRef)(({isBold:e,isMonospace:t,tag:n=`div`,...r},i)=>j.createElement(Ba,Object.assign({$isBold:e,$isMonospace:t,$size:`large`,as:n,ref:i},r)));Ka.displayName=`LG`,Ka.propTypes={tag:V.default.any,isBold:V.default.bool,isMonospace:V.default.bool};var qa=(0,j.forwardRef)(({isBold:e,tag:t=`div`,...n},r)=>j.createElement(Ba,Object.assign({$size:`extralarge`,$isBold:e,ref:r,as:t},n)));qa.displayName=`XL`,qa.propTypes={tag:V.default.any,isBold:V.default.bool};var Ja=e=>j.createElement(Ua,Object.assign({$isStart:!0},e));Ja.displayName=`Span.StartIcon`;var Ya=Ja,Xa=e=>j.createElement(Ua,e);Xa.displayName=`Span.Icon`;var Za=Xa,Qa=(0,j.forwardRef)(({hue:e,isBold:t,isMonospace:n,tag:r=`span`,...i},a)=>j.createElement(Ba,Object.assign({$hue:e,$isBold:t,$isMonospace:n,$size:`inherit`,as:r,ref:a},i)));Qa.displayName=`Span`,Qa.propTypes={tag:V.default.any,isBold:V.default.bool,isMonospace:V.default.bool,hue:V.default.string};var $a=Qa;$a.Icon=Za,$a.StartIcon=Ya;var eo;function to(){return to=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},to.apply(null,arguments)}var no=function(e){return j.createElement(`svg`,to({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),eo||=j.createElement(`g`,{fill:`none`,stroke:`currentColor`},j.createElement(`circle`,{cx:6,cy:6,r:5.5}),j.createElement(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M5.5 3v3.5H8`})))},ro;function io(){return io=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},io.apply(null,arguments)}var ao=function(e){return j.createElement(`svg`,io({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),ro||=j.createElement(`g`,{fill:`none`,stroke:`currentColor`},j.createElement(`circle`,{cx:8,cy:8,r:7.5}),j.createElement(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M7.5 3v5.5H11`})))},oo;function so(){return so=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},so.apply(null,arguments)}var co=function(e){return j.createElement(`svg`,so({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),oo||=j.createElement(`path`,{fill:`currentColor`,d:`M2.146 6.854a.5.5 0 0 1 0-.708l2-2a.5.5 0 1 1 .708.708L3.707 6H9.5a.5.5 0 0 1 0 1H3.707l1.147 1.146a.5.5 0 1 1-.708.708l-2-2Z`}))},lo;function uo(){return uo=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},uo.apply(null,arguments)}var fo=function(e){return j.createElement(`svg`,uo({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),lo||=j.createElement(`path`,{fill:`currentColor`,d:`M3.146 8.854a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L4.707 8H12.5a.5.5 0 0 1 0 1H4.707l2.147 2.146a.5.5 0 1 1-.708.707l-3-3Z`}))},po=[`extraextrasmall`,`extrasmall`,`small`,`medium`,`large`],mo=[`available`,`away`,`transfers`,`offline`],ho=P.span.attrs({"data-garden-id":`avatars.text`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledText`,componentId:`sc-1a6hivh-0`})([`overflow:hidden;text-align:center;white-space:nowrap;`,`;`],F),[go,_o,vo,yo,bo]=po,xo=.25,So={active:{hue:`crimson`,light:{shade:700},dark:{shade:600}},available:{hue:`mint`,light:{shade:500},dark:{shade:400}},away:{hue:`orange`,light:{shade:500},dark:{shade:400}},transfers:{hue:`azure`,light:{shade:500},dark:{shade:400}},offline:{hue:`grey`,light:{shade:500},dark:{shade:400}}};function H(e,t){if(t===void 0)return`transparent`;let n=So[t];return n?z({...n,theme:e}):`transparent`}function Co(e){return e.$size===go?I(`${e.theme.shadowWidths.sm} - 1`):e.theme.shadowWidths.sm}function wo(e,t){let n=e.$type===`active`;switch(e.$size){case go:return I(`${e.theme.space.base}px - ${t}`);case _o:return I(`${e.theme.space.base*2}px - (${t} * 2)`);case vo:return I(`${e.theme.space.base*3}px ${n?``:`- (${t} * 2)`}`);case yo:case bo:return I(`${e.theme.space.base*4}px ${n?``:`- (${t} * 2)`}`);default:return`0`}}function To(e,t){return e.includes(t)}var Eo=`avatars.status-indicator.base`,Do=Bn([`0%{opacity:0;}100%{opacity:1;}`]),Oo=P.div.attrs({"data-garden-id":Eo,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledStatusIndicatorBase`,componentId:`sc-1rininy-0`})([`transition:inherit;`,` `,` `,`;`],e=>{let t={...e,$size:e.$size??`medium`},n=Co(t),r=wo(t,n);return N([`border:`,` `,`;border-radius:`,`;min-width:`,`;height:`,`;line-height:`,`;& > svg{position:absolute;top:-`,`;inset-inline-start:-`,`;transform-origin:50% 50%;animation:`,` `,`s;max-height:unset;&[data-icon-status='transfers']{transform:scale(`,`,1);inset-inline-start:`,`;}&[data-icon-status='away'] circle{display:none;}}`],n,e.theme.borderStyles.solid,r,r,r,r,n,n,Do,xo,e.theme.rtl?-1:1,e.$size===`extrasmall`?`-1px`:void 0)},({theme:e,$type:t})=>{let n=z({variable:`foreground.onEmphasis`,theme:e}),r,i;return t===`offline`?(i=H(e,t),r=z({variable:`background.default`,theme:e})):(r=H(e,t),i=r),N([`border-color:`,`;background-color:`,`;color:`,`;`],i,r,n)},F),ko=`avatars.status_indicator`,[Ao,jo,Mo,No,Po]=po,Fo=P(Oo).attrs(()=>({"data-garden-id":ko,"data-garden-version":`9.16.1`})).withConfig({displayName:`StyledStatusIndicator`,componentId:`sc-16t9if3-0`})([``,` `,` `,`;`],e=>{let t=e.$size??`medium`,n=t!==Ao,r=t===jo?`${e.theme.space.base*2}px`:void 0,i=Co(e),a=`0`;return t===Mo?a=I(`${e.theme.space.base+1}px - (${i} * 2)`):To([No,Po],t)&&(a=I(`${e.theme.space.base+3}px - (${i} * 2)`)),N([`max-width:calc(2em + (`,` * 3));box-sizing:content-box;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;font-size:`,`;font-weight:`,`;& > span{display:`,`;padding:0 `,`;max-width:2em;overflow:inherit;text-align:inherit;text-overflow:inherit;white-space:inherit;}& > svg{`,` width:`,`;height:`,`;}`],i,e.theme.fontSizes.xs,e.theme.fontWeights.semibold,n?`inline-block`:`none`,a,!n&&`display: none;`,r,r)},({theme:e,$type:t,$size:n,$borderColor:r,$surfaceColor:i})=>{let a=n===Ao?`xs`:`sm`,o,s=i?.includes(`.`)?z({variable:i,theme:e}):i;return o=t?e.shadows[a](s||z({theme:e,variable:`background.default`})):e.shadows[a](s||e.palette.white),N([`border-color:`,`;box-shadow:`,`;`],r,o)},F),Io=`avatars.avatar`,Lo=e=>{let[t,n,r,i,a]=po,o=e.$size??`medium`,s=`${e.theme.space.base*-1}px`;switch(o){case t:case n:s=I(`${s}  + 3`);break;case r:case i:case a:s=I(`${s}  + 2`);break}let c=Bn([`0%{transform:scale(.1);}`]);return N([`position:absolute;`,`:`,`;bottom:`,`;transition:all `,`s ease-in-out;`,``],e.theme.rtl?`left`:`right`,s,s,xo,e.$status===`active`&&N([`animation:`,` `,`s ease-in-out;`],c,.25*1.5))},Ro=({theme:e,$foregroundColor:t=e.palette.white,$surfaceColor:n=`background.default`,$backgroundColor:r=`transparent`,$status:i})=>{let a=H(e,i),o=B({theme:e,value:r}),s=B({theme:e,value:t}),c=i?B({theme:e,value:n}):`transparent`;return N([`box-shadow:`,`;background-color:`,`;&&{color:`,`;}& > svg,& `,`{color:`,`;}`],e.shadows.sm(a),o,c,ho,s)},zo=e=>{let t,n,r,i,a;return e.$size===`extraextrasmall`?(t=`0 0 0 ${I(`${e.theme.shadowWidths.sm} - 1`)}`,n=e.$isSystem?I(`${e.theme.borderRadii.md} - 1`):`50%`,r=`${e.theme.space.base*4}px`,i=0,a=`${e.theme.space.base*3}px`):e.$size===`extrasmall`?(t=`inset 0 0 0 ${e.theme.shadowWidths.sm}`,n=e.$isSystem?I(`${e.theme.borderRadii.md} - 1`):`50%`,r=`${e.theme.space.base*6}px`,i=e.theme.fontSizes.sm,a=`${e.theme.space.base*3}px`):e.$size===`small`?(t=`inset 0 0 0 ${e.theme.shadowWidths.sm}`,n=e.$isSystem?I(`${e.theme.borderRadii.md} - 1`):`50%`,r=`${e.theme.space.base*8}px`,i=e.theme.fontSizes.md,a=`${e.theme.space.base*3}px`):e.$size===`large`?(t=`inset 0 0 0 ${e.theme.shadowWidths.sm}`,n=e.$isSystem?I(`${e.theme.borderRadii.md} + 1`):`50%`,r=`${e.theme.space.base*12}px`,i=e.theme.fontSizes.xl,a=`${e.theme.space.base*6}px`):(t=`inset 0 0 0 ${e.theme.shadowWidths.sm}`,n=e.$isSystem?e.theme.borderRadii.md:`50%`,r=`${e.theme.space.base*10}px`,i=e.theme.fontSizes.lg,a=`${e.theme.space.base*4}px`),N([`border-radius:`,`;width:`,` !important;height:`,` !important;&::before{box-shadow:`,`;}& > svg{font-size:`,`;}& `,`{line-height:`,`;font-size:`,`;}`],n,r,r,t,a,ho,r,i)},Bo=P.figure.attrs(()=>({"data-garden-id":Io,"data-garden-version":`9.16.1`})).withConfig({displayName:`StyledAvatar`,componentId:`sc-608m04-0`})([`display:inline-flex;position:relative;align-items:center;justify-content:center;transition:box-shadow `,`s ease-in-out,color 0.1s ease-in-out;margin:0;vertical-align:middle;box-sizing:border-box;`,`;`,`;&::before{position:absolute;top:0;left:0;transition:box-shadow `,`s ease-in-out;content:'';}&::before,&& > img{border-radius:inherit;width:100%;height:100%;}&& > img{box-sizing:inherit;vertical-align:bottom;object-fit:cover;}&& > svg{width:1em;height:1em;}& > `,`{`,`;}`,`;`],xo,e=>zo(e),e=>Ro(e),xo,Fo,Lo,F),Vo=(0,j.forwardRef)((e,t)=>j.createElement(ho,Object.assign({ref:t},e)));Vo.displayName=`Avatar.Text`;var Ho=Vo,Uo=(0,j.forwardRef)(({"aria-hidden":e,backgroundColor:t,badge:n,children:r,foregroundColor:i,isSystem:a,size:o=`medium`,status:s,statusLabel:c,surfaceColor:l,...u},d)=>{let f=n===void 0?s:`active`,p=no,m=co;[`large`,`medium`].includes(o)&&(p=ao,m=fo);let h=(0,j.useMemo)(()=>{let e=f;if(f===`active`){let t=typeof n==`string`?parseInt(n,10):n;e=`active. ${t>0?`${t} notification${t>1?`s`:``}`:`no notifications`}`}return[`status`].concat(e||[]).join(`: `)},[f,n]),g=Aa(Uo,{statusLabel:c},`statusLabel`,h,f!==void 0&&e!==!0);return j.createElement(Bo,Object.assign({ref:d,$isSystem:a,$size:o,$status:f,$surfaceColor:l,$backgroundColor:t,$foregroundColor:i,"aria-atomic":`true`,"aria-hidden":e,"aria-live":`polite`},u),j.Children.only(r),!!f&&j.createElement(Fo,{$size:o,$type:f,$surfaceColor:l,as:`figcaption`},e!==!0&&j.createElement($a,{hidden:!0},g),f===`active`?j.createElement(`span`,{"aria-hidden":!0},n):j.createElement(j.Fragment,null,f===`away`?j.createElement(p,{"data-icon-status":f}):null,f===`transfers`?j.createElement(m,{"data-icon-status":f}):null)))});Uo.displayName=`Avatar`,Uo.propTypes={backgroundColor:V.default.string,foregroundColor:V.default.string,surfaceColor:V.default.string,isSystem:V.default.bool,badge:V.default.oneOfType([V.default.string,V.default.number]),size:V.default.oneOf(po),status:V.default.oneOf(mo),statusLabel:V.default.string};var Wo=Uo;Wo.Text=Ho;var U=Fa(),W=({children:e,size:t=20,color:n=`currentColor`,...r})=>(0,U.jsx)(`svg`,{width:t,height:t,viewBox:`0 0 20 20`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...r,children:e}),Go=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M11.4163 2.87911C10.5632 2.29258 9.43683 2.29258 8.58367 2.87911L3.58367 6.31661C2.90529 6.78299 2.5 7.55347 2.5 8.37671V15C2.5 16.3807 3.61929 17.5 5 17.5H7.08333C7.54357 17.5 7.91667 17.1269 7.91667 16.6666V13.75C7.91667 12.5994 8.84942 11.6666 10 11.6666C11.1506 11.6666 12.0833 12.5994 12.0833 13.75V16.6666C12.0833 17.1269 12.4564 17.5 12.9167 17.5H15C16.3807 17.5 17.5 16.3807 17.5 15V8.37671C17.5 7.55347 17.0947 6.78299 16.4163 6.31661L11.4163 2.87911Z`,fill:t})}),Ko=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M5.00003 2.50001L15 2.5C16.3807 2.5 17.5 3.61929 17.5 5V10H13.2283C12.8481 10 12.5161 10.2574 12.4213 10.6256C12.1437 11.7041 11.1637 12.5 10 12.5C8.83625 12.5 7.85629 11.7041 7.57872 10.6256C7.48394 10.2574 7.15192 10 6.77169 10H2.50003L2.50003 5C2.50003 3.61929 3.61933 2.50001 5.00003 2.50001Z`,fill:t}),(0,U.jsx)(`path`,{d:`M17.5 11.6667V15C17.5 16.3807 16.3807 17.5 15 17.5H5C3.61928 17.5 2.49999 16.3807 2.5 15L2.50003 10L2.50003 11.6667H6.18032C6.8232 13.1379 8.29065 14.1667 10 14.1667C11.7093 14.1667 13.1768 13.1379 13.8197 11.6667H17.5Z`,fill:t})]}),qo=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5.83337 1.66669C4.45267 1.66669 3.33337 2.78598 3.33337 4.16669V16.25C3.33337 17.4006 4.26612 18.3334 5.41671 18.3334H15.8334C16.2936 18.3334 16.6667 17.9603 16.6667 17.5C16.6667 17.0398 16.2936 16.6667 15.8334 16.6667H5.41671C5.18659 16.6667 5.00004 16.4801 5.00004 16.25C5.00004 16.0199 5.18659 15.8334 5.41671 15.8334H15.8334C16.2936 15.8334 16.6667 15.4603 16.6667 15V3.33335C16.6667 2.41288 15.9205 1.66669 15 1.66669H5.83337ZM10 5.83335C9.19462 5.83335 8.54171 6.48627 8.54171 7.29169C8.54171 8.0971 9.19462 8.75002 10 8.75002C10.8055 8.75002 11.4584 8.0971 11.4584 7.29169C11.4584 6.48627 10.8055 5.83335 10 5.83335ZM10 9.16669C9.25529 9.16669 8.69146 9.3231 8.27652 9.59377C7.85302 9.87002 7.65388 10.2203 7.56682 10.4753C7.32847 11.1733 7.92705 11.6667 8.42546 11.6667H11.5746C12.073 11.6667 12.6716 11.1733 12.4333 10.4753C12.3462 10.2203 12.147 9.87002 11.7235 9.59377C11.3086 9.3231 10.7448 9.16669 10 9.16669Z`,fill:t})}),Jo=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M16.6666 15.8333V5C16.6666 3.61929 15.5474 2.5 14.1666 2.5H5.83329C4.45258 2.5 3.33329 3.61929 3.33329 5V15.8333H2.49996C2.03973 15.8333 1.66663 16.2064 1.66663 16.6667C1.66663 17.1269 2.03973 17.5 2.49996 17.5H17.5C17.9602 17.5 18.3333 17.1269 18.3333 16.6667C18.3333 16.2064 17.9602 15.8333 17.5 15.8333H16.6666ZM7.49996 5.83333C7.03973 5.83333 6.66663 6.20643 6.66663 6.66667C6.66663 7.1269 7.03973 7.5 7.49996 7.5H8.33329C8.79354 7.5 9.16663 7.1269 9.16663 6.66667C9.16663 6.20643 8.79354 5.83333 8.33329 5.83333H7.49996ZM11.6666 5.83333C11.2064 5.83333 10.8333 6.20643 10.8333 6.66667C10.8333 7.1269 11.2064 7.5 11.6666 7.5H12.5C12.9602 7.5 13.3333 7.1269 13.3333 6.66667C13.3333 6.20643 12.9602 5.83333 12.5 5.83333H11.6666ZM7.49996 9.16667C7.03973 9.16667 6.66663 9.53975 6.66663 10C6.66663 10.4602 7.03973 10.8333 7.49996 10.8333H8.33329C8.79354 10.8333 9.16663 10.4602 9.16663 10C9.16663 9.53975 8.79354 9.16667 8.33329 9.16667H7.49996ZM11.6666 9.16667C11.2064 9.16667 10.8333 9.53975 10.8333 10C10.8333 10.4602 11.2064 10.8333 11.6666 10.8333H12.5C12.9602 10.8333 13.3333 10.4602 13.3333 10C13.3333 9.53975 12.9602 9.16667 12.5 9.16667H11.6666ZM7.49996 12.5C7.03973 12.5 6.66663 12.8731 6.66663 13.3333C6.66663 13.7936 7.03973 14.1667 7.49996 14.1667H8.33329C8.79354 14.1667 9.16663 13.7936 9.16663 13.3333C9.16663 12.8731 8.79354 12.5 8.33329 12.5H7.49996ZM11.6666 12.5C11.2064 12.5 10.8333 12.8731 10.8333 13.3333C10.8333 13.7936 11.2064 14.1667 11.6666 14.1667H12.5C12.9602 14.1667 13.3333 13.7936 13.3333 13.3333C13.3333 12.8731 12.9602 12.5 12.5 12.5H11.6666Z`,fill:t})}),Yo=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M6.15541 7.40126C5.99781 7.67423 5.99781 8.01053 6.15541 8.2835C6.313 8.55646 6.60426 8.72462 6.91945 8.72462L13.0317 8.72462C13.3469 8.72462 13.6382 8.55646 13.7958 8.2835C13.9533 8.01054 13.9534 7.67424 13.7957 7.40127L10.7397 2.10787C10.5821 1.83492 10.2908 1.66671 9.97558 1.66675C9.66042 1.66669 9.36918 1.83486 9.21154 2.10785L6.15541 7.40126Z`,fill:t}),(0,U.jsx)(`path`,{d:`M14.3868 10.4891C12.4378 10.4891 10.8578 12.069 10.8578 14.018C10.8578 15.967 12.4378 17.547 14.3868 17.547C16.3358 17.547 17.9157 15.967 17.9157 14.018C17.9157 12.069 16.3358 10.4891 14.3868 10.4891Z`,fill:t}),(0,U.jsx)(`path`,{d:`M2.91772 12.4741C2.91772 11.4996 3.7077 10.7097 4.68219 10.7097H7.77002C8.74451 10.7097 9.53449 11.4996 9.53449 12.4741V15.5619C9.53449 16.5364 8.74451 17.3264 7.77002 17.3264H4.68219C3.7077 17.3264 2.91772 16.5364 2.91772 15.5619V12.4741Z`,fill:t})]}),Xo=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M5 2.5C3.61929 2.5 2.5 3.61929 2.5 5V9.16667H6.15164C6.78292 9.16667 7.36003 9.52333 7.64235 10.088L8.33333 11.4699L10.9213 6.29399C11.0625 6.01167 11.351 5.83333 11.6667 5.83333C11.9823 5.83333 12.2708 6.01167 12.412 6.29399L13.8483 9.16667H17.5V5C17.5 3.61929 16.3807 2.5 15 2.5H5Z`,fill:t}),(0,U.jsx)(`path`,{d:`M2.5 15.0002C2.5 16.3809 3.61929 17.5002 5 17.5002H15C16.3807 17.5002 17.5 16.3809 17.5 15.0002V10.8335H13.8483C13.2171 10.8335 12.64 10.4769 12.3577 9.91219L11.6667 8.53027L9.07867 13.7062C8.9375 13.9885 8.649 14.1669 8.33333 14.1669C8.01769 14.1669 7.72913 13.9885 7.58797 13.7062L6.15164 10.8335H2.5V15.0002Z`,fill:t})]}),Zo=Xo,Qo=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M8.15431 2.65438C8.56571 2.03728 9.25829 1.66663 9.99996 1.66663C10.7416 1.66663 11.4342 2.03728 11.8456 2.65438L12.3091 3.34961C12.4967 3.63099 12.8389 3.76687 13.1684 3.69083L13.7401 3.55888C14.4968 3.38427 15.29 3.61176 15.839 4.16085C16.3881 4.70993 16.6156 5.50315 16.441 6.25979L16.3091 6.83155C16.233 7.16107 16.369 7.50324 16.6503 7.69083L17.3455 8.15431C17.9626 8.56571 18.3333 9.25829 18.3333 9.99996C18.3333 10.7416 17.9626 11.4342 17.3455 11.8456L16.6503 12.3091C16.369 12.4967 16.233 12.8389 16.3091 13.1684L16.441 13.7401C16.6156 14.4968 16.3881 15.29 15.839 15.839C15.29 16.3881 14.4968 16.6156 13.7401 16.441L13.1684 16.3091C12.8389 16.233 12.4967 16.369 12.3091 16.6503L11.8456 17.3455C11.4342 17.9626 10.7416 18.3333 9.99996 18.3333C9.25829 18.3333 8.56571 17.9626 8.15431 17.3455L7.69083 16.6503C7.50324 16.369 7.16107 16.233 6.83155 16.3091L6.25979 16.441C5.50315 16.6156 4.70993 16.3881 4.16085 15.839C3.61176 15.29 3.38427 14.4968 3.55888 13.7401L3.69083 13.1684C3.76687 12.8389 3.63099 12.4967 3.34961 12.3091L2.65438 11.8456C2.03728 11.4342 1.66663 10.7416 1.66663 9.99996C1.66663 9.25829 2.03729 8.56571 2.65438 8.15431L3.34961 7.69083C3.63099 7.50324 3.76687 7.16107 3.69083 6.83155L3.55888 6.25979C3.38427 5.50315 3.61176 4.70993 4.16085 4.16085C4.70993 3.61176 5.50315 3.38427 6.25979 3.55888L6.83155 3.69083C7.16107 3.76687 7.50324 3.63099 7.69083 3.34961L8.15431 2.65438ZM7.08329 9.99996C7.08329 8.38913 8.38913 7.08329 9.99996 7.08329C11.6108 7.08329 12.9166 8.38913 12.9166 9.99996C12.9166 11.6108 11.6108 12.9166 9.99996 12.9166C8.38913 12.9166 7.08329 11.6108 7.08329 9.99996Z`,fill:t})}),$o=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M10.042 1.25C13.1599 1.25 16.5705 3.15864 16.8887 7.74414C17.8535 7.92625 18.584 8.77424 18.584 9.79199V12.083C18.584 13.0385 17.9405 13.8442 17.0635 14.0898C16.723 16.1403 15.021 17.7296 12.918 17.9004C12.6069 18.414 12.0447 18.7588 11.4004 18.7588C10.4201 18.7586 9.62502 17.9638 9.625 16.9834C9.625 16.003 10.4201 15.2082 11.4004 15.208C12.1044 15.208 12.711 15.6188 12.998 16.2129C14.1147 16.0374 15.0214 15.2301 15.3379 14.167H15.25C14.7899 14.1668 14.417 13.7931 14.417 13.333V8.54199C14.417 8.09663 14.7665 7.733 15.2061 7.70996C14.8758 4.14899 12.3202 2.91699 10.042 2.91699C7.7638 2.91699 5.20819 4.14899 4.87793 7.70996C5.31756 7.73299 5.66699 8.09663 5.66699 8.54199V13.333C5.66699 13.7931 5.29407 14.1668 4.83398 14.167H3.58398C2.43339 14.167 1.5 13.2336 1.5 12.083V9.79199C1.5 8.77424 2.23051 7.92625 3.19531 7.74414C3.51351 3.15864 6.92412 1.25 10.042 1.25Z`,fill:t})}),es=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M1.66663 7.5C1.66663 4.73857 3.9052 2.5 6.66663 2.5H13.3333C16.0947 2.5 18.3333 4.73857 18.3333 7.5V12.5C18.3333 15.2614 16.0947 17.5 13.3333 17.5H2.49996C2.03973 17.5 1.66663 17.1269 1.66663 16.6667V7.5ZM6.66663 11.0417C6.09133 11.0417 5.62496 10.5753 5.62496 10C5.62496 9.42467 6.09133 8.95833 6.66663 8.95833C7.24193 8.95833 7.70829 9.42467 7.70829 10C7.70829 10.5753 7.24193 11.0417 6.66663 11.0417ZM9.99996 11.0417C9.42463 11.0417 8.95829 10.5753 8.95829 10C8.95829 9.42467 9.42463 8.95833 9.99996 8.95833C10.5753 8.95833 11.0416 9.42467 11.0416 10C11.0416 10.5753 10.5753 11.0417 9.99996 11.0417ZM12.2916 10C12.2916 10.5753 12.758 11.0417 13.3333 11.0417C13.9086 11.0417 14.375 10.5753 14.375 10C14.375 9.42467 13.9086 8.95833 13.3333 8.95833C12.758 8.95833 12.2916 9.42467 12.2916 10Z`,fill:t})}),ts=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M5.00049 2.5C3.65146 2.5 2.42543 3.61963 2.6096 5.0996C3.4076 11.5121 8.48838 16.5929 14.9009 17.3909C16.3809 17.5751 17.5005 16.349 17.5005 15V13.9068C17.5005 12.8027 16.7763 11.8294 15.7189 11.5122L14.4434 11.1295C13.6138 10.8807 12.7146 11.1073 12.1022 11.7198C11.8801 11.9419 11.5945 11.9558 11.4134 11.8438C10.0917 11.026 8.97446 9.90875 8.15671 8.58717C8.04462 8.406 8.0586 8.12039 8.28074 7.89826C8.89313 7.28586 9.11988 6.38666 8.87096 5.55713L8.48829 4.28163C8.17109 3.22418 7.19779 2.5 6.09377 2.5H5.00049Z`,fill:t})}),ns=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10 1.66669C6.75502 1.66669 4.08007 4.21124 3.91802 7.45217L3.76851 10.4424C3.76275 10.5576 3.73314 10.6704 3.68157 10.7735L2.65915 12.8184C2.55449 13.0277 2.5 13.2584 2.5 13.4925C2.5 14.3251 3.17493 15 4.00752 15H5.91668C6.30274 16.9019 7.9842 18.3334 10 18.3334C12.0158 18.3334 13.6972 16.9019 14.0833 15H15.9925C16.8251 15 17.5 14.3251 17.5 13.4925C17.5 13.2584 17.4455 13.0277 17.3408 12.8184L16.3184 10.7735C16.2668 10.6704 16.2373 10.5576 16.2315 10.4424L16.082 7.45217C15.9199 4.21124 13.245 1.66669 10 1.66669ZM10 16.6667C8.9115 16.6667 7.98545 15.971 7.64226 15H12.3577C12.0146 15.971 11.0885 16.6667 10 16.6667Z`,fill:t})}),rs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M9.16602 2.5C12.8477 2.5 15.8327 5.48442 15.833 9.16602C15.833 10.7064 15.309 12.1241 14.4316 13.2529L17.2559 16.0771C17.5812 16.4026 17.5812 16.9305 17.2559 17.2559C16.9305 17.5813 16.4026 17.5812 16.0771 17.2559L13.2529 14.4316C12.1241 15.309 10.7065 15.833 9.16602 15.833C5.48441 15.8327 2.5 12.8477 2.5 9.16602C2.50036 5.48463 5.48463 2.50034 9.16602 2.5ZM9.16602 4.16602C6.4051 4.16636 4.16637 6.40511 4.16602 9.16602C4.16602 11.9272 6.40488 14.1657 9.16602 14.166C11.9274 14.166 14.166 11.9274 14.166 9.16602C14.1657 6.4049 11.9272 4.16602 9.16602 4.16602Z`,fill:t})}),is=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10 1.66663C10.9205 1.66663 11.6667 2.41282 11.6667 3.33329C11.6667 4.25377 10.9205 4.99996 10 4.99996C9.07954 4.99996 8.33337 4.25377 8.33337 3.33329C8.33337 2.41282 9.07954 1.66663 10 1.66663ZM10 8.33329C10.9205 8.33329 11.6667 9.07946 11.6667 9.99996C11.6667 10.9205 10.9205 11.6666 10 11.6666C9.07954 11.6666 8.33337 10.9205 8.33337 9.99996C8.33337 9.07946 9.07954 8.33329 10 8.33329ZM10 15C10.9205 15 11.6667 15.7461 11.6667 16.6666C11.6667 17.5871 10.9205 18.3333 10 18.3333C9.07954 18.3333 8.33337 17.5871 8.33337 16.6666C8.33337 15.7461 9.07954 15 10 15Z`,fill:t})}),as=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M3.54748 4.72616C2.37192 6.16272 1.66663 7.99904 1.66663 10.0001C1.66663 12.0012 2.37194 13.8375 3.54754 15.2741L6.82503 11.9966C6.46073 11.4185 6.24996 10.7339 6.24996 10.0001C6.24996 9.26633 6.46071 8.58175 6.82498 8.00366L3.54748 4.72616Z`,fill:t}),(0,U.jsx)(`path`,{d:`M4.72599 3.54765L8.00348 6.82514C8.58163 6.46085 9.26613 6.25008 9.99996 6.25008C10.7338 6.25008 11.4184 6.46085 11.9965 6.82515L15.274 3.54766C13.8374 2.37206 12.001 1.66675 9.99996 1.66675C7.99888 1.66675 6.16255 2.37206 4.72599 3.54765Z`,fill:t}),(0,U.jsx)(`path`,{d:`M16.4525 4.72618L13.175 8.00368C13.5392 8.58175 13.75 9.26633 13.75 10.0001C13.75 10.7339 13.5392 11.4184 13.1749 11.9966L16.4524 15.2741C17.628 13.8375 18.3333 12.0012 18.3333 10.0001C18.3333 7.99904 17.628 6.16273 16.4525 4.72618Z`,fill:t}),(0,U.jsx)(`path`,{d:`M15.2739 16.4526L11.9964 13.1751C11.4183 13.5393 10.7337 13.7501 9.99996 13.7501C9.26621 13.7501 8.58163 13.5393 8.00356 13.1751L4.72606 16.4526C6.16261 17.6282 7.99892 18.3334 9.99996 18.3334C12.001 18.3334 13.8373 17.6281 15.2739 16.4526Z`,fill:t})]}),os=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M15.835 2.5C17.2157 2.5 18.335 3.61929 18.335 5V13.3333C18.335 14.7141 17.2157 15.8333 15.835 15.8333H10.2325L6.26375 18.2146C6.00631 18.3691 5.68568 18.3731 5.42442 18.2252C5.16317 18.0773 5.00167 17.8003 5.00167 17.5V15.8333H4.16833C2.78763 15.8333 1.66833 14.7141 1.66833 13.3333V5C1.66833 3.61929 2.78763 2.5 4.16833 2.5H15.835Z`,fill:t})}),ss=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M15.835 2.5C17.2157 2.5 18.335 3.61929 18.335 5V10C18.335 11.3807 17.2157 12.5 15.835 12.5H15.0017V13.3333C15.0017 14.7141 13.8824 15.8333 12.5017 15.8333H8.96763L5.40638 17.8118C5.14827 17.9552 4.83354 17.9513 4.57907 17.8016C4.32458 17.6518 4.16833 17.3786 4.16833 17.0833V15.8333C2.78763 15.8333 1.66833 14.7141 1.66833 13.3333V8.33333C1.66833 6.95262 2.78763 5.83333 4.16833 5.83333H5.00167V5C5.00167 3.61929 6.12096 2.5 7.50167 2.5H15.835ZM6.66833 5.83333H12.5017C13.8824 5.83333 15.0017 6.95262 15.0017 8.33333V10.8333H15.835C16.2952 10.8333 16.6684 10.4602 16.6684 10V5C16.6684 4.53977 16.2952 4.16667 15.835 4.16667H7.50167C7.04144 4.16667 6.66833 4.53977 6.66833 5V5.83333Z`,fill:t})}),cs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M11.4645 2.49975H5.75951C5.32024 2.49974 4.94124 2.49972 4.62911 2.52522C4.29965 2.55215 3.97197 2.61157 3.65665 2.77224C3.18625 3.01192 2.80379 3.39437 2.56411 3.86477C2.40345 4.18009 2.34402 4.50777 2.3171 4.83723C2.2916 5.14936 2.29161 5.52831 2.29163 5.96756V14.0319C2.29161 14.4711 2.2916 14.8501 2.3171 15.1623C2.34402 15.4917 2.40345 15.8194 2.56411 16.1347C2.80379 16.6051 3.18625 16.9875 3.65665 17.2273C3.97197 17.388 4.29965 17.4474 4.62911 17.4743C4.94124 17.4998 5.32021 17.4998 5.75949 17.4997H13.8238C14.263 17.4998 14.642 17.4998 14.9541 17.4743C15.2836 17.4474 15.6113 17.388 15.9266 17.2273C16.397 16.9875 16.7795 16.6051 17.0191 16.1347C17.1798 15.8194 17.2392 15.4917 17.2661 15.1623C17.2916 14.8501 17.2916 14.4711 17.2916 14.0319V8.74363L15.101 10.9342C14.6322 11.403 13.9964 11.6664 13.3333 11.6664H10.8333C9.45254 11.6664 8.33329 10.5471 8.33329 9.16638V6.66641C8.33329 6.00337 8.59671 5.36749 9.06554 4.89865L11.4645 2.49975Z`,fill:t}),(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M16.4225 3.43418C16.0971 3.10875 15.5695 3.10875 15.244 3.43418L11.6666 7.0116V8.33308H12.9881L16.5655 4.75567C16.891 4.43023 16.891 3.9026 16.5655 3.57716L16.4225 3.43418ZM14.0655 2.25567C15.0419 1.27936 16.6247 1.27936 17.601 2.25567L17.744 2.39865C18.7204 3.37495 18.7204 4.95787 17.744 5.93418L13.9225 9.75563C13.7663 9.91196 13.5543 9.99971 13.3333 9.99971H10.8333C10.373 9.99971 9.99996 9.62663 9.99996 9.16638V6.66641C9.99996 6.44541 10.0878 6.23344 10.244 6.07716L14.0655 2.25567Z`,fill:t})]}),ls=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M18.333 7.91675C18.333 11.3685 15.5349 14.1667 12.083 14.1667C11.222 14.1667 10.4018 13.9927 9.65537 13.6777L5.4312 17.9019C4.61761 18.7155 3.29851 18.7155 2.48492 17.9019L2.09786 17.5149C1.28427 16.7013 1.28427 15.3822 2.09786 14.5686L6.32206 10.3444C6.00715 9.59808 5.83306 8.77775 5.83306 7.91675C5.83306 4.46497 8.63129 1.66675 12.083 1.66675C12.7714 1.66675 13.4338 1.77803 14.0531 1.98358C14.581 2.15879 14.6789 2.82091 14.2855 3.21425L11.6664 5.83342C10.976 6.52377 10.976 7.64306 11.6664 8.33342C12.3567 9.02375 13.476 9.02375 14.1664 8.33342L16.7855 5.71425C17.1789 5.32091 17.841 5.41873 18.0162 5.94666C18.2218 6.56603 18.333 7.2284 18.333 7.91675Z`,fill:t})}),us=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M16.6667 4.58329C16.6667 3.95522 16.308 3.46951 15.9126 3.13565C15.5134 2.79853 14.985 2.53248 14.4051 2.32537C13.238 1.90856 11.6805 1.66663 10 1.66663C8.31955 1.66663 6.76204 1.90856 5.59497 2.32537C5.01507 2.53248 4.48675 2.79853 4.08749 3.13565C3.69211 3.46951 3.33337 3.95522 3.33337 4.58329V8.33329C3.33337 8.96138 3.69211 9.44704 4.08749 9.78096C4.48675 10.118 5.01507 10.3841 5.59497 10.5912C6.76204 11.008 8.31955 11.25 10 11.25C11.6805 11.25 13.238 11.008 14.4051 10.5912C14.985 10.3841 15.5134 10.118 15.9126 9.78096C16.308 9.44704 16.6667 8.96138 16.6667 8.33329V4.58329ZM5.16275 4.40908C5.05872 4.49691 5.01938 4.55563 5.00532 4.58329C5.01938 4.61095 5.05872 4.66968 5.16275 4.75751C5.35386 4.91888 5.67982 5.10175 6.15553 5.27165C7.09971 5.60885 8.45887 5.83329 10 5.83329C11.5412 5.83329 12.9004 5.60885 13.8445 5.27165C14.3203 5.10175 14.6462 4.91888 14.8374 4.75751C14.9414 4.66968 14.9807 4.61095 14.9948 4.58329C14.9807 4.55563 14.9414 4.49691 14.8374 4.40908C14.6462 4.24771 14.3203 4.06483 13.8445 3.89493C12.9004 3.55773 11.5412 3.33329 10 3.33329C8.45887 3.33329 7.09971 3.55773 6.15553 3.89493C5.67982 4.06483 5.35386 4.24771 5.16275 4.40908Z`,fill:t}),(0,U.jsx)(`path`,{d:`M14.9657 12.1608C15.533 11.9581 16.1323 11.6834 16.6667 11.3031V15.4166C16.6667 16.0447 16.308 16.5304 15.9126 16.8643C15.5134 17.2014 14.985 17.4675 14.4051 17.6745C13.238 18.0914 11.6805 18.3333 10 18.3333C8.31955 18.3333 6.76204 18.0914 5.59497 17.6745C5.01507 17.4675 4.48675 17.2014 4.08749 16.8643C3.69211 16.5304 3.33337 16.0447 3.33337 15.4166V11.3031C3.86779 11.6834 4.46704 11.9581 5.03441 12.1608C6.42439 12.6572 8.18024 12.9166 10 12.9166C11.8199 12.9166 13.5757 12.6572 14.9657 12.1608Z`,fill:t})]}),ds=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M2.50208 4.99963C2.50208 3.62007 3.62043 2.50171 4.99999 2.50171H6.66666C8.04623 2.50171 9.16458 3.62007 9.16458 4.99963V6.66629C9.16458 8.04586 8.04623 9.16425 6.66666 9.16425H4.99999C3.62043 9.16425 2.50208 8.04586 2.50208 6.66629V4.99963Z`,fill:t}),(0,U.jsx)(`path`,{d:`M2.50208 13.333C2.50208 11.9534 3.62043 10.8351 4.99999 10.8351H6.66666C8.04623 10.8351 9.16458 11.9534 9.16458 13.333V14.9997C9.16458 16.3792 8.04623 17.4976 6.66666 17.4976H4.99999C3.62043 17.4976 2.50208 16.3792 2.50208 14.9997V13.333Z`,fill:t}),(0,U.jsx)(`path`,{d:`M10.8354 4.99963C10.8354 3.62007 11.9537 2.50171 13.3333 2.50171H15C16.3796 2.50171 17.4979 3.62007 17.4979 4.99963V6.66629C17.4979 8.04586 16.3796 9.16425 15 9.16425H13.3333C11.9537 9.16425 10.8354 8.04586 10.8354 6.66629V4.99963Z`,fill:t}),(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M14.1667 10.8351C12.3268 10.8351 10.8354 12.3265 10.8354 14.1663C10.8354 16.0061 12.3268 17.4976 14.1667 17.4976C16.0065 17.4976 17.4979 16.0061 17.4979 14.1663C17.4979 12.3265 16.0065 10.8351 14.1667 10.8351ZM12.4979 14.1663C12.4979 13.2447 13.2451 12.4976 14.1667 12.4976C15.0883 12.4976 15.8354 13.2447 15.8354 14.1663C15.8354 15.0879 15.0883 15.8351 14.1667 15.8351C13.2451 15.8351 12.4979 15.0879 12.4979 14.1663Z`,fill:t})]}),fs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M8.33337 2.50008C8.33337 2.03985 7.96027 1.66675 7.50004 1.66675C7.03981 1.66675 6.66671 2.03985 6.66671 2.50008V5.00008H5.83337C4.45267 5.00008 3.33337 6.11937 3.33337 7.50008V11.6667C3.33337 13.9679 5.19886 15.8334 7.50004 15.8334H9.16671V17.5001C9.16671 17.9603 9.53979 18.3334 10 18.3334C10.4603 18.3334 10.8334 17.9603 10.8334 17.5001V15.8334H12.5C14.8012 15.8334 16.6667 13.9679 16.6667 11.6667V7.50008C16.6667 6.11937 15.5475 5.00008 14.1667 5.00008H13.3334V2.50008C13.3334 2.03985 12.9603 1.66675 12.5 1.66675C12.0398 1.66675 11.6667 2.03985 11.6667 2.50008V5.00008H8.33337V2.50008Z`,fill:t})}),ps=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M5.96788 2.5H9.16667V7.5H2.5V5.96788C2.49998 5.5286 2.49998 5.14962 2.52548 4.83748C2.55239 4.50803 2.61183 4.18034 2.77248 3.86503C3.01217 3.39462 3.39462 3.01217 3.86503 2.77248C4.18034 2.61183 4.50803 2.55239 4.83748 2.52548C5.14962 2.49998 5.52861 2.49998 5.96788 2.5Z`,fill:t}),(0,U.jsx)(`path`,{d:`M2.5 9.16667V14.0321C2.49998 14.4714 2.49998 14.8504 2.52548 15.1625C2.55239 15.492 2.61183 15.8197 2.77248 16.135C3.01217 16.6054 3.39462 16.9878 3.86503 17.2275C4.18034 17.3882 4.50803 17.4476 4.83748 17.4745C5.14962 17.5 5.52858 17.5 5.96787 17.5H9.16667V9.16667H2.5Z`,fill:t}),(0,U.jsx)(`path`,{d:`M10.8333 17.5H14.0322C14.4714 17.5 14.8504 17.5 15.1625 17.4745C15.492 17.4476 15.8197 17.3882 16.135 17.2275C16.6054 16.9878 16.9878 16.6054 17.2275 16.135C17.3882 15.8197 17.4476 15.492 17.4745 15.1625C17.5 14.8504 17.5 14.4714 17.5 14.0322V12.5H10.8333V17.5Z`,fill:t}),(0,U.jsx)(`path`,{d:`M17.5 10.8333V5.96787C17.5 5.52858 17.5 5.14962 17.4745 4.83748C17.4476 4.50803 17.3882 4.18034 17.2275 3.86503C16.9878 3.39462 16.6054 3.01217 16.135 2.77248C15.8197 2.61183 15.492 2.55239 15.1625 2.52548C14.8504 2.49998 14.4714 2.49998 14.0322 2.5H10.8333V10.8333H17.5Z`,fill:t})]}),ms=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M4.66524 6.80408C5.57167 4.76038 7.61827 3.33337 10 3.33337C12.9643 3.33337 15.412 5.54432 15.7844 8.40704C17.7106 8.77396 19.1667 10.467 19.1667 12.5C19.1667 14.8012 17.3012 16.6667 15 16.6667H5.83337C3.07195 16.6667 0.833374 14.4281 0.833374 11.6667C0.833374 9.30721 2.46705 7.33047 4.66524 6.80408ZM9.16671 7.50004C9.16671 7.03981 9.53979 6.66671 10 6.66671C10.4603 6.66671 10.8334 7.03981 10.8334 7.50004V10.9049L11.4941 10.2441C11.8195 9.91871 12.3472 9.91871 12.6726 10.2441C12.998 10.5695 12.998 11.0972 12.6726 11.4226L10.5893 13.506C10.2639 13.8314 9.73621 13.8314 9.41079 13.506L7.32745 11.4226C7.00202 11.0972 7.00202 10.5695 7.32745 10.2441C7.65289 9.91871 8.18052 9.91871 8.50596 10.2441L9.16671 10.9049V7.50004Z`,fill:t})}),hs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5.96788 2.5H14.0321C14.4714 2.49998 14.8504 2.49998 15.1625 2.52548C15.492 2.55239 15.8197 2.61183 16.135 2.77248C16.6054 3.01217 16.9878 3.39463 17.2275 3.86503C17.3882 4.18034 17.4476 4.50803 17.4745 4.83748C17.5 5.14962 17.5 5.52858 17.5 5.96787V14.0322C17.5 14.4714 17.5 14.8504 17.4745 15.1625C17.4476 15.492 17.3882 15.8197 17.2275 16.135C16.9878 16.6054 16.6054 16.9878 16.135 17.2275C15.8197 17.3882 15.492 17.4476 15.1625 17.4745C14.8504 17.5 14.4714 17.5 14.0322 17.5H5.96787C5.52858 17.5 5.14962 17.5 4.83748 17.4745C4.50803 17.4476 4.18034 17.3882 3.86503 17.2275C3.39463 16.9878 3.01217 16.6054 2.77248 16.135C2.61183 15.8197 2.55239 15.492 2.52548 15.1625C2.49998 14.8504 2.49998 14.4714 2.5 14.0322V5.96785C2.49998 5.52859 2.49998 5.14961 2.52548 4.83748C2.55239 4.50803 2.61183 4.18034 2.77248 3.86503C3.01217 3.39463 3.39463 3.01217 3.86503 2.77248C4.18034 2.61183 4.50803 2.55239 4.83748 2.52548C5.14961 2.49998 5.52862 2.49998 5.96788 2.5ZM13.5033 8.71425C13.8287 8.38883 13.8287 7.86119 13.5033 7.53575C13.1778 7.21032 12.6502 7.21032 12.3248 7.53575L9.164 10.6965L8.08656 9.61908C7.76112 9.29367 7.23348 9.29367 6.90805 9.61908C6.58261 9.9445 6.58261 10.4722 6.90805 10.7976L8.57475 12.4643C8.90017 12.7897 9.42775 12.7897 9.75325 12.4643L13.5033 8.71425Z`,fill:t})}),gs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M10.3448 2.57469C10.1257 2.4751 9.87425 2.4751 9.65517 2.57469L0.488497 6.74136C0.191002 6.87659 0 7.17322 0 7.5C0 7.82679 0.191002 8.12342 0.488497 8.25864L9.65517 12.4253C9.87425 12.5249 10.1257 12.5249 10.3448 12.4253L18.3333 8.79417V13.3333C18.3333 13.7936 18.7064 14.1667 19.1667 14.1667C19.6269 14.1667 20 13.7936 20 13.3333V7.5C20 7.17322 19.809 6.87659 19.5115 6.74136L10.3448 2.57469Z`,fill:t}),(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M3.75 10.6675V12.9343C3.75 13.8483 4.24882 14.6894 5.05084 15.1278L8.80083 17.1778C9.54808 17.5863 10.4518 17.5863 11.1991 17.1778L14.9492 15.1278C15.7512 14.6894 16.25 13.8483 16.25 12.9343V10.6675L10.5673 13.5613C10.2108 13.7428 9.78917 13.7428 9.43275 13.5613L3.75 10.6675Z`,fill:t})]}),_s=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M8.63396 6.77702C8.26669 6.70461 7.88747 6.66671 7.49996 6.66671C4.2783 6.66671 1.66663 9.27837 1.66663 12.5C1.66663 15.7217 4.2783 18.3334 7.49996 18.3334H13.75C16.2813 18.3334 18.3333 16.2814 18.3333 13.75C18.3333 12.1767 17.5407 10.7899 16.3349 9.96487C16.5484 9.46346 16.6666 8.91171 16.6666 8.33337C16.6666 6.03219 14.8011 4.16671 12.5 4.16671C10.7486 4.16671 9.25054 5.24667 8.63396 6.77702ZM10.2082 7.33233C11.0463 7.77232 11.7634 8.40971 12.2984 9.18221C12.356 9.26538 12.5053 9.33512 12.6575 9.29796C13.0084 9.21204 13.3745 9.16671 13.75 9.16671C14.1145 9.16671 14.4696 9.20937 14.8105 9.29021C14.9326 8.99587 15 8.67296 15 8.33337C15 6.95267 13.8807 5.83337 12.5 5.83337C11.4756 5.83337 10.5942 6.45002 10.2082 7.33233Z`,fill:t}),(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M12.5 0.833374C12.9602 0.833374 13.3333 1.20647 13.3333 1.66671V2.08337C13.3333 2.54361 12.9602 2.91671 12.5 2.91671C12.0397 2.91671 11.6666 2.54361 11.6666 2.08337V1.66671C11.6666 1.20647 12.0397 0.833374 12.5 0.833374ZM7.49013 2.908C7.81557 2.58256 8.34321 2.58256 8.66863 2.908L8.96329 3.20262C9.28871 3.52807 9.28871 4.0557 8.96329 4.38114C8.63779 4.70657 8.11019 4.70657 7.78476 4.38114L7.49013 4.08651C7.16469 3.76107 7.16469 3.23343 7.49013 2.908ZM17.5065 2.908C17.832 3.23343 17.832 3.76107 17.5065 4.08651L17.2119 4.38114C16.8865 4.70657 16.3588 4.70657 16.0334 4.38113C15.708 4.0557 15.708 3.52807 16.0334 3.20262L16.328 2.908C16.6535 2.58256 17.1811 2.58256 17.5065 2.908ZM17.9166 7.91671C17.9166 7.45647 18.2897 7.08337 18.75 7.08337H19.1666C19.6269 7.08337 20 7.45647 20 7.91671C20 8.37696 19.6269 8.75004 19.1666 8.75004H18.75C18.2897 8.75004 17.9166 8.37696 17.9166 7.91671Z`,fill:t})]}),vs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M6.66667 1.66669C7.1269 1.66669 7.5 2.03979 7.5 2.50002V3.33335H12.5V2.50002C12.5 2.03979 12.8731 1.66669 13.3333 1.66669C13.7936 1.66669 14.1667 2.03979 14.1667 2.50002V3.33335H15C16.3807 3.33335 17.5 4.45265 17.5 5.83335V7.50002H2.5V5.83335C2.5 4.45265 3.61929 3.33335 5 3.33335H5.83333V2.50002C5.83333 2.03979 6.20643 1.66669 6.66667 1.66669Z`,fill:t}),(0,U.jsx)(`path`,{d:`M2.5 15V9.16669H17.5V15C17.5 16.3808 16.3807 17.5 15 17.5H5C3.61929 17.5 2.5 16.3808 2.5 15Z`,fill:t})]}),ys=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10 2C14.4184 2 18 5.58158 18 10C18 14.4185 14.4185 18 10 18C5.58155 18 2 14.4184 2 10C2.00004 5.58158 5.58158 2 10 2ZM11.1826 10.5996C10.7724 10.5997 10.4286 10.9104 10.3867 11.3184L10.2412 12.748C10.2155 13.0006 10.3111 13.2511 10.499 13.4219L11.708 14.5195C11.9013 14.6954 11.9963 14.9547 11.9629 15.2139L11.8633 15.9824C11.857 16.0309 11.8546 16.079 11.8564 16.125C12.9968 15.7798 14.0019 15.1254 14.7754 14.2588L14.4102 12.3955C14.3727 12.2051 14.2669 12.0345 14.1133 11.916L12.6221 10.7666C12.4823 10.6588 12.3103 10.5998 12.1338 10.5996H11.1826ZM10 3.59961C7.64387 3.59978 5.58546 4.87352 4.47461 6.76953L4.53809 8.50586C4.54675 8.74249 4.66067 8.96314 4.84766 9.1084L6.89062 10.6953C7.39238 11.0847 8.12629 10.7619 8.17871 10.1289L8.30078 8.6543C8.33513 8.23947 8.68239 7.91992 9.09863 7.91992H9.79102C10.123 7.91992 10.4219 7.71451 10.54 7.4043L10.8574 6.56934C10.9192 6.40745 11.0321 6.26912 11.1787 6.17676L12.4541 5.37402C12.9023 5.09139 12.9312 4.50641 12.624 4.16211C11.8233 3.80168 10.9351 3.59965 10 3.59961Z`,fill:t})}),bs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M2.74408 6.91058C3.06952 6.58515 3.59715 6.58515 3.92259 6.91058L9.41075 12.3988C9.73617 12.7242 10.2638 12.7242 10.5893 12.3988L16.0774 6.91058C16.4028 6.58515 16.9305 6.58515 17.2559 6.91058C17.5813 7.23602 17.5813 7.76365 17.2559 8.0891L11.7677 13.5773C10.7915 14.5536 9.20858 14.5536 8.23225 13.5773L2.74408 8.0891C2.41864 7.76365 2.41864 7.23602 2.74408 6.91058Z`,fill:t})}),xs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M6.91119 2.74444C7.23663 2.41901 7.76349 2.41901 8.08893 2.74444L13.5772 8.23175C14.5535 9.20804 14.5534 10.7916 13.5772 11.7679L8.08893 17.2562C7.76357 17.5812 7.23655 17.5812 6.91119 17.2562C6.58576 16.9307 6.58576 16.4029 6.91119 16.0775L12.3985 10.5892C12.724 10.2637 12.7239 9.73584 12.3985 9.41046L6.91119 3.92218C6.58576 3.59674 6.58576 3.06988 6.91119 2.74444Z`,fill:t})}),Ss=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M2.74408 13.0894C2.41864 12.764 2.41864 12.2363 2.74408 11.9109L8.23225 6.42271C9.20858 5.44638 10.7915 5.44638 11.7677 6.42271L17.2559 11.9109C17.5813 12.2363 17.5813 12.764 17.2559 13.0894C16.9305 13.4148 16.4028 13.4148 16.0774 13.0894L10.5893 7.60114C10.2638 7.27584 9.73617 7.27584 9.41075 7.60114L3.92259 13.0894C3.59715 13.4148 3.06952 13.4148 2.74408 13.0894Z`,fill:t})}),Cs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M7.5 4.16667V15.8333H15C15.4602 15.8333 15.8333 15.4602 15.8333 15V5C15.8333 4.53977 15.4602 4.16667 15 4.16667H7.5ZM2.5 5C2.5 3.61929 3.61929 2.5 5 2.5H15C16.3807 2.5 17.5 3.61929 17.5 5V15C17.5 16.3807 16.3807 17.5 15 17.5H5C3.61929 17.5 2.5 16.3807 2.5 15V5Z`,fill:t})}),ws=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M9.16638 16.6663V10.8333H3.33337C2.87325 10.8333 2.50054 10.4603 2.50037 10.0002C2.50037 9.54001 2.87314 9.16626 3.33337 9.16626H9.16638V3.33325C9.16638 2.87301 9.54013 2.50024 10.0004 2.50024C10.4605 2.50042 10.8334 2.87312 10.8334 3.33325V9.16626H16.6664C17.1266 9.16626 17.5004 9.54001 17.5004 10.0002C17.5002 10.4603 17.1265 10.8333 16.6664 10.8333H10.8334V16.6663C10.8334 17.1264 10.4605 17.5001 10.0004 17.5002C9.54013 17.5002 9.16638 17.1265 9.16638 16.6663Z`,fill:t})}),Ts=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M9.44231 6.90365V16.1985H1.75L9.44231 6.90365ZM9.44231 3.57031C9.44231 5.6857 7.71154 7.41647 5.59615 7.41647C3.48077 7.41647 1.75 5.6857 1.75 3.57031H9.44231ZM10.7244 16.1985C10.7244 14.0831 12.4551 12.3524 14.5705 12.3524C16.6859 12.3524 18.4167 14.0831 18.4167 16.1985H10.7244ZM10.7244 12.8652V3.57031H18.4167L10.7244 12.8652Z`,fill:t})}),Es=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5.83337 1.66669C4.45267 1.66669 3.33337 2.78598 3.33337 4.16669V15.8334C3.33337 17.2141 4.45267 18.3334 5.83337 18.3334H14.1667C15.5475 18.3334 16.6667 17.2141 16.6667 15.8334V4.16669C16.6667 2.78598 15.5475 1.66669 14.1667 1.66669H5.83337ZM5.00004 15.8334C5.00004 16.2936 5.37314 16.6667 5.83337 16.6667H14.1667C14.627 16.6667 15 16.2936 15 15.8334V14.8578C14.7394 14.9499 14.4589 15 14.1667 15H5.83337C5.37314 15 5.00004 15.3731 5.00004 15.8334ZM7.50004 5.00002C7.03981 5.00002 6.66671 5.37312 6.66671 5.83335C6.66671 6.29359 7.03981 6.66669 7.50004 6.66669H12.5C12.9603 6.66669 13.3334 6.29359 13.3334 5.83335C13.3334 5.37312 12.9603 5.00002 12.5 5.00002H7.50004ZM6.66671 9.16669C6.66671 8.70644 7.03981 8.33335 7.50004 8.33335H10C10.4603 8.33335 10.8334 8.70644 10.8334 9.16669C10.8334 9.62694 10.4603 10 10 10H7.50004C7.03981 10 6.66671 9.62694 6.66671 9.16669Z`,fill:t})}),Ds=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10.8333 2.50002C10.8333 2.03979 10.4602 1.66669 10 1.66669C9.53975 1.66669 9.16667 2.03979 9.16667 2.50002V3.33335H4.58333C3.20262 3.33335 2.08333 4.45265 2.08333 5.83335V6.88965C1.58517 7.17783 1.25 7.71645 1.25 8.33335C1.25 8.95027 1.58517 9.48885 2.08333 9.77702V13.3334C2.08333 15.1743 3.57572 16.6667 5.41667 16.6667H14.5833C16.4242 16.6667 17.9167 15.1743 17.9167 13.3334V9.77702C18.4148 9.48885 18.75 8.95027 18.75 8.33335C18.75 7.71645 18.4148 7.17783 17.9167 6.88965V5.83335C17.9167 4.45265 16.7974 3.33335 15.4167 3.33335H10.8333V2.50002ZM7.08333 7.08335C6.39297 7.08335 5.83333 7.643 5.83333 8.33335C5.83333 9.02369 6.39297 9.58335 7.08333 9.58335C7.77369 9.58335 8.33333 9.02369 8.33333 8.33335C8.33333 7.643 7.77369 7.08335 7.08333 7.08335ZM12.9167 7.08335C12.2263 7.08335 11.6667 7.643 11.6667 8.33335C11.6667 9.02369 12.2263 9.58335 12.9167 9.58335C13.607 9.58335 14.1667 9.02369 14.1667 8.33335C14.1667 7.643 13.607 7.08335 12.9167 7.08335ZM8.33333 11.6667C7.8731 11.6667 7.5 12.0398 7.5 12.5C7.5 12.9603 7.8731 13.3334 8.33333 13.3334H11.6667C12.1269 13.3334 12.5 12.9603 12.5 12.5C12.5 12.0398 12.1269 11.6667 11.6667 11.6667H8.33333Z`,fill:t})}),Os=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M9.30825 2.5C8.61792 2.5 8.05827 3.05964 8.05827 3.75V16.2508C8.05827 16.9412 8.61792 17.5008 9.30825 17.5008H10.6999C11.3903 17.5008 11.9499 16.9412 11.9499 16.2508V3.75C11.9499 3.05964 11.3903 2.5 10.6999 2.5H9.30825Z`,fill:t}),(0,U.jsx)(`path`,{d:`M3.75 10.8342C3.05964 10.8342 2.5 11.3938 2.5 12.0842V16.2508C2.5 16.9412 3.05964 17.5008 3.75 17.5008H5.14167C5.83203 17.5008 6.39167 16.9412 6.39167 16.2508V12.0842C6.39167 11.3938 5.83203 10.8342 5.14167 10.8342H3.75Z`,fill:t}),(0,U.jsx)(`path`,{d:`M13.6165 7.91667C13.6165 7.22631 14.1762 6.66667 14.8665 6.66667H16.2582C16.9486 6.66667 17.5082 7.22631 17.5082 7.91667V16.2508C17.5082 16.9412 16.9486 17.5008 16.2582 17.5008H14.8665C14.1762 17.5008 13.6165 16.9412 13.6165 16.2508V7.91667Z`,fill:t})]}),ks=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5 2.5C3.61929 2.5 2.5 3.61929 2.5 5V15C2.5 16.3807 3.61929 17.5 5 17.5H15C16.3807 17.5 17.5 16.3807 17.5 15V5C17.5 3.61929 16.3807 2.5 15 2.5H5ZM4.16667 5C4.16667 4.53977 4.53977 4.16667 5 4.16667H15C15.4602 4.16667 15.8333 4.53977 15.8333 5V5.83333H4.16667V5ZM7.70833 10C7.70833 10.5753 7.24197 11.0417 6.66667 11.0417C6.09137 11.0417 5.625 10.5753 5.625 10C5.625 9.42467 6.09137 8.95833 6.66667 8.95833C7.24197 8.95833 7.70833 9.42467 7.70833 10ZM7.70833 13.3333C7.70833 13.9087 7.24197 14.375 6.66667 14.375C6.09137 14.375 5.625 13.9087 5.625 13.3333C5.625 12.758 6.09137 12.2917 6.66667 12.2917C7.24197 12.2917 7.70833 12.758 7.70833 13.3333ZM10 11.0417C10.5753 11.0417 11.0417 10.5753 11.0417 10C11.0417 9.42467 10.5753 8.95833 10 8.95833C9.42467 8.95833 8.95833 9.42467 8.95833 10C8.95833 10.5753 9.42467 11.0417 10 11.0417ZM11.0417 13.3333C11.0417 13.9087 10.5753 14.375 10 14.375C9.42467 14.375 8.95833 13.9087 8.95833 13.3333C8.95833 12.758 9.42467 12.2917 10 12.2917C10.5753 12.2917 11.0417 12.758 11.0417 13.3333ZM13.3333 11.0417C13.9087 11.0417 14.375 10.5753 14.375 10C14.375 9.42467 13.9087 8.95833 13.3333 8.95833C12.758 8.95833 12.2917 9.42467 12.2917 10C12.2917 10.5753 12.758 11.0417 13.3333 11.0417Z`,fill:t})}),As=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5.97559 3.33335C6.31878 2.36236 7.24482 1.66669 8.33333 1.66669H11.6667C12.7552 1.66669 13.6812 2.36236 14.0244 3.33335H15C16.3807 3.33335 17.5 4.45265 17.5 5.83335V15.8334C17.5 17.2141 16.3807 18.3334 15 18.3334H5C3.61929 18.3334 2.5 17.2141 2.5 15.8334V5.83335C2.5 4.45265 3.61929 3.33335 5 3.33335H5.97559ZM7.5 4.16669V5.00002H12.5V4.16669C12.5 3.70645 12.1269 3.33335 11.6667 3.33335H8.33333C7.8731 3.33335 7.5 3.70645 7.5 4.16669ZM13.1004 9.42202C13.4196 9.75359 13.4095 10.2811 13.0779 10.6003L9.74461 13.809C9.41458 14.1267 8.89001 14.1184 8.57015 13.7905L6.90346 12.0818C6.5821 11.7524 6.58866 11.2248 6.91812 10.9034C7.24758 10.582 7.77517 10.5886 8.09654 10.9181L9.18518 12.0341L11.9221 9.39957C12.2537 9.08039 12.7812 9.09044 13.1004 9.42202Z`,fill:t})}),js=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M11.2513 5.41669C11.2513 3.34562 9.57242 1.66669 7.50134 1.66669C5.43027 1.66669 3.75134 3.34562 3.75134 5.41669C3.75134 7.48775 5.43027 9.16669 7.50134 9.16669C9.57242 9.16669 11.2513 7.48775 11.2513 5.41669Z`,fill:t}),(0,U.jsx)(`path`,{d:`M14.5847 5.41669C14.5847 4.26609 13.6519 3.33335 12.5013 3.33335C12.0411 3.33335 11.668 2.96025 11.668 2.50002C11.668 2.03979 12.0411 1.66669 12.5013 1.66669C14.5724 1.66669 16.2513 3.34562 16.2513 5.41669C16.2513 7.48775 14.5724 9.16669 12.5013 9.16669C12.0411 9.16669 11.668 8.7936 11.668 8.33335C11.668 7.87312 12.0411 7.50002 12.5013 7.50002C13.6519 7.50002 14.5847 6.56728 14.5847 5.41669Z`,fill:t}),(0,U.jsx)(`path`,{d:`M14.2744 16.7337C13.8373 17.2174 13.1858 17.5 12.5015 17.5H2.50148C1.81718 17.5 1.16563 17.2174 0.728594 16.7337C0.277181 16.234 0.060212 15.5156 0.310834 14.7647C1.24903 11.9537 4.16277 10 7.50148 10C10.8403 10 13.7539 11.9537 14.6922 14.7647C14.9428 15.5156 14.7257 16.234 14.2744 16.7337Z`,fill:t}),(0,U.jsx)(`path`,{d:`M17.5014 17.5C18.1858 17.5 18.8373 17.2174 19.2743 16.7338C19.7257 16.2342 19.9428 15.5157 19.6922 14.7648C19.0273 12.7728 17.3646 11.2103 15.2797 10.4719C14.8458 10.3182 14.3696 10.5454 14.2159 10.9791C14.0623 11.4129 14.2894 11.8892 14.7233 12.0429C16.3896 12.6331 17.6298 13.8497 18.1112 15.2924C18.152 15.4146 18.1291 15.5152 18.0378 15.6164C17.9319 15.7334 17.7377 15.8334 17.5014 15.8334H17.0848C16.6246 15.8334 16.2514 16.2064 16.2514 16.6667C16.2514 17.1269 16.6246 17.5 17.0848 17.5H17.5014Z`,fill:t})]}),Ms=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M15 2.5C16.3807 2.5 17.5 3.61929 17.5 5V15C17.5 16.3807 16.3807 17.5 15 17.5H5C3.61929 17.5 2.5 16.3807 2.5 15V5C2.5 3.61929 3.61929 2.5 5 2.5H15ZM11.2373 6.83008C10.7773 6.83019 10.4045 7.20307 10.4043 7.66309C10.4044 8.12314 10.7772 8.49599 11.2373 8.49609H12.5254L10.6484 10.373C10.3666 10.6549 9.90892 10.6546 9.62695 10.373C8.75254 9.49894 7.36872 9.44417 6.43066 10.209L6.24902 10.373L4.875 11.748C4.54968 12.0734 4.54981 12.6003 4.875 12.9258C5.20045 13.2508 5.72743 13.251 6.05273 12.9258L7.42773 11.5518L7.54102 11.459C7.82107 11.2743 8.20165 11.3054 8.44824 11.5518C9.38095 12.4841 10.8934 12.4841 11.8262 11.5518L13.7031 9.6748V10.9619C13.7033 11.4219 14.0762 11.7956 14.5361 11.7959C14.9961 11.7956 15.37 11.4219 15.3701 10.9619V7.66309C15.37 7.23206 15.0418 6.87706 14.6221 6.83398L14.5361 6.83008H11.2373Z`,fill:t})}),Ns=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M9.45817 1.80518C9.80933 1.68449 10.1907 1.68449 10.5418 1.80518L16.3752 3.81039C17.0482 4.04174 17.5 4.67488 17.5 5.38654V9.92706C17.5 12.2661 16.5426 13.9516 15.1562 15.2641C13.8459 16.5046 12.1293 17.4303 10.5266 18.2946L10.3957 18.3651C10.1487 18.4984 9.85125 18.4984 9.60433 18.3651L9.47342 18.2946C7.8707 17.4303 6.15411 16.5046 4.84375 15.2641C3.45742 13.9516 2.5 12.2661 2.5 9.92706V5.38654C2.5 4.67488 2.95187 4.04174 3.62487 3.81039L9.45817 1.80518ZM10 6.66665C8.84942 6.66665 7.91667 7.59939 7.91667 8.74998C7.91667 9.60431 8.43083 10.3385 9.16667 10.66V12.5C9.16667 12.9602 9.53975 13.3333 10 13.3333C10.4602 13.3333 10.8333 12.9602 10.8333 12.5V10.66C11.5692 10.3385 12.0833 9.60431 12.0833 8.74998C12.0833 7.59939 11.1506 6.66665 10 6.66665Z`,fill:t})}),Ps=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M2.91589 5.83333C2.91589 3.99238 4.40827 2.5 6.24922 2.5C8.09017 2.5 9.58254 3.99238 9.58254 5.83333C9.58254 7.67428 8.09017 9.16667 6.24922 9.16667C4.40827 9.16667 2.91589 7.67428 2.91589 5.83333Z`,fill:t}),(0,U.jsx)(`path`,{d:`M10.4159 5.83333C10.4159 3.99238 11.9083 2.5 13.7492 2.5C15.5902 2.5 17.0825 3.99238 17.0825 5.83333C17.0825 7.67428 15.5902 9.16667 13.7492 9.16667C11.9083 9.16667 10.4159 7.67428 10.4159 5.83333Z`,fill:t}),(0,U.jsx)(`path`,{d:`M6.24901 10C8.64129 10 10.9105 11.6506 11.7552 14.6779C12.1968 16.2609 10.8467 17.5 9.46071 17.5H3.0373C1.65133 17.5 0.30124 16.2609 0.742855 14.6779C1.58744 11.6506 3.85669 10 6.24901 10Z`,fill:t}),(0,U.jsx)(`path`,{d:`M13.3612 14.2301C12.9547 12.773 12.2558 11.5405 11.3575 10.5851C12.1037 10.1988 12.9193 10 13.7496 10C16.142 10 18.4112 11.6506 19.2558 14.6779C19.6974 16.2609 18.3473 17.5 16.9613 17.5H12.7748C13.4149 16.6291 13.7071 15.4701 13.3612 14.2301Z`,fill:t})]}),Fs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{d:`M2.33546 4.64324C1.86867 3.24288 3.31833 1.97173 4.64571 2.61748L16.7403 8.50133C17.9904 9.1095 17.9904 10.8907 16.7403 11.4988L4.64571 17.3827C3.31833 18.0284 1.86868 16.7573 2.33546 15.3569L3.84335 10.8333H7.4995C7.95974 10.8333 8.33284 10.4602 8.33284 9.99992C8.33284 9.53967 7.95974 9.16658 7.4995 9.16658H3.84324L2.33546 4.64324Z`,fill:t})}),Is=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M1.66663 5C1.66663 3.61929 2.78592 2.5 4.16663 2.5H15.8333C17.214 2.5 18.3333 3.61929 18.3333 5V11.6667C18.3333 13.0474 17.214 14.1667 15.8333 14.1667H4.16663C2.78592 14.1667 1.66663 13.0474 1.66663 11.6667V5Z`,fill:t}),(0,U.jsx)(`path`,{d:`M5.27124 17.4547C6.75712 16.9436 8.34671 16.6667 10.0002 16.6667C11.6537 16.6667 13.2433 16.9436 14.7291 17.4547C15.1644 17.6044 15.6385 17.3729 15.7882 16.9377C15.9379 16.5025 15.7065 16.0283 15.2712 15.8787C13.6138 15.3085 11.8411 15 10.0002 15C8.15925 15 6.38661 15.3085 4.72913 15.8787C4.29392 16.0283 4.06247 16.5025 4.21217 16.9377C4.36187 17.3729 4.83603 17.6044 5.27124 17.4547Z`,fill:t})]}),Ls=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M10.0002 1.25C8.47324 1.25 7.22039 2.42328 7.09396 3.91747C5.10461 4.75431 3.55308 6.42324 2.87382 8.48983C2.73011 8.92708 2.96805 9.398 3.40529 9.54175C3.84251 9.68542 4.31345 9.4475 4.45715 9.01025C4.95174 7.50553 6.04335 6.27005 7.45089 5.58491C7.94924 6.47877 8.90407 7.08333 10.0002 7.08333C11.611 7.08333 12.9168 5.7775 12.9168 4.16667C12.9168 2.55583 11.611 1.25 10.0002 1.25Z`,fill:t}),(0,U.jsx)(`path`,{d:`M15.6565 5.90823C15.3542 5.56125 14.8278 5.52507 14.4808 5.82744C14.1338 6.1298 14.0976 6.65619 14.4 7.00317C15.2934 8.02841 15.8335 9.3668 15.8335 10.8335C15.8335 10.9737 15.8286 11.1127 15.8189 11.2503C14.7944 11.2335 13.7915 11.7582 13.2428 12.7085C12.4374 14.1034 12.9154 15.887 14.3103 16.6923C15.7051 17.4976 17.4887 17.0197 18.294 15.6249C19.0565 14.3042 18.6686 12.635 17.4413 11.7777C17.4802 11.4681 17.5002 11.153 17.5002 10.8335C17.5002 8.94913 16.8043 7.22535 15.6565 5.90823Z`,fill:t}),(0,U.jsx)(`path`,{d:`M6.75101 12.7084C5.94568 11.3136 4.16209 10.8357 2.76724 11.641C1.37238 12.4463 0.894476 14.2299 1.69979 15.6248C2.46351 16.9475 4.10703 17.4457 5.46446 16.8068C6.72381 17.7643 8.29636 18.3333 10.0002 18.3333C10.4798 18.3333 10.9496 18.2882 11.4054 18.2018C11.8576 18.1159 12.1547 17.6798 12.0688 17.2277C11.9831 16.7755 11.547 16.4785 11.0948 16.5643C10.7409 16.6314 10.3751 16.6667 10.0002 16.6667C8.78708 16.6667 7.66172 16.2971 6.7287 15.6638C7.25286 14.7855 7.2987 13.6571 6.75101 12.7084Z`,fill:t})]}),Rs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M2.50208 4.99963C2.50208 3.62007 3.62043 2.50171 4.99999 2.50171H6.66666C8.04623 2.50171 9.16458 3.62007 9.16458 4.99963V6.66629C9.16458 8.04586 8.04623 9.16425 6.66666 9.16425H4.99999C3.62043 9.16425 2.50208 8.04586 2.50208 6.66629V4.99963Z`,fill:t}),(0,U.jsx)(`path`,{d:`M2.50208 13.333C2.50208 11.9534 3.62043 10.8351 4.99999 10.8351H6.66666C8.04623 10.8351 9.16458 11.9534 9.16458 13.333V14.9997C9.16458 16.3792 8.04623 17.4976 6.66666 17.4976H4.99999C3.62043 17.4976 2.50208 16.3792 2.50208 14.9997V13.333Z`,fill:t}),(0,U.jsx)(`path`,{d:`M10.8354 4.99963C10.8354 3.62007 11.9537 2.50171 13.3333 2.50171H15C16.3796 2.50171 17.4979 3.62007 17.4979 4.99963V6.66629C17.4979 8.04586 16.3796 9.16425 15 9.16425H13.3333C11.9537 9.16425 10.8354 8.04586 10.8354 6.66629V4.99963Z`,fill:t}),(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M14.1667 10.8351C12.3268 10.8351 10.8354 12.3265 10.8354 14.1663C10.8354 16.0061 12.3268 17.4976 14.1667 17.4976C16.0065 17.4976 17.4979 16.0061 17.4979 14.1663C17.4979 12.3265 16.0065 10.8351 14.1667 10.8351ZM12.4979 14.1663C12.4979 13.2447 13.2451 12.4976 14.1667 12.4976C15.0883 12.4976 15.8354 13.2447 15.8354 14.1663C15.8354 15.0879 15.0883 15.8351 14.1667 15.8351C13.2451 15.8351 12.4979 15.0879 12.4979 14.1663Z`,fill:t})]}),zs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M9.16663 4.37799L4.70895 3.38739C3.14767 3.04044 1.66663 4.22849 1.66663 5.82787V14.0799C1.66663 15.2516 2.48046 16.2662 3.6243 16.5204L9.16663 17.7519V4.37799Z`,fill:t}),(0,U.jsx)(`path`,{d:`M10.8333 17.7519L16.3756 16.5204C17.5195 16.2662 18.3333 15.2516 18.3333 14.0799V5.82787C18.3333 4.22849 16.8522 3.04044 15.291 3.38739L10.8333 4.37799V17.7519Z`,fill:t})]}),Bs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5.00159 2.50002L15.0015 2.5C16.3823 2.5 17.5016 3.61928 17.5016 5V13.3632C17.5016 14.7438 16.3823 15.8631 15.0016 15.8632H12.813L10.5297 17.7548C10.2199 18.0115 9.77096 18.0102 9.46271 17.7517L7.2096 15.8632H5.00159C3.62088 15.8632 2.50159 14.7438 2.50159 13.3632V5.00002C2.50159 3.61931 3.62088 2.50002 5.00159 2.50002ZM12.8807 8.29759C13.2061 7.97215 13.2061 7.44452 12.8807 7.11907C12.5552 6.79364 12.0276 6.79364 11.7022 7.11907L9.37479 9.4465L8.71404 8.78575C8.38854 8.46033 7.86094 8.46033 7.5355 8.78575C7.21006 9.11117 7.21006 9.63883 7.5355 9.96425L8.78554 11.2142C8.94179 11.3705 9.15371 11.4583 9.37479 11.4583C9.59579 11.4583 9.80771 11.3705 9.96404 11.2142L12.8807 8.29759Z`,fill:t})}),Vs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M6.66671 2.5C5.286 2.5 4.16671 3.61929 4.16671 5V5.83333H3.33337C1.95267 5.83333 0.833374 6.95262 0.833374 8.33333V15C0.833374 16.3807 1.95267 17.5 3.33337 17.5H13.3334C14.7141 17.5 15.8334 16.3807 15.8334 15V14.1667H16.6667C18.0475 14.1667 19.1667 13.0474 19.1667 11.6667V6.66667C19.1667 5.28596 18.0475 4.16667 16.6667 4.16667H12.0119L11.0775 3.23223C10.6086 2.76339 9.97271 2.5 9.30971 2.5H6.66671ZM15.8334 12.5H16.6667C17.127 12.5 17.5 12.1269 17.5 11.6667V6.66667C17.5 6.20643 17.127 5.83333 16.6667 5.83333H12.0119C11.5699 5.83333 11.146 5.65774 10.8334 5.34517L9.89896 4.41074C9.74263 4.25447 9.53071 4.16667 9.30971 4.16667H6.66671C6.20647 4.16667 5.83337 4.53977 5.83337 5V5.83333H5.97635C6.63939 5.83333 7.27527 6.09672 7.74412 6.56557L8.67854 7.5H13.3334C14.7141 7.5 15.8334 8.61925 15.8334 10V12.5Z`,fill:t})}),Hs=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M1.66663 9.99992C1.66663 5.58343 5.4431 2.08325 9.99996 2.08325C14.5568 2.08325 18.3333 5.58343 18.3333 9.99992C18.3333 11.562 17.913 12.6835 16.9574 13.2783C16.0843 13.8218 14.9975 13.7541 14.1464 13.6434C13.8439 13.6041 13.5252 13.5514 13.2263 13.5021C13.0904 13.4796 12.9585 13.4578 12.8341 13.4383C12.4142 13.3723 12.0475 13.3259 11.7265 13.3213C11.0814 13.3118 10.8666 13.4633 10.7453 13.7059C10.6762 13.8443 10.6605 14.0336 10.7693 14.3558C10.867 14.6452 11.023 14.9277 11.2033 15.2539C11.2355 15.3123 11.2685 15.372 11.3021 15.4335C11.402 15.6163 11.5154 15.8305 11.5951 16.0417C11.6684 16.2353 11.7641 16.5521 11.6931 16.8989C11.606 17.3247 11.3133 17.6088 10.9717 17.7559C10.6767 17.8829 10.3344 17.9166 9.99996 17.9166C5.4431 17.9166 1.66663 14.4164 1.66663 9.99992ZM8.74996 7.91658C9.44029 7.91658 9.99996 7.35694 9.99996 6.66658C9.99996 5.97623 9.44029 5.41659 8.74996 5.41659C8.0596 5.41659 7.49996 5.97623 7.49996 6.66658C7.49996 7.35694 8.0596 7.91658 8.74996 7.91658ZM7.29163 10.2083C7.29163 10.8986 6.73198 11.4583 6.04163 11.4583C5.35127 11.4583 4.79163 10.8986 4.79163 10.2083C4.79163 9.51792 5.35127 8.95825 6.04163 8.95825C6.73198 8.95825 7.29163 9.51792 7.29163 10.2083ZM12.9166 9.16658C13.607 9.16658 14.1666 8.60692 14.1666 7.91658C14.1666 7.22623 13.607 6.66658 12.9166 6.66658C12.2263 6.66658 11.6666 7.22623 11.6666 7.91658C11.6666 8.60692 12.2263 9.16658 12.9166 9.16658Z`,fill:t})}),Us=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M9.99996 1.66675C7.92889 1.66675 6.24996 3.34568 6.24996 5.41675C6.24996 7.48781 7.92889 9.16675 9.99996 9.16675C12.071 9.16675 13.75 7.48781 13.75 5.41675C13.75 3.34568 12.071 1.66675 9.99996 1.66675Z`,fill:t}),(0,U.jsx)(`path`,{d:`M10.0012 10.0001C6.80794 10.0001 4.36401 11.9136 3.37167 14.5967C3.08798 15.3638 3.2822 16.1199 3.73317 16.6573C4.17264 17.1811 4.85107 17.5001 5.58189 17.5001H12.2916V14.8328C11.4003 14.0697 10.8333 12.9354 10.8333 11.6667C10.8333 11.1067 10.9438 10.5726 11.1441 10.0847C10.7754 10.029 10.394 10.0001 10.0012 10.0001Z`,fill:t}),(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M15 9.16675C13.6192 9.16675 12.5 10.286 12.5 11.6667C12.5 12.6757 13.0976 13.5451 13.9583 13.9401V16.8832C13.9583 17.0097 14.0158 17.1294 14.1147 17.2085L14.7397 17.7085C14.8919 17.8302 15.108 17.8302 15.2602 17.7085L15.8852 17.2085C15.9841 17.1294 16.0416 17.0097 16.0416 16.8832V16.1892L15.4166 15.6251L16.0416 15.0001V13.9401C16.9023 13.5451 17.5 12.6757 17.5 11.6667C17.5 10.286 16.3807 9.16675 15 9.16675ZM14.1666 11.6667C14.1666 11.2065 14.5397 10.8334 15 10.8334C15.4602 10.8334 15.8333 11.2065 15.8333 11.6667C15.8333 12.127 15.4602 12.5001 15 12.5001C14.5397 12.5001 14.1666 12.127 14.1666 11.6667Z`,fill:t})]}),Ws=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsxs)(W,{size:e,...n,children:[(0,U.jsx)(`path`,{d:`M9.99996 1.66675C7.92889 1.66675 6.24996 3.34568 6.24996 5.41675C6.24996 7.48781 7.92889 9.16675 9.99996 9.16675C12.071 9.16675 13.75 7.48781 13.75 5.41675C13.75 3.34568 12.071 1.66675 9.99996 1.66675Z`,fill:t}),(0,U.jsx)(`path`,{d:`M10.0012 10.0001C6.80794 10.0001 4.36401 11.9136 3.37167 14.5967C3.08798 15.3638 3.2822 16.1199 3.73317 16.6573C4.17264 17.1811 4.85107 17.5001 5.58189 17.5001H14.4205C15.1513 17.5001 15.8297 17.1811 16.2692 16.6573C16.7202 16.1199 16.9144 15.3638 16.6307 14.5967C15.6384 11.9136 13.1945 10.0001 10.0012 10.0001Z`,fill:t})]}),Gs=({size:e=20,color:t=`#5C6970`,...n})=>(0,U.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 16 16`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...n,children:(0,U.jsx)(`path`,{fill:t,d:`M2.499 11a.5.5 0 0 1 .477.348l.256.797a1.01 1.01 0 0 0 .63.633l.789.248a.5.5 0 0 1 .001.954l-.79.252a1.007 1.007 0 0 0-.63.633l-.252.787a.5.5 0 0 1-.95.008l-.266-.79a1.034 1.034 0 0 0-.636-.639l-.781-.252a.5.5 0 0 1-.002-.95l.794-.26a1.023 1.023 0 0 0 .636-.634l.248-.786A.5.5 0 0 1 2.5 11ZM1 7.513a1 1 0 0 1 .69-.953l2.583-.844a3.95 3.95 0 0 0 2.465-2.457l.808-2.56A1 1 0 0 1 9.452.695l.832 2.598a3.906 3.906 0 0 0 2.448 2.453l2.569.811a1 1 0 0 1 .004 1.906l-2.572.823a3.896 3.896 0 0 0-2.449 2.454l-.82 2.565a1 1 0 0 1-1.9.014l-.866-2.567v-.002A3.971 3.971 0 0 0 4.24 9.284l-2.547-.821A1 1 0 0 1 1 7.513Z`})}),Ks=({size:e,color:t=`#5C6970`,...n})=>(0,U.jsx)(W,{size:e,...n,children:(0,U.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M12.5 12.4269L9.99996 14.5519V16.028L12.0954 14.7707C12.3464 14.6202 12.5 14.3489 12.5 14.0562V12.4269ZM8.33329 14.5117L5.48812 11.6665H3.97178C2.67629 11.6665 1.87611 10.2532 2.54263 9.14233L3.79988 7.04695C4.25168 6.29394 5.06545 5.83319 5.94361 5.83319H9.01221C11.116 3.60805 13.5005 1.97393 16.5951 1.7053C17.5694 1.62072 18.3791 2.43041 18.2945 3.40466C18.0259 6.49924 16.3918 8.88383 14.1666 10.9877V14.0562C14.1666 14.9343 13.7059 15.7482 12.9529 16.1999L10.8575 17.4572C9.74654 18.1237 8.33329 17.3235 8.33329 16.028V14.5117ZM7.57293 7.49986H5.94361C5.65089 7.49986 5.37963 7.65344 5.22903 7.90445L3.97178 9.99983H5.44793L7.57293 7.49986ZM1.66663 15.8332C1.66663 14.4525 2.78592 13.3332 4.16663 13.3332C5.54733 13.3332 6.66663 14.4525 6.66663 15.8332C6.66663 17.2139 5.54733 18.3332 4.16663 18.3332H2.49996C2.03973 18.3332 1.66663 17.9601 1.66663 17.4998V15.8332Z`,fill:t})}),qs=P.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  width: 256px;
  background-color: white;
  border: 1px solid #d8dcde;
  border-radius: 8px;
  box-shadow: 0px 16px 24px 0px rgba(10, 13, 14, 0.16);
  padding: 4px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,Js=P.button`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  width: 100%;
  border: none;
  background-color: ${e=>e.$isActive?`#293239`:`transparent`};
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.15s;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${e=>e.$isActive?`white`:`#293239`};
  text-align: left;

  &:hover {
    background-color: ${e=>e.$isActive?`#293239`:`rgba(0, 0, 0, 0.04)`};
  }

  &:active {
    background-color: ${e=>e.$isActive?`#293239`:`rgba(0, 0, 0, 0.08)`};
  }
`,Ys=P.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
`,Xs=[{id:`support`,name:`Support`,icon:$o},{id:`knowledge`,name:`Knowledge`,icon:Es},{id:`ai-agents`,name:`AI agents`,icon:Ds},{id:`chat`,name:`Chat`,icon:es},{id:`voice`,name:`Voice`,icon:ts},{id:`analytics`,name:`Analytics`,icon:Os},{id:`workforce-management`,name:`Workforce management`,icon:ks},{id:`quality-assurance`,name:`Quality assurance`,icon:As},{id:`community`,name:`Community`,icon:js},{id:`sales`,name:`Sales`,icon:Ms},{id:`admin-center`,name:`Admin center`,icon:Ns}],Zs=({currentProduct:e=`support`,onSelectProduct:t,onClose:n})=>{let r=e=>{t?.(e),n?.()};return(0,U.jsx)(qs,{children:Xs.map(t=>{let n=t.icon,i=t.id===e;return(0,U.jsxs)(Js,{$isActive:i,onClick:()=>r(t.id),children:[(0,U.jsx)(Ys,{children:(0,U.jsx)(n,{size:20,color:i?`white`:`#5C6970`})}),(0,U.jsx)(`span`,{children:t.name})]},t.id)})})},Qs=P.header`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background-color: #f8f9f9;
  width: 100%;
  height: 48px;
  position: relative;
  z-index: 10;
`,$s=P.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,ec=P.div`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  padding-right: 4px;
`,tc=P.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,nc=P.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  width: 40px;
`,rc=P.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s;

  &:hover {
    background-color: rgba(92, 105, 112, 0.08);
  }

  &:active {
    background-color: rgba(92, 105, 112, 0.16);
  }
`,ic=P.span`
  font-family: 'SF Pro Text', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #293239;
`,ac=P.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  padding: 6px 12px;
  border-radius: 8px;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: #293239;
`,oc=P.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 320px;
  min-width: 240px;
  padding: 6px 12px;
  background-color: white;
  border: 1px solid #b0b8be;
  border-radius: 8px;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #5c6970;
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    border-color: #87929d;
  }

  &:focus-within {
    border-color: #1f73b7;
    outline: none;
  }
`,sc=P.div`
  width: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
`,cc=P.div`
  width: 1px;
  height: 24px;
  background-color: #d8dcde;
`,lc=P.button`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 6px 12px;
  border: none;
  background-color: transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: #293239;

  &:hover {
    background-color: rgba(92, 105, 112, 0.08);
  }

  &:active {
    background-color: rgba(92, 105, 112, 0.16);
  }

  &:disabled {
    color: #848f99;
    cursor: not-allowed;
  }
`,uc=P.button`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 6px 12px;
  border: none;
  background-color: transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: #293239;

  &:hover {
    background-color: rgba(92, 105, 112, 0.08);
  }

  &:active {
    background-color: rgba(92, 105, 112, 0.16);
  }

  &:disabled {
    color: #848f99;
    cursor: not-allowed;
    background-color: transparent;
  }
`,dc=P.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background-color: transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s;
  padding: 0;
  position: relative;

  &:hover {
    background-color: rgba(92, 105, 112, 0.08);
  }

  &:active {
    background-color: rgba(92, 105, 112, 0.16);
  }

  &:disabled {
    cursor: not-allowed;
  }
`,fc=P.div`
  position: absolute;
  top: -4px;
  right: -4px;
  width: 16px;
  height: 16px;
  background-color: #d93f4c;
  border-radius: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 10px;
  font-weight: 600;
  line-height: normal;
  letter-spacing: 0.12px;
  color: white;
`;P.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;var pc=({currentProduct:e=`support`,onProductChange:t})=>{let[n,r]=(0,j.useState)(!1),i=(0,j.useRef)(null),a=e=>{t?.(e)};(0,j.useEffect)(()=>{let e=e=>{i.current&&!i.current.contains(e.target)&&r(!1)};if(n)return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[n]);let o=Xs.find(t=>t.id===e)||Xs[0],s=e===`admin-center`,c=e===`knowledge`,l=e===`ai-agents`,u=e===`workforce-management`,d=e===`quality-assurance`,f=e===`analytics`;return(0,U.jsxs)(Qs,{children:[(0,U.jsxs)($s,{children:[(0,U.jsx)(nc,{children:(0,U.jsx)(Ts,{size:20})}),(0,U.jsxs)(rc,{ref:i,onClick:()=>r(!n),children:[(0,U.jsx)(ic,{children:o.name}),(0,U.jsx)(bs,{size:12}),n&&(0,U.jsx)(Zs,{currentProduct:e,onSelectProduct:a,onClose:()=>r(!1)})]})]}),(0,U.jsx)(ec,{children:s?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,U.jsx)(sc,{children:(0,U.jsx)(cc,{})}),(0,U.jsx)(ac,{children:`Camera obscura`})]}),(0,U.jsxs)(tc,{children:[(0,U.jsxs)(oc,{children:[(0,U.jsx)(rs,{size:16}),(0,U.jsx)(`span`,{children:`Search admin center`})]}),(0,U.jsx)(dc,{children:(0,U.jsx)(as,{size:20})}),(0,U.jsx)(Wo,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,U.jsx)(Ws,{size:16,color:`#5C6970`})})]})]}):c?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,U.jsx)(sc,{children:(0,U.jsx)(cc,{})}),(0,U.jsxs)(rc,{children:[(0,U.jsx)(`span`,{style:{fontSize:`12px`,fontWeight:600,lineHeight:`16px`,letterSpacing:`-0.0004px`,color:`#293239`},children:`Joe's Coffee`}),(0,U.jsx)(bs,{size:12})]})]}),(0,U.jsxs)(tc,{children:[(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,U.jsx)(uc,{size:`small`,children:`Create content`}),(0,U.jsx)(uc,{size:`small`,disabled:!0,children:`Help center`})]}),(0,U.jsx)(dc,{children:(0,U.jsx)(as,{size:20})}),(0,U.jsx)(Wo,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,U.jsx)(Ws,{size:16,color:`#5C6970`})})]})]}):l?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,U.jsx)(sc,{children:(0,U.jsx)(cc,{})}),(0,U.jsx)(ac,{children:`Camera obscura`})]}),(0,U.jsxs)(tc,{children:[(0,U.jsxs)(rc,{children:[(0,U.jsx)(`span`,{style:{fontSize:`12px`,fontWeight:600,lineHeight:`16px`,letterSpacing:`-0.0004px`,color:`#293239`},children:`Test bot`}),(0,U.jsx)(bs,{size:12})]}),(0,U.jsx)(dc,{children:(0,U.jsx)(as,{size:20})}),(0,U.jsx)(Wo,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,U.jsx)(Ws,{size:16,color:`#5C6970`})})]})]}):u?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(`div`,{}),(0,U.jsxs)(tc,{children:[(0,U.jsxs)(oc,{children:[(0,U.jsx)(rs,{size:16}),(0,U.jsx)(`span`,{children:`Search`})]}),(0,U.jsx)(dc,{children:(0,U.jsx)(ys,{size:20})}),(0,U.jsx)(Wo,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,U.jsx)(Ws,{size:16,color:`#5C6970`})})]})]}):d||f?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(`div`,{}),(0,U.jsxs)(tc,{children:[(0,U.jsxs)(oc,{children:[(0,U.jsx)(rs,{size:16}),(0,U.jsx)(`span`,{children:`Search`})]}),(0,U.jsx)(Wo,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,U.jsx)(Ws,{size:16,color:`#5C6970`})})]})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`},children:[(0,U.jsx)(sc,{children:(0,U.jsx)(cc,{})}),(0,U.jsxs)(lc,{children:[(0,U.jsx)(ws,{size:12}),(0,U.jsx)(`span`,{children:`Add`})]})]}),(0,U.jsxs)(tc,{children:[(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,U.jsx)(dc,{children:(0,U.jsx)(rs,{size:20})}),(0,U.jsx)(uc,{size:`small`,disabled:!0,children:`Conversations`}),(0,U.jsx)(dc,{children:(0,U.jsx)(es,{size:20})}),(0,U.jsx)(dc,{children:(0,U.jsx)(ts,{size:20})})]}),(0,U.jsx)(sc,{children:(0,U.jsx)(cc,{})}),(0,U.jsxs)(dc,{children:[(0,U.jsx)(ns,{size:20}),(0,U.jsx)(fc,{children:`1`})]}),(0,U.jsx)(dc,{children:(0,U.jsx)(Ks,{size:20})}),(0,U.jsx)(Wo,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,U.jsx)(Ws,{size:16,color:`#5C6970`})})]})]})})]})},mc=P.nav`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 56px;
  padding: 12px 0;
  background-color: #f8f9f9;
  position: relative;
`,hc=P.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 231px;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0), rgba(92, 105, 112, 0.08));
  pointer-events: none;
`,gc=P.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  z-index: 1;
`,_c=P.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 48px;
`,vc=P.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background-color: ${e=>e.$isActive?`#293239`:`transparent`};
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
  padding: 0;

  &:hover {
    background-color: ${e=>e.$isActive?`#293239`:`rgba(0, 0, 0, 0.08)`};
  }
`,G=P.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  z-index: 1;
`,yc=P.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  width: 56px;
  height: 48px;
  padding: 0 16px;
`,bc=P.div`
  width: 23px;
  height: 1px;
  background-color: #d8dcde;
`,xc=P.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background-color: white;
  border-radius: 24px;
  cursor: pointer;
  transition: all 0.15s;
  padding: 0;
  box-shadow: 0px 4px 8px 0px rgba(10, 13, 14, 0.16);

  &:hover {
    background-color: rgba(92, 105, 112, 0.08);
  }

  &:active {
    background-color: rgba(92, 105, 112, 0.16);
  }
`,Sc=[{id:0,icon:Go,label:`Home`},{id:1,icon:Ko,label:`Inbox`},{id:2,icon:qo,label:`Contacts`},{id:3,icon:Jo,label:`Organization`},{id:4,icon:Yo,label:`Custom Objects`},{id:5,icon:Xo,label:`Analytics`},{id:6,icon:Qo,label:`Settings`}],Cc=[{id:0,icon:Go,label:`Home`},{id:1,icon:Jo,label:`Account`},{id:2,icon:Ps,label:`People`},{id:3,icon:Fs,label:`Channels`},{id:4,icon:Gs,label:`AI`},{id:5,icon:Is,label:`Workspaces`},{id:6,icon:Ls,label:`Objects & rules`},{id:7,icon:Rs,label:`Apps and integrations`}],wc=[{id:0,icon:Go,label:`Home`},{id:1,icon:zs,label:`Knowledge`},{id:2,icon:Bs,label:`Moderate content`},{id:3,icon:Vs,label:`Arrange content`},{id:4,icon:Hs,label:`Customize design`},{id:5,icon:Us,label:`User permissions`},{id:6,icon:Qo,label:`Settings`}],Tc=[{id:0,icon:Xo,label:`Analytics`},{id:1,icon:cs,label:`Content`},{id:2,icon:ss,label:`Conversations`},{id:3,icon:Qo,label:`Settings`},{id:4,icon:null,label:`separator`},{id:5,icon:ls,label:`AI agent management`},{id:6,icon:Us,label:`Permissions`},{id:7,icon:us,label:`Database`},{id:8,icon:ds,label:`Apps`},{id:9,icon:fs,label:`Integrations`}],Ec=[{id:0,icon:Zo,label:`Real-time monitoring`},{id:1,icon:ps,label:`Dashboard`},{id:2,icon:Xo,label:`Reports`},{id:3,icon:us,label:`Data`},{id:4,icon:ms,label:`Export`},{id:5,icon:Qo,label:`Settings`}],Dc=[{id:0,icon:ps,label:`Dashboard`},{id:1,icon:ss,label:`Conversations`},{id:2,icon:hs,label:`Reviews`},{id:3,icon:Ko,label:`Inbox`},{id:4,icon:gs,label:`Training`}],Oc=[{id:0,icon:Zo,label:`Real-time monitoring`},{id:1,icon:Xo,label:`Analytics`},{id:2,icon:_s,label:`Forecasting`},{id:3,icon:vs,label:`Scheduling`},{id:4,icon:Ps,label:`Team`},{id:5,icon:Qo,label:`Settings`}],kc=({currentProduct:e,activeNavItem:t,setActiveNavItem:n,isSubnavExpanded:r,setIsSubnavExpanded:i})=>{let a=e===`admin-center`?Cc:e===`knowledge`?wc:e===`ai-agents`?Tc:e===`analytics`?Ec:e===`quality-assurance`?Dc:e===`workforce-management`?Oc:Sc,o=e===`knowledge`||e===`ai-agents`;return(0,U.jsxs)(mc,{children:[(0,U.jsx)(hc,{}),(0,U.jsx)(gc,{children:a.map(e=>{if(e.label===`separator`)return(0,U.jsx)(yc,{children:(0,U.jsx)(bc,{})},e.id);let r=t===e.id,i=typeof e.icon==`function`?e.icon:null;return(0,U.jsx)(_c,{children:(0,U.jsx)(vc,{$isActive:r,onClick:()=>n(e.id),"aria-label":e.label,children:i?(0,U.jsx)(i,{size:20,color:r?`white`:`#5C6970`}):e.icon})},e.id)})}),(0,U.jsx)(G,{children:o&&(0,U.jsx)(xc,{onClick:()=>i(!r),"aria-label":r?`Collapse`:`Expand`,children:(0,U.jsx)(Cs,{size:20,color:`#5C6970`})})})]})},Ac=P.div`
  display: flex;
  flex-direction: column;
  width: 240px;
  height: 100%;
  background-color: #f8f9f9;
  padding: 8px;
`,jc=P.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 12px 12px 12px 12px;
  width: 100%;
`,Mc=P.h2`
  flex: 1;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: -0.45px;
  color: #2f3941;
  margin: 0;
  padding: 4px 0;
`,Nc=P.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background-color: transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s;
  padding: 0;

  &:hover {
    background-color: rgba(92, 105, 112, 0.08);
  }

  &:active {
    background-color: rgba(92, 105, 112, 0.16);
  }
`,Pc=P.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 12px;
  width: 100%;
`,Fc=P.div`
  display: flex;
  align-items: center;
  height: 32px;
  padding: 0 8px 0 12px;
  border-radius: 8px;
  background-color: ${e=>e.$isCurrent?`#293239`:`transparent`};
  cursor: pointer;
  transition: background-color 0.15s;

  &:hover {
    background-color: ${e=>e.$isCurrent?`#293239`:`rgba(92, 105, 112, 0.08)`};
  }

  &:active {
    background-color: ${e=>e.$isCurrent?`#293239`:`rgba(92, 105, 112, 0.16)`};
  }
`,Ic=P.p`
  flex: 1;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${e=>e.$isCurrent?`white`:`#2f3941`};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 0;
`,Lc=P.div`
  display: flex;
  align-items: center;
  justify-center: center;
  min-width: 20px;
  height: 20px;
  padding: 2px 8px;
  background-color: rgba(92, 105, 112, 0.16);
  border-radius: 16px;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: #49545c;
  text-align: center;
`,Rc=P.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`,zc=P.div`
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 4px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s;

  &:hover {
    background-color: rgba(92, 105, 112, 0.08);
  }

  &:active {
    background-color: rgba(92, 105, 112, 0.16);
  }
`,Bc=P.div`
  display: flex;
  flex: 1;
  gap: 8px;
  align-items: center;
  padding: 12px 8px 12px 8px;
`,Vc=P.p`
  flex: 1;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: #68737d;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 0;
`,Hc=P.div`
  flex: 1;
  height: 1px;
  background-color: #d8dcde;
`,Uc=P.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 100%;
`,Wc=P(Fc)`
  padding-left: ${e=>e.$depth*24+12}px;
`,Gc=()=>{let[e,t]=(0,j.useState)(!0);return(0,U.jsxs)(Ac,{children:[(0,U.jsxs)(jc,{children:[(0,U.jsx)(Mc,{children:`Knowledge`}),(0,U.jsx)(Nc,{children:(0,U.jsx)(ws,{size:20,color:`#5C6970`})})]}),(0,U.jsx)(Pc,{children:(0,U.jsx)(Fc,{$isCurrent:!0,children:(0,U.jsx)(Ic,{$isCurrent:!0,children:`Sources`})})}),(0,U.jsxs)(Rc,{children:[(0,U.jsxs)(zc,{onClick:()=>t(!e),children:[(0,U.jsxs)(Bc,{children:[(0,U.jsx)(Vc,{children:`Content`}),(0,U.jsx)(Hc,{})]}),(0,U.jsx)(Uc,{children:e?(0,U.jsx)(Ss,{size:16,color:`#5C6970`}):(0,U.jsx)(xs,{size:16,color:`#5C6970`})})]}),e&&(0,U.jsxs)(Pc,{children:[(0,U.jsxs)(Fc,{children:[(0,U.jsx)(Ic,{children:`All content`}),(0,U.jsx)(Lc,{children:`24`})]}),(0,U.jsxs)(Wc,{$depth:0,children:[(0,U.jsx)(xs,{size:16,color:`#5C6970`}),(0,U.jsx)(Ic,{style:{marginLeft:`8px`},children:`Joe's Coffee`}),(0,U.jsx)(Lc,{children:`24`})]}),(0,U.jsxs)(Wc,{$depth:1,children:[(0,U.jsx)(xs,{size:16,color:`#5C6970`}),(0,U.jsx)(Ic,{style:{marginLeft:`8px`},children:`Getting Started`})]}),(0,U.jsxs)(Wc,{$depth:1,children:[(0,U.jsx)(xs,{size:16,color:`#5C6970`}),(0,U.jsx)(Ic,{style:{marginLeft:`8px`},children:`Troubleshooting Guides`})]}),(0,U.jsxs)(Wc,{$depth:1,children:[(0,U.jsx)(xs,{size:16,color:`#5C6970`}),(0,U.jsx)(Ic,{style:{marginLeft:`8px`},children:`Product FAQs`})]}),(0,U.jsxs)(Wc,{$depth:1,children:[(0,U.jsx)(xs,{size:16,color:`#5C6970`}),(0,U.jsx)(Ic,{style:{marginLeft:`8px`},children:`Policies and Procedures`})]}),(0,U.jsxs)(Wc,{$depth:0,children:[(0,U.jsx)(xs,{size:16,color:`#5C6970`}),(0,U.jsx)(Ic,{style:{marginLeft:`8px`},children:`Confluence`}),(0,U.jsx)(Lc,{children:`124`})]}),(0,U.jsxs)(Fc,{children:[(0,U.jsx)(Ic,{children:`Content blocks`}),(0,U.jsx)(Lc,{children:`0`})]}),(0,U.jsxs)(Fc,{children:[(0,U.jsx)(Ic,{children:`Procedures`}),(0,U.jsx)(Lc,{children:`12`})]}),(0,U.jsxs)(Fc,{children:[(0,U.jsx)(Ic,{children:`Media`}),(0,U.jsx)(Lc,{children:`0`})]})]})]})]})},Kc=P.div`
  display: flex;
  flex-direction: column;
  width: 240px;
  height: 100%;
  background-color: #f8f9f9;
  padding: 8px;
  overflow-y: auto;
  overflow-x: hidden;
`,qc=P.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 12px;
  width: 100%;
`,K=P.h2`
  flex: 1;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: -0.45px;
  color: #293239;
  margin: 0;
  padding: 4px 0;
`,Jc=P.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background-color: transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s;
  padding: 0;
  flex-shrink: 0;

  &:hover {
    background-color: rgba(92, 105, 112, 0.08);
  }

  &:active {
    background-color: rgba(92, 105, 112, 0.16);
  }
`,q=P(Jc)`
  width: 24px;
  height: 24px;
  border-radius: 4px;
`,Yc=P.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 12px;
  width: 100%;
`,J=P.div`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 8px 0 12px;
  border-radius: 8px;
  background-color: ${e=>e.$isCurrent?`#293239`:`transparent`};
  cursor: pointer;
  transition: background-color 0.15s;

  &:hover {
    background-color: ${e=>e.$isCurrent?`#293239`:`rgba(92, 105, 112, 0.08)`};
  }

  &:active {
    background-color: ${e=>e.$isCurrent?`#293239`:`rgba(92, 105, 112, 0.16)`};
  }
`,Xc=P.div`
  display: flex;
  flex: 1;
  gap: 8px;
  align-items: center;
  min-width: 0;
`,Y=P.p`
  flex: 1;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${e=>e.$isCurrent?`white`:`#293239`};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 0;
`,Zc=P.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 16px;
  padding: 2px 8px;
  background-color: rgba(92, 105, 112, 0.16);
  border-radius: 16px;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: #2f3941;
  text-align: center;
  flex-shrink: 0;
`,Qc=P.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`,$c=P.div`
  display: flex;
  align-items: center;
  min-height: 40px;
  padding: 0 4px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s;

  &:hover {
    background-color: rgba(92, 105, 112, 0.08);
  }

  &:active {
    background-color: rgba(92, 105, 112, 0.16);
  }
`,el=P.div`
  display: flex;
  flex: 1;
  gap: 8px;
  align-items: center;
  padding: 12px 4px 12px 8px;
`,tl=P.p`
  font-family: 'SF Pro Text', sans-serif;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: #5c6970;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 0;
  flex-shrink: 0;
`,nl=P.div`
  flex: 1;
  height: 1px;
  background-color: #d8dcde;
  min-width: 0;
`,rl=P.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 100%;
  flex-shrink: 0;
`,il=()=>{let[e,t]=(0,j.useState)(`agents`),[n,r]=(0,j.useState)(!0),[i,a]=(0,j.useState)(!0),o=e=>{t(e)};return(0,U.jsxs)(Kc,{children:[(0,U.jsxs)(qc,{children:[(0,U.jsx)(K,{children:`AI agents`}),(0,U.jsx)(Jc,{"aria-label":`Add new`,children:(0,U.jsx)(ws,{size:20,color:`#5C6970`})})]}),(0,U.jsxs)(Yc,{children:[(0,U.jsxs)(J,{$isCurrent:e===`agents`,onClick:()=>o(`agents`),children:[(0,U.jsxs)(Xc,{children:[(0,U.jsx)(Xo,{size:20,color:e===`agents`?`white`:`#5C6970`}),(0,U.jsx)(Y,{$isCurrent:e===`agents`,children:`Agents`})]}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:e===`agents`?`white`:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`conversations`,onClick:()=>o(`conversations`),children:[(0,U.jsxs)(Xc,{children:[(0,U.jsx)(os,{size:20,color:`#5C6970`}),(0,U.jsx)(Y,{$isCurrent:e===`conversations`,children:`Conversations`})]}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`settings`,onClick:()=>o(`settings`),children:[(0,U.jsxs)(Xc,{children:[(0,U.jsx)(Qo,{size:20,color:`#5C6970`}),(0,U.jsx)(Y,{$isCurrent:e===`settings`,children:`Settings`})]}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]})]}),(0,U.jsxs)(Qc,{children:[(0,U.jsxs)($c,{onClick:()=>r(!n),children:[(0,U.jsxs)(el,{children:[(0,U.jsx)(tl,{children:`Agent Management`}),(0,U.jsx)(nl,{})]}),(0,U.jsx)(rl,{children:n?(0,U.jsx)(Ss,{size:16,color:`#5C6970`}):(0,U.jsx)(xs,{size:16,color:`#5C6970`})})]}),n&&(0,U.jsxs)(Yc,{children:[(0,U.jsxs)(J,{$isCurrent:e===`agent-builder`,onClick:()=>o(`agent-builder`),children:[(0,U.jsxs)(Xc,{children:[(0,U.jsx)(Y,{$isCurrent:e===`agent-builder`,children:`Agent builder`}),(0,U.jsx)(Zc,{children:`123`})]}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`templates`,onClick:()=>o(`templates`),children:[(0,U.jsxs)(Xc,{children:[(0,U.jsx)(Y,{$isCurrent:e===`templates`,children:`Templates`}),(0,U.jsx)(Zc,{children:`123`})]}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`workflows`,onClick:()=>o(`workflows`),children:[(0,U.jsxs)(Xc,{children:[(0,U.jsx)(Y,{$isCurrent:e===`workflows`,children:`Workflows`}),(0,U.jsx)(Zc,{children:`123`})]}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`monitoring`,onClick:()=>o(`monitoring`),children:[(0,U.jsxs)(Xc,{children:[(0,U.jsx)(Y,{$isCurrent:e===`monitoring`,children:`Monitoring`}),(0,U.jsx)(Zc,{children:`123`})]}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`permissions`,onClick:()=>o(`permissions`),children:[(0,U.jsxs)(Xc,{children:[(0,U.jsx)(Y,{$isCurrent:e===`permissions`,children:`Permissions`}),(0,U.jsx)(Zc,{children:`123`})]}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]})]})]}),(0,U.jsxs)(Qc,{children:[(0,U.jsxs)($c,{onClick:()=>a(!i),children:[(0,U.jsxs)(el,{children:[(0,U.jsx)(tl,{children:`Data & Integration`}),(0,U.jsx)(nl,{})]}),(0,U.jsx)(rl,{children:i?(0,U.jsx)(Ss,{size:16,color:`#5C6970`}):(0,U.jsx)(xs,{size:16,color:`#5C6970`})})]}),i&&(0,U.jsxs)(Yc,{children:[(0,U.jsxs)(J,{$isCurrent:e===`data-sources`,onClick:()=>o(`data-sources`),children:[(0,U.jsx)(Xc,{children:(0,U.jsx)(Y,{$isCurrent:e===`data-sources`,children:`Data sources`})}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`knowledge-base`,onClick:()=>o(`knowledge-base`),children:[(0,U.jsx)(Xc,{children:(0,U.jsx)(Y,{$isCurrent:e===`knowledge-base`,children:`Knowledge base`})}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`integrations`,onClick:()=>o(`integrations`),children:[(0,U.jsx)(Xc,{children:(0,U.jsx)(Y,{$isCurrent:e===`integrations`,children:`Integrations`})}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`api-connections`,onClick:()=>o(`api-connections`),children:[(0,U.jsx)(Xc,{children:(0,U.jsx)(Y,{$isCurrent:e===`api-connections`,children:`API connections`})}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`webhooks`,onClick:()=>o(`webhooks`),children:[(0,U.jsx)(Xc,{children:(0,U.jsx)(Y,{$isCurrent:e===`webhooks`,children:`Webhooks`})}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]}),(0,U.jsxs)(J,{$isCurrent:e===`logs`,onClick:()=>o(`logs`),children:[(0,U.jsx)(Xc,{children:(0,U.jsx)(Y,{$isCurrent:e===`logs`,children:`Logs`})}),(0,U.jsx)(q,{"aria-label":`More options`,children:(0,U.jsx)(is,{size:16,color:`#5C6970`})})]})]})]})]})};P.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100vw;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`,P.div`
  display: flex;
  flex: 1;
  width: 100%;
  z-index: 1;
  overflow: hidden;
`,P.div`
  display: flex;
`,P.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;
  margin-top: 4px;
  isolation: isolate;
  background: #FFFFFF;
  box-shadow: 0px 0px 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0px 0px 0px;
  flex: 1;
  align-self: stretch;
`;var al=P.div.attrs({"data-garden-id":`buttons.button_group_view`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledSplitButton`,componentId:`sc-1u4v04v-0`})([`display:inline-flex;position:relative;z-index:0;direction:`,`;white-space:nowrap;`,`;`],e=>e.theme.rtl&&`rtl`,F),ol=`buttons.icon`,sl=e=>{let t;return e.$position===`start`?t=`margin-${e.theme.rtl?`left`:`right`}`:e.$position===`end`&&(t=`margin-${e.theme.rtl?`right`:`left`}`),t&&N([``,`:`,`px;`],t,e.theme.space.base*2)},cl=P(Na).attrs({"data-garden-id":ol,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledIcon`,componentId:`sc-19meqgg-0`})([`transform:`,`;transition:transform 0.25s ease-in-out,color 0.25s ease-in-out;`,`;`,`;`],e=>e.$isRotated&&`rotate(${e.theme.rtl?`-`:`+`}180deg)`,e=>sl(e),F),ll=`buttons.button`,ul=e=>e.$isPill?`100px`:e.theme.borderRadii.md,dl=e=>e.$size===`small`?`${e.theme.space.base*8}px`:e.$size===`large`?`${e.theme.space.base*12}px`:`${e.theme.space.base*10}px`,fl=({theme:e,$isLink:t,$isBasic:n,$isDanger:r,$isNeutral:i,$isPrimary:a,$focusInset:o})=>{let s,c=z({theme:e,variable:`background.disabled`}),l=z({theme:e,variable:`foreground.disabled`}),u={dark:{offset:-100},light:{offset:100}},d={dark:{offset:-200},light:{offset:200}};if(t){let t={theme:e,variable:r?`foreground.danger`:`foreground.primary`},n=z(t),i=z({...t,...u}),a=z({...t,...d});s=N([`outline-color:transparent;background-color:transparent;color:`,`;`,` &:hover{color:`,`;}&:active,&[aria-pressed='true'],&[aria-pressed='mixed']{color:`,`;}&:disabled{color:`,`;}`],n,Ma({theme:e,condition:!1,styles:{color:n,outlineColor:z({theme:e,variable:`border.primaryEmphasis`})}}),i,a,l)}else if(a){let t;t=r?`background.dangerEmphasis`:i?`background.emphasis`:`background.primaryEmphasis`;let n={theme:e,variable:t},a=z(n),f=z({...n,...u}),p=z({...n,...d});s=N([`outline-color:transparent;background-color:`,`;color:`,`;&:hover{background-color:`,`;}`,` &:active,&[aria-pressed='true'],&[aria-pressed='mixed']{background-color:`,`;}&:disabled{background-color:`,`;color:`,`;}`],a,z({theme:e,variable:`foreground.onEmphasis`}),f,Ma({theme:e,inset:o,shadowWidth:o?`sm`:`md`,spacerWidth:o?`sm`:`xs`,styles:(r||i)&&o?{borderColor:z({theme:e,variable:`border.primaryEmphasis`})}:void 0}),p,c,l)}else{let t,a,f,p,m,h;if(r){if(!n){let n={theme:e,variable:`border.dangerEmphasis`};t=z(n),a=z({...n,...u}),f=z({...n,...d}),i&&(p=z(n))}m=`background.dangerEmphasis`,h=i?`foreground.default`:`foreground.danger`}else{if(!n){let n={theme:e,variable:`border.primaryEmphasis`};i?(t=z({theme:e,variable:`border.default`,...u}),a=z(n),p=a,f=z({...n,...u})):(t=z(n),a=z({...n,...u}),f=z({...n,...d}))}m=`background.primaryEmphasis`,h=i?`foreground.default`:`foreground.primary`}let g=z({theme:e,variable:m,transparency:e.opacity[100]}),_=z({theme:e,variable:m,transparency:e.opacity[200]}),v={theme:e,variable:h},y=z(v),b,x,S,C,w;if(i){let t={theme:e,variable:`foreground.subtle`};S=z(t),C=z({...t,...u}),w=z({...t,...d})}else b=z({...v,...u}),x=z({...v,...d});s=N([`outline-color:transparent;border-color:`,`;background-color:transparent;color:`,`;&:hover{border-color:`,`;background-color:`,`;color:`,`;}`,` &:active,&[aria-pressed='true'],&[aria-pressed='mixed']{border-color:`,`;background-color:`,`;color:`,`;}&:disabled{border-color:transparent;background-color:`,`;color:`,`;}& `,`{color:`,`;}&:hover `,`,&:focus-visible `,`{color:`,`;}&:active `,`{color:`,`;}&:disabled `,`{color:`,`;}`],t,y,a,g,b,Ma({theme:e,inset:o,styles:{borderColor:p}}),f,_,x,c,l,cl,S,cl,cl,C,cl,w,cl,l)}return s},pl=({theme:e,$isPrimary:t,$isBasic:n,$isPill:r,$focusInset:i})=>{let{rtl:a,borderWidths:o,borders:s}=e,c=a?`right`:`left`,l=a?`left`:`right`,u=o.sm,d=`${t||n?``:`-`}${u}`,f=r&&`-2px`,p=!t&&z({theme:e,variable:`background.disabled`}),m=n?`transparent`:`revert`,h=z({theme:e,variable:`border.primaryEmphasis`}),g=n&&!t&&Oa({theme:e,inset:i,spacerColor:{hue:h},color:{hue:`transparent`}});return N([`position:relative;transition:border-color 0.1s ease-in-out,background-color 0.1s ease-in-out,box-shadow 0.1s ease-in-out,color 0.1s ease-in-out,margin-`,` 0.1s ease-in-out,outline-color 0.1s ease-in-out,z-index 0.25s ease-in-out;border:`,` `,`;`,`{border-color:`,`;box-shadow:`,`;}&:hover,&:active,`,`{z-index:1;}&:disabled{z-index:-1;background-color:`,`;}&:not(:first-of-type){margin-`,`:`,`;}&:not(:first-of-type):disabled{margin-`,`:`,`;}&:not(:first-of-type):not(:last-of-type){border-radius:0;}&:first-of-type:not(:last-of-type){border-top-`,`-radius:0;border-bottom-`,`-radius:0;}&:last-of-type:not(:first-of-type){border-top-`,`-radius:0;border-bottom-`,`-radius:0;}&:first-of-type:not(:last-of-type) `,`{margin-`,`:`,`;}&:last-of-type:not(:first-of-type) `,`{margin-`,`:`,`;}`],c,s.sm,m,ja,h,g,ja,p,c,d,c,u,l,l,c,c,cl,l,f,cl,c,f)},ml=e=>{let t=e.$size===`small`?e.theme.iconSizes.sm:e.theme.iconSizes.md;return N([`width:`,`;min-width:`,`;height:`,`;vertical-align:`,`;`],t,t,t,e.$isLink&&`middle`)},hl=e=>{let t;if(e.$isLink)t=N([`padding:0;font-size:inherit;`]);else{let n=dl(e),r=I(`${n} - (${e.theme.borderWidths.sm} * 2)`),i,a;e.$size===`small`?(a=e.theme.fontSizes.sm,i=`${e.theme.space.base*3}px`):(a=e.theme.fontSizes.md,i=e.$size===`large`?`${e.theme.space.base*5}px`:`${e.theme.space.base*4}px`),t=N([`padding:0 `,`;height:`,`;line-height:`,`;font-size:`,`;`],ni(I(`${i} - ${e.theme.borderWidths.sm}`),a),n,r,a)}return t},gl=P.button.attrs(e=>({"data-garden-id":e[`data-garden-id`]||`buttons.button`,"data-garden-version":`9.16.1`})).withConfig({displayName:`StyledButton`,componentId:`sc-qe3ace-0`})([`display:`,`;align-items:`,`;justify-content:`,`;transition:border-color 0.25s ease-in-out,box-shadow 0.1s ease-in-out,background-color 0.25s ease-in-out,color 0.25s ease-in-out,outline-color 0.1s ease-in-out,z-index 0.25s ease-in-out;margin:0;border:`,`;border-radius:`,`;cursor:pointer;width:`,`;overflow:hidden;text-decoration:`,`;text-overflow:ellipsis;white-space:`,`;font-family:inherit;font-weight:`,`;-webkit-font-smoothing:subpixel-antialiased;box-sizing:border-box;user-select:`,`;-webkit-touch-callout:none;`,`;&::-moz-focus-inner{border:0;padding:0;}`,`{text-decoration:none;}&:hover{text-decoration:`,`;}&:active,&[aria-pressed='true'],&[aria-pressed='mixed']{transition:border-color 0.1s ease-in-out,background-color 0.1s ease-in-out,box-shadow 0.1s ease-in-out,color 0.1s ease-in-out,outline-color 0.1s ease-in-out,z-index 0.25s ease-in-out;text-decoration:`,`;}`,`;&:disabled{cursor:default;text-decoration:`,`;}& `,`{`,`}`,` &&{`,`}`,``],e=>e.$isLink?`inline`:`inline-flex`,e=>!e.$isLink&&`center`,e=>!e.$isLink&&`center`,e=>`${e.$isLink?`0px solid`:e.theme.borders.sm} transparent`,e=>ul(e),e=>e.$isStretched?`100%`:``,e=>e.$isUnderlined?`underline`:`none`,e=>!e.$isLink&&`nowrap`,e=>e.$isLink?`inherit`:e.theme.fontWeights.regular,e=>!e.$isLink&&`none`,e=>hl(e),ja,e=>e.$isLink?`underline`:`none`,e=>e.$isLink?`underline`:`none`,e=>fl(e),e=>e.$isLink&&`none`,cl,e=>ml(e),al,e=>pl(e),F),_l=`buttons.anchor`,vl=P(gl).attrs(e=>({"data-garden-id":_l,"data-garden-version":`9.16.1`,as:e.as||`a`,dir:e.theme.rtl?`rtl`:void 0,$isLink:!0,type:void 0})).withConfig({displayName:`StyledAnchor`,componentId:`sc-xshgmo-0`})([`direction:`,`;`,`;`],e=>e.theme.rtl&&`rtl`,F),yl;function bl(){return bl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},bl.apply(null,arguments)}var xl=P(function(e){return j.createElement(`svg`,bl({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),yl||=j.createElement(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M10.5 8.5V10c0 .3-.2.5-.5.5H2c-.3 0-.5-.2-.5-.5V2c0-.3.2-.5.5-.5h1.5M6 6l4-4m-3.5-.5H10c.3 0 .5.2.5.5v3.5`}))}).attrs({"data-garden-id":`buttons.external_icon`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledExternalIcon`,componentId:`sc-16oz07e-0`})([`transform:`,`;margin-bottom:-0.085em;padding-left:0.25em;box-sizing:content-box;width:0.85em;height:0.85em;`,`;`],e=>e.theme.rtl&&`scaleX(-1)`,F),Sl=(0,j.forwardRef)(({children:e,externalIconLabel:t,isDanger:n,isExternal:r,isUnderlined:i=!0,...a},o)=>{let s=a;r&&(s={target:`_blank`,rel:`noopener noreferrer`,...s});let c=Aa(Sl,r?{externalIconLabel:t}:{noIconLabel:`true`},r?`externalIconLabel`:`noIconLabel`,`(opens in a new tab)`);return j.createElement(vl,Object.assign({ref:o,$isDanger:n,$isUnderlined:i},s),e,!!r&&j.createElement(xl,{role:`img`,"aria-label":c,"aria-hidden":void 0}))});Sl.displayName=`Anchor`,Sl.propTypes={isExternal:V.default.bool,isDanger:V.default.bool,isUnderlined:V.default.bool,externalIconLabel:V.default.string};var Cl=[`small`,`medium`,`large`],wl=P(Na).attrs({"data-garden-id":`tags.avatar`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledAvatar`,componentId:`sc-3kdmgt-0`})([`flex-shrink:0;font-size:0;`,`;`],F),Tl=P.button.attrs({"data-garden-id":`tags.close`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledClose`,componentId:`sc-d6lrpn-0`})([`display:flex;flex-shrink:0;align-items:center;justify-content:center;transition:opacity 0.25s ease-in-out;opacity:`,`;border:0;background:transparent;cursor:pointer;padding:0;color:inherit;font-size:0;appearance:none;&:hover{opacity:`,`;}&:focus{outline:none;}&:active{opacity:`,`;}`,`;`],e=>e.theme.opacity[1e3],e=>e.theme.opacity[1100],e=>e.theme.opacity[1200],F),El=`tags.tag_view`,Dl=({theme:e,$hue:t})=>{let n,r;if(t)switch(r=z({theme:e,variable:`foreground.onEmphasis`}),t){case`grey`:case`neutralHue`:n=z({theme:e,variable:`background.emphasis`,dark:{offset:-300}});break;case`blue`:case`primaryHue`:n=z({theme:e,variable:`background.primaryEmphasis`});break;case`red`:case`dangerHue`:n=z({theme:e,variable:`background.dangerEmphasis`});break;case`green`:case`successHue`:n=z({theme:e,variable:`background.successEmphasis`});break;case`yellow`:case`warningHue`:n=z({theme:e,hue:`warningHue`,shade:400}),e.colors.base===`light`&&(r=z({theme:e,variable:`foreground.warningEmphasis`}));break;case`kale`:case`chromeHue`:n=z({theme:e,hue:`chromeHue`,dark:{shade:500},light:{shade:800}});break;default:{let i={...e,colors:{...e.colors,base:`light`}},a={...e,colors:{...e.colors,base:`dark`}},o=`foreground.onEmphasis`;n=z({theme:e,hue:t}),r=L(n,z({theme:a,variable:o}),z({theme:i,variable:o}),!1);break}}else n=z({theme:e,hue:`neutralHue`,dark:{shade:800},light:{shade:200}}),r=z({theme:e,variable:`foreground.default`});return N([`background-color:`,`;color:`,`;&:hover{color:`,`;}`,``],n,r,r,Ma({theme:e,shadowWidth:`sm`,selector:`&:focus`}))},Ol=({$isPill:e,$isRound:t,$size:n,theme:r})=>{let i,a,o,s,c,l;n===`small`?(i=r.borderRadii.sm,a=r.space.base,o=r.space.base*4,s=r.fontSizes.xs,l=0):n===`large`?(i=r.borderRadii.md,a=r.space.base*3,o=r.space.base*8,s=r.fontSizes.sm,l=r.space.base*6):(i=r.borderRadii.sm,a=r.space.base*2,o=r.space.base*5,s=r.fontSizes.sm,l=r.space.base*4);let u=n===`large`?I(`${i} - 1`):i,d=(o-l)/2,f=t?d:d*2;return t?(i=`50%`,a=0,c=o,u=`50%`):e&&(i=`100px`,u=`50%`,n===`small`?(a=r.space.base*1.5,c=r.space.base*6):c=n===`large`?r.space.base*12:r.space.base*7.5),N([`border-radius:`,`;padding:0 `,`px;min-width:`,`;height:`,`px;line-height:`,`;font-size:`,`;& > *{width:100%;min-width:`,`;}& `,`{margin-`,`:-`,`px;margin-`,`:`,`px;border-radius:`,`;width:`,`px;min-width:`,`px;height:`,`px;}& `,`{margin-`,`:-`,`px;border-radius:`,`;width:`,`px;height:`,`px;}`],i,a,c?`${c}px`:`calc(${a*2}px + 1ch)`,o,ka(o,s),s,c?`${c-a*2}px`:`1ch`,wl,r.rtl?`right`:`left`,a-d,r.rtl?`left`:`right`,f,u,l,l,l,Tl,r.rtl?`left`:`right`,a,i,o,o)},kl=P.div.attrs(()=>({"data-garden-id":El,"data-garden-version":`9.16.1`})).withConfig({displayName:`StyledTag`,componentId:`sc-1jvbe03-0`})([`display:inline-flex;flex-wrap:nowrap;align-items:center;justify-content:`,`;transition:box-shadow 0.1s ease-in-out;box-sizing:border-box;border:0;max-width:100%;overflow:hidden;vertical-align:middle;text-decoration:none;white-space:nowrap;font-weight:`,`;direction:`,`;`,`;&:hover{cursor:default;text-decoration:none;}&:link:hover,&:visited:hover{cursor:pointer;}&:any-link:hover{cursor:pointer;}`,`{text-decoration:none;}`,`;& > *{overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;}& b{font-weight:`,`;}& `,`{display:`,`;}& `,`{display:`,`;}`,`;`],e=>e.$isRound&&`center`,e=>!e.$isRegular&&e.theme.fontWeights.semibold,e=>e.theme.rtl?`rtl`:`ltr`,e=>Ol(e),ja,e=>Dl(e),e=>e.theme.fontWeights.semibold,wl,e=>(e.$isRound||e.$size===`small`)&&`none`,Tl,e=>e.$isRound&&`none`,F),Al;function jl(){return jl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},jl.apply(null,arguments)}var Ml=function(e){return j.createElement(`svg`,jl({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),Al||=j.createElement(`path`,{stroke:`currentColor`,strokeLinecap:`round`,d:`M3 9l6-6m0 6L3 3`}))},Nl=(0,j.forwardRef)((e,t)=>{let n=Aa(Nl,e,`aria-label`,`Remove`);return j.createElement(Tl,Object.assign({ref:t,"aria-label":n},e,{type:`button`,tabIndex:-1}),j.createElement(Ml,null))});Nl.displayName=`Tag.Close`;var Pl=Nl,Fl=e=>j.createElement(wl,e);Fl.displayName=`Tag.Avatar`;var Il=Fl,Ll=(0,j.forwardRef)(({isPill:e,isRound:t,isRegular:n,size:r=`medium`,hue:i,...a},o)=>j.createElement(kl,Object.assign({$hue:i,$isPill:e,$isRegular:n,$isRound:t,$size:r,ref:o},a)));Ll.displayName=`Tag`,Ll.propTypes={size:V.default.oneOf(Cl),hue:V.default.string,isPill:V.default.bool,isRound:V.default.bool,isRegular:V.default.bool};var Rl=Ll;Rl.Avatar=Il,Rl.Close=Pl;var zl=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`currentColor`,d:`M12.688 5.61a.5.5 0 01.69.718l-.066.062-5 4a.5.5 0 01-.542.054l-.082-.054-5-4a.5.5 0 01.55-.83l.074.05L8 9.359l4.688-3.75z`})]})),Bl=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`currentColor`,d:`M3.312 10.39a.5.5 0 01-.69-.718l.066-.062 5-4a.5.5 0 01.542-.054l.082.054 5 4a.5.5 0 01-.55.83l-.074-.05L8 6.641l-4.688 3.75z`})]})),Vl=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsxs)(`g`,{fill:`none`,stroke:`currentColor`,children:[(0,U.jsx)(`circle`,{cx:8,cy:8,r:7.5}),(0,U.jsx)(`path`,{d:`M1.5 4.5h13m-13 7h13`}),(0,U.jsx)(`ellipse`,{cx:8,cy:8,rx:2.5,ry:7.5})]})]})),Hl=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M4.5 7.5h7m-7 1.97h7m-7 2h7m3-7.27V15c0 .28-.22.5-.5.5H2c-.28 0-.5-.22-.5-.5V1c0-.28.22-.5.5-.5h8.85c.13 0 .26.05.36.15l3.15 3.2c.09.1.14.22.14.35zm-4-3.7V4c0 .28.22.5.5.5h3.5`})]})),Ul=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`currentColor`,d:`M2.499 11a.5.5 0 0 1 .477.348l.256.797a1.01 1.01 0 0 0 .63.633l.789.248a.5.5 0 0 1 .001.954l-.79.252a1.007 1.007 0 0 0-.63.633l-.252.787a.5.5 0 0 1-.95.008l-.266-.79a1.034 1.034 0 0 0-.636-.639l-.781-.252a.5.5 0 0 1-.002-.95l.794-.26a1.023 1.023 0 0 0 .636-.634l.248-.786A.5.5 0 0 1 2.5 11ZM1 7.513a1 1 0 0 1 .69-.953l2.583-.844a3.95 3.95 0 0 0 2.465-2.457l.808-2.56A1 1 0 0 1 9.452.695l.832 2.598a3.906 3.906 0 0 0 2.448 2.453l2.569.811a1 1 0 0 1 .004 1.906l-2.572.823a3.896 3.896 0 0 0-2.449 2.454l-.82 2.565a1 1 0 0 1-1.9.014l-.866-2.567v-.002A3.971 3.971 0 0 0 4.24 9.284l-2.547-.821A1 1 0 0 1 1 7.513Z`})]})),Wl=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`currentColor`,d:`M2.976.347a.5.5 0 0 0-.953.002l-.248.786a1.026 1.026 0 0 1-.636.634l-.794.26a.5.5 0 0 0 .002.95l.781.252a1.026 1.026 0 0 1 .636.64l.266.789a.5.5 0 0 0 .95-.008l.252-.787a1.01 1.01 0 0 1 .63-.633l.79-.252a.5.5 0 0 0-.001-.953l-.79-.25a1.006 1.006 0 0 1-.63-.632L2.977.347ZM8.98 3.5a4 4 0 0 1 4.012 3.75h-.242a.5.5 0 0 0-.5.5v3.75a.5.5 0 0 0 .5.5h.18c-.195.964-.691 1.44-1.133 1.69a2.477 2.477 0 0 1-.888.296 1.5 1.5 0 1 0 .009 1.005 3.476 3.476 0 0 0 1.373-.431c.726-.412 1.435-1.185 1.654-2.56H14a2 2 0 0 0 2-2v-.75a2 2 0 0 0-2-2h-.006A5 5 0 0 0 5.26 4.182c.286.146.541.382.697.722a4.012 4.012 0 0 1 1.45-1.073A4 4 0 0 1 8.979 3.5ZM5.08 5.411a.557.557 0 0 0-.42-.393c-.29-.069-.632.062-.726.393l-.484 1.54C3.118 8.102 1.944 8.46.901 8.78c-.165.05-.328.1-.483.152A.597.597 0 0 0 0 9.505c0 .262.172.491.418.573l1.532.492a2.387 2.387 0 0 1 1.475 1.481l.517 1.54a.6.6 0 0 0 .573.409.605.605 0 0 0 .566-.418c.057-.157.116-.354.18-.567.201-.674.454-1.52.877-1.88.355-.423 1.177-.666 1.846-.865.227-.067.436-.13.604-.192.55-.155.55-.99 0-1.146l-1.54-.483A2.362 2.362 0 0 1 5.58 6.975l-.5-1.564Z`})]})),Gl=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`currentColor`,d:`M14.667 0C15.403 0 16 .597 16 1.333v13.334c0 .736-.597 1.333-1.333 1.333H1.333A1.333 1.333 0 010 14.667V1.333C0 .597.597 0 1.333 0h13.334zM7.615 6.348L3 11.5h4.615V6.348zm3.077 3.02c-1.214 0-2.217.878-2.302 1.98l-.005.152H13c0-1.173-1.038-2.132-2.308-2.132zM13 4.5H8.385v5.152L13 4.5zm-5.385 0H3c0 1.173 1.038 2.132 2.308 2.132 1.214 0 2.217-.878 2.302-1.98l.005-.152z`})]})),Kl=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`currentColor`,d:`M15 2a1 1 0 011 1v10a1 1 0 01-1 1H1a1 1 0 01-1-1V3a1 1 0 011-1h14zm0 1.707l-6.285 6.295a1 1 0 01-1.419.002L1 3.707v8.585l3.146-3.146a.5.5 0 11.708.708L1.706 13h12.587l-3.147-3.146a.5.5 0 01.708-.708L15 12.293V3.707zM14.292 3H1.707l6.298 6.298L14.292 3z`})]})),ql=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsxs)(`g`,{fill:`none`,stroke:`currentColor`,children:[(0,U.jsx)(`circle`,{cx:8,cy:5,r:3.5}),(0,U.jsx)(`path`,{strokeLinecap:`round`,d:`M2.5 15.5c.3-2.8 2.6-5 5.5-5s5.2 2.2 5.5 5`})]})]})),Jl=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`M14.5 10.5V14c0 .3-.2.5-.5.5H2c-.3 0-.5-.2-.5-.5V2c0-.3.2-.5.5-.5h3.5`}),(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M8 8l6.5-6.5`}),(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`M8.5 1.5h6v6`})]}));function Yl(){return!!(typeof window<`u`&&window.document&&window.document.createElement)}var Xl=Yl()?j.useLayoutEffect:j.useEffect,Zl=!1,Ql=0;function $l(){return++Ql}var eu=j.useId;function tu(e){if(eu!==void 0){let t=eu();return e??t}let t=e??(Zl?$l():null),[n,r]=j.useState(t);return Xl(()=>{n===null&&r($l())},[]),j.useEffect(()=>{Zl===!1&&(Zl=!0)},[]),e??n??void 0}function nu(...e){return(t,...n)=>e.some(e=>(e&&e(t,...n),t&&t.defaultPrevented))}function ru(...e){for(let t of e)if(t!==void 0)return t}var iu={ALT:`Alt`,ASTERISK:`*`,BACKSPACE:`Backspace`,COMMA:`,`,DELETE:`Delete`,DOWN:`ArrowDown`,END:`End`,ENTER:`Enter`,ESCAPE:`Escape`,HOME:`Home`,LEFT:`ArrowLeft`,NUMPAD_ADD:`Add`,NUMPAD_DECIMAL:`Decimal`,NUMPAD_DIVIDE:`Divide`,NUMPAD_ENTER:`Enter`,NUMPAD_MULTIPLY:`Multiply`,NUMPAD_SUBTRACT:`Subtract`,PAGE_DOWN:`PageDown`,PAGE_UP:`PageUp`,PERIOD:`.`,RIGHT:`ArrowRight`,SHIFT:`Shift`,SPACE:` `,TAB:`Tab`,UNIDENTIFIED:`Unidentified`,UP:`ArrowUp`},au=0,ou=e=>{let t=tu(e);return t=t==null?`id:${au++}`:`${t}`,t},su=({idPrefix:e,hasHint:t,hasMessage:n})=>{let r=ou(e),i=`${r}--input`,a=`${r}--label`,o=`${r}--hint`,s=`${r}--message`,c=(0,j.useCallback)(({id:e=a,htmlFor:t=i,...n}={})=>({"data-garden-container-id":`containers.field.label`,"data-garden-container-version":`3.0.22`,id:e,htmlFor:t,...n}),[a,i]),l=(0,j.useCallback)(({id:e=o,...t}={})=>({"data-garden-container-id":`containers.field.hint`,"data-garden-container-version":`3.0.22`,id:e,...t}),[o]),u=(0,j.useCallback)(({id:e=i,"aria-describedby":r,...c}={})=>({"data-garden-container-id":`containers.field.input`,"data-garden-container-version":`3.0.22`,id:e,"aria-labelledby":a,"aria-describedby":(()=>{if(r)return r;let e=[];return t&&e.push(o),n&&e.push(s),e.length>0?e.join(` `):void 0})(),...c}),[i,a,o,s,t,n]),d=(0,j.useCallback)(({id:e=s,role:t=`alert`,...n}={})=>({"data-garden-container-id":`containers.field.message`,"data-garden-container-version":`3.0.22`,role:t===null?void 0:t,id:e,...n}),[s]);return(0,j.useMemo)(()=>({getLabelProps:c,getHintProps:l,getInputProps:u,getMessageProps:d}),[c,l,u,d])},cu=({children:e,render:t=e,...n})=>j.createElement(j.Fragment,null,t(su(n)));cu.propTypes={children:V.default.func,render:V.default.func,idPrefix:V.default.string,hasHint:V.default.bool,hasMessage:V.default.bool};var lu=(0,j.createContext)(void 0),uu=()=>(0,j.useContext)(lu),du=P.div.attrs({"data-garden-id":`forms.field`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledField`,componentId:`sc-12gzfsu-0`})([`position:relative;direction:`,`;margin:0;border:0;padding:0;font-size:0;`,`;`],e=>e.theme.rtl?`rtl`:`ltr`,F),fu=`forms.input_label`,pu=P.label.attrs(e=>({"data-garden-id":e[`data-garden-id`]||fu,"data-garden-version":e[`data-garden-version`]||`9.16.1`})).withConfig({displayName:`StyledLabel`,componentId:`sc-2utmsz-0`})([`direction:`,`;vertical-align:middle;line-height:`,`;color:`,`;font-size:`,`;font-weight:`,`;&[hidden]{display:`,`;vertical-align:`,`;text-indent:`,`;font-size:`,`;`,`;}`,`;`],e=>e.theme.rtl&&`rtl`,e=>ka(e.theme.space.base*5,e.theme.fontSizes.md),e=>z({theme:e.theme,variable:`foreground.default`}),e=>e.theme.fontSizes.md,e=>e.$isRegular?e.theme.fontWeights.regular:e.theme.fontWeights.semibold,e=>e.$isRadio?`inline-block`:`inline`,e=>e.$isRadio&&`top`,e=>e.$isRadio&&`-100%`,e=>e.$isRadio&&`0`,e=>!e.$isRadio&&ai(),F),mu=`forms.input_hint`,hu=P.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||mu,"data-garden-version":e[`data-garden-version`]||`9.16.1`})).withConfig({displayName:`StyledHint`,componentId:`sc-17c2wu8-0`})([`direction:`,`;display:block;vertical-align:middle;line-height:`,`;color:`,`;font-size:`,`;`,`;`],e=>e.theme.rtl&&`rtl`,e=>ka(e.theme.space.base*5,e.theme.fontSizes.md),e=>z({theme:e.theme,variable:`foreground.subtle`}),e=>e.theme.fontSizes.md,F),gu=P(Na).attrs({"data-garden-id":`forms.input_message_icon`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledMessageIcon`,componentId:`sc-1ph2gba-0`})([`width:`,`;height:`,`;`,`;`],e=>e.theme.iconSizes.md,e=>e.theme.iconSizes.md,F),_u=`forms.input_message`,vu=P.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||_u,"data-garden-version":e[`data-garden-version`]||`9.16.1`})).withConfig({displayName:`StyledMessage`,componentId:`sc-30hgg7-0`})([`direction:`,`;display:inline-block;position:relative;vertical-align:middle;`,`;`,`;& `,`{position:absolute;top:-1px;`,`:0;}`,`:not([hidden]) + &{display:block;}`,`;`],e=>e.theme.rtl&&`rtl`,({theme:e,$validation:t})=>{let n=e.fontSizes.sm,r=ka(e.iconSizes.md,e.fontSizes.sm),i=`${e.space.base}px`,a=t?I(`${e.space.base*2} + ${e.iconSizes.md}`):void 0;return N([`padding-`,`:`,`;line-height:`,`;font-size:`,`;`,`:not([hidden]) + &{margin-top:`,`;}`],e.rtl?`right`:`left`,a,r,n,pu,i)},({theme:e,$validation:t})=>{let n;return n=t===`error`?`foreground.danger`:t===`success`?`foreground.success`:t===`warning`?`foreground.warning`:`foreground.subtle`,N([`color:`,`;`],z({theme:e,variable:n}))},gu,e=>e.theme.rtl?`right`:`left`,pu,F),yu=`forms.radio_label`,bu=e=>{let t=e.theme.space.base*4,n=t+e.theme.space.base*2,r=e.theme.space.base*5;return N([`padding-`,`:`,`px;&[hidden]{padding-`,`:`,`px;height:`,`px;line-height:`,`px;}`],e.theme.rtl?`right`:`left`,n,e.theme.rtl?`right`:`left`,t,r,r)},xu=P(pu).attrs({"data-garden-id":yu,"data-garden-version":`9.16.1`,$isRadio:!0}).withConfig({displayName:`StyledRadioLabel`,componentId:`sc-1aq2e5t-0`})([`display:inline-block;position:relative;cursor:pointer;`,`;`,`;`],e=>bu(e),F),Su=P(xu).attrs({"data-garden-id":`forms.checkbox_label`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledCheckLabel`,componentId:`sc-x7nr1-0`})([``,`;`],F),Cu=P(hu).attrs({"data-garden-id":`forms.radio_hint`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledRadioHint`,componentId:`sc-eo8twg-0`})([`padding-`,`:`,`;`,`;`],e=>e.theme.rtl?`right`:`left`,e=>I(`${e.theme.space.base} * 6px`),F),wu=P(Cu).attrs({"data-garden-id":`forms.checkbox_hint`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledCheckHint`,componentId:`sc-1kl8e8c-0`})([``,`;`],F),Tu=P.input.attrs({"data-garden-id":`forms.radio`,"data-garden-version":`9.16.1`,type:`radio`}).withConfig({displayName:`StyledRadioInput`,componentId:`sc-qsavpv-0`})([`position:absolute;opacity:0;margin:0;& ~ `,`::before{position:absolute;`,`:0;transition:border-color .25s ease-in-out,box-shadow .1s ease-in-out,background-color .25s ease-in-out,color .25s ease-in-out;border-radius:50%;background-repeat:no-repeat;background-position:center;content:'';}& ~ `,` > svg{position:absolute;}`,`;&:focus ~ `,`::before{outline:none;}& ~ `,`:active::before{transition:border-color 0.1s ease-in-out,background-color 0.1s ease-in-out,color 0.1s ease-in-out;}`,`;&:disabled ~ `,`{cursor:default;}`,`;`],xu,e=>e.theme.rtl?`right`:`left`,xu,({theme:e,$isCompact:t})=>{let n=`${e.space.base*5}px`,r=`${e.space.base*4}px`,i=I(`(${n} - ${r}) / 2`),a=e.iconSizes.sm,o=I(`(${r} - ${a}) / 2`),s=I(`${o} + ${i}`),c=`${e.space.base*(t?1:2)}px`;return N([`top:`,`;width:`,`;height:`,`;& ~ `,`::before{top:`,`;border:`,`;background-size:`,`;width:`,`;height:`,`;box-sizing:border-box;}& ~ `,` > svg{top:`,`;`,`:`,`;width:`,`;height:`,`;}&& ~ `,` ~ `,`{margin-top:`,`;}`],i,r,r,xu,i,e.borders.sm,e.iconSizes.sm,r,r,xu,s,e.rtl?`right`:`left`,o,a,a,xu,vu,c)},xu,xu,({theme:e})=>{let t=z({theme:e,variable:`border.emphasis`}),n=z({theme:e,variable:`background.default`}),r=z({theme:e,variable:`foreground.onEmphasis`}),i={theme:e,variable:`background.primaryEmphasis`},a={theme:e,variable:`border.primaryEmphasis`},o=z({...i,transparency:e.opacity[100]}),s=z(a),c=s,l=z({...i,transparency:e.opacity[200]}),u=c,d=z(i),f=c,p={dark:{offset:-100},light:{offset:100}},m={dark:{offset:-200},light:{offset:200}},h=z({...i,...p}),g=z({...a,...p}),_=z({...i,...m}),v=z({...a,...m}),y=z({theme:e,variable:`background.disabled`,transparency:e.opacity[300]});return N([`& ~ `,`::before{border-color:`,`;background-color:`,`;}& ~ `,` > svg{color:`,`;}& ~ `,`:hover::before{border-color:`,`;background-color:`,`;}`,` & ~ `,`:active::before{border-color:`,`;background-color:`,`;}&:checked ~ `,`::before{border-color:`,`;background-color:`,`;}&:enabled:checked ~ `,`:hover::before{border-color:`,`;background-color:`,`;}&:enabled:checked ~ `,`:active::before{border-color:`,`;background-color:`,`;}&:disabled ~ `,`::before{border-color:transparent;background-color:`,`;}`],xu,t,n,xu,r,xu,s,o,Ma({theme:e,styles:{borderColor:c},selector:`&:focus-visible ~ ${xu}::before`}),xu,u,l,xu,f,d,xu,g,h,xu,v,_,xu,y)},xu,F),Eu=P(Tu).attrs({"data-garden-id":`forms.checkbox`,"data-garden-version":`9.16.1`,type:`checkbox`}).withConfig({displayName:`StyledCheckInput`,componentId:`sc-176jxxe-0`})([`& ~ `,`::before{border-radius:`,`;}`,`;`,`;`],Su,e=>e.theme.borderRadii.md,({theme:e})=>{let t={theme:e,variable:`background.primaryEmphasis`},n={theme:e,variable:`border.primaryEmphasis`},r=z(t),i=z(n),a={dark:{offset:-100},light:{offset:100}},o={dark:{offset:-200},light:{offset:200}},s=z({...t,...a}),c=z({...n,...a}),l=z({...t,...o});return N([`&:indeterminate ~ `,`::before{border-color:`,`;background-color:`,`;}&:enabled:indeterminate ~ `,`:hover::before{border-color:`,`;background-color:`,`;}&:enabled:indeterminate ~ `,`:active::before{border-color:`,`;background-color:`,`;}&:disabled:indeterminate ~ `,`::before{border-color:transparent;background-color:`,`;}`],Su,i,r,Su,c,s,Su,z({...n,...o}),l,Su,z({theme:e,variable:`background.disabled`,transparency:e.opacity[300]}))},F),Du=P(vu).attrs({"data-garden-id":`forms.radio_message`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledRadioMessage`,componentId:`sc-1pmi0q8-0`})([`padding-`,`:`,`;`,`;`],e=>e.theme.rtl?`right`:`left`,e=>I(`${e.theme.space.base} * 6px`),F),Ou=P(Du).attrs({"data-garden-id":`forms.checkbox_message`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledCheckMessage`,componentId:`sc-s4p6kd-0`})([``,`;`],F),ku;function Au(){return Au=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Au.apply(null,arguments)}var ju=P(function(e){return j.createElement(`svg`,Au({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),ku||=j.createElement(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:2,d:`M3 6l2 2 4-4`}))}).attrs({"data-garden-id":`forms.check_svg`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledCheckSvg`,componentId:`sc-fvxetk-0`})([`transition:opacity 0.25s ease-in-out;opacity:0;pointer-events:none;`,`:checked ~ `,` > &{opacity:1;}`,`:indeterminate ~ `,` > &{opacity:0;}`,`;`],Eu,Su,Eu,Su,F),Mu;function Nu(){return Nu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Nu.apply(null,arguments)}var Pu=P(function(e){return j.createElement(`svg`,Nu({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),Mu||=j.createElement(`path`,{stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:2,d:`M3 6h6`}))}).attrs({"data-garden-id":`forms.dash_svg`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledDashSvg`,componentId:`sc-z3vq71-0`})([`transition:opacity 0.25s ease-in-out;opacity:0;pointer-events:none;`,`:indeterminate ~ `,` > &{opacity:1;}`,`;`],Eu,Su,F),Fu;function Iu(){return Iu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Iu.apply(null,arguments)}var Lu=P(function(e){return j.createElement(`svg`,Iu({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),Fu||=j.createElement(`circle`,{cx:6,cy:6,r:2,fill:`currentColor`}))}).attrs({"data-garden-id":`forms.radio_svg`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledRadioSvg`,componentId:`sc-1r1qtr1-0`})([`transition:opacity 0.25s ease-in-out;opacity:0;`,`:checked ~ `,` > &{opacity:1;}`,`;`],Tu,xu,F),Ru=`forms.toggle_label`,zu=e=>{let t=e.theme.space.base*10,n=t+e.theme.space.base*2;return N([`padding-`,`:`,`px;&[hidden]{padding-`,`:`,`px;}`],e.theme.rtl?`right`:`left`,n,e.theme.rtl?`right`:`left`,t)},Bu=P(Su).attrs({"data-garden-id":Ru,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledToggleLabel`,componentId:`sc-e0asdk-0`})([``,`;`,`;`],e=>zu(e),F),Vu=P(hu).attrs({"data-garden-id":`forms.toggle_hint`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledToggleHint`,componentId:`sc-nziggu-0`})([`padding-`,`:`,`;`,`;`],e=>e.theme.rtl?`right`:`left`,e=>I(`${e.theme.space.base} * 12px`),F),Hu=P(vu).attrs({"data-garden-id":`forms.toggle_message`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledToggleMessage`,componentId:`sc-13vuvl1-0`})([`padding-`,`:`,`;& `,`{`,`:`,`;}`,`;`],e=>e.theme.rtl?`right`:`left`,e=>I(`${e.theme.space.base} * 12px`),gu,e=>e.theme.rtl?`right`:`left`,e=>I(`${e.theme.space.base} * 10px - ${e.theme.iconSizes.md}`),F),Uu;function Wu(){return Wu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Wu.apply(null,arguments)}var Gu=P(function(e){return j.createElement(`svg`,Wu({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),Uu||=j.createElement(`circle`,{cx:8,cy:8,r:6,fill:`currentColor`}))}).attrs({"data-garden-id":`forms.toggle_svg`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledToggleSvg`,componentId:`sc-162xbyx-0`})([`transition:all 0.15s ease-in-out;`,`;`],F),Ku=(0,j.createContext)(void 0),qu=()=>(0,j.useContext)(Ku),Ju=j.forwardRef((e,t)=>{let{hasHint:n,setHasHint:r,getHintProps:i}=uu()||{},a=qu();(0,j.useEffect)(()=>(!n&&r&&r(!0),()=>{n&&r&&r(!1)}),[n,r]);let o;o=a===`checkbox`?wu:a===`radio`?Cu:a===`toggle`?Vu:hu;let s=e;return i&&(s=i(s)),j.createElement(o,Object.assign({ref:t},s))});Ju.displayName=`Field.Hint`;var Yu=[`success`,`warning`,`error`],Xu,Zu;function Qu(){return Qu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Qu.apply(null,arguments)}var $u=function(e){return j.createElement(`svg`,Qu({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),Xu||=j.createElement(`g`,{fill:`none`,stroke:`currentColor`},j.createElement(`circle`,{cx:7.5,cy:8.5,r:7}),j.createElement(`path`,{strokeLinecap:`round`,d:`M7.5 4.5V9`})),Zu||=j.createElement(`circle`,{cx:7.5,cy:12,r:1,fill:`currentColor`}))},ed,td;function nd(){return nd=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},nd.apply(null,arguments)}var rd=function(e){return j.createElement(`svg`,nd({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),ed||=j.createElement(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M.88 13.77L7.06 1.86c.19-.36.7-.36.89 0l6.18 11.91c.17.33-.07.73-.44.73H1.32c-.37 0-.61-.4-.44-.73zM7.5 6v3.5`}),td||=j.createElement(`circle`,{cx:7.5,cy:12,r:1,fill:`currentColor`}))},id;function ad(){return ad=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ad.apply(null,arguments)}var od=function(e){return j.createElement(`svg`,ad({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),id||=j.createElement(`g`,{fill:`none`,stroke:`currentColor`},j.createElement(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M4 9l2.5 2.5 5-5`}),j.createElement(`circle`,{cx:7.5,cy:8.5,r:7})))},sd=({validation:e,children:t,...n})=>j.createElement(gu,Object.assign({"aria-hidden":!1,role:`img`},n),e?{error:j.createElement($u,null),success:j.createElement(od,null),warning:j.createElement(rd,null)}[e]:t);sd.displayName=`Field.MessageIcon`,sd.propTypes={validation:V.default.oneOf(Yu)};var cd=j.forwardRef(({validation:e,validationLabel:t,children:n,...r},i)=>{let{hasMessage:a,setHasMessage:o,getMessageProps:s}=uu()||{},c=qu();(0,j.useEffect)(()=>(!a&&o&&o(!0),()=>{a&&o&&o(!1)}),[a,o]);let l;l=c===`checkbox`?Ou:c===`radio`?Du:c===`toggle`?Hu:vu;let u={$validation:e,$validationLabel:t,...r};s&&(u=s(u));let d=Aa(cd,u,`$validationLabel`,e,e!==void 0);return j.createElement(l,Object.assign({ref:i},u),!!e&&j.createElement(sd,{validation:e,"aria-label":d}),n)});cd.displayName=`Field.Message`,cd.propTypes={validation:V.default.oneOf(Yu),validationLabel:V.default.string};var ld=(0,j.createContext)(void 0),ud=()=>(0,j.useContext)(ld),dd=j.forwardRef(({children:e,isRegular:t,...n},r)=>{let i=uu(),a=ud(),o=qu(),{setHasLabel:s}=i||{};(0,j.useEffect)(()=>(s?.(!0),()=>s?.(!1)),[s]);let c=a&&t===void 0?!0:t,l=n;if(i&&(l=i.getLabelProps(l),o===void 0)){let{setIsLabelActive:e,setIsLabelHovered:t}=i;l.onMouseUp=nu(n.onMouseUp,()=>{e(!1)}),l.onMouseDown=nu(n.onMouseDown,()=>{e(!0)}),l.onMouseEnter=nu(n.onMouseEnter,()=>{t(!0)}),l.onMouseLeave=nu(n.onMouseLeave,()=>{t(!1)})}return o===`radio`?j.createElement(xu,Object.assign({ref:r},l,{$isRegular:c}),j.createElement(Lu,null),e):o===`checkbox`?(l.onClick=nu(l.onClick,e=>{let t=navigator?.userAgent.toLowerCase().indexOf(`firefox`)>-1;if(i&&t&&e.target instanceof Element){let t=e.target.getAttribute(`for`);if(!t)return;let n=document.getElementById(t);n&&n.type===`checkbox`&&(e.shiftKey&&(n.click(),n.checked=!0),n.focus())}}),j.createElement(Su,Object.assign({ref:r},l,{$isRegular:c}),j.createElement(ju,null),j.createElement(Pu,null),e)):o===`toggle`?j.createElement(Bu,Object.assign({ref:r},l,{$isRegular:c}),j.createElement(Gu,null),e):j.createElement(pu,Object.assign({ref:r},l,{$isRegular:c}),e)});dd.displayName=`Field.Label`,dd.propTypes={isRegular:V.default.bool};var fd=j.forwardRef((e,t)=>{let[n,r]=(0,j.useState)(!1),[i,a]=(0,j.useState)(!1),[o,s]=(0,j.useState)(!1),[c,l]=(0,j.useState)(!1),[u,d]=(0,j.useState)(!1),{getInputProps:f,getMessageProps:p,...m}=su({idPrefix:e.id,hasHint:n,hasMessage:i}),h=(0,j.useMemo)(()=>({...m,getInputProps:f,getMessageProps:p,isLabelActive:c,setIsLabelActive:l,isLabelHovered:u,setIsLabelHovered:d,hasHint:n,setHasHint:r,hasMessage:i,setHasMessage:a,hasLabel:o,setHasLabel:s}),[m,f,p,c,u,n,i,o]);return j.createElement(lu.Provider,{value:h},j.createElement(du,Object.assign({},e,{ref:t})))});fd.displayName=`Field`;var pd=fd;pd.Hint=Ju,pd.Label=dd,pd.Message=cd;var md=j.forwardRef(({indeterminate:e,children:t,isCompact:n,...r},i)=>{let a=ud(),o=uu(),s=t=>{t&&(t.indeterminate=e)},c={$isCompact:a?a.isCompact:n,ref:e=>{[s,i].forEach(t=>{t&&(typeof t==`function`?t(e):t.current=e)})},...r};return o&&(c=o.getInputProps(c)),j.createElement(Ku.Provider,{value:`checkbox`},j.createElement(Eu,c),t)});md.displayName=`Checkbox`,md.propTypes={isCompact:V.default.bool,indeterminate:V.default.bool};var hd=j.forwardRef(({children:e,isCompact:t,...n},r)=>{let i=ud(),a=uu(),o={$isCompact:i?i.isCompact:t,ref:r,...n};return a&&(o=a.getInputProps(o)),j.createElement(Ku.Provider,{value:`radio`},j.createElement(Tu,o),e)});hd.displayName=`Radio`,hd.propTypes={isCompact:V.default.bool};var gd=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,d:`M14.5 4.2V15c0 .28-.22.5-.5.5H2c-.28 0-.5-.22-.5-.5V1c0-.28.22-.5.5-.5h8.85c.13 0 .26.05.36.15l3.15 3.2c.09.1.14.22.14.35zm-4-3.7V4c0 .28.22.5.5.5h3.5`})]})),_d=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{stroke:`currentColor`,strokeLinecap:`round`,d:`M3 13L13 3m0 10L3 3`})]})),vd=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{stroke:`currentColor`,strokeLinecap:`round`,d:`M7.5 2.5v12m6-6h-12`})]})),yd=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`currentColor`,d:`M7.5 1C3.36 1 0 4.36 0 8.5 0 12.64 3.36 16 7.5 16S15 12.64 15 8.5C15 4.36 11.64 1 7.5 1zm4.44 5.94l-5 5c-.12.12-.28.18-.44.18s-.32-.06-.44-.18l-2.5-2.5c-.24-.24-.24-.64 0-.88s.64-.24.88 0l2.06 2.06 4.56-4.56c.24-.24.64-.24.88 0 .25.24.25.64 0 .88z`})]})),bd=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsxs)(`g`,{fill:`none`,stroke:`currentColor`,children:[(0,U.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M4 9l2.5 2.5 5-5`}),(0,U.jsx)(`circle`,{cx:7.5,cy:8.5,r:7})]})]})),xd=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsxs)(`g`,{stroke:`currentColor`,children:[(0,U.jsx)(`circle`,{cx:7.5,cy:8.5,r:7,fill:`none`}),(0,U.jsx)(`path`,{strokeLinecap:`round`,d:`M7.5 12.5V8`})]}),(0,U.jsx)(`circle`,{cx:7.5,cy:5,r:1,fill:`currentColor`})]})),Sd=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`M1 9l4 4L15 3`})]})),Cd=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABRCAYAAABxNOAUAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAABWZJREFUeAHtnF9MU3cUx7/FhREQOmMg2RILPiiJtDPTqcuorvjYCz4sAVPEbOwFCuyVfy/6AkqyvYnzyZjIIOobgT5a6sqWkcyQtSwZPoA1W0yZDyCSbC/unou30r+He1vaZjufhLS995L++Nzf79zf/Z3DtbxWgcr6+jpu3bqJYPAHzM8H8X/E4XCgu7sHHs+l2DYLCYpEImhpcePZswgEwGazYXrap71qgo4ft4ucBEhOIDCPffX1R65OTU1CiIdCTllZGfZFo8+vRqNRCMlYLBZYDhyofA0hLSUQMiKCGEQQgwhiEEEMIohBBDGIIAYRxCCCGEQQgwhiEEEMIohBBDGIIAYRxCCCGEQQgwhiEEEMIohBBDGIIAYRxGBYkNVqRX//kJrYD2JxMYS7dydx6JANxUZjo1NrG7WR2trV5UVVlRVGMZR6JjnT07NwOD5M2tfb241iKYJwuxVMTEwlbQ+FfkVLi4KNjXXsFkM9qKurJ6UcYnR0zNQZyjV0EkdHr6fcR233er0wgiFBiqIgU8OcTicKjdN5FjZbbdr9Hk8HjGBIkNX6HrO/OHpQLjEkKBJ5yuwvfJUa1wajlXSGBGUKwtSwYij+pCJUCsbpmJycgBEMCvoeY2PXkrbrRaDFwuXL7Sl70tjYqOErrakKMwqEdCmlmERni8RRTV+xQeW8VNpLzM7OmOrhUoLHILcaDCKIQQQxiCAGEcQgghhEEIMIYhBBDCKIQQQxiCAGEcQgghhEEIMIYhBBDO8gSyjNQglFypnRe1p6DYVC2tp1vv4Xn9LMbndzLG9HbQgGg9qTJLJtQ1ZLrrQuPT7+Xdp8GWUYSNReZTtIzMDAkLZGngpKUw0PD8Lnm4VZTAuiJxMsLoZ3dSw1lETlKndPi/EeT3taMYmcO9eIcDgEM5gWRFUTeop3LbqB8RsB9fUlqqsr8dn5ejQ1HU36nWxE6UOZcuupeqzfv4yA/3etDcca3kfbxY9RXVOp7aOefOGCAjOYEkRFAFRSotPjnVQbthl3DIlqvXgyraiOjnbtrOrxIzFlTHHE59tO1dAxNJQTc+5br/7GzExYTemE1Pf/JH3/N99+jvKKd7XPZnuRqSBNw0tnYWE1SQ6xtvYSN2/M4cG9X3DqdC2amx2xM0p/6KNH89qZzTRMvN4eLZ+lKM1x2zOJ2fn9CwtP4Xpzgig/ljdBO8/2qzQN1KGG+mbD2o/LdSSu6+8mhuyUQ0OZxMzNLacVk2uyvswbYW7uCZaWnsd1fYLix2/hP+OOPWb/IG54kpwrV2ZS9ta9JK+CCOpRJERp3k4J37n9kzZUEqFesrT0B/r6mrTPYVVsvuUQBZlJ68NydeWvlHJ0Av4nWFl5ob2nq1MhKClk2dzmLuLI1lZ+Yk0qKNaWFEPZXLFC048SeuqbkJqBgUHqQWfR3z+IQnD48EGU7y9Nu7+8olSd8O1HIaBacJqvaUF6cHAYIyPX8lYQXld3UHutUC/1nV98qs6LkiWQnM4vP0HNmzkT3T7kA4o7IyPXVSdD2ufYZd7r7UV7+yVtmYCbcdrtDpilte0jnD5TF/vsOn8Up87Uxq5WOtS7KnbMlezqvKit9QTuP3gMM1A8yVQeTFAH2V62eXuvZ9GfxGkWmtPQLQWHdgPZdhIN6h+aDVF1wnj/3mME1HkSR2+fK3arYZasJ4qZYgQNE0Wxq42sjw2VbKmpqULf1y71luUEK6o6B9+ZdQ8i7tz+UZ3wvV0b0sXQbHnnMNkLqEcFHi7DH1iOm2m7lQZ0ftWIbMmJIGLh51Wsrr5AeXkpmtS4stdiUuF/qK4HrW2iQR3O2Q5lnZwJ+q8iWQ0GEcTwL6NDD795kPyHAAAAAElFTkSuQmCC`,wd=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAu9JREFUeAHt3L1SGlEYBuB3MYVNJF6ApMrYSLwACPb40+NPrcTen85Gg71GL0Ch12DPiD2TtXeyNBkKB7gBwrcMGU3Ubxc4B2Z4nxlHRnZkeT0ezp7vnHVabWhrNBo4P/+OcvkWd3dljKN4PI6tra/IZNb+/syRgDzPw/JyGtWqBwJisRiurm78735A8/NzDOcfEk6pdIeJ2dlPB4VCHvScdDmTk5OYqNV+H9RqNdD/HMeBMz39vgV6VQT0JgakYEAKBqRgQAoGpGBACgakYEAKBqRgQAoGpGBACgakYEAKBqRgQAoGpGBACgakYECKngOSwtrhYQ6ViovHxyYeHjycnJxhZiaGYUskku3KaNE/Jzm3Uqnc87n1VPaRE7i4yCMa/fDi89vbWxhWMXJnZx97e/svPud5v9ol9sVQVeTQAXVKsuVXw+lKpRK4v3dhkyw6OD09e/MYCSmVSqLZbCCI0P9i8hfSwhFHRznYtru7px4Ti31ENptFUKEDSiaTgY6Lxz/DJnk9efNBJBJfENQ7hBSmb5maigZuyv1qNOo4Pv4W+NigWJtXcBykYEAKBqRgQAoGpGBACgakYEAKBqRgQAoGpGBACgakYECK0PNBQVUq9/70rA2u62JhIQETjLUg1/0JW0xOyhkLyOaEfbF4DVOMzShGo9F2XaoKG0xuCDTWgmRDWqFwCdPkNUzuljQ6J/1076cJNvbaGv2YlzewsZHxW9Ogye9cX88Y32trfBwkH8ErK2k/rEGRcKTl2PggsDJQ7IZ0c/MD/ZI9/TbL2tbrYlI/X11d8xdAhCHB5HJH1m96MLTCoXTc6fQSFheXMDcX94cFT0nfIi2vcyeIW//xMIxUZVVCkq9B9lf9YulZwat5BQNSMCAFA1IwIAUDUkTCjmjHiax7jARdlDmONjezcOr1eksu/niLrufkUkgKDxEZ2l9fF0diC8Go6Ez0Ff3HTvc2gSKfv/RvFWh7hfyokP5Y1lDLQvPuYvk/gpIRXdqEbMsAAAAASUVORK5CYII=`,Td=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAA25JREFUeAHtnL1SGlEUx89iZqJFJFamkVQZG4kPAPoAGiwyY4HRWvEBFK2sCFiYRoUXUCp1RoOFMylQqGKBgRcINhkqeALD/zLLDMvH8SLrruP5zTA4u37s/vZy9t5zjms81KE6tVqNUqlDyuVuKJ/P0WvE7/fT2to6hcPfmtsMCCqXyxQKzdH9fZkEIp/PR+fnl+pdCZqenhI5FiAnm83T0OTkp510+piEVhByhoeHaahS+bdTqVRIaMcwDDLGxt49kNAVDwk9EUEMIohBBDGIIAYRxCCCGEQQgwhiEEEMIohBBDGIIAYRxCCCGEQQgwhiEEEMIohBBDGIIAYRxCCCGEQQwxvqg0AgSH7/Z/J6vVQs/qHLywy5kbm5L6pjA2XkTOZnX/0H2pXVjY0tika3WraVy38pFJp3TQNEozsjU3//2LI9Ho/R7m6cdNAShL6Zg4Nkx33oK1pYmCc3UCgU2+SYLC+HtUa8VgwKh5e67gsGZ9RHz2lwHN3kADRI6aAlqNcfbuz3kdNwx8Cdg5WB3sXQqeY03DEgYOugJSidPuq6Dwfmht5G3FV7SUqlDkgHLUGJxHd1u7SCq4Lg5wZwLCsr4Y4jBRdQt5uurwYq3M2WlhqdoLhiyeSh63ocEYsQkDFfa8yDLqifVkPpMGOQpQaDCGIQQQwiiEEEMYggBhHEIIIYRBCDCGIQQQwiiOHFCkJFZWrKTxMT9mYxbRWEE9jfT6rXIE8EvzebzdH1dZ7u7ko9c+VPZWhk5O0O2cTV1S+VREdOJhJZJ/yD9VOzjig77e39oPHxD81thkF0enpCdmDbCEJy3Jogj0a3VUkGVxwfkceC70XyCz+LmpzX+75lv26eWQdbE2axWLxrmaVWq9ZraTk1opCVREbSzCUjGzg66m2WkoLBYJsUE+TJt7ejtkmyPaMIQZubW1oj5jFASCIRqyfhk2QntsYgcHv7m87OTpQgxKJBgFGzuPj1Waooz5qTNhPpaCrQLTKaj87Ay86YY8WxpD26LgKBGRVnMLqswiChWCyq+JTP36ivnUCqGgyy1GAQQQwiiEEEMYggBo8busLcCia2HqxzhM6srkbIqFarD7OzAXlElwVMXAuFEnkwi724yNiemXtJmG3EwDAfEwiOj4/UWqdUcmZa7zSIx1j+RCKRZnrlP/QrPsLmq+8TAAAAAElFTkSuQmCC`,Ed=``+new URL(`knowledge-web-crawler-CYJcVb8c.png`,import.meta.url).href,Dd=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4CAYAAAA5ZDbSAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAACtVJREFUeAHtnWtwVGcZx/97ctlNsrksucMm3Jo4JKVoHUWoFiodYCZ0nNEQREdAJUXbSockzPilSOCTVbGjH7wgU6kztrR2xgpU/EIDQ3WmKh2Q1CbSpqG2yTRAo4T0Qsn2PNtuZnezZ8/tfd/z7GZ/MzCb3Xc//ec55/9/93ne44voIEfWoiFHVpMTOMvJCZzl5ATOcvKRIVwYHcSJl0/jr8Nn0T96Ef9/9xpUUhYoxa11TWjR/+1YvgnhinpkAj7uLvrN62N48I/7cObiP8CJ7uV3o2f1diAwH5xhfYnu++8L+PpfetB//SK4Eb56EB/8cw2mLj8DzrAV+OhQH3Y//zAmblxHSXkJ/MWF4EJj8Q20114B3h3G1Ll2TI0cBldYCkyX5QMvPprwXllVGbhwpPXlhL+nBnuiYnOEpcDfObknWrnx+Iv9eiUXwWva664g7H8v8c0PxnGz/1vgCDuBjw49h5HJsZSflddWwKf54BXhwPvobngz5WeR8dMsL9WsBL52YxIHLzxp+LmmaSitDMIrNtaMzazeOKKXar2aOcFK4McHjhtWb4xgKIi8gjyohqq3q3Ek/SJd3KlLPwMn2AhMxupg/xHTdVTFc+pDUE13wxuW1k29/nNWhouNwAf/9aTltWS4VMamtZXjH8UiKzAzXCwE7nvjBRwbfs7Wd8hwqaJ30eu21kcN1/gpcICFwAfOPmr3Kyj0FyA4pwSySRmLLBAZ6AYHPBc4XSwygzY/ZMamdLHIjMjEOf1+7L3h8lTgqLG6YP3emwwZrrJqeTtcZKycVG+MqVf3ex6bPBWYjJXT6o1RKik2UfVaNlZGUGx6dR+8xDOBqXrtGisjZMSmvQsvQQRexybPBLYTi8wQHZvIWK2rFHdp9TI2eSIwGStR1RsjNHcOROHUWBnhZWzyRGA3xsqI/Pw83XCVwi27Gt0ZKyOm+r8NL1Au8O8Hj7s2VkbQPrWb2ETGqqP2KqRAzQEeGC6lApOxemLgGGThNja5jUVmRA2X4tikVGARscgMik1ODJeQWGSGB7FJmcAiY5EZTtp7frNETWMfVbFKw6VM4N1nfghVUGwqKg1YXk+xqLVkEqqIvKKuipUITLFocPw1qMROe4/oWGRGNDYpardVIrCMWGQGxSYr7T2yYpEZU/RrkwLDJV3gX194SrqxMsKsvcdSG44sKDYpaO+RKrDVNhxZUGwK1ZQbfm61DUcWKvappQoscr/ZKYHSopSxqaXkHfmxyAxq73mlFzKRJvDg20PKYpEZqWLToRYe806R0d9JjU3SBO458zC4QLEpvr3HaRuOLGTGJikCu2nDkUWsvcdNG44sZE5FCBfYbRuOLGJTEZuYVW8MWVMRwgU+NtTHrnpjNM1bhF23MD3UQNJUhFCBvY5FZuxYugm+lkPgiozYJFRgDrHIiDvnfQb3LLoLWmgVfBV3giUSpiKECexkOkElPbd/c/q11sq3ikW39wgT2Ml0giraFqxGfXHN9N++wAL4wjvBFZFTEUIE5hiLYpCwO5Z2zHg/b/FD+i8S6uab7CByKsK1wFxjUYzO1o0J1TuNLq628CFwRdRUhGuBVbThOIWEJWNlhNa4E77gbWCJoPYeVwKrbMNxQtentpmu8TUfAFcoNkWunYMbXAn80xd5G6vV4c+armMdm0A7XF1wg2OByVhRNOJKKmNlRDQ2cTVcLmOTY4F5G6uO1MbKAIpNWvh74Ep0KsKh4XIksJdtOGaQsJs/0Qa7aPN3sq1iN+09tgWOGquhk+AKxaLSAgdHO1BsavoxuOJ0KsK2wJkci8zQ5m5lvU/tJDbZEph7LPrVmr1wi2/RHnDFyVSELYFVTifYJXm/2SnR2FS3BVyx295jWWAvphOsEtTvuXZikRka531qm1MRlgXmHIs2N7cJqd4Y7GOTjakISwJzj0X33iquemNQbPJxfR6DjdhkKjD3NhyKRVLQL9G+pp+AK1bbe0wF5tyGc3t1q6tYZIZW8yXe7T0Du0yXpRWY03RCKvZ+7n7IhnNsilw+ahqb0grMaTohGVGxyIxobOLc3mMSmwwFzsQ2HFmwbu+h2JSmvSelwNzbcETHIlNon5pzbErT3pNS4CcGjmfdr0Vu0Rbv4Rub0kxFzBCYqvfx/8g7y8ot0mKRBVhPRQztTxmbZgjMORaRsZIZi8zg3t6TaioiQWAZh4SKRKWxMiLTpiISBOZsrL6q2lgZwH0qIvnQ02mBZR4S6hYS9mseGCsjOMem6D51XGyKCiz7kFC3GE4neEUGTUVEBc7mNhxZZMpUhMa9DecHy+XvNzuF+1QECa1xbl6nWPTpmlZwhf1UxMhj0E5nyXSCV7CeinjrGWiDb78GjtidTvAKzu09Ed1R519+q1p/WQ1OlPtLsaRoPc5duomMwHc/Gq/8EkUT74AXV+Cr33E+AmbUz6lGRdD9E1RUsmrkBL77b35txVpDlbrn8FqhIL8g48QlTtWvx0sVy8CJvMXNukcIWz/6XgXza+qQqfxh4TZwIq92LrQVTfKfwWuVcr1yqYIzlZdCn8SpunXgQuHnvwCtY0UIZcXin95pF03LQ3UZ0/1dGxxufgCTBd4XjVZXD//K1dDKdXE776qE18wJlmV09caYzA/i2XA7vCawdgM0/YoY3Yu+d10Q4UrvzBYJW10h/hGxXvFsQzvGArXwCqreki2dH72m/0oLS/DI1nnwiqosuDTHQ1X8iyXfh1cUb9k+/Xr69+CVzUGsaFZ/7ygJIiNjkRlkuLyITYUrV6Fo7T3Tfyd0dOzfLO4ZvFapL2tAtnK46QGoJnhf4rFLCQK31Feg84vqDFemxyIzhktv0e/HX4EqyFjl6fffeGZ0VXZtqFUSm6LGKsvuvamgzQ8VsYmMVfHHxirh/eQ3KDZ1t8n/8YGMVTZXbwwyXE8t2AbZkLFKrl4i5WRD55pqtDQUQRaZut/slD9Ljk1UvfHGKuEzoy/t2yhvTzjbYpEVZMamkvuM54QNBZYVm8hYzabqjSErNpGxCuhbkkaknQ9+ZEtYuOGaDcbKCBlVnMpYxZNWYPqtWOQ+dWXIPyuMlRFjRXW6q94KUZC4qYxVPKZndGxfUyWkiknYUBH/HivZ0D61iNhExoouz6brzBaIik2zJRaZISo2GcWiZCydk0WxyY3hmm2xyAyKTW4MV7pYNGMtLNK9wfnlNVyVuzQn46a9p7z3R5bXWhaYYtP6ZfarkGJRoNCPHIlQbPp71R2wC9138xc3W15v67TZ3o1zbRuu2RyLzHisyX57j1ksSsaWwHZjU1VZKGes0kCxyU57j5VYlIwtgQmKTVbae7KtDUcWVtt74ttw7GBbYIpN+zrM96ln436zEyg2Pb3kG6br4ttw7GBbYGL9svK0sclfWJiLRTboC7WljU1kqqzGomQcCUyki00NVd51FGYq6WJTmY1YlIxjgSk2pWrvyfY2HFlQbDq94O4Z7zsxVvE4Fpjo7ZibcKmeLW04svht44MJscl/xypHxioeVwITT3ctmq7k8uJgrnpdED8VEVi3AcHd7s+q9kV0IIAjf7uKP50NYPR/7MaNM4qavAkcajqJ4i9vhgiECRzjxPkbeH7wJs4P38TEe8hhgaC+k3vb/Dwsm69h/dICBAM+iEK4wMmMjk8hhzEkpkhBk5EucA5vcW2ycvAmJ3CWkxM4y8kJnOXkBM5ycgJnOR8CU/Cs82GyoEQAAAAASUVORK5CYII=`,Od=``+new URL(`knowledge-confluence-ByASr8_Q.png`,import.meta.url).href,kd=``+new URL(`knowledge-sharepoint-Di9I62Xu.png`,import.meta.url).href,Ad=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4CAYAAAA5ZDbSAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAACpRJREFUeAHtnctzVEUUxnsmDwgBJr6FKiWIVeJCk+hCF1oSF8qOsFJXCTt3hJ27DDt3hr9AsnNlhaUudCis8lEqCZQlWKKJWkoVWAyQTB6Th/11poc7N7dv973ddzLTnl9V0Mrjdk9//Tjd59zTuU0OS0Hp9hqb/rvK5isbbObuOiuvMVZe3WCEGwYLHayvK8feeLSTHXuMf/H/piGXROA5Lubkryts6s8qidlk+ns7uNgd7OzR3ezQnrzx3xkJDGGLPy+zqT9WGbHzjB7qNhZaK/C5G6useG2ZRmyLgel7gos8/uyu2N9TClyubrLxq0tsap5GbStzmgtc5EJD8CgiBYa4x75aYLPldUa0PgPcICu9vjdS5G2TOInbfszyXcyxSwtCuzDbBIYxReK2HxB5/MrStu83CAyD6tyNFUa0J9jlYBsbpL4GYys09OUCWcttDtbhmTf31bdQ9RGMqZnEbX+wDk/wba1EjGCM3sOf3WOEP8y9vV+MYjGCMXoJv/ioZksJgUv/rjHCL+QBVR5eoflFWnt9A2tx6dYaF/gWjV5fmb5ZZfmLt0lgX5njM3P+TjWVv59oA3C6lcc/hJ9gHTYPDSDaDhL4fwAJ7DkksOeQwJ5DAnsOCew5JLDnkMCeQwJ7DgnsOSSw55DAnkMCew4J7DkksOeQwJ7jTOC+7nyi1AJEc3CiCF5C/v2tfSKafvNkHys+38OI1sBaYOSLmHyhp+Hl44mju9jo092M2HmsBR55siv6+we6GLHzWAusyg3R151jxM5DVpHnkMCeQwJ7DgnsOSSw55DAnkMCew4J7DkksOekSyNuCZJnyozm8iRMZI2vbrIsMg4IT1dPrqFMlIX0UfhK8440PGf9/Gv23oaz/GIDtfq5fGbTBEZq+jHugBg52KU83pQgMcz5+VWrBOQQdfSpLnEmPtjXEVsmxMb1BNP/VNkF/hUHMq9/PNQj0uxLzl5bYcWfl1haBnj9LrzS2+ButX2mJMc+vWOVw+HL1/Y2fFgJRBq+tMBOcEHPcW9TGl9x2kzzuhzKNmXKBGNh0gqCDlN6rTfymcggazujZSawmP4WNyJ/lhQ8CymOdeme0FjTr+wRU50tmEGK15cbyhzs62SXh/cq/2bsh0qizohZZoY/T9X5Mauc/HaR2ZCZkYX1yYW48lkzw/vYiRgXJGYKNL4LccEY93OXeOc91GveRJMv9iQqf+K5XZlHwbSNFY3pdvrV3shAAgQdTPM1LM2UHIfsWFK0mfIai8srJuto0ikmntfftzCtsQdMaLtt0vmXG6dgGCjnX9rDsiIs2qnLS5GZ1SXoFLr6YLaBjRAH1nQXt9xktgarQONgfYPxIC/U4kubaBhY2qf4aNRNW1u5re/zxs8rDZRwmUiUjTLl1qi/ts3BjDDM6697hjQaAeqJOxLiQHlnrm43umAnYCmJm22wbRv84j5zQQd754MiswBbn37DdQrW6XvfL4mtyLWFDdHwy+ub9T0pBJi8scLmlriABfXWBt/fnc+x4493xnYuPPeDn5aFoSLFlaNPlom6oEze1WNvF0NnwN98e2dd3Pam+/1XH+6s/379GTWL+cnd6vZCnY5/vcjuOkpQ15QRjEqP8EZOchdE3PbBBFPLO0mZEOzw5/f4IcRWk33Ml4sxTXBhcKujays8f5DPTC6Tw2a+Bqe9xWVucZ3/3eLWaElIGnGDZarWWMwc40cerJ1nrixxwyv+c8FmwPoNo0o3EHCphuvMv5kLbFNpNPgo31smJY24wTKL19QJ0k8ceCASOsLJ7yqxnVBa4s0yqsJkKjBGkm2lL9aOLU3B79qOgnPcQFJth3CeHZzC0SFOfBN/GKHbvuFAw8WxZBSZCuzqqoDzCTqJq1GAXMsqwsaVuLPoajqBMAiw9cqKTAV2dVUARnHZwKpEY5UceaPi7mwc6tu+lmLUh+8s0iFthSxvu8lMYFTepcFgkpl+ruKuPLmNiqKgODHFvjdJBv1T3L7I+jqFTAV2iekIdlrmanSZ/TFbN+y5TeoKo6rUhGz71gKrPky/40N01+fMWTFQ6DCqK27zbgaZCexaEJPnDRbcNprqhE41U+CgZOpls3NxGGofvZD9a7bWAqs+LARx6QozOe/GrOHqpTf4flWdai5i3YRvN+nJG7xJp4/sYllircBMTDzTqUNuKg93oAkQZGC/m1GMcB8VUZ8ZYTxpOnSRn3ANFLKbrq0FjgspOX2k28mIOqs5BQqCBrMFU+3Jg2qBL4a2fziGHDmY7n3oJD7kNDhZg1VbA1R+4jm7BkfjJRkZWNtsp73Tz6hdlrB8g9Y1ZhfdMSTuZdb5kEXAQgbvVDvpNnFnt1hn0ubsgDO/eDR5B0HozBuPpgsX0kVaBI9NMdInNYYSjiHHr1TYiOY4Ewai7WCIwtofDHDYjpGjsjrxs1wul2jfh8hIREbs7lAYOjXjTvVzxFSF/bE6IG5chxLHij9uOT9Mfbvvfl8Rvl20UXltkx1/Qj2VR/mQbbH2B0tMohzwgRF5GLdu4zloZJ3VjOdgStONoKjoyLRlDn1xv25g4ZbtOONI5dvF1kgXi+UiXFbiTGBgUnkgzoxvrdXfZsBaLaMwTfaywfAZ05AhlIUyZVSHLBPGkcmhTDDuWTfSAQIcLvwd7bC4zN2HCMZX4dLx71RgkDRGKylhZ374zvosCMZIYenQzRq6IHiTaBUZd6Y6LjXFeavgLHamnM19iFGRGlsRI+kiP0yAuHg+QGcysZh1vl3pQ9ZZ1sHokbQ4FxiVHuYiJHWd6dhq6OhIDRlq47pjTf1R3QrhqbnzdOfM6ICwmE0QPuQr8R1hYL+9PJnMaxAZrrOxHyvWIwvPQuAApsi4NQkiY0qL27IlKRONP/bDYoOvNu4tRDm7JAHBCXH1nV+yXz2dbJNUoEGmb66xvs4ce6g7l8gBgUb+5K+q2GZcSBDhD+tz6s+qKDPOkFGV+eEvKyK0N8qKXYbWEeGy+DuEul6/n7wzo5yoLSY6zPuzFevwWedGVhw49Tn2SKdo+ChrGR9KWrsQyTbSAcYM3HJ4hXQoFEsVLBNW+UVeJjqjSZn4HCIeHAF1d7eC9GYtlwcYb3imOLrk1vfkbyutaUUnIbg9wRsOWYauAHh8gtE2c5Vsy2sFduQNf0mzGxgdqOw+MrWloRwdnkMCew4J7DkksOeQwJ5DAnsOCew5JLDnkMCeQwJ7DgnsOSSw55DAnkMCew4J7DkksOfk6RJJv8kXOklgX8FL7PnBQnNyRRDNp9DJR3D/HlqGfQXhuPm0b6YTrY8QGP+QoeUfiAnHS4Bifh59yizJCdE+yDxcuU0O4pMPf3aPEf4g73cSI1jeXUD4wWjg3gsxgvE/rl44JnaW8GVb9T0SRnEWWV6I5hK+bKthE4z8GjRVty94QzGcI6U+RUtESoRLC6muXCV2DuQUw1V84Xewtx1j4ReQDmmAjjDbBpW4IPKcUoqcdSZUwp7R2iWaquwJ26boMEimcvb6MlnXLQasZRhUurxkWoFB2ouaiWzAqEUGXpPcYEYCS6TQuE0l68skiEbklfVnnk1253AigYMgcQmSpZRqV96Q1e0OiAlfLnz1It3iga7U2QP/A/aEgcQRyfBPAAAAAElFTkSuQmCC`,jd=``+new URL(`email-provider-gmail-B4d2qYYi.png`,import.meta.url).href,Md=``+new URL(`email-provider-microsoft-qDrF0ERt.png`,import.meta.url).href,Nd=``+new URL(`completion-illustration-CJr5RAhc.png`,import.meta.url).href,Pd=``+new URL(`v4-completion-illustration-Dq3ZMQgq.png`,import.meta.url).href,Fd=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{preserveAspectRatio:`none`,overflow:`visible`,style:{display:`block`},width:12,height:12,viewBox:`0 0 12 12`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsxs)(`g`,{id:`AI - 24px icon`,children:[(0,U.jsx)(`path`,{id:`Union`,d:`M8.21962 0.248122C8.13526 -0.0827081 7.61474 -0.0827067 7.53038 0.248123L7.18877 1.58783C6.96318 2.47255 6.23684 3.183 5.27975 3.45511L3.99768 3.81961C3.66744 3.9135 3.66744 4.3365 3.99769 4.43039L5.27975 4.79489C6.23684 5.067 6.96318 5.77745 7.18877 6.66217L7.53038 8.00188C7.61474 8.33271 8.13526 8.33271 8.21962 8.00188L8.56123 6.66217C8.78682 5.77745 9.51316 5.067 10.4702 4.79489L11.7523 4.43039C12.0826 4.3365 12.0826 3.9135 11.7523 3.81961L10.4702 3.45511C9.51316 3.183 8.78682 2.47255 8.56123 1.58783L8.21962 0.248122Z`,fill:`#2F3130`}),(0,U.jsx)(`path`,{id:`Union_2`,d:`M3.18797 6.13534C3.14196 5.95489 2.85804 5.95489 2.81203 6.13534L2.62569 6.86609C2.50264 7.34866 2.10646 7.73618 1.58441 7.8846L0.8851 8.08342C0.704966 8.13464 0.704967 8.36536 0.885102 8.41658L1.58441 8.6154C2.10646 8.76382 2.50264 9.15134 2.62569 9.63391L2.81203 10.3647C2.85804 10.5451 3.14196 10.5451 3.18797 10.3647L3.37431 9.63391C3.49736 9.15134 3.89354 8.76382 4.41559 8.6154L5.1149 8.41658C5.29503 8.36536 5.29503 8.13464 5.1149 8.08342L4.41559 7.8846C3.89354 7.73618 3.49736 7.34866 3.37431 6.86609L3.18797 6.13534Z`,fill:`#2F3130`})]})]})),Id=e(s(),1),X=Wn,Z={purpleBg:`#eee7f3`,cardBorder:`#d8dcde`,subtleBorder:`#eae9e8`,headerBg:`#f7f7f7`,azureBg:`#d9ecfc`,greyIconBg:`#e9ebed`,titleFg:`#2f3941`,bodyFg:`#68737d`,primaryFg:`#406cc4`,emphasisFg:`#2f3130`,buttonBorder:`#999b97`,dangerFg:`#c63f46`,successBg:`#4b7d04`,accentEmphasis:`#8d59b1`,successGreen:`#038153`,statusFg:`#293239`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},Ld=Bn`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Rd=Bn`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,zd=Bn`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Bd=Bn`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
`,Vd=P.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: ${({$closing:e,$instant:t})=>e?N`
          ${Rd} 0.24s ease-in both
        `:t?`none`:N`
            ${Ld} 0.24s ease-out both
          `};

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Hd=P.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>e}px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${X.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  transform-origin: center;
  /* Smoothly animate width changes (e.g. WelcomeAgentModal expanding to reveal
     the customize panel). Only width/max-width transition, so it never fights
     the transform/opacity pop-in/out animation below. */
  transition: width 0.44s cubic-bezier(0.16, 1, 0.3, 1),
    max-width 0.44s cubic-bezier(0.16, 1, 0.3, 1);
  animation: ${({$closing:e})=>e?N`
          ${Bd} 0.24s cubic-bezier(0.4, 0, 1, 1) both
        `:N`
          ${zd} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  /* On small screens tall modals (stacked customize panel, card grid, chat)
     can exceed the viewport — let the whole dialog scroll vertically rather
     than clip. Inner scroll areas still work; this is the safety net. Matches
     the 1024px point where WelcomeBody stacks its two columns. */
  @media (max-width: 1024px) {
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  @media (max-width: 480px) {
    max-width: calc(100vw - 32px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,Ud=P.button`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${X.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`,Wd=240;function Gd({width:e,onClose:t,onComplete:n,children:r,labelledBy:i,instantOverlay:a=!1}){let[o,s]=(0,j.useState)(!1),c=e=>{let r=e===`complete`;s(e=>e||(window.setTimeout(()=>{t?.(),r&&n?.()},Wd),!0))};return(0,j.useEffect)(()=>{let e=e=>{e.key===`Escape`&&c()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,Id.createPortal)((0,U.jsx)(Vd,{$closing:o,$instant:a,onMouseDown:c,children:(0,U.jsx)(Hd,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,$width:e,$closing:o,onMouseDown:e=>e.stopPropagation(),children:typeof r==`function`?r(c):r})}),document.body)}var Kd=P.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Z.titleFg};
`,qd=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
`,Jd=P.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: ${Z.headerBg};
  border-bottom: 1px solid ${Z.cardBorder};
`,Yd=P.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({$size:e})=>e||32}px;
  height: ${({$size:e})=>e||32}px;
  border-radius: 8px;
  background: ${({$bg:e})=>e||Z.azureBg};
  color: ${X.grey[800]};

  svg {
    width: ${({$icon:e})=>e||16}px;
    height: ${({$icon:e})=>e||16}px;
  }
`,Xd=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
`,Zd=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: 1px solid ${({$borderColor:e})=>e||Z.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${({$color:e})=>e||Z.emphasisFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Qd=P.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${Z.primaryFg};
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,$d=P.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 20px;
  background: ${X.white};
  border-top: 1px solid ${Z.subtleBorder};
`,ef=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${Z.emphasisFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,tf=P.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,nf=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
`,rf=P(nf)`
  border: none;
  background: transparent;
  color: ${Z.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,af=P(nf)`
  border: none;
  background: ${Z.emphasisFg};
  color: ${X.white};

  &:hover {
    opacity: 0.9;
  }
`,of=P.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${Z.purpleBg};
  overflow-y: auto;
`,sf=P.div`
  display: flex;
  flex-direction: column;
  background: ${X.white};
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  min-height: ${({$minHeight:e})=>e?`${e}px`:`auto`};
  overflow: hidden;
`,cf=P.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px;
  }
`,lf=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.grey[900]};
`,uf=P.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,df=P.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid ${Z.cardBorder};
  border-radius: 4px;
  background: ${X.white};
`,ff=P.span`
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
`,pf=P(yd)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${Z.successGreen};
`,mf=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${X.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,hf=P.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${Z.primaryFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  svg {
    width: 20px;
    height: 20px;
  }
`,gf=[`heyricochet.com/policies/refund-policy`,`heyricochet.com/pages/shipping`,`heyricochet.com/pages/faq`];function _f(){return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(lf,{children:`Start URLs`}),gf.map((e,t)=>(0,U.jsxs)(uf,{children:[(0,U.jsxs)(df,{children:[(0,U.jsx)(ff,{children:e}),(0,U.jsx)(pf,{"aria-label":`Valid`})]}),(0,U.jsx)(mf,{type:`button`,"aria-label":`Remove URL`,children:(0,U.jsx)(_d,{})})]},t)),(0,U.jsxs)(hf,{type:`button`,children:[(0,U.jsx)(vd,{}),`Add URL`]})]})}function vf({onClose:e,onComplete:t}){return(0,U.jsx)(Gd,{width:544,onClose:e,onComplete:t,labelledBy:`review-crawlers-title`,children:e=>(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ud,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,U.jsx)(_d,{})}),(0,U.jsxs)(of,{children:[(0,U.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,U.jsx)(Kd,{id:`review-crawlers-title`,children:`Review crawlers`}),(0,U.jsx)(qd,{children:`We used AI and info from your website to set up web page crawlers.`})]}),(0,U.jsxs)(sf,{$minHeight:380,children:[(0,U.jsxs)(Jd,{children:[(0,U.jsx)(Yd,{$bg:Z.azureBg,children:(0,U.jsx)(Vl,{})}),(0,U.jsx)(Xd,{children:`AI agent crawler`})]}),(0,U.jsx)(cf,{children:(0,U.jsx)(_f,{})})]})]}),(0,U.jsxs)($d,{children:[(0,U.jsxs)(Qd,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage crawlers`,(0,U.jsx)(Jl,{})]}),(0,U.jsx)(Zd,{type:`button`,onClick:()=>e(`complete`),children:`Done`})]})]})})}var yf=P.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`,bf=P.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  flex-shrink: 0;
  width: 450px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 900px) {
    width: 100%;
  }

  @media (max-width: 520px) {
    padding: 24px;
  }
`,xf=P.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${Z.purpleBg};

  @media (max-width: 520px) {
    padding: 24px;
  }
`,Sf=P.span`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${Z.accentEmphasis};
  color: ${X.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
`,Cf=P.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,wf=P.button`
  display: flex;
  align-items: center;
  gap: ${({$compactGap:e})=>e?`8px`:`12px`};
  width: 100%;
  max-width: 370px;
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${Z.primaryFg}`:`1px solid ${Z.subtleBorder}`};
  border-radius: 8px;
  background: ${X.white};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    box-shadow: 0 1px 3px rgba(10, 13, 14, 0.1);
  }
`,Tf=P.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
`,Ef=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Z.emphasisFg};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Df=P.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Of=P.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  ${({$published:e})=>e?`background: #038153;`:`background: transparent; border: 1.5px solid #949494;`}
`,kf=P.span`
  font-size: 12px;
  line-height: 16px;
  color: ${Z.statusFg};
`,Af=P.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  background: ${X.white};
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,jf=P.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,Mf=P.p`
  margin: 0 0 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$dark:e})=>e?Z.titleFg:Z.bodyFg};
`;P.div`
  height: 20px;
`;var Nf=P.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${Z.headerBg};
  border-top: 1px solid ${Z.subtleBorder};
`,Pf=P.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Ff=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
`,If=P(Ff)`
  border: 1px solid ${Z.dangerFg};
  background: transparent;
  color: ${Z.dangerFg};

  &:hover {
    background: rgba(198, 63, 70, 0.06);
  }
`,Lf=P(Ff)`
  border: none;
  background: transparent;
  color: ${Z.primaryFg};

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,Rf=P(Ff)`
  border: none;
  background: ${Z.successBg};
  color: ${X.white};

  &:hover {
    opacity: 0.9;
  }
`,zf=P.input`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  padding: 6px 10px;
  border: 1px solid ${Z.inputFocusBorder};
  border-radius: 8px;
  background: ${X.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Bf=P.textarea`
  width: 100%;
  min-height: 320px;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${Z.inputFocusBorder};
  border-radius: 8px;
  background: ${X.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
  resize: vertical;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Vf=Bn`
  from {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`,Hf=Bn`
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
`,Uf=P.div`
  position: absolute;
  left: 50%;
  bottom: 76px;
  z-index: 5;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 260px;
  max-width: calc(100% - 48px);
  padding: 16px 40px 16px 12px;
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  background: ${X.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?N`
          ${Hf} 0.22s ease-in both
        `:N`
          ${Vf} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Wf=P.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({$published:e})=>e?Z.successBg:X.grey[700]};

  svg {
    width: 20px;
    height: 20px;
  }
`,Gf=P.p`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({$published:e})=>e?Z.successBg:Z.emphasisFg};
`,Kf=P.button`
  position: absolute;
  top: 7px;
  right: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${X.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,qf=3200,Jf=220;function Yf({variant:e,onDismiss:t,removedLabel:n=`Article deleted`}){let[r,i]=(0,j.useState)(!1),a=e===`published`;return(0,j.useEffect)(()=>{let e=window.setTimeout(()=>i(!0),qf);return()=>window.clearTimeout(e)},[]),(0,j.useEffect)(()=>{if(!r)return;let e=window.setTimeout(t,Jf);return()=>window.clearTimeout(e)},[r,t]),(0,U.jsxs)(Uf,{$closing:r,role:`status`,"aria-live":`polite`,children:[(0,U.jsx)(Wf,{$published:a,children:a?(0,U.jsx)(bd,{}):(0,U.jsx)(xd,{})}),(0,U.jsx)(Gf,{$published:a,children:a?`Article published`:n}),(0,U.jsx)(Kf,{type:`button`,"aria-label":`Dismiss`,onClick:()=>i(!0),children:(0,U.jsx)(_d,{})})]})}var Xf=`Office location and availability

Hey Ricochet is based in Buda, Texas and offers in-person support during set office hours. You're welcome to stop by during the times below, or schedule a Friday appointment for a dedicated visit.

Office hours
• Tuesdays: 10:30 am – 12:30 pm
• Thursdays: 9:30 am – 12:30 pm
• Fridays: By appointment (please book in advance through the company's contact options)

Tips for visiting
• For Friday visits, schedule ahead using the available contact channels.
• If you're making a special trip, consider reaching out through the contact options first to confirm availability.
• For business or bulk inquiries, you can also use the wholesale option to connect with the team.`,Zf=Bn`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Qf=Bn`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,$f=P.div`
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  animation: ${({$direction:e})=>e===`prev`?N`
          ${Qf} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `:N`
          ${Zf} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ep=P.div`
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  padding: 40px;
  font-size: 14px;
  line-height: 20px;
  color: ${Z.bodyFg};
  text-align: center;
`,tp=[{id:`a1`,title:`When can I visit in person?`,body:Xf,published:!1},{id:`a2`,title:`What are your shipping options?`,body:`Shipping methods and delivery times

Hey Ricochet ships within the US and offers a few delivery speeds so you can pick what works best for your order.

Available options
• Standard: 3–5 business days
• Expedited: 2 business days
• Overnight: next business day when ordered before 12:00 pm CT

Tracking
• A tracking link is emailed as soon as your order ships.
• Reach out through the contact options if tracking hasn't updated after 48 hours.`,published:!1},{id:`a3`,title:`How do I track my order?`,body:`Tracking your order

Once your order ships, you'll get a confirmation email with a tracking link.

Steps
• Open the confirmation email and select "Track order".
• Enter your order number if prompted.
• Tracking updates can take up to 24 hours to appear.

Need help?
• If your tracking hasn't moved in a few days, contact support and we'll look into it.`,published:!1},{id:`a4`,title:`What is your return policy?`,body:`Returns and refunds

We want you to love your order. If something isn't right, most items can be returned within 30 days of delivery.

What's eligible
• Unused items in original packaging
• Proof of purchase or order number

How to start a return
• Contact support with your order number to receive a prepaid label.
• Refunds are issued to the original payment method within 5–7 business days.`,published:!1},{id:`a5`,title:`Do you offer wholesale pricing?`,body:`Wholesale and bulk orders

Yes — Hey Ricochet offers wholesale pricing for larger and recurring orders.

Getting started
• Reach out through the wholesale option with your business details.
• A team member will follow up with pricing tiers and minimums.

Good to know
• Wholesale orders may have separate lead times.
• Dedicated support is available for ongoing accounts.`,published:!1},{id:`a6`,title:`How do I contact support?`,body:`Contacting support

There are a few ways to get in touch with the Hey Ricochet team.

Options
• Live chat during office hours
• Email for non-urgent questions
• Schedule a Friday appointment for in-person help

Response times
• Chat: typically within a few minutes
• Email: within one business day`,published:!0}],np={id:`crawler-1`,type:`crawler`,title:`AI agent crawler`,published:!1};function rp(e,t){let n=tp.map(e=>({...e,type:`article`}));return e?[t===`knowledge`?{...np,published:!0}:{...np},...n]:n}function ip(e,t){return t===`knowledge`?`a1`:e?np.id:`a1`}function ap(e,t){return e.type===`crawler`&&t===`knowledge`?`Crawl completed`:e.published?`Published`:`Draft`}function op(e,t){return e.type===`crawler`&&t===`knowledge`||e.published}function sp({onClose:e,onResolved:t,includeCrawlerFirst:n=!1,variant:r=`articles`}){let i=(0,j.useRef)(rp(n,r)),[a,o]=(0,j.useState)(i.current),[s,c]=(0,j.useState)(ip(n,r)),[l,u]=(0,j.useState)(`next`),[d,f]=(0,j.useState)(null),[p,m]=(0,j.useState)(!1),h=(0,j.useCallback)(()=>f(null),[]),g=(0,j.useRef)(!1),_=(0,j.useRef)(null),v=(0,j.useRef)(null);(0,j.useEffect)(()=>{if(g.current||!(a.length===0||a.every(e=>e.published)))return;g.current=!0,_.current={published:a.filter(e=>e.published).length,deleted:i.current.length-a.length};let e=window.setTimeout(()=>v.current?.(`complete`),900);return()=>window.clearTimeout(e)},[a]);let y=a.findIndex(e=>e.id===s),b=a[y]||a[0],x=e=>{let t=a.findIndex(t=>t.id===e);t===-1||e===s||(u(t>y?`next`:`prev`),m(!1),c(e))},S=e=>o(t=>t.map(t=>t.id===s?{...t,...e}:t)),C=()=>{o(e=>e.map(e=>e.id===s?{...e,published:!0}:e)),f(`published`);let e=[...a.slice(y+1),...a.slice(0,y)].find(e=>e.id!==s&&!e.published);if(e){let t=a.findIndex(t=>t.id===e.id);u(t>y?`next`:`prev`),m(!1),c(e.id)}},w=()=>{if(b?.type===`crawler`)return;f(`deleted`),m(!1);let e=a[y+1]||a[y-1]||null;u(a[y+1]?`next`:`prev`),o(e=>e.filter(e=>e.id!==s)),e&&c(e.id)},T=r===`knowledge`,ee=T?gd:Hl,E=e=>(0,U.jsxs)(wf,{type:`button`,$selected:e.id===s,$compactGap:T,onClick:()=>x(e.id),children:[(0,U.jsx)(Yd,{$bg:e.type===`crawler`?Z.azureBg:Z.greyIconBg,children:e.type===`crawler`?(0,U.jsx)(Vl,{}):(0,U.jsx)(ee,{})}),(0,U.jsxs)(Tf,{children:[(0,U.jsx)(Ef,{children:e.title}),(0,U.jsxs)(Df,{children:[(0,U.jsx)(Of,{$published:op(e,r)}),(0,U.jsx)(kf,{children:ap(e,r)})]})]})]},e.id);return(0,U.jsx)(Gd,{width:1024,onClose:e,onComplete:()=>t?.(_.current),labelledBy:`review-articles-title`,children:e=>(v.current=e,(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ud,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,U.jsx)(_d,{})}),(0,U.jsxs)(yf,{children:[(0,U.jsxs)(bf,{children:[(0,U.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,U.jsx)(Kd,{id:`review-articles-title`,children:T?`Review knowledge`:`Review articles`}),(0,U.jsx)(qd,{children:T?`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`:`We used AI and info from your website to get you started with articles.`})]}),(0,U.jsx)(Cf,{children:a.map(E)})]}),(0,U.jsxs)(xf,{children:[(0,U.jsx)(Sf,{children:b?.type===`crawler`?`Crawler content`:`Article content`}),(0,U.jsxs)(Af,{children:[b?(0,U.jsx)($f,{$direction:l,children:b.type===`crawler`?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(Jd,{children:[(0,U.jsx)(Yd,{$bg:Z.azureBg,$size:40,$icon:16,children:(0,U.jsx)(Vl,{})}),(0,U.jsx)(Xd,{children:b.title})]}),(0,U.jsx)(jf,{children:(0,U.jsx)(_f,{})}),(0,U.jsx)(Nf,{children:(0,U.jsx)(Pf,{style:{marginLeft:`auto`},children:(0,U.jsx)(Rf,{type:`button`,onClick:C,children:`Done`})})})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(Jd,{children:[(0,U.jsx)(Yd,{$bg:Z.azureBg,$size:40,$icon:16,children:(0,U.jsx)(ee,{})}),!T&&p?(0,U.jsx)(zf,{"aria-label":`Article title`,value:b.title,onChange:e=>S({title:e.target.value})}):(0,U.jsx)(Xd,{children:b.title})]}),(0,U.jsx)(jf,{children:!T&&p?(0,U.jsx)(Bf,{"aria-label":`Article body`,value:b.body,onChange:e=>S({body:e.target.value})}):(0,U.jsx)(Mf,{style:{whiteSpace:`pre-wrap`},children:b.body})}),(0,U.jsxs)(Nf,{children:[(0,U.jsx)(If,{type:`button`,onClick:w,children:T?`Archive`:`Delete`}),(0,U.jsxs)(Pf,{children:[!T&&(0,U.jsx)(Lf,{type:`button`,onClick:()=>m(e=>!e),children:p?`Done`:`Edit`}),(0,U.jsx)(Rf,{type:`button`,onClick:C,children:`Publish`})]})]})]})},s):(0,U.jsx)(ep,{children:`All articles reviewed.`}),d&&(0,U.jsx)(Yf,{variant:d,removedLabel:T?`Article archived`:`Article deleted`,onDismiss:h},`${d}-${s}`)]})]})]}),(0,U.jsx)($d,{children:T?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(ef,{type:`button`,onClick:e,children:`Close`}),(0,U.jsxs)(tf,{children:[(0,U.jsxs)(Qd,{href:`#`,onClick:e=>e.preventDefault(),children:[`Edit in Knowledge admin`,(0,U.jsx)(Jl,{})]}),(0,U.jsx)(Zd,{type:`button`,onClick:e,children:`Test your AI agent again`})]})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(Qd,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage in Knowledge admin`,(0,U.jsx)(Jl,{})]}),(0,U.jsx)(Zd,{type:`button`,onClick:e,children:`Close`})]})})]}))})}var cp=P.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${Z.blueBg};
  border-bottom: 1px solid ${Z.cardBorder};

  @media (max-width: 520px) {
    padding: 20px;
  }
`,lp=P.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${Z.blueBg};
  min-height: 380px;
  overflow-y: auto;

  @media (max-width: 520px) {
    padding: 20px;
    min-height: 280px;
  }
`,up=Bn`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,dp=Bn`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,fp=40,pp=320,mp=90,hp=P.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${up} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${fp}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,gp=P.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${Z.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${X.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,_p=P.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,vp=P.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${Z.agentLabelFg};
`,yp=P.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${X.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.agentBubbleFg};
`,bp=P.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,xp=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${Z.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${Z.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  animation: ${dp} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>pp+e*mp}ms;

  &:hover {
    background: rgba(47, 49, 48, 0.05);
  }

  @media (max-width: 520px) {
    height: auto;
    min-height: 32px;
    white-space: normal;
    text-align: right;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Sp=P.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Cp=P.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  padding: 12px 24px;
  border: 2px solid ${Z.inputFocusBorder};
  border-radius: 30px;
  background: ${X.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.inputPlaceholderFg};
`,wp=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 14px 20px;
  border: none;
  border-radius: 99px;
  background: ${Z.emphasisFg};
  color: ${X.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.9;
  }
`,Tp=[`Do you accept used returns?`,`How do I start an exchange?`];function Ep({onClose:e}){return(0,U.jsx)(Gd,{width:544,onClose:e,labelledBy:`ask-agent-title`,children:e=>(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ud,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,U.jsx)(_d,{})}),(0,U.jsxs)(cp,{children:[(0,U.jsx)(Kd,{id:`ask-agent-title`,children:`Ask your AI agent questions`}),(0,U.jsx)(qd,{children:`The more knowledge, the more it can answer.`})]}),(0,U.jsxs)(lp,{children:[(0,U.jsxs)(hp,{children:[(0,U.jsx)(gp,{"aria-hidden":`true`}),(0,U.jsxs)(_p,{children:[(0,U.jsx)(vp,{children:`AI agent`}),(0,U.jsx)(yp,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,U.jsx)(bp,{children:Tp.map((e,t)=>(0,U.jsx)(xp,{type:`button`,$index:t,children:e},e))}),(0,U.jsxs)(Sp,{children:[(0,U.jsx)(Cp,{children:`Ask AI agent a question`}),(0,U.jsx)(wp,{type:`button`,children:`Send`})]})]}),(0,U.jsxs)($d,{children:[(0,U.jsxs)(Qd,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agent`,(0,U.jsx)(Jl,{})]}),(0,U.jsx)(Zd,{type:`button`,onClick:e,children:`Done`})]})]})})}var Dp=P.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 40px 0;
`,Op=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,kp=P.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 32px;
`,Ap=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
`,jp=P.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 20px;
  background: ${X.grey[100]};
  border-radius: 4px;
`,Mp=P.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,Np=P.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;

  img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
  }
`,Pp=P.div`
  padding-left: 28px;
`;function Fp({onClose:e}){let[t,n]=(0,j.useState)(`gmail`),[r,i]=(0,j.useState)(!0);return(0,U.jsx)(Gd,{width:640,onClose:e,labelledBy:`connect-email-title`,children:e=>(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ud,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,U.jsx)(_d,{})}),(0,U.jsxs)(Dp,{children:[(0,U.jsxs)(Op,{children:[(0,U.jsx)(Kd,{id:`connect-email-title`,children:`Connect your support email to see what Zendesk is really like`}),(0,U.jsx)(qd,{children:`This won’t disrupt your existing systems or workflows. And if you decide Zendesk isn’t for you, your data will be securely deleted.`})]}),(0,U.jsxs)(kp,{children:[(0,U.jsx)(Ap,{children:`Choose your support email provider`}),(0,U.jsxs)(jp,{children:[(0,U.jsxs)(Mp,{children:[(0,U.jsx)(pd,{children:(0,U.jsx)(hd,{name:`email-provider`,checked:t===`gmail`,onChange:()=>n(`gmail`),children:(0,U.jsx)(dd,{children:`Gmail`})})}),t===`gmail`&&(0,U.jsx)(Pp,{children:(0,U.jsx)(pd,{children:(0,U.jsx)(md,{checked:r,onChange:e=>i(e.target.checked),children:(0,U.jsx)(dd,{children:`Create tickets from last 50 emails`})})})})]}),(0,U.jsx)(Np,{children:(0,U.jsx)(`img`,{src:jd,alt:``})})]}),(0,U.jsxs)(jp,{children:[(0,U.jsx)(Mp,{children:(0,U.jsx)(pd,{children:(0,U.jsx)(hd,{name:`email-provider`,checked:t===`exchange`,onChange:()=>n(`exchange`),children:(0,U.jsx)(dd,{children:`Microsoft Exchange`})})})}),(0,U.jsx)(Np,{children:(0,U.jsx)(`img`,{src:Md,alt:``})})]}),(0,U.jsx)(jp,{children:(0,U.jsx)(Mp,{children:(0,U.jsx)(pd,{children:(0,U.jsxs)(hd,{name:`email-provider`,checked:t===`other`,onChange:()=>n(`other`),children:[(0,U.jsx)(dd,{children:`Another email`}),(0,U.jsx)(Ju,{children:`Other email providers connect in a different way. You’ll see those steps later.`})]})})})})]})]}),(0,U.jsxs)($d,{children:[(0,U.jsx)(rf,{type:`button`,onClick:e,children:`Close`}),(0,U.jsx)(af,{type:`button`,onClick:e,children:`Next`})]})]})})}var Ip=P.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
`,Lp=P.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 166px;
  gap: 28px 16px;
  align-items: start;
  width: 100%;
  max-width: 516px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,Rp=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,zp=P.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Bp=P.input`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${X.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,Vp=P.select`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 28px 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${X.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%2368737d' d='M4.5 6.5 8 10l3.5-3.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,Hp=P.button`
  grid-column: 1;
  justify-self: start;
  margin: 0;
  padding: 0;
  border: none;
  background: none;
  color: #1f73b7;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`,Up=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
`;function Wp({onClose:e}){return(0,U.jsx)(Gd,{width:640,onClose:e,labelledBy:`invite-team-title`,children:e=>(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ud,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,U.jsx)(_d,{})}),(0,U.jsxs)(Ip,{children:[(0,U.jsxs)(Op,{children:[(0,U.jsx)(Kd,{id:`invite-team-title`,children:`Invite people to join the AI experience`}),(0,U.jsx)(qd,{children:`Your team works hand-in-hand with AI to deliver fast, accurate, and personal service to customers. Invite them now.`})]}),(0,U.jsxs)(Lp,{children:[(0,U.jsxs)(Rp,{children:[(0,U.jsx)(Up,{children:`Send an email invite`}),(0,U.jsx)(Bp,{type:`email`,"aria-label":`Send an email invite`})]}),(0,U.jsxs)(Rp,{children:[(0,U.jsxs)(zp,{children:[(0,U.jsx)(Up,{children:`Give them a role`}),(0,U.jsx)(xd,{"aria-hidden":`true`,width:16,height:16})]}),(0,U.jsxs)(Vp,{defaultValue:`admin`,"aria-label":`Give them a role`,children:[(0,U.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,U.jsx)(`option`,{value:`agent`,children:`Agent`})]})]}),(0,U.jsx)(Hp,{type:`button`,children:`+ Add`})]})]}),(0,U.jsxs)($d,{children:[(0,U.jsx)(rf,{type:`button`,onClick:e,children:`Close`}),(0,U.jsx)(af,{type:`button`,onClick:e,children:`Invite`})]})]})})}var Gp={primary:`#191919`,desc:`#797979`},Kp=P.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 520px) {
    gap: 24px;
    padding: 24px;
  }
`,qp=P.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 32px;
`,Jp=P.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Z.titleFg};
`,Yp=P.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 24px;
  width: 100%;
`,Xp=P.button`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 220px;
  min-width: 220px;
  max-width: 264px;
  padding: 20px;
  border: 1px solid ${Z.cardBorder};
  border-radius: 8px;
  background: ${X.white};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;

  &:hover {
    border-color: #b7bcc0;
    box-shadow: 0 2px 6px rgba(10, 13, 14, 0.1);
    background: #fcfcfc;
  }

  /* The 220px min-width would overflow a phone-width dialog; let cards go
     full-width single-column below the two-up tablet range. */
  @media (max-width: 520px) {
    flex-basis: 100%;
    min-width: 0;
    max-width: none;
  }
`,Zp=P.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 40px;

  img {
    width: 40px;
    height: 40px;
    object-fit: contain;
  }

  svg {
    width: 34px;
    height: 34px;
    color: ${Z.titleFg};
  }
`,Qp=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,$p=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${Gp.primary};
`,em=P.p`
  margin: 0;
  height: 32px;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${Gp.desc};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,tm=P.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  flex-shrink: 0;
  padding: 10px 40px;
  min-height: 61px;
  box-sizing: border-box;
  background: ${X.white};
  border-top: 1px solid #e8eaec;

  @media (max-width: 520px) {
    padding: 10px 20px;
  }
`,nm=P.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,rm=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
`,im=P(rm)`
  border: none;
  background: transparent;
  color: ${Z.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,am=P(rm)`
  border: none;
  background: ${Z.emphasisFg};
  color: ${X.white};

  &:hover {
    opacity: 0.9;
  }
`,om=[{id:`help-center`,title:`Help center article`,desc:`Search forms, contacts, files, folders, images, videos, audios`,icon:`file`},{id:`web-crawler`,title:`Web crawler`,desc:`Search content from websites.`,img:Ed},{id:`google-drive`,title:`Google Drive`,desc:`Search forms, contacts, files, folders, images, videos, audios`,img:Dd},{id:`confluence`,title:`Confluence`,desc:`Search pages, spaces, blogs`,img:Od},{id:`sharepoint`,title:`Sharepoint`,desc:`Search sites, pages, files, libraries`,img:kd},{id:`box`,title:`Box`,desc:`Search notes, files, folders, images, videos, audios`,img:Ad}];function sm({onClose:e}){return(0,U.jsx)(Gd,{width:934,onClose:e,labelledBy:`add-knowledge-title`,children:e=>(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ud,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,U.jsx)(_d,{})}),(0,U.jsxs)(Kp,{children:[(0,U.jsxs)(qp,{children:[(0,U.jsx)(Jp,{id:`add-knowledge-title`,children:`Add knowledge`}),(0,U.jsx)(qd,{children:`The more knowledge, the smarter your AI agent and team.`})]}),(0,U.jsx)(Yp,{children:om.map(e=>(0,U.jsxs)(Xp,{type:`button`,children:[(0,U.jsx)(Zp,{children:e.icon===`file`?(0,U.jsx)(Hl,{"aria-hidden":`true`}):(0,U.jsx)(`img`,{src:e.img,alt:``})}),(0,U.jsxs)(Qp,{children:[(0,U.jsx)($p,{children:e.title}),(0,U.jsx)(em,{children:e.desc})]})]},e.id))})]}),(0,U.jsxs)(tm,{children:[(0,U.jsx)(im,{type:`button`,onClick:e,children:`Cancel`}),(0,U.jsxs)(nm,{children:[(0,U.jsxs)(Qd,{href:`#`,onClick:e=>e.preventDefault(),children:[`See all knowledge options`,(0,U.jsx)(Jl,{})]}),(0,U.jsx)(am,{type:`button`,onClick:e,children:`Next`})]})]})]})})}var cm=544,lm=433,um=433,dm=866,fm=`cubic-bezier(0.16, 1, 0.3, 1)`,pm=1e3,mm=620,hm=Bn`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,gm=P.div`
  width: 100%;
  animation: ${hm} 0.32s ${fm} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_m=P.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  /* The customize panel (473) + chat (544) can't fit a capped dialog below
     ~1065px, so stack the panel above the chat as a single column. */
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,vm=P.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$open:e})=>e?lm:0}px;
  opacity: ${({$open:e})=>+!!e};
  transform: translateX(${({$open:e})=>e?`0`:`-8px`});
  background: ${X.white};
  border-right: 1px solid ${Z.subtleBorder};
  transition: width 0.44s ${fm}, opacity 0.32s ${fm},
    transform 0.44s ${fm};

  /* Stacked layout: the panel spans full width above the chat and simply
     shows/hides (the width animation is a desktop side-by-side affordance). */
  @media (max-width: 1024px) {
    width: 100%;
    transform: none;
    border-right: none;
    border-bottom: ${({$open:e})=>e?`1px solid ${Z.subtleBorder}`:`none`};
    display: ${({$open:e})=>e?`flex`:`none`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,ym=P.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 40px;
  min-height: 0;
  width: ${lm}px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 1024px) {
    width: 100%;
    overflow-y: visible;
  }

  @media (max-width: 480px) {
    padding: 20px 24px;
  }
`,bm=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,xm=P.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Sm=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
`,Cm=P.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,wm=P.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-top: 1px solid ${Z.subtleBorder};
  background: ${X.white};
`,Tm=P.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e||8}px;
`,Em=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
`,Dm=P.div`
  display: flex;
  align-items: center;
  width: 304px;
  max-width: 100%;
  padding: 10px 12px;
  border: 1px solid #b7b7b3;
  border-radius: 8px;
  background: ${X.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
`,Om=P.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,km=P.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: 16px 20px;
  border: 1px solid ${Z.subtleBorder};
  border-radius: 12px;
  background: ${X.white};
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.04);
`,Am=P.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
`,jm=P.img`
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 24px;
  height: auto;
`,Mm=P.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
`,Nm=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Z.titleFg};
`,Pm=P.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${Z.titleFg};
`,Fm=P.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  background: ${Z.emphasisFg};
  color: ${X.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;

  svg {
    width: 16px;
    height: 16px;
  }
`,Im=P.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid ${Z.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${Z.emphasisFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Lm=P(cp)`
  gap: 4px;
`,Rm=Bn`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,zm=Bn`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Bm=P(hp)`
  animation: ${Rm} 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${fp}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Vm=P.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${zm} 0.4s ${fm} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Hm=P.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  width: ${({$expanded:e})=>e?um:cm}px;
  transition: width 0.44s ${fm};

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Um=P.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  background: ${Z.blueBg};
  min-height: 560px;
`,Wm=P.div`
  padding: 40px 24px 0;
`,Gm=P.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: #4c67d3;
  color: ${X.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  box-shadow: 0 4px 4px rgba(10, 13, 14, 0.16);
`,Km=P.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  padding: 32px 72px;
  min-height: 0;
  overflow-y: auto;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,qm=P(lp)`
  padding: 32px 72px;
  min-height: ${({$compact:e})=>e?200:380}px;
  transition: min-height 0.44s ${fm};

  @media (max-width: 520px) {
    min-height: ${({$compact:e})=>e?160:280}px;
    padding: 20px 60px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Jm=P(qd)`
  opacity: ${({$visible:e})=>+!!e};
  transform: translateY(${({$visible:e})=>e?`0`:`6px`});
  transition: opacity 0.32s ${fm}, transform 0.32s ${fm};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,Ym=P.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 0.36s ${fm};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Xm=P.div`
  overflow: hidden;
  min-height: 0;
`,Zm=P.div`
  flex: 1 1 auto;
  min-height: 12px;
`,Qm=P.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 8px;
`,$m=P(xp)`
  animation-delay: ${({$index:e})=>e*mp}ms;
`,eh=200,th=600,nh=[{id:`professional`,title:`Professional`,sub:`Polite and direct`,img:Cd},{id:`enthusiastic`,title:`Enthusiastic`,sub:`Upbeat and friendly`,img:wd},{id:`informal`,title:`Informal`,sub:`Casual and friendly`,img:Td}];function rh({onClose:e,onComplete:t,cardRef:n,doneCard:r,doneWidth:i}){let[a,o]=(0,j.useState)(!1),[s,c]=(0,j.useState)(`professional`),[l,u]=(0,j.useState)(!1),[d,f]=(0,j.useState)(!1),[p,m]=(0,j.useState)(!1),h=(0,j.useRef)(0);return(0,j.useEffect)(()=>()=>window.clearTimeout(h.current),[]),(0,j.useEffect)(()=>{if(p)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){u(!0),f(!0);return}u(!1),f(!1);let e=[window.setTimeout(()=>u(!0),eh),window.setTimeout(()=>f(!0),th)];return()=>e.forEach(e=>window.clearTimeout(e))},[p]),(0,U.jsx)(Gd,{width:p?i??pm:a?dm:cm,onClose:e,labelledBy:a?`welcome-agent-customize-title`:`welcome-agent-title`,children:e=>{let i=()=>{m(e=>e||(h.current=window.setTimeout(()=>t?.(),mm),!0))};return p?(0,U.jsx)(gm,{ref:n,children:r?(0,U.jsx)(r,{}):(0,U.jsx)(yv,{})}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ud,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,U.jsx)(_d,{})}),(0,U.jsxs)(_m,{children:[(0,U.jsxs)(vm,{$open:a,"aria-hidden":!a,children:[(0,U.jsxs)(ym,{children:[(0,U.jsxs)(bm,{children:[(0,U.jsx)(Kd,{id:`welcome-agent-customize-title`,children:`Start with AI taking the easy questions`}),(0,U.jsx)(qd,{children:`We gave it starting info from your website. Ask it a question! You can edit anytime.`})]}),(0,U.jsxs)(xm,{children:[(0,U.jsx)(Sm,{children:`Customize tone and voice`}),(0,U.jsxs)(Cm,{children:[(0,U.jsxs)(Tm,{children:[(0,U.jsx)(Em,{children:`AI agent name`}),(0,U.jsx)(Dm,{children:`AI agent`})]}),(0,U.jsxs)(Tm,{$gap:12,children:[(0,U.jsx)(Em,{children:`Conversation style`}),(0,U.jsx)(Om,{children:nh.map(e=>(0,U.jsxs)(km,{children:[(0,U.jsx)(Am,{"aria-hidden":`true`,children:(0,U.jsx)(jm,{src:e.img,alt:``})}),(0,U.jsxs)(Mm,{children:[(0,U.jsx)(Nm,{children:e.title}),e.sub&&(0,U.jsx)(Pm,{children:e.sub})]}),s===e.id?(0,U.jsxs)(Fm,{children:[(0,U.jsx)(Sd,{"aria-hidden":`true`}),`Selected`]}):(0,U.jsx)(Im,{type:`button`,onClick:()=>c(e.id),children:`Select`})]},e.id))})]})]})]})]}),(0,U.jsx)(wm,{children:(0,U.jsx)(Zd,{type:`button`,onClick:i,children:`I’m done for now`})})]}),(0,U.jsx)(Hm,{$expanded:a,children:a?(0,U.jsxs)(Um,{children:[(0,U.jsx)(Wm,{children:(0,U.jsx)(Gm,{children:`Ask your AI agent questions`})}),(0,U.jsxs)(Km,{children:[(0,U.jsxs)(Bm,{children:[(0,U.jsx)(gp,{"aria-hidden":`true`}),(0,U.jsxs)(_p,{children:[(0,U.jsx)(vp,{children:`AI agent`}),(0,U.jsx)(yp,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,U.jsx)(Zm,{"aria-hidden":`true`}),(0,U.jsx)(Ym,{$open:d,children:(0,U.jsx)(Xm,{children:(0,U.jsxs)(Vm,{children:[(0,U.jsx)(Qm,{children:Tp.map((e,t)=>(0,U.jsx)($m,{type:`button`,$index:t,children:e},e))}),(0,U.jsxs)(Sp,{children:[(0,U.jsx)(Cp,{children:`Ask AI agent a question`}),(0,U.jsx)(wp,{type:`button`,children:`Send`})]})]})})})]})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(Lm,{children:[(0,U.jsx)(Kd,{id:`welcome-agent-title`,children:`Let’s start with AI answering questions`}),(0,U.jsx)(Jm,{$visible:l,"aria-hidden":!l,children:`We gave it starting info from your website. Ask it a question!`})]}),(0,U.jsxs)(qm,{$compact:!d,children:[(0,U.jsxs)(Bm,{children:[(0,U.jsx)(gp,{"aria-hidden":`true`}),(0,U.jsxs)(_p,{children:[(0,U.jsx)(vp,{children:`AI agent`}),(0,U.jsx)(yp,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,U.jsx)(Zm,{"aria-hidden":`true`}),(0,U.jsx)(Ym,{$open:d,children:(0,U.jsx)(Xm,{children:(0,U.jsxs)(Vm,{children:[(0,U.jsx)(Qm,{children:Tp.map((e,t)=>(0,U.jsx)($m,{type:`button`,$index:t,children:e},e))}),(0,U.jsxs)(Sp,{children:[(0,U.jsx)(Cp,{children:`Ask AI agent a question`}),(0,U.jsx)(wp,{type:`button`,children:`Send`})]})]})})})]})]})})]}),!a&&(0,U.jsxs)($d,{children:[(0,U.jsx)(Qd,{href:`#`,onClick:e=>{e.preventDefault(),o(!0)},children:`Customize tone and voice`}),(0,U.jsx)(Zd,{type:`button`,onClick:i,children:`I’m done for now`})]})]})}})}var ih=P.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 460px;
  background: #eff9e6;
  overflow: hidden;

  @media (max-width: 900px) {
    min-height: 0;
  }
`,ah=P.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 32px;
  flex-shrink: 0;
  width: 410px;
  max-width: 100%;
  padding: 48px 40px;

  @media (max-width: 900px) {
    width: 100%;
    padding: 40px 32px;
  }
`,oh=P.div`
  position: absolute;
  top: 52px;
  left: 424px;
  right: 0;
  bottom: 0;

  @media (max-width: 900px) {
    display: none;
  }
`,sh=P.div`
  position: absolute;
  top: 12px;
  left: 12px;
  right: -48px;
  bottom: -40px;
  background: rgba(109, 171, 44, 0.1);
  border-radius: 28px;
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.08);
`,ch=P.img`
  position: absolute;
  top: 14px;
  left: 8px;
  width: 620px;
  height: auto;
  display: block;
`,lh=P.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,uh=P.div`
  display: flex;
  align-items: flex-start;
  gap: 11px;
`,dh=P.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 100px;
  background: ${Z.successBg};
  color: ${X.white};

  svg {
    width: 12px;
    height: 12px;
  }
`,fh=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Z.emphasisFg};
`,ph=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${Z.emphasisFg};
  color: ${X.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: #1f2120;
  }
`,mh=[`AI agent`,`Knowledge`,`Copilot`,`Customers`,`Added team`];function hh({onKeepGoing:e,onClose:t}){return(0,U.jsx)(Gd,{width:940,onClose:t,labelledBy:`completion-title`,children:()=>(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(ih,{children:[(0,U.jsxs)(ah,{children:[(0,U.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8},children:[(0,U.jsx)(Kd,{id:`completion-title`,children:`Nice work! This is just the beginning`}),(0,U.jsx)(qd,{children:`Keep exploring what Zendesk can do for you.`})]}),(0,U.jsx)(lh,{children:mh.map(e=>(0,U.jsxs)(uh,{children:[(0,U.jsx)(dh,{children:(0,U.jsx)(Sd,{})}),(0,U.jsx)(fh,{children:e})]},e))})]}),(0,U.jsxs)(oh,{"aria-hidden":`true`,children:[(0,U.jsx)(sh,{}),(0,U.jsx)(ch,{src:Nd,alt:``})]})]}),(0,U.jsx)($d,{style:{justifyContent:`flex-end`},children:(0,U.jsx)(ph,{type:`button`,onClick:e,children:`Keep going`})})]})})}var gh=P.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
  width: 370px;
  max-width: 100%;
  padding: 48px 40px;

  @media (max-width: 900px) {
    width: 100%;
    padding: 40px 32px;
  }
`,_h=P.img`
  position: absolute;
  top: 20px;
  left: 10px;
  width: 596px;
  height: auto;
  display: block;

  @media (max-width: 900px) {
    position: relative;
    top: auto;
    left: auto;
    width: 100%;
    max-width: 480px;
  }
`;function vh({onSeePlans:e,onKeepExploring:t,onClose:n}){return(0,U.jsx)(Gd,{width:1020,onClose:n,labelledBy:`v4-completion-title`,children:()=>(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(ih,{children:[(0,U.jsxs)(gh,{children:[(0,U.jsx)(Kd,{id:`v4-completion-title`,children:`You've seen what Zendesk can do`}),(0,U.jsx)(qd,{children:`Now that you've got the essentials down, see your plan options or keep exploring Zendesk.`})]}),(0,U.jsxs)(oh,{"aria-hidden":`true`,children:[(0,U.jsx)(sh,{}),(0,U.jsx)(_h,{src:Pd,alt:``})]})]}),(0,U.jsxs)($d,{style:{justifyContent:`flex-end`,gap:12,padding:`24px 48px 24px 40px`},children:[(0,U.jsx)(Zd,{type:`button`,onClick:e,children:`See plan options`}),(0,U.jsx)(ph,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})})}var yh=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 32px 20px;
  text-align: center;
`,bh=P.p`
  margin: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: 0.354px;
  color: ${Z.emphasisFg};
`,xh=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.emphasisFg};
`,Sh=P.div`
  display: flex;
  align-items: stretch;
  justify-content: center;
  gap: 16px;
  padding: 10px 32px 24px;

  @media (max-width: 760px) {
    flex-direction: column;
    align-items: stretch;
    padding: 10px 24px 24px;
  }
`,Ch=P.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 0;
  min-width: 0;
  padding: 20px;
  border-radius: 8px;
  box-sizing: border-box;
  background: ${({$recommended:e})=>e?X.white:`#f7f7f7`};
  border: ${({$recommended:e})=>e?`2px solid #406cc4`:`2px solid transparent`};
  box-shadow: ${({$recommended:e})=>e?`0 16px 12px rgba(10, 13, 14, 0.16)`:`none`};
`,wh=P.div`
  position: absolute;
  top: -12px;
  left: 34px;
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  background: #e4eaf6;
  color: #1f335a;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  white-space: nowrap;
`,Th=P.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Z.emphasisFg};
`,Eh=P.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
`,Dh=P.span`
  font-size: 26px;
  line-height: 32px;
  letter-spacing: 0.354px;
  color: ${Z.emphasisFg};
`,Oh=P.div`
  font-size: 12px;
  line-height: 16px;
  color: ${Z.emphasisFg};
`,kh=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  margin-bottom: 8px;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: ${Z.emphasisFg};
  color: ${X.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: #1f2120;
  }
`,Ah=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.emphasisFg};
`,jh=P.div`
  height: 1px;
  width: 100%;
  background: #dcdcda;
`,Mh=P.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Z.emphasisFg};
`,Nh=P.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ph=P.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Z.emphasisFg};
`,Fh=P.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  height: 20px;
  padding: 2px 4px;
  border: 1px solid ${Z.emphasisFg};
  border-radius: 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${Z.emphasisFg};

  svg {
    width: 12px;
    height: 12px;
  }
`,Ih=P.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`,Lh=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${Z.emphasisFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Rh=[{name:`Support Team`,price:`$19`,recommended:!0,tag:`Popular with similar businesses`,desc:`Get up and running fast with streamlined email support`,featuresTitle:`E-mail first support, plus:`,features:[{text:`Facebook and X`},{text:`Customer details and conversation history`},{text:`Contact form and Web Widget`}]},{name:`Suite Team`,price:`$55`,desc:`Automate with AI across email, messaging and live chat, phone and social media`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`AI agents`,ai:!0},{text:`Customer and internal knowledge base`},{text:`Google Analytics for help center`}]},{name:`Suite Growth`,price:`$89`,desc:`Improve your support experience with customer feedback`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`Service level agreements (SLA)`},{text:`Customer satisfaction ratings (CSAT)`},{text:`Light agents with limited access`}]}];function zh({onNotNow:e,onClose:t}){return(0,U.jsx)(Gd,{width:920,onClose:t,onComplete:e,instantOverlay:!0,labelledBy:`reco-title`,children:e=>(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(yh,{children:[(0,U.jsx)(bh,{id:`reco-title`,children:`Compare plans for Joe’s Coffee`}),(0,U.jsx)(xh,{children:`We recommend Support Team based on your company size and trial usage.`})]}),(0,U.jsx)(Sh,{children:Rh.map(e=>(0,U.jsxs)(Ch,{$recommended:e.recommended,children:[e.tag&&(0,U.jsx)(wh,{children:e.tag}),(0,U.jsx)(Th,{children:e.name}),(0,U.jsxs)(Eh,{children:[(0,U.jsx)(Dh,{children:e.price}),(0,U.jsxs)(Oh,{children:[`per agent / month`,(0,U.jsx)(`br`,{}),`billed annually`]})]}),(0,U.jsx)(kh,{type:`button`,children:`Select plan`}),(0,U.jsx)(Ah,{children:e.desc}),(0,U.jsx)(jh,{}),(0,U.jsx)(Mh,{children:e.featuresTitle}),(0,U.jsx)(Nh,{children:e.features.map(e=>(0,U.jsxs)(Ph,{children:[e.ai&&(0,U.jsxs)(Fh,{children:[(0,U.jsx)(Fd,{}),`AI`]}),(0,U.jsx)(`span`,{style:{flex:`1 1 0`,minWidth:0},children:e.text})]},e.text))})]},e.name))}),(0,U.jsxs)(Ih,{children:[(0,U.jsx)(Qd,{href:`#`,onClick:e=>e.preventDefault(),children:`See all plans`}),(0,U.jsx)(Lh,{type:`button`,onClick:()=>e(`complete`),children:`Not now`})]})]})})}var Bh=`./animation.gif`,Vh=`AI agent chat conversation resolving into a completed checklist`,Hh=`./animation-bubbles-knowledge.gif`,Uh=`Knowledge sources connecting to keep AI and team answers consistent`,Wh=`./animation-tickets.gif`,Gh=`Agent drafting a ticket reply with AI assistance`,Kh=P.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 0;
  min-width: 0;
  min-height: 254px;
  padding: 24px;
  background: transparent;
  border-radius: 0 12px 12px 0;
  box-sizing: border-box;
  overflow: hidden;
`,qh=P.img`
  display: block;
  max-height: 100%;
  max-width: min(420px, 100%);
  width: auto;
  height: auto;
  object-fit: contain;
`;function Jh({height:e}){return(0,U.jsx)(Kh,{"aria-hidden":`true`,style:e?{minHeight:e}:void 0,children:(0,U.jsx)(qh,{src:Bh,alt:Vh})})}var Yh=``+new URL(`no-ai-agents-avatars-zC69wW3u.png`,import.meta.url).href,Xh=(0,j.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{preserveAspectRatio:`none`,overflow:`visible`,style:{display:`block`},width:130,height:111,viewBox:`0 0 130 111`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsxs)(`g`,{id:`Frame`,clipPath:`url(#clip0_0_4)`,children:[(0,U.jsx)(`path`,{id:`Vector`,d:`M66.5625 111C97.1107 111 121.875 86.1518 121.875 55.5C121.875 24.8482 97.1107 0 66.5625 0C36.0142 0 11.25 24.8482 11.25 55.5C11.25 86.1518 36.0142 111 66.5625 111Z`,fill:`#F7F7F7`}),(0,U.jsx)(`g`,{id:`Group`,filter:`url(#filter0_d_0_4)`,children:(0,U.jsx)(`path`,{id:`Vector_2`,d:`M5 45.1525C5 39.6109 9.47712 35.1186 15 35.1186H83.75C89.2731 35.1186 93.75 39.6109 93.75 45.1525V84.0339C93.75 89.5757 89.2731 94.0678 83.75 94.0678H15C9.47712 94.0678 5 89.5757 5 84.0339V45.1525Z`,fill:`white`})}),(0,U.jsx)(`path`,{id:`Vector_3`,d:`M59.6875 46.4068H15.3125C13.7592 46.4068 12.5 47.6702 12.5 49.2288C12.5 50.7874 13.7592 52.0508 15.3125 52.0508H59.6875C61.2408 52.0508 62.5 50.7874 62.5 49.2288C62.5 47.6702 61.2408 46.4068 59.6875 46.4068Z`,fill:`#EAE9E8`}),(0,U.jsx)(`path`,{id:`Vector_4`,d:`M37.8125 55.8136H15.3125C13.7592 55.8136 12.5 57.077 12.5 58.6356C12.5 60.1942 13.7592 61.4576 15.3125 61.4576H37.8125C39.3658 61.4576 40.625 60.1942 40.625 58.6356C40.625 57.077 39.3658 55.8136 37.8125 55.8136Z`,fill:`#EAE9E8`}),(0,U.jsx)(`path`,{id:`Vector_5`,d:`M23.4376 84.661C23.7252 84.661 23.9581 84.4271 23.9582 84.1386V81.5254C23.9582 81.237 23.7252 81.003 23.4376 81.003C23.1499 81.003 22.917 81.237 22.917 81.5254V82.8769L20.3755 80.327C19.7653 79.7149 18.7761 79.7149 18.166 80.327L17.5556 80.9391C17.3523 81.1435 17.0229 81.1435 16.8196 80.9391L14.4306 78.5429C14.2273 78.339 13.8979 78.339 13.6946 78.5429C13.4912 78.7473 13.4912 79.0778 13.6946 79.2822L16.0829 81.6784C16.6931 82.2905 17.6822 82.2905 18.2924 81.6784L18.9027 81.0664C19.1061 80.8619 19.4361 80.8619 19.6394 81.0664L22.1803 83.6156H20.8332C20.5457 83.6156 20.3126 83.8502 20.3126 84.1386C20.3127 84.4271 20.5457 84.661 20.8332 84.661H23.4376Z`,fill:`#C63F46`}),(0,U.jsx)(`path`,{id:`Vector_6`,d:`M52.1875 78.7034H32.8125C31.2592 78.7034 30 79.9669 30 81.5254C30 83.084 31.2592 84.3475 32.8125 84.3475H52.1875C53.7408 84.3475 55 83.084 55 81.5254C55 79.9669 53.7408 78.7034 52.1875 78.7034Z`,fill:`#D46F74`}),(0,U.jsx)(`path`,{id:`Vector_7`,d:`M12.5 68.0424H86.25`,stroke:`#EAE9E8`}),(0,U.jsxs)(`g`,{id:`Group_2`,filter:`url(#filter1_d_0_4)`,children:[(0,U.jsx)(`path`,{id:`Vector_8`,d:`M36.25 21.9492C36.25 16.4076 40.7271 11.9153 46.25 11.9153H115C120.523 11.9153 125 16.4076 125 21.9492V60.8305C125 66.3724 120.523 70.8644 115 70.8644H46.25C40.7271 70.8644 36.25 66.3724 36.25 60.8305V21.9492Z`,fill:`white`}),(0,U.jsx)(`path`,{id:`Vector_9`,d:`M46.25 12.2288H115C120.35 12.2288 124.688 16.5808 124.688 21.9492V60.8305C124.688 66.1986 120.35 70.5508 115 70.5508H46.25C40.8997 70.5508 36.5625 66.1986 36.5625 60.8305V21.9492C36.5625 16.5808 40.8997 12.2288 46.25 12.2288Z`,stroke:`#DCDCDA`})]}),(0,U.jsx)(`path`,{id:`Vector_10`,d:`M90.9375 23.2034H46.5625C45.0092 23.2034 43.75 24.4669 43.75 26.0254C43.75 27.584 45.0092 28.8475 46.5625 28.8475H90.9375C92.4908 28.8475 93.75 27.584 93.75 26.0254C93.75 24.4669 92.4908 23.2034 90.9375 23.2034Z`,fill:`#EAE9E8`}),(0,U.jsx)(`path`,{id:`Vector_11`,d:`M69.0625 32.6102H46.5625C45.0092 32.6102 43.75 33.8736 43.75 35.4322C43.75 36.9908 45.0092 38.2542 46.5625 38.2542H69.0625C70.6158 38.2542 71.875 36.9908 71.875 35.4322C71.875 33.8736 70.6158 32.6102 69.0625 32.6102Z`,fill:`#EAE9E8`}),(0,U.jsx)(`path`,{id:`Vector_12`,d:`M54.6876 55.1864C54.9752 55.1864 55.2081 55.4203 55.2082 55.7088V58.322C55.2082 58.6106 54.9752 58.8444 54.6876 58.8444C54.3999 58.8444 54.167 58.6106 54.167 58.322V56.9704L51.6255 59.5205C51.0153 60.1325 50.0261 60.1326 49.416 59.5205L48.8056 58.9081C48.6023 58.7041 48.2729 58.7041 48.0696 58.9081L45.6806 61.3045C45.4773 61.5085 45.1479 61.5085 44.9446 61.3045C44.7412 61.1004 44.7412 60.7694 44.9446 60.5653L47.3329 58.169C47.9431 57.5568 48.9322 57.5568 49.5424 58.169L50.1527 58.7813C50.3561 58.9853 50.6861 58.9853 50.8894 58.7813L53.4303 56.2318H52.0832C51.7957 56.2317 51.5626 55.9974 51.5626 55.7088C51.5627 55.4204 51.7957 55.1866 52.0832 55.1864H54.6876Z`,fill:`#4B7D04`}),(0,U.jsx)(`path`,{id:`Vector_13`,d:`M83.4375 55.5H64.0625C62.5092 55.5 61.25 56.7635 61.25 58.322C61.25 59.8806 62.5092 61.1441 64.0625 61.1441H83.4375C84.9908 61.1441 86.25 59.8806 86.25 58.322C86.25 56.7635 84.9908 55.5 83.4375 55.5Z`,fill:`#6DAB2C`}),(0,U.jsx)(`path`,{id:`Vector_14`,d:`M43.75 44.839H117.5`,stroke:`#EAE9E8`})]}),(0,U.jsxs)(`defs`,{children:[(0,U.jsxs)(`filter`,{id:`filter0_d_0_4`,x:-3,y:31.1186,width:104.75,height:74.9492,filterUnits:`userSpaceOnUse`,colorInterpolationFilters:`sRGB`,children:[(0,U.jsx)(`feFlood`,{floodOpacity:0,result:`BackgroundImageFix`}),(0,U.jsx)(`feColorMatrix`,{in:`SourceAlpha`,type:`matrix`,values:`0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,result:`hardAlpha`}),(0,U.jsx)(`feOffset`,{dy:4}),(0,U.jsx)(`feGaussianBlur`,{stdDeviation:4}),(0,U.jsx)(`feColorMatrix`,{type:`matrix`,values:`0 0 0 0 0.0482422 0 0 0 0 0.0489258 0 0 0 0 0.0494141 0 0 0 0.16 0`}),(0,U.jsx)(`feBlend`,{mode:`normal`,in2:`BackgroundImageFix`,result:`effect1_dropShadow_0_4`}),(0,U.jsx)(`feBlend`,{mode:`normal`,in:`SourceGraphic`,in2:`effect1_dropShadow_0_4`,result:`shape`})]}),(0,U.jsxs)(`filter`,{id:`filter1_d_0_4`,x:28.0625,y:7.72881,width:105.125,height:75.322,filterUnits:`userSpaceOnUse`,colorInterpolationFilters:`sRGB`,children:[(0,U.jsx)(`feFlood`,{floodOpacity:0,result:`BackgroundImageFix`}),(0,U.jsx)(`feColorMatrix`,{in:`SourceAlpha`,type:`matrix`,values:`0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,result:`hardAlpha`}),(0,U.jsx)(`feOffset`,{dy:4}),(0,U.jsx)(`feGaussianBlur`,{stdDeviation:4}),(0,U.jsx)(`feColorMatrix`,{type:`matrix`,values:`0 0 0 0 0.0482422 0 0 0 0 0.0489258 0 0 0 0 0.0494141 0 0 0 0.16 0`}),(0,U.jsx)(`feBlend`,{mode:`normal`,in2:`BackgroundImageFix`,result:`effect1_dropShadow_0_4`}),(0,U.jsx)(`feBlend`,{mode:`normal`,in:`SourceGraphic`,in2:`effect1_dropShadow_0_4`,result:`shape`})]}),(0,U.jsx)(`clipPath`,{id:`clip0_0_4`,children:(0,U.jsx)(`rect`,{width:130,height:111,fill:`white`})})]})]})),Q=Wn,$={titleFg:`#646864`,descFg:`#68737d`,subtleFg:`#646864`,cardBorder:`#eae9e8`,panelBorder:`#dcdcda`,iconBg:`#f7f7f7`,linkFg:`#406cc4`,royalBg:`#f4f5fc`,rightBorder:`#e9ebed`,lemonBg:`#ffea97`,lemonFg:`#3f2e00`,emphasis:`#2f3130`,defaultFg:`#2f3941`,previewFill:`rgba(76, 103, 211, 0.5)`},Zh=`linear-gradient(to right, #f4f5fc 0%, rgba(244, 245, 252, 0.65) 45%, rgba(244, 245, 252, 0.35) 72%, rgba(255, 255, 255, 0.92) 90%, #ffffff 100%)`,Qh=`linear-gradient(-33.23deg, rgba(255, 255, 255, 0.2) 45.474%, rgba(230, 250, 171, 0.2) 69.96%), #fff`,$h=P.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${Q.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`,eg=P.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`,tg=P.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 0;

  @media (min-width: 769px) {
    min-width: 360px;
  }
`,ng=P.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,rg=P.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 8px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,ig=P.div`
  height: 100%;
  width: 0;
  background: #4b7d04;
  border-radius: 8px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ag=P.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`,og=Bn`
  from {
    background-position: -200% 0;
  }
  to {
    background-position: 200% 0;
  }
`,sg=P.div`
  width: ${({$w:e})=>e||`100%`};
  height: ${({$h:e})=>e||16}px;
  border-radius: ${({$r:e})=>e??6}px;
  background: linear-gradient(
    90deg,
    rgba(100, 104, 100, 0.08) 25%,
    rgba(100, 104, 100, 0.16) 37%,
    rgba(100, 104, 100, 0.08) 63%
  );
  background-size: 200% 100%;
  animation: ${og} 1.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,cg=P.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`,lg=P.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  min-width: 0;
`,ug=P.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,dg=P.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  border: 1px solid ${$.cardBorder};
  border-radius: 16px;
  background: ${Q.white};
`,fg=P.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  min-width: 0;
`;function pg(){return(0,U.jsxs)($h,{"aria-busy":`true`,"aria-label":`Loading launchpad`,children:[(0,U.jsxs)(cg,{children:[(0,U.jsxs)(lg,{children:[(0,U.jsx)(sg,{$w:`80px`,$h:14}),(0,U.jsx)(sg,{$w:`340px`,$h:26,$r:8}),(0,U.jsx)(sg,{$w:`220px`,$h:16})]}),(0,U.jsxs)(ug,{children:[(0,U.jsx)(sg,{$w:`120px`,$h:16}),(0,U.jsx)(sg,{$w:`300px`,$h:12,$r:8})]})]}),(0,U.jsx)(ag,{children:[0,1,2,3,4].map(e=>(0,U.jsxs)(dg,{children:[(0,U.jsx)(sg,{$w:`40px`,$h:40,$r:8,style:{flexShrink:0}}),(0,U.jsxs)(fg,{children:[(0,U.jsx)(sg,{$w:`${60-e*6}%`,$h:16}),(0,U.jsx)(sg,{$w:`${85-e*4}%`,$h:14})]}),(0,U.jsx)(sg,{$w:`88px`,$h:20,$r:99,style:{flexShrink:0}})]},e))})]})}var mg=1800,hg=110,gg=`cubic-bezier(0.16, 1, 0.3, 1)`,_g=Bn`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,vg=P.section`
  animation: ${_g} 0.55s ${gg} both;
  animation-delay: ${({$index:e=0})=>e*hg}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,yg=P.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 28px;
`,bg=P.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`,xg=P.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,Sg=P(Ul)`
  width: 18px;
  height: 18px;
  color: #8158b3;
  flex-shrink: 0;
`,Cg=P.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,wg=P.button`
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: ${Q.grey[100]};
  color: ${Q.grey[800]};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${Q.grey[200]};
  }
`,Tg=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 16px;
`,Eg=P.div`
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 28px 40px;
  border: 1px solid ${$.cardBorder};
  border-radius: 16px;
  background: ${Q.white};
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    padding: 24px;
  }
`,Dg=P.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,Og=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,kg=P.div`
  display: flex;
  gap: 4px;
  border-bottom: 1px solid ${$.panelBorder};
  margin-bottom: 20px;
`,Ag=P.button`
  position: relative;
  padding: 8px 12px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: ${({$active:e})=>e?$.defaultFg:Q.grey[600]};
  cursor: pointer;
  border-bottom: 2px solid
    ${({$active:e})=>e?$.linkFg:`transparent`};
  margin-bottom: -1px;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${$.defaultFg};
  }
`,jg=P.div`
  border: 1px solid ${$.cardBorder};
  border-radius: 16px;
  background: ${Q.white};
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);
`,Mg=P.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px 24px;

  & + & {
    border-top: 1px solid ${$.cardBorder};
  }

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`,Ng=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
`,Pg=P.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`,Fg=P.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 40px 24px;
  border: 1px solid ${$.cardBorder};
  border-radius: 16px;
  background: ${$.royalBg};
  text-align: center;
`,Ig=P.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 12px;
  }
`,Lg=P(Sl)`
  && {
    color: ${$.linkFg};
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    text-decoration: none;

    &:hover {
      color: #2f4f8f;
      text-decoration: underline;
    }
  }
`,Rg=[`Routing tickets to specific agents`,`Reduce repeat tickets with AI`,`Collaborate with side conversations`],zg=[`Basics`,`More AI`,`Recommendations`],Bg=[{id:`test-ai-agent`,title:`Test AI agent`,description:`Empower your team with AI-driven tools that help deliver fast, accurate, and personal service to customers.`,action:`Ask AI agent a question`},{id:`expand-knowledge`,title:`Expand knowledge`,description:`Empower your team with AI-driven tools that help deliver fast, accurate, and personal service to customers.`,action:`Add source`},{id:`get-more-tickets`,title:`Get more tickets`,description:`Empower your team with AI-driven tools that help deliver fast, accurate, and personal service to customers.`,action:`Manage channels`},{id:`business-rules`,title:`Business rules`,description:`Empower your team with AI-driven tools that help deliver fast, accurate, and personal service to customers.`,action:`Start`,tag:`Needs review`}];function Vg(){let[e,t]=(0,j.useState)(!1);return(0,j.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),mg);return()=>window.clearTimeout(e)},[]),e?(0,U.jsx)(Hg,{}):(0,U.jsx)(pg,{})}function Hg(){let[e,t]=(0,j.useState)(zg[0]);return(0,U.jsxs)($h,{"aria-label":`Launchpad`,children:[(0,U.jsx)(vg,{$index:0,children:(0,U.jsxs)(yg,{children:[(0,U.jsx)(Wa,{style:{margin:0,color:Q.grey[600]},children:`Launchpad`}),(0,U.jsx)(qa,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`},children:`Get to know Zendesk`})]})}),(0,U.jsxs)(bg,{children:[(0,U.jsxs)(vg,{$index:1,children:[(0,U.jsxs)(xg,{children:[(0,U.jsx)(Ga,{isBold:!0,style:{margin:0,color:$.defaultFg},children:`Get help from admin copilot`}),(0,U.jsx)(Sg,{"aria-hidden":`true`})]}),(0,U.jsx)(Cg,{children:Rg.map(e=>(0,U.jsx)(wg,{type:`button`,children:e},e))})]}),(0,U.jsxs)(vg,{$index:2,children:[(0,U.jsx)(Tg,{children:(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,fontWeight:600,color:$.defaultFg},children:`Team performance`})}),(0,U.jsxs)(Eg,{children:[(0,U.jsx)(Dg,{children:(0,U.jsx)(Xh,{"aria-hidden":`true`})}),(0,U.jsxs)(Og,{children:[(0,U.jsx)(Ga,{isBold:!0,style:{margin:0,color:$.defaultFg},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,U.jsx)(Ga,{style:{margin:0,color:$.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]}),(0,U.jsxs)(vg,{$index:3,children:[(0,U.jsxs)(Tg,{children:[(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,fontWeight:600,color:$.defaultFg},children:`Keep exploring`}),(0,U.jsx)(Wa,{style:{margin:0,color:Q.grey[600]},children:`Get the most out of your Suite Professional plan`})]}),(0,U.jsx)(kg,{role:`tablist`,children:zg.map(n=>(0,U.jsx)(Ag,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),(0,U.jsx)(jg,{children:Bg.map(e=>(0,U.jsxs)(Mg,{children:[(0,U.jsxs)(Ng,{children:[(0,U.jsxs)(Pg,{children:[(0,U.jsx)(Ga,{isBold:!0,style:{margin:0,color:$.defaultFg},children:e.title}),e.tag&&(0,U.jsx)(o_,{size:`small`,children:e.tag})]}),(0,U.jsx)(Ga,{style:{margin:0,color:$.descFg},children:e.description})]}),(0,U.jsx)(Y_,{type:`button`,children:e.action})]},e.id))})]}),(0,U.jsx)(vg,{$index:4,children:(0,U.jsxs)(Fg,{children:[(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,fontWeight:600,color:$.defaultFg},children:`If you like what you see, you can choose a plan now`}),(0,U.jsxs)(Ig,{children:[(0,U.jsx)(Lg,{href:`#`,onClick:e=>e.preventDefault(),children:`Find out more`}),(0,U.jsx)(d_,{type:`button`,children:`Compare plans`})]})]})})]})]})}var Ug=Bn`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Wg=Bn`
  from {
    opacity: 0.35;
    transform: scale(0.97);
  }
  60% {
    transform: scale(1.01);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Gg=620,Kg=`cubic-bezier(0.16, 1, 0.3, 1)`,qg=Bn`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,Jg=P.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  pointer-events: none;
`,Yg=P.div`
  position: absolute;
  inset: 0;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: ${qg} ${Gg}ms ${Kg} both;
`,Xg=P.div`
  position: fixed;
  will-change: transform;
  transform-origin: top left;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 16px 12px rgba(10, 13, 14, 0.16);
`;function Zg({source:e,target:t,onDone:n,children:r}){let i=(0,j.useRef)(null);return(0,j.useLayoutEffect)(()=>{let r=i.current;if(!r)return;let a=e.left-t.left,o=e.top-t.top,s=e.width/t.width,c=e.height/t.height;r.style.transform=`translate(${a}px, ${o}px) scale(${s}, ${c})`,r.offsetWidth,r.style.transition=`transform ${Gg}ms ${Kg}`,r.style.transform=`translate(0px, 0px) scale(1, 1)`;let l=!1,u=0,d=()=>{l||(l=!0,r.removeEventListener(`transitionend`,f),window.clearTimeout(u),n())},f=e=>{e.target===r&&e.propertyName===`transform`&&d()};return r.addEventListener(`transitionend`,f),u=window.setTimeout(d,770),()=>{r.removeEventListener(`transitionend`,f),window.clearTimeout(u)}},[e,t,n]),(0,Id.createPortal)((0,U.jsxs)(Jg,{"aria-hidden":`true`,children:[(0,U.jsx)(Yg,{}),(0,U.jsx)(Xg,{ref:i,style:{top:`${t.top}px`,left:`${t.left}px`,width:`${t.width}px`,height:`${t.height}px`},children:r??(0,U.jsx)(yv,{})})]}),document.body)}var Qg=P.div`
  position: relative;
  isolation: isolate;
  border: 1px solid ${({$borderColor:e})=>e||$.cardBorder};
  border-radius: 16px;
  background: ${({$background:e})=>e};
  overflow: hidden;
  box-shadow: ${({$elevated:e})=>e?`0 16px 12px rgba(10, 13, 14, 0.16)`:`0 1px 3px rgba(10, 13, 14, 0.08)`};
  transition: box-shadow 0.25s ease, border-color 0.25s ease;

  ${({$elevated:e,$noEntrance:t})=>e&&!t&&N`
      animation: ${Ug} 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
    `}

  ${({$enter:e,$noEntrance:t})=>e&&!t&&N`
      animation: ${Wg} 0.32s cubic-bezier(0.34, 1.4, 0.64, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,$g=P.button`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  width: 100%;
  padding: 20px 28px;
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: left;

  @media (max-width: 480px) {
    padding: 16px 20px;
  }
`,e_=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,t_=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,n_=P.span`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${Q.grey[600]};
  flex-shrink: 0;
  margin-top: 2px;
`,r_=P(Rl)`
  && {
    background-color: #2f3130;
    color: ${Q.white};
    border: none;
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`,i_=P(Rl)`
  && {
    background-color: #8d59b1;
    color: ${Q.white};
    border: none;
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`,a_=P(Rl)`
  && {
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`,o_=P(Rl)`
  && {
    background-color: ${$.lemonBg};
    color: ${$.lemonFg};
    border: none;
    align-self: center;
    width: fit-content;
    border-radius: 99px;
    font-size: 10px;
    min-height: 16px;
    padding: 0 6px;
  }
`,s_=P(Sl)`
  && {
    color: ${$.linkFg};
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    text-decoration: none;
    flex-shrink: 0;

    &:hover {
      color: #2f4f8f;
      text-decoration: underline;
    }
  }
`,c_=P.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  width: 100%;
  gap: 8px 12px;
`,l_=P(Sl)`
  && {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: ${$.linkFg};
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    text-decoration: none;
    flex-shrink: 0;

    &:hover {
      color: #2f4f8f;
      text-decoration: underline;
    }
  }
`,u_=P.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;
`,d_=P(u_)`
  background-color: ${$.emphasis};
  color: ${Q.white};

  &:hover {
    background-color: #1f2120;
  }
`,f_=P(u_)`
  background-color: transparent;
  color: ${$.emphasis};

  &:hover {
    background-color: rgba(47, 49, 48, 0.08);
  }
`,p_=P(u_)`
  background-color: transparent;
  color: ${$.emphasis};
  border: 1px solid #999b97;

  &:hover {
    background-color: rgba(47, 49, 48, 0.08);
  }
`,m_=P.div`
  display: flex;
  align-items: stretch;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,h_=P.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding-right: 40px;
`,g_=P.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  padding-bottom: 32px;
`,__=P.button`
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${Q.grey[700]};
  cursor: pointer;
  z-index: 1;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }
`,v_=P.div`
  flex: 1;
  min-width: 0;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: ${({$background:e})=>e||`transparent`};

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`,y_=P.div`
  flex: 0 0 42%;
  min-width: 0;
  align-self: stretch;
  background: ${({$background:e})=>e||`transparent`};
  border-left: ${({$plain:e})=>e?`none`:`1px solid ${$.rightBorder}`};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 39px 74px;

  @media (max-width: 1024px) {
    flex: 1 1 auto;
    width: 100%;
    border-left: none;
    border-top: ${({$plain:e})=>e?`none`:`1px solid ${$.rightBorder}`};
    padding: 32px 24px;
  }

  /* On phones the right pane holds only a decorative preview placeholder; hide
     it so cards stay compact and there's no tall empty color block. */
  @media (max-width: 640px) {
    display: none;
  }
`,b_=P.div`
  width: 100%;
  height: ${({$height:e})=>e||254}px;
  border-radius: 16px;
  background: ${$.previewFill};
`,x_=P.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  padding-bottom: 32px;
`,S_=Ln`
  @property --angle {
    syntax: '<angle>';
    initial-value: 0deg;
    inherits: false;
  }
`,C_=Bn`
  to {
    --angle: 360deg;
  }
`,w_=P.div`
  position: relative;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  border-radius: 16px;
  background: ${Q.white};
  padding: 17px 13px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  border: ${({$animated:e})=>e?`none`:`1px solid ${$.cardBorder}`};

  ${({$animated:e})=>e&&N`
      /* Linear-gradient border ring (purple/400 → red/300) that rotates 3 times, then stops. */
      &::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: 1.5px;
        background: linear-gradient(var(--angle, 0deg), ${Q.purple[400]}, ${Q.red[300]});
        -webkit-mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        mask-composite: exclude;
        animation: ${C_} 2.5s linear 3 forwards;
        pointer-events: none;
      }

      @media (prefers-reduced-motion: reduce) {
        &::before {
          animation: none;
        }
      }
    `}
`,T_=P.div`
  display: flex;
  gap: 8px;
  align-items: baseline;
  flex-wrap: wrap;
  padding-right: 28px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3130;

  strong {
    font-weight: 600;
  }

  span {
    font-weight: 400;
  }
`,E_=P.span`
  position: absolute;
  top: 15px;
  right: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({$color:e})=>e||`#8d59b1`};
`,D_=P.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
`,O_=P.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: #2f3130;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.15s ease;

  /* Cursor-following radial glow, revealed on hover. Graceful defaults
     (center of pill) mean it still works before JS sets --glow-x/--glow-y. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      120px circle at var(--glow-x, 50%) var(--glow-y, 50%),
      rgba(141, 89, 177, 0.35),
      rgba(169, 192, 240, 0.18) 45%,
      rgba(141, 89, 177, 0) 70%
    );
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  &:hover {
    background: rgba(100, 104, 100, 0.14);
  }

  &:hover::before {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before {
      transition: none;
    }
  }
`;function k_({children:e,...t}){return(0,U.jsx)(O_,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...t,children:e})}var A_=P.div`
  width: 100%;
  height: 82px;
  border-radius: 16px;
  background: ${$.previewFill};
`,j_=P.div`
  width: 100%;
  box-sizing: border-box;
  border: 1px solid ${$.panelBorder};
  border-radius: 16px;
  padding: 17px;
  background: ${Q.white};
`,M_=P.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 0;
`,N_=P.div`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${$.iconBg};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${Q.grey[700]};
`,P_=P.div`
  flex: 1;
  min-width: 0;
`,F_=P.div`
  display: flex;
  align-items: center;
  gap: 4px;
`,I_=P.hr`
  border: none;
  border-top: 1px solid ${$.cardBorder};
  margin: 12px 0;
  width: 100%;
`,L_=P.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;

    button {
      width: auto;
    }
  }
`,R_=P.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  padding-bottom: 32px;
`,z_=P.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`,B_=P.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
  padding: 16px;
  border: 1px solid ${$.panelBorder};
  border-radius: 16px;
  background: ${Q.white};
`,V_=P.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  min-height: 70px;
  padding: 12px 17px;
  border: 1px solid ${$.panelBorder};
  border-radius: 16px;
  background: ${Q.white};
`,H_=P.img`
  display: block;
  flex-shrink: 0;
  height: 28px;
  width: auto;
`,U_=P.span`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.304px;
  color: ${$.subtleFg};
`,W_=P.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
`,G_=P.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
`,K_=P.span`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.304px;
  color: ${({$muted:e})=>e?$.subtleFg:`#000`};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,q_=P.span`
  font-size: 12px;
  line-height: 16px;
  color: ${$.subtleFg};
`,J_=P.button`
  flex-shrink: 0;
  border: none;
  background: transparent;
  padding: 8px;
  color: ${$.linkFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  border-radius: 99px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,Y_=P.button`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid #999b97;
  border-radius: 99px;
  background: transparent;
  color: ${$.emphasis};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }
`,X_=P.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 70px;
  padding: 25px 17px;
  box-sizing: border-box;
  border: 1px solid ${$.panelBorder};
  border-radius: 16px;
  background: ${Q.white};
`,Z_=P.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
`,Q_=P.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 100px;
  border: 1px solid ${Q.white};
  background: ${({$bg:e})=>e};
  color: ${({$fg:e})=>e};

  &:not(:last-child) {
    margin-right: -7px;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,$_=P.span`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.304px;
  color: ${$.subtleFg};
`,ev=[{id:`crawler-1`,title:`AI agent crawler`,subtitle:`Crawler · 3 pages`,action:`Review`,icon:Vl,tag:{label:`Needs review`,hue:`yellow`}},{id:`help-center`,title:`Joe's Coffee Help Center`,subtitle:`1 published · 5 drafts`,action:`Review`,icon:Hl,tag:{label:`Needs review`,hue:`yellow`}}];function tv({status:e}){return e===`done`?(0,U.jsx)(r_,{size:`small`,children:`Done`}):e===`next`?(0,U.jsx)(i_,{size:`small`,children:`In progress`}):(0,U.jsx)(a_,{hue:`grey`,size:`small`,children:`Not started`})}function nv(e,t){return e?{$background:Qh,$borderColor:$.cardBorder}:{$background:Zh,...t?{$borderColor:t}:{}}}function rv(e){return{$plain:!0,$background:`transparent`}}function iv({done:e,setDone:t}){return(0,U.jsx)(f_,{type:`button`,onClick:()=>t(!e),children:e?`Mark as not done`:`Mark as done`})}function av({status:e,title:t,description:n,expanded:r,onToggle:i,tag:a,animateIn:o}){let s=e===`done`;return(0,U.jsx)(Qg,{$borderColor:s?`#c6e8a1`:$.cardBorder,$enter:o,$background:s?`linear-gradient(167deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(230, 250, 171, 0.2) 92.027%), #fff`:Q.white,children:(0,U.jsxs)($g,{type:`button`,onClick:i,"aria-expanded":r,children:[(0,U.jsxs)(e_,{children:[a||(0,U.jsx)(tv,{status:e}),(0,U.jsxs)(t_,{children:[(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,color:$.titleFg},children:t}),(0,U.jsx)(Wa,{style:{margin:0,color:$.descFg},children:n})]})]}),(0,U.jsx)(n_,{children:r?(0,U.jsx)(Bl,{}):(0,U.jsx)(zl,{})})]})})}var ov={"crawler-1":`crawler`,"help-center":`articles`};function sv(e){if(!e)return null;let t=[`${e.published} published`];return e.deleted>0&&t.push(`${e.deleted} removed`),t.join(` · `)}function cv({expanded:e,onToggle:t,done:n,setDone:r}){let[i,a]=(0,j.useState)(null),[o,s]=(0,j.useState)({}),[c,l]=(0,j.useState)({}),u=e=>{let t=ov[e.id];t&&a(t)},d=(e,t)=>{let i={...o,[e]:!0};s(i),t&&l(n=>({...n,[e]:t})),ev.every(e=>!e.tag||i[e.id])&&!n&&r(!0)};return e?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(Qg,{$elevated:!0,...nv(n),children:[(0,U.jsx)(__,{type:`button`,onClick:t,"aria-expanded":!0,"aria-label":`Collapse`,children:(0,U.jsx)(Bl,{})}),(0,U.jsxs)(m_,{children:[(0,U.jsxs)(v_,{children:[(0,U.jsxs)(h_,{children:[(0,U.jsx)(tv,{status:n?`done`:`not-started`}),(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:`Keep answers consistent`}),(0,U.jsx)(Wa,{style:{margin:0,color:$.descFg},children:`Your content powers answers across AI, agents, and self-service.`})]}),(0,U.jsxs)(g_,{children:[(0,U.jsx)(Ga,{isBold:!0,style:{margin:0,color:Q.grey[900]},children:`Your knowledge`}),(0,U.jsx)(j_,{children:ev.map((e,t)=>{let n=e.icon;return(0,U.jsxs)(`div`,{children:[t>0&&(0,U.jsx)(I_,{}),(0,U.jsxs)(M_,{children:[(0,U.jsx)(N_,{children:(0,U.jsx)(n,{})}),(0,U.jsxs)(P_,{children:[(0,U.jsxs)(F_,{children:[(0,U.jsx)(Ga,{style:{margin:0,color:Q.grey[900]},children:e.title}),e.tag&&!o[e.id]&&(0,U.jsx)(o_,{size:`small`,children:e.tag.label})]}),(0,U.jsx)(Wa,{style:{margin:0,color:$.subtleFg},children:c[e.id]||e.subtitle})]}),(0,U.jsx)(s_,{href:`#`,onClick:t=>{t.preventDefault(),u(e)},children:e.action})]})]},e.id)})})]}),(0,U.jsxs)(L_,{children:[(0,U.jsx)(d_,{type:`button`,onClick:()=>a(`add`),children:`Add knowledge`}),(0,U.jsx)(iv,{done:n,setDone:r})]})]}),(0,U.jsx)(y_,{...rv(n),children:(0,U.jsx)(b_,{"aria-label":`Knowledge preview placeholder`})})]})]}),i===`crawler`&&(0,U.jsx)(vf,{onClose:()=>a(null),onComplete:()=>d(`crawler-1`)}),i===`articles`&&(0,U.jsx)(sp,{onClose:()=>a(null),onResolved:e=>d(`help-center`,sv(e))}),i===`add`&&(0,U.jsx)(sm,{onClose:()=>a(null)})]}):(0,U.jsx)(av,{status:n?`done`:`not-started`,title:`Keep answers consistent`,description:`Your content powers answers across AI, agents, and self-service.`,expanded:!1,onToggle:t,animateIn:n})}var lv={title:`Give everyone a copilot`,description:`Your team's got a copilot in their corner.`};function uv({expanded:e,onToggle:t,done:n,setDone:r}){return e?(0,U.jsxs)(Qg,{$elevated:!0,...nv(n),children:[(0,U.jsx)(__,{type:`button`,onClick:t,"aria-expanded":!0,"aria-label":`Collapse`,children:(0,U.jsx)(Bl,{})}),(0,U.jsxs)(m_,{children:[(0,U.jsxs)(v_,{children:[(0,U.jsxs)(h_,{children:[(0,U.jsx)(tv,{status:n?`done`:`not-started`}),(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:lv.title}),(0,U.jsx)(Wa,{style:{margin:0,color:$.defaultFg},children:lv.description})]}),(0,U.jsxs)(x_,{children:[(0,U.jsxs)(w_,{$animated:!0,children:[(0,U.jsx)(E_,{$color:`#8d59b1`,children:(0,U.jsx)(Ul,{})}),(0,U.jsxs)(T_,{children:[(0,U.jsx)(`strong`,{children:`Admin Copilot`}),(0,U.jsx)(`span`,{children:`For admins like you`})]}),(0,U.jsxs)(D_,{children:[(0,U.jsx)(k_,{children:`What can copilot do?`}),(0,U.jsx)(k_,{children:`Review my setup`}),(0,U.jsx)(k_,{children:`Help me optimize`})]})]}),(0,U.jsxs)(w_,{children:[(0,U.jsx)(E_,{$color:`#5568c9`,children:(0,U.jsx)(Wl,{})}),(0,U.jsxs)(T_,{children:[(0,U.jsx)(`strong`,{children:`Agent copilot`}),(0,U.jsx)(`span`,{children:`For solving tickets`})]}),(0,U.jsx)(A_,{"aria-label":`Agent copilot preview placeholder`})]})]}),(0,U.jsxs)(L_,{style:{gap:24},children:[(0,U.jsx)(d_,{type:`button`,children:`See agent copilot in action`}),(0,U.jsx)(iv,{done:n,setDone:r})]})]}),(0,U.jsx)(y_,{...rv(n),children:(0,U.jsx)(b_,{$height:245,"aria-label":`Copilot preview placeholder`})})]})]}):(0,U.jsx)(av,{status:n?`done`:`not-started`,title:lv.title,description:lv.description,expanded:!1,onToggle:t,animateIn:n})}var dv={title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`};function fv({expanded:e,onToggle:t,done:n,setDone:r}){return e?(0,U.jsxs)(Qg,{$elevated:!0,...nv(n,`#c6aed7`),children:[(0,U.jsx)(__,{type:`button`,onClick:t,"aria-expanded":!0,"aria-label":`Collapse`,children:(0,U.jsx)(Bl,{})}),(0,U.jsxs)(m_,{children:[(0,U.jsxs)(v_,{children:[(0,U.jsxs)(h_,{children:[(0,U.jsx)(tv,{status:n?`done`:`not-started`}),(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:dv.title}),(0,U.jsx)(Wa,{style:{margin:0,color:$.descFg},children:dv.description})]}),(0,U.jsxs)(R_,{children:[(0,U.jsxs)(z_,{children:[(0,U.jsx)(Ga,{isBold:!0,style:{margin:0,color:Q.grey[900]},children:`Send sample requests`}),(0,U.jsx)(B_,{children:(0,U.jsxs)(W_,{children:[(0,U.jsx)(N_,{children:(0,U.jsx)(Gl,{})}),(0,U.jsxs)(G_,{children:[(0,U.jsx)(K_,{children:`Zendesk System Email`}),(0,U.jsx)(q_,{children:`support@joecoffee.zendesk.com`})]}),(0,U.jsx)(J_,{type:`button`,children:`Share`})]})})]}),(0,U.jsxs)(z_,{children:[(0,U.jsx)(Ga,{isBold:!0,style:{margin:0,color:Q.grey[900]},children:`Bring real customers across channels`}),(0,U.jsxs)(B_,{children:[(0,U.jsxs)(W_,{children:[(0,U.jsx)(N_,{children:(0,U.jsx)(Kl,{})}),(0,U.jsx)(G_,{children:(0,U.jsx)(K_,{$muted:!0,children:`No external email yet`})}),(0,U.jsx)(Y_,{type:`button`,children:`Connect email`})]}),(0,U.jsxs)(W_,{children:[(0,U.jsx)(N_,{children:(0,U.jsx)(Gl,{})}),(0,U.jsxs)(G_,{children:[(0,U.jsx)(K_,{children:`Joe's Coffee Help Center`}),(0,U.jsx)(q_,{children:`joescoffee.zendesk.com/hc`})]}),(0,U.jsx)(J_,{type:`button`,children:`Share`})]})]})]})]}),(0,U.jsxs)(L_,{style:{gap:24},children:[(0,U.jsx)(d_,{type:`button`,children:`View all tickets`}),(0,U.jsx)(iv,{done:n,setDone:r})]})]}),(0,U.jsx)(y_,{...rv(n),children:(0,U.jsx)(b_,{$height:264,"aria-label":`Ticket preview placeholder`})})]})]}):(0,U.jsx)(av,{status:n?`done`:`not-started`,title:dv.title,description:dv.description,expanded:!1,onToggle:t,animateIn:n})}var pv={title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`};function mv({expanded:e,onToggle:t,done:n,setDone:r}){return e?(0,U.jsxs)(Qg,{$elevated:!0,...nv(n,`#c6aed7`),children:[(0,U.jsx)(__,{type:`button`,onClick:t,"aria-expanded":!0,"aria-label":`Collapse`,children:(0,U.jsx)(Bl,{})}),(0,U.jsxs)(m_,{children:[(0,U.jsxs)(v_,{children:[(0,U.jsxs)(h_,{children:[(0,U.jsx)(tv,{status:n?`done`:`not-started`}),(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:pv.title}),(0,U.jsx)(Wa,{style:{margin:0,color:$.descFg},children:pv.description})]}),(0,U.jsx)(R_,{children:(0,U.jsxs)(z_,{children:[(0,U.jsx)(Ga,{isBold:!0,style:{margin:0,color:Q.grey[900]},children:`Team members`}),(0,U.jsxs)(X_,{children:[(0,U.jsxs)(Z_,{children:[(0,U.jsx)(Q_,{$bg:`#e7e9f8`,$fg:`#5568c9`,children:(0,U.jsx)(ql,{})}),(0,U.jsx)(Q_,{$bg:`#eff9e6`,$fg:`#4b7d04`,children:(0,U.jsx)(ql,{})}),(0,U.jsx)(Q_,{$bg:`#faf6da`,$fg:`#8a6a00`,children:(0,U.jsx)(ql,{})})]}),(0,U.jsx)($_,{children:`No team members yet`})]})]})}),(0,U.jsxs)(L_,{style:{gap:24},children:[(0,U.jsx)(d_,{type:`button`,children:`Invite team`}),(0,U.jsx)(iv,{done:n,setDone:r})]})]}),(0,U.jsx)(y_,{...rv(n),children:(0,U.jsx)(b_,{$height:264,"aria-label":`Team preview placeholder`})})]})]}):(0,U.jsx)(av,{status:n?`done`:`not-started`,title:pv.title,description:pv.description,expanded:!1,onToggle:t,animateIn:n})}var hv={title:`Start with AI answering questions`,description:`Ask your AI agent a few questions and see how it handles them.`},gv=[{id:`messaging`,title:`via Chat`,channel:`Channel: Messaging`},{id:`email`,title:`via Email`,channel:`Channel: Email`}];function _v({expanded:e,onToggle:t,status:n=`next`}){let[r,i]=(0,j.useState)(!1);return e?n===`not-started`?(0,U.jsxs)(Qg,{$background:Zh,$borderColor:$.cardBorder,$elevated:!0,children:[(0,U.jsx)(__,{type:`button`,onClick:t,"aria-expanded":!0,"aria-label":`Collapse`,children:(0,U.jsx)(Bl,{})}),(0,U.jsxs)(m_,{children:[(0,U.jsxs)(v_,{children:[(0,U.jsxs)(h_,{children:[(0,U.jsx)(tv,{status:`not-started`}),(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,color:$.emphasis},children:hv.title}),(0,U.jsx)(Wa,{style:{margin:0,color:$.descFg},children:hv.description})]}),(0,U.jsx)(R_,{children:(0,U.jsxs)(z_,{children:[(0,U.jsx)(Ga,{isBold:!0,style:{margin:0,color:Q.grey[900]},children:`Where you can test your AI agent`}),(0,U.jsxs)(V_,{children:[(0,U.jsx)(H_,{src:Yh,alt:``}),(0,U.jsx)(U_,{children:`No AI agents yet`})]})]})}),(0,U.jsxs)(L_,{children:[(0,U.jsx)(d_,{type:`button`,children:`Create an AI agent`}),(0,U.jsx)(f_,{type:`button`,children:`Mark as not done`})]})]}),(0,U.jsx)(y_,{children:(0,U.jsx)(Jh,{height:254})})]})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(Qg,{$background:Zh,$borderColor:$.cardBorder,$elevated:!0,children:[(0,U.jsx)(__,{type:`button`,onClick:t,"aria-expanded":!0,"aria-label":`Collapse`,children:(0,U.jsx)(Bl,{})}),(0,U.jsxs)(m_,{children:[(0,U.jsxs)(v_,{children:[(0,U.jsxs)(h_,{children:[(0,U.jsx)(tv,{status:n}),(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,color:$.emphasis},children:hv.title}),(0,U.jsx)(Wa,{style:{margin:0,color:$.descFg},children:hv.description})]}),(0,U.jsx)(R_,{children:(0,U.jsxs)(z_,{children:[(0,U.jsx)(Ga,{isBold:!0,style:{margin:0,color:Q.grey[900]},children:`Where you can test your AI agent`}),(0,U.jsx)(B_,{children:gv.map((e,t)=>(0,U.jsxs)(`div`,{style:{width:`100%`},children:[t>0&&(0,U.jsx)(I_,{style:{margin:`0 0 12px`}}),(0,U.jsxs)(W_,{children:[(0,U.jsx)(N_,{children:(0,U.jsx)(Vl,{})}),(0,U.jsxs)(G_,{children:[(0,U.jsx)(K_,{children:e.title}),(0,U.jsx)(q_,{children:e.channel})]}),(0,U.jsx)(J_,{type:`button`,children:`Share`})]})]},e.id))})]})}),(0,U.jsx)(L_,{children:(0,U.jsx)(p_,{type:`button`,onClick:()=>i(!0),children:`Ask AI agent a question`})})]}),(0,U.jsx)(y_,{children:(0,U.jsx)(Jh,{height:254})})]})]}),r&&(0,U.jsx)(Ep,{onClose:()=>i(!1)})]}):(0,U.jsx)(av,{status:n,title:hv.title,description:hv.description,expanded:!1,onToggle:t})}var vv=[{id:`email`,primary:`AI agent`,channel:`Channel: Email`},{id:`messaging`,primary:`AI agent`,channel:`Channel: Messaging`}];function yv({expanded:e,onToggle:t}){let n=e!==void 0,[r,i]=(0,j.useState)(!0),a=n?e:r,[o,s]=(0,j.useState)(!1),c=n?t:()=>i(e=>!e);return a?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(Qg,{$background:Qh,$borderColor:$.cardBorder,$elevated:!0,$noEntrance:!0,children:[(0,U.jsx)(__,{type:`button`,onClick:c,"aria-expanded":!0,"aria-label":`Collapse`,children:(0,U.jsx)(Bl,{})}),(0,U.jsxs)(m_,{children:[(0,U.jsxs)(v_,{children:[(0,U.jsxs)(h_,{children:[(0,U.jsx)(tv,{status:`done`}),(0,U.jsx)(Ka,{tag:`h2`,style:{margin:0,color:$.emphasis},children:`Look at that, you have an AI agent!`}),(0,U.jsx)(Wa,{style:{margin:0,color:$.descFg},children:`Ask your AI agent a few questions and see how it handles them.`})]}),(0,U.jsx)(R_,{children:(0,U.jsxs)(z_,{children:[(0,U.jsxs)(c_,{children:[(0,U.jsx)(Ga,{isBold:!0,style:{margin:0,color:`#000`},children:`Your AI agents`}),(0,U.jsxs)(l_,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agents`,(0,U.jsx)(Jl,{style:{width:14,height:14}})]})]}),(0,U.jsx)(B_,{children:vv.map((e,t)=>(0,U.jsxs)(`div`,{style:{width:`100%`},children:[t>0&&(0,U.jsx)(I_,{style:{margin:`0 0 12px`}}),(0,U.jsxs)(W_,{children:[(0,U.jsx)(N_,{children:(0,U.jsx)(Vl,{})}),(0,U.jsxs)(G_,{children:[(0,U.jsx)(K_,{children:e.primary}),(0,U.jsx)(q_,{children:e.channel})]}),(0,U.jsx)(J_,{type:`button`,children:`Edit`})]})]},e.id))})]})}),(0,U.jsx)(L_,{children:(0,U.jsx)(p_,{type:`button`,onClick:()=>s(!0),children:`Ask AI agent a question`})})]}),(0,U.jsx)(y_,{$plain:!0,$background:`transparent`,children:(0,U.jsx)(Jh,{height:254})})]})]}),o&&(0,U.jsx)(Ep,{onClose:()=>s(!1)})]}):(0,U.jsx)(av,{status:`done`,title:`Look at that, you have an AI agent!`,description:`Ask your AI agent a few questions and see how it handles them.`,expanded:!1,onToggle:c,animateIn:!0})}var bv=6,xv=[`knowledge`,`try-ticket`,`copilot`,`bring-team`],Sv=2e3,Cv=1e3;function wv({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1,firstSectionStatus:i=`next`}){let[a,o]=(0,j.useState)(`done`),[s,c]=(0,j.useState)({}),l=(0,j.useCallback)((e,t)=>{c(n=>{let r=typeof t==`function`?t(n[e]):t;return!!n[e]==!!r?n:{...n,[e]:r}})},[]),u=(0,j.useRef)(s);(0,j.useEffect)(()=>{u.current=s},[s]);let d=(0,j.useRef)(0),f=(0,j.useCallback)((e,t)=>{l(e,t),t&&(window.clearTimeout(d.current),d.current=window.setTimeout(()=>{let t={...u.current,[e]:!0},n=xv.indexOf(e),r=[...xv.slice(n+1),...xv.slice(0,Math.max(n,0))].find(n=>n!==e&&!t[n]);r&&o(r)},Cv))},[l]);(0,j.useEffect)(()=>()=>window.clearTimeout(d.current),[]);let p=e>(0,j.useRef)(e).current,m=r&&!p,h=+!!p+xv.reduce((e,t)=>e+ +!!s[t],0),g=Math.min(100,h/bv*100),_=p&&xv.every(e=>s[e]),[v,y]=(0,j.useState)(null),[b,x]=(0,j.useState)(!1),[S,C]=(0,j.useState)(!1),w=(0,j.useRef)(!1);(0,j.useEffect)(()=>{_&&!w.current&&(w.current=!0,y(`nice-work`))},[_]),(0,j.useEffect)(()=>{if(!p||!t)return;let e=window.setTimeout(()=>{o(`knowledge`)},Sv);return()=>window.clearTimeout(e)},[p,t]),(0,j.useEffect)(()=>{if(!b)return;let e=window.setTimeout(()=>{C(!0)},mg);return()=>window.clearTimeout(e)},[b]);let T=e=>{o(t=>t===e?null:e)};return b?S?(0,U.jsx)(Hg,{}):(0,U.jsx)(pg,{}):(0,U.jsxs)($h,{children:[(0,U.jsx)(S_,{}),(0,U.jsxs)(eg,{children:[(0,U.jsxs)(tg,{children:[(0,U.jsx)(Wa,{style:{margin:0,color:Q.grey[600]},children:`Launchpad`}),(0,U.jsx)(qa,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`},children:`A few more steps to faster resolutions`}),(0,U.jsx)(Ga,{style:{margin:0},children:`See what your Zendesk trial can do.`})]}),(0,U.jsxs)(ng,{children:[(0,U.jsxs)(Ga,{isBold:!0,style:{margin:0,color:Q.grey[800]},children:[h,` of `,bv,` completed`]}),(0,U.jsx)(rg,{children:(0,U.jsx)(ig,{style:{width:`${g}%`}})})]})]}),(0,U.jsxs)(ag,{children:[p?(0,U.jsx)(`div`,{ref:n,style:{opacity:+!!t},children:(0,U.jsx)(yv,{expanded:!m&&a===`done`,onToggle:()=>T(`done`)})}):r?null:(0,U.jsx)(_v,{expanded:!m&&a===`done`,onToggle:()=>T(`done`),status:i}),(0,U.jsx)(cv,{expanded:!m&&a===`knowledge`,onToggle:()=>T(`knowledge`),done:!!s.knowledge,setDone:e=>f(`knowledge`,e)}),(0,U.jsx)(fv,{expanded:!m&&a===`try-ticket`,onToggle:()=>T(`try-ticket`),done:!!s[`try-ticket`],setDone:e=>f(`try-ticket`,e)}),(0,U.jsx)(uv,{expanded:!m&&a===`copilot`,onToggle:()=>T(`copilot`),done:!!s.copilot,setDone:e=>f(`copilot`,e)}),(0,U.jsx)(mv,{expanded:!m&&a===`bring-team`,onToggle:()=>T(`bring-team`),done:!!s[`bring-team`],setDone:e=>f(`bring-team`,e)})]}),v===`nice-work`&&(0,U.jsx)(hh,{onKeepGoing:()=>y(`plans`),onClose:()=>y(null)}),v===`plans`&&(0,U.jsx)(zh,{onNotNow:()=>x(!0),onClose:()=>y(null)})]})}export{Ul as $,Ed as A,cr as At,gd as B,s as Bt,Pd as C,ni as Ct,kd as D,L as Dt,Ad as E,I as Et,xd as F,N as Ft,Ju as G,md as H,bd as I,P as It,nu as J,su as K,yd as L,Tn as Lt,wd as M,Un as Mt,Cd as N,Bn as Nt,Od as O,ti as Ot,Sd as P,Ln as Pt,Kl as Q,vd as R,En as Rt,Fd as S,z as St,jd as T,ai as Tt,pd as U,hd as V,r as Vt,dd as W,ou as X,ru as Y,Jl as Z,Wp as _,Na as _t,yv as a,gl as at,vh as b,ka as bt,Bh as c,kc as ct,Gh as d,pc as dt,Hl as et,Wh as f,qa as ft,Fp as g,Fa as gt,hh as h,Wa as ht,Vg as i,ll as it,Td as j,Wn as jt,Dd as k,F as kt,Uh as l,Gc as lt,Ep as m,Ga as mt,wv as n,Bl as nt,Xh as o,dl as ot,sm as p,Ka as pt,iu as q,pg as r,zl as rt,Vh as s,cl as st,Zg as t,Vl as tt,Hh as u,il as ut,zh as v,Ma as vt,Md as w,ii as wt,rh as x,B as xt,sp as y,Aa as yt,_d as z,c as zt};