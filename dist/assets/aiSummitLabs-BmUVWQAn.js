var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.provider`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.iterator;function p(e){return typeof e!=`object`||!e?null:(e=f&&e[f]||e[`@@iterator`],typeof e==`function`?e:null)}var m={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},h=Object.assign,g={};function _(e,t,n){this.props=e,this.context=t,this.refs=g,this.updater=n||m}_.prototype.isReactComponent={},_.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`setState(...): takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},_.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function v(){}v.prototype=_.prototype;function y(e,t,n){this.props=e,this.context=t,this.refs=g,this.updater=n||m}var b=y.prototype=new v;b.constructor=y,h(b,_.prototype),b.isPureReactComponent=!0;var x=Array.isArray,S=Object.prototype.hasOwnProperty,C={current:null},w={key:!0,ref:!0,__self:!0,__source:!0};function T(e,n,r){var i,a={},o=null,s=null;if(n!=null)for(i in n.ref!==void 0&&(s=n.ref),n.key!==void 0&&(o=``+n.key),n)S.call(n,i)&&!w.hasOwnProperty(i)&&(a[i]=n[i]);var c=arguments.length-2;if(c===1)a.children=r;else if(1<c){for(var l=Array(c),u=0;u<c;u++)l[u]=arguments[u+2];a.children=l}if(e&&e.defaultProps)for(i in c=e.defaultProps,c)a[i]===void 0&&(a[i]=c[i]);return{$$typeof:t,type:e,key:o,ref:s,props:a,_owner:C.current}}function E(e,n){return{$$typeof:t,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function D(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function O(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ee=/\/+/g;function k(e,t){return typeof e==`object`&&e&&e.key!=null?O(``+e.key):t.toString(36)}function te(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0}}if(c)return c=e,o=o(c),e=a===``?`.`+k(c,0):a,x(o)?(i=``,e!=null&&(i=e.replace(ee,`$&/`)+`/`),te(o,r,i,``,function(e){return e})):o!=null&&(D(o)&&(o=E(o,i+(!o.key||c&&c.key===o.key?``:(``+o.key).replace(ee,`$&/`)+`/`)+e)),r.push(o)),1;if(c=0,a=a===``?`.`:a+`:`,x(e))for(var l=0;l<e.length;l++){s=e[l];var u=a+k(s,l);c+=te(s,r,i,u,o)}else if(u=p(e),typeof u==`function`)for(e=u.call(e),l=0;!(s=e.next()).done;)s=s.value,u=a+k(s,l++),c+=te(s,r,i,u,o);else if(s===`object`)throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`);return c}function ne(e,t,n){if(e==null)return e;var r=[],i=0;return te(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function re(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var A={current:null},ie={transition:null},ae={ReactCurrentDispatcher:A,ReactCurrentBatchConfig:ie,ReactCurrentOwner:C};function j(){throw Error(`act(...) is not supported in production builds of React.`)}e.Children={map:ne,forEach:function(e,t,n){ne(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ne(e,function(){t++}),t},toArray:function(e){return ne(e,function(e){return e})||[]},only:function(e){if(!D(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}},e.Component=_,e.Fragment=r,e.Profiler=a,e.PureComponent=y,e.StrictMode=i,e.Suspense=l,e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ae,e.act=j,e.cloneElement=function(e,n,r){if(e==null)throw Error(`React.cloneElement(...): The argument must be a React element, but you passed `+e+`.`);var i=h({},e.props),a=e.key,o=e.ref,s=e._owner;if(n!=null){if(n.ref!==void 0&&(o=n.ref,s=C.current),n.key!==void 0&&(a=``+n.key),e.type&&e.type.defaultProps)var c=e.type.defaultProps;for(l in n)S.call(n,l)&&!w.hasOwnProperty(l)&&(i[l]=n[l]===void 0&&c!==void 0?c[l]:n[l])}var l=arguments.length-2;if(l===1)i.children=r;else if(1<l){c=Array(l);for(var u=0;u<l;u++)c[u]=arguments[u+2];i.children=c}return{$$typeof:t,type:e.type,key:a,ref:o,props:i,_owner:s}},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:o,_context:e},e.Consumer=e},e.createElement=T,e.createFactory=function(e){var t=T.bind(null,e);return t.type=e,t},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=D,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:re}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=ie.transition;ie.transition={};try{e()}finally{ie.transition=t}},e.unstable_act=j,e.useCallback=function(e,t){return A.current.useCallback(e,t)},e.useContext=function(e){return A.current.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e){return A.current.useDeferredValue(e)},e.useEffect=function(e,t){return A.current.useEffect(e,t)},e.useId=function(){return A.current.useId()},e.useImperativeHandle=function(e,t,n){return A.current.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return A.current.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return A.current.useLayoutEffect(e,t)},e.useMemo=function(e,t){return A.current.useMemo(e,t)},e.useReducer=function(e,t,n){return A.current.useReducer(e,t,n)},e.useRef=function(e){return A.current.useRef(e)},e.useState=function(e){return A.current.useState(e)},e.useSyncExternalStore=function(e,t,n){return A.current.useSyncExternalStore(e,t,n)},e.useTransition=function(){return A.current.useTransition()},e.version=`18.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=typeof setTimeout==`function`?setTimeout:null,_=typeof clearTimeout==`function`?clearTimeout:null,v=typeof setImmediate<`u`?setImmediate:null;typeof navigator<`u`&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function b(e){if(h=!1,y(e),!m)if(n(c)!==null)m=!0,ne(x);else{var t=n(l);t!==null&&re(b,t.startTime-e)}}function x(t,i){m=!1,h&&(h=!1,_(w),w=-1),p=!0;var a=f;try{for(y(i),d=n(c);d!==null&&(!(d.expirationTime>i)||t&&!D());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=i);i=e.unstable_now(),typeof s==`function`?d.callback=s:d===n(c)&&r(c),y(i)}else r(c);d=n(c)}if(d!==null)var u=!0;else{var g=n(l);g!==null&&re(b,g.startTime-i),u=!1}return u}finally{d=null,f=a,p=!1}}var S=!1,C=null,w=-1,T=5,E=-1;function D(){return!(e.unstable_now()-E<T)}function O(){if(C!==null){var t=e.unstable_now();E=t;var n=!0;try{n=C(!0,t)}finally{n?ee():(S=!1,C=null)}}else S=!1}var ee;if(typeof v==`function`)ee=function(){v(O)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,te=k.port2;k.port1.onmessage=O,ee=function(){te.postMessage(null)}}else ee=function(){g(O,0)};function ne(e){C=e,S||(S=!0,ee())}function re(t,n){w=g(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_continueExecution=function(){m||p||(m=!0,ne(x))},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):T=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(_(w),w=-1):h=!0,re(b,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ne(x))),r},e.unstable_shouldYield=D,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u(),n=f();function r(e){for(var t=`https://reactjs.org/docs/error-decoder.html?invariant=`+e,n=1;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n]);return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}var i=new Set,a={};function o(e,t){s(e,t),s(e+`Capture`,t)}function s(e,t){for(a[e]=t,e=0;e<t.length;e++)i.add(t[e])}var c=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),l=Object.prototype.hasOwnProperty,d=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},m={};function h(e){return l.call(m,e)?!0:l.call(p,e)?!1:d.test(e)?m[e]=!0:(p[e]=!0,!1)}function g(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case`function`:case`symbol`:return!0;case`boolean`:return r?!1:n===null?(e=e.toLowerCase().slice(0,5),e!==`data-`&&e!==`aria-`):!n.acceptsBooleans;default:return!1}}function _(e,t,n,r){if(t==null||g(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return!1===t;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function v(e,t,n,r,i,a,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var y={};`children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`.split(` `).forEach(function(e){y[e]=new v(e,0,!1,e,null,!1,!1)}),[[`acceptCharset`,`accept-charset`],[`className`,`class`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`]].forEach(function(e){var t=e[0];y[t]=new v(t,1,!1,e[1],null,!1,!1)}),[`contentEditable`,`draggable`,`spellCheck`,`value`].forEach(function(e){y[e]=new v(e,2,!1,e.toLowerCase(),null,!1,!1)}),[`autoReverse`,`externalResourcesRequired`,`focusable`,`preserveAlpha`].forEach(function(e){y[e]=new v(e,2,!1,e,null,!1,!1)}),`allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`.split(` `).forEach(function(e){y[e]=new v(e,3,!1,e.toLowerCase(),null,!1,!1)}),[`checked`,`multiple`,`muted`,`selected`].forEach(function(e){y[e]=new v(e,3,!0,e,null,!1,!1)}),[`capture`,`download`].forEach(function(e){y[e]=new v(e,4,!1,e,null,!1,!1)}),[`cols`,`rows`,`size`,`span`].forEach(function(e){y[e]=new v(e,6,!1,e,null,!1,!1)}),[`rowSpan`,`start`].forEach(function(e){y[e]=new v(e,5,!1,e.toLowerCase(),null,!1,!1)});var b=/[\-:]([a-z])/g;function x(e){return e[1].toUpperCase()}`accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`.split(` `).forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,null,!1,!1)}),`xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`.split(` `).forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,`http://www.w3.org/1999/xlink`,!1,!1)}),[`xml:base`,`xml:lang`,`xml:space`].forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,`http://www.w3.org/XML/1998/namespace`,!1,!1)}),[`tabIndex`,`crossOrigin`].forEach(function(e){y[e]=new v(e,1,!1,e.toLowerCase(),null,!1,!1)}),y.xlinkHref=new v(`xlinkHref`,1,!1,`xlink:href`,`http://www.w3.org/1999/xlink`,!0,!1),[`src`,`href`,`action`,`formAction`].forEach(function(e){y[e]=new v(e,1,!1,e.toLowerCase(),null,!0,!0)});function S(e,t,n,r){var i=y.hasOwnProperty(t)?y[t]:null;(i===null?r||!(2<t.length)||t[0]!==`o`&&t[0]!==`O`||t[1]!==`n`&&t[1]!==`N`:i.type!==0)&&(_(t,n,i,r)&&(n=null),r||i===null?h(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,``+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type!==3&&``:n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&!0===n?``:``+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var C=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,w=Symbol.for(`react.element`),T=Symbol.for(`react.portal`),E=Symbol.for(`react.fragment`),D=Symbol.for(`react.strict_mode`),O=Symbol.for(`react.profiler`),ee=Symbol.for(`react.provider`),k=Symbol.for(`react.context`),te=Symbol.for(`react.forward_ref`),ne=Symbol.for(`react.suspense`),re=Symbol.for(`react.suspense_list`),A=Symbol.for(`react.memo`),ie=Symbol.for(`react.lazy`),ae=Symbol.for(`react.offscreen`),j=Symbol.iterator;function oe(e){return typeof e!=`object`||!e?null:(e=j&&e[j]||e[`@@iterator`],typeof e==`function`?e:null)}var M=Object.assign,se;function ce(e){if(se===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);se=t&&t[1]||``}return`
`+se+e}var le=!1;function ue(e,t){if(!e||le)return``;le=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(t,[])}catch(e){var r=e}Reflect.construct(e,[],t)}else{try{t.call()}catch(e){r=e}e.call(t.prototype)}else{try{throw Error()}catch(e){r=e}e()}}catch(t){if(t&&r&&typeof t.stack==`string`){for(var i=t.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(o!==1||s!==1)do if(o--,s--,0>s||i[o]!==a[s]){var c=`
`+i[o].replace(` at new `,` at `);return e.displayName&&c.includes(`<anonymous>`)&&(c=c.replace(`<anonymous>`,e.displayName)),c}while(1<=o&&0<=s);break}}}finally{le=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:``)?ce(e):``}function de(e){switch(e.tag){case 5:return ce(e.type);case 16:return ce(`Lazy`);case 13:return ce(`Suspense`);case 19:return ce(`SuspenseList`);case 0:case 2:case 15:return e=ue(e.type,!1),e;case 11:return e=ue(e.type.render,!1),e;case 1:return e=ue(e.type,!0),e;default:return``}}function fe(e){if(e==null)return null;if(typeof e==`function`)return e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case E:return`Fragment`;case T:return`Portal`;case O:return`Profiler`;case D:return`StrictMode`;case ne:return`Suspense`;case re:return`SuspenseList`}if(typeof e==`object`)switch(e.$$typeof){case k:return(e.displayName||`Context`)+`.Consumer`;case ee:return(e._context.displayName||`Context`)+`.Provider`;case te:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case A:return t=e.displayName||null,t===null?fe(e.type)||`Memo`:t;case ie:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}function pe(e){var t=e.type;switch(e.tag){case 24:return`Cache`;case 9:return(t.displayName||`Context`)+`.Consumer`;case 10:return(t._context.displayName||`Context`)+`.Provider`;case 18:return`DehydratedFragment`;case 11:return e=t.render,e=e.displayName||e.name||``,t.displayName||(e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case 7:return`Fragment`;case 5:return t;case 4:return`Portal`;case 3:return`Root`;case 6:return`Text`;case 16:return fe(t);case 8:return t===D?`StrictMode`:`Mode`;case 22:return`Offscreen`;case 12:return`Profiler`;case 21:return`Scope`;case 13:return`Suspense`;case 19:return`SuspenseList`;case 25:return`TracingMarker`;case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t==`function`)return t.displayName||t.name||null;if(typeof t==`string`)return t}return null}function me(e){switch(typeof e){case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function he(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ge(e){var t=he(e)?`checked`:`value`,n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=``+e[t];if(!e.hasOwnProperty(t)&&n!==void 0&&typeof n.get==`function`&&typeof n.set==`function`){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){r=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function N(e){e._valueTracker||=ge(e)}function _e(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=he(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function ve(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ye(e,t){var n=t.checked;return M({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function be(e,t){var n=t.defaultValue==null?``:t.defaultValue,r=t.checked==null?t.defaultChecked:t.checked;n=me(t.value==null?n:t.value),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type===`checkbox`||t.type===`radio`?t.checked!=null:t.value!=null}}function xe(e,t){t=t.checked,t!=null&&S(e,`checked`,t,!1)}function Se(e,t){xe(e,t);var n=me(t.value),r=t.type;if(n!=null)r===`number`?(n===0&&e.value===``||e.value!=n)&&(e.value=``+n):e.value!==``+n&&(e.value=``+n);else if(r===`submit`||r===`reset`){e.removeAttribute(`value`);return}t.hasOwnProperty(`value`)?we(e,t.type,n):t.hasOwnProperty(`defaultValue`)&&we(e,t.type,me(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ce(e,t,n){if(t.hasOwnProperty(`value`)||t.hasOwnProperty(`defaultValue`)){var r=t.type;if(!(r!==`submit`&&r!==`reset`||t.value!==void 0&&t.value!==null))return;t=``+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==``&&(e.name=``),e.defaultChecked=!!e._wrapperState.initialChecked,n!==``&&(e.name=n)}function we(e,t,n){(t!==`number`||ve(e.ownerDocument)!==e)&&(n==null?e.defaultValue=``+e._wrapperState.initialValue:e.defaultValue!==``+n&&(e.defaultValue=``+n))}var Te=Array.isArray;function Ee(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+me(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function De(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(r(91));return M({},t,{value:void 0,defaultValue:void 0,children:``+e._wrapperState.initialValue})}function Oe(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(r(92));if(Te(n)){if(1<n.length)throw Error(r(93));n=n[0]}t=n}t??=``,n=t}e._wrapperState={initialValue:me(n)}}function ke(e,t){var n=me(t.value),r=me(t.defaultValue);n!=null&&(n=``+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=``+r)}function Ae(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==``&&t!==null&&(e.value=t)}function je(e){switch(e){case`svg`:return`http://www.w3.org/2000/svg`;case`math`:return`http://www.w3.org/1998/Math/MathML`;default:return`http://www.w3.org/1999/xhtml`}}function Me(e,t){return e==null||e===`http://www.w3.org/1999/xhtml`?je(t):e===`http://www.w3.org/2000/svg`&&t===`foreignObject`?`http://www.w3.org/1999/xhtml`:e}var Ne,Pe=function(e){return typeof MSApp<`u`&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!==`http://www.w3.org/2000/svg`||`innerHTML`in e)e.innerHTML=t;else{for(Ne||=document.createElement(`div`),Ne.innerHTML=`<svg>`+t.valueOf().toString()+`</svg>`,t=Ne.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Fe(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ie={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Le=[`Webkit`,`ms`,`Moz`,`O`];Object.keys(Ie).forEach(function(e){Le.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ie[t]=Ie[e]})});function Re(e,t,n){return t==null||typeof t==`boolean`||t===``?``:n||typeof t!=`number`||t===0||Ie.hasOwnProperty(e)&&Ie[e]?(``+t).trim():t+`px`}function ze(e,t){for(var n in e=e.style,t)if(t.hasOwnProperty(n)){var r=n.indexOf(`--`)===0,i=Re(n,t[n],r);n===`float`&&(n=`cssFloat`),r?e.setProperty(n,i):e[n]=i}}var Be=M({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ve(e,t){if(t){if(Be[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(r(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(r(60));if(typeof t.dangerouslySetInnerHTML!=`object`||!(`__html`in t.dangerouslySetInnerHTML))throw Error(r(61))}if(t.style!=null&&typeof t.style!=`object`)throw Error(r(62))}}function He(e,t){if(e.indexOf(`-`)===-1)return typeof t.is==`string`;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Ue=null;function We(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ge=null,Ke=null,qe=null;function Je(e){if(e=Hi(e)){if(typeof Ge!=`function`)throw Error(r(280));var t=e.stateNode;t&&(t=Wi(t),Ge(e.stateNode,e.type,t))}}function Ye(e){Ke?qe?qe.push(e):qe=[e]:Ke=e}function Xe(){if(Ke){var e=Ke,t=qe;if(qe=Ke=null,Je(e),t)for(e=0;e<t.length;e++)Je(t[e])}}function Ze(e,t){return e(t)}function Qe(){}var $e=!1;function et(e,t,n){if($e)return e(t,n);$e=!0;try{return Ze(e,t,n)}finally{$e=!1,(Ke!==null||qe!==null)&&(Qe(),Xe())}}function tt(e,t){var n=e.stateNode;if(n===null)return null;var i=Wi(n);if(i===null)return null;n=i[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(i=!i.disabled)||(e=e.type,i=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!i;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(r(231,t,typeof n));return n}var nt=!1;if(c)try{var rt={};Object.defineProperty(rt,"passive",{get:function(){nt=!0}}),window.addEventListener(`test`,rt,rt),window.removeEventListener(`test`,rt,rt)}catch{nt=!1}function it(e,t,n,r,i,a,o,s,c){var l=Array.prototype.slice.call(arguments,3);try{t.apply(n,l)}catch(e){this.onError(e)}}var at=!1,ot=null,st=!1,ct=null,lt={onError:function(e){at=!0,ot=e}};function ut(e,t,n,r,i,a,o,s,c){at=!1,ot=null,it.apply(lt,arguments)}function dt(e,t,n,i,a,o,s,c,l){if(ut.apply(this,arguments),at){if(at){var u=ot;at=!1,ot=null}else throw Error(r(198));st||(st=!0,ct=u)}}function ft(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function pt(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function mt(e){if(ft(e)!==e)throw Error(r(188))}function ht(e){var t=e.alternate;if(!t){if(t=ft(e),t===null)throw Error(r(188));return t===e?e:null}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return mt(a),e;if(o===i)return mt(a),t;o=o.sibling}throw Error(r(188))}if(n.return!==i.return)n=a,i=o;else{for(var s=!1,c=a.child;c;){if(c===n){s=!0,n=a,i=o;break}if(c===i){s=!0,i=a,n=o;break}c=c.sibling}if(!s){for(c=o.child;c;){if(c===n){s=!0,n=o,i=a;break}if(c===i){s=!0,i=o,n=a;break}c=c.sibling}if(!s)throw Error(r(189))}}if(n.alternate!==i)throw Error(r(190))}if(n.tag!==3)throw Error(r(188));return n.stateNode.current===n?e:t}function gt(e){return e=ht(e),e===null?null:_t(e)}function _t(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=_t(e);if(t!==null)return t;e=e.sibling}return null}var vt=n.unstable_scheduleCallback,yt=n.unstable_cancelCallback,bt=n.unstable_shouldYield,xt=n.unstable_requestPaint,St=n.unstable_now,Ct=n.unstable_getCurrentPriorityLevel,wt=n.unstable_ImmediatePriority,Tt=n.unstable_UserBlockingPriority,Et=n.unstable_NormalPriority,Dt=n.unstable_LowPriority,Ot=n.unstable_IdlePriority,kt=null,At=null;function jt(e){if(At&&typeof At.onCommitFiberRoot==`function`)try{At.onCommitFiberRoot(kt,e,void 0,(e.current.flags&128)==128)}catch{}}var Mt=Math.clz32?Math.clz32:Ft,Nt=Math.log,Pt=Math.LN2;function Ft(e){return e>>>=0,e===0?32:31-(Nt(e)/Pt|0)|0}var It=64,Lt=4194304;function Rt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function zt(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=n&268435455;if(o!==0){var s=o&~i;s===0?(a&=o,a!==0&&(r=Rt(a))):r=Rt(s)}else o=n&~i,o===0?a!==0&&(r=Rt(a)):r=Rt(o);if(r===0)return 0;if(t!==0&&t!==r&&(t&i)===0&&(i=r&-r,a=t&-t,i>=a||i===16&&a&4194240))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Mt(t),i=1<<n,r|=e[n],t&=~i;return r}function Bt(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vt(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-Mt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Bt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}}function Ht(e){return e=e.pendingLanes&-1073741825,e===0?e&1073741824?1073741824:0:e}function Ut(){var e=It;return It<<=1,!(It&4194240)&&(It=64),e}function Wt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Gt(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Mt(t),e[t]=n}function Kt(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-Mt(n),a=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~a}}function qt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Mt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var P=0;function Jt(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Yt,Xt,Zt,Qt,$t,en=!1,tn=[],nn=null,rn=null,an=null,on=new Map,sn=new Map,cn=[],ln=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(` `);function un(e,t){switch(e){case`focusin`:case`focusout`:nn=null;break;case`dragenter`:case`dragleave`:rn=null;break;case`mouseover`:case`mouseout`:an=null;break;case`pointerover`:case`pointerout`:on.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:sn.delete(t.pointerId)}}function dn(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Hi(t),t!==null&&Xt(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function fn(e,t,n,r,i){switch(t){case`focusin`:return nn=dn(nn,e,t,n,r,i),!0;case`dragenter`:return rn=dn(rn,e,t,n,r,i),!0;case`mouseover`:return an=dn(an,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return on.set(a,dn(on.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,sn.set(a,dn(sn.get(a)||null,e,t,n,r,i)),!0}return!1}function pn(e){var t=Vi(e.target);if(t!==null){var n=ft(t);if(n!==null){if(t=n.tag,t===13){if(t=pt(n),t!==null){e.blockedOn=t,$t(e.priority,function(){Zt(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function mn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Tn(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ue=r,n.target.dispatchEvent(r),Ue=null}else return t=Hi(n),t!==null&&Xt(t),e.blockedOn=n,!1;t.shift()}return!0}function hn(e,t,n){mn(e)&&n.delete(t)}function gn(){en=!1,nn!==null&&mn(nn)&&(nn=null),rn!==null&&mn(rn)&&(rn=null),an!==null&&mn(an)&&(an=null),on.forEach(hn),sn.forEach(hn)}function _n(e,t){e.blockedOn===t&&(e.blockedOn=null,en||(en=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,gn)))}function vn(e){function t(t){return _n(t,e)}if(0<tn.length){_n(tn[0],e);for(var n=1;n<tn.length;n++){var r=tn[n];r.blockedOn===e&&(r.blockedOn=null)}}for(nn!==null&&_n(nn,e),rn!==null&&_n(rn,e),an!==null&&_n(an,e),on.forEach(t),sn.forEach(t),n=0;n<cn.length;n++)r=cn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<cn.length&&(n=cn[0],n.blockedOn===null);)pn(n),n.blockedOn===null&&cn.shift()}var yn=C.ReactCurrentBatchConfig,bn=!0;function xn(e,t,n,r){var i=P,a=yn.transition;yn.transition=null;try{P=1,Cn(e,t,n,r)}finally{P=i,yn.transition=a}}function Sn(e,t,n,r){var i=P,a=yn.transition;yn.transition=null;try{P=4,Cn(e,t,n,r)}finally{P=i,yn.transition=a}}function Cn(e,t,n,r){if(bn){var i=Tn(e,t,n,r);if(i===null)pi(e,t,r,wn,n),un(e,r);else if(fn(i,e,t,n,r))r.stopPropagation();else if(un(e,r),t&4&&-1<ln.indexOf(e)){for(;i!==null;){var a=Hi(i);if(a!==null&&Yt(a),a=Tn(e,t,n,r),a===null&&pi(e,t,r,wn,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else pi(e,t,r,null,n)}}var wn=null;function Tn(e,t,n,r){if(wn=null,e=We(r),e=Vi(e),e!==null)if(t=ft(e),t===null)e=null;else if(n=t.tag,n===13){if(e=pt(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return wn=e,null}function En(e){switch(e){case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 1;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`toggle`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 4;case`message`:switch(Ct()){case wt:return 1;case Tt:return 4;case Et:case Dt:return 16;case Ot:return 536870912;default:return 16}default:return 16}}var Dn=null,On=null,kn=null;function An(){if(kn)return kn;var e,t=On,n=t.length,r,i=`value`in Dn?Dn.value:Dn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return kn=i.slice(e,1<r?1-r:void 0)}function jn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Mn(){return!0}function Nn(){return!1}function Pn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Mn:Nn,this.isPropagationStopped=Nn,this}return M(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Mn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Mn)},persist:function(){},isPersistent:Mn}),t}var Fn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},In=Pn(Fn),Ln=M({},Fn,{view:0,detail:0}),Rn=Pn(Ln),zn,Bn,Vn,Hn=M({},Ln,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Vn&&(Vn&&e.type===`mousemove`?(zn=e.screenX-Vn.screenX,Bn=e.screenY-Vn.screenY):Bn=zn=0,Vn=e),zn)},movementY:function(e){return`movementY`in e?e.movementY:Bn}}),F=Pn(Hn),Un=Pn(M({},Hn,{dataTransfer:0})),Wn=Pn(M({},Ln,{relatedTarget:0})),I=Pn(M({},Fn,{animationName:0,elapsedTime:0,pseudoElement:0})),Gn=Pn(M({},Fn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Kn=Pn(M({},Fn,{data:0})),qn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Jn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},L={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Yn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=L[e])?!!t[e]:!1}function Xn(){return Yn}var Zn=Pn(M({},Ln,{key:function(e){if(e.key){var t=qn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=jn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Jn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xn,charCode:function(e){return e.type===`keypress`?jn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?jn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Qn=Pn(M({},Hn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),$n=Pn(M({},Ln,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xn})),er=Pn(M({},Fn,{propertyName:0,elapsedTime:0,pseudoElement:0})),tr=Pn(M({},Hn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),nr=[9,13,27,32],rr=c&&`CompositionEvent`in window,ir=null;c&&`documentMode`in document&&(ir=document.documentMode);var ar=c&&`TextEvent`in window&&!ir,or=c&&(!rr||ir&&8<ir&&11>=ir),sr=` `,cr=!1;function lr(e,t){switch(e){case`keyup`:return nr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function ur(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var dr=!1;function fr(e,t){switch(e){case`compositionend`:return ur(t);case`keypress`:return t.which===32?(cr=!0,sr):null;case`textInput`:return e=t.data,e===sr&&cr?null:e;default:return null}}function pr(e,t){if(dr)return e===`compositionend`||!rr&&lr(e,t)?(e=An(),kn=On=Dn=null,dr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return or&&t.locale!==`ko`?null:t.data;default:return null}}var mr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!mr[e.type]:t===`textarea`}function gr(e,t,n,r){Ye(r),t=hi(t,`onChange`),0<t.length&&(n=new In(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var _r=null,R=null;function vr(e){li(e,0)}function yr(e){if(_e(Ui(e)))return e}function br(e,t){if(e===`change`)return t}var xr=!1;if(c){var Sr;if(c){var Cr=`oninput`in document;if(!Cr){var wr=document.createElement(`div`);wr.setAttribute(`oninput`,`return;`),Cr=typeof wr.oninput==`function`}Sr=Cr}else Sr=!1;xr=Sr&&(!document.documentMode||9<document.documentMode)}function Tr(){_r&&(_r.detachEvent(`onpropertychange`,Er),R=_r=null)}function Er(e){if(e.propertyName===`value`&&yr(R)){var t=[];gr(t,R,e,We(e)),et(vr,t)}}function Dr(e,t,n){e===`focusin`?(Tr(),_r=t,R=n,_r.attachEvent(`onpropertychange`,Er)):e===`focusout`&&Tr()}function Or(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yr(R)}function kr(e,t){if(e===`click`)return yr(t)}function Ar(e,t){if(e===`input`||e===`change`)return yr(t)}function jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Mr=typeof Object.is==`function`?Object.is:jr;function Nr(e,t){if(Mr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!l.call(t,i)||!Mr(e[i],t[i]))return!1}return!0}function Pr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fr(e,t){var n=Pr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Pr(n)}}function Ir(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ir(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Lr(){for(var e=window,t=ve();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=ve(e.document)}return t}function Rr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}function zr(e){var t=Lr(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ir(n.ownerDocument.documentElement,n)){if(r!==null&&Rr(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),`selectionStart`in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=Fr(n,a);var o=Fr(n,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus==`function`&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Br=c&&`documentMode`in document&&11>=document.documentMode,Vr=null,Hr=null,Ur=null,Wr=!1;function Gr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Wr||Vr==null||Vr!==ve(r)||(r=Vr,`selectionStart`in r&&Rr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ur&&Nr(Ur,r)||(Ur=r,r=hi(Hr,`onSelect`),0<r.length&&(t=new In(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Vr)))}function Kr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var qr={animationend:Kr(`Animation`,`AnimationEnd`),animationiteration:Kr(`Animation`,`AnimationIteration`),animationstart:Kr(`Animation`,`AnimationStart`),transitionend:Kr(`Transition`,`TransitionEnd`)},Jr={},Yr={};c&&(Yr=document.createElement(`div`).style,`AnimationEvent`in window||(delete qr.animationend.animation,delete qr.animationiteration.animation,delete qr.animationstart.animation),`TransitionEvent`in window||delete qr.transitionend.transition);function Xr(e){if(Jr[e])return Jr[e];if(!qr[e])return e;var t=qr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Yr)return Jr[e]=t[n];return e}var Zr=Xr(`animationend`),Qr=Xr(`animationiteration`),$r=Xr(`animationstart`),ei=Xr(`transitionend`),ti=new Map,ni=`abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);function ri(e,t){ti.set(e,t),o(t,[e])}for(var ii=0;ii<ni.length;ii++){var ai=ni[ii];ri(ai.toLowerCase(),`on`+(ai[0].toUpperCase()+ai.slice(1)))}ri(Zr,`onAnimationEnd`),ri(Qr,`onAnimationIteration`),ri($r,`onAnimationStart`),ri(`dblclick`,`onDoubleClick`),ri(`focusin`,`onFocus`),ri(`focusout`,`onBlur`),ri(ei,`onTransitionEnd`),s(`onMouseEnter`,[`mouseout`,`mouseover`]),s(`onMouseLeave`,[`mouseout`,`mouseover`]),s(`onPointerEnter`,[`pointerout`,`pointerover`]),s(`onPointerLeave`,[`pointerout`,`pointerover`]),o(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),o(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),o(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),o(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),o(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),o(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var oi=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),si=new Set(`cancel close invalid load scroll toggle`.split(` `).concat(oi));function ci(e,t,n){var r=e.type||`unknown-event`;e.currentTarget=n,dt(r,t,void 0,e),e.currentTarget=null}function li(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;ci(i,s,l),a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;ci(i,s,l),a=c}}}if(st)throw e=ct,st=!1,ct=null,e}function z(e,t){var n=t[Ri];n===void 0&&(n=t[Ri]=new Set);var r=e+`__bubble`;n.has(r)||(fi(t,e,2,!1),n.add(r))}function B(e,t,n){var r=0;t&&(r|=4),fi(n,e,r,t)}var ui=`_reactListening`+Math.random().toString(36).slice(2);function di(e){if(!e[ui]){e[ui]=!0,i.forEach(function(t){t!==`selectionchange`&&(si.has(t)||B(t,!1,e),B(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ui]||(t[ui]=!0,B(`selectionchange`,!1,t))}}function fi(e,t,n,r){switch(En(t)){case 1:var i=xn;break;case 4:i=Sn;break;default:i=Cn}n=i.bind(null,t,n,e),i=void 0,!nt||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function pi(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===i||c.nodeType===8&&c.parentNode===i))return;o=o.return}for(;s!==null;){if(o=Vi(s),o===null)return;if(c=o.tag,c===5||c===6){r=a=o;continue a}s=s.parentNode}}r=r.return}et(function(){var r=a,i=We(n),o=[];a:{var s=ti.get(e);if(s!==void 0){var c=In,l=e;switch(e){case`keypress`:if(jn(n)===0)break a;case`keydown`:case`keyup`:c=Zn;break;case`focusin`:l=`focus`,c=Wn;break;case`focusout`:l=`blur`,c=Wn;break;case`beforeblur`:case`afterblur`:c=Wn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=F;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Un;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=$n;break;case Zr:case Qr:case $r:c=I;break;case ei:c=er;break;case`scroll`:c=Rn;break;case`wheel`:c=tr;break;case`copy`:case`cut`:case`paste`:c=Gn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=Qn}var u=(t&4)!=0,d=!u&&e===`scroll`,f=u?s===null?null:s+`Capture`:s;u=[];for(var p=r,m;p!==null;){m=p;var h=m.stateNode;if(m.tag===5&&h!==null&&(m=h,f!==null&&(h=tt(p,f),h!=null&&u.push(mi(p,h,m)))),d)break;p=p.return}0<u.length&&(s=new c(s,l,null,n,i),o.push({event:s,listeners:u}))}}if(!(t&7)){a:{if(s=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,s&&n!==Ue&&(l=n.relatedTarget||n.fromElement)&&(Vi(l)||l[Li]))break a;if((c||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Vi(l):null,l!==null&&(d=ft(l),l!==d||l.tag!==5&&l.tag!==6)&&(l=null)):(c=null,l=r),c!==l)){if(u=F,h=`onMouseLeave`,f=`onMouseEnter`,p=`mouse`,(e===`pointerout`||e===`pointerover`)&&(u=Qn,h=`onPointerLeave`,f=`onPointerEnter`,p=`pointer`),d=c==null?s:Ui(c),m=l==null?s:Ui(l),s=new u(h,p+`leave`,c,n,i),s.target=d,s.relatedTarget=m,h=null,Vi(i)===r&&(u=new u(f,p+`enter`,l,n,i),u.target=m,u.relatedTarget=d,h=u),d=h,c&&l)b:{for(u=c,f=l,p=0,m=u;m;m=gi(m))p++;for(m=0,h=f;h;h=gi(h))m++;for(;0<p-m;)u=gi(u),p--;for(;0<m-p;)f=gi(f),m--;for(;p--;){if(u===f||f!==null&&u===f.alternate)break b;u=gi(u),f=gi(f)}u=null}else u=null;c!==null&&_i(o,s,c,u,!1),l!==null&&d!==null&&_i(o,d,l,u,!0)}}a:{if(s=r?Ui(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var g=br;else if(hr(s))if(xr)g=Ar;else{g=Or;var _=Dr}else(c=s.nodeName)&&c.toLowerCase()===`input`&&(s.type===`checkbox`||s.type===`radio`)&&(g=kr);if(g&&=g(e,r)){gr(o,g,n,i);break a}_&&_(e,s,r),e===`focusout`&&(_=s._wrapperState)&&_.controlled&&s.type===`number`&&we(s,`number`,s.value)}switch(_=r?Ui(r):window,e){case`focusin`:(hr(_)||_.contentEditable===`true`)&&(Vr=_,Hr=r,Ur=null);break;case`focusout`:Ur=Hr=Vr=null;break;case`mousedown`:Wr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Wr=!1,Gr(o,n,i);break;case`selectionchange`:if(Br)break;case`keydown`:case`keyup`:Gr(o,n,i)}var v;if(rr)b:{switch(e){case`compositionstart`:var y=`onCompositionStart`;break b;case`compositionend`:y=`onCompositionEnd`;break b;case`compositionupdate`:y=`onCompositionUpdate`;break b}y=void 0}else dr?lr(e,n)&&(y=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(y=`onCompositionStart`);y&&(or&&n.locale!==`ko`&&(dr||y!==`onCompositionStart`?y===`onCompositionEnd`&&dr&&(v=An()):(Dn=i,On=`value`in Dn?Dn.value:Dn.textContent,dr=!0)),_=hi(r,y),0<_.length&&(y=new Kn(y,e,null,n,i),o.push({event:y,listeners:_}),v?y.data=v:(v=ur(n),v!==null&&(y.data=v)))),(v=ar?fr(e,n):pr(e,n))&&(r=hi(r,`onBeforeInput`),0<r.length&&(i=new Kn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:i,listeners:r}),i.data=v))}li(o,t)})}function mi(e,t,n){return{instance:e,listener:t,currentTarget:n}}function hi(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=tt(e,n),a!=null&&r.unshift(mi(e,a,i)),a=tt(e,t),a!=null&&r.push(mi(e,a,i))),e=e.return}return r}function gi(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function _i(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(c!==null&&c===r)break;s.tag===5&&l!==null&&(s=l,i?(c=tt(n,a),c!=null&&o.unshift(mi(n,c,s))):i||(c=tt(n,a),c!=null&&o.push(mi(n,c,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var vi=/\r\n?/g,yi=/\u0000|\uFFFD/g;function bi(e){return(typeof e==`string`?e:``+e).replace(vi,`
`).replace(yi,``)}function xi(e,t,n){if(t=bi(t),bi(e)!==t&&n)throw Error(r(425))}function Si(){}var Ci=null,wi=null;function Ti(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ei=typeof setTimeout==`function`?setTimeout:void 0,Di=typeof clearTimeout==`function`?clearTimeout:void 0,Oi=typeof Promise==`function`?Promise:void 0,ki=typeof queueMicrotask==`function`?queueMicrotask:Oi===void 0?Ei:function(e){return Oi.resolve(null).then(e).catch(Ai)};function Ai(e){setTimeout(function(){throw e})}function ji(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`){if(r===0){e.removeChild(i),vn(t);return}r--}else n!==`$`&&n!==`$?`&&n!==`$!`||r++;n=i}while(n);vn(t)}function Mi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`)break;if(t===`/$`)return null}}return e}function Ni(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`){if(t===0)return e;t--}else n===`/$`&&t++}e=e.previousSibling}return null}var Pi=Math.random().toString(36).slice(2),Fi=`__reactFiber$`+Pi,Ii=`__reactProps$`+Pi,Li=`__reactContainer$`+Pi,Ri=`__reactEvents$`+Pi,zi=`__reactListeners$`+Pi,Bi=`__reactHandles$`+Pi;function Vi(e){var t=e[Fi];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Li]||n[Fi]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ni(e);e!==null;){if(n=e[Fi])return n;e=Ni(e)}return t}e=n,n=e.parentNode}return null}function Hi(e){return e=e[Fi]||e[Li],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ui(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(r(33))}function Wi(e){return e[Ii]||null}var Gi=[],Ki=-1;function qi(e){return{current:e}}function V(e){0>Ki||(e.current=Gi[Ki],Gi[Ki]=null,Ki--)}function H(e,t){Ki++,Gi[Ki]=e.current,e.current=t}var Ji={},Yi=qi(Ji),Xi=qi(!1),Zi=Ji;function Qi(e,t){var n=e.type.contextTypes;if(!n)return Ji;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in n)i[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function $i(e){return e=e.childContextTypes,e!=null}function ea(){V(Xi),V(Yi)}function ta(e,t,n){if(Yi.current!==Ji)throw Error(r(168));H(Yi,t),H(Xi,n)}function na(e,t,n){var i=e.stateNode;if(t=t.childContextTypes,typeof i.getChildContext!=`function`)return n;for(var a in i=i.getChildContext(),i)if(!(a in t))throw Error(r(108,pe(e)||`Unknown`,a));return M({},n,i)}function ra(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ji,Zi=Yi.current,H(Yi,e),H(Xi,Xi.current),!0}function ia(e,t,n){var i=e.stateNode;if(!i)throw Error(r(169));n?(e=na(e,t,Zi),i.__reactInternalMemoizedMergedChildContext=e,V(Xi),V(Yi),H(Yi,e)):V(Xi),H(Xi,n)}var aa=null,oa=!1,sa=!1;function ca(e){aa===null?aa=[e]:aa.push(e)}function la(e){oa=!0,ca(e)}function ua(){if(!sa&&aa!==null){sa=!0;var e=0,t=P;try{var n=aa;for(P=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}aa=null,oa=!1}catch(t){throw aa!==null&&(aa=aa.slice(e+1)),vt(wt,ua),t}finally{P=t,sa=!1}}return null}var da=[],fa=0,pa=null,ma=0,ha=[],ga=0,_a=null,va=1,ya=``;function ba(e,t){da[fa++]=ma,da[fa++]=pa,pa=e,ma=t}function xa(e,t,n){ha[ga++]=va,ha[ga++]=ya,ha[ga++]=_a,_a=e;var r=va;e=ya;var i=32-Mt(r)-1;r&=~(1<<i),n+=1;var a=32-Mt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,va=1<<32-Mt(t)+i|n<<i|r,ya=a+e}else va=1<<a|n<<i|r,ya=e}function Sa(e){e.return!==null&&(ba(e,1),xa(e,1,0))}function Ca(e){for(;e===pa;)pa=da[--fa],da[fa]=null,ma=da[--fa],da[fa]=null;for(;e===_a;)_a=ha[--ga],ha[ga]=null,ya=ha[--ga],ha[ga]=null,va=ha[--ga],ha[ga]=null}var wa=null,Ta=null,Ea=!1,Da=null;function Oa(e,t){var n=Zl(5,null,null,0);n.elementType=`DELETED`,n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ka(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t===null?!1:(e.stateNode=t,wa=e,Ta=Mi(t.firstChild),!0);case 6:return t=e.pendingProps===``||t.nodeType!==3?null:t,t===null?!1:(e.stateNode=t,wa=e,Ta=null,!0);case 13:return t=t.nodeType===8?t:null,t===null?!1:(n=_a===null?null:{id:va,overflow:ya},e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Zl(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,wa=e,Ta=null,!0);default:return!1}}function Aa(e){return(e.mode&1)!=0&&(e.flags&128)==0}function ja(e){if(Ea){var t=Ta;if(t){var n=t;if(!ka(e,t)){if(Aa(e))throw Error(r(418));t=Mi(n.nextSibling);var i=wa;t&&ka(e,t)?Oa(i,n):(e.flags=e.flags&-4097|2,Ea=!1,wa=e)}}else{if(Aa(e))throw Error(r(418));e.flags=e.flags&-4097|2,Ea=!1,wa=e}}}function Ma(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;wa=e}function U(e){if(e!==wa)return!1;if(!Ea)return Ma(e),Ea=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!==`head`&&t!==`body`&&!Ti(e.type,e.memoizedProps)),t&&=Ta){if(Aa(e))throw Na(),Error(r(418));for(;t;)Oa(e,t),t=Mi(t.nextSibling)}if(Ma(e),e.tag===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(r(317));a:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`){if(t===0){Ta=Mi(e.nextSibling);break a}t--}else n!==`$`&&n!==`$!`&&n!==`$?`||t++}e=e.nextSibling}Ta=null}}else Ta=wa?Mi(e.stateNode.nextSibling):null;return!0}function Na(){for(var e=Ta;e;)e=Mi(e.nextSibling)}function Pa(){Ta=wa=null,Ea=!1}function Fa(e){Da===null?Da=[e]:Da.push(e)}var Ia=C.ReactCurrentBatchConfig;function La(e,t,n){if(e=n.ref,e!==null&&typeof e!=`function`&&typeof e!=`object`){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(r(309));var i=n.stateNode}if(!i)throw Error(r(147,e));var a=i,o=``+e;return t!==null&&t.ref!==null&&typeof t.ref==`function`&&t.ref._stringRef===o?t.ref:(t=function(e){var t=a.refs;e===null?delete t[o]:t[o]=e},t._stringRef=o,t)}if(typeof e!=`string`)throw Error(r(284));if(!n._owner)throw Error(r(290,e))}return e}function Ra(e,t){throw e=Object.prototype.toString.call(t),Error(r(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e))}function za(e){var t=e._init;return t(e._payload)}function Ba(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function i(e,t){for(e=new Map;t!==null;)t.key===null?e.set(t.index,t):e.set(t.key,t),t=t.sibling;return e}function a(e,t){return e=eu(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=2,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=2),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=iu(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===E?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ie&&za(i)===t.type)?(r=a(t,n.props),r.ref=La(e,t,n),r.return=e,r):(r=tu(n.type,n.key,n.props,null,e.mode,r),r.ref=La(e,t,n),r.return=e,r)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=au(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=nu(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`)return t=iu(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case w:return n=tu(t.type,t.key,t.props,null,e.mode,n),n.ref=La(e,null,t),n.return=e,n;case T:return t=au(t,e.mode,n),t.return=e,t;case ie:var r=t._init;return f(e,r(t._payload),n)}if(Te(t)||oe(t))return t=nu(t,e.mode,n,null),t.return=e,t;Ra(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case w:return n.key===i?l(e,t,n,r):null;case T:return n.key===i?u(e,t,n,r):null;case ie:return i=n._init,p(e,t,i(n._payload),r)}if(Te(n)||oe(n))return i===null?d(e,t,n,r,null):null;Ra(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case w:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case T:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ie:var a=r._init;return m(e,t,n,a(r._payload),i)}if(Te(r)||oe(r))return e=e.get(n)||null,d(t,e,r,i,null);Ra(t,r)}return null}function h(r,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(r,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(r,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(r,d),Ea&&ba(r,h),l;if(d===null){for(;h<s.length;h++)d=f(r,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return Ea&&ba(r,h),l}for(d=i(r,d);h<s.length;h++)g=m(d,r,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(r,e)}),Ea&&ba(r,h),l}function g(a,s,c,l){var u=oe(c);if(typeof u!=`function`)throw Error(r(150));if(c=u.call(c),c==null)throw Error(r(151));for(var d=u=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),Ea&&ba(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return Ea&&ba(a,g),u}for(h=i(a,h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),Ea&&ba(a,g),u}function _(e,r,i,o){if(typeof i==`object`&&i&&i.type===E&&i.key===null&&(i=i.props.children),typeof i==`object`&&i){switch(i.$$typeof){case w:a:{for(var c=i.key,l=r;l!==null;){if(l.key===c){if(c=i.type,c===E){if(l.tag===7){n(e,l.sibling),r=a(l,i.props.children),r.return=e,e=r;break a}}else if(l.elementType===c||typeof c==`object`&&c&&c.$$typeof===ie&&za(c)===l.type){n(e,l.sibling),r=a(l,i.props),r.ref=La(e,l,i),r.return=e,e=r;break a}n(e,l);break}else t(e,l);l=l.sibling}i.type===E?(r=nu(i.props.children,e.mode,o,i.key),r.return=e,e=r):(o=tu(i.type,i.key,i.props,null,e.mode,o),o.ref=La(e,r,i),o.return=e,e=o)}return s(e);case T:a:{for(l=i.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===i.containerInfo&&r.stateNode.implementation===i.implementation){n(e,r.sibling),r=a(r,i.children||[]),r.return=e,e=r;break a}else{n(e,r);break}else t(e,r);r=r.sibling}r=au(i,e.mode,o),r.return=e,e=r}return s(e);case ie:return l=i._init,_(e,r,l(i._payload),o)}if(Te(i))return h(e,r,i,o);if(oe(i))return g(e,r,i,o);Ra(e,i)}return typeof i==`string`&&i!==``||typeof i==`number`?(i=``+i,r!==null&&r.tag===6?(n(e,r.sibling),r=a(r,i),r.return=e,e=r):(n(e,r),r=iu(i,e.mode,o),r.return=e,e=r),s(e)):n(e,r)}return _}var Va=Ba(!0),Ha=Ba(!1),Ua=qi(null),Wa=null,Ga=null,Ka=null;function qa(){Ka=Ga=Wa=null}function Ja(e){var t=Ua.current;V(Ua),e._currentValue=t}function Ya(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Xa(e,t){Wa=e,Ka=Ga=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ls=!0),e.firstContext=null)}function Za(e){var t=e._currentValue;if(Ka!==e)if(e={context:e,memoizedValue:t,next:null},Ga===null){if(Wa===null)throw Error(r(308));Ga=e,Wa.dependencies={lanes:0,firstContext:e}}else Ga=Ga.next=e;return t}var Qa=null;function $a(e){Qa===null?Qa=[e]:Qa.push(e)}function eo(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,$a(t)):(n.next=i.next,i.next=n),t.interleaved=n,to(e,r)}function to(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var no=!1;function ro(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function io(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function ao(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function oo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,to(e,n)}return i=r.interleaved,i===null?(t.next=t,$a(r)):(t.next=i.next,i.next=t),r.interleaved=t,to(e,n)}function so(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194240)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,qt(e,n)}}function co(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function lo(e,t,n,r){var i=e.updateQueue;no=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane,p=s.eventTime;if((r&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});a:{var m=e,h=s;switch(f=t,p=n,h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(p,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(p,d,f):m,f==null)break a;d=M({},d,f);break a;case 2:no=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,f=i.effects,f===null?i.effects=[s]:f.push(s))}else p={eventTime:p,lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;f=s,s=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(1);if(u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,t=i.shared.interleaved,t!==null){i=t;do o|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);$c|=o,e.lanes=o,e.memoizedState=d}}function uo(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var i=e[t],a=i.callback;if(a!==null){if(i.callback=null,i=n,typeof a!=`function`)throw Error(r(191,a));a.call(i)}}}var fo={},po=qi(fo),W=qi(fo),mo=qi(fo);function ho(e){if(e===fo)throw Error(r(174));return e}function go(e,t){switch(H(mo,t),H(W,e),H(po,fo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Me(null,``);break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Me(t,e)}V(po),H(po,t)}function _o(){V(po),V(W),V(mo)}function vo(e){ho(mo.current);var t=ho(po.current),n=Me(t,e.type);t!==n&&(H(W,e),H(po,n))}function yo(e){W.current===e&&(V(po),V(W))}var bo=qi(0);function xo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data===`$?`||n.data===`$!`))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var So=[];function Co(){for(var e=0;e<So.length;e++)So[e]._workInProgressVersionPrimary=null;So.length=0}var wo=C.ReactCurrentDispatcher,To=C.ReactCurrentBatchConfig,Eo=0,Do=null,Oo=null,ko=null,Ao=!1,jo=!1,Mo=0,No=0;function Po(){throw Error(r(321))}function Fo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mr(e[n],t[n]))return!1;return!0}function Io(e,t,n,i,a,o){if(Eo=o,Do=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,wo.current=e===null||e.memoizedState===null?_s:vs,e=n(i,a),jo){o=0;do{if(jo=!1,Mo=0,25<=o)throw Error(r(301));o+=1,ko=Oo=null,t.updateQueue=null,wo.current=ys,e=n(i,a)}while(jo)}if(wo.current=gs,t=Oo!==null&&Oo.next!==null,Eo=0,ko=Oo=Do=null,Ao=!1,t)throw Error(r(300));return e}function Lo(){var e=Mo!==0;return Mo=0,e}function Ro(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ko===null?Do.memoizedState=ko=e:ko=ko.next=e,ko}function zo(){if(Oo===null){var e=Do.alternate;e=e===null?null:e.memoizedState}else e=Oo.next;var t=ko===null?Do.memoizedState:ko.next;if(t!==null)ko=t,Oo=e;else{if(e===null)throw Error(r(310));Oo=e,e={memoizedState:Oo.memoizedState,baseState:Oo.baseState,baseQueue:Oo.baseQueue,queue:Oo.queue,next:null},ko===null?Do.memoizedState=ko=e:ko=ko.next=e}return ko}function Bo(e,t){return typeof t==`function`?t(e):t}function Vo(e){var t=zo(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var i=Oo,a=i.baseQueue,o=n.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}i.baseQueue=a=o,n.pending=null}if(a!==null){o=a.next,i=i.baseState;var c=s=null,l=null,u=o;do{var d=u.lane;if((Eo&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:e(i,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(c=l=f,s=i):l=l.next=f,Do.lanes|=d,$c|=d}u=u.next}while(u!==null&&u!==o);l===null?s=i:l.next=c,Mr(i,t.memoizedState)||(Ls=!0),t.memoizedState=i,t.baseState=s,t.baseQueue=l,n.lastRenderedState=i}if(e=n.interleaved,e!==null){a=e;do o=a.lane,Do.lanes|=o,$c|=o,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Ho(e){var t=zo(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Mr(o,t.memoizedState)||(Ls=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,i]}function Uo(){}function Wo(e,t){var n=Do,i=zo(),a=t(),o=!Mr(i.memoizedState,a);if(o&&(i.memoizedState=a,Ls=!0),i=i.queue,ns(qo.bind(null,n,i,e),[e]),i.getSnapshot!==t||o||ko!==null&&ko.memoizedState.tag&1){if(n.flags|=2048,Zo(9,Ko.bind(null,n,i,a,t),void 0,null),Kc===null)throw Error(r(349));Eo&30||Go(n,t,a)}return a}function Go(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Do.updateQueue,t===null?(t={lastEffect:null,stores:null},Do.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ko(e,t,n,r){t.value=n,t.getSnapshot=r,Jo(t)&&Yo(e)}function qo(e,t,n){return n(function(){Jo(t)&&Yo(e)})}function Jo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mr(e,n)}catch{return!0}}function Yo(e){var t=to(e,1);t!==null&&yl(t,e,1,-1)}function Xo(e){var t=Ro();return typeof e==`function`&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Bo,lastRenderedState:e},t.queue=e,e=e.dispatch=ms.bind(null,Do,e),[t.memoizedState,e]}function Zo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Do.updateQueue,t===null?(t={lastEffect:null,stores:null},Do.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Qo(){return zo().memoizedState}function $o(e,t,n,r){var i=Ro();Do.flags|=e,i.memoizedState=Zo(1|t,n,void 0,r===void 0?null:r)}function es(e,t,n,r){var i=zo();r=r===void 0?null:r;var a=void 0;if(Oo!==null){var o=Oo.memoizedState;if(a=o.destroy,r!==null&&Fo(r,o.deps)){i.memoizedState=Zo(t,n,a,r);return}}Do.flags|=e,i.memoizedState=Zo(1|t,n,a,r)}function ts(e,t){return $o(8390656,8,e,t)}function ns(e,t){return es(2048,8,e,t)}function rs(e,t){return es(4,2,e,t)}function is(e,t){return es(4,4,e,t)}function as(e,t){if(typeof t==`function`)return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function os(e,t,n){return n=n==null?null:n.concat([e]),es(4,4,as.bind(null,t,e),n)}function ss(){}function cs(e,t){var n=zo();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Fo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ls(e,t){var n=zo();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Fo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function us(e,t,n){return Eo&21?(Mr(n,t)||(n=Ut(),Do.lanes|=n,$c|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Ls=!0),e.memoizedState=n)}function ds(e,t){var n=P;P=n!==0&&4>n?n:4,e(!0);var r=To.transition;To.transition={};try{e(!1),t()}finally{P=n,To.transition=r}}function fs(){return zo().memoizedState}function ps(e,t,n){var r=vl(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},G(e))K(t,n);else if(n=eo(e,t,n,r),n!==null){var i=_l();yl(n,e,r,i),hs(n,t,r)}}function ms(e,t,n){var r=vl(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(G(e))K(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Mr(s,o)){var c=t.interleaved;c===null?(i.next=i,$a(t)):(i.next=c.next,c.next=i),t.interleaved=i;return}}catch{}n=eo(e,t,i,r),n!==null&&(i=_l(),yl(n,e,r,i),hs(n,t,r))}}function G(e){var t=e.alternate;return e===Do||t!==null&&t===Do}function K(e,t){jo=Ao=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hs(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,qt(e,n)}}var gs={readContext:Za,useCallback:Po,useContext:Po,useEffect:Po,useImperativeHandle:Po,useInsertionEffect:Po,useLayoutEffect:Po,useMemo:Po,useReducer:Po,useRef:Po,useState:Po,useDebugValue:Po,useDeferredValue:Po,useTransition:Po,useMutableSource:Po,useSyncExternalStore:Po,useId:Po,unstable_isNewReconciler:!1},_s={readContext:Za,useCallback:function(e,t){return Ro().memoizedState=[e,t===void 0?null:t],e},useContext:Za,useEffect:ts,useImperativeHandle:function(e,t,n){return n=n==null?null:n.concat([e]),$o(4194308,4,as.bind(null,t,e),n)},useLayoutEffect:function(e,t){return $o(4194308,4,e,t)},useInsertionEffect:function(e,t){return $o(4,2,e,t)},useMemo:function(e,t){var n=Ro();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ro();return t=n===void 0?t:n(t),r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=ps.bind(null,Do,e),[r.memoizedState,e]},useRef:function(e){var t=Ro();return e={current:e},t.memoizedState=e},useState:Xo,useDebugValue:ss,useDeferredValue:function(e){return Ro().memoizedState=e},useTransition:function(){var e=Xo(!1),t=e[0];return e=ds.bind(null,e[1]),Ro().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var i=Do,a=Ro();if(Ea){if(n===void 0)throw Error(r(407));n=n()}else{if(n=t(),Kc===null)throw Error(r(349));Eo&30||Go(i,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ts(qo.bind(null,i,o,e),[e]),i.flags|=2048,Zo(9,Ko.bind(null,i,o,n,t),void 0,null),n},useId:function(){var e=Ro(),t=Kc.identifierPrefix;if(Ea){var n=ya,r=va;n=(r&~(1<<32-Mt(r)-1)).toString(32)+n,t=`:`+t+`R`+n,n=Mo++,0<n&&(t+=`H`+n.toString(32)),t+=`:`}else n=No++,t=`:`+t+`r`+n.toString(32)+`:`;return e.memoizedState=t},unstable_isNewReconciler:!1},vs={readContext:Za,useCallback:cs,useContext:Za,useEffect:ns,useImperativeHandle:os,useInsertionEffect:rs,useLayoutEffect:is,useMemo:ls,useReducer:Vo,useRef:Qo,useState:function(){return Vo(Bo)},useDebugValue:ss,useDeferredValue:function(e){return us(zo(),Oo.memoizedState,e)},useTransition:function(){return[Vo(Bo)[0],zo().memoizedState]},useMutableSource:Uo,useSyncExternalStore:Wo,useId:fs,unstable_isNewReconciler:!1},ys={readContext:Za,useCallback:cs,useContext:Za,useEffect:ns,useImperativeHandle:os,useInsertionEffect:rs,useLayoutEffect:is,useMemo:ls,useReducer:Ho,useRef:Qo,useState:function(){return Ho(Bo)},useDebugValue:ss,useDeferredValue:function(e){var t=zo();return Oo===null?t.memoizedState=e:us(t,Oo.memoizedState,e)},useTransition:function(){return[Ho(Bo)[0],zo().memoizedState]},useMutableSource:Uo,useSyncExternalStore:Wo,useId:fs,unstable_isNewReconciler:!1};function bs(e,t){if(e&&e.defaultProps){for(var n in t=M({},t),e=e.defaultProps,e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function xs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:M({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ss={isMounted:function(e){return(e=e._reactInternals)?ft(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=_l(),i=vl(e),a=ao(r,i);a.payload=t,n!=null&&(a.callback=n),t=oo(e,a,i),t!==null&&(yl(t,e,i,r),so(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=_l(),i=vl(e),a=ao(r,i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=oo(e,a,i),t!==null&&(yl(t,e,i,r),so(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=_l(),r=vl(e),i=ao(n,r);i.tag=2,t!=null&&(i.callback=t),t=oo(e,i,r),t!==null&&(yl(t,e,r,n),so(t,e,r))}};function Cs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Nr(n,r)||!Nr(i,a):!0}function ws(e,t,n){var r=!1,i=Ji,a=t.contextType;return typeof a==`object`&&a?a=Za(a):(i=$i(t)?Zi:Yi.current,r=t.contextTypes,a=(r=r!=null)?Qi(e,i):Ji),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ss,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function Ts(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ss.enqueueReplaceState(t,t.state,null)}function Es(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},ro(e);var a=t.contextType;typeof a==`object`&&a?i.context=Za(a):(a=$i(t)?Zi:Yi.current,i.context=Qi(e,a)),i.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a==`function`&&(xs(e,t,a,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps==`function`||typeof i.getSnapshotBeforeUpdate==`function`||typeof i.UNSAFE_componentWillMount!=`function`&&typeof i.componentWillMount!=`function`||(t=i.state,typeof i.componentWillMount==`function`&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==`function`&&i.UNSAFE_componentWillMount(),t!==i.state&&Ss.enqueueReplaceState(i,i.state,null),lo(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount==`function`&&(e.flags|=4194308)}function Ds(e,t){try{var n=``,r=t;do n+=de(r),r=r.return;while(r);var i=n}catch(e){i=`
Error generating stack: `+e.message+`
`+e.stack}return{value:e,source:t,stack:i,digest:null}}function Os(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ks(e,t){try{console.error(t.value)}catch(e){setTimeout(function(){throw e})}}var As=typeof WeakMap==`function`?WeakMap:Map;function js(e,t,n){n=ao(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){sl||(sl=!0,cl=r),ks(e,t)},n}function Ms(e,t,n){n=ao(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r==`function`){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){ks(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch==`function`&&(n.callback=function(){ks(e,t),typeof r!=`function`&&(ll===null?ll=new Set([this]):ll.add(this));var n=t.stack;this.componentDidCatch(t.value,{componentStack:n===null?``:n})}),n}function Ns(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new As;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Wl.bind(null,e,t,n),t.then(e,e))}function Ps(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t===null||t.dehydrated!==null),t)return e;e=e.return}while(e!==null);return null}function Fs(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=ao(-1,1),t.tag=2,oo(n,t,1))),n.lanes|=1),e)}var Is=C.ReactCurrentOwner,Ls=!1;function Rs(e,t,n,r){t.child=e===null?Ha(t,null,n,r):Va(t,e.child,n,r)}function zs(e,t,n,r,i){n=n.render;var a=t.ref;return Xa(t,i),r=Io(e,t,n,r,a,i),n=Lo(),e!==null&&!Ls?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,ac(e,t,i)):(Ea&&n&&Sa(t),t.flags|=1,Rs(e,t,r,i),t.child)}function Bs(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ql(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Vs(e,t,a,r,i)):(e=tu(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&i)===0){var o=a.memoizedProps;if(n=n.compare,n=n===null?Nr:n,n(o,r)&&e.ref===t.ref)return ac(e,t,i)}return t.flags|=1,e=eu(a,r),e.ref=t.ref,e.return=t,t.child=e}function Vs(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Nr(a,r)&&e.ref===t.ref)if(Ls=!1,t.pendingProps=r=a,(e.lanes&i)!==0)e.flags&131072&&(Ls=!0);else return t.lanes=e.lanes,ac(e,t,i)}return Ws(e,t,n,r,i)}function Hs(e,t,n){var r=t.pendingProps,i=r.children,a=e===null?null:e.memoizedState;if(r.mode===`hidden`)if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},H(Xc,Yc),Yc|=n;else{if(!(n&1073741824))return e=a===null?n:a.baseLanes|n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,H(Xc,Yc),Yc|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a===null?n:a.baseLanes,H(Xc,Yc),Yc|=r}else a===null?r=n:(r=a.baseLanes|n,t.memoizedState=null),H(Xc,Yc),Yc|=r;return Rs(e,t,i,n),t.child}function Us(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ws(e,t,n,r,i){var a=$i(n)?Zi:Yi.current;return a=Qi(t,a),Xa(t,i),n=Io(e,t,n,r,a,i),r=Lo(),e!==null&&!Ls?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,ac(e,t,i)):(Ea&&r&&Sa(t),t.flags|=1,Rs(e,t,n,i),t.child)}function Gs(e,t,n,r,i){if($i(n)){var a=!0;ra(t)}else a=!1;if(Xa(t,i),t.stateNode===null)ic(e,t),ws(t,n,r),Es(t,n,r,i),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var c=o.context,l=n.contextType;typeof l==`object`&&l?l=Za(l):(l=$i(n)?Zi:Yi.current,l=Qi(t,l));var u=n.getDerivedStateFromProps,d=typeof u==`function`||typeof o.getSnapshotBeforeUpdate==`function`;d||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==r||c!==l)&&Ts(t,o,r,l),no=!1;var f=t.memoizedState;o.state=f,lo(t,r,o,i),c=t.memoizedState,s!==r||f!==c||Xi.current||no?(typeof u==`function`&&(xs(t,n,u,r),c=t.memoizedState),(s=no||Cs(t,n,s,r,f,c,l))?(d||typeof o.UNSAFE_componentWillMount!=`function`&&typeof o.componentWillMount!=`function`||(typeof o.componentWillMount==`function`&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount==`function`&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount==`function`&&(t.flags|=4194308)):(typeof o.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),o.props=r,o.state=c,o.context=l,r=s):(typeof o.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,io(e,t),s=t.memoizedProps,l=t.type===t.elementType?s:bs(t.type,s),o.props=l,d=t.pendingProps,f=o.context,c=n.contextType,typeof c==`object`&&c?c=Za(c):(c=$i(n)?Zi:Yi.current,c=Qi(t,c));var p=n.getDerivedStateFromProps;(u=typeof p==`function`||typeof o.getSnapshotBeforeUpdate==`function`)||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==d||f!==c)&&Ts(t,o,r,c),no=!1,f=t.memoizedState,o.state=f,lo(t,r,o,i);var m=t.memoizedState;s!==d||f!==m||Xi.current||no?(typeof p==`function`&&(xs(t,n,p,r),m=t.memoizedState),(l=no||Cs(t,n,l,r,f,m,c)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!=`function`&&typeof o.componentWillUpdate!=`function`||(typeof o.componentWillUpdate==`function`&&o.componentWillUpdate(r,m,c),typeof o.UNSAFE_componentWillUpdate==`function`&&o.UNSAFE_componentWillUpdate(r,m,c)),typeof o.componentDidUpdate==`function`&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=m),o.props=r,o.state=m,o.context=c,r=l):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return Ks(e,t,n,r,a,i)}function Ks(e,t,n,r,i,a){Us(e,t);var o=(t.flags&128)!=0;if(!r&&!o)return i&&ia(t,n,!1),ac(e,t,a);r=t.stateNode,Is.current=t;var s=o&&typeof n.getDerivedStateFromError!=`function`?null:r.render();return t.flags|=1,e!==null&&o?(t.child=Va(t,e.child,null,a),t.child=Va(t,null,s,a)):Rs(e,t,s,a),t.memoizedState=r.state,i&&ia(t,n,!0),t.child}function qs(e){var t=e.stateNode;t.pendingContext?ta(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ta(e,t.context,!1),go(e,t.containerInfo)}function Js(e,t,n,r,i){return Pa(),Fa(i),t.flags|=256,Rs(e,t,n,r),t.child}var Ys={dehydrated:null,treeContext:null,retryLane:0};function Xs(e){return{baseLanes:e,cachePool:null,transitions:null}}function Zs(e,t,n){var r=t.pendingProps,i=bo.current,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!=0),s?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),H(bo,i&1),e===null)return ja(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data===`$!`?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,a?(r=t.mode,a=t.child,o={mode:`hidden`,children:o},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=ru(o,r,0,null),e=nu(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Xs(n),t.memoizedState=Ys,e):Qs(t,o));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return ec(e,t,o,r,s,i,n);if(a){a=r.fallback,o=t.mode,i=e.child,s=i.sibling;var c={mode:`hidden`,children:r.children};return!(o&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=eu(i,c),r.subtreeFlags=i.subtreeFlags&14680064),s===null?(a=nu(a,o,n,null),a.flags|=2):a=eu(s,a),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,o=e.child.memoizedState,o=o===null?Xs(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=e.childLanes&~n,t.memoizedState=Ys,r}return a=e.child,e=a.sibling,r=eu(a,{mode:`visible`,children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Qs(e,t){return t=ru({mode:`visible`,children:t},e.mode,0,null),t.return=e,e.child=t}function $s(e,t,n,r){return r!==null&&Fa(r),Va(t,e.child,null,n),e=Qs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ec(e,t,n,i,a,o,s){if(n)return t.flags&256?(t.flags&=-257,i=Os(Error(r(422))),$s(e,t,s,i)):t.memoizedState===null?(o=i.fallback,a=t.mode,i=ru({mode:`visible`,children:i.children},a,0,null),o=nu(o,a,s,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,t.mode&1&&Va(t,e.child,null,s),t.child.memoizedState=Xs(s),t.memoizedState=Ys,o):(t.child=e.child,t.flags|=128,null);if(!(t.mode&1))return $s(e,t,s,null);if(a.data===`$!`){if(i=a.nextSibling&&a.nextSibling.dataset,i)var c=i.dgst;return i=c,o=Error(r(419)),i=Os(o,i,void 0),$s(e,t,s,i)}if(c=(s&e.childLanes)!==0,Ls||c){if(i=Kc,i!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(i.suspendedLanes|s))===0?a:0,a!==0&&a!==o.retryLane&&(o.retryLane=a,to(e,a),yl(i,e,a,-1))}return Nl(),i=Os(Error(r(421))),$s(e,t,s,i)}return a.data===`$?`?(t.flags|=128,t.child=e.child,t=Kl.bind(null,e),a._reactRetry=t,null):(e=o.treeContext,Ta=Mi(a.nextSibling),wa=t,Ea=!0,Da=null,e!==null&&(ha[ga++]=va,ha[ga++]=ya,ha[ga++]=_a,va=e.id,ya=e.overflow,_a=t),t=Qs(t,i.children),t.flags|=4096,t)}function tc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ya(e.return,t,n)}function nc(e,t,n,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=i)}function rc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(Rs(e,t,r.children,n),r=bo.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&tc(e,n,t);else if(e.tag===19)tc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(H(bo,r),!(t.mode&1))t.memoizedState=null;else switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&xo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),nc(t,!1,i,n,a);break;case`backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&xo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}nc(t,!0,n,null,a);break;case`together`:nc(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ic(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function ac(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),$c|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,n=eu(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=eu(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function oc(e,t,n){switch(t.tag){case 3:qs(t),Pa();break;case 5:vo(t);break;case 1:$i(t.type)&&ra(t);break;case 4:go(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;H(Ua,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(H(bo,bo.current&1),e=ac(e,t,n),e===null?null:e.sibling):Zs(e,t,n):(H(bo,bo.current&1),t.flags|=128,null);H(bo,bo.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return rc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),H(bo,bo.current),r)break;return null;case 22:case 23:return t.lanes=0,Hs(e,t,n)}return ac(e,t,n)}var sc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},cc=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,ho(po.current);var o=null;switch(n){case`input`:i=ye(e,i),r=ye(e,r),o=[];break;case`select`:i=M({},i,{value:void 0}),r=M({},r,{value:void 0}),o=[];break;case`textarea`:i=De(e,i),r=De(e,r),o=[];break;default:typeof i.onClick!=`function`&&typeof r.onClick==`function`&&(e.onclick=Si)}Ve(n,r);var s;for(u in n=null,i)if(!r.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null)if(u===`style`){var c=i[u];for(s in c)c.hasOwnProperty(s)&&(n||={},n[s]=``)}else u!==`dangerouslySetInnerHTML`&&u!==`children`&&u!==`suppressContentEditableWarning`&&u!==`suppressHydrationWarning`&&u!==`autoFocus`&&(a.hasOwnProperty(u)?o||=[]:(o||=[]).push(u,null));for(u in r){var l=r[u];if(c=i?.[u],r.hasOwnProperty(u)&&l!==c&&(l!=null||c!=null))if(u===`style`)if(c){for(s in c)!c.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||={},n[s]=``);for(s in l)l.hasOwnProperty(s)&&c[s]!==l[s]&&(n||={},n[s]=l[s])}else n||(o||=[],o.push(u,n)),n=l;else u===`dangerouslySetInnerHTML`?(l=l?l.__html:void 0,c=c?c.__html:void 0,l!=null&&c!==l&&(o||=[]).push(u,l)):u===`children`?typeof l!=`string`&&typeof l!=`number`||(o||=[]).push(u,``+l):u!==`suppressContentEditableWarning`&&u!==`suppressHydrationWarning`&&(a.hasOwnProperty(u)?(l!=null&&u===`onScroll`&&z(`scroll`,e),o||c===l||(o=[])):(o||=[]).push(u,l))}n&&(o||=[]).push(`style`,n);var u=o;(t.updateQueue=u)&&(t.flags|=4)}},lc=function(e,t,n,r){n!==r&&(t.flags|=4)};function uc(e,t){if(!Ea)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function dc(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function fc(e,t,n){var i=t.pendingProps;switch(Ca(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dc(t),null;case 1:return $i(t.type)&&ea(),dc(t),null;case 3:return i=t.stateNode,_o(),V(Xi),V(Yi),Co(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(U(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Da!==null&&(Cl(Da),Da=null))),dc(t),null;case 5:yo(t);var o=ho(mo.current);if(n=t.type,e!==null&&t.stateNode!=null)cc(e,t,n,i,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!i){if(t.stateNode===null)throw Error(r(166));return dc(t),null}if(e=ho(po.current),U(t)){i=t.stateNode,n=t.type;var s=t.memoizedProps;switch(i[Fi]=t,i[Ii]=s,e=(t.mode&1)!=0,n){case`dialog`:z(`cancel`,i),z(`close`,i);break;case`iframe`:case`object`:case`embed`:z(`load`,i);break;case`video`:case`audio`:for(o=0;o<oi.length;o++)z(oi[o],i);break;case`source`:z(`error`,i);break;case`img`:case`image`:case`link`:z(`error`,i),z(`load`,i);break;case`details`:z(`toggle`,i);break;case`input`:be(i,s),z(`invalid`,i);break;case`select`:i._wrapperState={wasMultiple:!!s.multiple},z(`invalid`,i);break;case`textarea`:Oe(i,s),z(`invalid`,i)}for(var c in Ve(n,s),o=null,s)if(s.hasOwnProperty(c)){var l=s[c];c===`children`?typeof l==`string`?i.textContent!==l&&(!0!==s.suppressHydrationWarning&&xi(i.textContent,l,e),o=[`children`,l]):typeof l==`number`&&i.textContent!==``+l&&(!0!==s.suppressHydrationWarning&&xi(i.textContent,l,e),o=[`children`,``+l]):a.hasOwnProperty(c)&&l!=null&&c===`onScroll`&&z(`scroll`,i)}switch(n){case`input`:N(i),Ce(i,s,!0);break;case`textarea`:N(i),Ae(i);break;case`select`:case`option`:break;default:typeof s.onClick==`function`&&(i.onclick=Si)}i=o,t.updateQueue=i,i!==null&&(t.flags|=4)}else{c=o.nodeType===9?o:o.ownerDocument,e===`http://www.w3.org/1999/xhtml`&&(e=je(n)),e===`http://www.w3.org/1999/xhtml`?n===`script`?(e=c.createElement(`div`),e.innerHTML=`<script><\/script>`,e=e.removeChild(e.firstChild)):typeof i.is==`string`?e=c.createElement(n,{is:i.is}):(e=c.createElement(n),n===`select`&&(c=e,i.multiple?c.multiple=!0:i.size&&(c.size=i.size))):e=c.createElementNS(e,n),e[Fi]=t,e[Ii]=i,sc(e,t,!1,!1),t.stateNode=e;a:{switch(c=He(n,i),n){case`dialog`:z(`cancel`,e),z(`close`,e),o=i;break;case`iframe`:case`object`:case`embed`:z(`load`,e),o=i;break;case`video`:case`audio`:for(o=0;o<oi.length;o++)z(oi[o],e);o=i;break;case`source`:z(`error`,e),o=i;break;case`img`:case`image`:case`link`:z(`error`,e),z(`load`,e),o=i;break;case`details`:z(`toggle`,e),o=i;break;case`input`:be(e,i),o=ye(e,i),z(`invalid`,e);break;case`option`:o=i;break;case`select`:e._wrapperState={wasMultiple:!!i.multiple},o=M({},i,{value:void 0}),z(`invalid`,e);break;case`textarea`:Oe(e,i),o=De(e,i),z(`invalid`,e);break;default:o=i}for(s in Ve(n,o),l=o,l)if(l.hasOwnProperty(s)){var u=l[s];s===`style`?ze(e,u):s===`dangerouslySetInnerHTML`?(u=u?u.__html:void 0,u!=null&&Pe(e,u)):s===`children`?typeof u==`string`?(n!==`textarea`||u!==``)&&Fe(e,u):typeof u==`number`&&Fe(e,``+u):s!==`suppressContentEditableWarning`&&s!==`suppressHydrationWarning`&&s!==`autoFocus`&&(a.hasOwnProperty(s)?u!=null&&s===`onScroll`&&z(`scroll`,e):u!=null&&S(e,s,u,c))}switch(n){case`input`:N(e),Ce(e,i,!1);break;case`textarea`:N(e),Ae(e);break;case`option`:i.value!=null&&e.setAttribute(`value`,``+me(i.value));break;case`select`:e.multiple=!!i.multiple,s=i.value,s==null?i.defaultValue!=null&&Ee(e,!!i.multiple,i.defaultValue,!0):Ee(e,!!i.multiple,s,!1);break;default:typeof o.onClick==`function`&&(e.onclick=Si)}switch(n){case`button`:case`input`:case`select`:case`textarea`:i=!!i.autoFocus;break a;case`img`:i=!0;break a;default:i=!1}}i&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return dc(t),null;case 6:if(e&&t.stateNode!=null)lc(e,t,e.memoizedProps,i);else{if(typeof i!=`string`&&t.stateNode===null)throw Error(r(166));if(n=ho(mo.current),ho(po.current),U(t)){if(i=t.stateNode,n=t.memoizedProps,i[Fi]=t,(s=i.nodeValue!==n)&&(e=wa,e!==null))switch(e.tag){case 3:xi(i.nodeValue,n,(e.mode&1)!=0);break;case 5:!0!==e.memoizedProps.suppressHydrationWarning&&xi(i.nodeValue,n,(e.mode&1)!=0)}s&&(t.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Fi]=t,t.stateNode=i}return dc(t),null;case 13:if(V(bo),i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Ea&&Ta!==null&&t.mode&1&&!(t.flags&128))Na(),Pa(),t.flags|=98560,s=!1;else if(s=U(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(r(318));if(s=t.memoizedState,s=s===null?null:s.dehydrated,!s)throw Error(r(317));s[Fi]=t}else Pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;dc(t),s=!1}else Da!==null&&(Cl(Da),Da=null),s=!0;if(!s)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(t.child.flags|=8192,t.mode&1&&(e===null||bo.current&1?Zc===0&&(Zc=3):Nl())),t.updateQueue!==null&&(t.flags|=4),dc(t),null);case 4:return _o(),e===null&&di(t.stateNode.containerInfo),dc(t),null;case 10:return Ja(t.type._context),dc(t),null;case 17:return $i(t.type)&&ea(),dc(t),null;case 19:if(V(bo),s=t.memoizedState,s===null)return dc(t),null;if(i=(t.flags&128)!=0,c=s.rendering,c===null)if(i)uc(s,!1);else{if(Zc!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(c=xo(e),c!==null){for(t.flags|=128,uc(s,!1),i=c.updateQueue,i!==null&&(t.updateQueue=i,t.flags|=4),t.subtreeFlags=0,i=n,n=t.child;n!==null;)s=n,e=i,s.flags&=14680066,c=s.alternate,c===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=c.childLanes,s.lanes=c.lanes,s.child=c.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=c.memoizedProps,s.memoizedState=c.memoizedState,s.updateQueue=c.updateQueue,s.type=c.type,e=c.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return H(bo,bo.current&1|2),t.child}e=e.sibling}s.tail!==null&&St()>al&&(t.flags|=128,i=!0,uc(s,!1),t.lanes=4194304)}else{if(!i)if(e=xo(c),e!==null){if(t.flags|=128,i=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),uc(s,!0),s.tail===null&&s.tailMode===`hidden`&&!c.alternate&&!Ea)return dc(t),null}else 2*St()-s.renderingStartTime>al&&n!==1073741824&&(t.flags|=128,i=!0,uc(s,!1),t.lanes=4194304);s.isBackwards?(c.sibling=t.child,t.child=c):(n=s.last,n===null?t.child=c:n.sibling=c,s.last=c)}return s.tail===null?(dc(t),null):(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=St(),t.sibling=null,n=bo.current,H(bo,i?n&1|2:n&1),t);case 22:case 23:return kl(),i=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(t.flags|=8192),i&&t.mode&1?Yc&1073741824&&(dc(t),t.subtreeFlags&6&&(t.flags|=8192)):dc(t),null;case 24:return null;case 25:return null}throw Error(r(156,t.tag))}function pc(e,t){switch(Ca(t),t.tag){case 1:return $i(t.type)&&ea(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _o(),V(Xi),V(Yi),Co(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return yo(t),null;case 13:if(V(bo),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));Pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return V(bo),null;case 4:return _o(),null;case 10:return Ja(t.type._context),null;case 22:case 23:return kl(),null;case 24:return null;default:return null}}var mc=!1,hc=!1,gc=typeof WeakSet==`function`?WeakSet:Set,q=null;function _c(e,t){var n=e.ref;if(n!==null)if(typeof n==`function`)try{n(null)}catch(n){Ul(e,t,n)}else n.current=null}function vc(e,t,n){try{n()}catch(n){Ul(e,t,n)}}var yc=!1;function bc(e,t){if(Ci=bn,e=Lr(),Rr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(wi={focusedElem:e,selectionRange:n},bn=!1,q=t;q!==null;)if(t=q,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,q=e;else for(;q!==null;){t=q;try{var h=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(h!==null){var g=h.memoizedProps,_=h.memoizedState,v=t.stateNode;v.__reactInternalSnapshotBeforeUpdate=v.getSnapshotBeforeUpdate(t.elementType===t.type?g:bs(t.type,g),_)}break;case 3:var y=t.stateNode.containerInfo;y.nodeType===1?y.textContent=``:y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(r(163))}}catch(e){Ul(t,t.return,e)}if(e=t.sibling,e!==null){e.return=t.return,q=e;break}q=t.return}return h=yc,yc=!1,h}function xc(e,t,n){var r=t.updateQueue;if(r=r===null?null:r.lastEffect,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&vc(t,n,a)}i=i.next}while(i!==r)}}function Sc(e,t){if(t=t.updateQueue,t=t===null?null:t.lastEffect,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Cc(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t==`function`?t(e):t.current=e}}function wc(e){var t=e.alternate;t!==null&&(e.alternate=null,wc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Fi],delete t[Ii],delete t[Ri],delete t[zi],delete t[Bi])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Tc(e){return e.tag===5||e.tag===3||e.tag===4}function Ec(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Tc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Dc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Si));else if(r!==4&&(e=e.child,e!==null))for(Dc(e,t,n),e=e.sibling;e!==null;)Dc(e,t,n),e=e.sibling}function Oc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Oc(e,t,n),e=e.sibling;e!==null;)Oc(e,t,n),e=e.sibling}var kc=null,Ac=!1;function jc(e,t,n){for(n=n.child;n!==null;)Mc(e,t,n),n=n.sibling}function Mc(e,t,n){if(At&&typeof At.onCommitFiberUnmount==`function`)try{At.onCommitFiberUnmount(kt,n)}catch{}switch(n.tag){case 5:hc||_c(n,t);case 6:var r=kc,i=Ac;kc=null,jc(e,t,n),kc=r,Ac=i,kc!==null&&(Ac?(e=kc,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):kc.removeChild(n.stateNode));break;case 18:kc!==null&&(Ac?(e=kc,n=n.stateNode,e.nodeType===8?ji(e.parentNode,n):e.nodeType===1&&ji(e,n),vn(e)):ji(kc,n.stateNode));break;case 4:r=kc,i=Ac,kc=n.stateNode.containerInfo,Ac=!0,jc(e,t,n),kc=r,Ac=i;break;case 0:case 11:case 14:case 15:if(!hc&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&vc(n,t,o),i=i.next}while(i!==r)}jc(e,t,n);break;case 1:if(!hc&&(_c(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(e){Ul(n,t,e)}jc(e,t,n);break;case 21:jc(e,t,n);break;case 22:n.mode&1?(hc=(r=hc)||n.memoizedState!==null,jc(e,t,n),hc=r):jc(e,t,n);break;default:jc(e,t,n)}}function Nc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new gc),t.forEach(function(t){var r=ql.bind(null,e,t);n.has(t)||(n.add(t),t.then(r,r))})}}function Pc(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];try{var o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 5:kc=c.stateNode,Ac=!1;break a;case 3:kc=c.stateNode.containerInfo,Ac=!0;break a;case 4:kc=c.stateNode.containerInfo,Ac=!0;break a}c=c.return}if(kc===null)throw Error(r(160));Mc(o,s,a),kc=null,Ac=!1;var l=a.alternate;l!==null&&(l.return=null),a.return=null}catch(e){Ul(a,t,e)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Fc(t,e),t=t.sibling}function Fc(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Pc(t,e),Ic(e),i&4){try{xc(3,e,e.return),Sc(3,e)}catch(t){Ul(e,e.return,t)}try{xc(5,e,e.return)}catch(t){Ul(e,e.return,t)}}break;case 1:Pc(t,e),Ic(e),i&512&&n!==null&&_c(n,n.return);break;case 5:if(Pc(t,e),Ic(e),i&512&&n!==null&&_c(n,n.return),e.flags&32){var a=e.stateNode;try{Fe(a,``)}catch(t){Ul(e,e.return,t)}}if(i&4&&(a=e.stateNode,a!=null)){var o=e.memoizedProps,s=n===null?o:n.memoizedProps,c=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{c===`input`&&o.type===`radio`&&o.name!=null&&xe(a,o),He(c,s);var u=He(c,o);for(s=0;s<l.length;s+=2){var d=l[s],f=l[s+1];d===`style`?ze(a,f):d===`dangerouslySetInnerHTML`?Pe(a,f):d===`children`?Fe(a,f):S(a,d,f,u)}switch(c){case`input`:Se(a,o);break;case`textarea`:ke(a,o);break;case`select`:var p=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var m=o.value;m==null?p!==!!o.multiple&&(o.defaultValue==null?Ee(a,!!o.multiple,o.multiple?[]:``,!1):Ee(a,!!o.multiple,o.defaultValue,!0)):Ee(a,!!o.multiple,m,!1)}a[Ii]=o}catch(t){Ul(e,e.return,t)}}break;case 6:if(Pc(t,e),Ic(e),i&4){if(e.stateNode===null)throw Error(r(162));a=e.stateNode,o=e.memoizedProps;try{a.nodeValue=o}catch(t){Ul(e,e.return,t)}}break;case 3:if(Pc(t,e),Ic(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{vn(t.containerInfo)}catch(t){Ul(e,e.return,t)}break;case 4:Pc(t,e),Ic(e);break;case 13:Pc(t,e),Ic(e),a=e.child,a.flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(il=St())),i&4&&Nc(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(hc=(u=hc)||d,Pc(t,e),hc=u):Pc(t,e),Ic(e),i&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(q=e,d=e.child;d!==null;){for(f=q=d;q!==null;){switch(p=q,m=p.child,p.tag){case 0:case 11:case 14:case 15:xc(4,p,p.return);break;case 1:_c(p,p.return);var h=p.stateNode;if(typeof h.componentWillUnmount==`function`){i=p,n=p.return;try{t=i,h.props=t.memoizedProps,h.state=t.memoizedState,h.componentWillUnmount()}catch(e){Ul(i,n,e)}}break;case 5:_c(p,p.return);break;case 22:if(p.memoizedState!==null){Bc(f);continue}}m===null?Bc(f):(m.return=p,q=m)}d=d.sibling}a:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{a=f.stateNode,u?(o=a.style,typeof o.setProperty==`function`?o.setProperty(`display`,`none`,`important`):o.display=`none`):(c=f.stateNode,l=f.memoizedProps.style,s=l!=null&&l.hasOwnProperty(`display`)?l.display:null,c.style.display=Re(`display`,s))}catch(t){Ul(e,e.return,t)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?``:f.memoizedProps}catch(t){Ul(e,e.return,t)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break a;for(;f.sibling===null;){if(f.return===null||f.return===e)break a;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Pc(t,e),Ic(e),i&4&&Nc(e);break;case 21:break;default:Pc(t,e),Ic(e)}}function Ic(e){var t=e.flags;if(t&2){try{a:{for(var n=e.return;n!==null;){if(Tc(n)){var i=n;break a}n=n.return}throw Error(r(160))}switch(i.tag){case 5:var a=i.stateNode;i.flags&32&&(Fe(a,``),i.flags&=-33),Oc(e,Ec(e),a);break;case 3:case 4:var o=i.stateNode.containerInfo;Dc(e,Ec(e),o);break;default:throw Error(r(161))}}catch(t){Ul(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Lc(e,t,n){q=e,Rc(e,t,n)}function Rc(e,t,n){for(var r=(e.mode&1)!=0;q!==null;){var i=q,a=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||mc;if(!o){var s=i.alternate,c=s!==null&&s.memoizedState!==null||hc;s=mc;var l=hc;if(mc=o,(hc=c)&&!l)for(q=i;q!==null;)o=q,c=o.child,o.tag===22&&o.memoizedState!==null||c===null?Vc(i):(c.return=o,q=c);for(;a!==null;)q=a,Rc(a,t,n),a=a.sibling;q=i,mc=s,hc=l}zc(e,t,n)}else i.subtreeFlags&8772&&a!==null?(a.return=i,q=a):zc(e,t,n)}}function zc(e){for(;q!==null;){var t=q;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:hc||Sc(5,t);break;case 1:var i=t.stateNode;if(t.flags&4&&!hc)if(n===null)i.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:bs(t.type,n.memoizedProps);i.componentDidUpdate(a,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&uo(t,o,i);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}uo(t,s,n)}break;case 5:var c=t.stateNode;if(n===null&&t.flags&4){n=c;var l=t.memoizedProps;switch(t.type){case`button`:case`input`:case`select`:case`textarea`:l.autoFocus&&n.focus();break;case`img`:l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&vn(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(r(163))}hc||t.flags&512&&Cc(t)}catch(e){Ul(t,t.return,e)}}if(t===e){q=null;break}if(n=t.sibling,n!==null){n.return=t.return,q=n;break}q=t.return}}function Bc(e){for(;q!==null;){var t=q;if(t===e){q=null;break}var n=t.sibling;if(n!==null){n.return=t.return,q=n;break}q=t.return}}function Vc(e){for(;q!==null;){var t=q;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Sc(4,t)}catch(e){Ul(t,n,e)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount==`function`){var i=t.return;try{r.componentDidMount()}catch(e){Ul(t,i,e)}}var a=t.return;try{Cc(t)}catch(e){Ul(t,a,e)}break;case 5:var o=t.return;try{Cc(t)}catch(e){Ul(t,o,e)}}}catch(e){Ul(t,t.return,e)}if(t===e){q=null;break}var s=t.sibling;if(s!==null){s.return=t.return,q=s;break}q=t.return}}var Hc=Math.ceil,Uc=C.ReactCurrentDispatcher,Wc=C.ReactCurrentOwner,Gc=C.ReactCurrentBatchConfig,J=0,Kc=null,qc=null,Jc=0,Yc=0,Xc=qi(0),Zc=0,Qc=null,$c=0,el=0,tl=0,nl=null,rl=null,il=0,al=1/0,ol=null,sl=!1,cl=null,ll=null,ul=!1,dl=null,fl=0,pl=0,ml=null,hl=-1,gl=0;function _l(){return J&6?St():hl===-1?hl=St():hl}function vl(e){return e.mode&1?J&2&&Jc!==0?Jc&-Jc:Ia.transition===null?(e=P,e===0?(e=window.event,e=e===void 0?16:En(e.type),e):e):(gl===0&&(gl=Ut()),gl):1}function yl(e,t,n,i){if(50<pl)throw pl=0,ml=null,Error(r(185));Gt(e,n,i),(!(J&2)||e!==Kc)&&(e===Kc&&(!(J&2)&&(el|=n),Zc===4&&Tl(e,Jc)),bl(e,i),n===1&&J===0&&!(t.mode&1)&&(al=St()+500,oa&&ua()))}function bl(e,t){var n=e.callbackNode;Vt(e,t);var r=zt(e,e===Kc?Jc:0);if(r===0)n!==null&&yt(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&yt(n),t===1)e.tag===0?la(El.bind(null,e)):ca(El.bind(null,e)),ki(function(){!(J&6)&&ua()}),n=null;else{switch(Jt(r)){case 1:n=wt;break;case 4:n=Tt;break;case 16:n=Et;break;case 536870912:n=Ot;break;default:n=Et}n=Yl(n,xl.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function xl(e,t){if(hl=-1,gl=0,J&6)throw Error(r(327));var n=e.callbackNode;if(Vl()&&e.callbackNode!==n)return null;var i=zt(e,e===Kc?Jc:0);if(i===0)return null;if(i&30||(i&e.expiredLanes)!==0||t)t=Pl(e,i);else{t=i;var a=J;J|=2;var o=Ml();(Kc!==e||Jc!==t)&&(ol=null,al=St()+500,Al(e,t));do try{Il();break}catch(t){jl(e,t)}while(1);qa(),Uc.current=o,J=a,qc===null?(Kc=null,Jc=0,t=Zc):t=0}if(t!==0){if(t===2&&(a=Ht(e),a!==0&&(i=a,t=Sl(e,a))),t===1)throw n=Qc,Al(e,0),Tl(e,i),bl(e,St()),n;if(t===6)Tl(e,i);else{if(a=e.current.alternate,!(i&30)&&!wl(a)&&(t=Pl(e,i),t===2&&(o=Ht(e),o!==0&&(i=o,t=Sl(e,o))),t===1))throw n=Qc,Al(e,0),Tl(e,i),bl(e,St()),n;switch(e.finishedWork=a,e.finishedLanes=i,t){case 0:case 1:throw Error(r(345));case 2:zl(e,rl,ol);break;case 3:if(Tl(e,i),(i&130023424)===i&&(t=il+500-St(),10<t)){if(zt(e,0)!==0)break;if(a=e.suspendedLanes,(a&i)!==i){_l(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Ei(zl.bind(null,e,rl,ol),t);break}zl(e,rl,ol);break;case 4:if(Tl(e,i),(i&4194240)===i)break;for(t=e.eventTimes,a=-1;0<i;){var s=31-Mt(i);o=1<<s,s=t[s],s>a&&(a=s),i&=~o}if(i=a,i=St()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Hc(i/1960))-i,10<i){e.timeoutHandle=Ei(zl.bind(null,e,rl,ol),i);break}zl(e,rl,ol);break;case 5:zl(e,rl,ol);break;default:throw Error(r(329))}}}return bl(e,St()),e.callbackNode===n?xl.bind(null,e):null}function Sl(e,t){var n=nl;return e.current.memoizedState.isDehydrated&&(Al(e,t).flags|=256),e=Pl(e,t),e!==2&&(t=rl,rl=n,t!==null&&Cl(t)),e}function Cl(e){rl===null?rl=e:rl.push.apply(rl,e)}function wl(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Mr(a(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Tl(e,t){for(t&=~tl,t&=~el,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Mt(t),r=1<<n;e[n]=-1,t&=~r}}function El(e){if(J&6)throw Error(r(327));Vl();var t=zt(e,0);if(!(t&1))return bl(e,St()),null;var n=Pl(e,t);if(e.tag!==0&&n===2){var i=Ht(e);i!==0&&(t=i,n=Sl(e,i))}if(n===1)throw n=Qc,Al(e,0),Tl(e,t),bl(e,St()),n;if(n===6)throw Error(r(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,zl(e,rl,ol),bl(e,St()),null}function Dl(e,t){var n=J;J|=1;try{return e(t)}finally{J=n,J===0&&(al=St()+500,oa&&ua())}}function Ol(e){dl!==null&&dl.tag===0&&!(J&6)&&Vl();var t=J;J|=1;var n=Gc.transition,r=P;try{if(Gc.transition=null,P=1,e)return e()}finally{P=r,Gc.transition=n,J=t,!(J&6)&&ua()}}function kl(){Yc=Xc.current,V(Xc)}function Al(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Di(n)),qc!==null)for(n=qc.return;n!==null;){var r=n;switch(Ca(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ea();break;case 3:_o(),V(Xi),V(Yi),Co();break;case 5:yo(r);break;case 4:_o();break;case 13:V(bo);break;case 19:V(bo);break;case 10:Ja(r.type._context);break;case 22:case 23:kl()}n=n.return}if(Kc=e,qc=e=eu(e.current,null),Jc=Yc=t,Zc=0,Qc=null,tl=el=$c=0,rl=nl=null,Qa!==null){for(t=0;t<Qa.length;t++)if(n=Qa[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,a=n.pending;if(a!==null){var o=a.next;a.next=i,r.next=o}n.pending=r}Qa=null}return e}function jl(e,t){do{var n=qc;try{if(qa(),wo.current=gs,Ao){for(var i=Do.memoizedState;i!==null;){var a=i.queue;a!==null&&(a.pending=null),i=i.next}Ao=!1}if(Eo=0,ko=Oo=Do=null,jo=!1,Mo=0,Wc.current=null,n===null||n.return===null){Zc=1,Qc=t,qc=null;break}a:{var o=e,s=n.return,c=n,l=t;if(t=Jc,c.flags|=32768,typeof l==`object`&&l&&typeof l.then==`function`){var u=l,d=c,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var p=d.alternate;p?(d.updateQueue=p.updateQueue,d.memoizedState=p.memoizedState,d.lanes=p.lanes):(d.updateQueue=null,d.memoizedState=null)}var m=Ps(s);if(m!==null){m.flags&=-257,Fs(m,s,c,o,t),m.mode&1&&Ns(o,u,t),t=m,l=u;var h=t.updateQueue;if(h===null){var g=new Set;g.add(l),t.updateQueue=g}else h.add(l);break a}else{if(!(t&1)){Ns(o,u,t),Nl();break a}l=Error(r(426))}}else if(Ea&&c.mode&1){var _=Ps(s);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Fs(_,s,c,o,t),Fa(Ds(l,c));break a}}o=l=Ds(l,c),Zc!==4&&(Zc=2),nl===null?nl=[o]:nl.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var v=js(o,l,t);co(o,v);break a;case 1:c=l;var y=o.type,b=o.stateNode;if(!(o.flags&128)&&(typeof y.getDerivedStateFromError==`function`||b!==null&&typeof b.componentDidCatch==`function`&&(ll===null||!ll.has(b)))){o.flags|=65536,t&=-t,o.lanes|=t;var x=Ms(o,c,t);co(o,x);break a}}o=o.return}while(o!==null)}Rl(n)}catch(e){t=e,qc===n&&n!==null&&(qc=n=n.return);continue}break}while(1)}function Ml(){var e=Uc.current;return Uc.current=gs,e===null?gs:e}function Nl(){(Zc===0||Zc===3||Zc===2)&&(Zc=4),Kc===null||!($c&268435455)&&!(el&268435455)||Tl(Kc,Jc)}function Pl(e,t){var n=J;J|=2;var i=Ml();(Kc!==e||Jc!==t)&&(ol=null,Al(e,t));do try{Fl();break}catch(t){jl(e,t)}while(1);if(qa(),J=n,Uc.current=i,qc!==null)throw Error(r(261));return Kc=null,Jc=0,Zc}function Fl(){for(;qc!==null;)Ll(qc)}function Il(){for(;qc!==null&&!bt();)Ll(qc)}function Ll(e){var t=Jl(e.alternate,e,Yc);e.memoizedProps=e.pendingProps,t===null?Rl(e):qc=t,Wc.current=null}function Rl(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=pc(n,t),n!==null){n.flags&=32767,qc=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Zc=6,qc=null;return}}else if(n=fc(n,t,Yc),n!==null){qc=n;return}if(t=t.sibling,t!==null){qc=t;return}qc=t=e}while(t!==null);Zc===0&&(Zc=5)}function zl(e,t,n){var r=P,i=Gc.transition;try{Gc.transition=null,P=1,Bl(e,t,n,r)}finally{Gc.transition=i,P=r}return null}function Bl(e,t,n,i){do Vl();while(dl!==null);if(J&6)throw Error(r(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(r(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Kt(e,o),e===Kc&&(qc=Kc=null,Jc=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ul||(ul=!0,Yl(Et,function(){return Vl(),null})),o=(n.flags&15990)!=0,n.subtreeFlags&15990||o){o=Gc.transition,Gc.transition=null;var s=P;P=1;var c=J;J|=4,Wc.current=null,bc(e,n),Fc(n,e),zr(wi),bn=!!Ci,wi=Ci=null,e.current=n,Lc(n,e,a),xt(),J=c,P=s,Gc.transition=o}else e.current=n;if(ul&&(ul=!1,dl=e,fl=a),o=e.pendingLanes,o===0&&(ll=null),jt(n.stateNode,i),bl(e,St()),t!==null)for(i=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],i(a.value,{componentStack:a.stack,digest:a.digest});if(sl)throw sl=!1,e=cl,cl=null,e;return fl&1&&e.tag!==0&&Vl(),o=e.pendingLanes,o&1?e===ml?pl++:(pl=0,ml=e):pl=0,ua(),null}function Vl(){if(dl!==null){var e=Jt(fl),t=Gc.transition,n=P;try{if(Gc.transition=null,P=16>e?16:e,dl===null)var i=!1;else{if(e=dl,dl=null,fl=0,J&6)throw Error(r(331));var a=J;for(J|=4,q=e.current;q!==null;){var o=q,s=o.child;if(q.flags&16){var c=o.deletions;if(c!==null){for(var l=0;l<c.length;l++){var u=c[l];for(q=u;q!==null;){var d=q;switch(d.tag){case 0:case 11:case 15:xc(8,d,o)}var f=d.child;if(f!==null)f.return=d,q=f;else for(;q!==null;){d=q;var p=d.sibling,m=d.return;if(wc(d),d===u){q=null;break}if(p!==null){p.return=m,q=p;break}q=m}}}var h=o.alternate;if(h!==null){var g=h.child;if(g!==null){h.child=null;do{var _=g.sibling;g.sibling=null,g=_}while(g!==null)}}q=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,q=s;else b:for(;q!==null;){if(o=q,o.flags&2048)switch(o.tag){case 0:case 11:case 15:xc(9,o,o.return)}var v=o.sibling;if(v!==null){v.return=o.return,q=v;break b}q=o.return}}var y=e.current;for(q=y;q!==null;){s=q;var b=s.child;if(s.subtreeFlags&2064&&b!==null)b.return=s,q=b;else b:for(s=y;q!==null;){if(c=q,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:Sc(9,c)}}catch(e){Ul(c,c.return,e)}if(c===s){q=null;break b}var x=c.sibling;if(x!==null){x.return=c.return,q=x;break b}q=c.return}}if(J=a,ua(),At&&typeof At.onPostCommitFiberRoot==`function`)try{At.onPostCommitFiberRoot(kt,e)}catch{}i=!0}return i}finally{P=n,Gc.transition=t}}return!1}function Hl(e,t,n){t=Ds(n,t),t=js(e,t,1),e=oo(e,t,1),t=_l(),e!==null&&(Gt(e,1,t),bl(e,t))}function Ul(e,t,n){if(e.tag===3)Hl(e,e,n);else for(;t!==null;){if(t.tag===3){Hl(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ll===null||!ll.has(r))){e=Ds(n,e),e=Ms(t,e,1),t=oo(t,e,1),e=_l(),t!==null&&(Gt(t,1,e),bl(t,e));break}}t=t.return}}function Wl(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=_l(),e.pingedLanes|=e.suspendedLanes&n,Kc===e&&(Jc&n)===n&&(Zc===4||Zc===3&&(Jc&130023424)===Jc&&500>St()-il?Al(e,0):tl|=n),bl(e,t)}function Gl(e,t){t===0&&(e.mode&1?(t=Lt,Lt<<=1,!(Lt&130023424)&&(Lt=4194304)):t=1);var n=_l();e=to(e,t),e!==null&&(Gt(e,t,n),bl(e,n))}function Kl(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Gl(e,n)}function ql(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(r(314))}i!==null&&i.delete(t),Gl(e,n)}var Jl=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Xi.current)Ls=!0;else{if((e.lanes&n)===0&&!(t.flags&128))return Ls=!1,oc(e,t,n);Ls=!!(e.flags&131072)}else Ls=!1,Ea&&t.flags&1048576&&xa(t,ma,t.index);switch(t.lanes=0,t.tag){case 2:var i=t.type;ic(e,t),e=t.pendingProps;var a=Qi(t,Yi.current);Xa(t,n),a=Io(null,t,i,e,a,n);var o=Lo();return t.flags|=1,typeof a==`object`&&a&&typeof a.render==`function`&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,$i(i)?(o=!0,ra(t)):o=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,ro(t),a.updater=Ss,t.stateNode=a,a._reactInternals=t,Es(t,i,e,n),t=Ks(null,t,i,!0,o,n)):(t.tag=0,Ea&&o&&Sa(t),Rs(null,t,a,n),t=t.child),t;case 16:i=t.elementType;a:{switch(ic(e,t),e=t.pendingProps,a=i._init,i=a(i._payload),t.type=i,a=t.tag=$l(i),e=bs(i,e),a){case 0:t=Ws(null,t,i,e,n);break a;case 1:t=Gs(null,t,i,e,n);break a;case 11:t=zs(null,t,i,e,n);break a;case 14:t=Bs(null,t,i,bs(i.type,e),n);break a}throw Error(r(306,i,``))}return t;case 0:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:bs(i,a),Ws(e,t,i,a,n);case 1:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:bs(i,a),Gs(e,t,i,a,n);case 3:a:{if(qs(t),e===null)throw Error(r(387));i=t.pendingProps,o=t.memoizedState,a=o.element,io(e,t),lo(t,i,null,n);var s=t.memoizedState;if(i=s.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){a=Ds(Error(r(423)),t),t=Js(e,t,i,n,a);break a}else if(i!==a){a=Ds(Error(r(424)),t),t=Js(e,t,i,n,a);break a}else for(Ta=Mi(t.stateNode.containerInfo.firstChild),wa=t,Ea=!0,Da=null,n=Ha(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Pa(),i===a){t=ac(e,t,n);break a}Rs(e,t,i,n)}t=t.child}return t;case 5:return vo(t),e===null&&ja(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,s=a.children,Ti(i,a)?s=null:o!==null&&Ti(i,o)&&(t.flags|=32),Us(e,t),Rs(e,t,s,n),t.child;case 6:return e===null&&ja(t),null;case 13:return Zs(e,t,n);case 4:return go(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Va(t,null,i,n):Rs(e,t,i,n),t.child;case 11:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:bs(i,a),zs(e,t,i,a,n);case 7:return Rs(e,t,t.pendingProps,n),t.child;case 8:return Rs(e,t,t.pendingProps.children,n),t.child;case 12:return Rs(e,t,t.pendingProps.children,n),t.child;case 10:a:{if(i=t.type._context,a=t.pendingProps,o=t.memoizedProps,s=a.value,H(Ua,i._currentValue),i._currentValue=s,o!==null)if(Mr(o.value,s)){if(o.children===a.children&&!Xi.current){t=ac(e,t,n);break a}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var c=o.dependencies;if(c!==null){s=o.child;for(var l=c.firstContext;l!==null;){if(l.context===i){if(o.tag===1){l=ao(-1,n&-n),l.tag=2;var u=o.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Ya(o.return,n,t),c.lanes|=n;break}l=l.next}}else if(o.tag===10)s=o.type===t.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(r(341));s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Ya(s,n,t),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===t){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}Rs(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,i=t.pendingProps.children,Xa(t,n),a=Za(a),i=i(a),t.flags|=1,Rs(e,t,i,n),t.child;case 14:return i=t.type,a=bs(i,t.pendingProps),a=bs(i.type,a),Bs(e,t,i,a,n);case 15:return Vs(e,t,t.type,t.pendingProps,n);case 17:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:bs(i,a),ic(e,t),t.tag=1,$i(i)?(e=!0,ra(t)):e=!1,Xa(t,n),ws(t,i,a),Es(t,i,a,n),Ks(null,t,i,!0,e,n);case 19:return rc(e,t,n);case 22:return Hs(e,t,n)}throw Error(r(156,t.tag))};function Yl(e,t){return vt(e,t)}function Xl(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zl(e,t,n,r){return new Xl(e,t,n,r)}function Ql(e){return e=e.prototype,!(!e||!e.isReactComponent)}function $l(e){if(typeof e==`function`)return+!!Ql(e);if(e!=null){if(e=e.$$typeof,e===te)return 11;if(e===A)return 14}return 2}function eu(e,t){var n=e.alternate;return n===null?(n=Zl(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function tu(e,t,n,i,a,o){var s=2;if(i=e,typeof e==`function`)Ql(e)&&(s=1);else if(typeof e==`string`)s=5;else a:switch(e){case E:return nu(n.children,a,o,t);case D:s=8,a|=8;break;case O:return e=Zl(12,n,t,a|2),e.elementType=O,e.lanes=o,e;case ne:return e=Zl(13,n,t,a),e.elementType=ne,e.lanes=o,e;case re:return e=Zl(19,n,t,a),e.elementType=re,e.lanes=o,e;case ae:return ru(n,a,o,t);default:if(typeof e==`object`&&e)switch(e.$$typeof){case ee:s=10;break a;case k:s=9;break a;case te:s=11;break a;case A:s=14;break a;case ie:s=16,i=null;break a}throw Error(r(130,e==null?e:typeof e,``))}return t=Zl(s,n,t,a),t.elementType=e,t.type=i,t.lanes=o,t}function nu(e,t,n,r){return e=Zl(7,e,r,t),e.lanes=n,e}function ru(e,t,n,r){return e=Zl(22,e,r,t),e.elementType=ae,e.lanes=n,e.stateNode={isHidden:!1},e}function iu(e,t,n){return e=Zl(6,e,null,t),e.lanes=n,e}function au(e,t,n){return t=Zl(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function ou(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wt(0),this.expirationTimes=Wt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wt(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function su(e,t,n,r,i,a,o,s,c){return e=new ou(e,t,n,s,c),t===1?(t=1,!0===a&&(t|=8)):t=0,a=Zl(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ro(a),e}function cu(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:T,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}function lu(e){if(!e)return Ji;e=e._reactInternals;a:{if(ft(e)!==e||e.tag!==1)throw Error(r(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break a;case 1:if($i(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break a}}t=t.return}while(t!==null);throw Error(r(171))}if(e.tag===1){var n=e.type;if($i(n))return na(e,n,t)}return t}function uu(e,t,n,r,i,a,o,s,c){return e=su(n,r,!0,e,i,a,o,s,c),e.context=lu(null),n=e.current,r=_l(),i=vl(n),a=ao(r,i),a.callback=t??null,oo(n,a,i),e.current.lanes=i,Gt(e,i,r),bl(e,r),e}function du(e,t,n,r){var i=t.current,a=_l(),o=vl(i);return n=lu(n),t.context===null?t.context=n:t.pendingContext=n,t=ao(a,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=oo(i,t,o),e!==null&&(yl(e,i,o,a),so(e,i,o)),o}function fu(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function pu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function mu(e,t){pu(e,t),(e=e.alternate)&&pu(e,t)}function hu(){return null}var gu=typeof reportError==`function`?reportError:function(e){console.error(e)};function _u(e){this._internalRoot=e}vu.prototype.render=_u.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));du(e,t,null,null)},vu.prototype.unmount=_u.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ol(function(){du(null,e,null,null)}),t[Li]=null}};function vu(e){this._internalRoot=e}vu.prototype.unstable_scheduleHydration=function(e){if(e){var t=Qt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<cn.length&&t!==0&&t<cn[n].priority;n++);cn.splice(n,0,e),n===0&&pn(e)}};function yu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function bu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==` react-mount-point-unstable `))}function xu(){}function Su(e,t,n,r,i){if(i){if(typeof r==`function`){var a=r;r=function(){var e=fu(o);a.call(e)}}var o=uu(t,r,e,0,null,!1,!1,``,xu);return e._reactRootContainer=o,e[Li]=o.current,di(e.nodeType===8?e.parentNode:e),Ol(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r==`function`){var s=r;r=function(){var e=fu(c);s.call(e)}}var c=su(e,0,!1,null,null,!1,!1,``,xu);return e._reactRootContainer=c,e[Li]=c.current,di(e.nodeType===8?e.parentNode:e),Ol(function(){du(t,c,n,r)}),c}function Cu(e,t,n,r,i){var a=n._reactRootContainer;if(a){var o=a;if(typeof i==`function`){var s=i;i=function(){var e=fu(o);s.call(e)}}du(t,o,e,i)}else o=Su(n,t,e,i,r);return fu(o)}Yt=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Rt(t.pendingLanes);n!==0&&(qt(t,n|1),bl(t,St()),!(J&6)&&(al=St()+500,ua()))}break;case 13:Ol(function(){var t=to(e,1);t!==null&&yl(t,e,1,_l())}),mu(e,1)}},Xt=function(e){if(e.tag===13){var t=to(e,134217728);t!==null&&yl(t,e,134217728,_l()),mu(e,134217728)}},Zt=function(e){if(e.tag===13){var t=vl(e),n=to(e,t);n!==null&&yl(n,e,t,_l()),mu(e,t)}},Qt=function(){return P},$t=function(e,t){var n=P;try{return P=e,t()}finally{P=n}},Ge=function(e,t,n){switch(t){case`input`:if(Se(e,n),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name=`+JSON.stringify(``+t)+`][type="radio"]`),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=Wi(i);if(!a)throw Error(r(90));_e(i),Se(i,a)}}}break;case`textarea`:ke(e,n);break;case`select`:t=n.value,t!=null&&Ee(e,!!n.multiple,t,!1)}},Ze=Dl,Qe=Ol;var wu={usingClientEntryPoint:!1,Events:[Hi,Ui,Wi,Ye,Xe,Dl]},Tu={findFiberByHostInstance:Vi,bundleType:0,version:`18.3.1`,rendererPackageName:`react-dom`},Eu={bundleType:Tu.bundleType,version:Tu.version,rendererPackageName:Tu.rendererPackageName,rendererConfig:Tu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=gt(e),e===null?null:e.stateNode},findFiberByHostInstance:Tu.findFiberByHostInstance||hu,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:`18.3.1-next-f1338f8080-20240426`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Du=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Du.isDisabled&&Du.supportsFiber)try{kt=Du.inject(Eu),At=Du}catch{}}e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wu,e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!yu(t))throw Error(r(200));return cu(e,t,null,n)},e.createRoot=function(e,t){if(!yu(e))throw Error(r(299));var n=!1,i=``,a=gu;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=su(e,1,!1,null,null,n,!1,i,a),e[Li]=t.current,di(e.nodeType===8?e.parentNode:e),new _u(t)},e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(r(188)):(e=Object.keys(e).join(`,`),Error(r(268,e)));return e=gt(t),e=e===null?null:e.stateNode,e},e.flushSync=function(e){return Ol(e)},e.hydrate=function(e,t,n){if(!bu(t))throw Error(r(200));return Cu(null,e,t,!0,n)},e.hydrateRoot=function(e,t,n){if(!yu(e))throw Error(r(405));var i=n!=null&&n.hydratedSources||null,a=!1,o=``,s=gu;if(n!=null&&(!0===n.unstable_strictMode&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=uu(t,null,e,1,n??null,a,!1,o,s),e[Li]=t.current,di(e),i)for(e=0;e<i.length;e++)n=i[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new vu(t)},e.render=function(e,t,n){if(!bu(t))throw Error(r(200));return Cu(null,e,t,!1,n)},e.unmountComponentAtNode=function(e){if(!bu(e))throw Error(r(40));return e._reactRootContainer?(Ol(function(){Cu(null,null,e,!1,function(){e._reactRootContainer=null,e[Li]=null})}),!0):!1},e.unstable_batchedUpdates=Dl,e.unstable_renderSubtreeIntoContainer=function(e,t,n,i){if(!bu(n))throw Error(r(200));if(e==null||e._reactInternals===void 0)throw Error(r(38));return Cu(e,t,n,!1,i)},e.version=`18.3.1-next-f1338f8080-20240426`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=m();e.createRoot=t.createRoot,e.hydrateRoot=t.hydrateRoot})),g=c(u()),_=h(),v=1;function y(e){v=e}function b(e){return Math.round(e*v)}var x=`-ms-`,S=`-moz-`,C=`-webkit-`,w=`comm`,T=`rule`,E=`decl`,D=`@import`,O=`@namespace`,ee=`@keyframes`,k=`@layer`,te=Math.abs,ne=String.fromCharCode,re=Object.assign;function A(e,t){return M(e,0)^45?(((t<<2^M(e,0))<<2^M(e,1))<<2^M(e,2))<<2^M(e,3):0}function ie(e){return e.trim()}function ae(e,t){return(e=t.exec(e))?e[0]:e}function j(e,t,n){return e.replace(t,n)}function oe(e,t,n){return e.indexOf(t,n)}function M(e,t){return e.charCodeAt(t)|0}function se(e,t,n){return e.slice(t,n)}function ce(e){return e.length}function le(e){return e.length}function ue(e,t){return t.push(e),e}function de(e,t){return e.map(t).join(``)}function fe(e,t){return e.filter(function(e){return!ae(e,t)})}var pe=1,me=1,he=0,ge=0,N=0,_e=``;function ve(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:pe,column:me,length:o,return:``,siblings:s}}function ye(e,t){return re(ve(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function be(e){for(;e.root;)e=ye(e.root,{children:[e]});ue(e,e.siblings)}function xe(){return N}function Se(){return N=ge>0?M(_e,--ge):0,me--,N===10&&(me=1,pe--),N}function Ce(){return N=ge<he?M(_e,ge++):0,me++,N===10&&(me=1,pe++),N}function we(){return M(_e,ge)}function Te(){return ge}function Ee(e,t){return se(_e,e,t)}function De(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Oe(e){return pe=me=1,he=ce(_e=e),ge=0,[]}function ke(e){return _e=``,e}function Ae(e){return ie(Ee(ge-1,Ne(e===91?e+2:e===40?e+1:e)))}function je(e){for(;(N=we())&&N<33;)Ce();return De(e)>2||De(N)>3?``:` `}function Me(e,t){for(;--t&&Ce()&&!(N<48||N>102||N>57&&N<65||N>70&&N<97););return Ee(e,Te()+(t<6&&we()==32&&Ce()==32))}function Ne(e){for(;Ce();)switch(N){case e:return ge;case 34:case 39:e!==34&&e!==39&&Ne(N);break;case 40:e===41&&Ne(e);break;case 92:Ce();break}return ge}function Pe(e,t){for(;Ce()&&e+N!==57&&!(e+N===84&&we()===47););return`/*`+Ee(t,ge-1)+`*`+ne(e===47?e:Ce())}function Fe(e){for(;!De(we());)Ce();return Ee(e,ge)}function Ie(e){return ke(Le(``,null,null,null,[``],e=Oe(e),0,[0],e))}function Le(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=Ce()){case 40:if(m!=108&&M(C,d-1)==58){oe(C+=j(Ae(v),`&`,`&\f`),`&\f`,te(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:C+=Ae(v);break;case 9:case 10:case 13:case 32:C+=je(m);break;case 92:C+=Me(Te()-1,7);continue;case 47:switch(we()){case 42:case 47:ue(ze(Pe(Ce(),Te()),t,n,c),c),(De(m||1)==5||De(we()||1)==5)&&ce(C)&&se(C,-1,void 0)!==` `&&(C+=` `);break;default:C+=`/`}break;case 123*h:s[l++]=ce(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=j(C,/\f/g,``)),p>0&&(ce(C)-d||h===0&&m===47)&&ue(p>32?Be(C+`;`,r,n,d-1,c):Be(j(C,` `,``)+`;`,r,n,d-2,c),c);break;case 59:C+=`;`;default:if(ue(S=Re(C,t,n,l,u,i,s,y,b=[],x=[],d,a),a),v===123)if(u===0)Le(C,t,S,S,b,a,d,s,x);else{switch(f){case 99:if(M(C,3)===110)break;case 108:if(M(C,2)===97)break;default:u=0;case 100:case 109:case 115:}u?Le(e,S,S,r&&ue(Re(e,S,S,0,0,i,s,y,i,b=[],d,x),x),i,x,d,s,r?b:x):Le(C,S,S,S,[``],x,0,s,x)}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+ce(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&Se()==125)continue}switch(C+=ne(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(ce(C)-1)*_,_=1;break;case 64:we()===45&&(C+=Ae(Ce())),f=we(),u=d=ce(y=C+=Fe(Te())),v++;break;case 45:m===45&&ce(C)==2&&(h=0)}}return a}function Re(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],m=le(p),h=0,g=0,_=0;h<r;++h)for(var v=0,y=se(e,f+1,f=te(g=o[h])),b=e;v<m;++v)(b=ie(g>0?p[v]+` `+y:j(y,/&\f/g,p[v])))&&(c[_++]=b);return ve(e,t,n,i===0?T:s,c,l,u,d)}function ze(e,t,n,r){return ve(e,t,n,w,ne(xe()),se(e,2,-2),0,r)}function Be(e,t,n,r,i){return ve(e,t,n,E,se(e,0,r),se(e,r+1,-1),r,i)}function Ve(e,t,n){switch(A(e,t)){case 5103:return C+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return C+e+e;case 4855:return C+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return S+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return C+e+S+e+x+e+e;case 5936:switch(M(e,t+11)){case 114:return C+e+x+j(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return C+e+x+j(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return C+e+x+j(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return C+e+x+e+e;case 6165:return C+e+x+`flex-`+e+e;case 5187:return C+e+j(e,/(\w+).+(:[^]+)/,C+`box-$1$2`+x+`flex-$1$2`)+e;case 5443:return C+e+x+`flex-item-`+j(e,/flex-|-self/g,``)+(ae(e,/flex-|baseline/)?``:x+`grid-row-`+j(e,/flex-|-self/g,``))+e;case 4675:return C+e+x+`flex-line-pack`+j(e,/align-content|flex-|-self/g,``)+e;case 5548:return C+e+x+j(e,`shrink`,`negative`)+e;case 5292:return C+e+x+j(e,`basis`,`preferred-size`)+e;case 6060:return C+`box-`+j(e,`-grow`,``)+C+e+x+j(e,`grow`,`positive`)+e;case 4554:return C+j(e,/([^-])(transform)/g,`$1`+C+`$2`)+e;case 6187:return j(j(j(e,/(zoom-|grab)/,C+`$1`),/(image-set)/,C+`$1`),e,``)+e;case 5495:case 3959:return j(e,/(image-set\([^]*)/,C+"$1$`$1");case 4968:return j(j(e,/(.+:)(flex-)?(.*)/,C+`box-pack:$3`+x+`flex-pack:$3`),/space-between/,`justify`)+C+e+e;case 4200:if(!ae(e,/flex-|baseline/))return x+`grid-column-align`+se(e,t)+e;break;case 2592:case 3360:return x+j(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,ae(e.props,/grid-\w+-end/)})?~oe(e+(n=n[t].value),`span`,0)?e:x+j(e,`-start`,``)+e+x+`grid-row-span:`+(~oe(n,`span`,0)?ae(n,/\d+/):ae(n,/\d+/)-+ae(e,/\d+/))+`;`:x+j(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return ae(e.props,/grid-\w+-start/)})?e:x+j(j(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return j(e,/(.+)-inline(.+)/,C+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ce(e)-1-t>6)switch(M(e,t+1)){case 109:if(M(e,t+4)!==45)break;case 102:return j(e,/(.+:)(.+)-([^]+)/,`$1`+C+`$2-$3$1`+S+(M(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~oe(e,`stretch`,0)?Ve(j(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return j(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return x+n+`:`+r+s+(i?x+n+`-span:`+(a?o:o-+r)+s:``)+e});case 4949:if(M(e,t+6)===121)return j(e,`:`,`:`+C)+e;break;case 6444:switch(M(e,M(e,14)===45?18:11)){case 120:return j(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+C+(M(e,14)===45?`inline-`:``)+`box$3$1`+C+`$2$3$1`+x+`$2box$3`)+e;case 100:return j(e,`:`,`:`+x)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return j(e,`scroll-`,`scroll-snap-`)+e}return e}function He(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function Ue(e,t,n,r){switch(e.type){case k:if(e.children.length)break;case D:case O:case E:return e.return=e.return||e.value;case w:return``;case ee:return e.return=e.value+`{`+He(e.children,r)+`}`;case T:if(!ce(e.value=e.props.join(`,`)))return``}return ce(n=He(e.children,r))?e.return=e.value+`{`+n+`}`:``}function We(e){var t=le(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function Ge(e){return function(t){t.root||(t=t.return)&&e(t)}}function Ke(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case E:e.return=Ve(e.value,e.length,n);return;case ee:return He([ye(e,{value:j(e.value,`@`,`@`+C)})],r);case T:if(e.length)return de(n=e.props,function(t){switch(ae(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:be(ye(e,{props:[j(t,/:(read-\w+)/,`:`+S+`$1`)]})),be(ye(e,{props:[t]})),re(e,{props:fe(n,r)});break;case`::placeholder`:be(ye(e,{props:[j(t,/:(plac\w+)/,`:`+C+`input-$1`)]})),be(ye(e,{props:[j(t,/:(plac\w+)/,`:`+S+`$1`)]})),be(ye(e,{props:[j(t,/:(plac\w+)/,x+`input-$1`)]})),be(ye(e,{props:[t]})),re(e,{props:fe(n,r)});break}return``})}}var qe=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,Je=`active`,Ye=`data-styled-version`,Xe=`6.4.4`,Ze=`/*!sc*/
`,Qe=typeof window<`u`&&typeof document<`u`;function $e(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var et=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:$e(`REACT_APP_SC_DISABLE_SPEEDY`)??$e(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),tt=`sc-keyframes-`,nt={};function rt(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var it=new Map,at=new Map,ot=1,st=e=>{if(it.has(e))return it.get(e);for(;at.has(ot);)ot++;let t=ot++;return it.set(e,t),at.set(t,e),t},ct=e=>at.get(e),lt=(e,t)=>{ot=t+1,it.set(e,t),at.set(t,e)},ut=Object.freeze([]),dt=Object.freeze({});function ft(e,t,n=dt){return e.theme!==n.theme&&e.theme||t||n.theme}var pt=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,mt=/(^-|-$)/g;function ht(e){return e.replace(pt,`-`).replace(mt,``)}var gt=/(a)(d)/gi,_t=e=>String.fromCharCode(e+(e>25?39:97));function vt(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=_t(t%52)+n;return(_t(t%52)+n).replace(gt,`$1-$2`)}var yt=5381,bt=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},xt=e=>bt(yt,e);function St(e){return vt(xt(e)>>>0)}function Ct(e){return e.displayName||e.name||`Component`}function wt(e){return typeof e==`string`&&!0}function Tt(e){return wt(e)?`styled.${e}`:`Styled(${Ct(e)})`}var Et=Symbol.for(`react.memo`),Dt=Symbol.for(`react.forward_ref`),Ot={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},kt={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},At={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},jt={[Dt]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Et]:At};function Mt(e){return(`type`in(t=e)&&t.type.$$typeof)===Et?At:`$$typeof`in e?jt[e.$$typeof]:Ot;var t}var Nt=Object.defineProperty,Pt=Object.getOwnPropertyNames,Ft=Object.getOwnPropertySymbols,It=Object.getOwnPropertyDescriptor,Lt=Object.getPrototypeOf,Rt=Object.prototype;function zt(e,t,n){if(typeof t!=`string`){let r=Lt(t);r&&r!==Rt&&zt(e,r,n);let i=Pt(t).concat(Ft(t)),a=Mt(e),o=Mt(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in kt||n&&n[s]||o&&s in o||a&&s in a)){let n=It(t,s);try{Nt(e,s,n)}catch{}}}}return e}function Bt(e){return typeof e==`function`}var Vt=Symbol.for(`react.forward_ref`);function Ht(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===Vt&&`styledComponentId`in e}function Ut(e,t){return e&&t?e+` `+t:e||t||``}function Wt(e,t){return e.join(t||``)}function Gt(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function Kt(e,t,n=!1){if(!n&&!Gt(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=Kt(e[n],t[n]);else if(Gt(t))for(let n in t)e[n]=Kt(e[n],t[n]);return e}function qt(e,t){Object.defineProperty(e,"toString",{value:t})}var P=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw rt(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+Ze;return t}},Jt=`style[${qe}][${Ye}="${Xe}"]`,Yt=RegExp(`^${qe}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Xt=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,Zt=e=>{if(!e)return document;if(Xt(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(Xt(t))return t}return document},Qt=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},$t=(e,t)=>{let n=(t.textContent??``).split(Ze),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(Yt);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(lt(n,t),Qt(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},en=e=>{let t=Zt(e.options.target).querySelectorAll(Jt);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(qe)!==Je&&($t(e,r),r.parentNode&&r.parentNode.removeChild(r))}},tn=!1;function nn(){if(!1!==tn)return tn;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return tn=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return tn=t.getAttribute(`content`)||void 0}return tn=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var rn=(e,t)=>{let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${qe}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(qe,Je),i.setAttribute(Ye,Xe);let s=t||nn();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},an=class{constructor(e,t){this.element=rn(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw rt(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},on=class{constructor(e,t){this.element=rn(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},sn=Qe,cn={isServer:!Qe,useCSSOMInjection:!et},ln=class e{static registerId(e){return st(e)}constructor(e=dt,t={},n){this.options=Object.assign(Object.assign({},cn),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&Qe&&sn&&(sn=!1,en(this)),qt(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=ct(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=qe+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&Qe&&en(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Qe&&t.target!==this.options.target&&Zt(this.options.target)!==Zt(t.target)&&en(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new an(t,n):new on(t,n))(this.options),new P(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){st(e),e.startsWith(tt)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(st(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(st(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},un=new WeakSet,dn={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function fn(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||e in dn||e.startsWith(`--`)?String(t).trim():t+`px`}var pn=47;function mn(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var hn=Symbol.for(`sc-keyframes`);function gn(e){return typeof e==`object`&&!!e&&hn in e}function _n(e){return Bt(e)&&!(e.prototype&&e.prototype.isReactComponent)}var vn=e=>e==null||!1===e||e===``,yn=Symbol.for(`react.client.reference`);function bn(e){return e.$$typeof===yn}function xn(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!vn(r)&&(Array.isArray(r)&&un.has(r)||Bt(r)?t.push(mn(n)+`:`,r,`;`):Gt(r)?(t.push(n+` {`),xn(r,t),t.push(`}`)):t.push(mn(n)+`: `+fn(n,r)+`;`))}}function Sn(e,t,n,r,i=[]){if(vn(e))return i;let a=typeof e;if(a===`string`)return i.push(e),i;if(a===`function`)return bn(e)?i:_n(e)&&t?Sn(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)Sn(e[a],t,n,r,i);return i}return Ht(e)?(i.push(`.${e.styledComponentId}`),i):gn(e)?(n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i):bn(e)?i:Gt(e)&&e.toString===Object.prototype.toString?(xn(e,i),i):(i.push(e.toString()),i)}var Cn=xt(Xe),wn=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=bt(Cn,t),this.baseStyle=n,ln.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a)if(_n(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=Wt(Sn(r,e,t,n)))}else i+=Wt(Sn(a,e,t,n))}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=vt(bt(bt(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=Ut(r,a)}}return r}},Tn=/&/g;function En(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function Dn(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==pn||e.charCodeAt(c+1)!==42)if(o)l===42&&e.charCodeAt(c+1)===pn&&(o=!1,c++);else if(l!==34&&l!==39||En(e,c)){if(a===0)if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}else a===0?a=l:a===l&&(a=0);else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function On(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&On(a.children,t)}return e}function kn({options:e=dt,plugins:t=ut}=dt){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(Tn,r).replace(i,a))}),e.prefix&&o.push(Ke),o.push(Ue);let s=[],c=We(o.concat(Ge(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return Dn(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||En(e,o))if(s===0)if(t===pn&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==pn);)o++;o+=2}else if(t!==40)if(t!==41)if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===pn)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===pn&&o+1<r&&e.charCodeAt(o+1)===pn){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++;else c>0&&c--,o++;else c++,o++;else o++;else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:Dn(i)):l===0?e:Dn(e)}(t),d=Ie(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=On(d,e.namespace)),s=[],He(d,c),s},u=e,d=yt;for(let e=0;e<t.length;e++)t[e].name||rt(15),d=bt(d,t[e].name);return u!=null&&u.namespace&&(d=bt(d,u.namespace)),u!=null&&u.prefix&&(d=bt(d,`p`)),l.hash=d===yt?``:d.toString(),l}var An=new ln,jn=kn(),Mn=g.createContext({shouldForwardProp:void 0,styleSheet:An,stylis:jn,stylisPlugins:void 0});Mn.Consumer;function Nn(){return g.useContext(Mn)}var Pn=g.createContext(void 0);Pn.Consumer;function Fn(e){let t=g.useContext(Pn),n=g.useMemo(()=>function(e,t){if(!e)throw rt(14);if(Bt(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw rt(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?g.createElement(Pn.Provider,{value:n},e.children):null}var In=Object.prototype.hasOwnProperty,Ln={};function Rn(e,t){let n=typeof e==`string`?ht(e):`sc`;Ln[n]=(Ln[n]||0)+1;let r=n+`-`+St(Xe+n+Ln[n]);return t?t+`-`+r:r}function zn(e,t,n){let r=Ht(e),i=e,a=!wt(e),{attrs:o=ut,componentId:s=Rn(t.displayName,t.parentComponentId),displayName:c=Tt(e)}=t,l=t.displayName&&t.componentId?ht(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new wn(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=g.useContext(Pn),u=Nn(),d=e.shouldForwardProp||u.shouldForwardProp,f=ft(t,l,a)||dt,p,m;{let e=g.useRef(null),n=e.current;if(n!==null&&n[1]===f&&n[2]===u.styleSheet&&n[3]===u.stylis&&n[7]===i&&function(e,t,n){let r=e,i=t,a=0;for(let e in i)if(In.call(i,e)&&(a++,r[e]!==i[e]))return!1;return a===n}(n[0],t,n[4]))p=n[5],m=n[6];else{p=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=e.length>1;for(let n=0;n<e.length;n++){let a=e[n],o=Bt(a)?a(i?Object.assign({},r):r):a;for(let e in o)e===`className`?r.className=Ut(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):e in t&&t[e]===void 0||(r[e]=o[e])}return`className`in t&&typeof t.className==`string`&&(r.className=Ut(r.className,t.className)),r}(r,t,f),m=function(e,t,n,r){return e.generateAndInjectStyles(t,n,r)}(i,p,u.styleSheet,u.stylis);let n=0;for(let e in t)In.call(t,e)&&n++;e.current=[t,f,u.styleSheet,u.stylis,n,p,m,i]}}let h=p.as||c,_=function(e,t,n,r){let i={};for(let a in e)e[a]===void 0||a[0]===`$`||a===`as`||a===`theme`&&e.theme===n||(a===`forwardedAs`?i.as=e.forwardedAs:r&&!r(a,t)||(i[a]=e[a]));return i}(p,h,f,d),v=Ut(o,s);return m&&(v+=` `+m),p.className&&(v+=` `+p.className),_[wt(h)&&h.includes(`-`)?`class`:`className`]=v,n&&(_.ref=n),(0,g.createElement)(h,_)}(m,e,t)}p.displayName=c;let m=g.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?Ut(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)Kt(e,n,!0);return e}({},i.defaultProps,e):e}}),qt(m,()=>`.${m.styledComponentId}`),a&&zt(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var Bn=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function Vn(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var Hn=e=>(un.add(e),e);function F(e,...t){if(Bt(e)||Gt(e))return Hn(Sn(Vn(ut,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?Sn(n):Hn(Sn(Vn(n,t)))}function Un(e,t,n=dt){if(!t)throw rt(1,t);let r=(r,...i)=>e(t,n,F(r,...i));return r.attrs=r=>Un(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>Un(e,t,Object.assign(Object.assign({},n),r)),r}var Wn=e=>Un(zn,e),I=Wn;Bn.forEach(e=>{I[e]=Wn(e)});var Gn=class{constructor(e,t){this.instanceRules=new Map,this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(Bt(n)&&!Ht(n))return!1}return!0}(e),ln.registerId(this.componentId)}removeStyles(e,t){this.instanceRules.delete(e),this.rebuildGroup(t)}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))this.instanceRules.has(e)||this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.instanceRules.get(e);if(this.computeRules(e,t,n,r),!n.server&&a){let t=a.rules,n=this.instanceRules.get(e).rules;if(t.length===n.length){let e=!0;for(let r=0;r<t.length;r++)if(t[r]!==n[r]){e=!1;break}if(e)return}}this.rebuildGroup(n)}computeRules(e,t,n,r){let i=Wt(Sn(this.rules,t,n,r)),a={name:this.componentId+e,rules:r(i,``)};return this.instanceRules.set(e,a),a}rebuildGroup(e){let t=this.componentId;e.clearRules(t);for(let n of this.instanceRules.values())e.insertRules(t,n.name,n.rules)}};function Kn(e,...t){let n=F(e,...t),r=`sc-global-${St(JSON.stringify(n))}`,i=new Gn(n,r),a=e=>{let t=Nn(),n=g.useContext(Pn),a;{let e=g.useRef(null);e.current===null&&(e.current=t.styleSheet.allocateGSInstance(r)),a=e.current}t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis);{let s=i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i],c=g.useRef(i);g.useLayoutEffect(()=>{t.styleSheet.server||(c.current!==i&&(t.styleSheet.clearRules(r),c.current=i),o(a,e,t.styleSheet,n,t.stylis))},s),g.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i])}return t.styleSheet.server&&i.instanceRules.delete(a),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,nt,n,o);else{let s=Object.assign(Object.assign({},t),{theme:ft(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return g.memo(a)}var qn,Jn=class{constructor(e,t){this[qn]=!0,this.inject=(e,t=jn)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=tt+e,this.rules=t,st(this.id),qt(this,()=>{throw rt(12,String(this.name))})}getName(e=jn){return e.hash?this.name+vt(e.hash>>>0):this.name}};function L(e,...t){let n=Wt(F(e,...t));return new Jn(St(n),n)}qn=hn,`${qe}`,`${qe}`,`${qe}`;var Yn=o(((e,t)=>{t.exports=`SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`})),Xn=o(((e,t)=>{var n=Yn();function r(){}function i(){}i.resetWarningCache=r,t.exports=function(){function e(e,t,r,i,a,o){if(o!==n){var s=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw s.name=`Invariant Violation`,s}}e.isRequired=e;function t(){return e}var a={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:i,resetWarningCache:r};return a.PropTypes=a,a}})),Zn=o(((e,t)=>{t.exports=Xn()()})),Qn={black:`#000`,white:`#fff`,product:{support:`#00a656`,explore:`#30aabc`,gather:`#f6c8be`,guide:`#eb4962`,chat:`#f79a3e`,talk:`#efc93d`,sell:`#c38f00`},grey:{100:`#f8f9f9`,200:`#e8eaec`,300:`#d8dcde`,400:`#b0b8be`,500:`#919ca5`,600:`#848f99`,700:`#5c6970`,800:`#39434b`,900:`#293239`,1e3:`#1c2227`,1100:`#151a1e`,1200:`#0a0d0e`},blue:{100:`#edf7ff`,200:`#ddecf8`,300:`#cce0f1`,400:`#93bcdc`,500:`#66a0cd`,600:`#2694d6`,700:`#1f73b7`,800:`#13456d`,900:`#0f3655`,1e3:`#0a2338`,1100:`#061420`,1200:`#040d15`},red:{100:`#fff2f3`,200:`#fee3e5`,300:`#f5d5d8`,400:`#f2a1a8`,500:`#ea7881`,600:`#eb5c69`,700:`#cd3642`,800:`#7e1d25`,900:`#671219`,1e3:`#3d1418`,1100:`#1d1011`,1200:`#100b0c`},yellow:{100:`#fff3e4`,200:`#ffe6cb`,300:`#fed6a9`,400:`#fca347`,500:`#e38215`,600:`#d67305`,700:`#ac5918`,800:`#673515`,900:`#4c2c17`,1e3:`#2d1e15`,1100:`#18120f`,1200:`#0e0c0b`},green:{100:`#eef8f4`,200:`#daeee6`,300:`#cae3d9`,400:`#94c1b0`,500:`#4eab89`,600:`#26a178`,700:`#037f52`,800:`#104b35`,900:`#0b3b29`,1e3:`#0c261c`,1100:`#0a1511`,1200:`#080d0c`},kale:{100:`#ecf9f9`,200:`#daeded`,300:`#cbe2e1`,400:`#97bfbf`,500:`#6ba4a5`,600:`#4a9999`,700:`#40787a`,800:`#16494f`,900:`#063940`,1e3:`#03252a`,1100:`#061517`,1200:`#060e0e`},fuschia:{100:`#fbf3f8`,200:`#f7e6f1`,300:`#f2d5e7`,400:`#e3a4cc`,500:`#d77db7`,600:`#d16aac`,700:`#b34496`,800:`#78116c`,900:`#5a0d51`,1e3:`#3f0939`,1100:`#31072c`,1200:`#1b0418`},pink:{100:`#fcf3f4`,200:`#f7e5e8`,300:`#f3d6dc`,400:`#e5a6b4`,500:`#d98193`,600:`#d96b81`,700:`#d62054`,800:`#75263d`,900:`#561d2e`,1e3:`#3c141f`,1100:`#2e0f18`,1200:`#17080c`},crimson:{100:`#fbf3f2`,200:`#f7e7e4`,300:`#f1d7d2`,400:`#e2aaa0`,500:`#d58678`,600:`#cf7464`,700:`#be4938`,800:`#811b12`,900:`#61140d`,1e3:`#440e09`,1100:`#340b07`,1200:`#1c0604`},orange:{100:`#fdf3ed`,200:`#fae7d8`,300:`#f7d7be`,400:`#eda875`,500:`#e58035`,600:`#d57428`,700:`#af5626`,800:`#693317`,900:`#4d2711`,1e3:`#361a0c`,1100:`#291409`,1200:`#150a04`},lemon:{100:`#fff7d4`,200:`#ffea97`,300:`#ffdc4f`,400:`#efab00`,500:`#c79100`,600:`#b68500`,700:`#8f6900`,800:`#563e00`,900:`#3f2e00`,1e3:`#2b2000`,1100:`#221800`,1200:`#110c00`},lime:{100:`#ecfae7`,200:`#d1f3c7`,300:`#b3eda3`,400:`#4fd12b`,500:`#45b025`,600:`#509f2d`,700:`#3d7e19`,800:`#2c491b`,900:`#203614`,1e3:`#16250e`,1100:`#111d0a`,1200:`#090e05`},mint:{100:`#d6ffeb`,200:`#9affce`,300:`#0afe89`,400:`#00d26d`,500:`#01b15c`,600:`#16a260`,700:`#2d7e55`,800:`#1b4b33`,900:`#143726`,1e3:`#0e261a`,1100:`#0b1d14`,1200:`#050e0a`},teal:{100:`#d4fefa`,200:`#88fdf1`,300:`#0bf8e1`,400:`#03cdb8`,500:`#02ad9c`,600:`#2a9d8f`,700:`#367a74`,800:`#254846`,900:`#1b3534`,1e3:`#122423`,1100:`#0e1c1a`,1200:`#070d0d`},azure:{100:`#eff7fe`,200:`#d9ecfc`,300:`#c4e0fa`,400:`#82bcf4`,500:`#4b9fee`,600:`#3191ea`,700:`#2770c3`,800:`#23446b`,900:`#1a3250`,1e3:`#122238`,1100:`#0e1a2a`,1200:`#070d14`},royal:{100:`#f4f5fc`,200:`#e7e9f8`,300:`#d8dcf4`,400:`#acb4e7`,500:`#8a96dd`,600:`#7a88d9`,700:`#4c67d3`,800:`#1833ab`,900:`#122680`,1e3:`#0d1a5a`,1100:`#0a1445`,1200:`#050a25`},purple:{100:`#f9f3fb`,200:`#f2e7f6`,300:`#e9d8f1`,400:`#d0a9e0`,500:`#bb86d3`,600:`#b276cd`,700:`#9256b1`,800:`#58209a`,900:`#411973`,1e3:`#2e1150`,1100:`#230d3f`,1200:`#120720`}},$n=4,er={sm:`${$n/2}px`,md:`${$n}px`,lg:`${$n*2}px`},tr={solid:`solid`},nr={sm:`1px`,md:`3px`},rr={sm:`${nr.sm} ${tr.solid}`,md:`${nr.md} ${tr.solid}`},ir={xs:`0px`,sm:`${$n*144}px`,md:`${$n*192}px`,lg:`${$n*248}px`,xl:`${$n*300}px`},ar={primaryHue:`blue`,dangerHue:`red`,warningHue:`yellow`,successHue:`green`,neutralHue:`grey`,chromeHue:`kale`,variables:{dark:{background:{default:`neutralHue.1100`,raised:`neutralHue.1000`,recessed:`neutralHue.1200`,subtle:`neutralHue.1000`,emphasis:`neutralHue.600`,success:`successHue.1000`,warning:`warningHue.1000`,danger:`dangerHue.1000`,primaryEmphasis:`primaryHue.600`,successEmphasis:`successHue.600`,warningEmphasis:`warningHue.600`,dangerEmphasis:`dangerHue.600`,disabled:`rgba(white, 100)`},border:{default:`neutralHue.800`,emphasis:`neutralHue.600`,subtle:`neutralHue.900`,success:`successHue.900`,warning:`warningHue.900`,danger:`dangerHue.900`,primaryEmphasis:`primaryHue.600`,successEmphasis:`successHue.600`,warningEmphasis:`warningHue.600`,dangerEmphasis:`dangerHue.600`,disabled:`neutralHue.800`},foreground:{default:`neutralHue.300`,subtle:`neutralHue.500`,onEmphasis:`neutralHue.1100`,primary:`primaryHue.600`,success:`successHue.400`,warning:`warningHue.400`,danger:`dangerHue.400`,successEmphasis:`successHue.300`,warningEmphasis:`warningHue.300`,dangerEmphasis:`dangerHue.300`,disabled:`neutralHue.700`},shadow:{small:`rgba(neutralHue.1200, 1100)`,medium:`rgba(neutralHue.1200, 800)`,large:`rgba(neutralHue.1200, 1000)`}},light:{background:{default:`palette.white`,raised:`palette.white`,recessed:`neutralHue.100`,subtle:`neutralHue.100`,emphasis:`neutralHue.700`,success:`successHue.100`,warning:`warningHue.100`,danger:`dangerHue.100`,primaryEmphasis:`primaryHue.700`,successEmphasis:`successHue.700`,warningEmphasis:`warningHue.700`,dangerEmphasis:`dangerHue.700`,disabled:`rgba(neutralHue.700, 100)`},border:{default:`neutralHue.300`,emphasis:`neutralHue.600`,subtle:`neutralHue.200`,success:`successHue.300`,warning:`warningHue.300`,danger:`dangerHue.300`,primaryEmphasis:`primaryHue.700`,successEmphasis:`successHue.700`,warningEmphasis:`warningHue.700`,dangerEmphasis:`dangerHue.700`,disabled:`neutralHue.300`},foreground:{default:`neutralHue.900`,subtle:`neutralHue.700`,onEmphasis:`palette.white`,primary:`primaryHue.700`,success:`successHue.700`,warning:`warningHue.700`,danger:`dangerHue.700`,successEmphasis:`successHue.900`,warningEmphasis:`warningHue.900`,dangerEmphasis:`dangerHue.900`,disabled:`neutralHue.600`},shadow:{small:`rgba(neutralHue.1200, 200)`,medium:`rgba(neutralHue.1200, 200)`,large:`rgba(neutralHue.1200, 200)`}}}},or={mono:[`SFMono-Regular`,`Consolas`,`"Liberation Mono"`,`Menlo`,`Courier`,`monospace`].join(`,`),system:[`system-ui`,`-apple-system`,`BlinkMacSystemFont`,`"Segoe UI"`,`Roboto`,`Oxygen-Sans`,`Ubuntu`,`Cantarell`,`"Helvetica Neue"`,`Arial`,`sans-serif`].join(`,`)},sr={xs:`10px`,sm:`12px`,md:`14px`,lg:`18px`,xl:`22px`,xxl:`26px`,xxxl:`36px`},cr={thin:100,extralight:200,light:300,regular:400,medium:500,semibold:600,bold:700,extrabold:800,black:900},lr={sm:`12px`,md:`16px`,lg:`26px`},ur={sm:`${$n*4}px`,md:`${$n*5}px`,lg:`${$n*6}px`,xl:`${$n*7}px`,xxl:`${$n*8}px`,xxxl:`${$n*11}px`},dr={100:.08,200:.16,300:.24,400:.32,500:.4,600:.48,700:.56,800:.64,900:.72,1e3:.8,1100:.88,1200:.96},fr={...Qn};delete fr.product;var pr={xs:`1px`,sm:`2px`,md:`3px`},mr={xs:e=>`0 0 0 ${pr.xs} ${e}`,sm:e=>`0 0 0 ${pr.sm} ${e}`,md:e=>`0 0 0 ${pr.md} ${e}`,lg:(e,t,n)=>`0 ${e} ${t} 0 ${n}`},hr={base:$n,xxs:`${$n}px`,xs:`${$n*2}px`,sm:`${$n*3}px`,md:`${$n*5}px`,lg:`${$n*8}px`,xl:`${$n*10}px`,xxl:`${$n*12}px`},gr={borders:rr,borderRadii:er,borderStyles:tr,borderWidths:nr,breakpoints:ir,colors:{base:`light`,...ar},components:{},fonts:or,fontSizes:sr,fontWeights:cr,iconSizes:lr,lineHeights:ur,opacity:dr,palette:fr,rtl:!1,shadowWidths:pr,shadows:mr,space:hr},_r=({theme:e=gr,...t})=>g.createElement(Fn,Object.assign({theme:e},t)),R=e=>{let t,n=e.theme.components,r=e.componentId||e[`data-garden-id`];return n&&r&&(t=n[r],typeof t==`function`&&(t=t(e))),t},vr={top:`bottom`,"top-start":`bottom-left`,"top-end":`bottom-right`,right:`left`,"right-start":`left-top`,"right-end":`left-bottom`,bottom:`top`,"bottom-start":`top-left`,"bottom-end":`top-right`,left:`right`,"left-start":`right-top`,"left-end":`right-bottom`},yr={"bottom-left":`bottom-right`,"bottom-right":`bottom-left`,"top-left":`top-right`,"top-right":`top-left`},br=(e,t)=>{let n=vr[t];return e.rtl&&(n=yr[n]||n),n};function xr(e,t,n){return Math.min(Math.max(e,n),t)}var Sr=class extends Error{constructor(e){super(`Failed to parse color: "${e}"`)}};function Cr(e){if(typeof e!=`string`)throw new Sr(e);if(e.trim().toLowerCase()===`transparent`)return[0,0,0,0];let t=e.trim();t=Nr.test(e)?Dr(e):e;let n=kr.exec(t);if(n){let e=Array.from(n).slice(1);return[...e.slice(0,3).map(e=>parseInt(Or(e,2),16)),parseInt(Or(e[3]||`f`,2),16)/255]}let r=Ar.exec(t);if(r){let e=Array.from(r).slice(1);return[...e.slice(0,3).map(e=>parseInt(e,16)),parseInt(e[3]||`ff`,16)/255]}let i=jr.exec(t);if(i){let e=Array.from(i).slice(1);return[...e.slice(0,3).map(e=>parseInt(e,10)),parseFloat(e[3]||`1`)]}let a=Mr.exec(t);if(a){let[t,n,r,i]=Array.from(a).slice(1).map(parseFloat);if(xr(0,100,n)!==n||xr(0,100,r)!==r)throw new Sr(e);return[...Fr(t,n,r),Number.isNaN(i)?1:i]}throw new Sr(e)}function wr(e){let t=5381,n=e.length;for(;n;)t=t*33^e.charCodeAt(--n);return(t>>>0)%2341}var Tr=e=>parseInt(e.replace(/_/g,``),36),Er=`1q29ehhb 1n09sgk7 1kl1ekf_ _yl4zsno 16z9eiv3 1p29lhp8 _bd9zg04 17u0____ _iw9zhe5 _to73___ _r45e31e _7l6g016 _jh8ouiv _zn3qba8 1jy4zshs 11u87k0u 1ro9yvyo 1aj3xael 1gz9zjz0 _3w8l4xo 1bf1ekf_ _ke3v___ _4rrkb__ 13j776yz _646mbhl _nrjr4__ _le6mbhl 1n37ehkb _m75f91n _qj3bzfz 1939yygw 11i5z6x8 _1k5f8xs 1509441m 15t5lwgf _ae2th1n _tg1ugcv 1lp1ugcv 16e14up_ _h55rw7n _ny9yavn _7a11xb_ 1ih442g9 _pv442g9 1mv16xof 14e6y7tu 1oo9zkds 17d1cisi _4v9y70f _y98m8kc 1019pq0v 12o9zda8 _348j4f4 1et50i2o _8epa8__ _ts6senj 1o350i2o 1mi9eiuo 1259yrp0 1ln80gnw _632xcoy 1cn9zldc _f29edu4 1n490c8q _9f9ziet 1b94vk74 _m49zkct 1kz6s73a 1eu9dtog _q58s1rz 1dy9sjiq __u89jo3 _aj5nkwg _ld89jo3 13h9z6wx _qa9z2ii _l119xgq _bs5arju 1hj4nwk9 1qt4nwk9 1ge6wau6 14j9zlcw 11p1edc_ _ms1zcxe _439shk6 _jt9y70f _754zsow 1la40eju _oq5p___ _x279qkz 1fa5r3rv _yd2d9ip _424tcku _8y1di2_ _zi2uabw _yy7rn9h 12yz980_ __39ljp6 1b59zg0x _n39zfzp 1fy9zest _b33k___ _hp9wq92 1il50hz4 _io472ub _lj9z3eo 19z9ykg0 _8t8iu3a 12b9bl4a 1ak5yw0o _896v4ku _tb8k8lv _s59zi6t _c09ze0p 1lg80oqn 1id9z8wb _238nba5 1kq6wgdi _154zssg _tn3zk49 _da9y6tc 1sg7cv4f _r12jvtt 1gq5fmkz 1cs9rvci _lp9jn1c _xw1tdnb 13f9zje6 16f6973h _vo7ir40 _bt5arjf _rc45e4t _hr4e100 10v4e100 _hc9zke2 _w91egv_ _sj2r1kk 13c87yx8 _vqpds__ _ni8ggk8 _tj9yqfb 1ia2j4r4 _7x9b10u 1fc9ld4j 1eq9zldr _5j9lhpx _ez9zl6o _md61fzm`.split(` `).reduce((e,t)=>{let n=Tr(t.substring(0,3)),r=Tr(t.substring(3)).toString(16),i=``;for(let e=0;e<6-r.length;e++)i+=`0`;return e[n]=`${i}${r}`,e},{});function Dr(e){let t=Er[wr(e.toLowerCase().trim())];if(!t)throw new Sr(e);return`#${t}`}var Or=(e,t)=>Array.from(Array(t)).map(()=>e).join(``),kr=RegExp(`^#${Or(`([a-f0-9])`,3)}([a-f0-9])?$`,`i`),Ar=RegExp(`^#${Or(`([a-f0-9]{2})`,3)}([a-f0-9]{2})?$`,`i`),jr=RegExp(`^rgba?\\(\\s*(\\d+)\\s*${Or(`,\\s*(\\d+)\\s*`,2)}(?:,\\s*([\\d.]+))?\\s*\\)$`,`i`),Mr=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%(?:\s*,\s*([\d.]+))?\s*\)$/i,Nr=/^[a-z]+$/i,Pr=e=>Math.round(e*255),Fr=(e,t,n)=>{let r=n/100;if(t===0)return[r,r,r].map(Pr);let i=(e%360+360)%360/60,a=(1-Math.abs(2*r-1))*(t/100),o=a*(1-Math.abs(i%2-1)),s=0,c=0,l=0;i>=0&&i<1?(s=a,c=o):i>=1&&i<2?(s=o,c=a):i>=2&&i<3?(c=a,l=o):i>=3&&i<4?(c=o,l=a):i>=4&&i<5?(s=o,l=a):i>=5&&i<6&&(s=a,l=o);let u=r-a/2;return[s+u,c+u,l+u].map(Pr)};function Ir(e,t,n,r){return`rgba(${xr(0,255,e).toFixed()}, ${xr(0,255,t).toFixed()}, ${xr(0,255,n).toFixed()}, ${parseFloat(xr(0,1,r).toFixed(3))})`}function Lr(e,t,n){let r=(e,t)=>t===3?e:e/255,[i,a,o,s]=Cr(e).map(r),[c,l,u,d]=Cr(t).map(r),f=d-s,p=n*2-1,m=((p*f===-1?p:p+f/(1+p*f))+1)/2,h=1-m;return Ir((i*h+c*m)*255,(a*h+l*m)*255,(o*h+u*m)*255,d*n+s*(1-n))}function Rr(...e){return t=>{let n=e.length-1,r=xr(0,n,Math.floor(t*n)),i=xr(0,n,Math.ceil(t*n)),a=e[r],o=e[i],s=1/n;return Lr(a,o,(t-s*r)/s)}}function zr(e){let[t,n,r,i]=Cr(e),a=e=>{let t=xr(0,255,e).toString(16);return t.length===1?`0${t}`:t};return`#${a(t)}${a(n)}${a(r)}${i<1?a(Math.round(i*255)):``}`}function Br(){return Br=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Br.apply(null,arguments)}function Vr(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function Hr(e,t){return Hr=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},Hr(e,t)}function Ur(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,Hr(e,t)}function Wr(e){return Wr=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)},Wr(e)}function Gr(e){try{return Function.toString.call(e).indexOf(`[native code]`)!==-1}catch{return typeof e==`function`}}function Kr(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Kr=function(){return!!e})()}function qr(e,t,n){if(Kr())return Reflect.construct.apply(null,arguments);var r=[null];r.push.apply(r,t);var i=new(e.bind.apply(e,r));return n&&Hr(i,n.prototype),i}function Jr(e){var t=typeof Map==`function`?new Map:void 0;return Jr=function(e){if(e===null||!Gr(e))return e;if(typeof e!=`function`)throw TypeError(`Super expression must either be null or a function`);if(t!==void 0){if(t.has(e))return t.get(e);t.set(e,n)}function n(){return qr(e,arguments,Wr(this).constructor)}return n.prototype=Object.create(e.prototype,{constructor:{value:n,enumerable:!1,writable:!0,configurable:!0}}),Hr(n,e)},Jr(e)}function Yr(){var e;return e=arguments.length-1,e<0||arguments.length<=e?void 0:arguments[e]}function Xr(e){return-e}function Zr(e,t){return e+t}function Qr(e,t){return e-t}function $r(e,t){return e*t}function ei(e,t){return e/t}function ti(){return Math.max.apply(Math,arguments)}function ni(){return Math.min.apply(Math,arguments)}function ri(){return Array.of.apply(Array,arguments)}var ii={symbols:{"*":{infix:{symbol:`*`,f:$r,notation:`infix`,precedence:4,rightToLeft:0,argCount:2},symbol:`*`,regSymbol:`\\*`},"/":{infix:{symbol:`/`,f:ei,notation:`infix`,precedence:4,rightToLeft:0,argCount:2},symbol:`/`,regSymbol:`/`},"+":{infix:{symbol:`+`,f:Zr,notation:`infix`,precedence:2,rightToLeft:0,argCount:2},prefix:{symbol:`+`,f:Yr,notation:`prefix`,precedence:3,rightToLeft:0,argCount:1},symbol:`+`,regSymbol:`\\+`},"-":{infix:{symbol:`-`,f:Qr,notation:`infix`,precedence:2,rightToLeft:0,argCount:2},prefix:{symbol:`-`,f:Xr,notation:`prefix`,precedence:3,rightToLeft:0,argCount:1},symbol:`-`,regSymbol:`-`},",":{infix:{symbol:`,`,f:ri,notation:`infix`,precedence:1,rightToLeft:0,argCount:2},symbol:`,`,regSymbol:`,`},"(":{prefix:{symbol:`(`,f:Yr,notation:`prefix`,precedence:0,rightToLeft:0,argCount:1},symbol:`(`,regSymbol:`\\(`},")":{postfix:{symbol:`)`,f:void 0,notation:`postfix`,precedence:0,rightToLeft:0,argCount:1},symbol:`)`,regSymbol:`\\)`},min:{func:{symbol:`min`,f:ni,notation:`func`,precedence:0,rightToLeft:0,argCount:1},symbol:`min`,regSymbol:`min\\b`},max:{func:{symbol:`max`,f:ti,notation:`func`,precedence:0,rightToLeft:0,argCount:1},symbol:`max`,regSymbol:`max\\b`}}},ai=function(e){Ur(t,e);function t(t){return Vr(e.call(this,`An error occurred. See https://github.com/styled-components/polished/blob/main/src/internalHelpers/errors.md#`+t+` for more information.`)||this)}return t}(Jr(Error)),oi=/((?!\w)a|na|hc|mc|dg|me[r]?|xe|ni(?![a-zA-Z])|mm|cp|tp|xp|q(?!s)|hv|xamv|nimv|wv|sm|s(?!\D|$)|ged|darg?|nrut)/g;function si(e){var t={};return t.symbols=e?Br({},ii.symbols,e.symbols):Br({},ii.symbols),t}function ci(e,t){var n,r=e.pop();return t.push(r.f.apply(r,(n=[]).concat.apply(n,t.splice(-r.argCount)))),r.precedence}function li(e,t){var n=si(t),r,i=[n.symbols[`(`].prefix],a=[],o=RegExp(`\\d+(?:\\.\\d+)?|`+Object.keys(n.symbols).map(function(e){return n.symbols[e]}).sort(function(e,t){return t.symbol.length-e.symbol.length}).map(function(e){return e.regSymbol}).join(`|`)+`|(\\S)`,`g`);o.lastIndex=0;var s=!1;do{r=o.exec(e);var c=r||[`)`,void 0],l=c[0],u=c[1],d=n.symbols[l],f=d&&!d.prefix&&!d.func,p=!d||!d.postfix&&!d.infix;if(u||(s?p:f))throw new ai(37,r?r.index:e.length,e);if(s){var m=d.postfix||d.infix;do{var h=i[i.length-1];if((m.precedence-h.precedence||h.rightToLeft)>0)break}while(ci(i,a));s=m.notation===`postfix`,m.symbol!==`)`&&(i.push(m),s&&ci(i,a))}else if(d){if(i.push(d.prefix||d.func),d.func&&(r=o.exec(e),!r||r[0]!==`(`))throw new ai(38,r?r.index:e.length,e)}else a.push(+l),s=!0}while(r&&i.length);if(i.length)throw new ai(39,r?r.index:e.length,e);if(r)throw new ai(40,r?r.index:e.length,e);return a.pop()}function z(e){return e.split(``).reverse().join(``)}function B(e,t){var n=z(e),r=n.match(oi);if(r&&!r.every(function(e){return e===r[0]}))throw new ai(41);return``+li(z(n.replace(oi,``)),t)+(r?z(r[0]):``)}function ui(e,t){return e.substr(-t.length)===t}var di=/^([+-]?(?:\d+|\d*\.\d+))([a-z]*|%)$/;function fi(e){return typeof e==`string`&&e.match(di)?parseFloat(e):e}var pi=function(e){return function(t,n){n===void 0&&(n=`16px`);var r=t,i=n;if(typeof t==`string`){if(!ui(t,`px`))throw new ai(69,e,t);r=fi(t)}if(typeof n==`string`){if(!ui(n,`px`))throw new ai(70,e,n);i=fi(n)}if(typeof r==`string`)throw new ai(71,t,e);if(typeof i==`string`)throw new ai(72,n,e);return``+r/i+e}}(`em`),mi=/^([+-]?(?:\d+|\d*\.\d+))([a-z]*|%)$/;function hi(e){if(typeof e!=`string`)return[e,``];var t=e.match(mi);return t?[parseFloat(e),t[2]]:[e,void 0]}function gi(){return{border:`0`,clip:`rect(0 0 0 0)`,height:`1px`,margin:`-1px`,overflow:`hidden`,padding:`0`,position:`absolute`,whiteSpace:`nowrap`,width:`1px`}}function _i(e){return Math.round(e*255)}function vi(e,t,n){return _i(e)+`,`+_i(t)+`,`+_i(n)}function yi(e,t,n,r){if(r===void 0&&(r=vi),t===0)return r(n,n,n);var i=(e%360+360)%360/60,a=(1-Math.abs(2*n-1))*t,o=a*(1-Math.abs(i%2-1)),s=0,c=0,l=0;i>=0&&i<1?(s=a,c=o):i>=1&&i<2?(s=o,c=a):i>=2&&i<3?(c=a,l=o):i>=3&&i<4?(c=o,l=a):i>=4&&i<5?(s=o,l=a):i>=5&&i<6&&(s=a,l=o);var u=n-a/2,d=s+u,f=c+u,p=l+u;return r(d,f,p)}var bi={aliceblue:`f0f8ff`,antiquewhite:`faebd7`,aqua:`00ffff`,aquamarine:`7fffd4`,azure:`f0ffff`,beige:`f5f5dc`,bisque:`ffe4c4`,black:`000`,blanchedalmond:`ffebcd`,blue:`0000ff`,blueviolet:`8a2be2`,brown:`a52a2a`,burlywood:`deb887`,cadetblue:`5f9ea0`,chartreuse:`7fff00`,chocolate:`d2691e`,coral:`ff7f50`,cornflowerblue:`6495ed`,cornsilk:`fff8dc`,crimson:`dc143c`,cyan:`00ffff`,darkblue:`00008b`,darkcyan:`008b8b`,darkgoldenrod:`b8860b`,darkgray:`a9a9a9`,darkgreen:`006400`,darkgrey:`a9a9a9`,darkkhaki:`bdb76b`,darkmagenta:`8b008b`,darkolivegreen:`556b2f`,darkorange:`ff8c00`,darkorchid:`9932cc`,darkred:`8b0000`,darksalmon:`e9967a`,darkseagreen:`8fbc8f`,darkslateblue:`483d8b`,darkslategray:`2f4f4f`,darkslategrey:`2f4f4f`,darkturquoise:`00ced1`,darkviolet:`9400d3`,deeppink:`ff1493`,deepskyblue:`00bfff`,dimgray:`696969`,dimgrey:`696969`,dodgerblue:`1e90ff`,firebrick:`b22222`,floralwhite:`fffaf0`,forestgreen:`228b22`,fuchsia:`ff00ff`,gainsboro:`dcdcdc`,ghostwhite:`f8f8ff`,gold:`ffd700`,goldenrod:`daa520`,gray:`808080`,green:`008000`,greenyellow:`adff2f`,grey:`808080`,honeydew:`f0fff0`,hotpink:`ff69b4`,indianred:`cd5c5c`,indigo:`4b0082`,ivory:`fffff0`,khaki:`f0e68c`,lavender:`e6e6fa`,lavenderblush:`fff0f5`,lawngreen:`7cfc00`,lemonchiffon:`fffacd`,lightblue:`add8e6`,lightcoral:`f08080`,lightcyan:`e0ffff`,lightgoldenrodyellow:`fafad2`,lightgray:`d3d3d3`,lightgreen:`90ee90`,lightgrey:`d3d3d3`,lightpink:`ffb6c1`,lightsalmon:`ffa07a`,lightseagreen:`20b2aa`,lightskyblue:`87cefa`,lightslategray:`789`,lightslategrey:`789`,lightsteelblue:`b0c4de`,lightyellow:`ffffe0`,lime:`0f0`,limegreen:`32cd32`,linen:`faf0e6`,magenta:`f0f`,maroon:`800000`,mediumaquamarine:`66cdaa`,mediumblue:`0000cd`,mediumorchid:`ba55d3`,mediumpurple:`9370db`,mediumseagreen:`3cb371`,mediumslateblue:`7b68ee`,mediumspringgreen:`00fa9a`,mediumturquoise:`48d1cc`,mediumvioletred:`c71585`,midnightblue:`191970`,mintcream:`f5fffa`,mistyrose:`ffe4e1`,moccasin:`ffe4b5`,navajowhite:`ffdead`,navy:`000080`,oldlace:`fdf5e6`,olive:`808000`,olivedrab:`6b8e23`,orange:`ffa500`,orangered:`ff4500`,orchid:`da70d6`,palegoldenrod:`eee8aa`,palegreen:`98fb98`,paleturquoise:`afeeee`,palevioletred:`db7093`,papayawhip:`ffefd5`,peachpuff:`ffdab9`,peru:`cd853f`,pink:`ffc0cb`,plum:`dda0dd`,powderblue:`b0e0e6`,purple:`800080`,rebeccapurple:`639`,red:`f00`,rosybrown:`bc8f8f`,royalblue:`4169e1`,saddlebrown:`8b4513`,salmon:`fa8072`,sandybrown:`f4a460`,seagreen:`2e8b57`,seashell:`fff5ee`,sienna:`a0522d`,silver:`c0c0c0`,skyblue:`87ceeb`,slateblue:`6a5acd`,slategray:`708090`,slategrey:`708090`,snow:`fffafa`,springgreen:`00ff7f`,steelblue:`4682b4`,tan:`d2b48c`,teal:`008080`,thistle:`d8bfd8`,tomato:`ff6347`,turquoise:`40e0d0`,violet:`ee82ee`,wheat:`f5deb3`,white:`fff`,whitesmoke:`f5f5f5`,yellow:`ff0`,yellowgreen:`9acd32`};function xi(e){if(typeof e!=`string`)return e;var t=e.toLowerCase();return bi[t]?`#`+bi[t]:e}var Si=/^#[a-fA-F0-9]{6}$/,Ci=/^#[a-fA-F0-9]{8}$/,wi=/^#[a-fA-F0-9]{3}$/,Ti=/^#[a-fA-F0-9]{4}$/,Ei=/^rgb\(\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*\)$/i,Di=/^rgb(?:a)?\(\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,|\/)\s*([-+]?\d*[.]?\d+[%]?)\s*\)$/i,Oi=/^hsl\(\s*(\d{0,3}[.]?[0-9]+(?:deg)?)\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*\)$/i,ki=/^hsl(?:a)?\(\s*(\d{0,3}[.]?[0-9]+(?:deg)?)\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,|\/)\s*([-+]?\d*[.]?\d+[%]?)\s*\)$/i;function Ai(e){if(typeof e!=`string`)throw new ai(3);var t=xi(e);if(t.match(Si))return{red:parseInt(``+t[1]+t[2],16),green:parseInt(``+t[3]+t[4],16),blue:parseInt(``+t[5]+t[6],16)};if(t.match(Ci)){var n=parseFloat((parseInt(``+t[7]+t[8],16)/255).toFixed(2));return{red:parseInt(``+t[1]+t[2],16),green:parseInt(``+t[3]+t[4],16),blue:parseInt(``+t[5]+t[6],16),alpha:n}}if(t.match(wi))return{red:parseInt(``+t[1]+t[1],16),green:parseInt(``+t[2]+t[2],16),blue:parseInt(``+t[3]+t[3],16)};if(t.match(Ti)){var r=parseFloat((parseInt(``+t[4]+t[4],16)/255).toFixed(2));return{red:parseInt(``+t[1]+t[1],16),green:parseInt(``+t[2]+t[2],16),blue:parseInt(``+t[3]+t[3],16),alpha:r}}var i=Ei.exec(t);if(i)return{red:parseInt(``+i[1],10),green:parseInt(``+i[2],10),blue:parseInt(``+i[3],10)};var a=Di.exec(t.substring(0,50));if(a)return{red:parseInt(``+a[1],10),green:parseInt(``+a[2],10),blue:parseInt(``+a[3],10),alpha:parseFloat(``+a[4])>1?parseFloat(``+a[4])/100:parseFloat(``+a[4])};var o=Oi.exec(t);if(o){var s=`rgb(`+yi(parseInt(``+o[1],10),parseInt(``+o[2],10)/100,parseInt(``+o[3],10)/100)+`)`,c=Ei.exec(s);if(!c)throw new ai(4,t,s);return{red:parseInt(``+c[1],10),green:parseInt(``+c[2],10),blue:parseInt(``+c[3],10)}}var l=ki.exec(t.substring(0,50));if(l){var u=`rgb(`+yi(parseInt(``+l[1],10),parseInt(``+l[2],10)/100,parseInt(``+l[3],10)/100)+`)`,d=Ei.exec(u);if(!d)throw new ai(4,t,u);return{red:parseInt(``+d[1],10),green:parseInt(``+d[2],10),blue:parseInt(``+d[3],10),alpha:parseFloat(``+l[4])>1?parseFloat(``+l[4])/100:parseFloat(``+l[4])}}throw new ai(5)}function ji(e){var t=e.red/255,n=e.green/255,r=e.blue/255,i=Math.max(t,n,r),a=Math.min(t,n,r),o=(i+a)/2;if(i===a)return e.alpha===void 0?{hue:0,saturation:0,lightness:o}:{hue:0,saturation:0,lightness:o,alpha:e.alpha};var s,c=i-a,l=o>.5?c/(2-i-a):c/(i+a);switch(i){case t:s=(n-r)/c+(n<r?6:0);break;case n:s=(r-t)/c+2;break;default:s=(t-n)/c+4;break}return s*=60,e.alpha===void 0?{hue:s,saturation:l,lightness:o}:{hue:s,saturation:l,lightness:o,alpha:e.alpha}}function Mi(e){return ji(Ai(e))}var Ni=function(e){return e.length===7&&e[1]===e[2]&&e[3]===e[4]&&e[5]===e[6]?`#`+e[1]+e[3]+e[5]:e};function Pi(e){var t=e.toString(16);return t.length===1?`0`+t:t}function Fi(e){return Pi(Math.round(e*255))}function Ii(e,t,n){return Ni(`#`+Fi(e)+Fi(t)+Fi(n))}function Li(e,t,n){return yi(e,t,n,Ii)}function Ri(e,t,n){if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`)return Li(e,t,n);if(typeof e==`object`&&t===void 0&&n===void 0)return Li(e.hue,e.saturation,e.lightness);throw new ai(1)}function zi(e,t,n,r){if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`&&typeof r==`number`)return r>=1?Li(e,t,n):`rgba(`+yi(e,t,n)+`,`+r+`)`;if(typeof e==`object`&&t===void 0&&n===void 0&&r===void 0)return e.alpha>=1?Li(e.hue,e.saturation,e.lightness):`rgba(`+yi(e.hue,e.saturation,e.lightness)+`,`+e.alpha+`)`;throw new ai(2)}function Bi(e,t,n){if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`)return Ni(`#`+Pi(e)+Pi(t)+Pi(n));if(typeof e==`object`&&t===void 0&&n===void 0)return Ni(`#`+Pi(e.red)+Pi(e.green)+Pi(e.blue));throw new ai(6)}function Vi(e,t,n,r){if(typeof e==`string`&&typeof t==`number`){var i=Ai(e);return`rgba(`+i.red+`,`+i.green+`,`+i.blue+`,`+t+`)`}else if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`&&typeof r==`number`)return r>=1?Bi(e,t,n):`rgba(`+e+`,`+t+`,`+n+`,`+r+`)`;else if(typeof e==`object`&&t===void 0&&n===void 0&&r===void 0)return e.alpha>=1?Bi(e.red,e.green,e.blue):`rgba(`+e.red+`,`+e.green+`,`+e.blue+`,`+e.alpha+`)`;throw new ai(7)}var Hi=function(e){return typeof e.red==`number`&&typeof e.green==`number`&&typeof e.blue==`number`&&(typeof e.alpha!=`number`||e.alpha===void 0)},Ui=function(e){return typeof e.red==`number`&&typeof e.green==`number`&&typeof e.blue==`number`&&typeof e.alpha==`number`},Wi=function(e){return typeof e.hue==`number`&&typeof e.saturation==`number`&&typeof e.lightness==`number`&&(typeof e.alpha!=`number`||e.alpha===void 0)},Gi=function(e){return typeof e.hue==`number`&&typeof e.saturation==`number`&&typeof e.lightness==`number`&&typeof e.alpha==`number`};function Ki(e){if(typeof e!=`object`)throw new ai(8);if(Ui(e))return Vi(e);if(Hi(e))return Bi(e);if(Gi(e))return zi(e);if(Wi(e))return Ri(e);throw new ai(8)}function qi(e,t,n){return function(){var r=n.concat(Array.prototype.slice.call(arguments));return r.length>=t?e.apply(this,r):qi(e,t,r)}}function V(e){return qi(e,e.length,[])}function H(e,t){if(t===`transparent`)return t;var n=Mi(t);return Ki(Br({},n,{hue:n.hue+parseFloat(e)}))}V(H);function Ji(e,t,n){return Math.max(e,Math.min(t,n))}function Yi(e,t){if(t===`transparent`)return t;var n=Mi(t);return Ki(Br({},n,{lightness:Ji(0,1,n.lightness-parseFloat(e))}))}var Xi=V(Yi);function Zi(e,t){if(t===`transparent`)return t;var n=Mi(t);return Ki(Br({},n,{saturation:Ji(0,1,n.saturation-parseFloat(e))}))}V(Zi);function Qi(e){if(e===`transparent`)return 0;var t=Ai(e),n=Object.keys(t).map(function(e){var n=t[e]/255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4}),r=n[0],i=n[1],a=n[2];return parseFloat((.2126*r+.7152*i+.0722*a).toFixed(3))}function $i(e,t){var n=Qi(e),r=Qi(t);return parseFloat((n>r?(n+.05)/(r+.05):(r+.05)/(n+.05)).toFixed(2))}function ea(e,t){if(t===`transparent`)return t;var n=Mi(t);return Ki(Br({},n,{lightness:Ji(0,1,n.lightness+parseFloat(e))}))}var ta=V(ea);function na(e,t,n){if(t===`transparent`)return n;if(n===`transparent`)return t;if(e===0)return n;var r=Ai(t),i=Br({},r,{alpha:typeof r.alpha==`number`?r.alpha:1}),a=Ai(n),o=Br({},a,{alpha:typeof a.alpha==`number`?a.alpha:1}),s=i.alpha-o.alpha,c=parseFloat(e)*2-1,l=((c*s===-1?c:c+s)/(1+c*s)+1)/2,u=1-l;return Vi({red:Math.floor(i.red*l+o.red*u),green:Math.floor(i.green*l+o.green*u),blue:Math.floor(i.blue*l+o.blue*u),alpha:i.alpha*parseFloat(e)+o.alpha*(1-parseFloat(e))})}var ra=V(na);function ia(e,t){if(t===`transparent`)return t;var n=Ai(t);return Vi(Br({},n,{alpha:Ji(0,1,((typeof n.alpha==`number`?n.alpha:1)*100+parseFloat(e)*100)/100)}))}V(ia);var aa=`#000`,oa=`#fff`;function sa(e,t,n,r){t===void 0&&(t=aa),n===void 0&&(n=oa),r===void 0&&(r=!0);var i=Qi(e)>.179,a=i?t:n;return!r||$i(e,a)>=4.5?a:i?aa:oa}function ca(e,t){if(t===`transparent`)return t;var n=Mi(t);return Ki(Br({},n,{saturation:Ji(0,1,n.saturation+parseFloat(e))}))}V(ca);function la(e,t){return t===`transparent`?t:Ki(Br({},Mi(t),{hue:parseFloat(e)}))}V(la);function ua(e,t){return t===`transparent`?t:Ki(Br({},Mi(t),{lightness:parseFloat(e)}))}V(ua);function da(e,t){return t===`transparent`?t:Ki(Br({},Mi(t),{saturation:parseFloat(e)}))}V(da);function fa(e,t){return t===`transparent`?t:ra(parseFloat(e),`rgb(0, 0, 0)`,t)}V(fa);function pa(e,t){return t===`transparent`?t:ra(parseFloat(e),`rgb(255, 255, 255)`,t)}V(pa);function ma(e,t){if(t===`transparent`)return t;var n=Ai(t);return Vi(Br({},n,{alpha:Ji(0,1,((typeof n.alpha==`number`?n.alpha:1)*100-parseFloat(e)*100).toFixed(2)/100)}))}V(ma);var ha=o(((e,t)=>{var n=`__lodash_hash_undefined__`,r=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,i=/^\w*$/,a=/^\./,o=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,s=/[\\^$.*+?()[\]{}|]/g,c=/\\(\\)?/g,l=/^\[object .+?Constructor\]$/,u=typeof global==`object`&&global&&global.Object===Object&&global,d=typeof self==`object`&&self&&self.Object===Object&&self,f=u||d||Function(`return this`)();function p(e,t){return e?.[t]}function m(e){var t=!1;if(e!=null&&typeof e.toString!=`function`)try{t=!!(e+``)}catch{}return t}var h=Array.prototype,g=Function.prototype,_=Object.prototype,v=f[`__core-js_shared__`],y=function(){var e=/[^.]+$/.exec(v&&v.keys&&v.keys.IE_PROTO||``);return e?`Symbol(src)_1.`+e:``}(),b=g.toString,x=_.hasOwnProperty,S=_.toString,C=RegExp(`^`+b.call(x).replace(s,`\\$&`).replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,`$1.*?`)+`$`),w=f.Symbol,T=h.splice,E=be(f,`Map`),D=be(Object,`create`),O=w?w.prototype:void 0,ee=O?O.toString:void 0;function k(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function te(){this.__data__=D?D(null):{}}function ne(e){return this.has(e)&&delete this.__data__[e]}function re(e){var t=this.__data__;if(D){var r=t[e];return r===n?void 0:r}return x.call(t,e)?t[e]:void 0}function A(e){var t=this.__data__;return D?t[e]!==void 0:x.call(t,e)}function ie(e,t){var r=this.__data__;return r[e]=D&&t===void 0?n:t,this}k.prototype.clear=te,k.prototype.delete=ne,k.prototype.get=re,k.prototype.has=A,k.prototype.set=ie;function ae(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function j(){this.__data__=[]}function oe(e){var t=this.__data__,n=he(t,e);return n<0?!1:(n==t.length-1?t.pop():T.call(t,n,1),!0)}function M(e){var t=this.__data__,n=he(t,e);return n<0?void 0:t[n][1]}function se(e){return he(this.__data__,e)>-1}function ce(e,t){var n=this.__data__,r=he(n,e);return r<0?n.push([e,t]):n[r][1]=t,this}ae.prototype.clear=j,ae.prototype.delete=oe,ae.prototype.get=M,ae.prototype.has=se,ae.prototype.set=ce;function le(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function ue(){this.__data__={hash:new k,map:new(E||ae),string:new k}}function de(e){return ye(this,e).delete(e)}function fe(e){return ye(this,e).get(e)}function pe(e){return ye(this,e).has(e)}function me(e,t){return ye(this,e).set(e,t),this}le.prototype.clear=ue,le.prototype.delete=de,le.prototype.get=fe,le.prototype.has=pe,le.prototype.set=me;function he(e,t){for(var n=e.length;n--;)if(Oe(e[n][0],t))return n;return-1}function ge(e,t){t=xe(t,e)?[t]:ve(t);for(var n=0,r=t.length;e!=null&&n<r;)e=e[Te(t[n++])];return n&&n==r?e:void 0}function N(e){return!je(e)||Ce(e)?!1:(Ae(e)||m(e)?C:l).test(Ee(e))}function _e(e){if(typeof e==`string`)return e;if(Ne(e))return ee?ee.call(e):``;var t=e+``;return t==`0`&&1/e==-1/0?`-0`:t}function ve(e){return ke(e)?e:we(e)}function ye(e,t){var n=e.__data__;return Se(t)?n[typeof t==`string`?`string`:`hash`]:n.map}function be(e,t){var n=p(e,t);return N(n)?n:void 0}function xe(e,t){if(ke(e))return!1;var n=typeof e;return n==`number`||n==`symbol`||n==`boolean`||e==null||Ne(e)?!0:i.test(e)||!r.test(e)||t!=null&&e in Object(t)}function Se(e){var t=typeof e;return t==`string`||t==`number`||t==`symbol`||t==`boolean`?e!==`__proto__`:e===null}function Ce(e){return!!y&&y in e}var we=De(function(e){e=Pe(e);var t=[];return a.test(e)&&t.push(``),e.replace(o,function(e,n,r,i){t.push(r?i.replace(c,`$1`):n||e)}),t});function Te(e){if(typeof e==`string`||Ne(e))return e;var t=e+``;return t==`0`&&1/e==-1/0?`-0`:t}function Ee(e){if(e!=null){try{return b.call(e)}catch{}try{return e+``}catch{}}return``}function De(e,t){if(typeof e!=`function`||t&&typeof t!=`function`)throw TypeError(`Expected a function`);var n=function(){var r=arguments,i=t?t.apply(this,r):r[0],a=n.cache;if(a.has(i))return a.get(i);var o=e.apply(this,r);return n.cache=a.set(i,o),o};return n.cache=new(De.Cache||le),n}De.Cache=le;function Oe(e,t){return e===t||e!==e&&t!==t}var ke=Array.isArray;function Ae(e){var t=je(e)?S.call(e):``;return t==`[object Function]`||t==`[object GeneratorFunction]`}function je(e){var t=typeof e;return!!e&&(t==`object`||t==`function`)}function Me(e){return!!e&&typeof e==`object`}function Ne(e){return typeof e==`symbol`||Me(e)&&S.call(e)==`[object Symbol]`}function Pe(e){return e==null?``:_e(e)}function Fe(e,t,n){var r=e==null?void 0:ge(e,t);return r===void 0?n:r}t.exports=Fe})),ga=o(((e,t)=>{var n=`__lodash_hash_undefined__`,r=/[\\^$.*+?()[\]{}|]/g,i=/^\[object .+?Constructor\]$/,a=typeof global==`object`&&global&&global.Object===Object&&global,o=typeof self==`object`&&self&&self.Object===Object&&self,s=a||o||Function(`return this`)();function c(e,t){return e?.[t]}function l(e){var t=!1;if(e!=null&&typeof e.toString!=`function`)try{t=!!(e+``)}catch{}return t}var u=Array.prototype,d=Function.prototype,f=Object.prototype,p=s[`__core-js_shared__`],m=function(){var e=/[^.]+$/.exec(p&&p.keys&&p.keys.IE_PROTO||``);return e?`Symbol(src)_1.`+e:``}(),h=d.toString,g=f.hasOwnProperty,_=f.toString,v=RegExp(`^`+h.call(g).replace(r,`\\$&`).replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,`$1.*?`)+`$`),y=u.splice,b=ue(s,`Map`),x=ue(Object,`create`);function S(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function C(){this.__data__=x?x(null):{}}function w(e){return this.has(e)&&delete this.__data__[e]}function T(e){var t=this.__data__;if(x){var r=t[e];return r===n?void 0:r}return g.call(t,e)?t[e]:void 0}function E(e){var t=this.__data__;return x?t[e]!==void 0:g.call(t,e)}function D(e,t){var r=this.__data__;return r[e]=x&&t===void 0?n:t,this}S.prototype.clear=C,S.prototype.delete=w,S.prototype.get=T,S.prototype.has=E,S.prototype.set=D;function O(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function ee(){this.__data__=[]}function k(e){var t=this.__data__,n=se(t,e);return n<0?!1:(n==t.length-1?t.pop():y.call(t,n,1),!0)}function te(e){var t=this.__data__,n=se(t,e);return n<0?void 0:t[n][1]}function ne(e){return se(this.__data__,e)>-1}function re(e,t){var n=this.__data__,r=se(n,e);return r<0?n.push([e,t]):n[r][1]=t,this}O.prototype.clear=ee,O.prototype.delete=k,O.prototype.get=te,O.prototype.has=ne,O.prototype.set=re;function A(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function ie(){this.__data__={hash:new S,map:new(b||O),string:new S}}function ae(e){return le(this,e).delete(e)}function j(e){return le(this,e).get(e)}function oe(e){return le(this,e).has(e)}function M(e,t){return le(this,e).set(e,t),this}A.prototype.clear=ie,A.prototype.delete=ae,A.prototype.get=j,A.prototype.has=oe,A.prototype.set=M;function se(e,t){for(var n=e.length;n--;)if(he(e[n][0],t))return n;return-1}function ce(e){return!N(e)||fe(e)?!1:(ge(e)||l(e)?v:i).test(pe(e))}function le(e,t){var n=e.__data__;return de(t)?n[typeof t==`string`?`string`:`hash`]:n.map}function ue(e,t){var n=c(e,t);return ce(n)?n:void 0}function de(e){var t=typeof e;return t==`string`||t==`number`||t==`symbol`||t==`boolean`?e!==`__proto__`:e===null}function fe(e){return!!m&&m in e}function pe(e){if(e!=null){try{return h.call(e)}catch{}try{return e+``}catch{}}return``}function me(e,t){if(typeof e!=`function`||t&&typeof t!=`function`)throw TypeError(`Expected a function`);var n=function(){var r=arguments,i=t?t.apply(this,r):r[0],a=n.cache;if(a.has(i))return a.get(i);var o=e.apply(this,r);return n.cache=a.set(i,o),o};return n.cache=new(me.Cache||A),n}me.Cache=A;function he(e,t){return e===t||e!==e&&t!==t}function ge(e){var t=N(e)?_.call(e):``;return t==`[object Function]`||t==`[object GeneratorFunction]`}function N(e){var t=typeof e;return!!e&&(t==`object`||t==`function`)}t.exports=me})),_a=c(ha()),va=c(ga()),ya=(e,t,n)=>{if(t!==n){let r=Math.abs(t-n)/100*.05;return t>n?Xi(r,e):ta(r,e)}return e},ba=(e,t,n,r)=>{let i;if(e===void 0)i=r===`dark`?n===void 0?600:500:700;else if(i=parseInt(e.toString(),10),isNaN(i))throw TypeError(`Error: unexpected '${typeof e}' type for color shade "${e}"`);return i+(t||0)},xa=(e,t,n,r,i)=>{let a=ba(t,n,r,i),o=e[a];if(!o){let t=Object.keys(e).map(e=>parseInt(e,10)).reduce((e,t)=>Math.abs(t-a)<Math.abs(e-a)?t:e);o=ya(e[t],a,t)}return o},Sa=e=>{let t=[`currentcolor`,`inherit`,`transparent`].includes(e);if(!t)try{t=!!Cr(e)}catch{t=!1}return t};function Ca(e,t,n=0){if(typeof e!=`number`||isNaN(e))throw Error(`Target must be a number.`);if(!Array.isArray(t))throw Error(`Second argument must be an array.`);let r=n,i=t.length-1;if(e<t[r])return r;if(e>t[i])return i;for(;r<=i;){let n=Math.floor((r+i)/2);if(t[n]===e)return n;t[n]<e?r=n+1:i=n-1}return t[r]-e<e-t[i]?r:i}var wa={100:1.08,200:1.2,300:1.35,400:2,500:2.8,600:3.3,700:5,800:10,900:13,1e3:16,1100:17.5,1200:19},Ta=(0,va.default)(e=>{let t=Rr(`#FFF`,e,`#000`),n=e=>t(e/200),r=[],i=[];for(let e=0;e<=200;e++){let t=zr(n(e));r.push(t),i.push($i(`#FFF`,t))}let a={},o=0;for(let e in wa)if(Object.prototype.hasOwnProperty.call(wa,e)){let t=wa[e],n=Ca(t,i,o);o=n+1,a[e]=r[n]}return a}),Ea=(e,t,n,r,i,a,o,s)=>{let c,l=e[i]||i;if(Object.prototype.hasOwnProperty.call(t,l)&&(l=t[l]),typeof l==`object`?c=xa(l,a,o,s,r):Sa(l)&&(a===void 0?c=l:(l=Ta(l),c=xa(l,a,o,s,r))),c&&s){let e=s>1?n[s]:s;if(e===void 0)throw Error("Error: invalid `transparency` parameter");c=Vi(c,e)}return c},Da=(e,t)=>{let n=(0,_a.default)(e,t);if(typeof n==`string`)return n;throw n===void 0?ReferenceError(`Error: color variable '${t}' is not defined`):TypeError(`Error: unexpected '${typeof n}' type for color variable "${t}"`)},Oa=e=>{let t;try{let[n,r,i,a]=Cr(e);t={property:zr(`rgb(${n}, ${r}, ${i})`),transparency:a}}catch{let n=/rgba\s*\(\s*(?<property>[#\w.]+)\s*,\s*(?<alpha>[\w.]+)\s*\)/gu.exec(e);if(n&&n.groups)t={property:n.groups.property,transparency:parseFloat(n.groups.alpha)};else throw Error(`Error: invalid \`rgba\` value "${e}"`)}return t},ka=(e,t,n)=>{let r={},i=Da(t,e);if(i.startsWith(`rgba`)){let e=Oa(i);i=e.property,r.transparency=e.transparency}let[a,o]=i.split(/\.(?<value>.*)/u);return a===`palette`?r.hue=Da(n,o):(r.hue=a,o!==void 0&&(r.shade=parseInt(o,10))),r},Aa=new WeakMap,ja={colors:0,palette:0,opacity:0};Aa.set(gr.colors,ja.colors),Aa.set(gr.palette,ja.palette),Aa.set(gr.opacity,ja.opacity);var Ma=({dark:e,hue:t,light:n,offset:r,shade:i,theme:a,transparency:o,variable:s})=>{let c;a.colors&&(c=Aa.get(a.colors),c===void 0&&(c=++ja.colors,Aa.set(a.colors,c)));let l;a.opacity&&(l=Aa.get(a.opacity),l===void 0&&(l=++ja.opacity,Aa.set(a.opacity,l)));let u;a.palette&&(u=Aa.get(a.palette),u===void 0&&(u=++ja.palette,Aa.set(a.palette,u)));let d=`{${c},${u},${l}}`;return s!==void 0&&(d+=`,${s}`),t!==void 0&&(d+=`,${t}`),i!==void 0&&(d+=`,${i}`),r!==void 0&&(d+=`,${r}`),o!==void 0&&(d+=`,${o}`),e!==void 0&&(d+=`,${JSON.stringify(e)}`),n!==void 0&&(d+=`,${JSON.stringify(n)}`),d},U=(0,va.default)(({dark:e,hue:t,light:n,offset:r,shade:i,theme:a,transparency:o,variable:s})=>{let c,l=a.palette&&Object.keys(a.palette).length>0?a.palette:gr.palette,{base:u,variables:d,...f}=a.colors&&Object.keys(a.colors).length>0?a.colors:gr.colors,p=u===`dark`?`dark`:`light`,m=p===`dark`?e:n,h=m?.hue||t,g=m?.shade===void 0?i:m.shade,_=m?.offset===void 0?r:m.offset,v=m?.transparency===void 0?o:m.transparency;if(s){let e=ka(s,d?.[p]?d[p]:gr.colors.variables[p],l);h=e.hue,g=e.shade,v=v===void 0?e.transparency:v}if(h&&(c=Ea(f,l,a.opacity&&Object.keys(a.opacity).length>0?a.opacity:gr.opacity,p,h,g,_,v)),c===void 0)throw Error("Error: invalid `getColor` parameters");return c},({dark:e,hue:t,light:n,offset:r,shade:i,theme:a,transparency:o,variable:s})=>Ma({dark:e,hue:t,light:n,offset:r,shade:i,theme:a,transparency:o,variable:s})),Na={black:`#000`,white:`#fff`,product:{support:`#00a656`,message:`#37b8af`,explore:`#30aabc`,gather:`#f6c8be`,guide:`#eb4962`,connect:`#ff6224`,chat:`#f79a3e`,talk:`#efc93d`,sell:`#c38f00`},grey:{100:`#f8f9f9`,200:`#e9ebed`,300:`#d8dcde`,400:`#c2c8cc`,500:`#87929d`,600:`#68737d`,700:`#49545c`,800:`#2f3941`},blue:{100:`#edf7ff`,200:`#cee2f2`,300:`#adcce4`,400:`#5293c7`,500:`#337fbd`,600:`#1f73b7`,700:`#144a75`,800:`#0f3554`},red:{100:`#fff0f1`,200:`#f5d5d8`,300:`#f5b5ba`,400:`#e35b66`,500:`#d93f4c`,600:`#cc3340`,700:`#8c232c`,800:`#681219`},yellow:{100:`#fff7ed`,200:`#ffeedb`,300:`#fed6a8`,400:`#ffb057`,500:`#f79a3e`,600:`#ed8f1c`,700:`#ad5918`,800:`#703815`},green:{100:`#edf8f4`,200:`#d1e8df`,300:`#aecfc2`,400:`#5eae91`,500:`#228f67`,600:`#038153`,700:`#186146`,800:`#0b3b29`},kale:{100:`#f5fcfc`,200:`#daeded`,300:`#bdd9d7`,400:`#90bbbb`,500:`#498283`,600:`#17494d`,700:`#03363d`,800:`#012b30`},fuschia:{400:`#d653c2`,600:`#a81897`,M400:`#cf62a8`,M600:`#a8458c`},pink:{400:`#ec4d63`,600:`#d42054`,M400:`#d57287`,M600:`#b23a5d`},crimson:{400:`#e34f32`,600:`#c72a1c`,M400:`#cc6c5b`,M600:`#b24a3c`},orange:{400:`#de701d`,600:`#bf5000`,M400:`#d4772c`,M600:`#b35827`},lemon:{400:`#ffd424`,600:`#ffbb10`,M400:`#e7a500`,M600:`#c38f00`},lime:{400:`#43b324`,600:`#2e8200`,M400:`#519e2d`,M600:`#47782c`},mint:{400:`#00a656`,600:`#058541`,M400:`#299c66`,M600:`#2e8057`},teal:{400:`#02a191`,600:`#028079`,M400:`#2d9e8f`,M600:`#3c7873`},azure:{400:`#3091ec`,600:`#1371d6`,M400:`#5f8dcf`,M600:`#3a70b2`},royal:{400:`#5d7df5`,600:`#3353e2`,M400:`#7986d8`,M600:`#4b61c3`},purple:{400:`#b552e2`,600:`#6a27b8`,M400:`#b072cc`,M600:`#9358b0`}},Pa=(e,t,n)=>{if(t!==n){let r=Math.abs(t-n)/100*.05;return t>n?Xi(r,e):ta(r,e)}return e},Fa=new WeakMap,Ia={colors:0,palette:0};Fa.set(gr.colors,Ia.colors),Fa.set(gr.palette,Ia.palette);var La=({hue:e,shade:t,theme:n,transparency:r})=>{let i=`${typeof e==`object`?JSON.stringify(e):e}`;if(t!==void 0&&(i+=`,${t}`),n!==void 0){let e;n.colors&&(e=Fa.get(n.colors),e===void 0&&(e=++Ia.colors,Fa.set(n.colors,e)));let t;n.palette&&(t=Fa.get(n.palette),t===void 0&&(t=++Ia.palette,Fa.set(n.palette,t))),i+=`,{${e},${t}}`}return r!==void 0&&(i+=`,${r}`),i},Ra=(0,va.default)((e,t=600,n,r)=>{let i;if(isNaN(t))return;let a={background:Na.white,foreground:Na.grey[800],...n&&n.palette?{...n.palette,...Na}:{...gr.palette,...Na}},o=n&&n.colors?n.colors:gr.colors,s;if(s=typeof e==`string`&&o[e]||e,Object.prototype.hasOwnProperty.call(a,s)&&(s=a[s]),typeof s==`object`){if(i=s[t],!i){let e=Object.keys(s).map(e=>parseInt(e,10)).reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e);i=Pa(s[e],t,e)}}else i=Pa(s,t,600);return r&&(i=Vi(i,r)),i},(e,t,n,r)=>La({hue:e,shade:t,theme:n,transparency:r})),za={end:`right`,"end-top":`right-start`,"end-bottom":`right-end`,start:`left`,"start-top":`left-start`,"start-bottom":`left-end`},Ba={left:`right`,"left-start":`right-start`,"left-end":`right-end`,right:`left`,"right-start":`left-start`,"right-end":`left-end`},Va=(e,t)=>{let n=za[e]||e;return t.rtl&&(n=Ba[n]||n),n},Ha={top:[`top-start`,`top`,`top-end`],right:[`right-start`,`right`,`right-end`],bottom:[`bottom-start`,`bottom`,`bottom-end`],left:[`left-start`,`left`,`left-end`]},Ua={top:`bottom`,right:`left`,bottom:`top`,left:`right`},Wa=(e,t,n)=>{if(Array.isArray(n)&&n.length>0)return n.map(e=>Va(e,t));let r=e.split(`-`)[0],i=[...Ha[r]],a=Ha[Ua[r]];return i.splice(i.indexOf(e),1),[...i,...a]},Ga=(e,t,n)=>{let r=Va(t,e);return[r,Wa(r,e,n)]},Ka=({boxShadow:e,inset:t=!1,color:n={variable:`border.primaryEmphasis`},shadowWidth:r=`md`,spacerColor:i={variable:`background.default`},spacerWidth:a=`xs`,theme:o=gr,...s})=>{let c=s,l=c.hue?Ra(c.hue,c.shade,o):U({...n,theme:o}),u=o.shadows[r](l);if(a===null)return`${t?`inset`:``} ${u}`;let d=c.spacerHue?Ra(c.spacerHue,c.spacerShade,o):U({...i,theme:o}),f=`
    ${t?`inset`:``} ${o.shadows[a](d)},
    ${t?`inset`:``} ${u}`;return e?`${f}, ${e}`:f},qa=({theme:e,value:t})=>U(/^[a-z]+\.[a-z]+$/giu.test(t)?{variable:t,theme:e}:{hue:t,theme:e});function Ja(e,t){let[n,r]=hi(e.toString()),[i,a]=hi(t.toString());if(r&&r!==`px`)throw Error(`Unexpected \`height\` with '${r}' units.`);if(a&&a!==`px`)throw Error(`Unexpected \`fontSize\` with '${a}' units.`);return n/i}var Ya=(e,t)=>{let n=e.split(`-`)[0];return F([`&`,`::before,&`,`::after{animation:0.3s ease-in-out `,`;}`],t,t,L([`0%,66%{`,`:2px;border:transparent;}`],n))},Xa=(e,t,n,r)=>{let i=t/-2,a=Math.round((i+n+.3)*100)/100,o=`${i}px`,s=`${a}px`,c=`${t+r}px`,l=r===0?`50%`:`calc(50% + ${r}px)`,u,d;return e.startsWith(`top`)?(d=`rotate(-135deg)`,u=F([`top:`,`;right:`,`;left:`,`;margin-left:`,`;`],s,e===`top-right`&&c,e===`top`?l:e===`top-left`&&c,e===`top`&&o)):e.startsWith(`right`)?(d=`rotate(-45deg)`,u=F([`top:`,`;right:`,`;bottom:`,`;margin-top:`,`;`],e===`right`?l:e===`right-top`&&c,s,e===`right-bottom`&&c,e===`right`&&o)):e.startsWith(`bottom`)?(d=`rotate(45deg)`,u=F([`right:`,`;bottom:`,`;left:`,`;margin-left:`,`;`],e===`bottom-right`&&c,s,e===`bottom`?l:e===`bottom-left`&&c,e===`bottom`&&o)):e.startsWith(`left`)&&(d=`rotate(135deg)`,u=F([`top:`,`;bottom:`,`;left:`,`;margin-top:`,`;`],e===`left`?l:e===`left-top`&&c,c,s,e===`left`&&o)),F([`&::before,&::after{transform:`,`;`,`;}`],d,u)};function Za(e,t={}){let n=fi(t.inset||`0`),r=fi(t.size||`6`),i=fi(t.shift||`0`),a=r*2/Math.sqrt(2)+2,o=Math.round(a*100)/100,s=`${o}px`;return F([`position:relative;&::before,&::after{position:absolute;border-width:inherit;border-style:inherit;background-color:inherit;width:`,`;height:`,`;content:'';box-sizing:inherit;}&::before{border-color:inherit;clip-path:polygon(100% `,`px,`,`px 100%,100% 100%);}&::after{border-color:transparent;background-clip:content-box;clip-path:polygon(100% `,`px,`,`px 100%,100% 100%);}`,`;`,`;`],s,s,2,2,0,0,Xa(e,o,n,i),t.animationModifier&&Ya(e,t.animationModifier))}var Qa=(e,t,n,r,i=!0)=>{let a=i?t[n]:void 0;return(0,g.useMemo)(()=>{if(i){if(n===`children`)throw Error("Error: `children` is not a valid `useText` prop.");if(a===null||a===``)throw Error(e.displayName?`Error: you must provide a valid \`${n}\` text value for <${e.displayName}>.`:`Error: you must provide a valid \`${n}\` text value.`);if(a===void 0)return r}return a},[e.displayName,a,n,r,i])},$a=`&:focus-visible`,eo=({condition:e=!0,selector:t=$a,shadowWidth:n=`md`,spacerWidth:r=`xs`,styles:{boxShadow:i,...a}={},theme:o,...s})=>{let c=e?Ka({boxShadow:i,shadowWidth:n,spacerWidth:r,theme:o,...s}):i,l,u;return r===null?l=o.shadowWidths[n]:(l=`${B(`${o.shadowWidths[n]} - ${o.shadowWidths[r]}`)} solid transparent`,u=o.shadowWidths[r]),F([`&:focus{outline:none;}`,`{outline:`,`;outline-offset:`,`;box-shadow:`,`;`,`}`],t,l,u,c,a)},to=I(({children:e,theme:t,...n})=>(0,g.cloneElement)(g.Children.only(e),n)).withConfig({displayName:`StyledBaseIcon`,componentId:`sc-1moykgb-0`})([``]),no=[`top`,`top-start`,`top-end`,`bottom`,`bottom-start`,`bottom-end`,`end`,`end-top`,`end-bottom`,`start`,`start-top`,`start-bottom`],ro=o((e=>{var t=u(),n=Symbol.for(`react.element`),r=Symbol.for(`react.fragment`),i=Object.prototype.hasOwnProperty,a=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function s(e,t,r){var s,c={},l=null,u=null;for(s in r!==void 0&&(l=``+r),t.key!==void 0&&(l=``+t.key),t.ref!==void 0&&(u=t.ref),t)i.call(t,s)&&!o.hasOwnProperty(s)&&(c[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps,t)c[s]===void 0&&(c[s]=t[s]);return{$$typeof:n,type:e,key:l,ref:u,props:c,_owner:a.current}}e.Fragment=r,e.jsx=s,e.jsxs=s})),io=o(((e,t)=>{t.exports=ro()})),ao=[`small`,`medium`,`large`];[...ao];var oo=`typography.font`;[...ao];var so={small:`sm`,medium:`md`,large:`lg`,extralarge:`xl`,"2xlarge":`xxl`,"3xlarge":`xxxl`},co=({$hue:e,$isBold:t,$isMonospace:n,$size:r,theme:i})=>{let a=n&&[`inherit`,`small`,`medium`,`large`].indexOf(r)!==-1,o=a&&i.fonts.mono,s=i.rtl?`rtl`:`ltr`,c=e?qa({theme:i,value:e}):void 0,l,u,d;if(a)if(r===`inherit`)l=`calc(1em - 1px)`,d=`normal`;else{let e=so[r];l=B(`${i.fontSizes[e]} - 1px`),d=B(`${i.lineHeights[e]} - 1px`)}else if(r!==`inherit`){let e=so[r];l=i.fontSizes[e],d=i.lineHeights[e]}return t===!0?u=i.fontWeights.semibold:(t===!1||r!==`inherit`)&&(u=i.fontWeights.regular),F([`transition:color 0.1s ease-in-out;line-height:`,`;color:`,`;font-family:`,`;font-size:`,`;font-weight:`,`;direction:`,`;`],d,c,o,l,u,s)},lo=I.div.attrs(e=>({"data-garden-id":oo,"data-garden-version":`9.15.6`,$size:e.$size??`inherit`})).withConfig({displayName:`StyledFont`,componentId:`sc-1iildbo-0`})([``,`;&[hidden]{display:inline;`,`;}`,`;`],e=>!e.hidden&&co(e),gi(),R),uo=`typography.icon`,fo=e=>{let t=e.$isStart&&`${e.theme.space.base*2}px`,n=e.theme.iconSizes.md;return F([`margin-`,`:`,`;width:`,`;height:`,`;`],e.theme.rtl?`left`:`right`,t,n,n)},po=I(to).attrs({"data-garden-id":uo,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledIcon`,componentId:`sc-10rfb5b-0`})([`position:relative;top:-1px;vertical-align:middle;`,`;`,`;`],e=>fo(e),R),W=c(Zn()),mo=(0,g.forwardRef)(({isBold:e,isMonospace:t,tag:n=`div`,...r},i)=>g.createElement(lo,Object.assign({$isBold:e,$isMonospace:t,as:n,ref:i,$size:`small`},r)));mo.displayName=`SM`,mo.propTypes={tag:W.default.any,isBold:W.default.bool,isMonospace:W.default.bool};var ho=(0,g.forwardRef)(({isBold:e,isMonospace:t,tag:n=`div`,...r},i)=>g.createElement(lo,Object.assign({$isBold:e,$isMonospace:t,$size:`medium`,as:n,ref:i},r)));ho.displayName=`MD`,ho.propTypes={tag:W.default.any,isBold:W.default.bool,isMonospace:W.default.bool};var go=(0,g.forwardRef)(({isBold:e,isMonospace:t,tag:n=`div`,...r},i)=>g.createElement(lo,Object.assign({$isBold:e,$isMonospace:t,$size:`large`,as:n,ref:i},r)));go.displayName=`LG`,go.propTypes={tag:W.default.any,isBold:W.default.bool,isMonospace:W.default.bool};var _o=(0,g.forwardRef)(({isBold:e,tag:t=`div`,...n},r)=>g.createElement(lo,Object.assign({$size:`extralarge`,$isBold:e,ref:r,as:t},n)));_o.displayName=`XL`,_o.propTypes={tag:W.default.any,isBold:W.default.bool};var vo=e=>g.createElement(po,Object.assign({$isStart:!0},e));vo.displayName=`Span.StartIcon`;var yo=vo,bo=e=>g.createElement(po,e);bo.displayName=`Span.Icon`;var xo=bo,So=(0,g.forwardRef)(({hue:e,isBold:t,isMonospace:n,tag:r=`span`,...i},a)=>g.createElement(lo,Object.assign({$hue:e,$isBold:t,$isMonospace:n,$size:`inherit`,as:r,ref:a},i)));So.displayName=`Span`,So.propTypes={tag:W.default.any,isBold:W.default.bool,isMonospace:W.default.bool,hue:W.default.string};var Co=So;Co.Icon=xo,Co.StartIcon=yo;var wo;function To(){return To=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},To.apply(null,arguments)}var Eo=function(e){return g.createElement(`svg`,To({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),wo||=g.createElement(`g`,{fill:`none`,stroke:`currentColor`},g.createElement(`circle`,{cx:6,cy:6,r:5.5}),g.createElement(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M5.5 3v3.5H8`})))},Do;function Oo(){return Oo=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Oo.apply(null,arguments)}var ko=function(e){return g.createElement(`svg`,Oo({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),Do||=g.createElement(`g`,{fill:`none`,stroke:`currentColor`},g.createElement(`circle`,{cx:8,cy:8,r:7.5}),g.createElement(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M7.5 3v5.5H11`})))},Ao;function jo(){return jo=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},jo.apply(null,arguments)}var Mo=function(e){return g.createElement(`svg`,jo({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),Ao||=g.createElement(`path`,{fill:`currentColor`,d:`M2.146 6.854a.5.5 0 0 1 0-.708l2-2a.5.5 0 1 1 .708.708L3.707 6H9.5a.5.5 0 0 1 0 1H3.707l1.147 1.146a.5.5 0 1 1-.708.708l-2-2Z`}))},No;function Po(){return Po=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Po.apply(null,arguments)}var Fo=function(e){return g.createElement(`svg`,Po({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),No||=g.createElement(`path`,{fill:`currentColor`,d:`M3.146 8.854a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L4.707 8H12.5a.5.5 0 0 1 0 1H4.707l2.147 2.146a.5.5 0 1 1-.708.707l-3-3Z`}))},Io=[`extraextrasmall`,`extrasmall`,`small`,`medium`,`large`],Lo=[`available`,`away`,`transfers`,`offline`],Ro=I.span.attrs({"data-garden-id":`avatars.text`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledText`,componentId:`sc-1a6hivh-0`})([`overflow:hidden;text-align:center;white-space:nowrap;`,`;`],R),[zo,Bo,Vo,Ho,Uo]=Io,Wo=.25,Go={active:{hue:`crimson`,light:{shade:700},dark:{shade:600}},available:{hue:`mint`,light:{shade:500},dark:{shade:400}},away:{hue:`orange`,light:{shade:500},dark:{shade:400}},transfers:{hue:`azure`,light:{shade:500},dark:{shade:400}},offline:{hue:`grey`,light:{shade:500},dark:{shade:400}}};function Ko(e,t){if(t===void 0)return`transparent`;let n=Go[t];return n?U({...n,theme:e}):`transparent`}function qo(e){return e.$size===zo?B(`${e.theme.shadowWidths.sm} - 1`):e.theme.shadowWidths.sm}function Jo(e,t){let n=e.$type===`active`;switch(e.$size){case zo:return B(`${e.theme.space.base}px - ${t}`);case Bo:return B(`${e.theme.space.base*2}px - (${t} * 2)`);case Vo:return B(`${e.theme.space.base*3}px ${n?``:`- (${t} * 2)`}`);case Ho:case Uo:return B(`${e.theme.space.base*4}px ${n?``:`- (${t} * 2)`}`);default:return`0`}}function Yo(e,t){return e.includes(t)}var Xo=`avatars.status-indicator.base`,Zo=L([`0%{opacity:0;}100%{opacity:1;}`]),Qo=I.div.attrs({"data-garden-id":Xo,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledStatusIndicatorBase`,componentId:`sc-1rininy-0`})([`transition:inherit;`,` `,` `,`;`],e=>{let t=qo(e),n=Jo(e,t);return F([`border:`,` `,`;border-radius:`,`;min-width:`,`;height:`,`;line-height:`,`;& > svg{position:absolute;top:-`,`;inset-inline-start:-`,`;transform-origin:50% 50%;animation:`,` `,`s;max-height:unset;&[data-icon-status='transfers']{transform:scale(`,`,1);inset-inline-start:`,`;}&[data-icon-status='away'] circle{display:none;}}`],t,e.theme.borderStyles.solid,n,n,n,n,t,t,Zo,Wo,e.theme.rtl?-1:1,e.$size===`extrasmall`?`-1px`:void 0)},({theme:e,$type:t})=>{let n=U({variable:`foreground.onEmphasis`,theme:e}),r,i;return t===`offline`?(i=Ko(e,t),r=U({variable:`background.default`,theme:e})):(r=Ko(e,t),i=r),F([`border-color:`,`;background-color:`,`;color:`,`;`],i,r,n)},R),$o=`avatars.status_indicator`,[es,ts,ns,rs,is]=Io,as=I(Qo).attrs(e=>({"data-garden-id":$o,"data-garden-version":`9.15.6`,$size:e.$size??`medium`})).withConfig({displayName:`StyledStatusIndicator`,componentId:`sc-16t9if3-0`})([``,` `,` `,`;`],e=>{let t=e.$size!==es,n=e.$size===ts?`${e.theme.space.base*2}px`:void 0,r=qo(e),i=`0`;return e.$size===ns?i=B(`${e.theme.space.base+1}px - (${r} * 2)`):Yo([rs,is],e.$size)&&(i=B(`${e.theme.space.base+3}px - (${r} * 2)`)),F([`max-width:calc(2em + (`,` * 3));box-sizing:content-box;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;font-size:`,`;font-weight:`,`;& > span{display:`,`;padding:0 `,`;max-width:2em;overflow:inherit;text-align:inherit;text-overflow:inherit;white-space:inherit;}& > svg{`,` width:`,`;height:`,`;}`],r,e.theme.fontSizes.xs,e.theme.fontWeights.semibold,t?`inline-block`:`none`,i,!t&&`display: none;`,n,n)},({theme:e,$type:t,$size:n,$borderColor:r,$surfaceColor:i})=>{let a=n===es?`xs`:`sm`,o,s=i?.includes(`.`)?U({variable:i,theme:e}):i;return o=t?e.shadows[a](s||U({theme:e,variable:`background.default`})):e.shadows[a](s||e.palette.white),F([`border-color:`,`;box-shadow:`,`;`],r,o)},R),os=`avatars.avatar`,ss=e=>{let[t,n,r,i,a]=Io,o=`${e.theme.space.base*-1}px`;switch(e.$size){case t:case n:o=B(`${o}  + 3`);break;case r:case i:case a:o=B(`${o}  + 2`);break}let s=L([`0%{transform:scale(.1);}`]);return F([`position:absolute;`,`:`,`;bottom:`,`;transition:all `,`s ease-in-out;`,``],e.theme.rtl?`left`:`right`,o,o,Wo,e.$status===`active`&&F([`animation:`,` `,`s ease-in-out;`],s,.25*1.5))},cs=({theme:e,$foregroundColor:t=e.palette.white,$surfaceColor:n=`background.default`,$backgroundColor:r=`transparent`,$status:i})=>{let a=Ko(e,i),o=qa({theme:e,value:r}),s=qa({theme:e,value:t}),c=i?qa({theme:e,value:n}):`transparent`;return F([`box-shadow:`,`;background-color:`,`;&&{color:`,`;}& > svg,& `,`{color:`,`;}`],e.shadows.sm(a),o,c,Ro,s)},ls=e=>{let t,n,r,i,a;return e.$size===`extraextrasmall`?(t=`0 0 0 ${B(`${e.theme.shadowWidths.sm} - 1`)}`,n=e.$isSystem?B(`${e.theme.borderRadii.md} - 1`):`50%`,r=`${e.theme.space.base*4}px`,i=0,a=`${e.theme.space.base*3}px`):e.$size===`extrasmall`?(t=`inset 0 0 0 ${e.theme.shadowWidths.sm}`,n=e.$isSystem?B(`${e.theme.borderRadii.md} - 1`):`50%`,r=`${e.theme.space.base*6}px`,i=e.theme.fontSizes.sm,a=`${e.theme.space.base*3}px`):e.$size===`small`?(t=`inset 0 0 0 ${e.theme.shadowWidths.sm}`,n=e.$isSystem?B(`${e.theme.borderRadii.md} - 1`):`50%`,r=`${e.theme.space.base*8}px`,i=e.theme.fontSizes.md,a=`${e.theme.space.base*3}px`):e.$size===`large`?(t=`inset 0 0 0 ${e.theme.shadowWidths.sm}`,n=e.$isSystem?B(`${e.theme.borderRadii.md} + 1`):`50%`,r=`${e.theme.space.base*12}px`,i=e.theme.fontSizes.xl,a=`${e.theme.space.base*6}px`):(t=`inset 0 0 0 ${e.theme.shadowWidths.sm}`,n=e.$isSystem?e.theme.borderRadii.md:`50%`,r=`${e.theme.space.base*10}px`,i=e.theme.fontSizes.lg,a=`${e.theme.space.base*4}px`),F([`border-radius:`,`;width:`,` !important;height:`,` !important;&::before{box-shadow:`,`;}& > svg{font-size:`,`;}& `,`{line-height:`,`;font-size:`,`;}`],n,r,r,t,a,Ro,r,i)},us=I.figure.attrs(e=>({"data-garden-id":os,"data-garden-version":`9.15.6`,$size:e.$size??`medium`})).withConfig({displayName:`StyledAvatar`,componentId:`sc-608m04-0`})([`display:inline-flex;position:relative;align-items:center;justify-content:center;transition:box-shadow `,`s ease-in-out,color 0.1s ease-in-out;margin:0;vertical-align:middle;box-sizing:border-box;`,`;`,`;&::before{position:absolute;top:0;left:0;transition:box-shadow `,`s ease-in-out;content:'';}&::before,&& > img{border-radius:inherit;width:100%;height:100%;}&& > img{box-sizing:inherit;vertical-align:bottom;object-fit:cover;}&& > svg{width:1em;height:1em;}& > `,`{`,`;}`,`;`],Wo,e=>ls(e),e=>cs(e),Wo,as,ss,R),ds=(0,g.forwardRef)((e,t)=>g.createElement(Ro,Object.assign({ref:t},e)));ds.displayName=`Avatar.Text`;var fs=ds,ps=(0,g.forwardRef)(({"aria-hidden":e,backgroundColor:t,badge:n,children:r,foregroundColor:i,isSystem:a,size:o=`medium`,status:s,statusLabel:c,surfaceColor:l,...u},d)=>{let f=n===void 0?s:`active`,p=Eo,m=Mo;[`large`,`medium`].includes(o)&&(p=ko,m=Fo);let h=(0,g.useMemo)(()=>{let e=f;if(f===`active`){let t=typeof n==`string`?parseInt(n,10):n;e=`active. ${t>0?`${t} notification${t>1?`s`:``}`:`no notifications`}`}return[`status`].concat(e||[]).join(`: `)},[f,n]),_=Qa(ps,{statusLabel:c},`statusLabel`,h,f!==void 0&&e!==!0);return g.createElement(us,Object.assign({ref:d,$isSystem:a,$size:o,$status:f,$surfaceColor:l,$backgroundColor:t,$foregroundColor:i,"aria-atomic":`true`,"aria-hidden":e,"aria-live":`polite`},u),g.Children.only(r),!!f&&g.createElement(as,{$size:o,$type:f,$surfaceColor:l,as:`figcaption`},e!==!0&&g.createElement(Co,{hidden:!0},_),f===`active`?g.createElement(`span`,{"aria-hidden":!0},n):g.createElement(g.Fragment,null,f===`away`?g.createElement(p,{"data-icon-status":f}):null,f===`transfers`?g.createElement(m,{"data-icon-status":f}):null)))});ps.displayName=`Avatar`,ps.propTypes={backgroundColor:W.default.string,foregroundColor:W.default.string,surfaceColor:W.default.string,isSystem:W.default.bool,badge:W.default.oneOfType([W.default.string,W.default.number]),size:W.default.oneOf(Io),status:W.default.oneOf(Lo),statusLabel:W.default.string};var ms=ps;ms.Text=fs;var G=io(),K=({children:e,size:t=20,color:n=`currentColor`,...r})=>(0,G.jsx)(`svg`,{width:t,height:t,viewBox:`0 0 20 20`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...r,children:e}),hs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M11.4163 2.87911C10.5632 2.29258 9.43683 2.29258 8.58367 2.87911L3.58367 6.31661C2.90529 6.78299 2.5 7.55347 2.5 8.37671V15C2.5 16.3807 3.61929 17.5 5 17.5H7.08333C7.54357 17.5 7.91667 17.1269 7.91667 16.6666V13.75C7.91667 12.5994 8.84942 11.6666 10 11.6666C11.1506 11.6666 12.0833 12.5994 12.0833 13.75V16.6666C12.0833 17.1269 12.4564 17.5 12.9167 17.5H15C16.3807 17.5 17.5 16.3807 17.5 15V8.37671C17.5 7.55347 17.0947 6.78299 16.4163 6.31661L11.4163 2.87911Z`,fill:t})}),gs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M5.00003 2.50001L15 2.5C16.3807 2.5 17.5 3.61929 17.5 5V10H13.2283C12.8481 10 12.5161 10.2574 12.4213 10.6256C12.1437 11.7041 11.1637 12.5 10 12.5C8.83625 12.5 7.85629 11.7041 7.57872 10.6256C7.48394 10.2574 7.15192 10 6.77169 10H2.50003L2.50003 5C2.50003 3.61929 3.61933 2.50001 5.00003 2.50001Z`,fill:t}),(0,G.jsx)(`path`,{d:`M17.5 11.6667V15C17.5 16.3807 16.3807 17.5 15 17.5H5C3.61928 17.5 2.49999 16.3807 2.5 15L2.50003 10L2.50003 11.6667H6.18032C6.8232 13.1379 8.29065 14.1667 10 14.1667C11.7093 14.1667 13.1768 13.1379 13.8197 11.6667H17.5Z`,fill:t})]}),_s=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5.83337 1.66669C4.45267 1.66669 3.33337 2.78598 3.33337 4.16669V16.25C3.33337 17.4006 4.26612 18.3334 5.41671 18.3334H15.8334C16.2936 18.3334 16.6667 17.9603 16.6667 17.5C16.6667 17.0398 16.2936 16.6667 15.8334 16.6667H5.41671C5.18659 16.6667 5.00004 16.4801 5.00004 16.25C5.00004 16.0199 5.18659 15.8334 5.41671 15.8334H15.8334C16.2936 15.8334 16.6667 15.4603 16.6667 15V3.33335C16.6667 2.41288 15.9205 1.66669 15 1.66669H5.83337ZM10 5.83335C9.19462 5.83335 8.54171 6.48627 8.54171 7.29169C8.54171 8.0971 9.19462 8.75002 10 8.75002C10.8055 8.75002 11.4584 8.0971 11.4584 7.29169C11.4584 6.48627 10.8055 5.83335 10 5.83335ZM10 9.16669C9.25529 9.16669 8.69146 9.3231 8.27652 9.59377C7.85302 9.87002 7.65388 10.2203 7.56682 10.4753C7.32847 11.1733 7.92705 11.6667 8.42546 11.6667H11.5746C12.073 11.6667 12.6716 11.1733 12.4333 10.4753C12.3462 10.2203 12.147 9.87002 11.7235 9.59377C11.3086 9.3231 10.7448 9.16669 10 9.16669Z`,fill:t})}),vs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M16.6666 15.8333V5C16.6666 3.61929 15.5474 2.5 14.1666 2.5H5.83329C4.45258 2.5 3.33329 3.61929 3.33329 5V15.8333H2.49996C2.03973 15.8333 1.66663 16.2064 1.66663 16.6667C1.66663 17.1269 2.03973 17.5 2.49996 17.5H17.5C17.9602 17.5 18.3333 17.1269 18.3333 16.6667C18.3333 16.2064 17.9602 15.8333 17.5 15.8333H16.6666ZM7.49996 5.83333C7.03973 5.83333 6.66663 6.20643 6.66663 6.66667C6.66663 7.1269 7.03973 7.5 7.49996 7.5H8.33329C8.79354 7.5 9.16663 7.1269 9.16663 6.66667C9.16663 6.20643 8.79354 5.83333 8.33329 5.83333H7.49996ZM11.6666 5.83333C11.2064 5.83333 10.8333 6.20643 10.8333 6.66667C10.8333 7.1269 11.2064 7.5 11.6666 7.5H12.5C12.9602 7.5 13.3333 7.1269 13.3333 6.66667C13.3333 6.20643 12.9602 5.83333 12.5 5.83333H11.6666ZM7.49996 9.16667C7.03973 9.16667 6.66663 9.53975 6.66663 10C6.66663 10.4602 7.03973 10.8333 7.49996 10.8333H8.33329C8.79354 10.8333 9.16663 10.4602 9.16663 10C9.16663 9.53975 8.79354 9.16667 8.33329 9.16667H7.49996ZM11.6666 9.16667C11.2064 9.16667 10.8333 9.53975 10.8333 10C10.8333 10.4602 11.2064 10.8333 11.6666 10.8333H12.5C12.9602 10.8333 13.3333 10.4602 13.3333 10C13.3333 9.53975 12.9602 9.16667 12.5 9.16667H11.6666ZM7.49996 12.5C7.03973 12.5 6.66663 12.8731 6.66663 13.3333C6.66663 13.7936 7.03973 14.1667 7.49996 14.1667H8.33329C8.79354 14.1667 9.16663 13.7936 9.16663 13.3333C9.16663 12.8731 8.79354 12.5 8.33329 12.5H7.49996ZM11.6666 12.5C11.2064 12.5 10.8333 12.8731 10.8333 13.3333C10.8333 13.7936 11.2064 14.1667 11.6666 14.1667H12.5C12.9602 14.1667 13.3333 13.7936 13.3333 13.3333C13.3333 12.8731 12.9602 12.5 12.5 12.5H11.6666Z`,fill:t})}),ys=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M6.15541 7.40126C5.99781 7.67423 5.99781 8.01053 6.15541 8.2835C6.313 8.55646 6.60426 8.72462 6.91945 8.72462L13.0317 8.72462C13.3469 8.72462 13.6382 8.55646 13.7958 8.2835C13.9533 8.01054 13.9534 7.67424 13.7957 7.40127L10.7397 2.10787C10.5821 1.83492 10.2908 1.66671 9.97558 1.66675C9.66042 1.66669 9.36918 1.83486 9.21154 2.10785L6.15541 7.40126Z`,fill:t}),(0,G.jsx)(`path`,{d:`M14.3868 10.4891C12.4378 10.4891 10.8578 12.069 10.8578 14.018C10.8578 15.967 12.4378 17.547 14.3868 17.547C16.3358 17.547 17.9157 15.967 17.9157 14.018C17.9157 12.069 16.3358 10.4891 14.3868 10.4891Z`,fill:t}),(0,G.jsx)(`path`,{d:`M2.91772 12.4741C2.91772 11.4996 3.7077 10.7097 4.68219 10.7097H7.77002C8.74451 10.7097 9.53449 11.4996 9.53449 12.4741V15.5619C9.53449 16.5364 8.74451 17.3264 7.77002 17.3264H4.68219C3.7077 17.3264 2.91772 16.5364 2.91772 15.5619V12.4741Z`,fill:t})]}),bs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M5 2.5C3.61929 2.5 2.5 3.61929 2.5 5V9.16667H6.15164C6.78292 9.16667 7.36003 9.52333 7.64235 10.088L8.33333 11.4699L10.9213 6.29399C11.0625 6.01167 11.351 5.83333 11.6667 5.83333C11.9823 5.83333 12.2708 6.01167 12.412 6.29399L13.8483 9.16667H17.5V5C17.5 3.61929 16.3807 2.5 15 2.5H5Z`,fill:t}),(0,G.jsx)(`path`,{d:`M2.5 15.0002C2.5 16.3809 3.61929 17.5002 5 17.5002H15C16.3807 17.5002 17.5 16.3809 17.5 15.0002V10.8335H13.8483C13.2171 10.8335 12.64 10.4769 12.3577 9.91219L11.6667 8.53027L9.07867 13.7062C8.9375 13.9885 8.649 14.1669 8.33333 14.1669C8.01769 14.1669 7.72913 13.9885 7.58797 13.7062L6.15164 10.8335H2.5V15.0002Z`,fill:t})]}),xs=bs,Ss=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M8.15431 2.65438C8.56571 2.03728 9.25829 1.66663 9.99996 1.66663C10.7416 1.66663 11.4342 2.03728 11.8456 2.65438L12.3091 3.34961C12.4967 3.63099 12.8389 3.76687 13.1684 3.69083L13.7401 3.55888C14.4968 3.38427 15.29 3.61176 15.839 4.16085C16.3881 4.70993 16.6156 5.50315 16.441 6.25979L16.3091 6.83155C16.233 7.16107 16.369 7.50324 16.6503 7.69083L17.3455 8.15431C17.9626 8.56571 18.3333 9.25829 18.3333 9.99996C18.3333 10.7416 17.9626 11.4342 17.3455 11.8456L16.6503 12.3091C16.369 12.4967 16.233 12.8389 16.3091 13.1684L16.441 13.7401C16.6156 14.4968 16.3881 15.29 15.839 15.839C15.29 16.3881 14.4968 16.6156 13.7401 16.441L13.1684 16.3091C12.8389 16.233 12.4967 16.369 12.3091 16.6503L11.8456 17.3455C11.4342 17.9626 10.7416 18.3333 9.99996 18.3333C9.25829 18.3333 8.56571 17.9626 8.15431 17.3455L7.69083 16.6503C7.50324 16.369 7.16107 16.233 6.83155 16.3091L6.25979 16.441C5.50315 16.6156 4.70993 16.3881 4.16085 15.839C3.61176 15.29 3.38427 14.4968 3.55888 13.7401L3.69083 13.1684C3.76687 12.8389 3.63099 12.4967 3.34961 12.3091L2.65438 11.8456C2.03728 11.4342 1.66663 10.7416 1.66663 9.99996C1.66663 9.25829 2.03729 8.56571 2.65438 8.15431L3.34961 7.69083C3.63099 7.50324 3.76687 7.16107 3.69083 6.83155L3.55888 6.25979C3.38427 5.50315 3.61176 4.70993 4.16085 4.16085C4.70993 3.61176 5.50315 3.38427 6.25979 3.55888L6.83155 3.69083C7.16107 3.76687 7.50324 3.63099 7.69083 3.34961L8.15431 2.65438ZM7.08329 9.99996C7.08329 8.38913 8.38913 7.08329 9.99996 7.08329C11.6108 7.08329 12.9166 8.38913 12.9166 9.99996C12.9166 11.6108 11.6108 12.9166 9.99996 12.9166C8.38913 12.9166 7.08329 11.6108 7.08329 9.99996Z`,fill:t})}),Cs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M10.042 1.25C13.1599 1.25 16.5705 3.15864 16.8887 7.74414C17.8535 7.92625 18.584 8.77424 18.584 9.79199V12.083C18.584 13.0385 17.9405 13.8442 17.0635 14.0898C16.723 16.1403 15.021 17.7296 12.918 17.9004C12.6069 18.414 12.0447 18.7588 11.4004 18.7588C10.4201 18.7586 9.62502 17.9638 9.625 16.9834C9.625 16.003 10.4201 15.2082 11.4004 15.208C12.1044 15.208 12.711 15.6188 12.998 16.2129C14.1147 16.0374 15.0214 15.2301 15.3379 14.167H15.25C14.7899 14.1668 14.417 13.7931 14.417 13.333V8.54199C14.417 8.09663 14.7665 7.733 15.2061 7.70996C14.8758 4.14899 12.3202 2.91699 10.042 2.91699C7.7638 2.91699 5.20819 4.14899 4.87793 7.70996C5.31756 7.73299 5.66699 8.09663 5.66699 8.54199V13.333C5.66699 13.7931 5.29407 14.1668 4.83398 14.167H3.58398C2.43339 14.167 1.5 13.2336 1.5 12.083V9.79199C1.5 8.77424 2.23051 7.92625 3.19531 7.74414C3.51351 3.15864 6.92412 1.25 10.042 1.25Z`,fill:t})}),ws=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M1.66663 7.5C1.66663 4.73857 3.9052 2.5 6.66663 2.5H13.3333C16.0947 2.5 18.3333 4.73857 18.3333 7.5V12.5C18.3333 15.2614 16.0947 17.5 13.3333 17.5H2.49996C2.03973 17.5 1.66663 17.1269 1.66663 16.6667V7.5ZM6.66663 11.0417C6.09133 11.0417 5.62496 10.5753 5.62496 10C5.62496 9.42467 6.09133 8.95833 6.66663 8.95833C7.24193 8.95833 7.70829 9.42467 7.70829 10C7.70829 10.5753 7.24193 11.0417 6.66663 11.0417ZM9.99996 11.0417C9.42463 11.0417 8.95829 10.5753 8.95829 10C8.95829 9.42467 9.42463 8.95833 9.99996 8.95833C10.5753 8.95833 11.0416 9.42467 11.0416 10C11.0416 10.5753 10.5753 11.0417 9.99996 11.0417ZM12.2916 10C12.2916 10.5753 12.758 11.0417 13.3333 11.0417C13.9086 11.0417 14.375 10.5753 14.375 10C14.375 9.42467 13.9086 8.95833 13.3333 8.95833C12.758 8.95833 12.2916 9.42467 12.2916 10Z`,fill:t})}),Ts=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M5.00049 2.5C3.65146 2.5 2.42543 3.61963 2.6096 5.0996C3.4076 11.5121 8.48838 16.5929 14.9009 17.3909C16.3809 17.5751 17.5005 16.349 17.5005 15V13.9068C17.5005 12.8027 16.7763 11.8294 15.7189 11.5122L14.4434 11.1295C13.6138 10.8807 12.7146 11.1073 12.1022 11.7198C11.8801 11.9419 11.5945 11.9558 11.4134 11.8438C10.0917 11.026 8.97446 9.90875 8.15671 8.58717C8.04462 8.406 8.0586 8.12039 8.28074 7.89826C8.89313 7.28586 9.11988 6.38666 8.87096 5.55713L8.48829 4.28163C8.17109 3.22418 7.19779 2.5 6.09377 2.5H5.00049Z`,fill:t})}),Es=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10 1.66669C6.75502 1.66669 4.08007 4.21124 3.91802 7.45217L3.76851 10.4424C3.76275 10.5576 3.73314 10.6704 3.68157 10.7735L2.65915 12.8184C2.55449 13.0277 2.5 13.2584 2.5 13.4925C2.5 14.3251 3.17493 15 4.00752 15H5.91668C6.30274 16.9019 7.9842 18.3334 10 18.3334C12.0158 18.3334 13.6972 16.9019 14.0833 15H15.9925C16.8251 15 17.5 14.3251 17.5 13.4925C17.5 13.2584 17.4455 13.0277 17.3408 12.8184L16.3184 10.7735C16.2668 10.6704 16.2373 10.5576 16.2315 10.4424L16.082 7.45217C15.9199 4.21124 13.245 1.66669 10 1.66669ZM10 16.6667C8.9115 16.6667 7.98545 15.971 7.64226 15H12.3577C12.0146 15.971 11.0885 16.6667 10 16.6667Z`,fill:t})}),Ds=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M9.16602 2.5C12.8477 2.5 15.8327 5.48442 15.833 9.16602C15.833 10.7064 15.309 12.1241 14.4316 13.2529L17.2559 16.0771C17.5812 16.4026 17.5812 16.9305 17.2559 17.2559C16.9305 17.5813 16.4026 17.5812 16.0771 17.2559L13.2529 14.4316C12.1241 15.309 10.7065 15.833 9.16602 15.833C5.48441 15.8327 2.5 12.8477 2.5 9.16602C2.50036 5.48463 5.48463 2.50034 9.16602 2.5ZM9.16602 4.16602C6.4051 4.16636 4.16637 6.40511 4.16602 9.16602C4.16602 11.9272 6.40488 14.1657 9.16602 14.166C11.9274 14.166 14.166 11.9274 14.166 9.16602C14.1657 6.4049 11.9272 4.16602 9.16602 4.16602Z`,fill:t})}),Os=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10 1.66663C10.9205 1.66663 11.6667 2.41282 11.6667 3.33329C11.6667 4.25377 10.9205 4.99996 10 4.99996C9.07954 4.99996 8.33337 4.25377 8.33337 3.33329C8.33337 2.41282 9.07954 1.66663 10 1.66663ZM10 8.33329C10.9205 8.33329 11.6667 9.07946 11.6667 9.99996C11.6667 10.9205 10.9205 11.6666 10 11.6666C9.07954 11.6666 8.33337 10.9205 8.33337 9.99996C8.33337 9.07946 9.07954 8.33329 10 8.33329ZM10 15C10.9205 15 11.6667 15.7461 11.6667 16.6666C11.6667 17.5871 10.9205 18.3333 10 18.3333C9.07954 18.3333 8.33337 17.5871 8.33337 16.6666C8.33337 15.7461 9.07954 15 10 15Z`,fill:t})}),ks=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M3.54748 4.72616C2.37192 6.16272 1.66663 7.99904 1.66663 10.0001C1.66663 12.0012 2.37194 13.8375 3.54754 15.2741L6.82503 11.9966C6.46073 11.4185 6.24996 10.7339 6.24996 10.0001C6.24996 9.26633 6.46071 8.58175 6.82498 8.00366L3.54748 4.72616Z`,fill:t}),(0,G.jsx)(`path`,{d:`M4.72599 3.54765L8.00348 6.82514C8.58163 6.46085 9.26613 6.25008 9.99996 6.25008C10.7338 6.25008 11.4184 6.46085 11.9965 6.82515L15.274 3.54766C13.8374 2.37206 12.001 1.66675 9.99996 1.66675C7.99888 1.66675 6.16255 2.37206 4.72599 3.54765Z`,fill:t}),(0,G.jsx)(`path`,{d:`M16.4525 4.72618L13.175 8.00368C13.5392 8.58175 13.75 9.26633 13.75 10.0001C13.75 10.7339 13.5392 11.4184 13.1749 11.9966L16.4524 15.2741C17.628 13.8375 18.3333 12.0012 18.3333 10.0001C18.3333 7.99904 17.628 6.16273 16.4525 4.72618Z`,fill:t}),(0,G.jsx)(`path`,{d:`M15.2739 16.4526L11.9964 13.1751C11.4183 13.5393 10.7337 13.7501 9.99996 13.7501C9.26621 13.7501 8.58163 13.5393 8.00356 13.1751L4.72606 16.4526C6.16261 17.6282 7.99892 18.3334 9.99996 18.3334C12.001 18.3334 13.8373 17.6281 15.2739 16.4526Z`,fill:t})]}),As=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M15.835 2.5C17.2157 2.5 18.335 3.61929 18.335 5V13.3333C18.335 14.7141 17.2157 15.8333 15.835 15.8333H10.2325L6.26375 18.2146C6.00631 18.3691 5.68568 18.3731 5.42442 18.2252C5.16317 18.0773 5.00167 17.8003 5.00167 17.5V15.8333H4.16833C2.78763 15.8333 1.66833 14.7141 1.66833 13.3333V5C1.66833 3.61929 2.78763 2.5 4.16833 2.5H15.835Z`,fill:t})}),js=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M15.835 2.5C17.2157 2.5 18.335 3.61929 18.335 5V10C18.335 11.3807 17.2157 12.5 15.835 12.5H15.0017V13.3333C15.0017 14.7141 13.8824 15.8333 12.5017 15.8333H8.96763L5.40638 17.8118C5.14827 17.9552 4.83354 17.9513 4.57907 17.8016C4.32458 17.6518 4.16833 17.3786 4.16833 17.0833V15.8333C2.78763 15.8333 1.66833 14.7141 1.66833 13.3333V8.33333C1.66833 6.95262 2.78763 5.83333 4.16833 5.83333H5.00167V5C5.00167 3.61929 6.12096 2.5 7.50167 2.5H15.835ZM6.66833 5.83333H12.5017C13.8824 5.83333 15.0017 6.95262 15.0017 8.33333V10.8333H15.835C16.2952 10.8333 16.6684 10.4602 16.6684 10V5C16.6684 4.53977 16.2952 4.16667 15.835 4.16667H7.50167C7.04144 4.16667 6.66833 4.53977 6.66833 5V5.83333Z`,fill:t})}),Ms=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M11.4645 2.49975H5.75951C5.32024 2.49974 4.94124 2.49972 4.62911 2.52522C4.29965 2.55215 3.97197 2.61157 3.65665 2.77224C3.18625 3.01192 2.80379 3.39437 2.56411 3.86477C2.40345 4.18009 2.34402 4.50777 2.3171 4.83723C2.2916 5.14936 2.29161 5.52831 2.29163 5.96756V14.0319C2.29161 14.4711 2.2916 14.8501 2.3171 15.1623C2.34402 15.4917 2.40345 15.8194 2.56411 16.1347C2.80379 16.6051 3.18625 16.9875 3.65665 17.2273C3.97197 17.388 4.29965 17.4474 4.62911 17.4743C4.94124 17.4998 5.32021 17.4998 5.75949 17.4997H13.8238C14.263 17.4998 14.642 17.4998 14.9541 17.4743C15.2836 17.4474 15.6113 17.388 15.9266 17.2273C16.397 16.9875 16.7795 16.6051 17.0191 16.1347C17.1798 15.8194 17.2392 15.4917 17.2661 15.1623C17.2916 14.8501 17.2916 14.4711 17.2916 14.0319V8.74363L15.101 10.9342C14.6322 11.403 13.9964 11.6664 13.3333 11.6664H10.8333C9.45254 11.6664 8.33329 10.5471 8.33329 9.16638V6.66641C8.33329 6.00337 8.59671 5.36749 9.06554 4.89865L11.4645 2.49975Z`,fill:t}),(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M16.4225 3.43418C16.0971 3.10875 15.5695 3.10875 15.244 3.43418L11.6666 7.0116V8.33308H12.9881L16.5655 4.75567C16.891 4.43023 16.891 3.9026 16.5655 3.57716L16.4225 3.43418ZM14.0655 2.25567C15.0419 1.27936 16.6247 1.27936 17.601 2.25567L17.744 2.39865C18.7204 3.37495 18.7204 4.95787 17.744 5.93418L13.9225 9.75563C13.7663 9.91196 13.5543 9.99971 13.3333 9.99971H10.8333C10.373 9.99971 9.99996 9.62663 9.99996 9.16638V6.66641C9.99996 6.44541 10.0878 6.23344 10.244 6.07716L14.0655 2.25567Z`,fill:t})]}),Ns=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M18.333 7.91675C18.333 11.3685 15.5349 14.1667 12.083 14.1667C11.222 14.1667 10.4018 13.9927 9.65537 13.6777L5.4312 17.9019C4.61761 18.7155 3.29851 18.7155 2.48492 17.9019L2.09786 17.5149C1.28427 16.7013 1.28427 15.3822 2.09786 14.5686L6.32206 10.3444C6.00715 9.59808 5.83306 8.77775 5.83306 7.91675C5.83306 4.46497 8.63129 1.66675 12.083 1.66675C12.7714 1.66675 13.4338 1.77803 14.0531 1.98358C14.581 2.15879 14.6789 2.82091 14.2855 3.21425L11.6664 5.83342C10.976 6.52377 10.976 7.64306 11.6664 8.33342C12.3567 9.02375 13.476 9.02375 14.1664 8.33342L16.7855 5.71425C17.1789 5.32091 17.841 5.41873 18.0162 5.94666C18.2218 6.56603 18.333 7.2284 18.333 7.91675Z`,fill:t})}),Ps=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M16.6667 4.58329C16.6667 3.95522 16.308 3.46951 15.9126 3.13565C15.5134 2.79853 14.985 2.53248 14.4051 2.32537C13.238 1.90856 11.6805 1.66663 10 1.66663C8.31955 1.66663 6.76204 1.90856 5.59497 2.32537C5.01507 2.53248 4.48675 2.79853 4.08749 3.13565C3.69211 3.46951 3.33337 3.95522 3.33337 4.58329V8.33329C3.33337 8.96138 3.69211 9.44704 4.08749 9.78096C4.48675 10.118 5.01507 10.3841 5.59497 10.5912C6.76204 11.008 8.31955 11.25 10 11.25C11.6805 11.25 13.238 11.008 14.4051 10.5912C14.985 10.3841 15.5134 10.118 15.9126 9.78096C16.308 9.44704 16.6667 8.96138 16.6667 8.33329V4.58329ZM5.16275 4.40908C5.05872 4.49691 5.01938 4.55563 5.00532 4.58329C5.01938 4.61095 5.05872 4.66968 5.16275 4.75751C5.35386 4.91888 5.67982 5.10175 6.15553 5.27165C7.09971 5.60885 8.45887 5.83329 10 5.83329C11.5412 5.83329 12.9004 5.60885 13.8445 5.27165C14.3203 5.10175 14.6462 4.91888 14.8374 4.75751C14.9414 4.66968 14.9807 4.61095 14.9948 4.58329C14.9807 4.55563 14.9414 4.49691 14.8374 4.40908C14.6462 4.24771 14.3203 4.06483 13.8445 3.89493C12.9004 3.55773 11.5412 3.33329 10 3.33329C8.45887 3.33329 7.09971 3.55773 6.15553 3.89493C5.67982 4.06483 5.35386 4.24771 5.16275 4.40908Z`,fill:t}),(0,G.jsx)(`path`,{d:`M14.9657 12.1608C15.533 11.9581 16.1323 11.6834 16.6667 11.3031V15.4166C16.6667 16.0447 16.308 16.5304 15.9126 16.8643C15.5134 17.2014 14.985 17.4675 14.4051 17.6745C13.238 18.0914 11.6805 18.3333 10 18.3333C8.31955 18.3333 6.76204 18.0914 5.59497 17.6745C5.01507 17.4675 4.48675 17.2014 4.08749 16.8643C3.69211 16.5304 3.33337 16.0447 3.33337 15.4166V11.3031C3.86779 11.6834 4.46704 11.9581 5.03441 12.1608C6.42439 12.6572 8.18024 12.9166 10 12.9166C11.8199 12.9166 13.5757 12.6572 14.9657 12.1608Z`,fill:t})]}),Fs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M2.50208 4.99963C2.50208 3.62007 3.62043 2.50171 4.99999 2.50171H6.66666C8.04623 2.50171 9.16458 3.62007 9.16458 4.99963V6.66629C9.16458 8.04586 8.04623 9.16425 6.66666 9.16425H4.99999C3.62043 9.16425 2.50208 8.04586 2.50208 6.66629V4.99963Z`,fill:t}),(0,G.jsx)(`path`,{d:`M2.50208 13.333C2.50208 11.9534 3.62043 10.8351 4.99999 10.8351H6.66666C8.04623 10.8351 9.16458 11.9534 9.16458 13.333V14.9997C9.16458 16.3792 8.04623 17.4976 6.66666 17.4976H4.99999C3.62043 17.4976 2.50208 16.3792 2.50208 14.9997V13.333Z`,fill:t}),(0,G.jsx)(`path`,{d:`M10.8354 4.99963C10.8354 3.62007 11.9537 2.50171 13.3333 2.50171H15C16.3796 2.50171 17.4979 3.62007 17.4979 4.99963V6.66629C17.4979 8.04586 16.3796 9.16425 15 9.16425H13.3333C11.9537 9.16425 10.8354 8.04586 10.8354 6.66629V4.99963Z`,fill:t}),(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M14.1667 10.8351C12.3268 10.8351 10.8354 12.3265 10.8354 14.1663C10.8354 16.0061 12.3268 17.4976 14.1667 17.4976C16.0065 17.4976 17.4979 16.0061 17.4979 14.1663C17.4979 12.3265 16.0065 10.8351 14.1667 10.8351ZM12.4979 14.1663C12.4979 13.2447 13.2451 12.4976 14.1667 12.4976C15.0883 12.4976 15.8354 13.2447 15.8354 14.1663C15.8354 15.0879 15.0883 15.8351 14.1667 15.8351C13.2451 15.8351 12.4979 15.0879 12.4979 14.1663Z`,fill:t})]}),Is=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M8.33337 2.50008C8.33337 2.03985 7.96027 1.66675 7.50004 1.66675C7.03981 1.66675 6.66671 2.03985 6.66671 2.50008V5.00008H5.83337C4.45267 5.00008 3.33337 6.11937 3.33337 7.50008V11.6667C3.33337 13.9679 5.19886 15.8334 7.50004 15.8334H9.16671V17.5001C9.16671 17.9603 9.53979 18.3334 10 18.3334C10.4603 18.3334 10.8334 17.9603 10.8334 17.5001V15.8334H12.5C14.8012 15.8334 16.6667 13.9679 16.6667 11.6667V7.50008C16.6667 6.11937 15.5475 5.00008 14.1667 5.00008H13.3334V2.50008C13.3334 2.03985 12.9603 1.66675 12.5 1.66675C12.0398 1.66675 11.6667 2.03985 11.6667 2.50008V5.00008H8.33337V2.50008Z`,fill:t})}),Ls=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M5.96788 2.5H9.16667V7.5H2.5V5.96788C2.49998 5.5286 2.49998 5.14962 2.52548 4.83748C2.55239 4.50803 2.61183 4.18034 2.77248 3.86503C3.01217 3.39462 3.39462 3.01217 3.86503 2.77248C4.18034 2.61183 4.50803 2.55239 4.83748 2.52548C5.14962 2.49998 5.52861 2.49998 5.96788 2.5Z`,fill:t}),(0,G.jsx)(`path`,{d:`M2.5 9.16667V14.0321C2.49998 14.4714 2.49998 14.8504 2.52548 15.1625C2.55239 15.492 2.61183 15.8197 2.77248 16.135C3.01217 16.6054 3.39462 16.9878 3.86503 17.2275C4.18034 17.3882 4.50803 17.4476 4.83748 17.4745C5.14962 17.5 5.52858 17.5 5.96787 17.5H9.16667V9.16667H2.5Z`,fill:t}),(0,G.jsx)(`path`,{d:`M10.8333 17.5H14.0322C14.4714 17.5 14.8504 17.5 15.1625 17.4745C15.492 17.4476 15.8197 17.3882 16.135 17.2275C16.6054 16.9878 16.9878 16.6054 17.2275 16.135C17.3882 15.8197 17.4476 15.492 17.4745 15.1625C17.5 14.8504 17.5 14.4714 17.5 14.0322V12.5H10.8333V17.5Z`,fill:t}),(0,G.jsx)(`path`,{d:`M17.5 10.8333V5.96787C17.5 5.52858 17.5 5.14962 17.4745 4.83748C17.4476 4.50803 17.3882 4.18034 17.2275 3.86503C16.9878 3.39462 16.6054 3.01217 16.135 2.77248C15.8197 2.61183 15.492 2.55239 15.1625 2.52548C14.8504 2.49998 14.4714 2.49998 14.0322 2.5H10.8333V10.8333H17.5Z`,fill:t})]}),Rs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M4.66524 6.80408C5.57167 4.76038 7.61827 3.33337 10 3.33337C12.9643 3.33337 15.412 5.54432 15.7844 8.40704C17.7106 8.77396 19.1667 10.467 19.1667 12.5C19.1667 14.8012 17.3012 16.6667 15 16.6667H5.83337C3.07195 16.6667 0.833374 14.4281 0.833374 11.6667C0.833374 9.30721 2.46705 7.33047 4.66524 6.80408ZM9.16671 7.50004C9.16671 7.03981 9.53979 6.66671 10 6.66671C10.4603 6.66671 10.8334 7.03981 10.8334 7.50004V10.9049L11.4941 10.2441C11.8195 9.91871 12.3472 9.91871 12.6726 10.2441C12.998 10.5695 12.998 11.0972 12.6726 11.4226L10.5893 13.506C10.2639 13.8314 9.73621 13.8314 9.41079 13.506L7.32745 11.4226C7.00202 11.0972 7.00202 10.5695 7.32745 10.2441C7.65289 9.91871 8.18052 9.91871 8.50596 10.2441L9.16671 10.9049V7.50004Z`,fill:t})}),zs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5.96788 2.5H14.0321C14.4714 2.49998 14.8504 2.49998 15.1625 2.52548C15.492 2.55239 15.8197 2.61183 16.135 2.77248C16.6054 3.01217 16.9878 3.39463 17.2275 3.86503C17.3882 4.18034 17.4476 4.50803 17.4745 4.83748C17.5 5.14962 17.5 5.52858 17.5 5.96787V14.0322C17.5 14.4714 17.5 14.8504 17.4745 15.1625C17.4476 15.492 17.3882 15.8197 17.2275 16.135C16.9878 16.6054 16.6054 16.9878 16.135 17.2275C15.8197 17.3882 15.492 17.4476 15.1625 17.4745C14.8504 17.5 14.4714 17.5 14.0322 17.5H5.96787C5.52858 17.5 5.14962 17.5 4.83748 17.4745C4.50803 17.4476 4.18034 17.3882 3.86503 17.2275C3.39463 16.9878 3.01217 16.6054 2.77248 16.135C2.61183 15.8197 2.55239 15.492 2.52548 15.1625C2.49998 14.8504 2.49998 14.4714 2.5 14.0322V5.96785C2.49998 5.52859 2.49998 5.14961 2.52548 4.83748C2.55239 4.50803 2.61183 4.18034 2.77248 3.86503C3.01217 3.39463 3.39463 3.01217 3.86503 2.77248C4.18034 2.61183 4.50803 2.55239 4.83748 2.52548C5.14961 2.49998 5.52862 2.49998 5.96788 2.5ZM13.5033 8.71425C13.8287 8.38883 13.8287 7.86119 13.5033 7.53575C13.1778 7.21032 12.6502 7.21032 12.3248 7.53575L9.164 10.6965L8.08656 9.61908C7.76112 9.29367 7.23348 9.29367 6.90805 9.61908C6.58261 9.9445 6.58261 10.4722 6.90805 10.7976L8.57475 12.4643C8.90017 12.7897 9.42775 12.7897 9.75325 12.4643L13.5033 8.71425Z`,fill:t})}),Bs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M10.3448 2.57469C10.1257 2.4751 9.87425 2.4751 9.65517 2.57469L0.488497 6.74136C0.191002 6.87659 0 7.17322 0 7.5C0 7.82679 0.191002 8.12342 0.488497 8.25864L9.65517 12.4253C9.87425 12.5249 10.1257 12.5249 10.3448 12.4253L18.3333 8.79417V13.3333C18.3333 13.7936 18.7064 14.1667 19.1667 14.1667C19.6269 14.1667 20 13.7936 20 13.3333V7.5C20 7.17322 19.809 6.87659 19.5115 6.74136L10.3448 2.57469Z`,fill:t}),(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M3.75 10.6675V12.9343C3.75 13.8483 4.24882 14.6894 5.05084 15.1278L8.80083 17.1778C9.54808 17.5863 10.4518 17.5863 11.1991 17.1778L14.9492 15.1278C15.7512 14.6894 16.25 13.8483 16.25 12.9343V10.6675L10.5673 13.5613C10.2108 13.7428 9.78917 13.7428 9.43275 13.5613L3.75 10.6675Z`,fill:t})]}),Vs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M8.63396 6.77702C8.26669 6.70461 7.88747 6.66671 7.49996 6.66671C4.2783 6.66671 1.66663 9.27837 1.66663 12.5C1.66663 15.7217 4.2783 18.3334 7.49996 18.3334H13.75C16.2813 18.3334 18.3333 16.2814 18.3333 13.75C18.3333 12.1767 17.5407 10.7899 16.3349 9.96487C16.5484 9.46346 16.6666 8.91171 16.6666 8.33337C16.6666 6.03219 14.8011 4.16671 12.5 4.16671C10.7486 4.16671 9.25054 5.24667 8.63396 6.77702ZM10.2082 7.33233C11.0463 7.77232 11.7634 8.40971 12.2984 9.18221C12.356 9.26538 12.5053 9.33512 12.6575 9.29796C13.0084 9.21204 13.3745 9.16671 13.75 9.16671C14.1145 9.16671 14.4696 9.20937 14.8105 9.29021C14.9326 8.99587 15 8.67296 15 8.33337C15 6.95267 13.8807 5.83337 12.5 5.83337C11.4756 5.83337 10.5942 6.45002 10.2082 7.33233Z`,fill:t}),(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M12.5 0.833374C12.9602 0.833374 13.3333 1.20647 13.3333 1.66671V2.08337C13.3333 2.54361 12.9602 2.91671 12.5 2.91671C12.0397 2.91671 11.6666 2.54361 11.6666 2.08337V1.66671C11.6666 1.20647 12.0397 0.833374 12.5 0.833374ZM7.49013 2.908C7.81557 2.58256 8.34321 2.58256 8.66863 2.908L8.96329 3.20262C9.28871 3.52807 9.28871 4.0557 8.96329 4.38114C8.63779 4.70657 8.11019 4.70657 7.78476 4.38114L7.49013 4.08651C7.16469 3.76107 7.16469 3.23343 7.49013 2.908ZM17.5065 2.908C17.832 3.23343 17.832 3.76107 17.5065 4.08651L17.2119 4.38114C16.8865 4.70657 16.3588 4.70657 16.0334 4.38113C15.708 4.0557 15.708 3.52807 16.0334 3.20262L16.328 2.908C16.6535 2.58256 17.1811 2.58256 17.5065 2.908ZM17.9166 7.91671C17.9166 7.45647 18.2897 7.08337 18.75 7.08337H19.1666C19.6269 7.08337 20 7.45647 20 7.91671C20 8.37696 19.6269 8.75004 19.1666 8.75004H18.75C18.2897 8.75004 17.9166 8.37696 17.9166 7.91671Z`,fill:t})]}),Hs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M6.66667 1.66669C7.1269 1.66669 7.5 2.03979 7.5 2.50002V3.33335H12.5V2.50002C12.5 2.03979 12.8731 1.66669 13.3333 1.66669C13.7936 1.66669 14.1667 2.03979 14.1667 2.50002V3.33335H15C16.3807 3.33335 17.5 4.45265 17.5 5.83335V7.50002H2.5V5.83335C2.5 4.45265 3.61929 3.33335 5 3.33335H5.83333V2.50002C5.83333 2.03979 6.20643 1.66669 6.66667 1.66669Z`,fill:t}),(0,G.jsx)(`path`,{d:`M2.5 15V9.16669H17.5V15C17.5 16.3808 16.3807 17.5 15 17.5H5C3.61929 17.5 2.5 16.3808 2.5 15Z`,fill:t})]}),Us=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10 2C14.4184 2 18 5.58158 18 10C18 14.4185 14.4185 18 10 18C5.58155 18 2 14.4184 2 10C2.00004 5.58158 5.58158 2 10 2ZM11.1826 10.5996C10.7724 10.5997 10.4286 10.9104 10.3867 11.3184L10.2412 12.748C10.2155 13.0006 10.3111 13.2511 10.499 13.4219L11.708 14.5195C11.9013 14.6954 11.9963 14.9547 11.9629 15.2139L11.8633 15.9824C11.857 16.0309 11.8546 16.079 11.8564 16.125C12.9968 15.7798 14.0019 15.1254 14.7754 14.2588L14.4102 12.3955C14.3727 12.2051 14.2669 12.0345 14.1133 11.916L12.6221 10.7666C12.4823 10.6588 12.3103 10.5998 12.1338 10.5996H11.1826ZM10 3.59961C7.64387 3.59978 5.58546 4.87352 4.47461 6.76953L4.53809 8.50586C4.54675 8.74249 4.66067 8.96314 4.84766 9.1084L6.89062 10.6953C7.39238 11.0847 8.12629 10.7619 8.17871 10.1289L8.30078 8.6543C8.33513 8.23947 8.68239 7.91992 9.09863 7.91992H9.79102C10.123 7.91992 10.4219 7.71451 10.54 7.4043L10.8574 6.56934C10.9192 6.40745 11.0321 6.26912 11.1787 6.17676L12.4541 5.37402C12.9023 5.09139 12.9312 4.50641 12.624 4.16211C11.8233 3.80168 10.9351 3.59965 10 3.59961Z`,fill:t})}),Ws=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M2.74408 6.91058C3.06952 6.58515 3.59715 6.58515 3.92259 6.91058L9.41075 12.3988C9.73617 12.7242 10.2638 12.7242 10.5893 12.3988L16.0774 6.91058C16.4028 6.58515 16.9305 6.58515 17.2559 6.91058C17.5813 7.23602 17.5813 7.76365 17.2559 8.0891L11.7677 13.5773C10.7915 14.5536 9.20858 14.5536 8.23225 13.5773L2.74408 8.0891C2.41864 7.76365 2.41864 7.23602 2.74408 6.91058Z`,fill:t})}),Gs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M6.91119 2.74444C7.23663 2.41901 7.76349 2.41901 8.08893 2.74444L13.5772 8.23175C14.5535 9.20804 14.5534 10.7916 13.5772 11.7679L8.08893 17.2562C7.76357 17.5812 7.23655 17.5812 6.91119 17.2562C6.58576 16.9307 6.58576 16.4029 6.91119 16.0775L12.3985 10.5892C12.724 10.2637 12.7239 9.73584 12.3985 9.41046L6.91119 3.92218C6.58576 3.59674 6.58576 3.06988 6.91119 2.74444Z`,fill:t})}),Ks=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M2.74408 13.0894C2.41864 12.764 2.41864 12.2363 2.74408 11.9109L8.23225 6.42271C9.20858 5.44638 10.7915 5.44638 11.7677 6.42271L17.2559 11.9109C17.5813 12.2363 17.5813 12.764 17.2559 13.0894C16.9305 13.4148 16.4028 13.4148 16.0774 13.0894L10.5893 7.60114C10.2638 7.27584 9.73617 7.27584 9.41075 7.60114L3.92259 13.0894C3.59715 13.4148 3.06952 13.4148 2.74408 13.0894Z`,fill:t})}),qs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M7.5 4.16667V15.8333H15C15.4602 15.8333 15.8333 15.4602 15.8333 15V5C15.8333 4.53977 15.4602 4.16667 15 4.16667H7.5ZM2.5 5C2.5 3.61929 3.61929 2.5 5 2.5H15C16.3807 2.5 17.5 3.61929 17.5 5V15C17.5 16.3807 16.3807 17.5 15 17.5H5C3.61929 17.5 2.5 16.3807 2.5 15V5Z`,fill:t})}),Js=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M9.16638 16.6663V10.8333H3.33337C2.87325 10.8333 2.50054 10.4603 2.50037 10.0002C2.50037 9.54001 2.87314 9.16626 3.33337 9.16626H9.16638V3.33325C9.16638 2.87301 9.54013 2.50024 10.0004 2.50024C10.4605 2.50042 10.8334 2.87312 10.8334 3.33325V9.16626H16.6664C17.1266 9.16626 17.5004 9.54001 17.5004 10.0002C17.5002 10.4603 17.1265 10.8333 16.6664 10.8333H10.8334V16.6663C10.8334 17.1264 10.4605 17.5001 10.0004 17.5002C9.54013 17.5002 9.16638 17.1265 9.16638 16.6663Z`,fill:t})}),Ys=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M9.44231 6.90365V16.1985H1.75L9.44231 6.90365ZM9.44231 3.57031C9.44231 5.6857 7.71154 7.41647 5.59615 7.41647C3.48077 7.41647 1.75 5.6857 1.75 3.57031H9.44231ZM10.7244 16.1985C10.7244 14.0831 12.4551 12.3524 14.5705 12.3524C16.6859 12.3524 18.4167 14.0831 18.4167 16.1985H10.7244ZM10.7244 12.8652V3.57031H18.4167L10.7244 12.8652Z`,fill:t})}),Xs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5.83337 1.66669C4.45267 1.66669 3.33337 2.78598 3.33337 4.16669V15.8334C3.33337 17.2141 4.45267 18.3334 5.83337 18.3334H14.1667C15.5475 18.3334 16.6667 17.2141 16.6667 15.8334V4.16669C16.6667 2.78598 15.5475 1.66669 14.1667 1.66669H5.83337ZM5.00004 15.8334C5.00004 16.2936 5.37314 16.6667 5.83337 16.6667H14.1667C14.627 16.6667 15 16.2936 15 15.8334V14.8578C14.7394 14.9499 14.4589 15 14.1667 15H5.83337C5.37314 15 5.00004 15.3731 5.00004 15.8334ZM7.50004 5.00002C7.03981 5.00002 6.66671 5.37312 6.66671 5.83335C6.66671 6.29359 7.03981 6.66669 7.50004 6.66669H12.5C12.9603 6.66669 13.3334 6.29359 13.3334 5.83335C13.3334 5.37312 12.9603 5.00002 12.5 5.00002H7.50004ZM6.66671 9.16669C6.66671 8.70644 7.03981 8.33335 7.50004 8.33335H10C10.4603 8.33335 10.8334 8.70644 10.8334 9.16669C10.8334 9.62694 10.4603 10 10 10H7.50004C7.03981 10 6.66671 9.62694 6.66671 9.16669Z`,fill:t})}),Zs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10.8333 2.50002C10.8333 2.03979 10.4602 1.66669 10 1.66669C9.53975 1.66669 9.16667 2.03979 9.16667 2.50002V3.33335H4.58333C3.20262 3.33335 2.08333 4.45265 2.08333 5.83335V6.88965C1.58517 7.17783 1.25 7.71645 1.25 8.33335C1.25 8.95027 1.58517 9.48885 2.08333 9.77702V13.3334C2.08333 15.1743 3.57572 16.6667 5.41667 16.6667H14.5833C16.4242 16.6667 17.9167 15.1743 17.9167 13.3334V9.77702C18.4148 9.48885 18.75 8.95027 18.75 8.33335C18.75 7.71645 18.4148 7.17783 17.9167 6.88965V5.83335C17.9167 4.45265 16.7974 3.33335 15.4167 3.33335H10.8333V2.50002ZM7.08333 7.08335C6.39297 7.08335 5.83333 7.643 5.83333 8.33335C5.83333 9.02369 6.39297 9.58335 7.08333 9.58335C7.77369 9.58335 8.33333 9.02369 8.33333 8.33335C8.33333 7.643 7.77369 7.08335 7.08333 7.08335ZM12.9167 7.08335C12.2263 7.08335 11.6667 7.643 11.6667 8.33335C11.6667 9.02369 12.2263 9.58335 12.9167 9.58335C13.607 9.58335 14.1667 9.02369 14.1667 8.33335C14.1667 7.643 13.607 7.08335 12.9167 7.08335ZM8.33333 11.6667C7.8731 11.6667 7.5 12.0398 7.5 12.5C7.5 12.9603 7.8731 13.3334 8.33333 13.3334H11.6667C12.1269 13.3334 12.5 12.9603 12.5 12.5C12.5 12.0398 12.1269 11.6667 11.6667 11.6667H8.33333Z`,fill:t})}),Qs=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M9.30825 2.5C8.61792 2.5 8.05827 3.05964 8.05827 3.75V16.2508C8.05827 16.9412 8.61792 17.5008 9.30825 17.5008H10.6999C11.3903 17.5008 11.9499 16.9412 11.9499 16.2508V3.75C11.9499 3.05964 11.3903 2.5 10.6999 2.5H9.30825Z`,fill:t}),(0,G.jsx)(`path`,{d:`M3.75 10.8342C3.05964 10.8342 2.5 11.3938 2.5 12.0842V16.2508C2.5 16.9412 3.05964 17.5008 3.75 17.5008H5.14167C5.83203 17.5008 6.39167 16.9412 6.39167 16.2508V12.0842C6.39167 11.3938 5.83203 10.8342 5.14167 10.8342H3.75Z`,fill:t}),(0,G.jsx)(`path`,{d:`M13.6165 7.91667C13.6165 7.22631 14.1762 6.66667 14.8665 6.66667H16.2582C16.9486 6.66667 17.5082 7.22631 17.5082 7.91667V16.2508C17.5082 16.9412 16.9486 17.5008 16.2582 17.5008H14.8665C14.1762 17.5008 13.6165 16.9412 13.6165 16.2508V7.91667Z`,fill:t})]}),$s=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5 2.5C3.61929 2.5 2.5 3.61929 2.5 5V15C2.5 16.3807 3.61929 17.5 5 17.5H15C16.3807 17.5 17.5 16.3807 17.5 15V5C17.5 3.61929 16.3807 2.5 15 2.5H5ZM4.16667 5C4.16667 4.53977 4.53977 4.16667 5 4.16667H15C15.4602 4.16667 15.8333 4.53977 15.8333 5V5.83333H4.16667V5ZM7.70833 10C7.70833 10.5753 7.24197 11.0417 6.66667 11.0417C6.09137 11.0417 5.625 10.5753 5.625 10C5.625 9.42467 6.09137 8.95833 6.66667 8.95833C7.24197 8.95833 7.70833 9.42467 7.70833 10ZM7.70833 13.3333C7.70833 13.9087 7.24197 14.375 6.66667 14.375C6.09137 14.375 5.625 13.9087 5.625 13.3333C5.625 12.758 6.09137 12.2917 6.66667 12.2917C7.24197 12.2917 7.70833 12.758 7.70833 13.3333ZM10 11.0417C10.5753 11.0417 11.0417 10.5753 11.0417 10C11.0417 9.42467 10.5753 8.95833 10 8.95833C9.42467 8.95833 8.95833 9.42467 8.95833 10C8.95833 10.5753 9.42467 11.0417 10 11.0417ZM11.0417 13.3333C11.0417 13.9087 10.5753 14.375 10 14.375C9.42467 14.375 8.95833 13.9087 8.95833 13.3333C8.95833 12.758 9.42467 12.2917 10 12.2917C10.5753 12.2917 11.0417 12.758 11.0417 13.3333ZM13.3333 11.0417C13.9087 11.0417 14.375 10.5753 14.375 10C14.375 9.42467 13.9087 8.95833 13.3333 8.95833C12.758 8.95833 12.2917 9.42467 12.2917 10C12.2917 10.5753 12.758 11.0417 13.3333 11.0417Z`,fill:t})}),ec=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5.97559 3.33335C6.31878 2.36236 7.24482 1.66669 8.33333 1.66669H11.6667C12.7552 1.66669 13.6812 2.36236 14.0244 3.33335H15C16.3807 3.33335 17.5 4.45265 17.5 5.83335V15.8334C17.5 17.2141 16.3807 18.3334 15 18.3334H5C3.61929 18.3334 2.5 17.2141 2.5 15.8334V5.83335C2.5 4.45265 3.61929 3.33335 5 3.33335H5.97559ZM7.5 4.16669V5.00002H12.5V4.16669C12.5 3.70645 12.1269 3.33335 11.6667 3.33335H8.33333C7.8731 3.33335 7.5 3.70645 7.5 4.16669ZM13.1004 9.42202C13.4196 9.75359 13.4095 10.2811 13.0779 10.6003L9.74461 13.809C9.41458 14.1267 8.89001 14.1184 8.57015 13.7905L6.90346 12.0818C6.5821 11.7524 6.58866 11.2248 6.91812 10.9034C7.24758 10.582 7.77517 10.5886 8.09654 10.9181L9.18518 12.0341L11.9221 9.39957C12.2537 9.08039 12.7812 9.09044 13.1004 9.42202Z`,fill:t})}),tc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M11.2513 5.41669C11.2513 3.34562 9.57242 1.66669 7.50134 1.66669C5.43027 1.66669 3.75134 3.34562 3.75134 5.41669C3.75134 7.48775 5.43027 9.16669 7.50134 9.16669C9.57242 9.16669 11.2513 7.48775 11.2513 5.41669Z`,fill:t}),(0,G.jsx)(`path`,{d:`M14.5847 5.41669C14.5847 4.26609 13.6519 3.33335 12.5013 3.33335C12.0411 3.33335 11.668 2.96025 11.668 2.50002C11.668 2.03979 12.0411 1.66669 12.5013 1.66669C14.5724 1.66669 16.2513 3.34562 16.2513 5.41669C16.2513 7.48775 14.5724 9.16669 12.5013 9.16669C12.0411 9.16669 11.668 8.7936 11.668 8.33335C11.668 7.87312 12.0411 7.50002 12.5013 7.50002C13.6519 7.50002 14.5847 6.56728 14.5847 5.41669Z`,fill:t}),(0,G.jsx)(`path`,{d:`M14.2744 16.7337C13.8373 17.2174 13.1858 17.5 12.5015 17.5H2.50148C1.81718 17.5 1.16563 17.2174 0.728594 16.7337C0.277181 16.234 0.060212 15.5156 0.310834 14.7647C1.24903 11.9537 4.16277 10 7.50148 10C10.8403 10 13.7539 11.9537 14.6922 14.7647C14.9428 15.5156 14.7257 16.234 14.2744 16.7337Z`,fill:t}),(0,G.jsx)(`path`,{d:`M17.5014 17.5C18.1858 17.5 18.8373 17.2174 19.2743 16.7338C19.7257 16.2342 19.9428 15.5157 19.6922 14.7648C19.0273 12.7728 17.3646 11.2103 15.2797 10.4719C14.8458 10.3182 14.3696 10.5454 14.2159 10.9791C14.0623 11.4129 14.2894 11.8892 14.7233 12.0429C16.3896 12.6331 17.6298 13.8497 18.1112 15.2924C18.152 15.4146 18.1291 15.5152 18.0378 15.6164C17.9319 15.7334 17.7377 15.8334 17.5014 15.8334H17.0848C16.6246 15.8334 16.2514 16.2064 16.2514 16.6667C16.2514 17.1269 16.6246 17.5 17.0848 17.5H17.5014Z`,fill:t})]}),nc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M15 2.5C16.3807 2.5 17.5 3.61929 17.5 5V15C17.5 16.3807 16.3807 17.5 15 17.5H5C3.61929 17.5 2.5 16.3807 2.5 15V5C2.5 3.61929 3.61929 2.5 5 2.5H15ZM11.2373 6.83008C10.7773 6.83019 10.4045 7.20307 10.4043 7.66309C10.4044 8.12314 10.7772 8.49599 11.2373 8.49609H12.5254L10.6484 10.373C10.3666 10.6549 9.90892 10.6546 9.62695 10.373C8.75254 9.49894 7.36872 9.44417 6.43066 10.209L6.24902 10.373L4.875 11.748C4.54968 12.0734 4.54981 12.6003 4.875 12.9258C5.20045 13.2508 5.72743 13.251 6.05273 12.9258L7.42773 11.5518L7.54102 11.459C7.82107 11.2743 8.20165 11.3054 8.44824 11.5518C9.38095 12.4841 10.8934 12.4841 11.8262 11.5518L13.7031 9.6748V10.9619C13.7033 11.4219 14.0762 11.7956 14.5361 11.7959C14.9961 11.7956 15.37 11.4219 15.3701 10.9619V7.66309C15.37 7.23206 15.0418 6.87706 14.6221 6.83398L14.5361 6.83008H11.2373Z`,fill:t})}),rc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M9.45817 1.80518C9.80933 1.68449 10.1907 1.68449 10.5418 1.80518L16.3752 3.81039C17.0482 4.04174 17.5 4.67488 17.5 5.38654V9.92706C17.5 12.2661 16.5426 13.9516 15.1562 15.2641C13.8459 16.5046 12.1293 17.4303 10.5266 18.2946L10.3957 18.3651C10.1487 18.4984 9.85125 18.4984 9.60433 18.3651L9.47342 18.2946C7.8707 17.4303 6.15411 16.5046 4.84375 15.2641C3.45742 13.9516 2.5 12.2661 2.5 9.92706V5.38654C2.5 4.67488 2.95187 4.04174 3.62487 3.81039L9.45817 1.80518ZM10 6.66665C8.84942 6.66665 7.91667 7.59939 7.91667 8.74998C7.91667 9.60431 8.43083 10.3385 9.16667 10.66V12.5C9.16667 12.9602 9.53975 13.3333 10 13.3333C10.4602 13.3333 10.8333 12.9602 10.8333 12.5V10.66C11.5692 10.3385 12.0833 9.60431 12.0833 8.74998C12.0833 7.59939 11.1506 6.66665 10 6.66665Z`,fill:t})}),ic=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M2.91589 5.83333C2.91589 3.99238 4.40827 2.5 6.24922 2.5C8.09017 2.5 9.58254 3.99238 9.58254 5.83333C9.58254 7.67428 8.09017 9.16667 6.24922 9.16667C4.40827 9.16667 2.91589 7.67428 2.91589 5.83333Z`,fill:t}),(0,G.jsx)(`path`,{d:`M10.4159 5.83333C10.4159 3.99238 11.9083 2.5 13.7492 2.5C15.5902 2.5 17.0825 3.99238 17.0825 5.83333C17.0825 7.67428 15.5902 9.16667 13.7492 9.16667C11.9083 9.16667 10.4159 7.67428 10.4159 5.83333Z`,fill:t}),(0,G.jsx)(`path`,{d:`M6.24901 10C8.64129 10 10.9105 11.6506 11.7552 14.6779C12.1968 16.2609 10.8467 17.5 9.46071 17.5H3.0373C1.65133 17.5 0.30124 16.2609 0.742855 14.6779C1.58744 11.6506 3.85669 10 6.24901 10Z`,fill:t}),(0,G.jsx)(`path`,{d:`M13.3612 14.2301C12.9547 12.773 12.2558 11.5405 11.3575 10.5851C12.1037 10.1988 12.9193 10 13.7496 10C16.142 10 18.4112 11.6506 19.2558 14.6779C19.6974 16.2609 18.3473 17.5 16.9613 17.5H12.7748C13.4149 16.6291 13.7071 15.4701 13.3612 14.2301Z`,fill:t})]}),ac=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{d:`M2.33546 4.64324C1.86867 3.24288 3.31833 1.97173 4.64571 2.61748L16.7403 8.50133C17.9904 9.1095 17.9904 10.8907 16.7403 11.4988L4.64571 17.3827C3.31833 18.0284 1.86868 16.7573 2.33546 15.3569L3.84335 10.8333H7.4995C7.95974 10.8333 8.33284 10.4602 8.33284 9.99992C8.33284 9.53967 7.95974 9.16658 7.4995 9.16658H3.84324L2.33546 4.64324Z`,fill:t})}),oc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M1.66663 5C1.66663 3.61929 2.78592 2.5 4.16663 2.5H15.8333C17.214 2.5 18.3333 3.61929 18.3333 5V11.6667C18.3333 13.0474 17.214 14.1667 15.8333 14.1667H4.16663C2.78592 14.1667 1.66663 13.0474 1.66663 11.6667V5Z`,fill:t}),(0,G.jsx)(`path`,{d:`M5.27124 17.4547C6.75712 16.9436 8.34671 16.6667 10.0002 16.6667C11.6537 16.6667 13.2433 16.9436 14.7291 17.4547C15.1644 17.6044 15.6385 17.3729 15.7882 16.9377C15.9379 16.5025 15.7065 16.0283 15.2712 15.8787C13.6138 15.3085 11.8411 15 10.0002 15C8.15925 15 6.38661 15.3085 4.72913 15.8787C4.29392 16.0283 4.06247 16.5025 4.21217 16.9377C4.36187 17.3729 4.83603 17.6044 5.27124 17.4547Z`,fill:t})]}),sc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M10.0002 1.25C8.47324 1.25 7.22039 2.42328 7.09396 3.91747C5.10461 4.75431 3.55308 6.42324 2.87382 8.48983C2.73011 8.92708 2.96805 9.398 3.40529 9.54175C3.84251 9.68542 4.31345 9.4475 4.45715 9.01025C4.95174 7.50553 6.04335 6.27005 7.45089 5.58491C7.94924 6.47877 8.90407 7.08333 10.0002 7.08333C11.611 7.08333 12.9168 5.7775 12.9168 4.16667C12.9168 2.55583 11.611 1.25 10.0002 1.25Z`,fill:t}),(0,G.jsx)(`path`,{d:`M15.6565 5.90823C15.3542 5.56125 14.8278 5.52507 14.4808 5.82744C14.1338 6.1298 14.0976 6.65619 14.4 7.00317C15.2934 8.02841 15.8335 9.3668 15.8335 10.8335C15.8335 10.9737 15.8286 11.1127 15.8189 11.2503C14.7944 11.2335 13.7915 11.7582 13.2428 12.7085C12.4374 14.1034 12.9154 15.887 14.3103 16.6923C15.7051 17.4976 17.4887 17.0197 18.294 15.6249C19.0565 14.3042 18.6686 12.635 17.4413 11.7777C17.4802 11.4681 17.5002 11.153 17.5002 10.8335C17.5002 8.94913 16.8043 7.22535 15.6565 5.90823Z`,fill:t}),(0,G.jsx)(`path`,{d:`M6.75101 12.7084C5.94568 11.3136 4.16209 10.8357 2.76724 11.641C1.37238 12.4463 0.894476 14.2299 1.69979 15.6248C2.46351 16.9475 4.10703 17.4457 5.46446 16.8068C6.72381 17.7643 8.29636 18.3333 10.0002 18.3333C10.4798 18.3333 10.9496 18.2882 11.4054 18.2018C11.8576 18.1159 12.1547 17.6798 12.0688 17.2277C11.9831 16.7755 11.547 16.4785 11.0948 16.5643C10.7409 16.6314 10.3751 16.6667 10.0002 16.6667C8.78708 16.6667 7.66172 16.2971 6.7287 15.6638C7.25286 14.7855 7.2987 13.6571 6.75101 12.7084Z`,fill:t})]}),cc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M2.50208 4.99963C2.50208 3.62007 3.62043 2.50171 4.99999 2.50171H6.66666C8.04623 2.50171 9.16458 3.62007 9.16458 4.99963V6.66629C9.16458 8.04586 8.04623 9.16425 6.66666 9.16425H4.99999C3.62043 9.16425 2.50208 8.04586 2.50208 6.66629V4.99963Z`,fill:t}),(0,G.jsx)(`path`,{d:`M2.50208 13.333C2.50208 11.9534 3.62043 10.8351 4.99999 10.8351H6.66666C8.04623 10.8351 9.16458 11.9534 9.16458 13.333V14.9997C9.16458 16.3792 8.04623 17.4976 6.66666 17.4976H4.99999C3.62043 17.4976 2.50208 16.3792 2.50208 14.9997V13.333Z`,fill:t}),(0,G.jsx)(`path`,{d:`M10.8354 4.99963C10.8354 3.62007 11.9537 2.50171 13.3333 2.50171H15C16.3796 2.50171 17.4979 3.62007 17.4979 4.99963V6.66629C17.4979 8.04586 16.3796 9.16425 15 9.16425H13.3333C11.9537 9.16425 10.8354 8.04586 10.8354 6.66629V4.99963Z`,fill:t}),(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M14.1667 10.8351C12.3268 10.8351 10.8354 12.3265 10.8354 14.1663C10.8354 16.0061 12.3268 17.4976 14.1667 17.4976C16.0065 17.4976 17.4979 16.0061 17.4979 14.1663C17.4979 12.3265 16.0065 10.8351 14.1667 10.8351ZM12.4979 14.1663C12.4979 13.2447 13.2451 12.4976 14.1667 12.4976C15.0883 12.4976 15.8354 13.2447 15.8354 14.1663C15.8354 15.0879 15.0883 15.8351 14.1667 15.8351C13.2451 15.8351 12.4979 15.0879 12.4979 14.1663Z`,fill:t})]}),lc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M9.16663 4.37799L4.70895 3.38739C3.14767 3.04044 1.66663 4.22849 1.66663 5.82787V14.0799C1.66663 15.2516 2.48046 16.2662 3.6243 16.5204L9.16663 17.7519V4.37799Z`,fill:t}),(0,G.jsx)(`path`,{d:`M10.8333 17.7519L16.3756 16.5204C17.5195 16.2662 18.3333 15.2516 18.3333 14.0799V5.82787C18.3333 4.22849 16.8522 3.04044 15.291 3.38739L10.8333 4.37799V17.7519Z`,fill:t})]}),uc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M5.00159 2.50002L15.0015 2.5C16.3823 2.5 17.5016 3.61928 17.5016 5V13.3632C17.5016 14.7438 16.3823 15.8631 15.0016 15.8632H12.813L10.5297 17.7548C10.2199 18.0115 9.77096 18.0102 9.46271 17.7517L7.2096 15.8632H5.00159C3.62088 15.8632 2.50159 14.7438 2.50159 13.3632V5.00002C2.50159 3.61931 3.62088 2.50002 5.00159 2.50002ZM12.8807 8.29759C13.2061 7.97215 13.2061 7.44452 12.8807 7.11907C12.5552 6.79364 12.0276 6.79364 11.7022 7.11907L9.37479 9.4465L8.71404 8.78575C8.38854 8.46033 7.86094 8.46033 7.5355 8.78575C7.21006 9.11117 7.21006 9.63883 7.5355 9.96425L8.78554 11.2142C8.94179 11.3705 9.15371 11.4583 9.37479 11.4583C9.59579 11.4583 9.80771 11.3705 9.96404 11.2142L12.8807 8.29759Z`,fill:t})}),dc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M6.66671 2.5C5.286 2.5 4.16671 3.61929 4.16671 5V5.83333H3.33337C1.95267 5.83333 0.833374 6.95262 0.833374 8.33333V15C0.833374 16.3807 1.95267 17.5 3.33337 17.5H13.3334C14.7141 17.5 15.8334 16.3807 15.8334 15V14.1667H16.6667C18.0475 14.1667 19.1667 13.0474 19.1667 11.6667V6.66667C19.1667 5.28596 18.0475 4.16667 16.6667 4.16667H12.0119L11.0775 3.23223C10.6086 2.76339 9.97271 2.5 9.30971 2.5H6.66671ZM15.8334 12.5H16.6667C17.127 12.5 17.5 12.1269 17.5 11.6667V6.66667C17.5 6.20643 17.127 5.83333 16.6667 5.83333H12.0119C11.5699 5.83333 11.146 5.65774 10.8334 5.34517L9.89896 4.41074C9.74263 4.25447 9.53071 4.16667 9.30971 4.16667H6.66671C6.20647 4.16667 5.83337 4.53977 5.83337 5V5.83333H5.97635C6.63939 5.83333 7.27527 6.09672 7.74412 6.56557L8.67854 7.5H13.3334C14.7141 7.5 15.8334 8.61925 15.8334 10V12.5Z`,fill:t})}),fc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M1.66663 9.99992C1.66663 5.58343 5.4431 2.08325 9.99996 2.08325C14.5568 2.08325 18.3333 5.58343 18.3333 9.99992C18.3333 11.562 17.913 12.6835 16.9574 13.2783C16.0843 13.8218 14.9975 13.7541 14.1464 13.6434C13.8439 13.6041 13.5252 13.5514 13.2263 13.5021C13.0904 13.4796 12.9585 13.4578 12.8341 13.4383C12.4142 13.3723 12.0475 13.3259 11.7265 13.3213C11.0814 13.3118 10.8666 13.4633 10.7453 13.7059C10.6762 13.8443 10.6605 14.0336 10.7693 14.3558C10.867 14.6452 11.023 14.9277 11.2033 15.2539C11.2355 15.3123 11.2685 15.372 11.3021 15.4335C11.402 15.6163 11.5154 15.8305 11.5951 16.0417C11.6684 16.2353 11.7641 16.5521 11.6931 16.8989C11.606 17.3247 11.3133 17.6088 10.9717 17.7559C10.6767 17.8829 10.3344 17.9166 9.99996 17.9166C5.4431 17.9166 1.66663 14.4164 1.66663 9.99992ZM8.74996 7.91658C9.44029 7.91658 9.99996 7.35694 9.99996 6.66658C9.99996 5.97623 9.44029 5.41659 8.74996 5.41659C8.0596 5.41659 7.49996 5.97623 7.49996 6.66658C7.49996 7.35694 8.0596 7.91658 8.74996 7.91658ZM7.29163 10.2083C7.29163 10.8986 6.73198 11.4583 6.04163 11.4583C5.35127 11.4583 4.79163 10.8986 4.79163 10.2083C4.79163 9.51792 5.35127 8.95825 6.04163 8.95825C6.73198 8.95825 7.29163 9.51792 7.29163 10.2083ZM12.9166 9.16658C13.607 9.16658 14.1666 8.60692 14.1666 7.91658C14.1666 7.22623 13.607 6.66658 12.9166 6.66658C12.2263 6.66658 11.6666 7.22623 11.6666 7.91658C11.6666 8.60692 12.2263 9.16658 12.9166 9.16658Z`,fill:t})}),pc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M9.99996 1.66675C7.92889 1.66675 6.24996 3.34568 6.24996 5.41675C6.24996 7.48781 7.92889 9.16675 9.99996 9.16675C12.071 9.16675 13.75 7.48781 13.75 5.41675C13.75 3.34568 12.071 1.66675 9.99996 1.66675Z`,fill:t}),(0,G.jsx)(`path`,{d:`M10.0012 10.0001C6.80794 10.0001 4.36401 11.9136 3.37167 14.5967C3.08798 15.3638 3.2822 16.1199 3.73317 16.6573C4.17264 17.1811 4.85107 17.5001 5.58189 17.5001H12.2916V14.8328C11.4003 14.0697 10.8333 12.9354 10.8333 11.6667C10.8333 11.1067 10.9438 10.5726 11.1441 10.0847C10.7754 10.029 10.394 10.0001 10.0012 10.0001Z`,fill:t}),(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M15 9.16675C13.6192 9.16675 12.5 10.286 12.5 11.6667C12.5 12.6757 13.0976 13.5451 13.9583 13.9401V16.8832C13.9583 17.0097 14.0158 17.1294 14.1147 17.2085L14.7397 17.7085C14.8919 17.8302 15.108 17.8302 15.2602 17.7085L15.8852 17.2085C15.9841 17.1294 16.0416 17.0097 16.0416 16.8832V16.1892L15.4166 15.6251L16.0416 15.0001V13.9401C16.9023 13.5451 17.5 12.6757 17.5 11.6667C17.5 10.286 16.3807 9.16675 15 9.16675ZM14.1666 11.6667C14.1666 11.2065 14.5397 10.8334 15 10.8334C15.4602 10.8334 15.8333 11.2065 15.8333 11.6667C15.8333 12.127 15.4602 12.5001 15 12.5001C14.5397 12.5001 14.1666 12.127 14.1666 11.6667Z`,fill:t})]}),mc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsxs)(K,{size:e,...n,children:[(0,G.jsx)(`path`,{d:`M9.99996 1.66675C7.92889 1.66675 6.24996 3.34568 6.24996 5.41675C6.24996 7.48781 7.92889 9.16675 9.99996 9.16675C12.071 9.16675 13.75 7.48781 13.75 5.41675C13.75 3.34568 12.071 1.66675 9.99996 1.66675Z`,fill:t}),(0,G.jsx)(`path`,{d:`M10.0012 10.0001C6.80794 10.0001 4.36401 11.9136 3.37167 14.5967C3.08798 15.3638 3.2822 16.1199 3.73317 16.6573C4.17264 17.1811 4.85107 17.5001 5.58189 17.5001H14.4205C15.1513 17.5001 15.8297 17.1811 16.2692 16.6573C16.7202 16.1199 16.9144 15.3638 16.6307 14.5967C15.6384 11.9136 13.1945 10.0001 10.0012 10.0001Z`,fill:t})]}),hc=({size:e=20,color:t=`#5C6970`,...n})=>(0,G.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 16 16`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...n,children:(0,G.jsx)(`path`,{fill:t,d:`M2.499 11a.5.5 0 0 1 .477.348l.256.797a1.01 1.01 0 0 0 .63.633l.789.248a.5.5 0 0 1 .001.954l-.79.252a1.007 1.007 0 0 0-.63.633l-.252.787a.5.5 0 0 1-.95.008l-.266-.79a1.034 1.034 0 0 0-.636-.639l-.781-.252a.5.5 0 0 1-.002-.95l.794-.26a1.023 1.023 0 0 0 .636-.634l.248-.786A.5.5 0 0 1 2.5 11ZM1 7.513a1 1 0 0 1 .69-.953l2.583-.844a3.95 3.95 0 0 0 2.465-2.457l.808-2.56A1 1 0 0 1 9.452.695l.832 2.598a3.906 3.906 0 0 0 2.448 2.453l2.569.811a1 1 0 0 1 .004 1.906l-2.572.823a3.896 3.896 0 0 0-2.449 2.454l-.82 2.565a1 1 0 0 1-1.9.014l-.866-2.567v-.002A3.971 3.971 0 0 0 4.24 9.284l-2.547-.821A1 1 0 0 1 1 7.513Z`})}),gc=({size:e,color:t=`#5C6970`,...n})=>(0,G.jsx)(K,{size:e,...n,children:(0,G.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M12.5 12.4269L9.99996 14.5519V16.028L12.0954 14.7707C12.3464 14.6202 12.5 14.3489 12.5 14.0562V12.4269ZM8.33329 14.5117L5.48812 11.6665H3.97178C2.67629 11.6665 1.87611 10.2532 2.54263 9.14233L3.79988 7.04695C4.25168 6.29394 5.06545 5.83319 5.94361 5.83319H9.01221C11.116 3.60805 13.5005 1.97393 16.5951 1.7053C17.5694 1.62072 18.3791 2.43041 18.2945 3.40466C18.0259 6.49924 16.3918 8.88383 14.1666 10.9877V14.0562C14.1666 14.9343 13.7059 15.7482 12.9529 16.1999L10.8575 17.4572C9.74654 18.1237 8.33329 17.3235 8.33329 16.028V14.5117ZM7.57293 7.49986H5.94361C5.65089 7.49986 5.37963 7.65344 5.22903 7.90445L3.97178 9.99983H5.44793L7.57293 7.49986ZM1.66663 15.8332C1.66663 14.4525 2.78592 13.3332 4.16663 13.3332C5.54733 13.3332 6.66663 14.4525 6.66663 15.8332C6.66663 17.2139 5.54733 18.3332 4.16663 18.3332H2.49996C2.03973 18.3332 1.66663 17.9601 1.66663 17.4998V15.8332Z`,fill:t})}),q=I.div`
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
`,_c=I.button`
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
`,vc=I.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
`,yc=[{id:`support`,name:`Support`,icon:Cs},{id:`knowledge`,name:`Knowledge`,icon:Xs},{id:`ai-agents`,name:`AI agents`,icon:Zs},{id:`chat`,name:`Chat`,icon:ws},{id:`voice`,name:`Voice`,icon:Ts},{id:`analytics`,name:`Analytics`,icon:Qs},{id:`workforce-management`,name:`Workforce management`,icon:$s},{id:`quality-assurance`,name:`Quality assurance`,icon:ec},{id:`community`,name:`Community`,icon:tc},{id:`sales`,name:`Sales`,icon:nc},{id:`admin-center`,name:`Admin center`,icon:rc}],bc=({currentProduct:e=`support`,onSelectProduct:t,onClose:n})=>{let r=e=>{t?.(e),n?.()};return(0,G.jsx)(q,{children:yc.map(t=>{let n=t.icon,i=t.id===e;return(0,G.jsxs)(_c,{$isActive:i,onClick:()=>r(t.id),children:[(0,G.jsx)(vc,{children:(0,G.jsx)(n,{size:20,color:i?`white`:`#5C6970`})}),(0,G.jsx)(`span`,{children:t.name})]},t.id)})})},xc=I.header`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background-color: #f8f9f9;
  width: 100%;
  height: 48px;
  position: relative;
  z-index: 10;
`,Sc=I.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Cc=I.div`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  padding-right: 4px;
`,wc=I.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Tc=I.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  width: 40px;
`,Ec=I.div`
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
`,Dc=I.span`
  font-family: 'SF Pro Text', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #293239;
`,Oc=I.div`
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
`,kc=I.div`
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
`,Ac=I.div`
  width: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
`,jc=I.div`
  width: 1px;
  height: 24px;
  background-color: #d8dcde;
`,Mc=I.button`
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
`,Nc=I.button`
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
`,Pc=I.button`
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
`,Fc=I.div`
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
`;I.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;var Ic=({currentProduct:e=`support`,onProductChange:t})=>{let[n,r]=(0,g.useState)(!1),i=(0,g.useRef)(null),a=e=>{t?.(e)};(0,g.useEffect)(()=>{let e=e=>{i.current&&!i.current.contains(e.target)&&r(!1)};if(n)return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[n]);let o=yc.find(t=>t.id===e)||yc[0],s=e===`admin-center`,c=e===`knowledge`,l=e===`ai-agents`,u=e===`workforce-management`,d=e===`quality-assurance`,f=e===`analytics`;return(0,G.jsxs)(xc,{children:[(0,G.jsxs)(Sc,{children:[(0,G.jsx)(Tc,{children:(0,G.jsx)(Ys,{size:20})}),(0,G.jsxs)(Ec,{ref:i,onClick:()=>r(!n),children:[(0,G.jsx)(Dc,{children:o.name}),(0,G.jsx)(Ws,{size:12}),n&&(0,G.jsx)(bc,{currentProduct:e,onSelectProduct:a,onClose:()=>r(!1)})]})]}),(0,G.jsx)(Cc,{children:s?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,G.jsx)(Ac,{children:(0,G.jsx)(jc,{})}),(0,G.jsx)(Oc,{children:`Camera obscura`})]}),(0,G.jsxs)(wc,{children:[(0,G.jsxs)(kc,{children:[(0,G.jsx)(Ds,{size:16}),(0,G.jsx)(`span`,{children:`Search admin center`})]}),(0,G.jsx)(Pc,{children:(0,G.jsx)(ks,{size:20})}),(0,G.jsx)(ms,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,G.jsx)(mc,{size:16,color:`#5C6970`})})]})]}):c?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,G.jsx)(Ac,{children:(0,G.jsx)(jc,{})}),(0,G.jsxs)(Ec,{children:[(0,G.jsx)(`span`,{style:{fontSize:`12px`,fontWeight:600,lineHeight:`16px`,letterSpacing:`-0.0004px`,color:`#293239`},children:`Joe's Coffee`}),(0,G.jsx)(Ws,{size:12})]})]}),(0,G.jsxs)(wc,{children:[(0,G.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,G.jsx)(Nc,{size:`small`,children:`Create content`}),(0,G.jsx)(Nc,{size:`small`,disabled:!0,children:`Help center`})]}),(0,G.jsx)(Pc,{children:(0,G.jsx)(ks,{size:20})}),(0,G.jsx)(ms,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,G.jsx)(mc,{size:16,color:`#5C6970`})})]})]}):l?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,G.jsx)(Ac,{children:(0,G.jsx)(jc,{})}),(0,G.jsx)(Oc,{children:`Camera obscura`})]}),(0,G.jsxs)(wc,{children:[(0,G.jsxs)(Ec,{children:[(0,G.jsx)(`span`,{style:{fontSize:`12px`,fontWeight:600,lineHeight:`16px`,letterSpacing:`-0.0004px`,color:`#293239`},children:`Test bot`}),(0,G.jsx)(Ws,{size:12})]}),(0,G.jsx)(Pc,{children:(0,G.jsx)(ks,{size:20})}),(0,G.jsx)(ms,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,G.jsx)(mc,{size:16,color:`#5C6970`})})]})]}):u?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`div`,{}),(0,G.jsxs)(wc,{children:[(0,G.jsxs)(kc,{children:[(0,G.jsx)(Ds,{size:16}),(0,G.jsx)(`span`,{children:`Search`})]}),(0,G.jsx)(Pc,{children:(0,G.jsx)(Us,{size:20})}),(0,G.jsx)(ms,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,G.jsx)(mc,{size:16,color:`#5C6970`})})]})]}):d||f?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`div`,{}),(0,G.jsxs)(wc,{children:[(0,G.jsxs)(kc,{children:[(0,G.jsx)(Ds,{size:16}),(0,G.jsx)(`span`,{children:`Search`})]}),(0,G.jsx)(ms,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,G.jsx)(mc,{size:16,color:`#5C6970`})})]})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`},children:[(0,G.jsx)(Ac,{children:(0,G.jsx)(jc,{})}),(0,G.jsxs)(Mc,{children:[(0,G.jsx)(Js,{size:12}),(0,G.jsx)(`span`,{children:`Add`})]})]}),(0,G.jsxs)(wc,{children:[(0,G.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,G.jsx)(Pc,{children:(0,G.jsx)(Ds,{size:20})}),(0,G.jsx)(Nc,{size:`small`,disabled:!0,children:`Conversations`}),(0,G.jsx)(Pc,{children:(0,G.jsx)(ws,{size:20})}),(0,G.jsx)(Pc,{children:(0,G.jsx)(Ts,{size:20})})]}),(0,G.jsx)(Ac,{children:(0,G.jsx)(jc,{})}),(0,G.jsxs)(Pc,{children:[(0,G.jsx)(Es,{size:20}),(0,G.jsx)(Fc,{children:`1`})]}),(0,G.jsx)(Pc,{children:(0,G.jsx)(gc,{size:20})}),(0,G.jsx)(ms,{size:`small`,backgroundColor:`#f8f9f9`,children:(0,G.jsx)(mc,{size:16,color:`#5C6970`})})]})]})})]})},Lc=I.nav`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 56px;
  padding: 12px 0;
  background-color: #f8f9f9;
  position: relative;
`,Rc=I.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 231px;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0), rgba(92, 105, 112, 0.08));
  pointer-events: none;
`,zc=I.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  z-index: 1;
`,Bc=I.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 48px;
`,Vc=I.button`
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
`,Hc=I.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  z-index: 1;
`,Uc=I.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  width: 56px;
  height: 48px;
  padding: 0 16px;
`,Wc=I.div`
  width: 23px;
  height: 1px;
  background-color: #d8dcde;
`,Gc=I.button`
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
`,J=[{id:0,icon:hs,label:`Home`},{id:1,icon:gs,label:`Inbox`},{id:2,icon:_s,label:`Contacts`},{id:3,icon:vs,label:`Organization`},{id:4,icon:ys,label:`Custom Objects`},{id:5,icon:bs,label:`Analytics`},{id:6,icon:Ss,label:`Settings`}],Kc=[{id:0,icon:hs,label:`Home`},{id:1,icon:vs,label:`Account`},{id:2,icon:ic,label:`People`},{id:3,icon:ac,label:`Channels`},{id:4,icon:hc,label:`AI`},{id:5,icon:oc,label:`Workspaces`},{id:6,icon:sc,label:`Objects & rules`},{id:7,icon:cc,label:`Apps and integrations`}],qc=[{id:0,icon:hs,label:`Home`},{id:1,icon:lc,label:`Knowledge`},{id:2,icon:uc,label:`Moderate content`},{id:3,icon:dc,label:`Arrange content`},{id:4,icon:fc,label:`Customize design`},{id:5,icon:pc,label:`User permissions`},{id:6,icon:Ss,label:`Settings`}],Jc=[{id:0,icon:bs,label:`Analytics`},{id:1,icon:Ms,label:`Content`},{id:2,icon:js,label:`Conversations`},{id:3,icon:Ss,label:`Settings`},{id:4,icon:null,label:`separator`},{id:5,icon:Ns,label:`AI agent management`},{id:6,icon:pc,label:`Permissions`},{id:7,icon:Ps,label:`Database`},{id:8,icon:Fs,label:`Apps`},{id:9,icon:Is,label:`Integrations`}],Yc=[{id:0,icon:xs,label:`Real-time monitoring`},{id:1,icon:Ls,label:`Dashboard`},{id:2,icon:bs,label:`Reports`},{id:3,icon:Ps,label:`Data`},{id:4,icon:Rs,label:`Export`},{id:5,icon:Ss,label:`Settings`}],Xc=[{id:0,icon:Ls,label:`Dashboard`},{id:1,icon:js,label:`Conversations`},{id:2,icon:zs,label:`Reviews`},{id:3,icon:gs,label:`Inbox`},{id:4,icon:Bs,label:`Training`}],Zc=[{id:0,icon:xs,label:`Real-time monitoring`},{id:1,icon:bs,label:`Analytics`},{id:2,icon:Vs,label:`Forecasting`},{id:3,icon:Hs,label:`Scheduling`},{id:4,icon:ic,label:`Team`},{id:5,icon:Ss,label:`Settings`}],Qc=({currentProduct:e,activeNavItem:t,setActiveNavItem:n,isSubnavExpanded:r,setIsSubnavExpanded:i})=>{let a=e===`admin-center`?Kc:e===`knowledge`?qc:e===`ai-agents`?Jc:e===`analytics`?Yc:e===`quality-assurance`?Xc:e===`workforce-management`?Zc:J,o=e===`knowledge`||e===`ai-agents`;return(0,G.jsxs)(Lc,{children:[(0,G.jsx)(Rc,{}),(0,G.jsx)(zc,{children:a.map(e=>{if(e.label===`separator`)return(0,G.jsx)(Uc,{children:(0,G.jsx)(Wc,{})},e.id);let r=t===e.id,i=typeof e.icon==`function`?e.icon:null;return(0,G.jsx)(Bc,{children:(0,G.jsx)(Vc,{$isActive:r,onClick:()=>n(e.id),"aria-label":e.label,children:i?(0,G.jsx)(i,{size:20,color:r?`white`:`#5C6970`}):e.icon})},e.id)})}),(0,G.jsx)(Hc,{children:o&&(0,G.jsx)(Gc,{onClick:()=>i(!r),"aria-label":r?`Collapse`:`Expand`,children:(0,G.jsx)(qs,{size:20,color:`#5C6970`})})})]})},$c=I.div`
  display: flex;
  flex-direction: column;
  width: 240px;
  height: 100%;
  background-color: #f8f9f9;
  padding: 8px;
`,el=I.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 12px 12px 12px 12px;
  width: 100%;
`,tl=I.h2`
  flex: 1;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: -0.45px;
  color: #2f3941;
  margin: 0;
  padding: 4px 0;
`,nl=I.button`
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
`,rl=I.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 12px;
  width: 100%;
`,il=I.div`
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
`,al=I.p`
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
`,ol=I.div`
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
`,sl=I.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`,cl=I.div`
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
`,ll=I.div`
  display: flex;
  flex: 1;
  gap: 8px;
  align-items: center;
  padding: 12px 8px 12px 8px;
`,ul=I.p`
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
`,dl=I.div`
  flex: 1;
  height: 1px;
  background-color: #d8dcde;
`,fl=I.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 100%;
`,pl=I(il)`
  padding-left: ${e=>e.$depth*24+12}px;
`,ml=()=>{let[e,t]=(0,g.useState)(!0);return(0,G.jsxs)($c,{children:[(0,G.jsxs)(el,{children:[(0,G.jsx)(tl,{children:`Knowledge`}),(0,G.jsx)(nl,{children:(0,G.jsx)(Js,{size:20,color:`#5C6970`})})]}),(0,G.jsx)(rl,{children:(0,G.jsx)(il,{$isCurrent:!0,children:(0,G.jsx)(al,{$isCurrent:!0,children:`Sources`})})}),(0,G.jsxs)(sl,{children:[(0,G.jsxs)(cl,{onClick:()=>t(!e),children:[(0,G.jsxs)(ll,{children:[(0,G.jsx)(ul,{children:`Content`}),(0,G.jsx)(dl,{})]}),(0,G.jsx)(fl,{children:e?(0,G.jsx)(Ks,{size:16,color:`#5C6970`}):(0,G.jsx)(Gs,{size:16,color:`#5C6970`})})]}),e&&(0,G.jsxs)(rl,{children:[(0,G.jsxs)(il,{children:[(0,G.jsx)(al,{children:`All content`}),(0,G.jsx)(ol,{children:`24`})]}),(0,G.jsxs)(pl,{$depth:0,children:[(0,G.jsx)(Gs,{size:16,color:`#5C6970`}),(0,G.jsx)(al,{style:{marginLeft:`8px`},children:`Joe's Coffee`}),(0,G.jsx)(ol,{children:`24`})]}),(0,G.jsxs)(pl,{$depth:1,children:[(0,G.jsx)(Gs,{size:16,color:`#5C6970`}),(0,G.jsx)(al,{style:{marginLeft:`8px`},children:`Getting Started`})]}),(0,G.jsxs)(pl,{$depth:1,children:[(0,G.jsx)(Gs,{size:16,color:`#5C6970`}),(0,G.jsx)(al,{style:{marginLeft:`8px`},children:`Troubleshooting Guides`})]}),(0,G.jsxs)(pl,{$depth:1,children:[(0,G.jsx)(Gs,{size:16,color:`#5C6970`}),(0,G.jsx)(al,{style:{marginLeft:`8px`},children:`Product FAQs`})]}),(0,G.jsxs)(pl,{$depth:1,children:[(0,G.jsx)(Gs,{size:16,color:`#5C6970`}),(0,G.jsx)(al,{style:{marginLeft:`8px`},children:`Policies and Procedures`})]}),(0,G.jsxs)(pl,{$depth:0,children:[(0,G.jsx)(Gs,{size:16,color:`#5C6970`}),(0,G.jsx)(al,{style:{marginLeft:`8px`},children:`Confluence`}),(0,G.jsx)(ol,{children:`124`})]}),(0,G.jsxs)(il,{children:[(0,G.jsx)(al,{children:`Content blocks`}),(0,G.jsx)(ol,{children:`0`})]}),(0,G.jsxs)(il,{children:[(0,G.jsx)(al,{children:`Procedures`}),(0,G.jsx)(ol,{children:`12`})]}),(0,G.jsxs)(il,{children:[(0,G.jsx)(al,{children:`Media`}),(0,G.jsx)(ol,{children:`0`})]})]})]})]})},hl=I.div`
  display: flex;
  flex-direction: column;
  width: 240px;
  height: 100%;
  background-color: #f8f9f9;
  padding: 8px;
  overflow-y: auto;
  overflow-x: hidden;
`,gl=I.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 12px;
  width: 100%;
`,_l=I.h2`
  flex: 1;
  font-family: 'SF Pro Text', sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: -0.45px;
  color: #293239;
  margin: 0;
  padding: 4px 0;
`,vl=I.button`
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
`,yl=I(vl)`
  width: 24px;
  height: 24px;
  border-radius: 4px;
`,bl=I.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 12px;
  width: 100%;
`,xl=I.div`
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
`,Sl=I.div`
  display: flex;
  flex: 1;
  gap: 8px;
  align-items: center;
  min-width: 0;
`,Cl=I.p`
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
`,wl=I.div`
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
`,Tl=I.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`,El=I.div`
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
`,Dl=I.div`
  display: flex;
  flex: 1;
  gap: 8px;
  align-items: center;
  padding: 12px 4px 12px 8px;
`,Ol=I.p`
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
`,kl=I.div`
  flex: 1;
  height: 1px;
  background-color: #d8dcde;
  min-width: 0;
`,Al=I.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 100%;
  flex-shrink: 0;
`,jl=()=>{let[e,t]=(0,g.useState)(`agents`),[n,r]=(0,g.useState)(!0),[i,a]=(0,g.useState)(!0),o=e=>{t(e)};return(0,G.jsxs)(hl,{children:[(0,G.jsxs)(gl,{children:[(0,G.jsx)(_l,{children:`AI agents`}),(0,G.jsx)(vl,{"aria-label":`Add new`,children:(0,G.jsx)(Js,{size:20,color:`#5C6970`})})]}),(0,G.jsxs)(bl,{children:[(0,G.jsxs)(xl,{$isCurrent:e===`agents`,onClick:()=>o(`agents`),children:[(0,G.jsxs)(Sl,{children:[(0,G.jsx)(bs,{size:20,color:e===`agents`?`white`:`#5C6970`}),(0,G.jsx)(Cl,{$isCurrent:e===`agents`,children:`Agents`})]}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:e===`agents`?`white`:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`conversations`,onClick:()=>o(`conversations`),children:[(0,G.jsxs)(Sl,{children:[(0,G.jsx)(As,{size:20,color:`#5C6970`}),(0,G.jsx)(Cl,{$isCurrent:e===`conversations`,children:`Conversations`})]}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`settings`,onClick:()=>o(`settings`),children:[(0,G.jsxs)(Sl,{children:[(0,G.jsx)(Ss,{size:20,color:`#5C6970`}),(0,G.jsx)(Cl,{$isCurrent:e===`settings`,children:`Settings`})]}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]})]}),(0,G.jsxs)(Tl,{children:[(0,G.jsxs)(El,{onClick:()=>r(!n),children:[(0,G.jsxs)(Dl,{children:[(0,G.jsx)(Ol,{children:`Agent Management`}),(0,G.jsx)(kl,{})]}),(0,G.jsx)(Al,{children:n?(0,G.jsx)(Ks,{size:16,color:`#5C6970`}):(0,G.jsx)(Gs,{size:16,color:`#5C6970`})})]}),n&&(0,G.jsxs)(bl,{children:[(0,G.jsxs)(xl,{$isCurrent:e===`agent-builder`,onClick:()=>o(`agent-builder`),children:[(0,G.jsxs)(Sl,{children:[(0,G.jsx)(Cl,{$isCurrent:e===`agent-builder`,children:`Agent builder`}),(0,G.jsx)(wl,{children:`123`})]}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`templates`,onClick:()=>o(`templates`),children:[(0,G.jsxs)(Sl,{children:[(0,G.jsx)(Cl,{$isCurrent:e===`templates`,children:`Templates`}),(0,G.jsx)(wl,{children:`123`})]}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`workflows`,onClick:()=>o(`workflows`),children:[(0,G.jsxs)(Sl,{children:[(0,G.jsx)(Cl,{$isCurrent:e===`workflows`,children:`Workflows`}),(0,G.jsx)(wl,{children:`123`})]}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`monitoring`,onClick:()=>o(`monitoring`),children:[(0,G.jsxs)(Sl,{children:[(0,G.jsx)(Cl,{$isCurrent:e===`monitoring`,children:`Monitoring`}),(0,G.jsx)(wl,{children:`123`})]}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`permissions`,onClick:()=>o(`permissions`),children:[(0,G.jsxs)(Sl,{children:[(0,G.jsx)(Cl,{$isCurrent:e===`permissions`,children:`Permissions`}),(0,G.jsx)(wl,{children:`123`})]}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]})]})]}),(0,G.jsxs)(Tl,{children:[(0,G.jsxs)(El,{onClick:()=>a(!i),children:[(0,G.jsxs)(Dl,{children:[(0,G.jsx)(Ol,{children:`Data & Integration`}),(0,G.jsx)(kl,{})]}),(0,G.jsx)(Al,{children:i?(0,G.jsx)(Ks,{size:16,color:`#5C6970`}):(0,G.jsx)(Gs,{size:16,color:`#5C6970`})})]}),i&&(0,G.jsxs)(bl,{children:[(0,G.jsxs)(xl,{$isCurrent:e===`data-sources`,onClick:()=>o(`data-sources`),children:[(0,G.jsx)(Sl,{children:(0,G.jsx)(Cl,{$isCurrent:e===`data-sources`,children:`Data sources`})}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`knowledge-base`,onClick:()=>o(`knowledge-base`),children:[(0,G.jsx)(Sl,{children:(0,G.jsx)(Cl,{$isCurrent:e===`knowledge-base`,children:`Knowledge base`})}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`integrations`,onClick:()=>o(`integrations`),children:[(0,G.jsx)(Sl,{children:(0,G.jsx)(Cl,{$isCurrent:e===`integrations`,children:`Integrations`})}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`api-connections`,onClick:()=>o(`api-connections`),children:[(0,G.jsx)(Sl,{children:(0,G.jsx)(Cl,{$isCurrent:e===`api-connections`,children:`API connections`})}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`webhooks`,onClick:()=>o(`webhooks`),children:[(0,G.jsx)(Sl,{children:(0,G.jsx)(Cl,{$isCurrent:e===`webhooks`,children:`Webhooks`})}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]}),(0,G.jsxs)(xl,{$isCurrent:e===`logs`,onClick:()=>o(`logs`),children:[(0,G.jsx)(Sl,{children:(0,G.jsx)(Cl,{$isCurrent:e===`logs`,children:`Logs`})}),(0,G.jsx)(yl,{"aria-label":`More options`,children:(0,G.jsx)(Os,{size:16,color:`#5C6970`})})]})]})]})]})};I.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100vw;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`,I.div`
  display: flex;
  flex: 1;
  width: 100%;
  z-index: 1;
  overflow: hidden;
`,I.div`
  display: flex;
`,I.main`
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
`;var Ml=I.div.attrs({"data-garden-id":`buttons.button_group_view`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledSplitButton`,componentId:`sc-1u4v04v-0`})([`display:inline-flex;position:relative;z-index:0;direction:`,`;white-space:nowrap;`,`;`],e=>e.theme.rtl&&`rtl`,R),Nl=`buttons.icon`,Pl=e=>{let t;return e.$position===`start`?t=`margin-${e.theme.rtl?`left`:`right`}`:e.$position===`end`&&(t=`margin-${e.theme.rtl?`right`:`left`}`),t&&F([``,`:`,`px;`],t,e.theme.space.base*2)},Fl=I(to).attrs({"data-garden-id":Nl,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledIcon`,componentId:`sc-19meqgg-0`})([`transform:`,`;transition:transform 0.25s ease-in-out,color 0.25s ease-in-out;`,`;`,`;`],e=>e.$isRotated&&`rotate(${e.theme.rtl?`-`:`+`}180deg)`,e=>Pl(e),R),Il=e=>e.$isPill?`100px`:e.theme.borderRadii.md,Ll=e=>e.$size===`small`?`${e.theme.space.base*8}px`:e.$size===`large`?`${e.theme.space.base*12}px`:`${e.theme.space.base*10}px`,Rl=({theme:e,$isLink:t,$isBasic:n,$isDanger:r,$isNeutral:i,$isPrimary:a,$focusInset:o})=>{let s,c=U({theme:e,variable:`background.disabled`}),l=U({theme:e,variable:`foreground.disabled`}),u={dark:{offset:-100},light:{offset:100}},d={dark:{offset:-200},light:{offset:200}};if(t){let t={theme:e,variable:r?`foreground.danger`:`foreground.primary`},n=U(t),i=U({...t,...u}),a=U({...t,...d});s=F([`outline-color:transparent;background-color:transparent;color:`,`;`,` &:hover{color:`,`;}&:active,&[aria-pressed='true'],&[aria-pressed='mixed']{color:`,`;}&:disabled{color:`,`;}`],n,eo({theme:e,condition:!1,styles:{color:n,outlineColor:U({theme:e,variable:`border.primaryEmphasis`})}}),i,a,l)}else if(a){let t;t=r?`background.dangerEmphasis`:i?`background.emphasis`:`background.primaryEmphasis`;let n={theme:e,variable:t},a=U(n),f=U({...n,...u}),p=U({...n,...d});s=F([`outline-color:transparent;background-color:`,`;color:`,`;&:hover{background-color:`,`;}`,` &:active,&[aria-pressed='true'],&[aria-pressed='mixed']{background-color:`,`;}&:disabled{background-color:`,`;color:`,`;}`],a,U({theme:e,variable:`foreground.onEmphasis`}),f,eo({theme:e,inset:o,shadowWidth:o?`sm`:`md`,spacerWidth:o?`sm`:`xs`,styles:(r||i)&&o?{borderColor:U({theme:e,variable:`border.primaryEmphasis`})}:void 0}),p,c,l)}else{let t,a,f,p,m,h;if(r){if(!n){let n={theme:e,variable:`border.dangerEmphasis`};t=U(n),a=U({...n,...u}),f=U({...n,...d}),i&&(p=U(n))}m=`background.dangerEmphasis`,h=i?`foreground.default`:`foreground.danger`}else{if(!n){let n={theme:e,variable:`border.primaryEmphasis`};i?(t=U({theme:e,variable:`border.default`,...u}),a=U(n),p=a,f=U({...n,...u})):(t=U(n),a=U({...n,...u}),f=U({...n,...d}))}m=`background.primaryEmphasis`,h=i?`foreground.default`:`foreground.primary`}let g=U({theme:e,variable:m,transparency:e.opacity[100]}),_=U({theme:e,variable:m,transparency:e.opacity[200]}),v={theme:e,variable:h},y=U(v),b,x,S,C,w;if(i){let t={theme:e,variable:`foreground.subtle`};S=U(t),C=U({...t,...u}),w=U({...t,...d})}else b=U({...v,...u}),x=U({...v,...d});s=F([`outline-color:transparent;border-color:`,`;background-color:transparent;color:`,`;&:hover{border-color:`,`;background-color:`,`;color:`,`;}`,` &:active,&[aria-pressed='true'],&[aria-pressed='mixed']{border-color:`,`;background-color:`,`;color:`,`;}&:disabled{border-color:transparent;background-color:`,`;color:`,`;}& `,`{color:`,`;}&:hover `,`,&:focus-visible `,`{color:`,`;}&:active `,`{color:`,`;}&:disabled `,`{color:`,`;}`],t,y,a,g,b,eo({theme:e,inset:o,styles:{borderColor:p}}),f,_,x,c,l,Fl,S,Fl,Fl,C,Fl,w,Fl,l)}return s},zl=({theme:e,$isPrimary:t,$isBasic:n,$isPill:r,$focusInset:i})=>{let{rtl:a,borderWidths:o,borders:s}=e,c=a?`right`:`left`,l=a?`left`:`right`,u=o.sm,d=`${t||n?``:`-`}${u}`,f=r&&`-2px`,p=!t&&U({theme:e,variable:`background.disabled`}),m=n?`transparent`:`revert`,h=U({theme:e,variable:`border.primaryEmphasis`}),g=n&&!t&&Ka({theme:e,inset:i,spacerColor:{hue:h},color:{hue:`transparent`}});return F([`position:relative;transition:border-color 0.1s ease-in-out,background-color 0.1s ease-in-out,box-shadow 0.1s ease-in-out,color 0.1s ease-in-out,margin-`,` 0.1s ease-in-out,outline-color 0.1s ease-in-out,z-index 0.25s ease-in-out;border:`,` `,`;`,`{border-color:`,`;box-shadow:`,`;}&:hover,&:active,`,`{z-index:1;}&:disabled{z-index:-1;background-color:`,`;}&:not(:first-of-type){margin-`,`:`,`;}&:not(:first-of-type):disabled{margin-`,`:`,`;}&:not(:first-of-type):not(:last-of-type){border-radius:0;}&:first-of-type:not(:last-of-type){border-top-`,`-radius:0;border-bottom-`,`-radius:0;}&:last-of-type:not(:first-of-type){border-top-`,`-radius:0;border-bottom-`,`-radius:0;}&:first-of-type:not(:last-of-type) `,`{margin-`,`:`,`;}&:last-of-type:not(:first-of-type) `,`{margin-`,`:`,`;}`],c,s.sm,m,$a,h,g,$a,p,c,d,c,u,l,l,c,c,Fl,l,f,Fl,c,f)},Bl=e=>{let t=e.$size===`small`?e.theme.iconSizes.sm:e.theme.iconSizes.md;return F([`width:`,`;min-width:`,`;height:`,`;vertical-align:`,`;`],t,t,t,e.$isLink&&`middle`)},Vl=e=>{let t;if(e.$isLink)t=F([`padding:0;font-size:inherit;`]);else{let n=Ll(e),r=B(`${n} - (${e.theme.borderWidths.sm} * 2)`),i,a;e.$size===`small`?(a=e.theme.fontSizes.sm,i=`${e.theme.space.base*3}px`):(a=e.theme.fontSizes.md,i=e.$size===`large`?`${e.theme.space.base*5}px`:`${e.theme.space.base*4}px`),t=F([`padding:0 `,`;height:`,`;line-height:`,`;font-size:`,`;`],pi(B(`${i} - ${e.theme.borderWidths.sm}`),a),n,r,a)}return t},Hl=I.button.attrs(e=>({"data-garden-id":e[`data-garden-id`]||`buttons.button`,"data-garden-version":`9.15.6`,type:e.type||`button`})).withConfig({displayName:`StyledButton`,componentId:`sc-qe3ace-0`})([`display:`,`;align-items:`,`;justify-content:`,`;transition:border-color 0.25s ease-in-out,box-shadow 0.1s ease-in-out,background-color 0.25s ease-in-out,color 0.25s ease-in-out,outline-color 0.1s ease-in-out,z-index 0.25s ease-in-out;margin:0;border:`,`;border-radius:`,`;cursor:pointer;width:`,`;overflow:hidden;text-decoration:`,`;text-overflow:ellipsis;white-space:`,`;font-family:inherit;font-weight:`,`;-webkit-font-smoothing:subpixel-antialiased;box-sizing:border-box;user-select:`,`;-webkit-touch-callout:none;`,`;&::-moz-focus-inner{border:0;padding:0;}`,`{text-decoration:none;}&:hover{text-decoration:`,`;}&:active,&[aria-pressed='true'],&[aria-pressed='mixed']{transition:border-color 0.1s ease-in-out,background-color 0.1s ease-in-out,box-shadow 0.1s ease-in-out,color 0.1s ease-in-out,outline-color 0.1s ease-in-out,z-index 0.25s ease-in-out;text-decoration:`,`;}`,`;&:disabled{cursor:default;text-decoration:`,`;}& `,`{`,`}`,` &&{`,`}`,``],e=>e.$isLink?`inline`:`inline-flex`,e=>!e.$isLink&&`center`,e=>!e.$isLink&&`center`,e=>`${e.$isLink?`0px solid`:e.theme.borders.sm} transparent`,e=>Il(e),e=>e.$isStretched?`100%`:``,e=>e.$isUnderlined?`underline`:`none`,e=>!e.$isLink&&`nowrap`,e=>e.$isLink?`inherit`:e.theme.fontWeights.regular,e=>!e.$isLink&&`none`,e=>Vl(e),$a,e=>e.$isLink?`underline`:`none`,e=>e.$isLink?`underline`:`none`,e=>Rl(e),e=>e.$isLink&&`none`,Fl,e=>Bl(e),Ml,e=>zl(e),R),Ul=`buttons.anchor`,Wl=I(Hl).attrs(e=>({"data-garden-id":Ul,"data-garden-version":`9.15.6`,as:e.as||`a`,dir:e.theme.rtl?`rtl`:void 0,$isLink:!0,type:void 0})).withConfig({displayName:`StyledAnchor`,componentId:`sc-xshgmo-0`})([`direction:`,`;`,`;`],e=>e.theme.rtl&&`rtl`,R),Gl;function Kl(){return Kl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Kl.apply(null,arguments)}var ql=I(function(e){return g.createElement(`svg`,Kl({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),Gl||=g.createElement(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M10.5 8.5V10c0 .3-.2.5-.5.5H2c-.3 0-.5-.2-.5-.5V2c0-.3.2-.5.5-.5h1.5M6 6l4-4m-3.5-.5H10c.3 0 .5.2.5.5v3.5`}))}).attrs({"data-garden-id":`buttons.external_icon`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledExternalIcon`,componentId:`sc-16oz07e-0`})([`transform:`,`;margin-bottom:-0.085em;padding-left:0.25em;box-sizing:content-box;width:0.85em;height:0.85em;`,`;`],e=>e.theme.rtl&&`scaleX(-1)`,R),Jl=(0,g.forwardRef)(({children:e,externalIconLabel:t,isDanger:n,isExternal:r,isUnderlined:i=!0,...a},o)=>{let s=a;r&&(s={target:`_blank`,rel:`noopener noreferrer`,...s});let c=Qa(Jl,r?{externalIconLabel:t}:{noIconLabel:`true`},r?`externalIconLabel`:`noIconLabel`,`(opens in a new tab)`);return g.createElement(Wl,Object.assign({ref:o,$isDanger:n,$isUnderlined:i},s),e,!!r&&g.createElement(ql,{role:`img`,"aria-label":c,"aria-hidden":void 0}))});Jl.displayName=`Anchor`,Jl.propTypes={isExternal:W.default.bool,isDanger:W.default.bool,isUnderlined:W.default.bool,externalIconLabel:W.default.string};var Yl=[`small`,`medium`,`large`],Xl=I(to).attrs({"data-garden-id":`tags.avatar`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledAvatar`,componentId:`sc-3kdmgt-0`})([`flex-shrink:0;font-size:0;`,`;`],R),Zl=I.button.attrs({"data-garden-id":`tags.close`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledClose`,componentId:`sc-d6lrpn-0`})([`display:flex;flex-shrink:0;align-items:center;justify-content:center;transition:opacity 0.25s ease-in-out;opacity:`,`;border:0;background:transparent;cursor:pointer;padding:0;color:inherit;font-size:0;appearance:none;&:hover{opacity:`,`;}&:focus{outline:none;}&:active{opacity:`,`;}`,`;`],e=>e.theme.opacity[1e3],e=>e.theme.opacity[1100],e=>e.theme.opacity[1200],R),Ql=`tags.tag_view`,$l=({theme:e,$hue:t})=>{let n,r;if(t)switch(r=U({theme:e,variable:`foreground.onEmphasis`}),t){case`grey`:case`neutralHue`:n=U({theme:e,variable:`background.emphasis`,dark:{offset:-300}});break;case`blue`:case`primaryHue`:n=U({theme:e,variable:`background.primaryEmphasis`});break;case`red`:case`dangerHue`:n=U({theme:e,variable:`background.dangerEmphasis`});break;case`green`:case`successHue`:n=U({theme:e,variable:`background.successEmphasis`});break;case`yellow`:case`warningHue`:n=U({theme:e,hue:`warningHue`,shade:400}),e.colors.base===`light`&&(r=U({theme:e,variable:`foreground.warningEmphasis`}));break;case`kale`:case`chromeHue`:n=U({theme:e,hue:`chromeHue`,dark:{shade:500},light:{shade:800}});break;default:{let i={...e,colors:{...e.colors,base:`light`}},a={...e,colors:{...e.colors,base:`dark`}},o=`foreground.onEmphasis`;n=U({theme:e,hue:t}),r=sa(n,U({theme:a,variable:o}),U({theme:i,variable:o}),!1);break}}else n=U({theme:e,hue:`neutralHue`,dark:{shade:800},light:{shade:200}}),r=U({theme:e,variable:`foreground.default`});return F([`background-color:`,`;color:`,`;&:hover{color:`,`;}`,``],n,r,r,eo({theme:e,shadowWidth:`sm`,selector:`&:focus`}))},eu=({$isPill:e,$isRound:t,$size:n,theme:r})=>{let i,a,o,s,c,l;n===`small`?(i=r.borderRadii.sm,a=r.space.base,o=r.space.base*4,s=r.fontSizes.xs,l=0):n===`large`?(i=r.borderRadii.md,a=r.space.base*3,o=r.space.base*8,s=r.fontSizes.sm,l=r.space.base*6):(i=r.borderRadii.sm,a=r.space.base*2,o=r.space.base*5,s=r.fontSizes.sm,l=r.space.base*4);let u=n===`large`?B(`${i} - 1`):i,d=(o-l)/2,f=t?d:d*2;return t?(i=`50%`,a=0,c=o,u=`50%`):e&&(i=`100px`,u=`50%`,n===`small`?(a=r.space.base*1.5,c=r.space.base*6):c=n===`large`?r.space.base*12:r.space.base*7.5),F([`border-radius:`,`;padding:0 `,`px;min-width:`,`;height:`,`px;line-height:`,`;font-size:`,`;& > *{width:100%;min-width:`,`;}& `,`{margin-`,`:-`,`px;margin-`,`:`,`px;border-radius:`,`;width:`,`px;min-width:`,`px;height:`,`px;}& `,`{margin-`,`:-`,`px;border-radius:`,`;width:`,`px;height:`,`px;}`],i,a,c?`${c}px`:`calc(${a*2}px + 1ch)`,o,Ja(o,s),s,c?`${c-a*2}px`:`1ch`,Xl,r.rtl?`right`:`left`,a-d,r.rtl?`left`:`right`,f,u,l,l,l,Zl,r.rtl?`left`:`right`,a,i,o,o)},tu=I.div.attrs(e=>({"data-garden-id":Ql,"data-garden-version":`9.15.6`,$size:e.$size??`medium`})).withConfig({displayName:`StyledTag`,componentId:`sc-1jvbe03-0`})([`display:inline-flex;flex-wrap:nowrap;align-items:center;justify-content:`,`;transition:box-shadow 0.1s ease-in-out;box-sizing:border-box;border:0;max-width:100%;overflow:hidden;vertical-align:middle;text-decoration:none;white-space:nowrap;font-weight:`,`;direction:`,`;`,`;&:hover{cursor:default;text-decoration:none;}&:link:hover,&:visited:hover{cursor:pointer;}&:any-link:hover{cursor:pointer;}`,`{text-decoration:none;}`,`;& > *{overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;}& b{font-weight:`,`;}& `,`{display:`,`;}& `,`{display:`,`;}`,`;`],e=>e.$isRound&&`center`,e=>!e.$isRegular&&e.theme.fontWeights.semibold,e=>e.theme.rtl?`rtl`:`ltr`,e=>eu(e),$a,e=>$l(e),e=>e.theme.fontWeights.semibold,Xl,e=>(e.$isRound||e.$size===`small`)&&`none`,Zl,e=>e.$isRound&&`none`,R),nu;function ru(){return ru=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ru.apply(null,arguments)}var iu=function(e){return g.createElement(`svg`,ru({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),nu||=g.createElement(`path`,{stroke:`currentColor`,strokeLinecap:`round`,d:`M3 9l6-6m0 6L3 3`}))},au=(0,g.forwardRef)((e,t)=>{let n=Qa(au,e,`aria-label`,`Remove`);return g.createElement(Zl,Object.assign({ref:t,"aria-label":n},e,{type:`button`,tabIndex:-1}),g.createElement(iu,null))});au.displayName=`Tag.Close`;var ou=au,su=e=>g.createElement(Xl,e);su.displayName=`Tag.Avatar`;var cu=su,lu=(0,g.forwardRef)(({isPill:e,isRound:t,isRegular:n,size:r=`medium`,hue:i,...a},o)=>g.createElement(tu,Object.assign({$hue:i,$isPill:e,$isRegular:n,$isRound:t,$size:r,ref:o},a)));lu.displayName=`Tag`,lu.propTypes={size:W.default.oneOf(Yl),hue:W.default.string,isPill:W.default.bool,isRound:W.default.bool,isRegular:W.default.bool};var uu=lu;uu.Avatar=cu,uu.Close=ou;var du=c(m(),1),fu=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M12.688 5.61a.5.5 0 01.69.718l-.066.062-5 4a.5.5 0 01-.542.054l-.082-.054-5-4a.5.5 0 01.55-.83l.074.05L8 9.359l4.688-3.75z`})]})),pu=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M3.312 10.39a.5.5 0 01-.69-.718l.066-.062 5-4a.5.5 0 01.542-.054l.082.054 5 4a.5.5 0 01-.55.83l-.074-.05L8 6.641l-4.688 3.75z`})]})),mu=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsxs)(`g`,{fill:`none`,stroke:`currentColor`,children:[(0,G.jsx)(`circle`,{cx:8,cy:8,r:7.5}),(0,G.jsx)(`path`,{d:`M1.5 4.5h13m-13 7h13`}),(0,G.jsx)(`ellipse`,{cx:8,cy:8,rx:2.5,ry:7.5})]})]})),hu=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M4.5 7.5h7m-7 1.97h7m-7 2h7m3-7.27V15c0 .28-.22.5-.5.5H2c-.28 0-.5-.22-.5-.5V1c0-.28.22-.5.5-.5h8.85c.13 0 .26.05.36.15l3.15 3.2c.09.1.14.22.14.35zm-4-3.7V4c0 .28.22.5.5.5h3.5`})]})),gu=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M2.499 11a.5.5 0 0 1 .477.348l.256.797a1.01 1.01 0 0 0 .63.633l.789.248a.5.5 0 0 1 .001.954l-.79.252a1.007 1.007 0 0 0-.63.633l-.252.787a.5.5 0 0 1-.95.008l-.266-.79a1.034 1.034 0 0 0-.636-.639l-.781-.252a.5.5 0 0 1-.002-.95l.794-.26a1.023 1.023 0 0 0 .636-.634l.248-.786A.5.5 0 0 1 2.5 11ZM1 7.513a1 1 0 0 1 .69-.953l2.583-.844a3.95 3.95 0 0 0 2.465-2.457l.808-2.56A1 1 0 0 1 9.452.695l.832 2.598a3.906 3.906 0 0 0 2.448 2.453l2.569.811a1 1 0 0 1 .004 1.906l-2.572.823a3.896 3.896 0 0 0-2.449 2.454l-.82 2.565a1 1 0 0 1-1.9.014l-.866-2.567v-.002A3.971 3.971 0 0 0 4.24 9.284l-2.547-.821A1 1 0 0 1 1 7.513Z`})]}));(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M14.667 0C15.403 0 16 .597 16 1.333v13.334c0 .736-.597 1.333-1.333 1.333H1.333A1.333 1.333 0 010 14.667V1.333C0 .597.597 0 1.333 0h13.334zM7.615 6.348L3 11.5h4.615V6.348zm3.077 3.02c-1.214 0-2.217.878-2.302 1.98l-.005.152H13c0-1.173-1.038-2.132-2.308-2.132zM13 4.5H8.385v5.152L13 4.5zm-5.385 0H3c0 1.173 1.038 2.132 2.308 2.132 1.214 0 2.217-.878 2.302-1.98l.005-.152z`})]})),(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M15 2a1 1 0 011 1v10a1 1 0 01-1 1H1a1 1 0 01-1-1V3a1 1 0 011-1h14zm0 1.707l-6.285 6.295a1 1 0 01-1.419.002L1 3.707v8.585l3.146-3.146a.5.5 0 11.708.708L1.706 13h12.587l-3.147-3.146a.5.5 0 01.708-.708L15 12.293V3.707zM14.292 3H1.707l6.298 6.298L14.292 3z`})]})),(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsxs)(`g`,{fill:`none`,stroke:`currentColor`,children:[(0,G.jsx)(`circle`,{cx:8,cy:5,r:3.5}),(0,G.jsx)(`path`,{strokeLinecap:`round`,d:`M2.5 15.5c.3-2.8 2.6-5 5.5-5s5.2 2.2 5.5 5`})]})]}));var _u=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`M14.5 10.5V14c0 .3-.2.5-.5.5H2c-.3 0-.5-.2-.5-.5V2c0-.3.2-.5.5-.5h3.5`}),(0,G.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M8 8l6.5-6.5`}),(0,G.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`M8.5 1.5h6v6`})]}));function vu(){return!!(typeof window<`u`&&window.document&&window.document.createElement)}var yu=vu()?g.useLayoutEffect:g.useEffect,bu=!1,xu=0;function Su(){return++xu}var Cu=g.useId;function wu(e){if(Cu!==void 0){let t=Cu();return e??t}let t=e??(bu?Su():null),[n,r]=g.useState(t);return yu(()=>{n===null&&r(Su())},[]),g.useEffect(()=>{bu===!1&&(bu=!0)},[]),e??n??void 0}function Tu(...e){return(t,...n)=>e.some(e=>(e&&e(t,...n),t&&t.defaultPrevented))}function Eu(...e){for(let t of e)if(t!==void 0)return t}var Du={ALT:`Alt`,ASTERISK:`*`,BACKSPACE:`Backspace`,COMMA:`,`,DELETE:`Delete`,DOWN:`ArrowDown`,END:`End`,ENTER:`Enter`,ESCAPE:`Escape`,HOME:`Home`,LEFT:`ArrowLeft`,NUMPAD_ADD:`Add`,NUMPAD_DECIMAL:`Decimal`,NUMPAD_DIVIDE:`Divide`,NUMPAD_ENTER:`Enter`,NUMPAD_MULTIPLY:`Multiply`,NUMPAD_SUBTRACT:`Subtract`,PAGE_DOWN:`PageDown`,PAGE_UP:`PageUp`,PERIOD:`.`,RIGHT:`ArrowRight`,SHIFT:`Shift`,SPACE:` `,TAB:`Tab`,UNIDENTIFIED:`Unidentified`,UP:`ArrowUp`},Ou=0,ku=e=>{let t=wu(e);return t=t==null?`id:${Ou++}`:`${t}`,t},Au=({idPrefix:e,hasHint:t,hasMessage:n})=>{let r=ku(e),i=`${r}--input`,a=`${r}--label`,o=`${r}--hint`,s=`${r}--message`,c=(0,g.useCallback)(({id:e=a,htmlFor:t=i,...n}={})=>({"data-garden-container-id":`containers.field.label`,"data-garden-container-version":`3.0.22`,id:e,htmlFor:t,...n}),[a,i]),l=(0,g.useCallback)(({id:e=o,...t}={})=>({"data-garden-container-id":`containers.field.hint`,"data-garden-container-version":`3.0.22`,id:e,...t}),[o]),u=(0,g.useCallback)(({id:e=i,"aria-describedby":r,...c}={})=>({"data-garden-container-id":`containers.field.input`,"data-garden-container-version":`3.0.22`,id:e,"aria-labelledby":a,"aria-describedby":(()=>{if(r)return r;let e=[];return t&&e.push(o),n&&e.push(s),e.length>0?e.join(` `):void 0})(),...c}),[i,a,o,s,t,n]),d=(0,g.useCallback)(({id:e=s,role:t=`alert`,...n}={})=>({"data-garden-container-id":`containers.field.message`,"data-garden-container-version":`3.0.22`,role:t===null?void 0:t,id:e,...n}),[s]);return(0,g.useMemo)(()=>({getLabelProps:c,getHintProps:l,getInputProps:u,getMessageProps:d}),[c,l,u,d])},ju=({children:e,render:t=e,...n})=>g.createElement(g.Fragment,null,t(Au(n)));ju.propTypes={children:W.default.func,render:W.default.func,idPrefix:W.default.string,hasHint:W.default.bool,hasMessage:W.default.bool};var Mu=(0,g.createContext)(void 0),Nu=()=>(0,g.useContext)(Mu),Pu=I.div.attrs({"data-garden-id":`forms.field`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledField`,componentId:`sc-12gzfsu-0`})([`position:relative;direction:`,`;margin:0;border:0;padding:0;font-size:0;`,`;`],e=>e.theme.rtl?`rtl`:`ltr`,R),Fu=`forms.input_label`,Iu=I.label.attrs(e=>({"data-garden-id":e[`data-garden-id`]||Fu,"data-garden-version":e[`data-garden-version`]||`9.15.6`})).withConfig({displayName:`StyledLabel`,componentId:`sc-2utmsz-0`})([`direction:`,`;vertical-align:middle;line-height:`,`;color:`,`;font-size:`,`;font-weight:`,`;&[hidden]{display:`,`;vertical-align:`,`;text-indent:`,`;font-size:`,`;`,`;}`,`;`],e=>e.theme.rtl&&`rtl`,e=>Ja(e.theme.space.base*5,e.theme.fontSizes.md),e=>U({theme:e.theme,variable:`foreground.default`}),e=>e.theme.fontSizes.md,e=>e.$isRegular?e.theme.fontWeights.regular:e.theme.fontWeights.semibold,e=>e.$isRadio?`inline-block`:`inline`,e=>e.$isRadio&&`top`,e=>e.$isRadio&&`-100%`,e=>e.$isRadio&&`0`,e=>!e.$isRadio&&gi(),R),Lu=`forms.input_hint`,Ru=I.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||Lu,"data-garden-version":e[`data-garden-version`]||`9.15.6`})).withConfig({displayName:`StyledHint`,componentId:`sc-17c2wu8-0`})([`direction:`,`;display:block;vertical-align:middle;line-height:`,`;color:`,`;font-size:`,`;`,`;`],e=>e.theme.rtl&&`rtl`,e=>Ja(e.theme.space.base*5,e.theme.fontSizes.md),e=>U({theme:e.theme,variable:`foreground.subtle`}),e=>e.theme.fontSizes.md,R),zu=I(to).attrs({"data-garden-id":`forms.input_message_icon`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledMessageIcon`,componentId:`sc-1ph2gba-0`})([`width:`,`;height:`,`;`,`;`],e=>e.theme.iconSizes.md,e=>e.theme.iconSizes.md,R),Bu=`forms.input_message`,Vu=I.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||Bu,"data-garden-version":e[`data-garden-version`]||`9.15.6`})).withConfig({displayName:`StyledMessage`,componentId:`sc-30hgg7-0`})([`direction:`,`;display:inline-block;position:relative;vertical-align:middle;`,`;`,`;& `,`{position:absolute;top:-1px;`,`:0;}`,`:not([hidden]) + &{display:block;}`,`;`],e=>e.theme.rtl&&`rtl`,({theme:e,$validation:t})=>{let n=e.fontSizes.sm,r=Ja(e.iconSizes.md,e.fontSizes.sm),i=`${e.space.base}px`,a=t?B(`${e.space.base*2} + ${e.iconSizes.md}`):void 0;return F([`padding-`,`:`,`;line-height:`,`;font-size:`,`;`,`:not([hidden]) + &{margin-top:`,`;}`],e.rtl?`right`:`left`,a,r,n,Iu,i)},({theme:e,$validation:t})=>{let n;return n=t===`error`?`foreground.danger`:t===`success`?`foreground.success`:t===`warning`?`foreground.warning`:`foreground.subtle`,F([`color:`,`;`],U({theme:e,variable:n}))},zu,e=>e.theme.rtl?`right`:`left`,Iu,R),Hu=`forms.radio_label`,Uu=e=>{let t=e.theme.space.base*4,n=t+e.theme.space.base*2,r=e.theme.space.base*5;return F([`padding-`,`:`,`px;&[hidden]{padding-`,`:`,`px;height:`,`px;line-height:`,`px;}`],e.theme.rtl?`right`:`left`,n,e.theme.rtl?`right`:`left`,t,r,r)},Wu=I(Iu).attrs({"data-garden-id":Hu,"data-garden-version":`9.15.6`,$isRadio:!0}).withConfig({displayName:`StyledRadioLabel`,componentId:`sc-1aq2e5t-0`})([`display:inline-block;position:relative;cursor:pointer;`,`;`,`;`],e=>Uu(e),R),Gu=I(Wu).attrs({"data-garden-id":`forms.checkbox_label`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledCheckLabel`,componentId:`sc-x7nr1-0`})([``,`;`],R),Ku=I(Ru).attrs({"data-garden-id":`forms.radio_hint`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledRadioHint`,componentId:`sc-eo8twg-0`})([`padding-`,`:`,`;`,`;`],e=>e.theme.rtl?`right`:`left`,e=>B(`${e.theme.space.base} * 6px`),R),qu=I(Ku).attrs({"data-garden-id":`forms.checkbox_hint`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledCheckHint`,componentId:`sc-1kl8e8c-0`})([``,`;`],R),Ju=I.input.attrs({"data-garden-id":`forms.radio`,"data-garden-version":`9.15.6`,type:`radio`}).withConfig({displayName:`StyledRadioInput`,componentId:`sc-qsavpv-0`})([`position:absolute;opacity:0;margin:0;& ~ `,`::before{position:absolute;`,`:0;transition:border-color .25s ease-in-out,box-shadow .1s ease-in-out,background-color .25s ease-in-out,color .25s ease-in-out;border-radius:50%;background-repeat:no-repeat;background-position:center;content:'';}& ~ `,` > svg{position:absolute;}`,`;&:focus ~ `,`::before{outline:none;}& ~ `,`:active::before{transition:border-color 0.1s ease-in-out,background-color 0.1s ease-in-out,color 0.1s ease-in-out;}`,`;&:disabled ~ `,`{cursor:default;}`,`;`],Wu,e=>e.theme.rtl?`right`:`left`,Wu,({theme:e,$isCompact:t})=>{let n=`${e.space.base*5}px`,r=`${e.space.base*4}px`,i=B(`(${n} - ${r}) / 2`),a=e.iconSizes.sm,o=B(`(${r} - ${a}) / 2`),s=B(`${o} + ${i}`),c=`${e.space.base*(t?1:2)}px`;return F([`top:`,`;width:`,`;height:`,`;& ~ `,`::before{top:`,`;border:`,`;background-size:`,`;width:`,`;height:`,`;box-sizing:border-box;}& ~ `,` > svg{top:`,`;`,`:`,`;width:`,`;height:`,`;}&& ~ `,` ~ `,`{margin-top:`,`;}`],i,r,r,Wu,i,e.borders.sm,e.iconSizes.sm,r,r,Wu,s,e.rtl?`right`:`left`,o,a,a,Wu,Vu,c)},Wu,Wu,({theme:e})=>{let t=U({theme:e,variable:`border.emphasis`}),n=U({theme:e,variable:`background.default`}),r=U({theme:e,variable:`foreground.onEmphasis`}),i={theme:e,variable:`background.primaryEmphasis`},a={theme:e,variable:`border.primaryEmphasis`},o=U({...i,transparency:e.opacity[100]}),s=U(a),c=s,l=U({...i,transparency:e.opacity[200]}),u=c,d=U(i),f=c,p={dark:{offset:-100},light:{offset:100}},m={dark:{offset:-200},light:{offset:200}},h=U({...i,...p}),g=U({...a,...p}),_=U({...i,...m}),v=U({...a,...m}),y=U({theme:e,variable:`background.disabled`,transparency:e.opacity[300]});return F([`& ~ `,`::before{border-color:`,`;background-color:`,`;}& ~ `,` > svg{color:`,`;}& ~ `,`:hover::before{border-color:`,`;background-color:`,`;}`,` & ~ `,`:active::before{border-color:`,`;background-color:`,`;}&:checked ~ `,`::before{border-color:`,`;background-color:`,`;}&:enabled:checked ~ `,`:hover::before{border-color:`,`;background-color:`,`;}&:enabled:checked ~ `,`:active::before{border-color:`,`;background-color:`,`;}&:disabled ~ `,`::before{border-color:transparent;background-color:`,`;}`],Wu,t,n,Wu,r,Wu,s,o,eo({theme:e,styles:{borderColor:c},selector:`&:focus-visible ~ ${Wu}::before`}),Wu,u,l,Wu,f,d,Wu,g,h,Wu,v,_,Wu,y)},Wu,R),Yu=I(Ju).attrs({"data-garden-id":`forms.checkbox`,"data-garden-version":`9.15.6`,type:`checkbox`}).withConfig({displayName:`StyledCheckInput`,componentId:`sc-176jxxe-0`})([`& ~ `,`::before{border-radius:`,`;}`,`;`,`;`],Gu,e=>e.theme.borderRadii.md,({theme:e})=>{let t={theme:e,variable:`background.primaryEmphasis`},n={theme:e,variable:`border.primaryEmphasis`},r=U(t),i=U(n),a={dark:{offset:-100},light:{offset:100}},o={dark:{offset:-200},light:{offset:200}},s=U({...t,...a}),c=U({...n,...a}),l=U({...t,...o});return F([`&:indeterminate ~ `,`::before{border-color:`,`;background-color:`,`;}&:enabled:indeterminate ~ `,`:hover::before{border-color:`,`;background-color:`,`;}&:enabled:indeterminate ~ `,`:active::before{border-color:`,`;background-color:`,`;}&:disabled:indeterminate ~ `,`::before{border-color:transparent;background-color:`,`;}`],Gu,i,r,Gu,c,s,Gu,U({...n,...o}),l,Gu,U({theme:e,variable:`background.disabled`,transparency:e.opacity[300]}))},R),Xu=I(Vu).attrs({"data-garden-id":`forms.radio_message`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledRadioMessage`,componentId:`sc-1pmi0q8-0`})([`padding-`,`:`,`;`,`;`],e=>e.theme.rtl?`right`:`left`,e=>B(`${e.theme.space.base} * 6px`),R),Zu=I(Xu).attrs({"data-garden-id":`forms.checkbox_message`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledCheckMessage`,componentId:`sc-s4p6kd-0`})([``,`;`],R),Qu;function $u(){return $u=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},$u.apply(null,arguments)}var ed=I(function(e){return g.createElement(`svg`,$u({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),Qu||=g.createElement(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:2,d:`M3 6l2 2 4-4`}))}).attrs({"data-garden-id":`forms.check_svg`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledCheckSvg`,componentId:`sc-fvxetk-0`})([`transition:opacity 0.25s ease-in-out;opacity:0;pointer-events:none;`,`:checked ~ `,` > &{opacity:1;}`,`:indeterminate ~ `,` > &{opacity:0;}`,`;`],Yu,Gu,Yu,Gu,R),td;function nd(){return nd=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},nd.apply(null,arguments)}var rd=I(function(e){return g.createElement(`svg`,nd({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),td||=g.createElement(`path`,{stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:2,d:`M3 6h6`}))}).attrs({"data-garden-id":`forms.dash_svg`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledDashSvg`,componentId:`sc-z3vq71-0`})([`transition:opacity 0.25s ease-in-out;opacity:0;pointer-events:none;`,`:indeterminate ~ `,` > &{opacity:1;}`,`;`],Yu,Gu,R),id;function ad(){return ad=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ad.apply(null,arguments)}var od=I(function(e){return g.createElement(`svg`,ad({xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`},e),id||=g.createElement(`circle`,{cx:6,cy:6,r:2,fill:`currentColor`}))}).attrs({"data-garden-id":`forms.radio_svg`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledRadioSvg`,componentId:`sc-1r1qtr1-0`})([`transition:opacity 0.25s ease-in-out;opacity:0;`,`:checked ~ `,` > &{opacity:1;}`,`;`],Ju,Wu,R),sd=`forms.toggle_label`,cd=e=>{let t=e.theme.space.base*10,n=t+e.theme.space.base*2;return F([`padding-`,`:`,`px;&[hidden]{padding-`,`:`,`px;}`],e.theme.rtl?`right`:`left`,n,e.theme.rtl?`right`:`left`,t)},ld=I(Gu).attrs({"data-garden-id":sd,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledToggleLabel`,componentId:`sc-e0asdk-0`})([``,`;`,`;`],e=>cd(e),R),ud=I(Ru).attrs({"data-garden-id":`forms.toggle_hint`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledToggleHint`,componentId:`sc-nziggu-0`})([`padding-`,`:`,`;`,`;`],e=>e.theme.rtl?`right`:`left`,e=>B(`${e.theme.space.base} * 12px`),R),dd=I(Vu).attrs({"data-garden-id":`forms.toggle_message`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledToggleMessage`,componentId:`sc-13vuvl1-0`})([`padding-`,`:`,`;& `,`{`,`:`,`;}`,`;`],e=>e.theme.rtl?`right`:`left`,e=>B(`${e.theme.space.base} * 12px`),zu,e=>e.theme.rtl?`right`:`left`,e=>B(`${e.theme.space.base} * 10px - ${e.theme.iconSizes.md}`),R),fd;function pd(){return pd=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},pd.apply(null,arguments)}var md=I(function(e){return g.createElement(`svg`,pd({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),fd||=g.createElement(`circle`,{cx:8,cy:8,r:6,fill:`currentColor`}))}).attrs({"data-garden-id":`forms.toggle_svg`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledToggleSvg`,componentId:`sc-162xbyx-0`})([`transition:all 0.15s ease-in-out;`,`;`],R),hd=(0,g.createContext)(void 0),gd=()=>(0,g.useContext)(hd),_d=g.forwardRef((e,t)=>{let{hasHint:n,setHasHint:r,getHintProps:i}=Nu()||{},a=gd();(0,g.useEffect)(()=>(!n&&r&&r(!0),()=>{n&&r&&r(!1)}),[n,r]);let o;o=a===`checkbox`?qu:a===`radio`?Ku:a===`toggle`?ud:Ru;let s=e;return i&&(s=i(s)),g.createElement(o,Object.assign({ref:t},s))});_d.displayName=`Field.Hint`;var vd=[`success`,`warning`,`error`],yd,bd;function xd(){return xd=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},xd.apply(null,arguments)}var Sd=function(e){return g.createElement(`svg`,xd({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),yd||=g.createElement(`g`,{fill:`none`,stroke:`currentColor`},g.createElement(`circle`,{cx:7.5,cy:8.5,r:7}),g.createElement(`path`,{strokeLinecap:`round`,d:`M7.5 4.5V9`})),bd||=g.createElement(`circle`,{cx:7.5,cy:12,r:1,fill:`currentColor`}))},Cd,wd;function Td(){return Td=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Td.apply(null,arguments)}var Ed=function(e){return g.createElement(`svg`,Td({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),Cd||=g.createElement(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M.88 13.77L7.06 1.86c.19-.36.7-.36.89 0l6.18 11.91c.17.33-.07.73-.44.73H1.32c-.37 0-.61-.4-.44-.73zM7.5 6v3.5`}),wd||=g.createElement(`circle`,{cx:7.5,cy:12,r:1,fill:`currentColor`}))},Dd;function Od(){return Od=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Od.apply(null,arguments)}var kd=function(e){return g.createElement(`svg`,Od({xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`},e),Dd||=g.createElement(`g`,{fill:`none`,stroke:`currentColor`},g.createElement(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M4 9l2.5 2.5 5-5`}),g.createElement(`circle`,{cx:7.5,cy:8.5,r:7})))},Ad=({validation:e,children:t,...n})=>g.createElement(zu,Object.assign({"aria-hidden":!1,role:`img`},n),e?{error:g.createElement(Sd,null),success:g.createElement(kd,null),warning:g.createElement(Ed,null)}[e]:t);Ad.displayName=`Field.MessageIcon`,Ad.propTypes={validation:W.default.oneOf(vd)};var jd=g.forwardRef(({validation:e,validationLabel:t,children:n,...r},i)=>{let{hasMessage:a,setHasMessage:o,getMessageProps:s}=Nu()||{},c=gd();(0,g.useEffect)(()=>(!a&&o&&o(!0),()=>{a&&o&&o(!1)}),[a,o]);let l;l=c===`checkbox`?Zu:c===`radio`?Xu:c===`toggle`?dd:Vu;let u={$validation:e,$validationLabel:t,...r};s&&(u=s(u));let d=Qa(jd,u,`$validationLabel`,e,e!==void 0);return g.createElement(l,Object.assign({ref:i},u),!!e&&g.createElement(Ad,{validation:e,"aria-label":d}),n)});jd.displayName=`Field.Message`,jd.propTypes={validation:W.default.oneOf(vd),validationLabel:W.default.string};var Md=(0,g.createContext)(void 0),Nd=()=>(0,g.useContext)(Md),Pd=g.forwardRef(({children:e,isRegular:t,...n},r)=>{let i=Nu(),a=Nd(),o=gd(),s=a&&t===void 0?!0:t,c=n;if(i&&(c=i.getLabelProps(c),o===void 0)){let{setIsLabelActive:e,setIsLabelHovered:t}=i;c.onMouseUp=Tu(n.onMouseUp,()=>{e(!1)}),c.onMouseDown=Tu(n.onMouseDown,()=>{e(!0)}),c.onMouseEnter=Tu(n.onMouseEnter,()=>{t(!0)}),c.onMouseLeave=Tu(n.onMouseLeave,()=>{t(!1)})}return o===`radio`?g.createElement(Wu,Object.assign({ref:r},c,{$isRegular:s}),g.createElement(od,null),e):o===`checkbox`?(c.onClick=Tu(c.onClick,e=>{let t=navigator?.userAgent.toLowerCase().indexOf(`firefox`)>-1;if(i&&t&&e.target instanceof Element){let t=e.target.getAttribute(`for`);if(!t)return;let n=document.getElementById(t);n&&n.type===`checkbox`&&(e.shiftKey&&(n.click(),n.checked=!0),n.focus())}}),g.createElement(Gu,Object.assign({ref:r},c,{$isRegular:s}),g.createElement(ed,null),g.createElement(rd,null),e)):o===`toggle`?g.createElement(ld,Object.assign({ref:r},c,{$isRegular:s}),g.createElement(md,null),e):g.createElement(Iu,Object.assign({ref:r},c,{$isRegular:s}),e)});Pd.displayName=`Field.Label`,Pd.propTypes={isRegular:W.default.bool};var Fd=g.forwardRef((e,t)=>{let[n,r]=(0,g.useState)(!1),[i,a]=(0,g.useState)(!1),[o,s]=(0,g.useState)(!1),[c,l]=(0,g.useState)(!1),{getInputProps:u,getMessageProps:d,...f}=Au({idPrefix:e.id,hasHint:n,hasMessage:i}),p=(0,g.useMemo)(()=>({...f,getInputProps:u,getMessageProps:d,isLabelActive:o,setIsLabelActive:s,isLabelHovered:c,setIsLabelHovered:l,hasHint:n,setHasHint:r,hasMessage:i,setHasMessage:a}),[f,u,d,o,c,n,i]);return g.createElement(Mu.Provider,{value:p},g.createElement(Pu,Object.assign({},e,{ref:t})))});Fd.displayName=`Field`;var Id=Fd;Id.Hint=_d,Id.Label=Pd,Id.Message=jd;var Ld=g.forwardRef(({indeterminate:e,children:t,isCompact:n,...r},i)=>{let a=Nd(),o=Nu(),s=t=>{t&&(t.indeterminate=e)},c={$isCompact:a?a.isCompact:n,ref:e=>{[s,i].forEach(t=>{t&&(typeof t==`function`?t(e):t.current=e)})},...r};return o&&(c=o.getInputProps(c)),g.createElement(hd.Provider,{value:`checkbox`},g.createElement(Yu,c),t)});Ld.displayName=`Checkbox`,Ld.propTypes={isCompact:W.default.bool,indeterminate:W.default.bool};var Rd=g.forwardRef(({children:e,isCompact:t,...n},r)=>{let i=Nd(),a=Nu(),o={$isCompact:i?i.isCompact:t,ref:r,...n};return a&&(o=a.getInputProps(o)),g.createElement(hd.Provider,{value:`radio`},g.createElement(Ju,o),e)});Rd.displayName=`Radio`,Rd.propTypes={isCompact:W.default.bool};function zd(e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}var Bd=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`none`,stroke:`currentColor`,d:`M14.5 4.2V15c0 .28-.22.5-.5.5H2c-.28 0-.5-.22-.5-.5V1c0-.28.22-.5.5-.5h8.85c.13 0 .26.05.36.15l3.15 3.2c.09.1.14.22.14.35zm-4-3.7V4c0 .28.22.5.5.5h3.5`})]})),Vd=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{stroke:`currentColor`,strokeLinecap:`round`,d:`M3 13L13 3m0 10L3 3`})]})),Hd=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{stroke:`currentColor`,strokeLinecap:`round`,d:`M7.5 2.5v12m6-6h-12`})]})),Ud=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M7.5 1C3.36 1 0 4.36 0 8.5 0 12.64 3.36 16 7.5 16S15 12.64 15 8.5C15 4.36 11.64 1 7.5 1zm4.44 5.94l-5 5c-.12.12-.28.18-.44.18s-.32-.06-.44-.18l-2.5-2.5c-.24-.24-.24-.64 0-.88s.64-.24.88 0l2.06 2.06 4.56-4.56c.24-.24.64-.24.88 0 .25.24.25.64 0 .88z`})]})),Wd=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsxs)(`g`,{fill:`none`,stroke:`currentColor`,children:[(0,G.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M4 9l2.5 2.5 5-5`}),(0,G.jsx)(`circle`,{cx:7.5,cy:8.5,r:7})]})]})),Gd=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsxs)(`g`,{stroke:`currentColor`,children:[(0,G.jsx)(`circle`,{cx:7.5,cy:8.5,r:7,fill:`none`}),(0,G.jsx)(`path`,{strokeLinecap:`round`,d:`M7.5 12.5V8`})]}),(0,G.jsx)(`circle`,{cx:7.5,cy:5,r:1,fill:`currentColor`})]})),Kd=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`M1 9l4 4L15 3`})]})),qd=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABRCAYAAABxNOAUAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAABWZJREFUeAHtnF9MU3cUx7/FhREQOmMg2RILPiiJtDPTqcuorvjYCz4sAVPEbOwFCuyVfy/6AkqyvYnzyZjIIOobgT5a6sqWkcyQtSwZPoA1W0yZDyCSbC/unou30r+He1vaZjufhLS995L++Nzf79zf/Z3DtbxWgcr6+jpu3bqJYPAHzM8H8X/E4XCgu7sHHs+l2DYLCYpEImhpcePZswgEwGazYXrap71qgo4ft4ucBEhOIDCPffX1R65OTU1CiIdCTllZGfZFo8+vRqNRCMlYLBZYDhyofA0hLSUQMiKCGEQQgwhiEEEMIohBBDGIIAYRxCCCGEQQgwhiEEEMIohBBDGIIAYRxCCCGEQQgwhiEEEMIohBBDGIIAYRxGBYkNVqRX//kJrYD2JxMYS7dydx6JANxUZjo1NrG7WR2trV5UVVlRVGMZR6JjnT07NwOD5M2tfb241iKYJwuxVMTEwlbQ+FfkVLi4KNjXXsFkM9qKurJ6UcYnR0zNQZyjV0EkdHr6fcR233er0wgiFBiqIgU8OcTicKjdN5FjZbbdr9Hk8HjGBIkNX6HrO/OHpQLjEkKBJ5yuwvfJUa1wajlXSGBGUKwtSwYij+pCJUCsbpmJycgBEMCvoeY2PXkrbrRaDFwuXL7Sl70tjYqOErrakKMwqEdCmlmERni8RRTV+xQeW8VNpLzM7OmOrhUoLHILcaDCKIQQQxiCAGEcQgghhEEIMIYhBBDCKIQQQxiCAGEcQgghhEEIMIYhBBDO8gSyjNQglFypnRe1p6DYVC2tp1vv4Xn9LMbndzLG9HbQgGg9qTJLJtQ1ZLrrQuPT7+Xdp8GWUYSNReZTtIzMDAkLZGngpKUw0PD8Lnm4VZTAuiJxMsLoZ3dSw1lETlKndPi/EeT3taMYmcO9eIcDgEM5gWRFUTeop3LbqB8RsB9fUlqqsr8dn5ejQ1HU36nWxE6UOZcuupeqzfv4yA/3etDcca3kfbxY9RXVOp7aOefOGCAjOYEkRFAFRSotPjnVQbthl3DIlqvXgyraiOjnbtrOrxIzFlTHHE59tO1dAxNJQTc+5br/7GzExYTemE1Pf/JH3/N99+jvKKd7XPZnuRqSBNw0tnYWE1SQ6xtvYSN2/M4cG9X3DqdC2amx2xM0p/6KNH89qZzTRMvN4eLZ+lKM1x2zOJ2fn9CwtP4Xpzgig/ljdBO8/2qzQN1KGG+mbD2o/LdSSu6+8mhuyUQ0OZxMzNLacVk2uyvswbYW7uCZaWnsd1fYLix2/hP+OOPWb/IG54kpwrV2ZS9ta9JK+CCOpRJERp3k4J37n9kzZUEqFesrT0B/r6mrTPYVVsvuUQBZlJ68NydeWvlHJ0Av4nWFl5ob2nq1MhKClk2dzmLuLI1lZ+Yk0qKNaWFEPZXLFC048SeuqbkJqBgUHqQWfR3z+IQnD48EGU7y9Nu7+8olSd8O1HIaBacJqvaUF6cHAYIyPX8lYQXld3UHutUC/1nV98qs6LkiWQnM4vP0HNmzkT3T7kA4o7IyPXVSdD2ufYZd7r7UV7+yVtmYCbcdrtDpilte0jnD5TF/vsOn8Up87Uxq5WOtS7KnbMlezqvKit9QTuP3gMM1A8yVQeTFAH2V62eXuvZ9GfxGkWmtPQLQWHdgPZdhIN6h+aDVF1wnj/3mME1HkSR2+fK3arYZasJ4qZYgQNE0Wxq42sjw2VbKmpqULf1y71luUEK6o6B9+ZdQ8i7tz+UZ3wvV0b0sXQbHnnMNkLqEcFHi7DH1iOm2m7lQZ0ftWIbMmJIGLh51Wsrr5AeXkpmtS4stdiUuF/qK4HrW2iQR3O2Q5lnZwJ+q8iWQ0GEcTwL6NDD795kPyHAAAAAElFTkSuQmCC`,Jd=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAu9JREFUeAHt3L1SGlEYBuB3MYVNJF6ApMrYSLwACPb40+NPrcTen85Gg71GL0Ch12DPiD2TtXeyNBkKB7gBwrcMGU3Ubxc4B2Z4nxlHRnZkeT0ezp7vnHVabWhrNBo4P/+OcvkWd3dljKN4PI6tra/IZNb+/syRgDzPw/JyGtWqBwJisRiurm78735A8/NzDOcfEk6pdIeJ2dlPB4VCHvScdDmTk5OYqNV+H9RqNdD/HMeBMz39vgV6VQT0JgakYEAKBqRgQAoGpGBACgakYEAKBqRgQAoGpGBACgakYEAKBqRgQAoGpGBACgakYECKngOSwtrhYQ6ViovHxyYeHjycnJxhZiaGYUskku3KaNE/Jzm3Uqnc87n1VPaRE7i4yCMa/fDi89vbWxhWMXJnZx97e/svPud5v9ol9sVQVeTQAXVKsuVXw+lKpRK4v3dhkyw6OD09e/MYCSmVSqLZbCCI0P9i8hfSwhFHRznYtru7px4Ti31ENptFUKEDSiaTgY6Lxz/DJnk9efNBJBJfENQ7hBSmb5maigZuyv1qNOo4Pv4W+NigWJtXcBykYEAKBqRgQAoGpGBACgakYEAKBqRgQAoGpGBACgakYECK0PNBQVUq9/70rA2u62JhIQETjLUg1/0JW0xOyhkLyOaEfbF4DVOMzShGo9F2XaoKG0xuCDTWgmRDWqFwCdPkNUzuljQ6J/1076cJNvbaGv2YlzewsZHxW9Ogye9cX88Y32trfBwkH8ErK2k/rEGRcKTl2PggsDJQ7IZ0c/MD/ZI9/TbL2tbrYlI/X11d8xdAhCHB5HJH1m96MLTCoXTc6fQSFheXMDcX94cFT0nfIi2vcyeIW//xMIxUZVVCkq9B9lf9YulZwat5BQNSMCAFA1IwIAUDUkTCjmjHiax7jARdlDmONjezcOr1eksu/niLrufkUkgKDxEZ2l9fF0diC8Go6Ez0Ff3HTvc2gSKfv/RvFWh7hfyokP5Y1lDLQvPuYvk/gpIRXdqEbMsAAAAASUVORK5CYII=`,Yd=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAA25JREFUeAHtnL1SGlEUx89iZqJFJFamkVQZG4kPAPoAGiwyY4HRWvEBFK2sCFiYRoUXUCp1RoOFMylQqGKBgRcINhkqeALD/zLLDMvH8SLrruP5zTA4u37s/vZy9t5zjms81KE6tVqNUqlDyuVuKJ/P0WvE7/fT2to6hcPfmtsMCCqXyxQKzdH9fZkEIp/PR+fnl+pdCZqenhI5FiAnm83T0OTkp510+piEVhByhoeHaahS+bdTqVRIaMcwDDLGxt49kNAVDwk9EUEMIohBBDGIIAYRxCCCGEQQgwhiEEEMIohBBDGIIAYRxCCCGEQQgwhiEEEMIohBBDGIIAYRxCCCGEQQwxvqg0AgSH7/Z/J6vVQs/qHLywy5kbm5L6pjA2XkTOZnX/0H2pXVjY0tika3WraVy38pFJp3TQNEozsjU3//2LI9Ho/R7m6cdNAShL6Zg4Nkx33oK1pYmCc3UCgU2+SYLC+HtUa8VgwKh5e67gsGZ9RHz2lwHN3kADRI6aAlqNcfbuz3kdNwx8Cdg5WB3sXQqeY03DEgYOugJSidPuq6Dwfmht5G3FV7SUqlDkgHLUGJxHd1u7SCq4Lg5wZwLCsr4Y4jBRdQt5uurwYq3M2WlhqdoLhiyeSh63ocEYsQkDFfa8yDLqifVkPpMGOQpQaDCGIQQQwiiEEEMYggBhHEIIIYRBCDCGIQQQwiiOHFCkJFZWrKTxMT9mYxbRWEE9jfT6rXIE8EvzebzdH1dZ7u7ko9c+VPZWhk5O0O2cTV1S+VREdOJhJZJ/yD9VOzjig77e39oPHxD81thkF0enpCdmDbCEJy3Jogj0a3VUkGVxwfkceC70XyCz+LmpzX+75lv26eWQdbE2axWLxrmaVWq9ZraTk1opCVREbSzCUjGzg66m2WkoLBYJsUE+TJt7ejtkmyPaMIQZubW1oj5jFASCIRqyfhk2QntsYgcHv7m87OTpQgxKJBgFGzuPj1Waooz5qTNhPpaCrQLTKaj87Ay86YY8WxpD26LgKBGRVnMLqswiChWCyq+JTP36ivnUCqGgyy1GAQQQwiiEEEMYggBo8busLcCia2HqxzhM6srkbIqFarD7OzAXlElwVMXAuFEnkwi724yNiemXtJmG3EwDAfEwiOj4/UWqdUcmZa7zSIx1j+RCKRZnrlP/QrPsLmq+8TAAAAAElFTkSuQmCC`,Xd=``+new URL(`knowledge-web-crawler-CYJcVb8c.png`,import.meta.url).href,Zd=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4CAYAAAA5ZDbSAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAACtVJREFUeAHtnWtwVGcZx/97ctlNsrksucMm3Jo4JKVoHUWoFiodYCZ0nNEQREdAJUXbSockzPilSOCTVbGjH7wgU6kztrR2xgpU/EIDQ3WmKh2Q1CbSpqG2yTRAo4T0Qsn2PNtuZnezZ8/tfd/z7GZ/MzCb3Xc//ec55/9/93ne44voIEfWoiFHVpMTOMvJCZzl5ATOcvKRIVwYHcSJl0/jr8Nn0T96Ef9/9xpUUhYoxa11TWjR/+1YvgnhinpkAj7uLvrN62N48I/7cObiP8CJ7uV3o2f1diAwH5xhfYnu++8L+PpfetB//SK4Eb56EB/8cw2mLj8DzrAV+OhQH3Y//zAmblxHSXkJ/MWF4EJj8Q20114B3h3G1Ll2TI0cBldYCkyX5QMvPprwXllVGbhwpPXlhL+nBnuiYnOEpcDfObknWrnx+Iv9eiUXwWva664g7H8v8c0PxnGz/1vgCDuBjw49h5HJsZSflddWwKf54BXhwPvobngz5WeR8dMsL9WsBL52YxIHLzxp+LmmaSitDMIrNtaMzazeOKKXar2aOcFK4McHjhtWb4xgKIi8gjyohqq3q3Ek/SJd3KlLPwMn2AhMxupg/xHTdVTFc+pDUE13wxuW1k29/nNWhouNwAf/9aTltWS4VMamtZXjH8UiKzAzXCwE7nvjBRwbfs7Wd8hwqaJ30eu21kcN1/gpcICFwAfOPmr3Kyj0FyA4pwSySRmLLBAZ6AYHPBc4XSwygzY/ZMamdLHIjMjEOf1+7L3h8lTgqLG6YP3emwwZrrJqeTtcZKycVG+MqVf3ex6bPBWYjJXT6o1RKik2UfVaNlZGUGx6dR+8xDOBqXrtGisjZMSmvQsvQQRexybPBLYTi8wQHZvIWK2rFHdp9TI2eSIwGStR1RsjNHcOROHUWBnhZWzyRGA3xsqI/Pw83XCVwi27Gt0ZKyOm+r8NL1Au8O8Hj7s2VkbQPrWb2ETGqqP2KqRAzQEeGC6lApOxemLgGGThNja5jUVmRA2X4tikVGARscgMik1ODJeQWGSGB7FJmcAiY5EZTtp7frNETWMfVbFKw6VM4N1nfghVUGwqKg1YXk+xqLVkEqqIvKKuipUITLFocPw1qMROe4/oWGRGNDYpardVIrCMWGQGxSYr7T2yYpEZU/RrkwLDJV3gX194SrqxMsKsvcdSG44sKDYpaO+RKrDVNhxZUGwK1ZQbfm61DUcWKvappQoscr/ZKYHSopSxqaXkHfmxyAxq73mlFzKRJvDg20PKYpEZqWLToRYe806R0d9JjU3SBO458zC4QLEpvr3HaRuOLGTGJikCu2nDkUWsvcdNG44sZE5FCBfYbRuOLGJTEZuYVW8MWVMRwgU+NtTHrnpjNM1bhF23MD3UQNJUhFCBvY5FZuxYugm+lkPgiozYJFRgDrHIiDvnfQb3LLoLWmgVfBV3giUSpiKECexkOkElPbd/c/q11sq3ikW39wgT2Ml0giraFqxGfXHN9N++wAL4wjvBFZFTEUIE5hiLYpCwO5Z2zHg/b/FD+i8S6uab7CByKsK1wFxjUYzO1o0J1TuNLq628CFwRdRUhGuBVbThOIWEJWNlhNa4E77gbWCJoPYeVwKrbMNxQtentpmu8TUfAFcoNkWunYMbXAn80xd5G6vV4c+armMdm0A7XF1wg2OByVhRNOJKKmNlRDQ2cTVcLmOTY4F5G6uO1MbKAIpNWvh74Ep0KsKh4XIksJdtOGaQsJs/0Qa7aPN3sq1iN+09tgWOGquhk+AKxaLSAgdHO1BsavoxuOJ0KsK2wJkci8zQ5m5lvU/tJDbZEph7LPrVmr1wi2/RHnDFyVSELYFVTifYJXm/2SnR2FS3BVyx295jWWAvphOsEtTvuXZikRka531qm1MRlgXmHIs2N7cJqd4Y7GOTjakISwJzj0X33iquemNQbPJxfR6DjdhkKjD3NhyKRVLQL9G+pp+AK1bbe0wF5tyGc3t1q6tYZIZW8yXe7T0Du0yXpRWY03RCKvZ+7n7IhnNsilw+ahqb0grMaTohGVGxyIxobOLc3mMSmwwFzsQ2HFmwbu+h2JSmvSelwNzbcETHIlNon5pzbErT3pNS4CcGjmfdr0Vu0Rbv4Rub0kxFzBCYqvfx/8g7y8ot0mKRBVhPRQztTxmbZgjMORaRsZIZi8zg3t6TaioiQWAZh4SKRKWxMiLTpiISBOZsrL6q2lgZwH0qIvnQ02mBZR4S6hYS9mseGCsjOMem6D51XGyKCiz7kFC3GE4neEUGTUVEBc7mNhxZZMpUhMa9DecHy+XvNzuF+1QECa1xbl6nWPTpmlZwhf1UxMhj0E5nyXSCV7CeinjrGWiDb78GjtidTvAKzu09Ed1R519+q1p/WQ1OlPtLsaRoPc5duomMwHc/Gq/8EkUT74AXV+Cr33E+AmbUz6lGRdD9E1RUsmrkBL77b35txVpDlbrn8FqhIL8g48QlTtWvx0sVy8CJvMXNukcIWz/6XgXza+qQqfxh4TZwIq92LrQVTfKfwWuVcr1yqYIzlZdCn8SpunXgQuHnvwCtY0UIZcXin95pF03LQ3UZ0/1dGxxufgCTBd4XjVZXD//K1dDKdXE776qE18wJlmV09caYzA/i2XA7vCawdgM0/YoY3Yu+d10Q4UrvzBYJW10h/hGxXvFsQzvGArXwCqreki2dH72m/0oLS/DI1nnwiqosuDTHQ1X8iyXfh1cUb9k+/Xr69+CVzUGsaFZ/7ygJIiNjkRlkuLyITYUrV6Fo7T3Tfyd0dOzfLO4ZvFapL2tAtnK46QGoJnhf4rFLCQK31Feg84vqDFemxyIzhktv0e/HX4EqyFjl6fffeGZ0VXZtqFUSm6LGKsvuvamgzQ8VsYmMVfHHxirh/eQ3KDZ1t8n/8YGMVTZXbwwyXE8t2AbZkLFKrl4i5WRD55pqtDQUQRaZut/slD9Ljk1UvfHGKuEzoy/t2yhvTzjbYpEVZMamkvuM54QNBZYVm8hYzabqjSErNpGxCuhbkkaknQ9+ZEtYuOGaDcbKCBlVnMpYxZNWYPqtWOQ+dWXIPyuMlRFjRXW6q94KUZC4qYxVPKZndGxfUyWkiknYUBH/HivZ0D61iNhExoouz6brzBaIik2zJRaZISo2GcWiZCydk0WxyY3hmm2xyAyKTW4MV7pYNGMtLNK9wfnlNVyVuzQn46a9p7z3R5bXWhaYYtP6ZfarkGJRoNCPHIlQbPp71R2wC9138xc3W15v67TZ3o1zbRuu2RyLzHisyX57j1ksSsaWwHZjU1VZKGes0kCxyU57j5VYlIwtgQmKTVbae7KtDUcWVtt74ttw7GBbYIpN+zrM96ln436zEyg2Pb3kG6br4ttw7GBbYGL9svK0sclfWJiLRTboC7WljU1kqqzGomQcCUyki00NVd51FGYq6WJTmY1YlIxjgSk2pWrvyfY2HFlQbDq94O4Z7zsxVvE4Fpjo7ZibcKmeLW04svht44MJscl/xypHxioeVwITT3ctmq7k8uJgrnpdED8VEVi3AcHd7s+q9kV0IIAjf7uKP50NYPR/7MaNM4qavAkcajqJ4i9vhgiECRzjxPkbeH7wJs4P38TEe8hhgaC+k3vb/Dwsm69h/dICBAM+iEK4wMmMjk8hhzEkpkhBk5EucA5vcW2ycvAmJ3CWkxM4y8kJnOXkBM5ycgJnOR8CU/Cs82GyoEQAAAAASUVORK5CYII=`,Qd=``+new URL(`knowledge-confluence-ByASr8_Q.png`,import.meta.url).href,$d=``+new URL(`knowledge-sharepoint-Di9I62Xu.png`,import.meta.url).href,ef=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4CAYAAAA5ZDbSAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAACpRJREFUeAHtnctzVEUUxnsmDwgBJr6FKiWIVeJCk+hCF1oSF8qOsFJXCTt3hJ27DDt3hr9AsnNlhaUudCis8lEqCZQlWKKJWkoVWAyQTB6Th/11poc7N7dv973ddzLTnl9V0Mrjdk9//Tjd59zTuU0OS0Hp9hqb/rvK5isbbObuOiuvMVZe3WCEGwYLHayvK8feeLSTHXuMf/H/piGXROA5Lubkryts6s8qidlk+ns7uNgd7OzR3ezQnrzx3xkJDGGLPy+zqT9WGbHzjB7qNhZaK/C5G6useG2ZRmyLgel7gos8/uyu2N9TClyubrLxq0tsap5GbStzmgtc5EJD8CgiBYa4x75aYLPldUa0PgPcICu9vjdS5G2TOInbfszyXcyxSwtCuzDbBIYxReK2HxB5/MrStu83CAyD6tyNFUa0J9jlYBsbpL4GYys09OUCWcttDtbhmTf31bdQ9RGMqZnEbX+wDk/wba1EjGCM3sOf3WOEP8y9vV+MYjGCMXoJv/ioZksJgUv/rjHCL+QBVR5eoflFWnt9A2tx6dYaF/gWjV5fmb5ZZfmLt0lgX5njM3P+TjWVv59oA3C6lcc/hJ9gHTYPDSDaDhL4fwAJ7DkksOeQwJ5DAnsOCew5JLDnkMCeQwJ7DgnsOSSw55DAnkMCew4J7DkksOeQwJ7jTOC+7nyi1AJEc3CiCF5C/v2tfSKafvNkHys+38OI1sBaYOSLmHyhp+Hl44mju9jo092M2HmsBR55siv6+we6GLHzWAusyg3R151jxM5DVpHnkMCeQwJ7DgnsOSSw55DAnkMCew4J7DkksOekSyNuCZJnyozm8iRMZI2vbrIsMg4IT1dPrqFMlIX0UfhK8440PGf9/Gv23oaz/GIDtfq5fGbTBEZq+jHugBg52KU83pQgMcz5+VWrBOQQdfSpLnEmPtjXEVsmxMb1BNP/VNkF/hUHMq9/PNQj0uxLzl5bYcWfl1haBnj9LrzS2+ButX2mJMc+vWOVw+HL1/Y2fFgJRBq+tMBOcEHPcW9TGl9x2kzzuhzKNmXKBGNh0gqCDlN6rTfymcggazujZSawmP4WNyJ/lhQ8CymOdeme0FjTr+wRU50tmEGK15cbyhzs62SXh/cq/2bsh0qizohZZoY/T9X5Mauc/HaR2ZCZkYX1yYW48lkzw/vYiRgXJGYKNL4LccEY93OXeOc91GveRJMv9iQqf+K5XZlHwbSNFY3pdvrV3shAAgQdTPM1LM2UHIfsWFK0mfIai8srJuto0ikmntfftzCtsQdMaLtt0vmXG6dgGCjnX9rDsiIs2qnLS5GZ1SXoFLr6YLaBjRAH1nQXt9xktgarQONgfYPxIC/U4kubaBhY2qf4aNRNW1u5re/zxs8rDZRwmUiUjTLl1qi/ts3BjDDM6697hjQaAeqJOxLiQHlnrm43umAnYCmJm22wbRv84j5zQQd754MiswBbn37DdQrW6XvfL4mtyLWFDdHwy+ub9T0pBJi8scLmlriABfXWBt/fnc+x4493xnYuPPeDn5aFoSLFlaNPlom6oEze1WNvF0NnwN98e2dd3Pam+/1XH+6s/379GTWL+cnd6vZCnY5/vcjuOkpQ15QRjEqP8EZOchdE3PbBBFPLO0mZEOzw5/f4IcRWk33Ml4sxTXBhcKujays8f5DPTC6Tw2a+Bqe9xWVucZ3/3eLWaElIGnGDZarWWMwc40cerJ1nrixxwyv+c8FmwPoNo0o3EHCphuvMv5kLbFNpNPgo31smJY24wTKL19QJ0k8ceCASOsLJ7yqxnVBa4s0yqsJkKjBGkm2lL9aOLU3B79qOgnPcQFJth3CeHZzC0SFOfBN/GKHbvuFAw8WxZBSZCuzqqoDzCTqJq1GAXMsqwsaVuLPoajqBMAiw9cqKTAV2dVUARnHZwKpEY5UceaPi7mwc6tu+lmLUh+8s0iFthSxvu8lMYFTepcFgkpl+ruKuPLmNiqKgODHFvjdJBv1T3L7I+jqFTAV2iekIdlrmanSZ/TFbN+y5TeoKo6rUhGz71gKrPky/40N01+fMWTFQ6DCqK27zbgaZCexaEJPnDRbcNprqhE41U+CgZOpls3NxGGofvZD9a7bWAqs+LARx6QozOe/GrOHqpTf4flWdai5i3YRvN+nJG7xJp4/sYllircBMTDzTqUNuKg93oAkQZGC/m1GMcB8VUZ8ZYTxpOnSRn3ANFLKbrq0FjgspOX2k28mIOqs5BQqCBrMFU+3Jg2qBL4a2fziGHDmY7n3oJD7kNDhZg1VbA1R+4jm7BkfjJRkZWNtsp73Tz6hdlrB8g9Y1ZhfdMSTuZdb5kEXAQgbvVDvpNnFnt1hn0ubsgDO/eDR5B0HozBuPpgsX0kVaBI9NMdInNYYSjiHHr1TYiOY4Ewai7WCIwtofDHDYjpGjsjrxs1wul2jfh8hIREbs7lAYOjXjTvVzxFSF/bE6IG5chxLHij9uOT9Mfbvvfl8Rvl20UXltkx1/Qj2VR/mQbbH2B0tMohzwgRF5GLdu4zloZJ3VjOdgStONoKjoyLRlDn1xv25g4ZbtOONI5dvF1kgXi+UiXFbiTGBgUnkgzoxvrdXfZsBaLaMwTfaywfAZ05AhlIUyZVSHLBPGkcmhTDDuWTfSAQIcLvwd7bC4zN2HCMZX4dLx71RgkDRGKylhZ374zvosCMZIYenQzRq6IHiTaBUZd6Y6LjXFeavgLHamnM19iFGRGlsRI+kiP0yAuHg+QGcysZh1vl3pQ9ZZ1sHokbQ4FxiVHuYiJHWd6dhq6OhIDRlq47pjTf1R3QrhqbnzdOfM6ICwmE0QPuQr8R1hYL+9PJnMaxAZrrOxHyvWIwvPQuAApsi4NQkiY0qL27IlKRONP/bDYoOvNu4tRDm7JAHBCXH1nV+yXz2dbJNUoEGmb66xvs4ce6g7l8gBgUb+5K+q2GZcSBDhD+tz6s+qKDPOkFGV+eEvKyK0N8qKXYbWEeGy+DuEul6/n7wzo5yoLSY6zPuzFevwWedGVhw49Tn2SKdo+ChrGR9KWrsQyTbSAcYM3HJ4hXQoFEsVLBNW+UVeJjqjSZn4HCIeHAF1d7eC9GYtlwcYb3imOLrk1vfkbyutaUUnIbg9wRsOWYauAHh8gtE2c5Vsy2sFduQNf0mzGxgdqOw+MrWloRwdnkMCew4J7DkksOeQwJ5DAnsOCew5JLDnkMCeQwJ7DgnsOSSw55DAnkMCew4J7DkksOfk6RJJv8kXOklgX8FL7PnBQnNyRRDNp9DJR3D/HlqGfQXhuPm0b6YTrY8QGP+QoeUfiAnHS4Bifh59yizJCdE+yDxcuU0O4pMPf3aPEf4g73cSI1jeXUD4wWjg3gsxgvE/rl44JnaW8GVb9T0SRnEWWV6I5hK+bKthE4z8GjRVty94QzGcI6U+RUtESoRLC6muXCV2DuQUw1V84Xewtx1j4ReQDmmAjjDbBpW4IPKcUoqcdSZUwp7R2iWaquwJ26boMEimcvb6MlnXLQasZRhUurxkWoFB2ouaiWzAqEUGXpPcYEYCS6TQuE0l68skiEbklfVnnk1253AigYMgcQmSpZRqV96Q1e0OiAlfLnz1It3iga7U2QP/A/aEgcQRyfBPAAAAAElFTkSuQmCC`,tf=``+new URL(`email-provider-gmail-B4d2qYYi.png`,import.meta.url).href,nf=``+new URL(`email-provider-microsoft-qDrF0ERt.png`,import.meta.url).href,rf=``+new URL(`v4-completion-illustration-Dq3ZMQgq.png`,import.meta.url).href,af=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{preserveAspectRatio:`none`,overflow:`visible`,style:{display:`block`},width:12,height:12,viewBox:`0 0 12 12`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsxs)(`g`,{id:`AI - 24px icon`,children:[(0,G.jsx)(`path`,{id:`Union`,d:`M8.21962 0.248122C8.13526 -0.0827081 7.61474 -0.0827067 7.53038 0.248123L7.18877 1.58783C6.96318 2.47255 6.23684 3.183 5.27975 3.45511L3.99768 3.81961C3.66744 3.9135 3.66744 4.3365 3.99769 4.43039L5.27975 4.79489C6.23684 5.067 6.96318 5.77745 7.18877 6.66217L7.53038 8.00188C7.61474 8.33271 8.13526 8.33271 8.21962 8.00188L8.56123 6.66217C8.78682 5.77745 9.51316 5.067 10.4702 4.79489L11.7523 4.43039C12.0826 4.3365 12.0826 3.9135 11.7523 3.81961L10.4702 3.45511C9.51316 3.183 8.78682 2.47255 8.56123 1.58783L8.21962 0.248122Z`,fill:`#2F3130`}),(0,G.jsx)(`path`,{id:`Union_2`,d:`M3.18797 6.13534C3.14196 5.95489 2.85804 5.95489 2.81203 6.13534L2.62569 6.86609C2.50264 7.34866 2.10646 7.73618 1.58441 7.8846L0.8851 8.08342C0.704966 8.13464 0.704967 8.36536 0.885102 8.41658L1.58441 8.6154C2.10646 8.76382 2.50264 9.15134 2.62569 9.63391L2.81203 10.3647C2.85804 10.5451 3.14196 10.5451 3.18797 10.3647L3.37431 9.63391C3.49736 9.15134 3.89354 8.76382 4.41559 8.6154L5.1149 8.41658C5.29503 8.36536 5.29503 8.13464 5.1149 8.08342L4.41559 7.8846C3.89354 7.73618 3.49736 7.34866 3.37431 6.86609L3.18797 6.13534Z`,fill:`#2F3130`})]})]})),Y=Qn,X={purpleBg:`#eee7f3`,cardBorder:`#d8dcde`,subtleBorder:`#eae9e8`,headerBg:`#f7f7f7`,azureBg:`#d9ecfc`,greyIconBg:`#e9ebed`,titleFg:`#2f3941`,bodyFg:`#68737d`,primaryFg:`#406cc4`,emphasisFg:`#2f3130`,buttonBorder:`#999b97`,dangerFg:`#c63f46`,successBg:`#4b7d04`,accentEmphasis:`#8d59b1`,successGreen:`#038153`,statusFg:`#293239`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},of=L`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,sf=L`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,cf=L`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,lf=L`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
`,uf=I.div`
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
  animation: ${({$closing:e,$instant:t})=>e?F`
          ${sf} 0.24s ease-in both
        `:t?`none`:F`
            ${of} 0.24s ease-out both
          `};

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,df=I.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>e}px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${Y.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  transform-origin: center;
  /* Smoothly animate width changes (e.g. WelcomeAgentModal expanding to reveal
     the customize panel). Only width/max-width transition, so it never fights
     the transform/opacity pop-in/out animation below. */
  transition: width 0.44s cubic-bezier(0.16, 1, 0.3, 1),
    max-width 0.44s cubic-bezier(0.16, 1, 0.3, 1);
  animation: ${({$closing:e})=>e?F`
          ${lf} 0.24s cubic-bezier(0.4, 0, 1, 1) both
        `:F`
          ${cf} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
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
`,ff=I.button`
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
  color: ${Y.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`,pf=240;function mf({width:e,onClose:t,onComplete:n,children:r,labelledBy:i,instantOverlay:a=!1}){let[o,s]=(0,g.useState)(!1),c=e=>{let r=e===`complete`;s(e=>e||(window.setTimeout(()=>{t?.(),r&&n?.()},pf),!0))};return(0,g.useEffect)(()=>{let e=e=>{e.key===`Escape`&&c()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,du.createPortal)((0,G.jsx)(uf,{$closing:o,$instant:a,onMouseDown:c,children:(0,G.jsx)(df,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,$width:e,$closing:o,onMouseDown:e=>e.stopPropagation(),children:typeof r==`function`?r(c):r})}),document.body)}var hf=I.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${X.titleFg};
`,gf=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
`,_f=I.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: ${X.headerBg};
  border-bottom: 1px solid ${X.cardBorder};
`,vf=I.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({$size:e})=>e||32}px;
  height: ${({$size:e})=>e||32}px;
  border-radius: 8px;
  background: ${({$bg:e})=>e||X.azureBg};
  color: ${Y.grey[800]};

  svg {
    width: ${({$icon:e})=>e||16}px;
    height: ${({$icon:e})=>e||16}px;
  }
`,yf=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
`,bf=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: 1px solid ${({$borderColor:e})=>e||X.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${({$color:e})=>e||X.emphasisFg};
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
`,xf=I.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${X.primaryFg};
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
`,Sf=I.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 20px;
  background: ${Y.white};
  border-top: 1px solid ${X.subtleBorder};
`,Cf=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${X.emphasisFg};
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
`,wf=I.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,Tf=I.button`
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
`,Ef=I(Tf)`
  border: none;
  background: transparent;
  color: ${X.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Df=I(Tf)`
  border: none;
  background: ${X.emphasisFg};
  color: ${Y.white};

  &:hover {
    opacity: 0.9;
  }
`;I.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${X.purpleBg};
  overflow-y: auto;
`,I.div`
  display: flex;
  flex-direction: column;
  background: ${Y.white};
  border: 1px solid ${X.cardBorder};
  border-radius: 16px;
  min-height: ${({$minHeight:e})=>e?`${e}px`:`auto`};
  overflow: hidden;
`,I.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px;
  }
`;var Of=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Y.grey[900]};
`,kf=I.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Af=I.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid ${X.cardBorder};
  border-radius: 4px;
  background: ${Y.white};
`,jf=I.span`
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
`,Mf=I(Ud)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${X.successGreen};
`,Nf=I.button`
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
  color: ${Y.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,Pf=I.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${X.primaryFg};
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
`,Ff=[`heyricochet.com/policies/refund-policy`,`heyricochet.com/pages/shipping`,`heyricochet.com/pages/faq`];function If(){return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Of,{children:`Start URLs`}),Ff.map((e,t)=>(0,G.jsxs)(kf,{children:[(0,G.jsxs)(Af,{children:[(0,G.jsx)(jf,{children:e}),(0,G.jsx)(Mf,{"aria-label":`Valid`})]}),(0,G.jsx)(Nf,{type:`button`,"aria-label":`Remove URL`,children:(0,G.jsx)(Vd,{})})]},t)),(0,G.jsxs)(Pf,{type:`button`,children:[(0,G.jsx)(Hd,{}),`Add URL`]})]})}var Lf=I.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`,Rf=I.div`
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
`,zf=I.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${X.purpleBg};

  @media (max-width: 520px) {
    padding: 24px;
  }
`,Bf=I.span`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${X.accentEmphasis};
  color: ${Y.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
`,Vf=I.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Hf=I.button`
  display: flex;
  align-items: center;
  gap: ${({$compactGap:e})=>e?`8px`:`12px`};
  width: 100%;
  max-width: 370px;
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${X.primaryFg}`:`1px solid ${X.subtleBorder}`};
  border-radius: 8px;
  background: ${Y.white};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    box-shadow: 0 1px 3px rgba(10, 13, 14, 0.1);
  }
`,Uf=I.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
`,Wf=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.emphasisFg};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Gf=I.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Kf=I.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  ${({$published:e})=>e?`background: #038153;`:`background: transparent; border: 1.5px solid #949494;`}
`,qf=I.span`
  font-size: 12px;
  line-height: 16px;
  color: ${X.statusFg};
`,Jf=I.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  background: ${Y.white};
  border: 1px solid ${X.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,Yf=I.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,Xf=I.p`
  margin: 0 0 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$dark:e})=>e?X.titleFg:X.bodyFg};
`;I.div`
  height: 20px;
`;var Zf=I.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${X.headerBg};
  border-top: 1px solid ${X.subtleBorder};
`,Qf=I.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,$f=I.button`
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
`,ep=I($f)`
  border: 1px solid ${X.dangerFg};
  background: transparent;
  color: ${X.dangerFg};

  &:hover {
    background: rgba(198, 63, 70, 0.06);
  }
`,tp=I($f)`
  border: none;
  background: transparent;
  color: ${X.primaryFg};

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,np=I($f)`
  border: none;
  background: ${X.successBg};
  color: ${Y.white};

  &:hover {
    opacity: 0.9;
  }
`,rp=I.input`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  padding: 6px 10px;
  border: 1px solid ${X.inputFocusBorder};
  border-radius: 8px;
  background: ${Y.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.titleFg};

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,ip=I.textarea`
  width: 100%;
  min-height: 320px;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${X.inputFocusBorder};
  border-radius: 8px;
  background: ${Y.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
  resize: vertical;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,ap=L`
  from {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`,op=L`
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
`,sp=I.div`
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
  border: 1px solid ${X.cardBorder};
  border-radius: 16px;
  background: ${Y.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?F`
          ${op} 0.22s ease-in both
        `:F`
          ${ap} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,cp=I.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({$published:e})=>e?X.successBg:Y.grey[700]};

  svg {
    width: 20px;
    height: 20px;
  }
`,lp=I.p`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({$published:e})=>e?X.successBg:X.emphasisFg};
`,up=I.button`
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
  color: ${Y.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,dp=3200,fp=220;function pp({variant:e,onDismiss:t,removedLabel:n=`Article deleted`}){let[r,i]=(0,g.useState)(!1),a=e===`published`;return(0,g.useEffect)(()=>{let e=window.setTimeout(()=>i(!0),dp);return()=>window.clearTimeout(e)},[]),(0,g.useEffect)(()=>{if(!r)return;let e=window.setTimeout(t,fp);return()=>window.clearTimeout(e)},[r,t]),(0,G.jsxs)(sp,{$closing:r,role:`status`,"aria-live":`polite`,children:[(0,G.jsx)(cp,{$published:a,children:a?(0,G.jsx)(Wd,{}):(0,G.jsx)(Gd,{})}),(0,G.jsx)(lp,{$published:a,children:a?`Article published`:n}),(0,G.jsx)(up,{type:`button`,"aria-label":`Dismiss`,onClick:()=>i(!0),children:(0,G.jsx)(Vd,{})})]})}var mp=`Office location and availability

Hey Ricochet is based in Buda, Texas and offers in-person support during set office hours. You're welcome to stop by during the times below, or schedule a Friday appointment for a dedicated visit.

Office hours
• Tuesdays: 10:30 am – 12:30 pm
• Thursdays: 9:30 am – 12:30 pm
• Fridays: By appointment (please book in advance through the company's contact options)

Tips for visiting
• For Friday visits, schedule ahead using the available contact channels.
• If you're making a special trip, consider reaching out through the contact options first to confirm availability.
• For business or bulk inquiries, you can also use the wholesale option to connect with the team.`,hp=L`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,gp=L`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,_p=I.div`
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  animation: ${({$direction:e})=>e===`prev`?F`
          ${gp} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `:F`
          ${hp} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,vp=I.div`
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  padding: 40px;
  font-size: 14px;
  line-height: 20px;
  color: ${X.bodyFg};
  text-align: center;
`,yp=[{id:`a1`,title:`When can I visit in person?`,body:mp,published:!1},{id:`a2`,title:`What are your shipping options?`,body:`Shipping methods and delivery times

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
• Email: within one business day`,published:!0}],bp={id:`crawler-1`,type:`crawler`,title:`AI agent crawler`,published:!1};function xp(e,t){let n=yp.map(e=>({...e,type:`article`}));return e?[t===`knowledge`?{...bp,published:!0}:{...bp},...n]:n}function Sp(e,t){return t===`knowledge`?`a1`:e?bp.id:`a1`}function Cp(e,t){return e.type===`crawler`&&t===`knowledge`?`Crawl completed`:e.published?`Published`:`Draft`}function wp(e,t){return e.type===`crawler`&&t===`knowledge`||e.published}function Tp({onClose:e,onResolved:t,includeCrawlerFirst:n=!1,variant:r=`articles`}){let i=(0,g.useRef)(xp(n,r)),[a,o]=(0,g.useState)(i.current),[s,c]=(0,g.useState)(Sp(n,r)),[l,u]=(0,g.useState)(`next`),[d,f]=(0,g.useState)(null),[p,m]=(0,g.useState)(!1),h=(0,g.useCallback)(()=>f(null),[]),_=(0,g.useRef)(!1),v=(0,g.useRef)(null),y=(0,g.useRef)(null);(0,g.useEffect)(()=>{if(_.current||!(a.length===0||a.every(e=>e.published)))return;_.current=!0,v.current={published:a.filter(e=>e.published).length,deleted:i.current.length-a.length};let e=window.setTimeout(()=>y.current?.(`complete`),900);return()=>window.clearTimeout(e)},[a]);let b=a.findIndex(e=>e.id===s),x=a[b]||a[0],S=e=>{let t=a.findIndex(t=>t.id===e);t===-1||e===s||(u(t>b?`next`:`prev`),m(!1),c(e))},C=e=>o(t=>t.map(t=>t.id===s?{...t,...e}:t)),w=()=>{o(e=>e.map(e=>e.id===s?{...e,published:!0}:e)),f(`published`);let e=[...a.slice(b+1),...a.slice(0,b)].find(e=>e.id!==s&&!e.published);if(e){let t=a.findIndex(t=>t.id===e.id);u(t>b?`next`:`prev`),m(!1),c(e.id)}},T=()=>{if(x?.type===`crawler`)return;f(`deleted`),m(!1);let e=a[b+1]||a[b-1]||null;u(a[b+1]?`next`:`prev`),o(e=>e.filter(e=>e.id!==s)),e&&c(e.id)},E=r===`knowledge`,D=E?Bd:hu,O=e=>(0,G.jsxs)(Hf,{type:`button`,$selected:e.id===s,$compactGap:E,onClick:()=>S(e.id),children:[(0,G.jsx)(vf,{$bg:e.type===`crawler`?X.azureBg:X.greyIconBg,children:e.type===`crawler`?(0,G.jsx)(mu,{}):(0,G.jsx)(D,{})}),(0,G.jsxs)(Uf,{children:[(0,G.jsx)(Wf,{children:e.title}),(0,G.jsxs)(Gf,{children:[(0,G.jsx)(Kf,{$published:wp(e,r)}),(0,G.jsx)(qf,{children:Cp(e,r)})]})]})]},e.id);return(0,G.jsx)(mf,{width:1024,onClose:e,onComplete:()=>t?.(v.current),labelledBy:`review-articles-title`,children:e=>(y.current=e,(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(ff,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,G.jsx)(Vd,{})}),(0,G.jsxs)(Lf,{children:[(0,G.jsxs)(Rf,{children:[(0,G.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,G.jsx)(hf,{id:`review-articles-title`,children:E?`Review knowledge`:`Review articles`}),(0,G.jsx)(gf,{children:E?`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`:`We used AI and info from your website to get you started with articles.`})]}),(0,G.jsx)(Vf,{children:a.map(O)})]}),(0,G.jsxs)(zf,{children:[(0,G.jsx)(Bf,{children:x?.type===`crawler`?`Crawler content`:`Article content`}),(0,G.jsxs)(Jf,{children:[x?(0,G.jsx)(_p,{$direction:l,children:x.type===`crawler`?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(_f,{children:[(0,G.jsx)(vf,{$bg:X.azureBg,$size:40,$icon:16,children:(0,G.jsx)(mu,{})}),(0,G.jsx)(yf,{children:x.title})]}),(0,G.jsx)(Yf,{children:(0,G.jsx)(If,{})}),(0,G.jsx)(Zf,{children:(0,G.jsx)(Qf,{style:{marginLeft:`auto`},children:(0,G.jsx)(np,{type:`button`,onClick:w,children:`Done`})})})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(_f,{children:[(0,G.jsx)(vf,{$bg:X.azureBg,$size:40,$icon:16,children:(0,G.jsx)(D,{})}),!E&&p?(0,G.jsx)(rp,{"aria-label":`Article title`,value:x.title,onChange:e=>C({title:e.target.value})}):(0,G.jsx)(yf,{children:x.title})]}),(0,G.jsx)(Yf,{children:!E&&p?(0,G.jsx)(ip,{"aria-label":`Article body`,value:x.body,onChange:e=>C({body:e.target.value})}):(0,G.jsx)(Xf,{style:{whiteSpace:`pre-wrap`},children:x.body})}),(0,G.jsxs)(Zf,{children:[(0,G.jsx)(ep,{type:`button`,onClick:T,children:E?`Archive`:`Delete`}),(0,G.jsxs)(Qf,{children:[!E&&(0,G.jsx)(tp,{type:`button`,onClick:()=>m(e=>!e),children:p?`Done`:`Edit`}),(0,G.jsx)(np,{type:`button`,onClick:w,children:`Publish`})]})]})]})},s):(0,G.jsx)(vp,{children:`All articles reviewed.`}),d&&(0,G.jsx)(pp,{variant:d,removedLabel:E?`Article archived`:`Article deleted`,onDismiss:h},`${d}-${s}`)]})]})]}),(0,G.jsx)(Sf,{children:E?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Cf,{type:`button`,onClick:e,children:`Close`}),(0,G.jsxs)(wf,{children:[(0,G.jsxs)(xf,{href:`#`,onClick:e=>e.preventDefault(),children:[`Edit in Knowledge admin`,(0,G.jsx)(_u,{})]}),(0,G.jsx)(bf,{type:`button`,onClick:e,children:`Test your AI agent again`})]})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(xf,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage in Knowledge admin`,(0,G.jsx)(_u,{})]}),(0,G.jsx)(bf,{type:`button`,onClick:e,children:`Close`})]})})]}))})}var Ep=I.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${X.blueBg};
  border-bottom: 1px solid ${X.cardBorder};

  @media (max-width: 520px) {
    padding: 20px;
  }
`,Dp=I.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${X.blueBg};
  min-height: 380px;
  overflow-y: auto;

  @media (max-width: 520px) {
    padding: 20px;
    min-height: 280px;
  }
`,Op=L`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,kp=L`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ap=40,jp=320,Mp=90,Np=I.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${Op} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${Ap}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Pp=I.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${X.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${Y.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,Fp=I.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,Ip=I.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${X.agentLabelFg};
`,Lp=I.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${Y.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.agentBubbleFg};
`,Rp=I.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,zp=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${X.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${X.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  animation: ${kp} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>jp+e*Mp}ms;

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
`,Bp=I.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Vp=I.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  padding: 12px 24px;
  border: 2px solid ${X.inputFocusBorder};
  border-radius: 30px;
  background: ${Y.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.inputPlaceholderFg};
`,Hp=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 14px 20px;
  border: none;
  border-radius: 99px;
  background: ${X.emphasisFg};
  color: ${Y.white};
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
`,Up=[`Do you accept used returns?`,`How do I start an exchange?`];function Wp({onClose:e}){return(0,G.jsx)(mf,{width:544,onClose:e,labelledBy:`ask-agent-title`,children:e=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(ff,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,G.jsx)(Vd,{})}),(0,G.jsxs)(Ep,{children:[(0,G.jsx)(hf,{id:`ask-agent-title`,children:`Ask your AI agent questions`}),(0,G.jsx)(gf,{children:`The more knowledge, the more it can answer.`})]}),(0,G.jsxs)(Dp,{children:[(0,G.jsxs)(Np,{children:[(0,G.jsx)(Pp,{"aria-hidden":`true`}),(0,G.jsxs)(Fp,{children:[(0,G.jsx)(Ip,{children:`AI agent`}),(0,G.jsx)(Lp,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,G.jsx)(Rp,{children:Up.map((e,t)=>(0,G.jsx)(zp,{type:`button`,$index:t,children:e},e))}),(0,G.jsxs)(Bp,{children:[(0,G.jsx)(Vp,{children:`Ask AI agent a question`}),(0,G.jsx)(Hp,{type:`button`,children:`Send`})]})]}),(0,G.jsxs)(Sf,{children:[(0,G.jsxs)(xf,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agent`,(0,G.jsx)(_u,{})]}),(0,G.jsx)(bf,{type:`button`,onClick:e,children:`Done`})]})]})})}var Gp=I.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 40px 0;
`,Kp=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,qp=I.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 32px;
`,Jp=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
`,Yp=I.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 20px;
  background: ${Y.grey[100]};
  border-radius: 4px;
`,Xp=I.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,Zp=I.div`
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
`,Qp=I.div`
  padding-left: 28px;
`;function $p({onClose:e}){let[t,n]=(0,g.useState)(`gmail`),[r,i]=(0,g.useState)(!0);return(0,G.jsx)(mf,{width:640,onClose:e,labelledBy:`connect-email-title`,children:e=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(ff,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,G.jsx)(Vd,{})}),(0,G.jsxs)(Gp,{children:[(0,G.jsxs)(Kp,{children:[(0,G.jsx)(hf,{id:`connect-email-title`,children:`Connect your support email to see what Zendesk is really like`}),(0,G.jsx)(gf,{children:`This won’t disrupt your existing systems or workflows. And if you decide Zendesk isn’t for you, your data will be securely deleted.`})]}),(0,G.jsxs)(qp,{children:[(0,G.jsx)(Jp,{children:`Choose your support email provider`}),(0,G.jsxs)(Yp,{children:[(0,G.jsxs)(Xp,{children:[(0,G.jsx)(Id,{children:(0,G.jsx)(Rd,{name:`email-provider`,checked:t===`gmail`,onChange:()=>n(`gmail`),children:(0,G.jsx)(Pd,{children:`Gmail`})})}),t===`gmail`&&(0,G.jsx)(Qp,{children:(0,G.jsx)(Id,{children:(0,G.jsx)(Ld,{checked:r,onChange:e=>i(e.target.checked),children:(0,G.jsx)(Pd,{children:`Create tickets from last 50 emails`})})})})]}),(0,G.jsx)(Zp,{children:(0,G.jsx)(`img`,{src:tf,alt:``})})]}),(0,G.jsxs)(Yp,{children:[(0,G.jsx)(Xp,{children:(0,G.jsx)(Id,{children:(0,G.jsx)(Rd,{name:`email-provider`,checked:t===`exchange`,onChange:()=>n(`exchange`),children:(0,G.jsx)(Pd,{children:`Microsoft Exchange`})})})}),(0,G.jsx)(Zp,{children:(0,G.jsx)(`img`,{src:nf,alt:``})})]}),(0,G.jsx)(Yp,{children:(0,G.jsx)(Xp,{children:(0,G.jsx)(Id,{children:(0,G.jsxs)(Rd,{name:`email-provider`,checked:t===`other`,onChange:()=>n(`other`),children:[(0,G.jsx)(Pd,{children:`Another email`}),(0,G.jsx)(_d,{children:`Other email providers connect in a different way. You’ll see those steps later.`})]})})})})]})]}),(0,G.jsxs)(Sf,{children:[(0,G.jsx)(Ef,{type:`button`,onClick:e,children:`Close`}),(0,G.jsx)(Df,{type:`button`,onClick:e,children:`Next`})]})]})})}var em=I.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
`,tm=I.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 166px;
  gap: 28px 16px;
  align-items: start;
  width: 100%;
  max-width: 516px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,nm=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,rm=I.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,im=I.input`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${Y.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.titleFg};

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,am=I.select`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 28px 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${Y.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%2368737d' d='M4.5 6.5 8 10l3.5-3.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,om=I.button`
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
`,sm=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
`;function cm({onClose:e}){return(0,G.jsx)(mf,{width:640,onClose:e,labelledBy:`invite-team-title`,children:e=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(ff,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,G.jsx)(Vd,{})}),(0,G.jsxs)(em,{children:[(0,G.jsxs)(Kp,{children:[(0,G.jsx)(hf,{id:`invite-team-title`,children:`Invite people to join the AI experience`}),(0,G.jsx)(gf,{children:`Your team works hand-in-hand with AI to deliver fast, accurate, and personal service to customers. Invite them now.`})]}),(0,G.jsxs)(tm,{children:[(0,G.jsxs)(nm,{children:[(0,G.jsx)(sm,{children:`Send an email invite`}),(0,G.jsx)(im,{type:`email`,"aria-label":`Send an email invite`})]}),(0,G.jsxs)(nm,{children:[(0,G.jsxs)(rm,{children:[(0,G.jsx)(sm,{children:`Give them a role`}),(0,G.jsx)(Gd,{"aria-hidden":`true`,width:16,height:16})]}),(0,G.jsxs)(am,{defaultValue:`admin`,"aria-label":`Give them a role`,children:[(0,G.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,G.jsx)(`option`,{value:`agent`,children:`Agent`})]})]}),(0,G.jsx)(om,{type:`button`,children:`+ Add`})]})]}),(0,G.jsxs)(Sf,{children:[(0,G.jsx)(Ef,{type:`button`,onClick:e,children:`Close`}),(0,G.jsx)(Df,{type:`button`,onClick:e,children:`Invite`})]})]})})}var lm={primary:`#191919`,desc:`#797979`},um=I.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 520px) {
    gap: 24px;
    padding: 24px;
  }
`,dm=I.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 32px;
`,fm=I.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${X.titleFg};
`,pm=I.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 24px;
  width: 100%;
`,mm=I.button`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 220px;
  min-width: 220px;
  max-width: 264px;
  padding: 20px;
  border: 1px solid ${X.cardBorder};
  border-radius: 8px;
  background: ${Y.white};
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
`,hm=I.div`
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
    color: ${X.titleFg};
  }
`,gm=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,_m=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${lm.primary};
`,vm=I.p`
  margin: 0;
  height: 32px;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${lm.desc};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,ym=I.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  flex-shrink: 0;
  padding: 10px 40px;
  min-height: 61px;
  box-sizing: border-box;
  background: ${Y.white};
  border-top: 1px solid #e8eaec;

  @media (max-width: 520px) {
    padding: 10px 20px;
  }
`,bm=I.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,xm=I.button`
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
`,Sm=I(xm)`
  border: none;
  background: transparent;
  color: ${X.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Cm=I(xm)`
  border: none;
  background: ${X.emphasisFg};
  color: ${Y.white};

  &:hover {
    opacity: 0.9;
  }
`,wm=[{id:`help-center`,title:`Help center article`,desc:`Search forms, contacts, files, folders, images, videos, audios`,icon:`file`},{id:`web-crawler`,title:`Web crawler`,desc:`Search content from websites.`,img:Xd},{id:`google-drive`,title:`Google Drive`,desc:`Search forms, contacts, files, folders, images, videos, audios`,img:Zd},{id:`confluence`,title:`Confluence`,desc:`Search pages, spaces, blogs`,img:Qd},{id:`sharepoint`,title:`Sharepoint`,desc:`Search sites, pages, files, libraries`,img:$d},{id:`box`,title:`Box`,desc:`Search notes, files, folders, images, videos, audios`,img:ef}];function Tm({onClose:e}){return(0,G.jsx)(mf,{width:934,onClose:e,labelledBy:`add-knowledge-title`,children:e=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(ff,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,G.jsx)(Vd,{})}),(0,G.jsxs)(um,{children:[(0,G.jsxs)(dm,{children:[(0,G.jsx)(fm,{id:`add-knowledge-title`,children:`Add knowledge`}),(0,G.jsx)(gf,{children:`The more knowledge, the smarter your AI agent and team.`})]}),(0,G.jsx)(pm,{children:wm.map(e=>(0,G.jsxs)(mm,{type:`button`,children:[(0,G.jsx)(hm,{children:e.icon===`file`?(0,G.jsx)(hu,{"aria-hidden":`true`}):(0,G.jsx)(`img`,{src:e.img,alt:``})}),(0,G.jsxs)(gm,{children:[(0,G.jsx)(_m,{children:e.title}),(0,G.jsx)(vm,{children:e.desc})]})]},e.id))})]}),(0,G.jsxs)(ym,{children:[(0,G.jsx)(Sm,{type:`button`,onClick:e,children:`Cancel`}),(0,G.jsxs)(bm,{children:[(0,G.jsxs)(xf,{href:`#`,onClick:e=>e.preventDefault(),children:[`See all knowledge options`,(0,G.jsx)(_u,{})]}),(0,G.jsx)(Cm,{type:`button`,onClick:e,children:`Next`})]})]})]})})}var Em=544,Dm=433,Om=433,km=866,Am=`cubic-bezier(0.16, 1, 0.3, 1)`,jm=1e3,Mm=620,Nm=L`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Pm=I.div`
  width: 100%;
  animation: ${Nm} 0.32s ${Am} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Fm=I.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  /* The customize panel (473) + chat (544) can't fit a capped dialog below
     ~1065px, so stack the panel above the chat as a single column. */
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,Im=I.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$open:e})=>e?Dm:0}px;
  opacity: ${({$open:e})=>+!!e};
  transform: translateX(${({$open:e})=>e?`0`:`-8px`});
  background: ${Y.white};
  border-right: 1px solid ${X.subtleBorder};
  transition: width 0.44s ${Am}, opacity 0.32s ${Am},
    transform 0.44s ${Am};

  /* Stacked layout: the panel spans full width above the chat and simply
     shows/hides (the width animation is a desktop side-by-side affordance). */
  @media (max-width: 1024px) {
    width: 100%;
    transform: none;
    border-right: none;
    border-bottom: ${({$open:e})=>e?`1px solid ${X.subtleBorder}`:`none`};
    display: ${({$open:e})=>e?`flex`:`none`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,Lm=I.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 40px;
  min-height: 0;
  width: ${Dm}px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 1024px) {
    width: 100%;
    overflow-y: visible;
  }

  @media (max-width: 480px) {
    padding: 20px 24px;
  }
`,Rm=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,zm=I.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Bm=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
`,Vm=I.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Hm=I.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-top: 1px solid ${X.subtleBorder};
  background: ${Y.white};
`,Um=I.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e||8}px;
`,Wm=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
`,Gm=I.div`
  display: flex;
  align-items: center;
  width: 304px;
  max-width: 100%;
  padding: 10px 12px;
  border: 1px solid #b7b7b3;
  border-radius: 8px;
  background: ${Y.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
`,Km=I.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,qm=I.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: 16px 20px;
  border: 1px solid ${X.subtleBorder};
  border-radius: 12px;
  background: ${Y.white};
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.04);
`,Jm=I.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
`,Ym=I.img`
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 24px;
  height: auto;
`,Xm=I.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
`,Zm=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.titleFg};
`,Qm=I.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${X.titleFg};
`,$m=I.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  background: ${X.emphasisFg};
  color: ${Y.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;

  svg {
    width: 16px;
    height: 16px;
  }
`,eh=I.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid ${X.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${X.emphasisFg};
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
`,th=I(Ep)`
  gap: 4px;
`,nh=L`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,rh=L`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ih=I(Np)`
  animation: ${nh} 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${Ap}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ah=I.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${rh} 0.4s ${Am} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,oh=I.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  width: ${({$expanded:e})=>e?Om:Em}px;
  transition: width 0.44s ${Am};

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,sh=I.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  background: ${X.blueBg};
  min-height: 560px;
`,ch=I.div`
  padding: 40px 24px 0;
`,lh=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: #4c67d3;
  color: ${Y.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  box-shadow: 0 4px 4px rgba(10, 13, 14, 0.16);
`,uh=I.div`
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
`,dh=I(Dp)`
  padding: 32px 72px;
  min-height: ${({$compact:e})=>e?200:380}px;
  transition: min-height 0.44s ${Am};

  @media (max-width: 520px) {
    min-height: ${({$compact:e})=>e?160:280}px;
    padding: 20px 60px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,fh=I(gf)`
  opacity: ${({$visible:e})=>+!!e};
  transform: translateY(${({$visible:e})=>e?`0`:`6px`});
  transition: opacity 0.32s ${Am}, transform 0.32s ${Am};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,ph=I.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 0.36s ${Am};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,mh=I.div`
  overflow: hidden;
  min-height: 0;
`,hh=I.div`
  flex: 1 1 auto;
  min-height: 12px;
`,gh=I.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 8px;
`,_h=I(zp)`
  animation-delay: ${({$index:e})=>e*Mp}ms;
`,vh=200,yh=600,bh=[{id:`professional`,title:`Professional`,sub:`Polite and direct`,img:qd},{id:`enthusiastic`,title:`Enthusiastic`,sub:`Upbeat and friendly`,img:Jd},{id:`informal`,title:`Informal`,sub:`Casual and friendly`,img:Yd}];function xh({onClose:e,onComplete:t,cardRef:n,doneCard:r,doneWidth:i}){let[a,o]=(0,g.useState)(!1),[s,c]=(0,g.useState)(`professional`),[l,u]=(0,g.useState)(!1),[d,f]=(0,g.useState)(!1),[p,m]=(0,g.useState)(!1),h=(0,g.useRef)(0);return(0,g.useEffect)(()=>()=>window.clearTimeout(h.current),[]),(0,g.useEffect)(()=>{if(p)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){u(!0),f(!0);return}u(!1),f(!1);let e=[window.setTimeout(()=>u(!0),vh),window.setTimeout(()=>f(!0),yh)];return()=>e.forEach(e=>window.clearTimeout(e))},[p]),(0,G.jsx)(mf,{width:p?i??jm:a?km:Em,onClose:e,labelledBy:a?`welcome-agent-customize-title`:`welcome-agent-title`,children:e=>{let i=()=>{m(e=>e||(h.current=window.setTimeout(()=>t?.(),Mm),!0))};return p?(0,G.jsx)(Pm,{ref:n,children:r?(0,G.jsx)(r,{}):(0,G.jsx)(d_,{})}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(ff,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,G.jsx)(Vd,{})}),(0,G.jsxs)(Fm,{children:[(0,G.jsxs)(Im,{$open:a,"aria-hidden":!a,children:[(0,G.jsxs)(Lm,{children:[(0,G.jsxs)(Rm,{children:[(0,G.jsx)(hf,{id:`welcome-agent-customize-title`,children:`Start with AI taking the easy questions`}),(0,G.jsx)(gf,{children:`We gave it starting info from your website. Ask it a question! You can edit anytime.`})]}),(0,G.jsxs)(zm,{children:[(0,G.jsx)(Bm,{children:`Customize tone and voice`}),(0,G.jsxs)(Vm,{children:[(0,G.jsxs)(Um,{children:[(0,G.jsx)(Wm,{children:`AI agent name`}),(0,G.jsx)(Gm,{children:`AI agent`})]}),(0,G.jsxs)(Um,{$gap:12,children:[(0,G.jsx)(Wm,{children:`Conversation style`}),(0,G.jsx)(Km,{children:bh.map(e=>(0,G.jsxs)(qm,{children:[(0,G.jsx)(Jm,{"aria-hidden":`true`,children:(0,G.jsx)(Ym,{src:e.img,alt:``})}),(0,G.jsxs)(Xm,{children:[(0,G.jsx)(Zm,{children:e.title}),e.sub&&(0,G.jsx)(Qm,{children:e.sub})]}),s===e.id?(0,G.jsxs)($m,{children:[(0,G.jsx)(Kd,{"aria-hidden":`true`}),`Selected`]}):(0,G.jsx)(eh,{type:`button`,onClick:()=>c(e.id),children:`Select`})]},e.id))})]})]})]})]}),(0,G.jsx)(Hm,{children:(0,G.jsx)(bf,{type:`button`,onClick:i,children:`I’m done for now`})})]}),(0,G.jsx)(oh,{$expanded:a,children:a?(0,G.jsxs)(sh,{children:[(0,G.jsx)(ch,{children:(0,G.jsx)(lh,{children:`Ask your AI agent questions`})}),(0,G.jsxs)(uh,{children:[(0,G.jsxs)(ih,{children:[(0,G.jsx)(Pp,{"aria-hidden":`true`}),(0,G.jsxs)(Fp,{children:[(0,G.jsx)(Ip,{children:`AI agent`}),(0,G.jsx)(Lp,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,G.jsx)(hh,{"aria-hidden":`true`}),(0,G.jsx)(ph,{$open:d,children:(0,G.jsx)(mh,{children:(0,G.jsxs)(ah,{children:[(0,G.jsx)(gh,{children:Up.map((e,t)=>(0,G.jsx)(_h,{type:`button`,$index:t,children:e},e))}),(0,G.jsxs)(Bp,{children:[(0,G.jsx)(Vp,{children:`Ask AI agent a question`}),(0,G.jsx)(Hp,{type:`button`,children:`Send`})]})]})})})]})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(th,{children:[(0,G.jsx)(hf,{id:`welcome-agent-title`,children:`Let’s start with AI answering questions`}),(0,G.jsx)(fh,{$visible:l,"aria-hidden":!l,children:`We gave it starting info from your website. Ask it a question!`})]}),(0,G.jsxs)(dh,{$compact:!d,children:[(0,G.jsxs)(ih,{children:[(0,G.jsx)(Pp,{"aria-hidden":`true`}),(0,G.jsxs)(Fp,{children:[(0,G.jsx)(Ip,{children:`AI agent`}),(0,G.jsx)(Lp,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,G.jsx)(hh,{"aria-hidden":`true`}),(0,G.jsx)(ph,{$open:d,children:(0,G.jsx)(mh,{children:(0,G.jsxs)(ah,{children:[(0,G.jsx)(gh,{children:Up.map((e,t)=>(0,G.jsx)(_h,{type:`button`,$index:t,children:e},e))}),(0,G.jsxs)(Bp,{children:[(0,G.jsx)(Vp,{children:`Ask AI agent a question`}),(0,G.jsx)(Hp,{type:`button`,children:`Send`})]})]})})})]})]})})]}),!a&&(0,G.jsxs)(Sf,{children:[(0,G.jsx)(xf,{href:`#`,onClick:e=>{e.preventDefault(),o(!0)},children:`Customize tone and voice`}),(0,G.jsx)(bf,{type:`button`,onClick:i,children:`I’m done for now`})]})]})}})}var Sh=I.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 460px;
  background: #eff9e6;
  overflow: hidden;

  @media (max-width: 900px) {
    min-height: 0;
  }
`;I.div`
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
`;var Ch=I.div`
  position: absolute;
  top: 52px;
  left: 424px;
  right: 0;
  bottom: 0;

  @media (max-width: 900px) {
    display: none;
  }
`,wh=I.div`
  position: absolute;
  top: 12px;
  left: 12px;
  right: -48px;
  bottom: -40px;
  background: rgba(109, 171, 44, 0.1);
  border-radius: 28px;
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.08);
`;I.img`
  position: absolute;
  top: 14px;
  left: 8px;
  width: 620px;
  height: auto;
  display: block;
`,I.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,I.div`
  display: flex;
  align-items: flex-start;
  gap: 11px;
`,I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 100px;
  background: ${X.successBg};
  color: ${Y.white};

  svg {
    width: 12px;
    height: 12px;
  }
`,I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.emphasisFg};
`;var Th=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${X.emphasisFg};
  color: ${Y.white};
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
`,Eh=I.div`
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
`,Dh=I.img`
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
`;function Oh({onSeePlans:e,onKeepExploring:t,onClose:n}){return(0,G.jsx)(mf,{width:1020,onClose:n,labelledBy:`v4-completion-title`,children:()=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Sh,{children:[(0,G.jsxs)(Eh,{children:[(0,G.jsx)(hf,{id:`v4-completion-title`,children:`You've seen what Zendesk can do`}),(0,G.jsx)(gf,{children:`Now that you've got the essentials down, see your plan options or keep exploring Zendesk.`})]}),(0,G.jsxs)(Ch,{"aria-hidden":`true`,children:[(0,G.jsx)(wh,{}),(0,G.jsx)(Dh,{src:rf,alt:``})]})]}),(0,G.jsxs)(Sf,{style:{justifyContent:`flex-end`,gap:12,padding:`24px 48px 24px 40px`},children:[(0,G.jsx)(bf,{type:`button`,onClick:e,children:`See plan options`}),(0,G.jsx)(Th,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})})}var kh=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 32px 20px;
  text-align: center;
`,Ah=I.p`
  margin: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: 0.354px;
  color: ${X.emphasisFg};
`,jh=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.emphasisFg};
`,Mh=I.div`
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
`,Nh=I.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 0;
  min-width: 0;
  padding: 20px;
  border-radius: 8px;
  box-sizing: border-box;
  background: ${({$recommended:e})=>e?Y.white:`#f7f7f7`};
  border: ${({$recommended:e})=>e?`2px solid #406cc4`:`2px solid transparent`};
  box-shadow: ${({$recommended:e})=>e?`0 16px 12px rgba(10, 13, 14, 0.16)`:`none`};
`,Ph=I.div`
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
`,Fh=I.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${X.emphasisFg};
`,Ih=I.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
`,Lh=I.span`
  font-size: 26px;
  line-height: 32px;
  letter-spacing: 0.354px;
  color: ${X.emphasisFg};
`,Rh=I.div`
  font-size: 12px;
  line-height: 16px;
  color: ${X.emphasisFg};
`,zh=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  margin-bottom: 8px;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: ${X.emphasisFg};
  color: ${Y.white};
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
`,Bh=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.emphasisFg};
`,Vh=I.div`
  height: 1px;
  width: 100%;
  background: #dcdcda;
`,Hh=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${X.emphasisFg};
`,Uh=I.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Wh=I.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${X.emphasisFg};
`,Gh=I.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  height: 20px;
  padding: 2px 4px;
  border: 1px solid ${X.emphasisFg};
  border-radius: 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${X.emphasisFg};

  svg {
    width: 12px;
    height: 12px;
  }
`,Kh=I.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`,qh=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${X.emphasisFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Jh=[{name:`Support Team`,price:`$19`,recommended:!0,tag:`Popular with similar businesses`,desc:`Get up and running fast with streamlined email support`,featuresTitle:`E-mail first support, plus:`,features:[{text:`Facebook and X`},{text:`Customer details and conversation history`},{text:`Contact form and Web Widget`}]},{name:`Suite Team`,price:`$55`,desc:`Automate with AI across email, messaging and live chat, phone and social media`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`AI agents`,ai:!0},{text:`Customer and internal knowledge base`},{text:`Google Analytics for help center`}]},{name:`Suite Growth`,price:`$89`,desc:`Improve your support experience with customer feedback`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`Service level agreements (SLA)`},{text:`Customer satisfaction ratings (CSAT)`},{text:`Light agents with limited access`}]}];function Yh({onNotNow:e,onClose:t}){return(0,G.jsx)(mf,{width:920,onClose:t,onComplete:e,instantOverlay:!0,labelledBy:`reco-title`,children:e=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(kh,{children:[(0,G.jsx)(Ah,{id:`reco-title`,children:`Compare plans for Joe’s Coffee`}),(0,G.jsx)(jh,{children:`We recommend Support Team based on your company size and trial usage.`})]}),(0,G.jsx)(Mh,{children:Jh.map(e=>(0,G.jsxs)(Nh,{$recommended:e.recommended,children:[e.tag&&(0,G.jsx)(Ph,{children:e.tag}),(0,G.jsx)(Fh,{children:e.name}),(0,G.jsxs)(Ih,{children:[(0,G.jsx)(Lh,{children:e.price}),(0,G.jsxs)(Rh,{children:[`per agent / month`,(0,G.jsx)(`br`,{}),`billed annually`]})]}),(0,G.jsx)(zh,{type:`button`,children:`Select plan`}),(0,G.jsx)(Bh,{children:e.desc}),(0,G.jsx)(Vh,{}),(0,G.jsx)(Hh,{children:e.featuresTitle}),(0,G.jsx)(Uh,{children:e.features.map(e=>(0,G.jsxs)(Wh,{children:[e.ai&&(0,G.jsxs)(Gh,{children:[(0,G.jsx)(af,{}),`AI`]}),(0,G.jsx)(`span`,{style:{flex:`1 1 0`,minWidth:0},children:e.text})]},e.text))})]},e.name))}),(0,G.jsxs)(Kh,{children:[(0,G.jsx)(xf,{href:`#`,onClick:e=>e.preventDefault(),children:`See all plans`}),(0,G.jsx)(qh,{type:`button`,onClick:()=>e(`complete`),children:`Not now`})]})]})})}var Xh=`/animation.gif`,Zh=`/animation-bubbles-knowledge.gif`,Qh=``+new URL(`retail-skills-animation-DQoOd1qf.gif`,import.meta.url).href,$h=Xh,eg=`AI agent chat conversation resolving into a completed checklist`,tg=Zh,ng=`Knowledge sources connecting to keep AI and team answers consistent`,rg=Qh,ig=`AI agent recommending products in a shopper conversation`,ag=I.div`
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
`,og=I.img`
  display: block;
  max-height: 100%;
  max-width: min(420px, 100%);
  width: auto;
  height: auto;
  object-fit: contain;
`;function sg({height:e}){return(0,G.jsx)(ag,{"aria-hidden":`true`,style:e?{minHeight:e}:void 0,children:(0,G.jsx)(og,{src:$h,alt:eg})})}var cg=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{preserveAspectRatio:`none`,overflow:`visible`,style:{display:`block`},width:130,height:111,viewBox:`0 0 130 111`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsxs)(`g`,{id:`Frame`,clipPath:`url(#clip0_0_4)`,children:[(0,G.jsx)(`path`,{id:`Vector`,d:`M66.5625 111C97.1107 111 121.875 86.1518 121.875 55.5C121.875 24.8482 97.1107 0 66.5625 0C36.0142 0 11.25 24.8482 11.25 55.5C11.25 86.1518 36.0142 111 66.5625 111Z`,fill:`#F7F7F7`}),(0,G.jsx)(`g`,{id:`Group`,filter:`url(#filter0_d_0_4)`,children:(0,G.jsx)(`path`,{id:`Vector_2`,d:`M5 45.1525C5 39.6109 9.47712 35.1186 15 35.1186H83.75C89.2731 35.1186 93.75 39.6109 93.75 45.1525V84.0339C93.75 89.5757 89.2731 94.0678 83.75 94.0678H15C9.47712 94.0678 5 89.5757 5 84.0339V45.1525Z`,fill:`white`})}),(0,G.jsx)(`path`,{id:`Vector_3`,d:`M59.6875 46.4068H15.3125C13.7592 46.4068 12.5 47.6702 12.5 49.2288C12.5 50.7874 13.7592 52.0508 15.3125 52.0508H59.6875C61.2408 52.0508 62.5 50.7874 62.5 49.2288C62.5 47.6702 61.2408 46.4068 59.6875 46.4068Z`,fill:`#EAE9E8`}),(0,G.jsx)(`path`,{id:`Vector_4`,d:`M37.8125 55.8136H15.3125C13.7592 55.8136 12.5 57.077 12.5 58.6356C12.5 60.1942 13.7592 61.4576 15.3125 61.4576H37.8125C39.3658 61.4576 40.625 60.1942 40.625 58.6356C40.625 57.077 39.3658 55.8136 37.8125 55.8136Z`,fill:`#EAE9E8`}),(0,G.jsx)(`path`,{id:`Vector_5`,d:`M23.4376 84.661C23.7252 84.661 23.9581 84.4271 23.9582 84.1386V81.5254C23.9582 81.237 23.7252 81.003 23.4376 81.003C23.1499 81.003 22.917 81.237 22.917 81.5254V82.8769L20.3755 80.327C19.7653 79.7149 18.7761 79.7149 18.166 80.327L17.5556 80.9391C17.3523 81.1435 17.0229 81.1435 16.8196 80.9391L14.4306 78.5429C14.2273 78.339 13.8979 78.339 13.6946 78.5429C13.4912 78.7473 13.4912 79.0778 13.6946 79.2822L16.0829 81.6784C16.6931 82.2905 17.6822 82.2905 18.2924 81.6784L18.9027 81.0664C19.1061 80.8619 19.4361 80.8619 19.6394 81.0664L22.1803 83.6156H20.8332C20.5457 83.6156 20.3126 83.8502 20.3126 84.1386C20.3127 84.4271 20.5457 84.661 20.8332 84.661H23.4376Z`,fill:`#C63F46`}),(0,G.jsx)(`path`,{id:`Vector_6`,d:`M52.1875 78.7034H32.8125C31.2592 78.7034 30 79.9669 30 81.5254C30 83.084 31.2592 84.3475 32.8125 84.3475H52.1875C53.7408 84.3475 55 83.084 55 81.5254C55 79.9669 53.7408 78.7034 52.1875 78.7034Z`,fill:`#D46F74`}),(0,G.jsx)(`path`,{id:`Vector_7`,d:`M12.5 68.0424H86.25`,stroke:`#EAE9E8`}),(0,G.jsxs)(`g`,{id:`Group_2`,filter:`url(#filter1_d_0_4)`,children:[(0,G.jsx)(`path`,{id:`Vector_8`,d:`M36.25 21.9492C36.25 16.4076 40.7271 11.9153 46.25 11.9153H115C120.523 11.9153 125 16.4076 125 21.9492V60.8305C125 66.3724 120.523 70.8644 115 70.8644H46.25C40.7271 70.8644 36.25 66.3724 36.25 60.8305V21.9492Z`,fill:`white`}),(0,G.jsx)(`path`,{id:`Vector_9`,d:`M46.25 12.2288H115C120.35 12.2288 124.688 16.5808 124.688 21.9492V60.8305C124.688 66.1986 120.35 70.5508 115 70.5508H46.25C40.8997 70.5508 36.5625 66.1986 36.5625 60.8305V21.9492C36.5625 16.5808 40.8997 12.2288 46.25 12.2288Z`,stroke:`#DCDCDA`})]}),(0,G.jsx)(`path`,{id:`Vector_10`,d:`M90.9375 23.2034H46.5625C45.0092 23.2034 43.75 24.4669 43.75 26.0254C43.75 27.584 45.0092 28.8475 46.5625 28.8475H90.9375C92.4908 28.8475 93.75 27.584 93.75 26.0254C93.75 24.4669 92.4908 23.2034 90.9375 23.2034Z`,fill:`#EAE9E8`}),(0,G.jsx)(`path`,{id:`Vector_11`,d:`M69.0625 32.6102H46.5625C45.0092 32.6102 43.75 33.8736 43.75 35.4322C43.75 36.9908 45.0092 38.2542 46.5625 38.2542H69.0625C70.6158 38.2542 71.875 36.9908 71.875 35.4322C71.875 33.8736 70.6158 32.6102 69.0625 32.6102Z`,fill:`#EAE9E8`}),(0,G.jsx)(`path`,{id:`Vector_12`,d:`M54.6876 55.1864C54.9752 55.1864 55.2081 55.4203 55.2082 55.7088V58.322C55.2082 58.6106 54.9752 58.8444 54.6876 58.8444C54.3999 58.8444 54.167 58.6106 54.167 58.322V56.9704L51.6255 59.5205C51.0153 60.1325 50.0261 60.1326 49.416 59.5205L48.8056 58.9081C48.6023 58.7041 48.2729 58.7041 48.0696 58.9081L45.6806 61.3045C45.4773 61.5085 45.1479 61.5085 44.9446 61.3045C44.7412 61.1004 44.7412 60.7694 44.9446 60.5653L47.3329 58.169C47.9431 57.5568 48.9322 57.5568 49.5424 58.169L50.1527 58.7813C50.3561 58.9853 50.6861 58.9853 50.8894 58.7813L53.4303 56.2318H52.0832C51.7957 56.2317 51.5626 55.9974 51.5626 55.7088C51.5627 55.4204 51.7957 55.1866 52.0832 55.1864H54.6876Z`,fill:`#4B7D04`}),(0,G.jsx)(`path`,{id:`Vector_13`,d:`M83.4375 55.5H64.0625C62.5092 55.5 61.25 56.7635 61.25 58.322C61.25 59.8806 62.5092 61.1441 64.0625 61.1441H83.4375C84.9908 61.1441 86.25 59.8806 86.25 58.322C86.25 56.7635 84.9908 55.5 83.4375 55.5Z`,fill:`#6DAB2C`}),(0,G.jsx)(`path`,{id:`Vector_14`,d:`M43.75 44.839H117.5`,stroke:`#EAE9E8`})]}),(0,G.jsxs)(`defs`,{children:[(0,G.jsxs)(`filter`,{id:`filter0_d_0_4`,x:-3,y:31.1186,width:104.75,height:74.9492,filterUnits:`userSpaceOnUse`,colorInterpolationFilters:`sRGB`,children:[(0,G.jsx)(`feFlood`,{floodOpacity:0,result:`BackgroundImageFix`}),(0,G.jsx)(`feColorMatrix`,{in:`SourceAlpha`,type:`matrix`,values:`0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,result:`hardAlpha`}),(0,G.jsx)(`feOffset`,{dy:4}),(0,G.jsx)(`feGaussianBlur`,{stdDeviation:4}),(0,G.jsx)(`feColorMatrix`,{type:`matrix`,values:`0 0 0 0 0.0482422 0 0 0 0 0.0489258 0 0 0 0 0.0494141 0 0 0 0.16 0`}),(0,G.jsx)(`feBlend`,{mode:`normal`,in2:`BackgroundImageFix`,result:`effect1_dropShadow_0_4`}),(0,G.jsx)(`feBlend`,{mode:`normal`,in:`SourceGraphic`,in2:`effect1_dropShadow_0_4`,result:`shape`})]}),(0,G.jsxs)(`filter`,{id:`filter1_d_0_4`,x:28.0625,y:7.72881,width:105.125,height:75.322,filterUnits:`userSpaceOnUse`,colorInterpolationFilters:`sRGB`,children:[(0,G.jsx)(`feFlood`,{floodOpacity:0,result:`BackgroundImageFix`}),(0,G.jsx)(`feColorMatrix`,{in:`SourceAlpha`,type:`matrix`,values:`0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,result:`hardAlpha`}),(0,G.jsx)(`feOffset`,{dy:4}),(0,G.jsx)(`feGaussianBlur`,{stdDeviation:4}),(0,G.jsx)(`feColorMatrix`,{type:`matrix`,values:`0 0 0 0 0.0482422 0 0 0 0 0.0489258 0 0 0 0 0.0494141 0 0 0 0.16 0`}),(0,G.jsx)(`feBlend`,{mode:`normal`,in2:`BackgroundImageFix`,result:`effect1_dropShadow_0_4`}),(0,G.jsx)(`feBlend`,{mode:`normal`,in:`SourceGraphic`,in2:`effect1_dropShadow_0_4`,result:`shape`})]}),(0,G.jsx)(`clipPath`,{id:`clip0_0_4`,children:(0,G.jsx)(`rect`,{width:130,height:111,fill:`white`})})]})]})),lg=Qn,Z={titleFg:`#646864`,descFg:`#68737d`,subtleFg:`#646864`,cardBorder:`#eae9e8`,panelBorder:`#dcdcda`,iconBg:`#f7f7f7`,linkFg:`#406cc4`,royalBg:`#f4f5fc`,rightBorder:`#e9ebed`,lemonBg:`#ffea97`,lemonFg:`#3f2e00`,emphasis:`#2f3130`,defaultFg:`#2f3941`,previewFill:`rgba(76, 103, 211, 0.5)`},ug=`linear-gradient(-33.23deg, rgba(255, 255, 255, 0.2) 45.474%, rgba(230, 250, 171, 0.2) 69.96%), #fff`,dg=I.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${lg.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`;I.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`,I.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 0;

  @media (min-width: 769px) {
    min-width: 360px;
  }
`,I.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,I.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 8px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,I.div`
  height: 100%;
  width: 0;
  background: #4b7d04;
  border-radius: 8px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;var fg=I.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`,pg=L`
  from {
    background-position: -200% 0;
  }
  to {
    background-position: 200% 0;
  }
`,mg=I.div`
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
  animation: ${pg} 1.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,hg=I.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`,gg=I.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  min-width: 0;
`,_g=I.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,vg=I.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  background: ${lg.white};
`,yg=I.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  min-width: 0;
`;function bg(){return(0,G.jsxs)(dg,{"aria-busy":`true`,"aria-label":`Loading launchpad`,children:[(0,G.jsxs)(hg,{children:[(0,G.jsxs)(gg,{children:[(0,G.jsx)(mg,{$w:`80px`,$h:14}),(0,G.jsx)(mg,{$w:`340px`,$h:26,$r:8}),(0,G.jsx)(mg,{$w:`220px`,$h:16})]}),(0,G.jsxs)(_g,{children:[(0,G.jsx)(mg,{$w:`120px`,$h:16}),(0,G.jsx)(mg,{$w:`300px`,$h:12,$r:8})]})]}),(0,G.jsx)(fg,{children:[0,1,2,3,4].map(e=>(0,G.jsxs)(vg,{children:[(0,G.jsx)(mg,{$w:`40px`,$h:40,$r:8,style:{flexShrink:0}}),(0,G.jsxs)(yg,{children:[(0,G.jsx)(mg,{$w:`${60-e*6}%`,$h:16}),(0,G.jsx)(mg,{$w:`${85-e*4}%`,$h:14})]}),(0,G.jsx)(mg,{$w:`88px`,$h:20,$r:99,style:{flexShrink:0}})]},e))})]})}var xg=110,Sg=`cubic-bezier(0.16, 1, 0.3, 1)`,Cg=L`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;I.section`
  animation: ${Cg} 0.55s ${Sg} both;
  animation-delay: ${({$index:e=0})=>e*xg}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,I.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 28px;
`,I.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`,I.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,I(gu)`
  width: 18px;
  height: 18px;
  color: #8158b3;
  flex-shrink: 0;
`,I.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,I.button`
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: ${lg.grey[100]};
  color: ${lg.grey[800]};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${lg.grey[200]};
  }
`,I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 16px;
`,I.div`
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 28px 40px;
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  background: ${lg.white};
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    padding: 24px;
  }
`,I.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,I.div`
  display: flex;
  gap: 4px;
  border-bottom: 1px solid ${Z.panelBorder};
  margin-bottom: 20px;
`,I.button`
  position: relative;
  padding: 8px 12px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: ${({$active:e})=>e?Z.defaultFg:lg.grey[600]};
  cursor: pointer;
  border-bottom: 2px solid
    ${({$active:e})=>e?Z.linkFg:`transparent`};
  margin-bottom: -1px;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${Z.defaultFg};
  }
`,I.div`
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  background: ${lg.white};
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);
`,I.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px 24px;

  & + & {
    border-top: 1px solid ${Z.cardBorder};
  }

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`,I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
`,I.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`,I.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 40px 24px;
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  background: ${Z.royalBg};
  text-align: center;
`,I.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 12px;
  }
`,I(Jl)`
  && {
    color: ${Z.linkFg};
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    text-decoration: none;

    &:hover {
      color: #2f4f8f;
      text-decoration: underline;
    }
  }
`;var wg=L`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Tg=L`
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
`,Eg=620,Dg=`cubic-bezier(0.16, 1, 0.3, 1)`,Og=L`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,kg=I.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  pointer-events: none;
`,Ag=I.div`
  position: absolute;
  inset: 0;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: ${Og} ${Eg}ms ${Dg} both;
`,jg=I.div`
  position: fixed;
  will-change: transform;
  transform-origin: top left;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 16px 12px rgba(10, 13, 14, 0.16);
`;function Mg({source:e,target:t,onDone:n,children:r}){let i=(0,g.useRef)(null);return(0,g.useLayoutEffect)(()=>{let r=i.current;if(!r)return;let a=e.left-t.left,o=e.top-t.top,s=e.width/t.width,c=e.height/t.height;r.style.transform=`translate(${a}px, ${o}px) scale(${s}, ${c})`,r.offsetWidth,r.style.transition=`transform ${Eg}ms ${Dg}`,r.style.transform=`translate(0px, 0px) scale(1, 1)`;let l=!1,u=0,d=()=>{l||(l=!0,r.removeEventListener(`transitionend`,f),window.clearTimeout(u),n())},f=e=>{e.target===r&&e.propertyName===`transform`&&d()};return r.addEventListener(`transitionend`,f),u=window.setTimeout(d,770),()=>{r.removeEventListener(`transitionend`,f),window.clearTimeout(u)}},[e,t,n]),(0,du.createPortal)((0,G.jsxs)(kg,{"aria-hidden":`true`,children:[(0,G.jsx)(Ag,{}),(0,G.jsx)(jg,{ref:i,style:{top:`${t.top}px`,left:`${t.left}px`,width:`${t.width}px`,height:`${t.height}px`},children:r??(0,G.jsx)(d_,{})})]}),document.body)}var Ng=I.div`
  position: relative;
  isolation: isolate;
  border: 1px solid ${({$borderColor:e})=>e||Z.cardBorder};
  border-radius: 16px;
  background: ${({$background:e})=>e};
  overflow: hidden;
  box-shadow: ${({$elevated:e})=>e?`0 16px 12px rgba(10, 13, 14, 0.16)`:`0 1px 3px rgba(10, 13, 14, 0.08)`};
  transition: box-shadow 0.25s ease, border-color 0.25s ease;

  ${({$elevated:e,$noEntrance:t})=>e&&!t&&F`
      animation: ${wg} 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
    `}

  ${({$enter:e,$noEntrance:t})=>e&&!t&&F`
      animation: ${Tg} 0.32s cubic-bezier(0.34, 1.4, 0.64, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Pg=I.button`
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
`,Fg=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,Ig=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,Lg=I.span`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${lg.grey[600]};
  flex-shrink: 0;
  margin-top: 2px;
`,Rg=I(uu)`
  && {
    background-color: #2f3130;
    color: ${lg.white};
    border: none;
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`,zg=I(uu)`
  && {
    background-color: #8d59b1;
    color: ${lg.white};
    border: none;
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`,Bg=I(uu)`
  && {
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`;I(uu)`
  && {
    background-color: ${Z.lemonBg};
    color: ${Z.lemonFg};
    border: none;
    align-self: center;
    width: fit-content;
    border-radius: 99px;
    font-size: 10px;
    min-height: 16px;
    padding: 0 6px;
  }
`,I(Jl)`
  && {
    color: ${Z.linkFg};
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
`;var Vg=I.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  width: 100%;
  gap: 8px 12px;
`,Hg=I(Jl)`
  && {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: ${Z.linkFg};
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
`,Ug=I.button`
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
`;I(Ug)`
  background-color: ${Z.emphasis};
  color: ${lg.white};

  &:hover {
    background-color: #1f2120;
  }
`,I(Ug)`
  background-color: transparent;
  color: ${Z.emphasis};

  &:hover {
    background-color: rgba(47, 49, 48, 0.08);
  }
`;var Wg=I(Ug)`
  background-color: transparent;
  color: ${Z.emphasis};
  border: 1px solid #999b97;

  &:hover {
    background-color: rgba(47, 49, 48, 0.08);
  }
`,Gg=I.div`
  display: flex;
  align-items: stretch;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,Kg=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding-right: 40px;
`;I.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  padding-bottom: 32px;
`;var qg=I.button`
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
  color: ${lg.grey[700]};
  cursor: pointer;
  z-index: 1;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }
`,Jg=I.div`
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
`,Yg=I.div`
  flex: 0 0 42%;
  min-width: 0;
  align-self: stretch;
  background: ${({$background:e})=>e||`transparent`};
  border-left: ${({$plain:e})=>e?`none`:`1px solid ${Z.rightBorder}`};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 39px 74px;

  @media (max-width: 1024px) {
    flex: 1 1 auto;
    width: 100%;
    border-left: none;
    border-top: ${({$plain:e})=>e?`none`:`1px solid ${Z.rightBorder}`};
    padding: 32px 24px;
  }

  /* On phones the right pane holds only a decorative preview placeholder; hide
     it so cards stay compact and there's no tall empty color block. */
  @media (max-width: 640px) {
    display: none;
  }
`;I.div`
  width: 100%;
  height: ${({$height:e})=>e||254}px;
  border-radius: 16px;
  background: ${Z.previewFill};
`,I.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  padding-bottom: 32px;
`,Kn`
  @property --angle {
    syntax: '<angle>';
    initial-value: 0deg;
    inherits: false;
  }
`;var Xg=L`
  to {
    --angle: 360deg;
  }
`;I.div`
  position: relative;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  border-radius: 16px;
  background: ${lg.white};
  padding: 17px 13px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  border: ${({$animated:e})=>e?`none`:`1px solid ${Z.cardBorder}`};

  ${({$animated:e})=>e&&F`
      /* Linear-gradient border ring (purple/400 → red/300) that rotates 3 times, then stops. */
      &::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: 1.5px;
        background: linear-gradient(var(--angle, 0deg), ${lg.purple[400]}, ${lg.red[300]});
        -webkit-mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        mask-composite: exclude;
        animation: ${Xg} 2.5s linear 3 forwards;
        pointer-events: none;
      }

      @media (prefers-reduced-motion: reduce) {
        &::before {
          animation: none;
        }
      }
    `}
`,I.div`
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
`,I.span`
  position: absolute;
  top: 15px;
  right: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({$color:e})=>e||`#8d59b1`};
`,I.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
`,I.button`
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
`,I.div`
  width: 100%;
  height: 82px;
  border-radius: 16px;
  background: ${Z.previewFill};
`,I.div`
  width: 100%;
  box-sizing: border-box;
  border: 1px solid ${Z.panelBorder};
  border-radius: 16px;
  padding: 17px;
  background: ${lg.white};
`,I.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 0;
`;var Zg=I.div`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${Z.iconBg};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${lg.grey[700]};
`;I.div`
  flex: 1;
  min-width: 0;
`,I.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;var Qg=I.hr`
  border: none;
  border-top: 1px solid ${Z.cardBorder};
  margin: 12px 0;
  width: 100%;
`,$g=I.div`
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
`,e_=I.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  padding-bottom: 32px;
`,t_=I.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`,n_=I.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
  padding: 16px;
  border: 1px solid ${Z.panelBorder};
  border-radius: 16px;
  background: ${lg.white};
`;I.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  min-height: 70px;
  padding: 12px 17px;
  border: 1px solid ${Z.panelBorder};
  border-radius: 16px;
  background: ${lg.white};
`,I.img`
  display: block;
  flex-shrink: 0;
  height: 28px;
  width: auto;
`,I.span`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.304px;
  color: ${Z.subtleFg};
`;var r_=I.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
`,i_=I.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
`,a_=I.span`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.304px;
  color: ${({$muted:e})=>e?Z.subtleFg:`#000`};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,o_=I.span`
  font-size: 12px;
  line-height: 16px;
  color: ${Z.subtleFg};
`,s_=I.button`
  flex-shrink: 0;
  border: none;
  background: transparent;
  padding: 8px;
  color: ${Z.linkFg};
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
`;I.button`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid #999b97;
  border-radius: 99px;
  background: transparent;
  color: ${Z.emphasis};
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
`,I.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 70px;
  padding: 25px 17px;
  box-sizing: border-box;
  border: 1px solid ${Z.panelBorder};
  border-radius: 16px;
  background: ${lg.white};
`,I.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
`,I.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 100px;
  border: 1px solid ${lg.white};
  background: ${({$bg:e})=>e};
  color: ${({$fg:e})=>e};

  &:not(:last-child) {
    margin-right: -7px;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,I.span`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.304px;
  color: ${Z.subtleFg};
`;function c_({status:e}){return e===`done`?(0,G.jsx)(Rg,{size:`small`,children:`Done`}):e===`next`?(0,G.jsx)(zg,{size:`small`,children:`In progress`}):(0,G.jsx)(Bg,{hue:`grey`,size:`small`,children:`Not started`})}function l_({status:e,title:t,description:n,expanded:r,onToggle:i,tag:a,animateIn:o}){let s=e===`done`;return(0,G.jsx)(Ng,{$borderColor:s?`#c6e8a1`:Z.cardBorder,$enter:o,$background:s?`linear-gradient(167deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(230, 250, 171, 0.2) 92.027%), #fff`:lg.white,children:(0,G.jsxs)(Pg,{type:`button`,onClick:i,"aria-expanded":r,children:[(0,G.jsxs)(Fg,{children:[a||(0,G.jsx)(c_,{status:e}),(0,G.jsxs)(Ig,{children:[(0,G.jsx)(go,{tag:`h2`,style:{margin:0,color:Z.titleFg},children:t}),(0,G.jsx)(mo,{style:{margin:0,color:Z.descFg},children:n})]})]}),(0,G.jsx)(Lg,{children:r?(0,G.jsx)(pu,{}):(0,G.jsx)(fu,{})})]})})}var u_=[{id:`email`,primary:`AI agent`,channel:`Channel: Email`},{id:`messaging`,primary:`AI agent`,channel:`Channel: Messaging`}];function d_({expanded:e,onToggle:t}){let n=e!==void 0,[r,i]=(0,g.useState)(!0),a=n?e:r,[o,s]=(0,g.useState)(!1),c=n?t:()=>i(e=>!e);return a?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Ng,{$background:ug,$borderColor:Z.cardBorder,$elevated:!0,$noEntrance:!0,children:[(0,G.jsx)(qg,{type:`button`,onClick:c,"aria-expanded":!0,"aria-label":`Collapse`,children:(0,G.jsx)(pu,{})}),(0,G.jsxs)(Gg,{children:[(0,G.jsxs)(Jg,{children:[(0,G.jsxs)(Kg,{children:[(0,G.jsx)(c_,{status:`done`}),(0,G.jsx)(go,{tag:`h2`,style:{margin:0,color:Z.emphasis},children:`Look at that, you have an AI agent!`}),(0,G.jsx)(mo,{style:{margin:0,color:Z.descFg},children:`Ask your AI agent a few questions and see how it handles them.`})]}),(0,G.jsx)(e_,{children:(0,G.jsxs)(t_,{children:[(0,G.jsxs)(Vg,{children:[(0,G.jsx)(ho,{isBold:!0,style:{margin:0,color:`#000`},children:`Your AI agents`}),(0,G.jsxs)(Hg,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agents`,(0,G.jsx)(_u,{style:{width:14,height:14}})]})]}),(0,G.jsx)(n_,{children:u_.map((e,t)=>(0,G.jsxs)(`div`,{style:{width:`100%`},children:[t>0&&(0,G.jsx)(Qg,{style:{margin:`0 0 12px`}}),(0,G.jsxs)(r_,{children:[(0,G.jsx)(Zg,{children:(0,G.jsx)(mu,{})}),(0,G.jsxs)(i_,{children:[(0,G.jsx)(a_,{children:e.primary}),(0,G.jsx)(o_,{children:e.channel})]}),(0,G.jsx)(s_,{type:`button`,children:`Edit`})]})]},e.id))})]})}),(0,G.jsx)($g,{children:(0,G.jsx)(Wg,{type:`button`,onClick:()=>s(!0),children:`Ask AI agent a question`})})]}),(0,G.jsx)(Yg,{$plain:!0,$background:`transparent`,children:(0,G.jsx)(sg,{height:254})})]})]}),o&&(0,G.jsx)(Wp,{onClose:()=>s(!1)})]}):(0,G.jsx)(l_,{status:`done`,title:`Look at that, you have an AI agent!`,description:`Ask your AI agent a few questions and see how it handles them.`,expanded:!1,onToggle:c,animateIn:!0})}var f_=``+new URL(`v2-launchpad-illustration-D_3oefn0.png`,import.meta.url).href,p_=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M.279 3.53A.398.398 0 0 0 0 3.914c0 .174.115.327.279.382l1.021.327c.46.158.83.53.984.988l.344 1.026a.4.4 0 0 0 .382.273c.17 0 .323-.114.377-.278a7.43 7.43 0 0 0 .12-.379c.134-.449.303-1.013.585-1.253.237-.282.784-.444 1.23-.577a6.26 6.26 0 0 0 .403-.127c.367-.104.367-.66 0-.764l-1.027-.323a1.575 1.575 0 0 1-.978-.982l-.333-1.043c-.104-.365-.66-.365-.765 0L2.3 2.21c-.222.767-1.004 1.007-1.7 1.22-.11.033-.218.066-.321.1ZM7 4h-.003c-.031.483-.322 1.043-.955 1.244a7.837 7.837 0 0 1-.416.131l-.013.004c-.153.046-.292.087-.424.133a2.198 2.198 0 0 0-.301.124.579.579 0 0 0-.05.029l-.034.041-.042.036a.597.597 0 0 0-.032.053c-.037.071-.08.172-.127.305a9.677 9.677 0 0 0-.133.423l-.008.026c-.039.13-.084.282-.131.413a1.403 1.403 0 0 1-1.32.947 1.401 1.401 0 0 1-1.332-.956L1.5 6.418v.037a1.5 1.5 0 0 0 0 3V15a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.545a1.5 1.5 0 0 0 0-3V5a1 1 0 0 0-1-1H9V2.727A.727.727 0 0 0 8.273 2h-.546A.727.727 0 0 0 7 2.727V4Zm-.453 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm4.976 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM10 12v1H6v-1h4Z`})]})),m_=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M15.2 1.2C11.81.51 8.84 1.8 8 2.22 7.16 1.8 4.19.51.8 1.2c-.46.09-.8.51-.8.99v11.7c0 .29.13.57.35.76.23.19.54.27.84.22 3.01-.54 5.64.61 6.37.97.14.07.29.1.44.1.15 0 .3-.03.44-.1.73-.36 3.36-1.51 6.37-.97.3.05.61-.03.84-.22.23-.19.35-.46.35-.76V2.19c0-.48-.34-.9-.8-.99zM3.01 3.75c1.09.02 2.19.2 3.29.53a.75.75 0 01-.22 1.47c-.07 0-.15-.01-.22-.03-.96-.3-1.93-.45-2.87-.47a.749.749 0 01-.74-.76c.01-.42.36-.72.76-.74zm0 3c1.09.02 2.19.2 3.29.53a.75.75 0 01-.22 1.47c-.07 0-.15-.01-.22-.03-.96-.3-1.93-.45-2.87-.47a.749.749 0 11.02-1.5zm3.79 4.47a.76.76 0 01-.94.5c-.96-.29-1.93-.45-2.87-.47a.762.762 0 01-.74-.76c.01-.41.36-.74.76-.74 1.09.02 2.19.2 3.29.53.39.12.62.54.5.94zm6.29.03c-.95.02-1.91.17-2.87.47a.76.76 0 01-.94-.5c-.12-.4.1-.82.5-.94 1.09-.33 2.2-.51 3.28-.53h.01c.41 0 .74.33.75.74.02.41-.31.75-.73.76zm0-3c-.94.02-1.91.17-2.87.47a.76.76 0 01-.94-.5c-.12-.4.1-.81.5-.94 1.1-.33 2.2-.51 3.28-.53h.01c.41 0 .74.33.75.74.02.41-.31.75-.73.76zm0-3c-.94.02-1.91.17-2.87.47a.76.76 0 01-.94-.5c-.12-.4.1-.81.5-.94 1.1-.33 2.2-.51 3.28-.53h.01c.41 0 .74.33.75.74.02.41-.31.75-.73.76z`})]})),h_=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsxs)(`g`,{fill:`currentColor`,children:[(0,G.jsx)(`rect`,{width:7,height:7,rx:1,ry:1}),(0,G.jsx)(`rect`,{width:7,height:7,y:9,rx:1,ry:1}),(0,G.jsx)(`rect`,{width:7,height:7,x:9,rx:1,ry:1}),(0,G.jsx)(`rect`,{width:7,height:7,x:9,y:9,rx:1,ry:1})]})]})),g_=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M15 2H1c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h14c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1zM4.94 9.94l-3 3c-.12.12-.28.18-.44.18s-.32-.06-.44-.18a.628.628 0 010-.88l3-3c.24-.24.64-.24.88 0 .25.24.25.64 0 .88zm10 3c-.12.12-.28.18-.44.18s-.32-.06-.44-.18l-3-3a.628.628 0 010-.88c.24-.24.64-.24.88 0l3 3c.25.24.25.64 0 .88zm0-9L8.8 10.09c-.22.22-.51.33-.8.33s-.58-.11-.8-.33L1.06 3.94c-.24-.24-.24-.64 0-.88s.64-.24.88 0L8 9.12l6.06-6.06c.24-.24.64-.24.88 0 .25.24.25.64 0 .88z`})]})),__=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsxs)(`g`,{fill:`currentColor`,children:[(0,G.jsx)(`circle`,{cx:11,cy:6,r:3}),(0,G.jsx)(`circle`,{cx:4.5,cy:3.5,r:2.5}),(0,G.jsx)(`path`,{d:`M15.45 15H6.53c-.14 0-.28-.06-.37-.17s-.14-.25-.12-.39C6.3 11.91 8.44 10 10.99 10c2.55 0 4.68 1.91 4.96 4.45.02.14-.03.28-.12.39s-.24.16-.38.16zm-8.12-5H1.67c-.16 0-.31-.08-.41-.21a.53.53 0 01-.06-.46A3.508 3.508 0 014.5 7c1.48 0 2.81.94 3.3 2.34.05.15.03.32-.06.46-.09.12-.25.2-.41.2z`})]})]})),v_=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`circle`,{cx:8,cy:8,r:7.5,fill:`none`,stroke:`currentColor`})]})),y_=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M3.5 10a.5.5 0 110 1H1a1 1 0 01-1-1V1a1 1 0 011-1h9a1 1 0 011 1v2.5a.5.5 0 11-1 0V1H1v9h2.5zM6 6v9h9V6H6zm0-1h9a1 1 0 011 1v9a1 1 0 01-1 1H6a1 1 0 01-1-1V6a1 1 0 011-1z`})]})),b_=``+new URL(`v5-idle-visual-DFuVdkoC.svg`,import.meta.url).href,x_=``+new URL(`v5-copilot-visual-B-_l1E2e.png`,import.meta.url).href,S_=`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_246)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_246)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_246'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_246'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_246'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23C6E8A1'/%3e%3cstop%20offset='1'%20stop-color='%23EFF9E6'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`,C_=`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_108)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_108)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_108'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_108'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_108'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23406CC4'%20stop-opacity='0.32'/%3e%3cstop%20offset='1'%20stop-color='%23406CC4'%20stop-opacity='0.08'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`,w_=I.p.attrs({"data-garden-id":`tooltip.paragraph`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledParagraph`,componentId:`sc-wuqkfc-0`})([`margin:0;`,`;`],R),T_=I.strong.attrs({"data-garden-id":`tooltip.title`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledTitle`,componentId:`sc-vnjcvz-0`})([`display:none;margin:0;font-weight:`,`;`,`;`],e=>e.theme.fontWeights.semibold,R),E_=I.div.attrs({"data-garden-id":`tooltip.tooltip`,"data-garden-version":`9.15.6`}).withConfig({displayName:`StyledTooltip`,componentId:`sc-gzzjq4-0`})([`display:inline-block;border:`,`;box-sizing:border-box;direction:`,`;text-align:`,`;font-weight:`,`;`,`;&[aria-hidden='true']{display:none;}`,`;`,`;`],e=>e.theme.borders.sm,e=>e.theme.rtl&&`rtl`,e=>e.theme.rtl?`right`:`left`,e=>e.theme.fontWeights.regular,({theme:e,$hasArrow:t,$placement:n,$size:r})=>{let i=`${e.space.base*1.5}px`,a=e.borderRadii.sm,o=`0 1em`,s,c,l=`nowrap`,u=Ja(e.space.base*5,e.fontSizes.sm),d=e.fontSizes.sm,f,p,m;r!==`small`&&(a=e.borderRadii.md,c=`break-word`,l=`normal`,m=`break-word`),r===`extra-large`?(o=`${e.space.base*10}px`,s=`460px`,u=Ja(e.space.base*5,e.fontSizes.md),p=`${e.space.base*2.5}px`):r===`large`?(o=`${e.space.base*5}px`,s=`270px`,u=Ja(e.space.base*5,e.fontSizes.md),p=`${e.space.base*2}px`):r===`medium`&&(o=`1em`,s=`140px`,u=Ja(e.space.base*4,e.fontSizes.sm)),(r===`extra-large`||r===`large`)&&(d=e.fontSizes.md,f=`block`);let h,g;return t&&(r===`small`?(h=i,g=[`left-start`,`left-end`,`right-start`,`right-end`].includes(n)?`-${e.borderRadii.md}px`:`0`):r===`medium`?h=i:r===`large`?(i=`${e.space.base*2}px`,h=i):r===`extra-large`&&(i=`${e.space.base*3}px`,h=`${e.space.base*2.5}px`)),F([`margin:`,`;border-radius:`,`;padding:`,`;max-width:`,`;line-height:`,`;word-wrap:`,`;white-space:`,`;font-size:`,`;overflow-wrap:`,`;`,`;`,`{margin-top:`,`;}`,`{display:`,`;}`],i,a,o,s,u,m,l,d,c,t&&Za(br(e,n),{size:h,shift:g}),w_,p,T_,f)},({theme:e,$type:t})=>{let n,r,i,a,o;return t===`light`?(i=U({theme:e,variable:`background.raised`}),n=U({theme:e,variable:`border.default`}),r=e.shadows.lg(`${e.space.base*(e.colors.base===`dark`?4:5)}px`,`${e.space.base*(e.colors.base===`dark`?6:7)}px`,U({variable:`shadow.medium`,theme:e})),a=U({theme:e,variable:`foreground.subtle`}),o=U({theme:e,variable:`foreground.default`})):(i=U({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:700}}),n=i,r=e.shadows.lg(`${e.space.base}px`,`${e.space.base*2}px`,U({variable:`shadow.small`,theme:e})),a=U({theme:e,hue:`white`})),F([`border-color:`,`;box-shadow:`,`;background-color:`,`;color:`,`;`,`{color:`,`;}`],n,r,i,a,T_,o)},R),D_=I.div.withConfig({displayName:`StyledTooltipWrapper`,componentId:`sc-1b7q9q6-0`})([`position:absolute;top:0;left:0;transition:opacity 10ms;opacity:1;z-index:`,`;&[aria-hidden='true']{visibility:hidden;opacity:0;}`],e=>e.$zIndex),O_=(0,g.forwardRef)((e,t)=>g.createElement(w_,Object.assign({ref:t},e)));O_.displayName=`Tooltip.Paragraph`;var k_=(0,g.forwardRef)((e,t)=>g.createElement(T_,Object.assign({ref:t},e)));k_.displayName=`Tooltip.Title`;var A_=({delayMilliseconds:e=500,id:t,isLabel:n,isVisible:r,triggerRef:i})=>{let a=ku(t),[o,s]=(0,g.useState)(r),c=(0,g.useRef)(!1),l=(0,g.useRef)(),u=(0,g.useRef)(),d=(0,g.useRef)(!1),f=(0,g.useCallback)((t=e)=>{if(d.current)return;clearTimeout(u.current);let n=setTimeout(()=>{c.current&&!d.current&&s(!0)},t);l.current=Number(n)},[e]),p=(0,g.useCallback)((t=e)=>{clearTimeout(l.current);let n=setTimeout(()=>{c.current&&s(!1)},t);u.current=Number(n)},[e]);(0,g.useEffect)(()=>(c.current=!0,()=>{c.current=!1}),[]),(0,g.useEffect)(()=>()=>{clearTimeout(l.current),clearTimeout(u.current)},[u,l]),(0,g.useEffect)(()=>{let e=i?.current?.getAttribute(`aria-haspopup`)===`true`?i.current:null,t=()=>{let t=e?.getAttribute(`aria-expanded`)===`true`;e&&t&&s(!1),d.current=t},n=new MutationObserver(t);return e&&n.observe(e,{attributes:!0,attributeFilter:[`aria-expanded`]}),t(),()=>n.disconnect()},[i]);let m=(0,g.useCallback)(({tabIndex:e=0,onMouseEnter:t,onMouseLeave:r,onFocus:s,onBlur:c,onKeyDown:l,...u}={})=>({tabIndex:e,onMouseEnter:Tu(t,()=>f()),onMouseLeave:Tu(r,()=>p()),onFocus:Tu(s,e=>{e.currentTarget.matches(`:focus-visible`)&&f()}),onBlur:Tu(c,()=>p(0)),onKeyDown:Tu(l,e=>{e.key===Du.ESCAPE&&o&&p(0)}),[n?`aria-labelledby`:`aria-describedby`]:a,"data-garden-container-id":`containers.tooltip`,"data-garden-container-version":`2.2.2`,ref:i,...u}),[a,n,p,f,i,o]),h=(0,g.useCallback)(({role:e=`tooltip`,onMouseEnter:t,onMouseLeave:n,...r}={})=>({role:e,onMouseEnter:Tu(t,()=>f()),onMouseLeave:Tu(n,()=>p()),"aria-hidden":!o,id:a,...r}),[a,p,f,o]);return(0,g.useMemo)(()=>({isVisible:o,getTooltipProps:h,getTriggerProps:m,openTooltip:f,closeTooltip:p}),[p,h,m,f,o])},j_=e=>{let{children:t,render:n=t,...r}=e;return g.createElement(g.Fragment,null,n(A_(r)))};j_.defaultProps={delayMilliseconds:500},j_.propTypes={children:W.default.func,render:W.default.func,delayMilliseconds:W.default.number,id:W.default.string,isLabel:W.default.bool,isVisible:W.default.bool,triggerRef:W.default.any.isRequired};var M_=[`auto`,...no],N_=[`small`,`medium`,`large`,`extra-large`],P_=[`light`,`dark`],F_=[`top`,`right`,`bottom`,`left`],I_=[`start`,`end`],L_=F_.reduce((e,t)=>e.concat(t,t+`-`+I_[0],t+`-`+I_[1]),[]),R_=Math.min,z_=Math.max,B_=Math.round,V_=Math.floor,H_=e=>({x:e,y:e}),U_={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function W_(e,t){return typeof e==`function`?e(t):e}function G_(e){return e.split(`-`)[0]}function K_(e){return e.split(`-`)[1]}function q_(e){return e===`x`?`y`:`x`}function J_(e){return e===`y`?`height`:`width`}function Y_(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function X_(e){return q_(Y_(e))}function Z_(e,t,n){n===void 0&&(n=!1);let r=K_(e),i=X_(e),a=J_(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=ov(o)),[o,ov(o)]}function Q_(e){let t=ov(e);return[$_(e),t,$_(t)]}function $_(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var ev=[`left`,`right`],tv=[`right`,`left`],nv=[`top`,`bottom`],rv=[`bottom`,`top`];function iv(e,t,n){switch(e){case`top`:case`bottom`:return n?t?tv:ev:t?ev:tv;case`left`:case`right`:return t?nv:rv;default:return[]}}function av(e,t,n,r){let i=K_(e),a=iv(G_(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map($_)))),a}function ov(e){let t=G_(e);return U_[t]+e.slice(t.length)}function sv(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function cv(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:sv(e)}function lv(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function uv(e,t,n){let{reference:r,floating:i}=e,a=Y_(t),o=X_(t),s=J_(o),c=G_(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=K_(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function dv(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=W_(t,e),p=cv(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=lv(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=lv(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var fv=50,pv=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:dv},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=uv(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<fv&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=uv(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}};function mv(e,t,n){return(e?[...n.filter(t=>K_(t)===e),...n.filter(t=>K_(t)!==e)]:n.filter(e=>G_(e)===e)).filter(n=>!e||K_(n)===e||(t?$_(n)!==n:!1))}var hv=function(e){return e===void 0&&(e={}),{name:`autoPlacement`,options:e,async fn(t){let{rects:n,middlewareData:r,placement:i,platform:a,elements:o}=t,{crossAxis:s=!1,alignment:c,allowedPlacements:l=L_,autoAlignment:u=!0,...d}=W_(e,t),f=c!==void 0||l===L_?mv(c||null,u,l):l,p=r.autoPlacement?.index||0,m=f[p];if(m==null)return{};if(i!==m)return{reset:{placement:f[0]}};let h=await a.detectOverflow(t,d),g=Z_(m,n,await(a.isRTL==null?void 0:a.isRTL(o.floating))),_=[h[G_(m)],h[g[0]],h[g[1]]],v=[...r.autoPlacement?.overflows||[],{placement:m,overflows:_}],y=f[p+1];if(y)return{data:{index:p+1,overflows:v},reset:{placement:y}};let b=v.map(e=>{let t=K_(e.placement);return[e.placement,t&&s?e.overflows.slice(0,2).reduce((e,t)=>e+t,0):e.overflows[0],e.overflows]}).sort((e,t)=>e[1]-t[1]),x=b.filter(e=>e[2].slice(0,K_(e[0])?2:3).every(e=>e<=0))[0]?.[0]||b[0][0];return x===i?{}:{data:{index:p+1,overflows:v},reset:{placement:x}}}}},gv=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=W_(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=G_(r),_=Y_(o),v=G_(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[ov(o)]:Q_(o)),x=p!==`none`;!d&&x&&b.push(...av(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=Z_(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(!(u===`alignment`&&_!==Y_(t))||T.every(e=>Y_(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=Y_(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o;break}if(r!==n)return{reset:{placement:n}}}return{}}}};function _v(){return typeof window<`u`}function vv(e){return xv(e)?(e.nodeName||``).toLowerCase():`#document`}function yv(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function bv(e){return((xv(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function xv(e){return _v()?e instanceof Node||e instanceof yv(e).Node:!1}function Sv(e){return _v()?e instanceof Element||e instanceof yv(e).Element:!1}function Cv(e){return _v()?e instanceof HTMLElement||e instanceof yv(e).HTMLElement:!1}function wv(e){return!_v()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof yv(e).ShadowRoot}function Tv(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=Iv(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function Ev(e){return/^(table|td|th)$/.test(vv(e))}function Dv(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var Ov=/transform|translate|scale|rotate|perspective|filter/,kv=/paint|layout|strict|content/,Av=e=>!!e&&e!==`none`,jv;function Mv(e){let t=Sv(e)?Iv(e):e;return Av(t.transform)||Av(t.translate)||Av(t.scale)||Av(t.rotate)||Av(t.perspective)||!Pv()&&(Av(t.backdropFilter)||Av(t.filter))||Ov.test(t.willChange||``)||kv.test(t.contain||``)}function Nv(e){let t=Rv(e);for(;Cv(t)&&!Fv(t);){if(Mv(t))return t;if(Dv(t))return null;t=Rv(t)}return null}function Pv(){return jv??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),jv}function Fv(e){return/^(html|body|#document)$/.test(vv(e))}function Iv(e){return yv(e).getComputedStyle(e)}function Lv(e){return Sv(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Rv(e){if(vv(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||wv(e)&&e.host||bv(e);return wv(t)?t.host:t}function zv(e){let t=Rv(e);return Fv(t)?(e.ownerDocument||e).body:Cv(t)&&Tv(t)?t:zv(t)}function Bv(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=zv(e),i=r===e.ownerDocument?.body,a=yv(r);if(i){let e=Vv(a);return t.concat(a,a.visualViewport||[],Tv(r)?r:[],e&&n?Bv(e):[])}else return t.concat(r,Bv(r,[],n))}function Vv(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Hv(e){let t=Iv(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=Cv(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=B_(n)!==a||B_(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function Uv(e){return Sv(e)?e:e.contextElement}function Wv(e){let t=Uv(e);if(!Cv(t))return H_(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=Hv(t),o=(a?B_(n.width):n.width)/r,s=(a?B_(n.height):n.height)/i;return(!o||!Number.isFinite(o))&&(o=1),(!s||!Number.isFinite(s))&&(s=1),{x:o,y:s}}var Gv=H_(0);function Kv(e){let t=yv(e);return!Pv()||!t.visualViewport?Gv:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function qv(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===yv(e)}function Jv(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=Uv(e),o=H_(1);t&&(r?Sv(r)&&(o=Wv(r)):o=Wv(e));let s=qv(a,n,r)?Kv(a):H_(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=yv(a),t=Sv(r)?yv(r):r,n=e,i=Vv(n);for(;i&&t!==n;){let e=Wv(i),t=i.getBoundingClientRect(),r=Iv(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=yv(i),i=Vv(n)}}return lv({width:u,height:d,x:c,y:l})}function Yv(e,t){let n=Lv(e).scrollLeft;return t?t.left+n:Jv(bv(e)).left+n}function Xv(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-Yv(e,n),y:n.top+t.scrollTop}}function Zv(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=bv(r),s=t?Dv(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=H_(1),u=H_(0),d=Cv(r);if((d||!a)&&((vv(r)!==`body`||Tv(o))&&(c=Lv(r)),d)){let e=Jv(r);l=Wv(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?Xv(o,c):H_(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function Qv(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function $v(e){let t=Lv(e),n=e.ownerDocument.body,r=z_(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=z_(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+Yv(e),o=-t.scrollTop;return Iv(n).direction===`rtl`&&(a+=z_(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}var ey=25;function ty(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=yv(e),a=bv(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!Pv()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if(Yv(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=ey&&(s-=o)}return{width:s,height:c,x:l,y:u}}function ny(e,t){let n=Jv(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=Wv(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function ry(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=ty(e,n,t);else if(t===`document`)r=$v(bv(e));else if(Sv(t))r=ny(t,n);else{let n=Kv(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return lv(r)}function iy(e,t){let n=t.get(e);if(n)return n;let r=Bv(e,[],!1).filter(e=>Sv(e)&&vv(e)!==`body`),i=null,a=Iv(e).position===`fixed`,o=a?Rv(e):e;for(;Sv(o)&&!Fv(o);){let e=Iv(o),t=Mv(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=Rv(o)}return t.set(e,r),r}function ay(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?Dv(t)?[]:iy(t,this._c):[].concat(n),r],o=ry(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=ry(t,a[e],i);s=z_(n.top,s),c=R_(n.right,c),l=R_(n.bottom,l),u=z_(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function oy(e){let{width:t,height:n}=Hv(e);return{width:t,height:n}}function sy(e,t,n){let r=Cv(t),i=bv(t),a=n===`fixed`,o=Jv(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=H_(0);if((r||!a)&&((vv(t)!==`body`||Tv(i))&&(s=Lv(t)),r)){let e=Jv(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=Yv(i));let l=i&&!r&&!a?Xv(i,s):H_(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function cy(e){return Iv(e).position===`static`}function ly(e,t){if(!Cv(e)||Iv(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return bv(e)===n&&(n=n.ownerDocument.body),n}function uy(e,t){let n=yv(e);if(Dv(e))return n;if(!Cv(e)){let t=Rv(e);for(;t&&!Fv(t);){if(Sv(t)&&!cy(t))return t;t=Rv(t)}return n}let r=ly(e,t);for(;r&&Ev(r)&&cy(r);)r=ly(r,t);return r&&Fv(r)&&cy(r)&&!Mv(r)?n:r||Nv(e)||n}var dy=async function(e){let t=this.getOffsetParent||uy,n=this.getDimensions,r=await n(e.floating);return{reference:sy(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function fy(e){return Iv(e).direction===`rtl`}var py={convertOffsetParentRelativeRectToViewportRelativeRect:Zv,getDocumentElement:bv,getClippingRect:ay,getOffsetParent:uy,getElementRects:dy,getClientRects:Qv,getDimensions:oy,getScale:Wv,isElement:Sv,isRTL:fy};function my(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function hy(e,t,n){let r=null,i,a=bv(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=V_(d),h=V_(a.clientWidth-(u+f)),g=V_(a.clientHeight-(d+p)),_=V_(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:z_(0,R_(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!my(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=yv(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function gy(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=Uv(e),u=i||a?[...l?Bv(l):[],...t?Bv(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?hy(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?Jv(e):null;c&&g();function g(){let t=Jv(e);h&&!my(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var _y=hv,vy=gv,yy=(e,t,n)=>{let r=new Map,i=n??{},a={...py,...i.platform,_c:r};return pv(e,t,{...i,platform:a})},by=typeof document<`u`?g.useLayoutEffect:function(){};function xy(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e==`function`&&e.toString()===t.toString())return!0;let n,r,i;if(e&&t&&typeof e==`object`){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(r=n;r--!==0;)if(!xy(e[r],t[r]))return!1;return!0}if(i=Object.keys(e),n=i.length,n!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!{}.hasOwnProperty.call(t,i[r]))return!1;for(r=n;r--!==0;){let n=i[r];if(!(n===`_owner`&&e.$$typeof)&&!xy(e[n],t[n]))return!1}return!0}return e!==e&&t!==t}function Sy(e){return typeof window>`u`?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function Cy(e,t){let n=Sy(e);return Math.round(t*n)/n}function wy(e){let t=g.useRef(e);return by(()=>{t.current=e}),t}function Ty(e){e===void 0&&(e={});let{placement:t=`bottom`,strategy:n=`absolute`,middleware:r=[],platform:i,elements:{reference:a,floating:o}={},transform:s=!0,whileElementsMounted:c,open:l}=e,[u,d]=g.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[f,p]=g.useState(r);xy(f,r)||p(r);let[m,h]=g.useState(null),[_,v]=g.useState(null),y=g.useCallback(e=>{e!==C.current&&(C.current=e,h(e))},[]),b=g.useCallback(e=>{e!==w.current&&(w.current=e,v(e))},[]),x=a||m,S=o||_,C=g.useRef(null),w=g.useRef(null),T=g.useRef(u),E=c!=null,D=wy(c),O=wy(i),ee=wy(l),k=g.useCallback(()=>{if(!C.current||!w.current)return;let e={placement:t,strategy:n,middleware:f};O.current&&(e.platform=O.current),yy(C.current,w.current,e).then(e=>{let t={...e,isPositioned:ee.current!==!1};te.current&&!xy(T.current,t)&&(T.current=t,du.flushSync(()=>{d(t)}))})},[f,t,n,O,ee]);by(()=>{l===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,d(e=>({...e,isPositioned:!1})))},[l]);let te=g.useRef(!1);by(()=>(te.current=!0,()=>{te.current=!1}),[]),by(()=>{if(x&&(C.current=x),S&&(w.current=S),x&&S){if(D.current)return D.current(x,S,k);k()}},[x,S,k,D,E]);let ne=g.useMemo(()=>({reference:C,floating:w,setReference:y,setFloating:b}),[y,b]),re=g.useMemo(()=>({reference:x,floating:S}),[x,S]),A=g.useMemo(()=>{let e={position:n,left:0,top:0};if(!re.floating)return e;let t=Cy(re.floating,u.x),r=Cy(re.floating,u.y);return s?{...e,transform:`translate(`+t+`px, `+r+`px)`,...Sy(re.floating)>=1.5&&{willChange:`transform`}}:{position:n,left:t,top:r}},[n,s,re.floating,u.x,u.y]);return g.useMemo(()=>({...u,update:k,refs:ne,elements:re,floatingStyles:A}),[u,k,ne,re,A])}var Ey=(e,t)=>{let n=vy(e);return{name:n.name,fn:n.fn,options:[e,t]}},Dy=(e,t)=>{let n=_y(e);return{name:n.name,fn:n.fn,options:[e,t]}},Oy=(e,t)=>{let n=e;return n===void 0&&(n=t===`dark`?`small`:`large`),n},ky=({id:e,delayMS:t=500,isLabel:n,isInitialVisible:r,content:i,refKey:a=`ref`,placement:o=`top`,fallbackPlacements:s,children:c,hasArrow:l=!0,size:u,type:d=`dark`,appendToNode:f,zIndex:p,isVisible:m,onFocus:h,onBlur:_,...v})=>{let y=(0,g.useContext)(Pn)||gr,b=(0,g.useRef)(null),x=(0,g.useRef)(null),{isVisible:S,getTooltipProps:C,getTriggerProps:w,openTooltip:T,closeTooltip:E}=A_({id:e,delayMilliseconds:t,isVisible:r,isLabel:n,triggerRef:b}),D=Eu(m,S),[O,ee]=Ga(y,o===`auto`?`top`:o,s),{refs:k,placement:te,update:ne,floatingStyles:{transform:re}}=Ty({platform:{...py,isRTL:()=>y.rtl},elements:{reference:b?.current,floating:x?.current},placement:O,middleware:o===`auto`?[Dy()]:[Ey({fallbackPlacements:ee})]});(0,g.useEffect)(()=>{let e;return D&&k.reference.current&&k.floating.current&&(e=gy(k.reference.current,k.floating.current,ne,{elementResize:typeof ResizeObserver==`function`})),()=>e&&e()},[D,k.reference,k.floating,ne]);let A=g.Children.only(c),ie=g.createElement(D_,{ref:x,style:{transform:re},$zIndex:p,"aria-hidden":!D},g.createElement(E_,Object.assign({$hasArrow:l,$placement:te,$size:Oy(u,d),$type:d},C({"aria-hidden":!D,onBlur:Tu(_,()=>E(0)),onFocus:Tu(h,T),...v})),i));return g.createElement(g.Fragment,null,(0,g.cloneElement)(A,w({...A.props,[a]:zd([b,A.ref?A.ref:null])})),f?(0,du.createPortal)(ie,f):ie)};ky.displayName=`Tooltip`,ky.propTypes={appendToNode:W.default.any,hasArrow:W.default.bool,delayMS:W.default.number,id:W.default.string,content:W.default.node.isRequired,placement:W.default.oneOf(M_),fallbackPlacements:W.default.arrayOf(W.default.oneOf(M_.filter(e=>e!==`auto`))),size:W.default.oneOf(N_),type:W.default.oneOf(P_),zIndex:W.default.oneOfType([W.default.number,W.default.string]),isInitialVisible:W.default.bool,isLabel:W.default.bool,refKey:W.default.string};var Ay=ky;Ay.Paragraph=O_,Ay.Title=k_;var jy=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M6.5 2.5V1c0-.3.2-.5.5-.5h2c.3 0 .5.2.5.5v1.5M3 2.5h10m-6.5 11v-8m3 8v-8m-6-1V15c0 .3.2.5.5.5h8c.3 0 .5-.2.5-.5V4.5`})]})),My=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`currentColor`,d:`M5.5 13a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm8 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-8 .9a.6.6 0 100 1.2.6.6 0 000-1.2zm8 0a.6.6 0 100 1.2.6.6 0 000-1.2zM15 2a1 1 0 01.965 1.262l-.037.11-2 5a1 1 0 01-.807.62L13 9H6c-.053 0-.105-.004-.156-.012L5.04 11h9.46a.5.5 0 01.09.992L14.5 12H5.039a1 1 0 01-.969-1.25l.04-.121.853-2.135L2.152.999.5 1A.5.5 0 01.008.59L0 .5A.5.5 0 01.41.008L.5 0h2a.5.5 0 01.43.245l.038.08L3.597 2H15zm0 1H4l2 5h7l2-5z`})]})),Ny=Qn,Py={titleFg:`#2f3941`,emphasis:`#2f3130`,primary:`#406cc4`,cardBorder:`#d8dcde`,buttonBorder:`#999b97`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},Fy={title:`See it handle a return`,subtitle:`Try asking it about a return, a refund, or an exchange.`,questions:[`Where is my refund?`,`Why is my refund smaller than my order total?`]},Iy=L`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Ly=L`
  from { opacity: 0; transform: translateY(10px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Ry=L`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`,zy=I.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 544px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${Py.blueBg};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Iy} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,By=I.button`
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 24px;
  background: transparent;
  color: ${Ny.grey[600]};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,Vy=I.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${Py.blueBg};
  border-bottom: 1px solid ${Py.cardBorder};
`,Hy=I.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Py.titleFg};
`,Uy=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Py.titleFg};
`,Wy=I.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  min-height: 380px;
  padding: 32px;
  overflow-y: auto;
`,Gy=I.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${Ly} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ky=I.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${Py.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${Ny.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,qy=I.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,Jy=I.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${Py.agentLabelFg};
`,Yy=I.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${Ny.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Py.agentBubbleFg};
`,Xy=I.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,Zy=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${Py.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${Py.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  animation: ${Ry} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>320+e*90}ms;

  &:hover {
    background: rgba(47, 49, 48, 0.05);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Qy=I.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,$y=I.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  padding: 12px 24px;
  border: 2px solid ${Py.inputFocusBorder};
  border-radius: 30px;
  background: ${Ny.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Py.inputPlaceholderFg};
`,eb=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 14px 20px;
  border: none;
  border-radius: 99px;
  background: ${Py.emphasis};
  color: ${Ny.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
`,tb=I.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${Py.blueBg};
`,nb=I.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,rb=I.button`
  border: none;
  background: transparent;
  color: ${Py.primary};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`,ib=I.button`
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${Py.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,ab=I.button`
  height: 32px;
  padding: 0 12px;
  border: 1px solid ${Py.buttonBorder};
  border-radius: 99px;
  background: ${Ny.white};
  color: ${Py.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`;function ob({test:e=Fy,onClose:t,onDoneForNow:n,onBackToWorkflow:r,onBuildNextWorkflow:i}){return(0,G.jsxs)(zy,{role:`dialog`,"aria-labelledby":`retail-test-agent-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,G.jsx)(By,{type:`button`,onClick:t,"aria-label":`Close`,children:(0,G.jsx)(Vd,{})}),(0,G.jsxs)(Vy,{children:[(0,G.jsx)(Hy,{id:`retail-test-agent-title`,children:e.title}),(0,G.jsx)(Uy,{children:e.subtitle})]}),(0,G.jsxs)(Wy,{children:[(0,G.jsxs)(Gy,{children:[(0,G.jsx)(Ky,{"aria-hidden":`true`}),(0,G.jsxs)(qy,{children:[(0,G.jsx)(Jy,{children:`AI agent`}),(0,G.jsx)(Yy,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,G.jsx)(Xy,{children:e.questions.map((e,t)=>(0,G.jsx)(Zy,{type:`button`,$index:t,children:e},e))}),(0,G.jsxs)(Qy,{children:[(0,G.jsx)($y,{children:`Ask AI agent a question`}),(0,G.jsx)(eb,{type:`button`,children:`Send`})]})]}),(0,G.jsxs)(tb,{children:[(0,G.jsx)(rb,{type:`button`,onClick:n||t,children:`I’m done for now`}),(0,G.jsxs)(nb,{children:[(0,G.jsx)(ib,{type:`button`,onClick:r,children:`Back`}),(0,G.jsx)(ab,{type:`button`,onClick:i,children:`Add more retail skills`})]})]})]})}var sb=Qn,Q={titleFg:`#2f3941`,bodyFg:`#68737d`,emphasis:`#2f3130`,primary:`#406cc4`,subtleBorder:`#eae9e8`,cardBorder:`#d8dcde`,headerBg:`#f7f7f7`,iconBg:`#e9ebed`,purpleBg:`#eee7f3`,tagBg:`#8d59b1`,success:`#4b7d04`,blueCard:`#edf7ff`,blueBorder:`#cce0f1`,dropBorder:`#8b8e89`,disabledFg:`#8b8e89`,disabledBg:`rgba(100, 104, 100, 0.08)`},cb=[{id:`returns`,title:`Returns, refunds, and exchanges`,preview:[{heading:`Eligibility & calculation`,steps:[{text:`Check return eligibility using store policies and item status. Show the customer financial outcomes after returns or exchanges.`},{enhanced:!0,addon:`revenue`,text:`If the customer would rather cancel than return, check whether the order can still be canceled and offer that first.`}]},{heading:`Exchanges`,steps:[{text:`Identify replacement items, verify availability, and calculate price or shipping differences.`,documentEnhanced:!0},{enhanced:!0,addon:`revenue`,text:`Offer an exchange or store credit before issuing a refund to the original payment method.`}]},{heading:`Refunds`,steps:[{text:`Confirm the refund destination, like store credit or original payment. Share deadlines, labels, and drop-off steps.`}]},{heading:`Replacement & escalation`,steps:[{enhanced:!0,addon:`photo-analysis`,text:`For damaged item claims, ask the customer for a photo and verify the damage before approving a replacement.`},{text:`Ship free replacements when appropriate. Create replacement orders, confirm shipping addresses, or escalate.`},{enhanced:!0,addon:`recurring-issues`,text:`Log the issue against the product and flag it when the same complaint keeps coming up.`}]},{heading:`Refund status`,steps:[{text:`Check whether the return shipped or arrived and if the refund is on time. Share the refund date and escalate overdue refunds.`}]}]},{id:`orders`,title:`Shopping Assistant`,description:`Let your AI agent help shoppers find the right products and buy with confidence. Start with the standard process and build on it with your own policies.`,doc:`updated-policy.docx`,hideArchive:!0,addOns:[{id:`revenue`,title:`Revenue protection`,description:`Add how it handles customers who want to cancel an order.`},{id:`fraud`,title:`Fraud identification`,description:`Add checks for orders a customer doesn’t recognize.`},{id:`recurring-issues`,title:`Recurring issues workflow`,description:`Add tracking for recurring complaints about the same product.`}],test:{title:`See it handle order changes`,subtitle:`Try asking it about changing or canceling an order.`,questions:[`Show me eco-friendly trail running shoes`,`Is this blender dishwasher safe?`,`What accessories work best with this camera?`]},preview:[{heading:`Proactive engagement`,body:`Monitor a shopper’s behavioral signals—such as extended dwell time, checkout hesitation, or zero search results—and initiate a contextual conversation before the buyer drops off.`},{heading:`Intent discovery`,body:`Understand what the customer is looking for`},{heading:`Product discovery`,body:`Products are surfaced based on the intent discovery step or based on the interest displayed by the customers in particular product pages.`},{heading:`Product comparison`,body:`This comparison is based on the information provided in the product description.`},{heading:`Product Q&A`,body:`Answer product specification questions.`},{heading:`Cart hesitation`,body:`Remove friction before checkout by answering questions regarding your products and policies, such as shipping, returns, cancellation, and payment.`},{heading:`Cross-sell`,body:`Only triggered after the customer has added products to cart. The products in the cart are used as context to surface complementary products for cross-selling opportunities.`}]},{id:`tracking`,title:`Order tracking and status`},{id:`fulfillment`,title:`Fulfillment and delivery issues`},{id:`billing`,title:`Billing and payments`},{id:`promos`,title:`Promotions and discounts`},{id:`technical`,title:`Software and technical support`},{id:`account`,title:`Account management`}],lb=`Let your AI agent check eligibility, process exchanges, and track refunds. Start with the standard process and build on it with your own policies.`,ub=[{id:`revenue`,title:`Revenue protection`,description:`Add how it handles customers who want to cancel instead of return.`},{id:`photo-analysis`,title:`Damaged product photo analysis`,description:`Add photo verification for damaged item claims.`},{id:`recurring-issues`,title:`Recurring issues workflow`,description:`Add tracking for recurring complaints about the same product.`}],db=`Refunds_SOP.docx`,fb=6e4,pb=1e4,mb=L`
  from { opacity: 0; }
  to { opacity: 1; }
`,hb=L`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,gb=I.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${mb} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_b=I.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 987px;
  max-width: calc(100vw - 48px);
  height: 708px;
  max-height: calc(100vh - 48px);
  background: ${sb.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${hb} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    height: auto;
    max-height: calc(100vh - 32px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,vb=I.div`
  display: flex;
  flex: 1;
  min-height: 0;

  @media (max-width: 860px) {
    flex-direction: column;
    overflow-y: auto;
  }
`,yb=I.div`
  display: flex;
  flex-direction: column;
  flex: 0 0 457px;
  min-width: 0;
  background: ${sb.white};

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,bb=I.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 40px 40px 24px;
`,xb=I.p`
  margin: 0 0 12px;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${Q.titleFg};
`,Sb=I.h2`
  margin: 0 0 12px;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Q.titleFg};
`,Cb=I.p`
  margin: 0 0 20px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Q.titleFg};
`,wb=I.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Tb=I.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${Q.primary}`:`1px solid ${Q.subtleBorder}`};
  border-radius: 8px;
  background: ${sb.white};
  text-align: left;
  cursor: pointer;
`,Eb=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${({$added:e})=>e?`#d9ecfc`:Q.iconBg};
  color: ${Q.emphasis};
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
  }
`,Db=I.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
  color: #293239;

  &::before {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #038153;
  }
`,Ob=I.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,kb=I.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Q.emphasis};
`,Ab=I.p`
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  letter-spacing: -0.154px;
  color: ${Q.titleFg};
`,jb=I.p`
  margin: -8px 0 16px;
  font-size: 12px;
  line-height: 16px;
  color: ${Q.bodyFg};
`,Mb=I.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 64px;
  margin-bottom: 20px;
  padding: 16px;
  border: 1px dashed ${({$active:e})=>e?Q.primary:Q.dropBorder};
  border-radius: 8px;
  background: ${({$active:e})=>e?`#f3f6fb`:sb.white};
  color: #646864;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  text-align: center;
  cursor: pointer;
`,Nb=L`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,Pb=I.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  margin-bottom: 20px;
  pointer-events: none;
`,Fb=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
`,Ib=I.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: ${Q.emphasis};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${Nb} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`,Lb=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Q.titleFg};
`,Rb=I.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  margin-bottom: 20px;
  padding: 0 12px;
  border: 1px solid ${Q.subtleBorder};
  border-radius: 8px;
  background: ${sb.white};
`,zb=I.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Q.titleFg};
`,Bb=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${Q.emphasis};
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
  }
`,Vb=I.div`
  position: relative;
  z-index: 1;
  pointer-events: auto;
`,Hb=I.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  margin-bottom: 8px;
  padding: 12px;
  border: 1px solid ${Q.blueBorder};
  border-radius: 8px;
  background: ${Q.blueCard};
  cursor: pointer;
`,Ub=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  border: 1.5px solid ${({$checked:e})=>e?Q.primary:`#68737d`};
  border-radius: 4px;
  background: ${({$checked:e})=>e?Q.primary:sb.white};
  box-sizing: border-box;
  color: ${sb.white};

  svg {
    width: 10px;
    height: 10px;
  }
`,Wb=I.span`
  display: block;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Q.titleFg};
`,Gb=I.span`
  display: block;
  margin-top: 4px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Q.titleFg};
`,Kb=I.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 0 0 80px;
  gap: 12px;
  height: 80px;
  padding: 0 40px;
  border-top: 1px solid ${Q.subtleBorder};
  background: ${sb.white};
`,qb=I.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Jb=I.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${Q.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Yb=I.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: ${Q.emphasis};
  color: ${sb.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
`,Xb=I.button`
  height: 40px;
  padding: 0 16px;
  border: 1px solid #999b97;
  border-radius: 99px;
  background: ${sb.white};
  color: ${Q.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Zb=I.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: ${Q.disabledBg};
  color: ${Q.disabledFg};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: default;
  pointer-events: none;
`,Qb=I.span`
  display: inline-flex;
`,$b=I.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  padding: 32px;
  background: ${Q.purpleBg};
`,ex=I.button`
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 24px;
  background: transparent;
  color: ${sb.grey[600]};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,tx=I.span`
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${Q.tagBg};
  color: ${sb.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
`,nx=I.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin-top: 20px;
  background: ${sb.white};
  border: 1px solid ${Q.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,rx=I.div`
  padding: 12px 24px;
  background: ${Q.headerBg};
  border-bottom: 1px solid ${Q.cardBorder};
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Q.titleFg};
`,ix=I.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px 32px;
`,ax=I.div`
  & + & {
    margin-top: 28px;
  }
`,ox=I.h3`
  margin: 0 0 4px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  color: #293239;
`,sx=I.p`
  margin: 0;
  color: #293239;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
`,cx=I.ul`
  margin: 0;
  padding-left: 20px;
  color: #293239;
  font-size: 14px;
  line-height: 25px;
  letter-spacing: -0.154px;

  strong {
    font-weight: 700;
  }
`,lx=L`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`,ux=I.li`
  color: ${({$enhanced:e})=>e?Q.success:`#293239`};

  ${({$enhanced:e})=>e&&F`
      animation: ${lx} 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,dx=I.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: ${Q.headerBg};
  border-top: 1px solid ${Q.subtleBorder};
`,fx=I.button`
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${Q.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
`,px=I.span`
  color: #228f67;
`,mx=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 88px;
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: ${({$inactive:e})=>e?Q.disabledBg:Q.success};
  color: ${({$inactive:e})=>e?Q.disabledFg:sb.white};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: ${({$loading:e,$inactive:t})=>e?`progress`:t?`default`:`pointer`};

  &:disabled {
    cursor: ${({$loading:e})=>e?`progress`:`default`};
  }
`,hx=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 16px;
`,gx=I.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${sb.white};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${Nb} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`;function _x({workflow:e,addons:t,docState:n,onPublish:r,isPublishing:i,isPublished:a}){let o=e.preview||[{heading:e.title,steps:[{text:`This retail workflow is ready to customize.`}]}];return(0,G.jsxs)(nx,{children:[(0,G.jsx)(rx,{children:e.title}),(0,G.jsx)(ix,{children:o.map(e=>{let r=e.steps?.filter(e=>!e.enhanced||t?.[e.addon]);return(0,G.jsxs)(ax,{children:[(0,G.jsx)(ox,{children:e.heading}),e.body?(0,G.jsx)(sx,{children:e.body}):(0,G.jsx)(cx,{children:r.map(t=>(0,G.jsxs)(ux,{$enhanced:!!t.enhanced,children:[t.text,t.documentEnhanced&&n===`ready`?(0,G.jsxs)(px,{children:[` `,`{Added from uploaded document crawl.}`]}):null]},`${e.heading}-${e.steps.indexOf(t)}`))})]},e.heading)})}),(0,G.jsxs)(dx,{children:[(0,G.jsx)(fx,{type:`button`,style:e.hideArchive?{visibility:`hidden`}:void 0,children:`Archive`}),(0,G.jsx)(mx,{type:`button`,onClick:r,disabled:i||a,$loading:i,$inactive:a,"aria-busy":i,"aria-label":i?`Saving`:a?`Saved`:`Save`,children:i?(0,G.jsxs)(hx,{"aria-hidden":`true`,children:[(0,G.jsx)(gx,{}),(0,G.jsx)(gx,{}),(0,G.jsx)(gx,{})]}):`Save`})]})]})}function vx({docName:e,docState:t,isDragOver:n,onPopulate:r,onClear:i,onDragOver:a,onDragLeave:o,onDrop:s}){return t===`processing`?(0,G.jsxs)(Pb,{role:`status`,"aria-live":`polite`,children:[(0,G.jsxs)(Fb,{"aria-hidden":`true`,children:[(0,G.jsx)(Ib,{}),(0,G.jsx)(Ib,{}),(0,G.jsx)(Ib,{})]}),(0,G.jsx)(Lb,{children:`This may take a few minutes. You can keep building out your agent.`})]}):t===`ready`?(0,G.jsxs)(Rb,{children:[(0,G.jsx)(Bd,{"aria-hidden":`true`}),(0,G.jsx)(zb,{children:e}),(0,G.jsx)(Bb,{type:`button`,onClick:i,"aria-label":`Remove ${e}`,children:(0,G.jsx)(jy,{})})]}):(0,G.jsx)(Mb,{type:`button`,$active:n,onClick:r,onDragOver:a,onDragLeave:o,onDrop:s,children:`Drag and drop policies here.`})}function yx({onClose:e,onComplete:t,onDoneForNow:n}){let[r,i]=(0,g.useState)(1),[a,o]=(0,g.useState)(cb[0].id),[s,c]=(0,g.useState)({}),[l,u]=(0,g.useState)({}),[d,f]=(0,g.useState)(!1),[p,m]=(0,g.useState)([]),[h,_]=(0,g.useState)([]),[v,y]=(0,g.useState)(`workflows`),[x,S]=(0,g.useState)(!1),C=(0,g.useRef)([]),w=(0,g.useRef)(()=>{}),T=cb.find(e=>e.id===a)||cb[0],E=T.addOns||ub,D=s[a]||{},O=l[a]||`empty`,ee=p.includes(a),k=h.includes(a),te=(e,t)=>u(n=>({...n,[e]:t})),ne=()=>{x?t?.():e?.()};w.current=ne,(0,g.useEffect)(()=>{let e=e=>{e.key===`Escape`&&w.current()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,g.useEffect)(()=>()=>{C.current.forEach(e=>window.clearTimeout(e))},[]);let re=e=>{c(t=>{let n=t[a]||{};return{...t,[a]:{...n,[e]:!n[e]}}})},A=()=>{let e=a;f(!1),te(e,`processing`);let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?800:b(fb),n=window.setTimeout(()=>{u(t=>t[e]===`processing`?{...t,[e]:`ready`}:t)},t);C.current.push(n)};return(0,du.createPortal)((0,G.jsx)(gb,{onMouseDown:ne,children:v===`test`?(0,G.jsx)(ob,{test:T.test,onClose:ne,onDoneForNow:()=>{n?n():ne()},onBackToWorkflow:()=>y(`workflows`),onBuildNextWorkflow:()=>{let e=a;S(!0),m(t=>t.includes(e)?t:[...t,e]);let t=cb.findIndex(t=>t.id===e);o(cb[Math.min(t+1,cb.length-1)].id),i(1),y(`workflows`)}}):(0,G.jsxs)(_b,{role:`dialog`,"aria-labelledby":`retail-workflows-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,G.jsxs)(vb,{children:[(0,G.jsx)(yb,{children:(0,G.jsxs)(bb,{children:[(0,G.jsxs)(xb,{children:[`Step `,r,` of 2`]}),r===1?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Sb,{id:`retail-workflows-title`,children:`Give it some retail skills`}),(0,G.jsx)(Cb,{children:`Show your AI agent how to handle your most common retail requests.`}),(0,G.jsx)(wb,{children:cb.map(e=>{let t=p.includes(e.id);return(0,G.jsxs)(Tb,{type:`button`,$selected:e.id===a,onClick:()=>{o(e.id),e.preview&&i(2)},children:[(0,G.jsx)(Eb,{"aria-hidden":`true`,$added:t,children:t?(0,G.jsx)(My,{}):(0,G.jsx)(Bd,{})}),(0,G.jsxs)(Ob,{children:[(0,G.jsx)(kb,{children:e.title}),t?(0,G.jsx)(Db,{children:`Added`}):null]})]},e.id)})})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Sb,{id:`retail-workflows-title`,children:T.stepTitle||T.title}),(0,G.jsx)(Cb,{children:T.description||lb}),(0,G.jsx)(Ab,{children:`Add your policies (optional)`}),(0,G.jsx)(jb,{children:`Give it existing documentation so it does it your way.`}),(0,G.jsx)(vx,{docName:T.doc||db,docState:O,isDragOver:d,onPopulate:A,onClear:()=>{te(a,`empty`)},onDragOver:e=>{e.preventDefault(),f(!0)},onDragLeave:()=>f(!1),onDrop:e=>{e.preventDefault(),A()}}),(0,G.jsxs)(Vb,{children:[(0,G.jsx)(Ab,{children:`Add related workflows (optional)`}),(0,G.jsx)(Cb,{children:`Get your AI agent to handle more.`}),E.map(e=>{let t=!!D[e.id];return(0,G.jsxs)(Hb,{role:`checkbox`,"aria-checked":t,tabIndex:0,onClick:()=>re(e.id),onKeyDown:t=>{(t.key===` `||t.key===`Enter`)&&(t.preventDefault(),re(e.id))},children:[(0,G.jsx)(Ub,{$checked:t,"aria-hidden":`true`,children:t?(0,G.jsx)(Kd,{}):null}),(0,G.jsxs)(`span`,{children:[(0,G.jsx)(Wb,{children:e.title}),(0,G.jsx)(Gb,{children:e.description})]})]},e.id)})]})]})]})}),(0,G.jsxs)($b,{children:[(0,G.jsx)(ex,{type:`button`,onClick:ne,"aria-label":`Close`,children:(0,G.jsx)(Vd,{})}),(0,G.jsx)(tx,{children:`Retail workflow`}),(0,G.jsx)(_x,{workflow:T,addons:D,docState:O,onPublish:()=>{if(p.includes(a)||h.includes(a))return;let e=a;_(t=>t.includes(e)?t:[...t,e]);let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?800:b(pb),n=window.setTimeout(()=>{m(t=>t.includes(e)?t:[...t,e]),_(t=>t.filter(t=>t!==e))},t);C.current.push(n)},isPublishing:k,isPublished:ee})]})]}),(0,G.jsxs)(Kb,{children:[(0,G.jsx)(Jb,{type:`button`,onClick:ne,children:`Close`}),(0,G.jsx)(qb,{children:r===1?(0,G.jsx)(Yb,{type:`button`,onClick:()=>i(2),children:`Next`}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Jb,{type:`button`,onClick:()=>i(1),children:`Back`}),ee?(0,G.jsx)(Xb,{type:`button`,onClick:()=>{S(!0),y(`test`)},children:`Test your AI agent again`}):(0,G.jsx)(Ay,{content:`Please save before testing in your AI agent.`,placement:`top`,type:`dark`,zIndex:1100,children:(0,G.jsx)(Qb,{children:(0,G.jsx)(Zb,{type:`button`,disabled:!0,children:`Test your AI agent again`})})})]})})]})]})}),document.body)}var bx=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:1.25,d:`M3 9l3 3 7-7`})]})),xx=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M1.74 3.86c.56-.84 1.28-1.56 2.12-2.12M.65 9.51C.55 9.02.5 8.52.5 8c0-.51.05-1.01.15-1.5m3.21 7.75a7.474 7.474 0 01-2.11-2.12m7.76 3.22c-.49.1-.99.15-1.51.15-.51 0-1.02-.05-1.5-.15m7.76-3.21c-.56.84-1.28 1.56-2.12 2.12m3.21-7.76c.1.48.15.99.15 1.5s-.05 1.02-.15 1.5m-3.22-7.76c.84.56 1.57 1.28 2.13 2.12M6.5.65C6.98.55 7.49.5 8 .5s1.02.05 1.5.15`})]})),Sx=``+new URL(`retail-done-illustration-C1JnXxge.png`,import.meta.url).href,Cx=[`Set up support channels`,`Added automated refund workflows`,`Added order management and tracking`,`Added returns and exchanges workflows`],wx=[`Expand knowledge base`,`Add more automated retail workflows`],Tx=L`
  from { opacity: 0; }
  to { opacity: 1; }
`,Ex=L`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Dx=I.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${Tx} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ox=I.div`
  display: flex;
  flex-direction: column;
  width: 1020px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: #fff;
  border: 1px solid #dcdcda;
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Ex} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,kx=I.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 448px;
  background: #eff9e6;
  overflow: hidden;
`,Ax=I.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 410px;
  max-width: 100%;
  padding: 48px 40px;
  flex-shrink: 0;
`,jx=I.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: #2f3941;
`,Mx=I.p`
  margin: 0 0 32px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`,Nx=I.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,Px=I.li`
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-weight: ${({$done:e})=>e?600:400};
  color: #2f3941;
`,Fx=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #038153;
  color: #fff;

  svg {
    width: 16px;
    height: 16px;
  }
`,Ix=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: #87929d;

  svg {
    width: 20px;
    height: 20px;
  }
`,Lx=I.img`
  position: absolute;
  top: 52px;
  left: 400px;
  width: 590px;
  height: auto;
  pointer-events: none;
  user-select: none;

  @media (max-width: 900px) {
    display: none;
  }
`,Rx=I.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 24px 48px 24px 40px;
  background: #fff;
`,zx=I.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  max-width: 562px;
  margin-right: auto;
`,Bx=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: #2f3941;
`,Vx=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`,Hx=I.button`
  flex-shrink: 0;
  height: 40px;
  padding: 0 16px;
  border: 1px solid #999b97;
  border-radius: 99px;
  background: #fff;
  color: #2f3130;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Ux=I.button`
  flex-shrink: 0;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: #2f3130;
  color: #fff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background: #1f2120;
  }
`;function Wx({onSeePlans:e,onKeepExploring:t,onClose:n}){let r=(0,g.useRef)(n);return r.current=n,(0,g.useEffect)(()=>{let e=e=>{e.key===`Escape`&&r.current?.()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,du.createPortal)((0,G.jsx)(Dx,{onMouseDown:n,children:(0,G.jsxs)(Ox,{role:`dialog`,"aria-labelledby":`retail-done-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,G.jsxs)(kx,{children:[(0,G.jsxs)(Ax,{children:[(0,G.jsx)(jx,{id:`retail-done-title`,children:`Look at that, you built an AI agent`}),(0,G.jsx)(Mx,{children:`See how quick that was? You can always change things in the Admin Center later on.`}),(0,G.jsxs)(Nx,{children:[Cx.map(e=>(0,G.jsxs)(Px,{$done:!0,children:[(0,G.jsx)(Fx,{"aria-hidden":`true`,children:(0,G.jsx)(bx,{})}),e]},e)),wx.map(e=>(0,G.jsxs)(Px,{children:[(0,G.jsx)(Ix,{"aria-hidden":`true`,children:(0,G.jsx)(xx,{})}),e]},e))]})]}),(0,G.jsx)(Lx,{src:Sx,alt:``})]}),(0,G.jsxs)(Rx,{children:[(0,G.jsxs)(zx,{children:[(0,G.jsx)(Bx,{children:`Great progress, there’s more to see ahead`}),(0,G.jsx)(Vx,{children:`Everything you’ve done is safely saved. You can go forth and explore Zendesk and when you’re ready to improve your AI agent, jumping back in will be smooth and easy.`})]}),(0,G.jsx)(Hx,{type:`button`,onClick:e,children:`See plan options`}),(0,G.jsx)(Ux,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})}),document.body)}var Gx=Qn,$={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},Kx=Gx.white,qx=Gx.white;Gx.white,Gx.white;var Jx=`cubic-bezier(0.16, 1, 0.3, 1)`,Yx=`cubic-bezier(0.33, 0, 0.2, 1)`,Xx=360,Zx=720,Qx=1e3,$x=216,eS=392,tS=`100%`,nS=Kn`
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]),
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):hover,
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus,
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus-visible,
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):active {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    outline: none !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='primary']:hover {
    background: #1f2120 !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='basic']:hover {
    background: rgba(47, 49, 48, 0.08) !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='share-email']:hover {
    background: rgba(47, 49, 48, 0.04) !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='purple-glow']:hover::before {
    opacity: 1 !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='copilot-prompt']:hover::before {
    opacity: 1 !important;
  }
`;L`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;var rS=L`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,iS=L`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,aS=560,oS=L`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,sS=L`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,cS=L`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,lS=L`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,uS=L`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,dS=I.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${Gx.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`,fS=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,pS=I.section`
  margin-bottom: 40px;
`,mS=I.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,hS=I(gu)`
  width: 18px;
  height: 18px;
  color: ${$.accent};
  flex-shrink: 0;
`,gS=I.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,_S=I.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${$.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.15s ease;

  /* Cursor-following purple glow, revealed on hover (defaults to pill center). */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      120px circle at var(--glow-x, 50%) var(--glow-y, 50%),
      rgba(141, 89, 177, 0.32),
      rgba(169, 192, 240, 0.16) 45%,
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
    transition: none;

    &::before {
      transition: none;
    }
  }
`;function vS(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function yS({children:e}){let t=vS();return(0,G.jsx)(_S,{type:`button`,onMouseMove:t,children:e})}var bS=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${$.accent};

  svg {
    width: 16px;
    height: 16px;
  }
`;function xS({children:e,icon:t,...n}){let r=vS();return(0,G.jsxs)(_S,{type:`button`,onMouseMove:r,...n,children:[t&&(0,G.jsx)(bS,{children:(0,G.jsx)(t,{"aria-hidden":`true`})}),e]})}var SS=I.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${Gx.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      120px circle at var(--glow-x, 50%) var(--glow-y, 50%),
      rgba(255, 255, 255, 0.32),
      rgba(169, 192, 240, 0.22) 45%,
      rgba(141, 89, 177, 0) 70%
    );
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &::before {
      transition: none;
    }
  }
`;function CS({children:e,icon:t,...n}){return(0,G.jsxs)(SS,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,G.jsx)(t,{"aria-hidden":`true`}),e]})}var wS=I.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`,TS=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ES=I.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,DS=I.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,OS=I.div`
  height: 100%;
  background: ${$.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,kS=I(mo)`
  && {
    margin: 0;
    color: ${$.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,AS=I.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${Gx.white};
  border-radius: 16px;
  /* Allow AI glow blobs to extend past the left card edge. */
  overflow: visible;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,jS=I.div`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${$.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${Gx.white};
  /* Glow sits at the left edge; don't clip horizontally. */
  overflow-x: visible;
  overflow-y: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${$.cardBorder};
    border-bottom: none;
  }
`,MS=I.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
`,NS=I.div`
  position: absolute;
  left: 0;
  width: ${tS};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?qx:Kx};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${Xx}ms ${Jx},
    height ${Xx}ms ${Jx};

  ${({$wiping:e})=>e&&F`
      animation: ${rS} ${Zx}ms ${Yx} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,PS=I.div`
  display: flex;
  flex-direction: column;
  gap: ${({$open:e})=>e?`32px`:`0`};
  position: relative;
  overflow: visible;
  padding: ${({$open:e})=>e?`24px 20px 32px`:`20px`};
  min-height: ${({$open:e})=>`auto`};
  box-sizing: border-box;
  justify-content: ${({$open:e})=>e?`flex-start`:`center`};
  border-bottom: 1px solid
    ${({$open:e})=>e?$.inputBorder:$.cardBorder};
  background: transparent;

  /* Row fill sits below card-level AI glow overlay. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${Gx.white};
    z-index: 0;
    pointer-events: none;
  }

  & > * {
    position: relative;
    z-index: 2;
  }

  opacity: ${({$hidden:e})=>+!e};

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 480px) {
    padding: 16px;
    min-height: auto;
  }
`,FS=I.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${$x}px;
  height: ${$x}px;
  pointer-events: none;
  z-index: 1;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,IS=I.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  color: ${$.linkFg};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:hover {
    color: #305aa8;
  }
`,LS=I.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${iS} ${Xx}ms ${Jx} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,RS=I.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${Xx}ms ${Jx};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,zS=I.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 32px;
`,BS=I.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${iS} ${Xx}ms ${Jx} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,VS=I.span`
  display: inline-flex;
  transition: transform ${Xx}ms ${Jx};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,HS=I.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&F`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,US=I.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,WS=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  cursor: pointer;
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;

  svg {
    width: 20px;
    height: 20px;
    color: ${({$done:e})=>e?$.successFg:Gx.grey[600]};
  }

  ${({$done:e})=>e&&F`
      animation: ${uS} 0.32s ${Jx} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,GS=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  margin-left: auto;
  flex-shrink: 0;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${Gx.grey[600]};
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,KS=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,qS=I(KS)`
  height: 40px;
  padding: 10px 16px;
  background: ${$.emphasis};
  color: ${Gx.white};
`,JS=I(KS)`
  background: transparent;
  color: ${$.emphasis};
`,YS=I.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${Gx.white};
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${$.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,XS=I.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,ZS=I.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.emphasis};
  white-space: nowrap;
`,QS=I.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${$.eyebrowFg};
  white-space: nowrap;
`,$S=L`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,eC=L`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,tC=I.div`
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 10000;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: min(360px, calc(100vw - 48px));
  padding: 16px 40px 16px 12px;
  border: 1px solid #dcdcda;
  border-radius: 16px;
  background: ${Gx.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?F`
          ${eC} 0.22s ease-in both
        `:F`
          ${$S} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,nC=I.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${$.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,rC=I.div`
  flex: 1 1 0;
  min-width: 0;
`,iC=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.successFg};
`,aC=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${$.emphasis};
`,oC=I.button`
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
  color: ${Gx.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,sC=3200,cC=220;function lC({onDismiss:e}){let[t,n]=(0,g.useState)(!1);return(0,g.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),sC);return()=>window.clearTimeout(e)},[]),(0,g.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,cC);return()=>window.clearTimeout(n)},[t,e]),(0,G.jsxs)(tC,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,G.jsx)(nC,{"aria-hidden":`true`,children:(0,G.jsx)(Wd,{})}),(0,G.jsxs)(rC,{children:[(0,G.jsx)(iC,{children:`Copied email to clipboard`}),(0,G.jsx)(aC,{children:`Send an email to see how your support is shaping up`})]}),(0,G.jsx)(oC,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,G.jsx)(Vd,{})})]})}var uC={primary:qS,basic:JS};function dC(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,G.jsx)(CS,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,G.jsx)(xS,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,G.jsxs)(YS,{type:`button`,onClick:e.onClick,...t,children:[(0,G.jsx)(y_,{"aria-hidden":`true`}),(0,G.jsxs)(XS,{children:[(0,G.jsx)(ZS,{children:e.label}),(0,G.jsx)(QS,{children:e.sublabel})]})]},e.label);let n=uC[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,G.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,G.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,G.jsx)(i,{"aria-hidden":`true`})]},e.label)}function fC(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,G.jsxs)(mC,{children:[t&&(0,G.jsxs)(hC,{children:[(0,G.jsx)(gC,{children:`For admins like you`}),dC(t)]}),n&&(0,G.jsxs)(hC,{children:[(0,G.jsx)(gC,{children:`For your team`}),dC(n)]})]})}var pC=(0,g.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},m=(0,G.jsxs)(US,{"data-accordion-chrome":!0,$open:t,children:[t?(0,G.jsx)(go,{isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,G.jsx)(ho,{style:{margin:0,color:$.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,G.jsx)(mo,{style:{margin:0,color:$.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,G.jsxs)(PS,{ref:d,"data-v6-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,G.jsxs)(HS,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,G.jsx)(WS,{"data-accordion-control":!0,$done:n,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},onKeyDown:e=>p(e,e=>{n?t?u(e):l():u(e)}),"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,G.jsx)(Ud,{"aria-hidden":`true`}):(0,G.jsx)(v_,{"aria-hidden":`true`})}),m,(0,G.jsx)(GS,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l()},onKeyDown:e=>p(e,()=>l()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,G.jsx)(VS,{$open:t,"aria-hidden":`true`,children:(0,G.jsx)(fu,{})})})]}),(0,G.jsx)(RS,{$open:t,children:(0,G.jsxs)(zS,{children:[t&&s.length>0&&(0,G.jsx)(BS,{children:c===`copilot-columns`?fC(s):s.map(e=>dC(e))}),t&&(0,G.jsx)(LS,{children:(0,G.jsx)(IS,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),mC=I.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,hC=I.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,gC=I.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.emphasis};
`,_C=I.div`
  position: relative;
  flex: 0 0 ${eS}px;
  width: ${eS}px;
  min-width: ${eS}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border: 1px solid ${$.visualBorder};
  border-left: none;
  border-radius: 0 16px 16px 0;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-width: 0;
    border-radius: 0 0 16px 16px;
    border-left: 1px solid ${$.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,vC=I.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${aS}ms ${Jx}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,yC=I.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,bC=I.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?F`${e} ${Xx}ms ${Jx} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function xC(e,t){return e&&t?$.green100:$.blue200}var SC=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],CC={"ai-agent":$h,knowledge:tg,"retail-workflows":rg,copilot:x_,default:f_},wC={"ai-agent":eg,knowledge:ng,"retail-workflows":ig,copilot:`Copilot knowledge illustration`},TC=`support@joescoffee.zendesk.com`;function EC(e){return e?[{label:`Ask AI agent customer questions`,icon:p_,variant:`primary`}]:[{label:`Create an AI agent`,icon:p_,variant:`primary`}]}function DC(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function OC(e){return e?`Your AI agent can handle retail requests from start to finish.`:`Show your AI agent how to handle returns, orders, deliveries, and more.`}function kC(e,t=!1){return e.id===`ai-agent`?DC(t):e.id===`retail-workflows`?OC(t):e.description}var AC=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:p_,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:m_,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`retail-workflows`,title:`Give it some retail skills`,description:`Show your AI agent how to handle returns, orders, deliveries, and more.`,actions:[{label:`Add retail workflows`,icon:h_,variant:`primary`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:g_,variant:`primary`},{label:`Share support email`,sublabel:TC,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:__,variant:`primary`}]}],jC=AC.length;function MC(e){return e?AC.findIndex(t=>t.id===e):-1}function NC(e){return e===`knowledge`}function PC(e){return e===`copilot`}var FC=`idle`;function IC(e,t){return e&&t?t:FC}function LC(e){return e===FC?b_:CC[e]||CC.default}function RC(e,t){let n=LC(e);return e!==`retail-workflows`||!n||!t?n:`${n}${n.includes(`?`)?`&`:`?`}play=${t}`}function zC(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v6-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function BC({aiGlowOpen:e,openRowDone:t}){return e?(0,G.jsx)(FS,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,G.jsx)(`img`,{src:t?S_:C_,alt:``})}):null}function VC({taskId:e,active:t,done:n}){let r=IC(t,e),i=(0,g.useRef)(r),a=(0,g.useRef)(!0),o=(0,g.useRef)(+(r===`retail-workflows`)),s=(0,g.useRef)(r);r===`retail-workflows`&&s.current!==r&&(o.current+=1),s.current=r;let[c,l]=(0,g.useState)(!1),[u,d]=(0,g.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,g.useEffect)(()=>{l(!0)},[]),(0,g.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=MC(e===FC?null:e),n=MC(r===FC?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),d({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===FC});let s=window.setTimeout(()=>{d({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},Xx);return()=>window.clearTimeout(s)},[r]);let f=xC(t,n),p=u.incomingVisualKey??r,m=p===FC,h=NC(p),_=PC(p),v=u.direction>0?oS:sS,y=u.direction>0?cS:lS;return(0,G.jsxs)(_C,{"aria-hidden":`true`,children:[(0,G.jsx)(vC,{$color:f,$animate:c}),(0,G.jsxs)(yC,{children:[u.outgoingVisualKey&&(0,G.jsx)(bC,{$layered:!0,$idleVisual:u.outgoingVisualKey===FC,$copilotVisual:PC(u.outgoingVisualKey),$knowledgeVisual:NC(u.outgoingVisualKey),$animation:y,src:RC(u.outgoingVisualKey,o.current),alt:``},u.outgoingVisualKey),p&&(0,G.jsx)(bC,{$layered:!!u.outgoingVisualKey,$idleVisual:m,$copilotVisual:_,$knowledgeVisual:h,$animation:u.outgoingVisualKey||u.animateEnter?v:void 0,src:RC(p,o.current),alt:m?``:wC[p]??``},p===`retail-workflows`?`${p}-${o.current}`:p)]})]})}function HC(){let e=AC[0];return(0,G.jsx)(pC,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:kC(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function UC({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,g.useRef)(e).current,a=r&&!i,[o,s]=(0,g.useState)(()=>r?null:AC[0].id),[c,l]=(0,g.useState)({}),[u,d]=(0,g.useState)(null),[f,p]=(0,g.useState)(null),[m,h]=(0,g.useState)(!1),_=(0,g.useRef)(c),v=(0,g.useRef)(0),y=(0,g.useRef)(null),[b,x]=(0,g.useState)(null),[S,C]=(0,g.useState)(null),w=(0,g.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),T=(0,g.useCallback)(()=>{let e=y.current,{openRowGradient:t,aiGlowOpen:n}=zC(e,o);x(t),C(n)},[o]);(0,g.useEffect)(()=>{_.current=c},[c]),(0,g.useEffect)(()=>()=>window.clearTimeout(v.current),[]),(0,g.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),Zx);return()=>window.clearTimeout(e)},[u]),(0,g.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let E=o?w(o):!1,D=e=>{s(t=>t===e?null:e)},O=(0,g.useCallback)(e=>{_.current[e]||(s(e),d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(v.current),v.current=window.setTimeout(()=>{let t=_.current,n=AC.findIndex(t=>t.id===e),r=[...AC.slice(n+1),...AC.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},Qx))},[]),ee=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(v.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}O(e)},k=()=>p(null),te=()=>{p(null),O(`retail-workflows`)},ne=()=>{p(null),oe(!0)},re=AC.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),A=re===jC,[ie,ae]=(0,g.useState)(!1),[j,oe]=(0,g.useState)(!1),[M,se]=(0,g.useState)(null),[ce,le]=(0,g.useState)(!1),[ue,de]=(0,g.useState)(!1),fe=(0,g.useRef)(!1);(0,g.useEffect)(()=>{A&&!fe.current&&(fe.current=!0,ae(!0))},[A]);let pe=(0,g.useCallback)(()=>{ae(!1),se(`success`),le(!0)},[]),me=(0,g.useCallback)(()=>{oe(!1),se(`retail`),le(!0)},[]),he=(0,g.useCallback)(()=>{oe(!1),O(`retail-workflows`)},[O]),ge=(0,g.useCallback)(()=>{ae(!1),de(!0)},[]),N=(0,g.useCallback)(()=>{le(!1),M===`retail`?oe(!0):ae(!0),se(null)},[M]),_e=(0,g.useCallback)(()=>{le(!1),de(!0)},[]);(0,g.useLayoutEffect)(()=>{T();let e=y.current;if(!e)return;let t=o?e.querySelector(`[data-v6-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(T);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,T),()=>{n.disconnect(),window.removeEventListener(`resize`,T)}},[o,T,i,t,u,c]);let ve=(0,g.useCallback)(async()=>{try{await navigator.clipboard.writeText(TC)}catch{let e=document.createElement(`textarea`);e.value=TC,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),ye=(0,g.useCallback)(()=>h(!1),[]),be=(e,t=!1)=>(e.id===`ai-agent`?EC(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`retail-workflows`&&t.label===`Add retail workflows`?{...t,onClick:()=>p(`retail-workflows`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:ve}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),xe=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,G.jsx)(pC,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:kC(e,!1),actions:be(e,!1),actionsLayout:e.layout,onToggle:()=>D(e.id),onToggleDone:t=>ee(e.id,t)},e.id);if(s&&i)return(0,G.jsx)(pC,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:kC(e,!0),actions:be(e,!0),actionsLayout:e.layout,onToggle:()=>D(e.id),onToggleDone:t=>ee(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?w(`ai-agent`):!!c[e.id];return(0,G.jsx)(pC,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:kC(e,d),actions:be(e,d),actionsLayout:e.layout,onToggle:()=>D(e.id),onToggleDone:t=>ee(e.id,t)},e.id)},Se=a&&o===`ai-agent`,Ce=Se?`ai-agent`:o,we=Se||!a&&!!o,Te=Se?!1:Ce?w(Ce):!1;return ue?(0,G.jsx)(Cw,{}):(0,G.jsxs)(dS,{"aria-label":`Launchpad`,children:[(0,G.jsx)(nS,{}),(0,G.jsx)(qC,{}),(0,G.jsx)(JC,{}),(0,G.jsxs)(`section`,{children:[(0,G.jsxs)(wS,{children:[(0,G.jsxs)(TS,{children:[(0,G.jsx)(go,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:`Set up your trial essentials`}),(0,G.jsx)(ho,{style:{margin:0,color:$.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,G.jsxs)(ES,{children:[(0,G.jsxs)(kS,{children:[re,` of `,jC,` completed`]}),(0,G.jsx)(DS,{children:(0,G.jsx)(OS,{style:{width:`${re/jC*100}%`}})})]})]}),(0,G.jsxs)(AS,{children:[(0,G.jsxs)(jS,{ref:y,children:[(0,G.jsx)(BC,{aiGlowOpen:S,openRowDone:E}),b&&u===o&&(0,G.jsx)(NS,{$top:b.top,$height:b.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,G.jsx)(MS,{"data-v6-accordion":!0,children:AC.map(e=>xe(e))})]}),(0,G.jsx)(VC,{taskId:Ce,active:we,done:Te})]})]}),f===`articles`&&(0,G.jsx)(Tp,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,G.jsx)(Tm,{onClose:()=>p(null)}),f===`retail-workflows`&&(0,G.jsx)(yx,{onClose:k,onComplete:te,onDoneForNow:ne}),f===`ask-agent`&&(0,G.jsx)(Wp,{onClose:()=>p(null)}),f===`connect-email`&&(0,G.jsx)($p,{onClose:()=>p(null)}),f===`invite-team`&&(0,G.jsx)(cm,{onClose:()=>p(null)}),j&&!ce&&(0,G.jsx)(Wx,{onSeePlans:me,onKeepExploring:he,onClose:()=>oe(!1)}),ie&&!ce&&(0,G.jsx)(Oh,{onSeePlans:pe,onKeepExploring:ge,onClose:()=>ae(!1)}),ce&&(0,G.jsx)(Yh,{onNotNow:_e,onClose:N}),m&&(0,du.createPortal)((0,G.jsx)(lC,{onDismiss:ye}),document.body)]})}var WC=()=>Object.fromEntries(AC.map(e=>[e.id,!0]));function GC(){let[e,t]=(0,g.useState)(null),[n,r]=(0,g.useState)(WC),[i,a]=(0,g.useState)(null),[o,s]=(0,g.useState)(null),[c,l]=(0,g.useState)(!1),u=(0,g.useRef)(null),[d,f]=(0,g.useState)(null),[p,m]=(0,g.useState)(null),h=(0,g.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=zC(t,e);f(n),m(r)},[e]),_=e?!!n[e]:!1;(0,g.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),Zx);return()=>window.clearTimeout(e)},[i]),(0,g.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v6-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let v=e=>{t(t=>t===e?null:e)},y=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},b=(0,g.useCallback)(async()=>{try{await navigator.clipboard.writeText(TC)}catch{let e=document.createElement(`textarea`);e.value=TC,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),x=(0,g.useCallback)(()=>l(!1),[]),S=(e,t=!1)=>(e.id===`ai-agent`?EC(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`retail-workflows`&&t.label===`Add retail workflows`?{...t,onClick:()=>s(`retail-workflows`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:b}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(nS,{}),(0,G.jsxs)(AS,{children:[(0,G.jsxs)(jS,{ref:u,children:[(0,G.jsx)(BC,{aiGlowOpen:p,openRowDone:_}),d&&i===e&&(0,G.jsx)(NS,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,G.jsx)(MS,{"data-v6-accordion":!0,children:AC.map(t=>{let r=!!n[t.id];return(0,G.jsx)(pC,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:kC(t,r),actions:S(t,r),actionsLayout:t.layout,onToggle:()=>v(t.id),onToggleDone:e=>y(t.id,e)},t.id)})})]}),(0,G.jsx)(VC,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,G.jsx)(Tp,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,G.jsx)(Tm,{onClose:()=>s(null)}),o===`retail-workflows`&&(0,G.jsx)(yx,{onClose:()=>s(null)}),o===`ask-agent`&&(0,G.jsx)(Wp,{onClose:()=>s(null)}),o===`connect-email`&&(0,G.jsx)($p,{onClose:()=>s(null)}),o===`invite-team`&&(0,G.jsx)(cm,{onClose:()=>s(null)}),c&&(0,du.createPortal)((0,G.jsx)(lC,{onDismiss:x}),document.body)]})}var KC=dS;function qC(){return(0,G.jsxs)(fS,{children:[(0,G.jsx)(mo,{style:{margin:0,color:$.eyebrowFg},children:`Launchpad`}),(0,G.jsx)(_o,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:$.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function JC(){return(0,G.jsxs)(pS,{children:[(0,G.jsxs)(mS,{children:[(0,G.jsx)(go,{style:{margin:0,color:$.defaultFg},children:`Get help from admin copilot`}),(0,G.jsx)(hS,{"aria-hidden":`true`})]}),(0,G.jsx)(gS,{children:SC.map(e=>(0,G.jsx)(yS,{children:e},e))})]})}var YC=Qn,XC={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},ZC=1800,QC=110,$C=`cubic-bezier(0.16, 1, 0.3, 1)`,ew=392,tw=L`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,nw=I.section`
  animation: ${tw} 0.55s ${$C} both;
  animation-delay: ${({$index:e=0})=>e*QC}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,rw=I.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,iw=I.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,aw=I.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${XC.cardBorder};
  border-radius: 16px;
  background: ${YC.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,ow=I.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,sw=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,cw=I.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,lw=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,uw=I.div`
  display: flex;
  border-bottom: 1px solid ${XC.cardBorder};
`,dw=I.button`
  position: relative;
  padding: 10px 28px 9px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$active:e})=>e?XC.linkFg:XC.emphasis};
  cursor: pointer;
  border-bottom: 3px solid ${({$active:e})=>e?XC.linkFg:`transparent`};
  margin-bottom: -1px;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${XC.defaultFg};
  }
`,fw=I.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${YC.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,pw=I.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${XC.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${YC.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${XC.cardBorder};
    border-bottom: none;
  }
`,mw=I.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${XC.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,hw=I.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,gw=I(mo)`
  && {
    margin: 0;
    color: ${XC.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,_w=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${YC.grey[600]};
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }
`,vw=I.div`
  flex: 0 0 ${ew}px;
  width: ${ew}px;
  min-width: ${ew}px;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  box-sizing: border-box;
  background: ${XC.green100};
  border: 1px solid ${XC.visualBorder};
  border-left: none;
  border-radius: 0 16px 16px 0;
  overflow: hidden;

  img {
    display: block;
    max-height: 100%;
    max-width: 200px;
    width: auto;
    height: auto;
    object-fit: contain;
    pointer-events: none;
  }

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-width: 0;
    border-radius: 0 0 16px 16px;
    border-left: 1px solid ${XC.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,yw=[`{More stuff}`,`Trial essentials`];yw[0];var bw=yw[1],xw=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function Sw(){let[e,t]=(0,g.useState)(yw[0]);return(0,G.jsxs)(KC,{"aria-label":`Launchpad`,children:[(0,G.jsx)(nw,{$index:0,children:(0,G.jsx)(qC,{})}),(0,G.jsxs)(rw,{children:[(0,G.jsx)(nw,{$index:1,children:(0,G.jsx)(JC,{})}),(0,G.jsx)(nw,{$index:2,children:(0,G.jsxs)(iw,{children:[(0,G.jsx)(go,{tag:`h2`,style:{margin:0,color:XC.defaultFg},children:`Team performance`}),(0,G.jsxs)(aw,{children:[(0,G.jsx)(ow,{children:(0,G.jsx)(cg,{"aria-hidden":`true`})}),(0,G.jsxs)(sw,{children:[(0,G.jsx)(ho,{isBold:!0,style:{margin:0,color:XC.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,G.jsx)(ho,{style:{margin:0,color:XC.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,G.jsx)(nw,{$index:3,children:(0,G.jsxs)(iw,{children:[(0,G.jsx)(cw,{children:(0,G.jsxs)(lw,{children:[(0,G.jsx)(go,{tag:`h2`,style:{margin:0,color:XC.defaultFg},children:`Keep exploring`}),(0,G.jsx)(mo,{style:{margin:0,color:XC.descFg},children:`Get the most out of your x-day trial`})]})}),(0,G.jsx)(uw,{role:`tablist`,children:yw.map(n=>(0,G.jsx)(dw,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===bw?(0,G.jsx)(GC,{}):(0,G.jsxs)(fw,{children:[(0,G.jsx)(pw,{children:xw.map(e=>(0,G.jsxs)(mw,{children:[(0,G.jsxs)(hw,{children:[(0,G.jsx)(ho,{style:{margin:0,color:XC.defaultFg},children:e.title}),(0,G.jsx)(gw,{children:e.subtitle})]}),(0,G.jsx)(_w,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,G.jsx)(fu,{"aria-hidden":`true`})})]},e.id))}),(0,G.jsx)(vw,{"aria-hidden":`true`,children:(0,G.jsx)(`img`,{src:f_,alt:``})})]})]})})]})]})}function Cw(){let[e,t]=(0,g.useState)(!1);return(0,g.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),ZC);return()=>window.clearTimeout(e)},[]),e?(0,G.jsx)(Sw,{}):(0,G.jsx)(bg,{})}var ww=(0,g.forwardRef)(({title:e,titleId:t,...n},r)=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,G.jsx)(`title`,{id:t,children:e}):null,(0,G.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`M1.5 9L4 11.5 10.5 5M8 11.5L14.5 5`})]})),Tw=``+new URL(`trial-welcome-hero-DWtnDL8_.jpg`,import.meta.url).href,Ew=Qn,Dw={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},Ow=L`
  from { opacity: 0; }
  to { opacity: 1; }
`,kw=L`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Aw=I.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 40px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  overflow-y: auto;
  animation: ${Ow} 0.24s ease-out both;

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,jw=I.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${Ew.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${kw} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Mw=I.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,Nw=I.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: center;
  gap: 24px;
  padding: 48px 40px 32px;
  overflow-y: auto;

  @media (max-width: 480px) {
    gap: 16px;
    padding: 24px 20px 16px;
  }
`,Pw=I.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,Fw=I.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Dw.titleFg};
`,Iw=I.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Dw.descFg};
`,Lw=I.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,Rw=I.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Dw.labelFg};
`,zw=I.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${Dw.inputBorder};
  border-radius: 4px;
  background: ${Ew.white};
  color: ${Dw.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: ${Dw.placeholderFg};
  }

  &:hover {
    border-color: #c2c8cc;
  }

  &:focus {
    border-color: ${Dw.inputFocusBorder};
    box-shadow: 0 0 0 3px rgba(31, 115, 183, 0.2);
  }

  &:disabled {
    color: ${Dw.placeholderFg};
    cursor: default;
  }
`,Bw=I.button`
  align-self: flex-start;
  margin-top: 4px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${Dw.linkFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &:disabled {
    cursor: default;
    opacity: 0.55;
    text-decoration: none;
  }
`,Vw=I.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${Dw.footerBorder};
`,Hw=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${Dw.linkFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(31, 115, 183, 0.08);
  }

  &:disabled {
    cursor: default;
    opacity: 0.55;
    background: transparent;
  }
`,Uw=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 64px;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${Dw.emphasis};
  color: ${Ew.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: ${({$loading:e})=>e?`progress`:`pointer`};
  transition: background-color 0.15s ease;

  &:hover {
    background: ${({$loading:e})=>e?Dw.emphasis:`#1f2120`};
  }

  &:disabled {
    cursor: progress;
  }
`,Ww=L`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,Gw=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 24px;
`,Kw=I.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${Ew.white};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${Ww} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`,qw=I(Vw)`
  gap: 12px;
`,Jw=I.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 52%;
  min-width: 0;
  padding: 30px;
  background: ${Dw.heroGradient};

  @media (max-width: 860px) {
    display: none;
  }
`,Yw=I.div`
  width: 100%;
  max-width: 370px;
  aspect-ratio: 370 / 494;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.16);

  @media (max-width: 860px) {
    max-width: 320px;
    aspect-ratio: 16 / 10;
  }
`,Xw=I(Yw)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,Zw=I.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,Qw=I.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 600px;
  box-sizing: border-box;
  padding: 32px 40px 40px;
  background: ${Ew.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  animation: ${kw} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 480px) {
    padding: 24px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,$w=I.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Ew.black};
`,eT=I.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 21px;
`,tT=L`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,nT=I.li`
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${tT} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,rT=I.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 16px;
`,iT=L`
  to { transform: rotate(360deg); }
`,aT=I.span`
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid ${Dw.spinnerTrack};
  border-top-color: ${Dw.successFg};
  animation: ${iT} 0.7s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,oT=I.span`
  display: inline-flex;
  color: ${Dw.successFg};

  svg {
    width: 16px;
    height: 16px;
  }
`,sT=I.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Dw.titleFg};

  strong {
    font-weight: 700;
  }
`,cT=I.ul`
  list-style: none;
  margin: 4px 0 0;
  padding: 8px 0 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,lT=I.li`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-style: italic;
  color: ${Dw.descFg};
  animation: ${tT} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,uT=3e4,dT=[`Commerce agent`,`“Where is my order” agent`,`Returns, refunds, and exchanges`];function fT({onComplete:e}){let t=[`Setting up support channels for your customers`,`Creating views and ticket fields related to your business`,(0,G.jsxs)(G.Fragment,{children:[`Creating starter `,(0,G.jsx)(`strong`,{children:`retail`}),` workflows to automate 35% of your contacts`]})],[n,r]=(0,g.useState)(()=>t.map(()=>`hidden`)),[i,a]=(0,g.useState)(0),o=(0,g.useRef)(e);return(0,g.useEffect)(()=>{o.current=e}),(0,g.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=e?800:b(uT),i=e?120:b(5e3),s=e?20:b(400),c=e?640:b(26e3),l=s+3*i,u=i;r(t.map(()=>`hidden`)),a(0);let d=[];return t.forEach((e,n)=>{let a=s+n*i,o=n===t.length-1?c:a+i;d.push(setTimeout(()=>{r(e=>{let t=[...e];return t[n]=`loading`,t})},a)),d.push(setTimeout(()=>{r(e=>{let t=[...e];return t[n]=`done`,t})},o))}),dT.forEach((e,t)=>{d.push(setTimeout(()=>{a(e=>Math.max(e,t+1))},l+t*u))}),d.push(setTimeout(()=>{o.current?.()},n)),()=>d.forEach(clearTimeout)},[]),(0,G.jsxs)(Qw,{role:`dialog`,"aria-labelledby":`retail-loading-title`,"aria-busy":`true`,children:[(0,G.jsx)($w,{id:`retail-loading-title`,children:`Setting up your Zendesk trial`}),(0,G.jsx)(eT,{children:t.map((e,t)=>n[t]===`hidden`?null:(0,G.jsxs)(nT,{style:{alignItems:`flex-start`,flexWrap:`wrap`},children:[(0,G.jsx)(rT,{"aria-hidden":`true`,children:n[t]===`done`?(0,G.jsx)(oT,{children:(0,G.jsx)(ww,{})}):(0,G.jsx)(aT,{})}),(0,G.jsxs)(`div`,{children:[(0,G.jsx)(sT,{children:e}),t===2&&i>0&&(0,G.jsx)(cT,{children:dT.slice(0,i).map(e=>(0,G.jsx)(lT,{children:e},e))})]})]},t))})]})}var pT=5e3;function mT(){return(0,G.jsxs)(Gw,{"aria-hidden":`true`,children:[(0,G.jsx)(Kw,{}),(0,G.jsx)(Kw,{}),(0,G.jsx)(Kw,{})]})}function hT({onComplete:e,onSkip:t}){let[n,r]=(0,g.useState)(`https://www.forgeathletics.com`),[i,a]=(0,g.useState)(`welcome`),[o,s]=(0,g.useState)(!1);(0,g.useEffect)(()=>{if(!o)return;let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?400:b(pT),t=setTimeout(()=>{s(!1),a(`retail`)},e);return()=>clearTimeout(t)},[o]);let c=()=>{!n.trim()||o||s(!0)};if(i===`loading`)return(0,du.createPortal)((0,G.jsx)(Aw,{children:(0,G.jsx)(fT,{onComplete:e})}),document.body);let l=i===`retail`;return(0,du.createPortal)((0,G.jsx)(Aw,{children:(0,G.jsxs)(jw,{role:`dialog`,"aria-labelledby":l?`trial-retail-title`:`trial-welcome-title`,"aria-busy":o,children:[(0,G.jsxs)(Mw,{children:[(0,G.jsx)(Nw,{children:l?(0,G.jsxs)(Pw,{children:[(0,G.jsx)(Fw,{id:`trial-retail-title`,children:`Based on your website, your business is in B2C Retail. Does this look right?`}),(0,G.jsx)(Xw,{children:(0,G.jsx)(Zw,{src:Tw,alt:`Two people smiling while looking at a phone together`})}),(0,G.jsx)(Iw,{children:`We’ll set you up with best-practice workflows for businesses in your industry.`})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Pw,{children:[(0,G.jsx)(Fw,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,G.jsx)(Xw,{children:(0,G.jsx)(Zw,{src:Tw,alt:`Two people smiling while looking at a phone together`})}),(0,G.jsx)(Iw,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,G.jsxs)(Lw,{children:[(0,G.jsx)(Rw,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,G.jsx)(zw,{id:`trial-welcome-url`,type:`url`,placeholder:`https://www.forgeathletics.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),c())},disabled:o,autoFocus:!0}),(0,G.jsx)(Bw,{type:`button`,disabled:o,children:`Add content manually`})]})]})}),l?(0,G.jsxs)(qw,{children:[(0,G.jsx)(Hw,{type:`button`,onClick:t,children:`No, skip retail setup`}),(0,G.jsx)(Uw,{type:`button`,onClick:()=>a(`loading`),children:`Yes, that’s correct`})]}):(0,G.jsxs)(Vw,{children:[(0,G.jsx)(Hw,{type:`button`,onClick:t,disabled:o,children:`Skip`}),(0,G.jsx)(Uw,{type:`button`,onClick:c,$loading:o,disabled:o,"aria-label":o?`Looking up your website`:`Next`,children:o?(0,G.jsx)(mT,{}):`Next`})]})]}),(0,G.jsx)(Jw,{children:(0,G.jsx)(Yw,{children:(0,G.jsx)(Zw,{src:Tw,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}var gT=[{id:`welcome`,label:`Trial welcome`,param:`prototypeScreen`},{id:`launchpad`,label:`Trial launchpad`,param:`prototypeScreen`},{id:`post-trial`,label:`Post-onboarding`,param:`prototypeScreen`}],_T=[...gT,{id:`ask-agent`,label:`AI agent modal`,param:`modal`}],vT=[[`live`,`Live flow`],[`01-welcome-title`,`Welcome · title`],[`02-welcome-subline`,`Welcome · subline`],[`03-welcome-form-enter`,`Welcome · form entering`],[`04-welcome-form`,`Welcome · website form`],[`05-setup-skeleton-loading-1`,`Setup · opening website`],[`06-setup-snapshot`,`Setup · snapshot`],[`07-setup-snapshot-overlay`,`Setup · company found`],[`08-setup-card-1-loading-2`,`Setup · knowledge`],[`09-setup-card-2-loading-3`,`Setup · AI agent`],[`10-setup-cards-3`,`Setup · first ticket`],[`11-review`,`Review`],[`12-launchpad-floater`,`Launchpad`],[`13-launchpad-agent`,`AI agent`]].map(([e,t])=>({id:e,label:t,param:e===`live`?null:`v11Frame`})),yT=[{id:`v1`,label:`V1`,path:`/`,states:gT},{id:`v2`,label:`V2`,path:`/v2/`,states:gT},{id:`v3`,label:`V3`,path:`/v3/`,states:gT},{id:`v4`,label:`V4`,path:`/v4/`,states:gT},{id:`v5`,label:`V5`,path:`/v5/`,states:gT},{id:`v6`,label:`V6`,path:`/v6/`,states:gT},{id:`v6-mobile`,label:`V6 · mobile`,path:`/v6-mobile/`,states:gT},{id:`v7`,label:`V7`,path:`/v7/`,states:gT},{id:`v8`,label:`V8`,path:`/v8/`,states:_T},{id:`v9`,label:`V9`,path:`/v9/`,states:_T},{id:`v10`,label:`V10`,path:`/v10/`,states:_T},{id:`v11`,label:`V11 · Swift Finance`,path:`/v11/`,states:vT},{id:`v11-retail`,label:`V11 · Forge Athletics`,path:`/v11/retail/`,states:vT},{id:`v11-1`,label:`V11.1 · modal`,path:`/v11.1/`,states:vT},{id:`v01-tg`,label:`V01 TG`,path:`/v01-tg/`,states:vT},{id:`v01-tg-retail`,label:`V01 TG · retail`,path:`/v01-tg/retail/`,states:vT},{id:`retail-labs`,label:`Retail labs`,path:`/retail-labs/`,states:gT},{id:`ai-summit`,label:`AI Summit labs`,path:`/ai-summit-labs/`},{id:`business-profile`,label:`Business profile studies`,path:`/v11/business-profile/`}];function bT(e){return e.endsWith(`/`)?e:`${e}/`}function xT(e=window.location){let t=bT(e.pathname),n=[...yT].sort((e,t)=>t.path.length-e.path.length).find(e=>t.endsWith(bT(e.path)))||yT[0],r=bT(n.path),i=t.slice(0,Math.max(0,t.length-r.length));return{route:n,basePath:i?bT(i):`/`}}function ST(e,t=window.location.search){if(!e.states?.length)return null;let n=new URLSearchParams(t);return e.states.find(e=>e.param&&n.get(e.param)===e.id)||e.states[0]}function CT(e,t,n={}){let{basePath:r=``,prototype:i=!0,comments:a=!1}=n,o=bT(r||`/`),s=new URL(`${o}${e.path.replace(/^\//,``)}`,window.location.origin);return i&&s.searchParams.set(`prototype`,`1`),a&&s.searchParams.set(`comments`,`1`),t?.param&&s.searchParams.set(t.param,t.id),s}function wT(e=window.location){let{route:t}=xT(e),n=ST(t,e.search);return{routeKey:t.id,stateKey:n?.id||`default`}}function TT(e){if(typeof window>`u`)return e;let t=new URLSearchParams(window.location.search).get(`prototypeScreen`);return gT.some(e=>e.id===t)?t:e}function ET(e){let[t,n]=(0,g.useState)(()=>TT(e)),r=(0,g.useCallback)(e=>{n(t=>{let n=typeof e==`function`?e(t):e;if(new URLSearchParams(window.location.search).get(`prototype`)===`1`){let e=new URL(window.location.href);e.searchParams.set(`prototypeScreen`,n),window.history.replaceState({},``,e),window.dispatchEvent(new CustomEvent(`prototype:screen`,{detail:n}))}return n})},[]);return(0,g.useEffect)(()=>{let t=()=>n(TT(e));return window.addEventListener(`popstate`,t),()=>window.removeEventListener(`popstate`,t)},[e]),[t,r]}var DT={...gr,borderRadii:{...gr.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function OT(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var kT=Kn`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,AT=I.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,jT=I.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,MT=I.div`
  display: flex;
`,NT=I.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0;
  margin-top: 4px;
  isolation: isolate;
  background: #ffffff;
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  flex: 1;
  align-self: stretch;
  min-height: 0;
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`;function PT({initialScreen:e=`welcome`}){let[t,n]=(0,g.useState)(0),[r,i]=(0,g.useState)(`admin-center`),[a,o]=(0,g.useState)(!1),[s,c]=ET(e),[l,u]=(0,g.useState)(0),[d,f]=(0,g.useState)(!1),[p,m]=(0,g.useState)(0),[h,_]=(0,g.useState)(null),[v,y]=(0,g.useState)(!0),[b,x]=(0,g.useState)(!1),S=(0,g.useRef)(null),C=(0,g.useRef)(null),w=e=>{i(e),n(0),o(!1)},T=()=>{f(!1),c(`launchpad`),u(e=>e+1)},E=()=>{c(`launchpad`),f(!0)},D=()=>{f(!1)},O=()=>{m(e=>e+1),y(!1),x(!0)};(0,g.useLayoutEffect)(()=>{if(!b)return;x(!1);let e=S.current,t=C.current;if(!e||!t||OT()){f(!1),y(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();_({source:n,target:r}),f(!1)},[b]);let ee=(0,g.useCallback)(()=>{_(null),y(!0)},[]);return(0,G.jsxs)(_r,{theme:DT,children:[(0,G.jsx)(kT,{}),(0,G.jsxs)(AT,{children:[(0,G.jsx)(Ic,{currentProduct:r,onProductChange:w}),(0,G.jsxs)(jT,{children:[(0,G.jsxs)(MT,{children:[(0,G.jsx)(Qc,{currentProduct:r,activeNavItem:t,setActiveNavItem:n,isSubnavExpanded:a,setIsSubnavExpanded:o}),r===`knowledge`&&a&&(0,G.jsx)(ml,{}),r===`ai-agents`&&a&&(0,G.jsx)(jl,{})]}),(0,G.jsx)(NT,{children:(()=>{switch(s){case`welcome`:return(0,G.jsx)(hT,{onComplete:E,onSkip:T},l);case`post-trial`:return(0,G.jsx)(Cw,{},l);default:return(0,G.jsx)(UC,{dropInKey:p,topSectionReady:v,firstSlotRef:C,welcomeActive:d},l)}})()})]}),d&&(0,G.jsx)(xh,{onClose:D,onComplete:O,cardRef:S,doneCard:HC,doneWidth:732}),h&&(0,G.jsx)(Mg,{source:h.source,target:h.target,onDone:ee,children:(0,G.jsx)(HC,{})})]})]})}var FT=`modulepreload`,IT=function(e,t){return new URL(e,t).href},LT={},RT=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=IT(t,n),t=s(t),t in LT)return;LT[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:FT,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},zT=(0,g.lazy)(()=>RT(()=>import(`./PrototypeTools-Biu1vivi.js`),[],import.meta.url));function BT(){return typeof window>`u`||new URLSearchParams(window.location.search).get(`prototype`)!==`1`?null:(0,G.jsx)(g.Suspense,{fallback:null,children:(0,G.jsx)(zT,{})})}y(.5),(0,_.createRoot)(document.getElementById(`root`)).render((0,G.jsxs)(g.StrictMode,{children:[(0,G.jsx)(PT,{initialScreen:`launchpad`}),(0,G.jsx)(BT,{})]}));export{ST as a,io as c,Kn as d,F as f,c as g,u as h,xT as i,_r as l,m,CT as n,Hl as o,I as p,wT as r,Fl as s,yT as t,Zn as u};