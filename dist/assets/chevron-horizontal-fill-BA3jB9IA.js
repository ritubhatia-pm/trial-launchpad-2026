import{D as e,E as t,O as n,S as r,c as i,g as a,h as o,n as s,o as c,u as l,v as u,w as d,x as f,y as p}from"./PrototypeToolsGate-D5sd0Nqk.js";import{a as m,n as h,r as g}from"./index.esm-C-B6B9TS.js";import{n as _}from"./Tag-xjET56My.js";import{i as v,u as y}from"./circle-check-fill-h-izj65G.js";import{c as b}from"./joes-coffee-logo-DECpFvre.js";var x=(e,t)=>{let n=Object.keys(e),r=n.indexOf(t)+1;if(n[r]){let t=l(e[n[r]]);return`${t[0]-.02}${t[1]}`}};function S(e,t,n){let r,i,o,s=n&&n.breakpoints?n.breakpoints:a.breakpoints;if(typeof t==`string`?e===`up`?i=s[t]:e===`down`?t===`xl`?i=a.breakpoints.xs:o=x(s,t):e===`only`&&(i=s[t],o=x(s,t)):e===`between`&&(i=s[t[0]],o=x(s,t[1])),i)r=`@media (min-width: ${i})`,o&&(r=`${r} and (max-width: ${o})`);else if(o)r=`@media (max-width: ${o})`;else throw Error(`Unexpected query and breakpoint combination: '${e}', '${t}'.`);return r}var C=n(e()),ee=e=>{let[t,n]=(0,C.useState)();return(0,C.useEffect)(()=>{e&&e.document?n(e.document):n(document)},[e]),t},w=y,te=n(t()),T=n(u()),E=s();function D(e){return e&&e.ownerDocument||document}function O(e){return t=>{for(let n of e)A(n,t)}}function k(e){return t=>{let n=[];for(let r of e){let e=A(r,t),i=typeof e==`function`;n.push(i?e:()=>A(r,null))}return()=>{for(let e of n)e()}}}function A(e,t){if(typeof e==`function`)return e(t);e&&(e.current=t)}var j=parseInt(C.version.split(`.`)[0],10)>=19?k:O,M=(0,C.forwardRef)((e,t)=>(0,E.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,E.jsx)(`path`,{fill:`currentColor`,d:`M15.244 3.577a.834.834 0 0 1 1.179 1.178L11.178 10l5.245 5.244a.834.834 0 0 1-1.179 1.18L10 11.176l-5.244 5.245a.833.833 0 1 1-1.178-1.179L8.821 10 3.578 4.755a.832.832 0 1 1 1.178-1.178L10 8.821z`})})),ne=(0,C.createContext)(void 0),N=()=>{let e=(0,C.useContext)(ne);if(e===void 0)throw Error(`useModalContext must be used within a ModalsContext.Provider`);return e},re=`modals.backdrop`,ie=p`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`,ae=r.div.attrs({"data-garden-id":re})`
  display: flex;
  position: fixed;
  inset: 0;
  align-items: ${e=>e.$isCentered&&`center`};
  justify-content: ${e=>e.$isCentered&&`center`};
  z-index: 400;
  background-color: ${({theme:e})=>i({theme:e,hue:`neutralHue`,transparency:e.opacity[1e3],light:{shade:900},dark:{shade:1200}})};
  overflow: auto;
  -webkit-overflow-scrolling: touch; /* [1] */
  font-family: ${e=>e.theme.fonts.system};
  direction: ${e=>e.theme.rtl&&`rtl`};

  ${e=>e.$isAnimated?f`
      animation: ${ie} 0.15s ease-in;
    `:``};

  ${o};
`;ae.propTypes={$isCentered:T.default.bool,$isAnimated:T.default.bool};var oe=`modals.close`,P={top:2.5,side:6.5,size:10},se=r(y).attrs({"data-garden-id":oe})`
  position: absolute;
  top: ${e=>e.theme.space.base*P.top}px;
  ${e=>e.theme.rtl?`left`:`right`}: ${e=>`${e.theme.space.base*P.side}px`};

  /*
   * Sizes the close icon (20px asset) to 20px. '&& > svg' raises specificity
   * above Garden's IconButton icon-slot rule (16px), which would otherwise
   * clamp the asset.
   */
  && > svg {
    width: ${e=>b(e.theme)};
    height: ${e=>b(e.theme)};
  }

  ${o};
`,ce=r.div.attrs({"data-garden-id":`modals.header`})`
  display: block;
  position: ${e=>e.$isDanger&&`relative`};
  margin: 0;
  border-bottom: ${e=>e.theme.borders.sm};
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  ${e=>e.$isCloseButtonPresent&&`padding-${e.theme.rtl?`left`:`right`}: ${e.theme.space.base*(P.size+P.side+2)}px;`} /* [1] */
  line-height: ${e=>c(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.theme.fontWeights.semibold};

  ${({$isDanger:e,theme:t})=>{let n=i({theme:t,variable:`border.subtle`}),r=i({theme:t,variable:e?`foreground.danger`:`foreground.default`});return f`
    border-bottom-color: ${n};
    color: ${r};
  `}};

  ${o};
`,le=r.div.attrs({"data-garden-id":`modals.body`})`
  display: block;
  margin: 0;
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  height: 100%;
  overflow: auto;
  line-height: ${e=>c(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  color-scheme: only ${e=>e.theme.colors.base};
  color: ${({theme:e})=>i({theme:e,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${o};
`,ue=r.span.attrs({"data-garden-id":`modals.footer_item`})`
  display: flex;
  margin-${e=>e.theme.rtl?`right`:`left`}: ${e=>e.theme.space.base*5}px;
  min-width: 0;

  &:first-child {
    margin-${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${o};
`,F=[`input:not([inert]):not([inert] *)`,`select:not([inert]):not([inert] *)`,`textarea:not([inert]):not([inert] *)`,`a[href]:not([inert]):not([inert] *)`,`area[href]:not([inert]):not([inert] *)`,`button:not([inert]):not([inert] *)`,`[tabindex]:not(slot):not([inert]):not([inert] *)`,`audio[controls]:not([inert]):not([inert] *)`,`video[controls]:not([inert]):not([inert] *)`,`[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)`,`details>summary:first-of-type:not([inert]):not([inert] *)`,`details:not([inert]):not([inert] *)`].join(`,`),I=typeof Element>`u`,L=I?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,R=!I&&Element.prototype.getRootNode?function(e){return e?.getRootNode?.call(e)}:function(e){return e?.ownerDocument},z=function(e,t){t===void 0&&(t=!0);var n=e?.getAttribute?.call(e,`inert`);return n===``||n===`true`||t&&e&&(typeof e.closest==`function`?e.closest(`[inert]`):z(e.parentNode))},de=function(e){var t=e?.getAttribute?.call(e,`contenteditable`);return t===``||t===`true`},fe=function(e,t,n){if(z(e))return[];var r=Array.prototype.slice.apply(e.querySelectorAll(F));return t&&L.call(e,F)&&r.unshift(e),r=r.filter(n),r},B=function(e,t,n){for(var r=[],i=Array.from(e);i.length;){var a=i.shift();if(!z(a,!1)){if(a.tagName===`SLOT`){var o=a.assignedElements(),s=B(o.length?o:a.children,!0,n);n.flatten?r.push.apply(r,s):r.push({scopeParent:a,candidates:s})}else{L.call(a,F)&&n.filter(a)&&(t||!e.includes(a))&&r.push(a);var c=a.shadowRoot||typeof n.getShadowRoot==`function`&&n.getShadowRoot(a),l=!z(c,!1)&&(!n.shadowRootFilter||n.shadowRootFilter(a));if(c&&l){var u=B(c===!0?a.children:c.children,!0,n);n.flatten?r.push.apply(r,u):r.push({scopeParent:a,candidates:u})}else i.unshift.apply(i,a.children)}}}return r},V=function(e){return!isNaN(parseInt(e.getAttribute(`tabindex`),10))},H=function(e){if(!e)throw Error(`No node provided`);return e.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName)||de(e))&&!V(e)?0:e.tabIndex},pe=function(e,t){var n=H(e);return n<0&&t&&!V(e)?0:n},me=function(e,t){return e.tabIndex===t.tabIndex?e.documentOrder-t.documentOrder:e.tabIndex-t.tabIndex},U=function(e){return e.tagName===`INPUT`},he=function(e){return U(e)&&e.type===`hidden`},ge=function(e){return e.tagName===`DETAILS`&&Array.prototype.slice.apply(e.children).some(function(e){return e.tagName===`SUMMARY`})},_e=function(e,t){for(var n=0;n<e.length;n++)if(e[n].checked&&e[n].form===t)return e[n]},ve=function(e){if(!e.name)return!0;var t=e.form||R(e),n=function(e){return t.querySelectorAll(`input[type="radio"][name="`+e+`"]`)},r;if(typeof window<`u`&&window.CSS!==void 0&&typeof window.CSS.escape==`function`)r=n(window.CSS.escape(e.name));else try{r=n(e.name)}catch(e){return console.error(`Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s`,e.message),!1}var i=_e(r,e.form);return!i||i===e},ye=function(e){return U(e)&&e.type===`radio`},be=function(e){return ye(e)&&!ve(e)},xe=function(e){var t=e&&R(e),n=t?.host,r=!1;if(t&&t!==e){var i,a,o;for(r=!!((i=n)!=null&&(a=i.ownerDocument)!=null&&a.contains(n)||e!=null&&(o=e.ownerDocument)!=null&&o.contains(e));!r&&n;){var s,c;t=R(n),n=t?.host,r=!!((s=n)!=null&&(c=s.ownerDocument)!=null&&c.contains(n))}}return r},W=function(e){var t=e.getBoundingClientRect(),n=t.width,r=t.height;return n===0&&r===0},Se=function(e,t){var n=t.displayCheck,r=t.getShadowRoot;if(n===`full-native`&&`checkVisibility`in e)return!e.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});var i=getComputedStyle(e).visibility;if(i===`hidden`||i===`collapse`)return!0;var a=L.call(e,`details>summary:first-of-type`)?e.parentElement:e;if(L.call(a,`details:not([open]) *`))return!0;if(!n||n===`full`||n===`full-native`||n===`legacy-full`){if(typeof r==`function`){for(var o=e;e;){var s=e.parentElement,c=R(e);if(s&&!s.shadowRoot&&r(s)===!0)return W(e);e=e.assignedSlot?e.assignedSlot:!s&&c!==e.ownerDocument?c.host:s}e=o}if(xe(e))return!e.getClientRects().length;if(n!==`legacy-full`)return!0}else if(n===`non-zero-area`)return W(e);return!1},Ce=function(e){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))for(var t=e.parentElement;t;){if(t.tagName===`FIELDSET`&&t.disabled){for(var n=0;n<t.children.length;n++){var r=t.children.item(n);if(r.tagName===`LEGEND`)return L.call(t,`fieldset[disabled] *`)?!0:!r.contains(e)}return!0}t=t.parentElement}return!1},we=function(e,t){return!(t.disabled||he(t)||Se(t,e)||ge(t)||Ce(t))},G=function(e,t){return!(be(t)||H(t)<0||!we(e,t))},Te=function(e){var t=parseInt(e.getAttribute(`tabindex`),10);return!!(isNaN(t)||t>=0)},K=function(e){var t=[],n=[];return e.forEach(function(e,r){var i=!!e.scopeParent,a=i?e.scopeParent:e,o=pe(a,i),s=i?K(e.candidates):a;o===0?i?t.push.apply(t,s):t.push(a):n.push({documentOrder:r,tabIndex:o,item:e,isScope:i,content:s})}),n.sort(me).reduce(function(e,t){return t.isScope?e.push.apply(e,t.content):e.push(t.content),e},[]).concat(t)},Ee=function(e,t){return t||={},K(t.getShadowRoot?B([e],t.includeContainer,{filter:G.bind(null,t),flatten:!1,getShadowRoot:t.getShadowRoot,shadowRootFilter:Te}):fe(e,t.includeContainer,G.bind(null,t)))};function De(e){return e&&e.ownerDocument||document}function q(e){e===void 0&&(e=De());try{var t=e.activeElement;return!t||!t.nodeName?null:t}catch{return e.body}}var Oe=({focusOnMount:e=!0,restoreFocus:t=!0,environment:n,focusElem:r,containerRef:i}={containerRef:(0,C.createRef)()})=>{let a=(0,C.useRef)(null),[o,s]=(0,C.useState)(i.current);(0,C.useEffect)(()=>{i.current!==o&&s(i.current)});let c=(0,C.useCallback)(e=>{let t=e;r?r(t):t&&t.focus()},[r]),l=()=>{if(!o)throw Error(`Accessibility Error: You must apply the ref prop to your containing element.`)},u=()=>{let e=q(n||document),t=o;return t.contains(e)?e:t},d=()=>{let e=Ee(o);return{firstItem:e[0]||u(),lastItem:e[e.length-1]||u()}};return(0,C.useEffect)(()=>{let r=n||document;return a.current=q(r),e&&c(o),()=>{let e=a.current!==r.body,n=a.current!==null;e&&n&&t&&c(a.current)}},[e,t,n,c,o]),{getContainerProps:({onKeyDown:e,...t}={})=>({onKeyDown:g(e,e=>{if(e.key!==h.TAB)return;l();let t=d();e.shiftKey&&(e.target===t.firstItem||e.target===o)&&(c(t.lastItem),e.preventDefault()),!e.shiftKey&&e.target===t.lastItem&&(c(t.firstItem),e.preventDefault())}),"data-garden-container-id":`containers.focusjail`,"data-garden-container-version":`2.0.22`,...t}),focusElement:c}};T.default.func,T.default.func,T.default.bool,T.default.bool,T.default.any,T.default.any.isRequired,T.default.func;var ke=({closeOnBlur:e,environment:t,focusOnMount:n,idPrefix:r,modalRef:i,onClose:a,restoreFocus:o})=>{let s=m(r),c=`${s}__title`,l=`${s}__content`,u=(0,C.useRef)(!1),d=(0,C.useRef)(!1),f=e=>{a?.(e)},p=({onMouseDown:e,onMouseUp:t,...n}={})=>{let r=`containers.modal`;return{onMouseDown:g(e,()=>{u.current=!0}),onMouseUp:g(t,e=>{let t=e.target,n=r===t.getAttribute(`data-garden-container-id`);!d.current&&n&&f(e),d.current=!1,setTimeout(()=>{u.current=!1})}),"data-garden-container-id":r,"data-garden-container-version":`2.0.0`,...n}},_=({role:n=`dialog`,onBlur:r,onKeyDown:a,onMouseDown:o,...s}={})=>({role:n===null?void 0:n,tabIndex:-1,"aria-modal":!0,"aria-labelledby":c,"aria-describedby":l,onBlur:g(r,e?e=>{let n=t||document,r=e.relatedTarget;(r===null||!i.current?.contains(r))&&setTimeout(()=>{let t=n.activeElement;u.current||i.current?.contains(t)||f(e)})}:void 0),onMouseDown:g(o,()=>{d.current=!0}),onKeyDown:g(a,e=>{e.key===h.ESCAPE&&f(e)}),...s}),v=({id:e=c,...t}={})=>({id:e,...t}),y=({id:e=l,...t}={})=>({id:e,...t}),b=({onClick:e,...t})=>({onClick:g(e,e=>{f(e)}),...t}),{getContainerProps:x}=Oe({containerRef:i,focusOnMount:n,restoreFocus:o,environment:t});return{getBackdropProps:p,getModalProps:e=>x(_(e)),getTitleProps:v,getContentProps:y,getCloseProps:b,closeModal:f}};T.default.func,T.default.func,T.default.func,T.default.any.isRequired,T.default.string,T.default.bool,T.default.bool,T.default.any;var Ae=`modals.modal`,je=p`
  0% {
    transform: scale(0);
    opacity: 0;
  }

  50% {
    transform: scale(1.05);
  }

  100% {
    opacity: 1;
  }
`,Me=r.div.attrs({"data-garden-id":Ae})`
  display: flex;
  position: fixed;
  flex-direction: column;
  animation-delay: 0.01s;
  margin: ${e=>e.$isCentered?`0`:`${e.theme.space.base*12}px`};
  border: ${e=>e.theme.borders.sm};
  border-radius: ${e=>e.theme.borderRadii.md};
  min-height: 60px;
  max-height: calc(100vh - ${e=>e.theme.space.base*24}px);
  overflow: auto;
  direction: ${e=>e.theme.rtl&&`rtl`};

  ${e=>e.$isAnimated?f`
      animation: ${je} 0.3s ease-in;
    `:``};

  ${e=>f`
    ${S(`up`,e.$isLarge?`md`:`sm`,e.theme)} {
      width: ${e.$isLarge?e.theme.breakpoints.md:e.theme.breakpoints.sm};
    }
  `};

  ${({theme:e})=>{let t=`${e.space.base*5}px`,n=`${e.space.base*7}px`,r=i({variable:`shadow.large`,theme:e}),a=e.shadows.lg(t,n,r),o=i({theme:e,variable:`border.default`}),s=i({theme:e,variable:`background.raised`});return f`
    border-color: ${o};
    box-shadow: ${a};
    background-color: ${s};
  `}};

  &:focus {
    outline: none;
  }

  /* stylelint-disable-next-line */
  @media (max-height: 399px) {
    top: ${e=>e.theme.space.base*6}px;
    bottom: auto;
    margin-bottom: ${e=>e.theme.space.base*6}px;
    max-height: calc(100vh - ${e=>e.theme.space.base*12}px);
  }

  @media screen and (-ms-high-contrast: active), screen and (-ms-high-contrast: none) {
    right: ${e=>e.$isCentered&&`50%`}; /* [1] */
    bottom: ${e=>e.$isCentered&&`50%`}; /* [1] */
    transform: ${e=>e.$isCentered&&`translate(50%, 50%)`}; /* [1] */
  }

  ${o};
`;Me.propTypes={$isLarge:T.default.bool,$isAnimated:T.default.bool};var Ne=(0,C.forwardRef)((e,t)=>{let{getContentProps:n}=N();return C.createElement(le,{...n(e),ref:t})});Ne.displayName=`Modal.Body`;var J=(0,C.forwardRef)((e,t)=>{let{getCloseProps:n,setIsCloseButtonPresent:r}=N();(0,C.useEffect)(()=>(r(!0),()=>r(!1)));let i=_(J,e,`aria-label`,`Close modal`,e[`aria-describedby`]===void 0);return C.createElement(se,{...n({...e,"aria-label":i}),ref:t},C.createElement(M,null))});J.displayName=`Modal.Close`;var Pe=r.div.attrs({"data-garden-id":`modals.footer`})`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  border-top: ${e=>e.$isLarge&&`${e.theme.borders.sm} ${i({theme:e.theme,variable:`border.default`})}`};
  padding: ${e=>e.$isLarge?`${e.theme.space.base*8}px ${e.theme.space.base*10}px`:`${e.theme.space.base*5}px ${e.theme.space.base*10}px ${e.theme.space.base*8}px`};

  ${o};
`,Fe=C.forwardRef((e,t)=>{let{isLarge:n}=N();return C.createElement(Pe,{ref:t,$isLarge:n,...e})});Fe.displayName=`Modal.Footer`;var Ie=C.forwardRef((e,t)=>C.createElement(ue,{ref:t,...e}));Ie.displayName=`Modal.FooterItem`;var Le=r(v)`
  position: absolute;
  top: ${e=>e.theme.space.md};
  ${e=>e.theme.rtl?`right`:`left`}: ${e=>`${e.theme.space.sm}`};
  width: ${e=>b(e.theme)};
  height: ${e=>b(e.theme)};
`,Y=(0,C.forwardRef)(({children:e,isDanger:t,tag:n=`div`,...r},i)=>{let{isCloseButtonPresent:a,hasHeader:o,setHasHeader:s,getTitleProps:c}=N();return(0,C.useEffect)(()=>(!o&&s&&s(!0),()=>{o&&s&&s(!1)}),[o,s]),C.createElement(ce,{...c(r),as:n,$isCloseButtonPresent:a,$isDanger:t,ref:i},!!t&&C.createElement(Le,null),e)});Y.displayName=`Modal.Header`,Y.propTypes={isDanger:T.default.bool,tag:T.default.any};function Re(e){return`nodeType`in e&&e.nodeType===document.DOCUMENT_NODE}function ze(e){return`window`in e&&e.window===e?e:Re(e)&&e.defaultView||!1}function Be(e){var t=D(e);return t&&t.defaultView||window}function Ve(e,t){return Be(e).getComputedStyle(e,t)}var He=/([A-Z])/g;function Ue(e){return e.replace(He,`-$1`).toLowerCase()}var We=/^ms-/;function X(e){return Ue(e).replace(We,`-ms-`)}var Ge=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function Ke(e){return!!(e&&Ge.test(e))}function qe(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(X(t))||Ve(e).getPropertyValue(X(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(X(i)):Ke(i)?r+=i+`(`+a+`) `:n+=X(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var Je=!!(typeof window<`u`&&window.document&&window.document.createElement),Z;function Ye(e){if((!Z&&Z!==0||e)&&Je){var t=document.createElement(`div`);t.style.position=`absolute`,t.style.top=`-9999px`,t.style.width=`50px`,t.style.height=`50px`,t.style.overflow=`scroll`,document.body.appendChild(t),Z=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return Z}var Xe=e=>{let t=D(e),n=Be(t),r=e&&e.tagName.toLowerCase()===`body`;if(!ze(t)&&!r)return e.scrollHeight>e.clientHeight;let i=n.getComputedStyle(t.body),a=parseInt(i.getPropertyValue(`margin-left`),10),o=parseInt(i.getPropertyValue(`margin-right`),10);return a+t.body.clientWidth+o<n.innerWidth},Q=(0,C.forwardRef)(({backdropProps:e,children:t,onClose:n,isLarge:r,isCentered:i=!0,isAnimated:a=!0,id:o,appendToNode:s,focusOnMount:c,restoreFocus:l,...u},f)=>{let p=(0,C.useContext)(d),m=(0,C.useRef)(null),h=ee(p),[g,v]=(0,C.useState)(!1),[y,b]=(0,C.useState)(!1),{getBackdropProps:x,getModalProps:S,getTitleProps:w,getContentProps:T,getCloseProps:E}=ke({idPrefix:o,onClose:n,modalRef:m,focusOnMount:c,restoreFocus:l,environment:h});(0,C.useEffect)(()=>{if(!h)return;let e=h.querySelector(`html`),t=h.querySelector(`body`),n,r;if(t){if(Xe(t)){let e=Ye(),n=parseInt(qe(t,`paddingRight`)||`0`,10);r=t.style.paddingRight,t.style.paddingRight=`${n+e}px`}return e&&(n=e.style.overflow,e.style.overflow=`hidden`),()=>{e&&(e.style.overflow=n),t.style.paddingRight=r}}},[h]);let D=(0,C.useMemo)(()=>{if(s)return s;if(h)return h.body},[s,h]),O=(0,C.useMemo)(()=>({isLarge:r,isCloseButtonPresent:g,hasHeader:y,setHasHeader:b,getTitleProps:w,getContentProps:T,getCloseProps:E,setIsCloseButtonPresent:v}),[r,y,g,w,T,E]),k=S({"aria-describedby":void 0,...y?{}:{"aria-labelledby":void 0}}),A=y?`aria-labelledby`:`aria-label`,M=y?k[`aria-labelledby`]:`Modal dialog`,N=y?k[`aria-labelledby`]:u[`aria-label`],re={[A]:_(Q,{[A]:N},A,M,m.current!==null)};return D?(0,te.createPortal)(C.createElement(ne.Provider,{value:O},C.createElement(ae,{$isCentered:i,$isAnimated:a,...x(e)},C.createElement(Me,{$isCentered:i,$isAnimated:a,$isLarge:r,...k,...re,...u,ref:j([f,m])},t))),D):null});Q.displayName=`Modal`,Q.propTypes={backdropProps:T.default.object,isLarge:T.default.bool,isAnimated:T.default.bool,isCentered:T.default.bool,focusOnMount:T.default.bool,restoreFocus:T.default.bool,onClose:T.default.func,appendToNode:T.default.any};var $=Q;$.Body=Ne,$.Close=J,$.Footer=Fe,$.FooterItem=Ie,$.Header=Y;var Ze=(0,C.forwardRef)(({title:e,titleId:t,...n},r)=>(0,E.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,E.jsx)(`title`,{id:t,children:e}):null,(0,E.jsx)(`path`,{fill:`currentColor`,d:`M11.91 2.744a.834.834 0 0 1 1.18 1.178L7.6 9.41a.834.834 0 0 0 0 1.18l5.488 5.488.058.063a.834.834 0 0 1-1.173 1.172l-.063-.057-5.489-5.488a2.5 2.5 0 0 1 0-3.535v-.001l5.489-5.488Z`})]}));export{w as i,$ as n,j as r,Ze as t};