import{D as e,E as t,O as n,S as r,c as i,g as a,h as o,n as s,o as c,u as l,v as u,w as d,x as f,y as p}from"./PrototypeToolsGate-DCQQruGL.js";import{t as m}from"./useText-DC_Qog6-.js";import{o as h,r as g}from"./circle-check-fill-BonFdhor.js";import{a as _,n as v,r as y}from"./index.esm-BaHh8lbU.js";import{a as b}from"./StyledHint-DcofJciV.js";import{t as x}from"./dist-DKsn7VZB.js";var S=(e,t)=>{let n=Object.keys(e),r=n.indexOf(t)+1;if(n[r]){let t=l(e[n[r]]);return`${t[0]-.02}${t[1]}`}};function C(e,t,n){let r,i,o,s=n&&n.breakpoints?n.breakpoints:a.breakpoints;if(typeof t==`string`?e===`up`?i=s[t]:e===`down`?t===`xl`?i=a.breakpoints.xs:o=S(s,t):e===`only`&&(i=s[t],o=S(s,t)):e===`between`&&(i=s[t[0]],o=S(s,t[1])),i)r=`@media (min-width: ${i})`,o&&(r=`${r} and (max-width: ${o})`);else if(o)r=`@media (max-width: ${o})`;else throw Error(`Unexpected query and breakpoint combination: '${e}', '${t}'.`);return r}var w=n(e()),ee=e=>{let[t,n]=(0,w.useState)();return(0,w.useEffect)(()=>{e&&e.document?n(e.document):n(document)},[e]),t},T=h,te=n(t()),E=n(u()),D=s();function O(e){return e&&e.ownerDocument||document}var k=(0,w.forwardRef)((e,t)=>(0,D.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,D.jsx)(`path`,{fill:`currentColor`,d:`M15.244 3.577a.834.834 0 0 1 1.179 1.178L11.178 10l5.245 5.244a.834.834 0 0 1-1.179 1.18L10 11.176l-5.244 5.245a.833.833 0 1 1-1.178-1.179L8.821 10 3.578 4.755a.832.832 0 1 1 1.178-1.178L10 8.821z`})})),A=(0,w.createContext)(void 0),j=()=>{let e=(0,w.useContext)(A);if(e===void 0)throw Error(`useModalContext must be used within a ModalsContext.Provider`);return e},M=`modals.backdrop`,N=p`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`,ne=r.div.attrs({"data-garden-id":M})`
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
      animation: ${N} 0.15s ease-in;
    `:``};

  ${o};
`;ne.propTypes={$isCentered:E.default.bool,$isAnimated:E.default.bool};var re=`modals.close`,P={top:2.5,side:6.5,size:10},ie=r(h).attrs({"data-garden-id":re})`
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
`,ae=r.div.attrs({"data-garden-id":`modals.header`})`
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
`,oe=r.div.attrs({"data-garden-id":`modals.body`})`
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
`,se=r.span.attrs({"data-garden-id":`modals.footer_item`})`
  display: flex;
  margin-${e=>e.theme.rtl?`right`:`left`}: ${e=>e.theme.space.base*5}px;
  min-width: 0;

  &:first-child {
    margin-${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${o};
`,F=[`input:not([inert]):not([inert] *)`,`select:not([inert]):not([inert] *)`,`textarea:not([inert]):not([inert] *)`,`a[href]:not([inert]):not([inert] *)`,`area[href]:not([inert]):not([inert] *)`,`button:not([inert]):not([inert] *)`,`[tabindex]:not(slot):not([inert]):not([inert] *)`,`audio[controls]:not([inert]):not([inert] *)`,`video[controls]:not([inert]):not([inert] *)`,`[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)`,`details>summary:first-of-type:not([inert]):not([inert] *)`,`details:not([inert]):not([inert] *)`].join(`,`),I=typeof Element>`u`,L=I?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,R=!I&&Element.prototype.getRootNode?function(e){return e?.getRootNode?.call(e)}:function(e){return e?.ownerDocument},z=function(e,t){t===void 0&&(t=!0);var n=e?.getAttribute?.call(e,`inert`);return n===``||n===`true`||t&&e&&(typeof e.closest==`function`?e.closest(`[inert]`):z(e.parentNode))},ce=function(e){var t=e?.getAttribute?.call(e,`contenteditable`);return t===``||t===`true`},le=function(e,t,n){if(z(e))return[];var r=Array.prototype.slice.apply(e.querySelectorAll(F));return t&&L.call(e,F)&&r.unshift(e),r=r.filter(n),r},B=function(e,t,n){for(var r=[],i=Array.from(e);i.length;){var a=i.shift();if(!z(a,!1)){if(a.tagName===`SLOT`){var o=a.assignedElements(),s=B(o.length?o:a.children,!0,n);n.flatten?r.push.apply(r,s):r.push({scopeParent:a,candidates:s})}else{L.call(a,F)&&n.filter(a)&&(t||!e.includes(a))&&r.push(a);var c=a.shadowRoot||typeof n.getShadowRoot==`function`&&n.getShadowRoot(a),l=!z(c,!1)&&(!n.shadowRootFilter||n.shadowRootFilter(a));if(c&&l){var u=B(c===!0?a.children:c.children,!0,n);n.flatten?r.push.apply(r,u):r.push({scopeParent:a,candidates:u})}else i.unshift.apply(i,a.children)}}}return r},V=function(e){return!isNaN(parseInt(e.getAttribute(`tabindex`),10))},H=function(e){if(!e)throw Error(`No node provided`);return e.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName)||ce(e))&&!V(e)?0:e.tabIndex},ue=function(e,t){var n=H(e);return n<0&&t&&!V(e)?0:n},de=function(e,t){return e.tabIndex===t.tabIndex?e.documentOrder-t.documentOrder:e.tabIndex-t.tabIndex},U=function(e){return e.tagName===`INPUT`},fe=function(e){return U(e)&&e.type===`hidden`},pe=function(e){return e.tagName===`DETAILS`&&Array.prototype.slice.apply(e.children).some(function(e){return e.tagName===`SUMMARY`})},me=function(e,t){for(var n=0;n<e.length;n++)if(e[n].checked&&e[n].form===t)return e[n]},he=function(e){if(!e.name)return!0;var t=e.form||R(e),n=function(e){return t.querySelectorAll(`input[type="radio"][name="`+e+`"]`)},r;if(typeof window<`u`&&window.CSS!==void 0&&typeof window.CSS.escape==`function`)r=n(window.CSS.escape(e.name));else try{r=n(e.name)}catch(e){return console.error(`Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s`,e.message),!1}var i=me(r,e.form);return!i||i===e},ge=function(e){return U(e)&&e.type===`radio`},_e=function(e){return ge(e)&&!he(e)},ve=function(e){var t=e&&R(e),n=t?.host,r=!1;if(t&&t!==e){var i,a,o;for(r=!!((i=n)!=null&&(a=i.ownerDocument)!=null&&a.contains(n)||e!=null&&(o=e.ownerDocument)!=null&&o.contains(e));!r&&n;){var s,c;t=R(n),n=t?.host,r=!!((s=n)!=null&&(c=s.ownerDocument)!=null&&c.contains(n))}}return r},W=function(e){var t=e.getBoundingClientRect(),n=t.width,r=t.height;return n===0&&r===0},ye=function(e,t){var n=t.displayCheck,r=t.getShadowRoot;if(n===`full-native`&&`checkVisibility`in e)return!e.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});var i=getComputedStyle(e).visibility;if(i===`hidden`||i===`collapse`)return!0;var a=L.call(e,`details>summary:first-of-type`)?e.parentElement:e;if(L.call(a,`details:not([open]) *`))return!0;if(!n||n===`full`||n===`full-native`||n===`legacy-full`){if(typeof r==`function`){for(var o=e;e;){var s=e.parentElement,c=R(e);if(s&&!s.shadowRoot&&r(s)===!0)return W(e);e=e.assignedSlot?e.assignedSlot:!s&&c!==e.ownerDocument?c.host:s}e=o}if(ve(e))return!e.getClientRects().length;if(n!==`legacy-full`)return!0}else if(n===`non-zero-area`)return W(e);return!1},be=function(e){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))for(var t=e.parentElement;t;){if(t.tagName===`FIELDSET`&&t.disabled){for(var n=0;n<t.children.length;n++){var r=t.children.item(n);if(r.tagName===`LEGEND`)return L.call(t,`fieldset[disabled] *`)?!0:!r.contains(e)}return!0}t=t.parentElement}return!1},xe=function(e,t){return!(t.disabled||fe(t)||ye(t,e)||pe(t)||be(t))},G=function(e,t){return!(_e(t)||H(t)<0||!xe(e,t))},Se=function(e){var t=parseInt(e.getAttribute(`tabindex`),10);return!!(isNaN(t)||t>=0)},K=function(e){var t=[],n=[];return e.forEach(function(e,r){var i=!!e.scopeParent,a=i?e.scopeParent:e,o=ue(a,i),s=i?K(e.candidates):a;o===0?i?t.push.apply(t,s):t.push(a):n.push({documentOrder:r,tabIndex:o,item:e,isScope:i,content:s})}),n.sort(de).reduce(function(e,t){return t.isScope?e.push.apply(e,t.content):e.push(t.content),e},[]).concat(t)},Ce=function(e,t){return t||={},K(t.getShadowRoot?B([e],t.includeContainer,{filter:G.bind(null,t),flatten:!1,getShadowRoot:t.getShadowRoot,shadowRootFilter:Se}):le(e,t.includeContainer,G.bind(null,t)))};function we(e){return e&&e.ownerDocument||document}function q(e){e===void 0&&(e=we());try{var t=e.activeElement;return!t||!t.nodeName?null:t}catch{return e.body}}var Te=({focusOnMount:e=!0,restoreFocus:t=!0,environment:n,focusElem:r,containerRef:i}={containerRef:(0,w.createRef)()})=>{let a=(0,w.useRef)(null),[o,s]=(0,w.useState)(i.current);(0,w.useEffect)(()=>{i.current!==o&&s(i.current)});let c=(0,w.useCallback)(e=>{let t=e;r?r(t):t&&t.focus()},[r]),l=()=>{if(!o)throw Error(`Accessibility Error: You must apply the ref prop to your containing element.`)},u=()=>{let e=q(n||document),t=o;return t.contains(e)?e:t},d=()=>{let e=Ce(o);return{firstItem:e[0]||u(),lastItem:e[e.length-1]||u()}};return(0,w.useEffect)(()=>{let r=n||document;return a.current=q(r),e&&c(o),()=>{let e=a.current!==r.body,n=a.current!==null;e&&n&&t&&c(a.current)}},[e,t,n,c,o]),{getContainerProps:({onKeyDown:e,...t}={})=>({onKeyDown:y(e,e=>{if(e.key!==v.TAB)return;l();let t=d();e.shiftKey&&(e.target===t.firstItem||e.target===o)&&(c(t.lastItem),e.preventDefault()),!e.shiftKey&&e.target===t.lastItem&&(c(t.firstItem),e.preventDefault())}),"data-garden-container-id":`containers.focusjail`,"data-garden-container-version":`2.0.22`,...t}),focusElement:c}};E.default.func,E.default.func,E.default.bool,E.default.bool,E.default.any,E.default.any.isRequired,E.default.func;var Ee=({closeOnBlur:e,environment:t,focusOnMount:n,idPrefix:r,modalRef:i,onClose:a,restoreFocus:o})=>{let s=_(r),c=`${s}__title`,l=`${s}__content`,u=(0,w.useRef)(!1),d=(0,w.useRef)(!1),f=e=>{a?.(e)},p=({onMouseDown:e,onMouseUp:t,...n}={})=>{let r=`containers.modal`;return{onMouseDown:y(e,()=>{u.current=!0}),onMouseUp:y(t,e=>{let t=e.target,n=r===t.getAttribute(`data-garden-container-id`);!d.current&&n&&f(e),d.current=!1,setTimeout(()=>{u.current=!1})}),"data-garden-container-id":r,"data-garden-container-version":`2.0.0`,...n}},m=({role:n=`dialog`,onBlur:r,onKeyDown:a,onMouseDown:o,...s}={})=>({role:n===null?void 0:n,tabIndex:-1,"aria-modal":!0,"aria-labelledby":c,"aria-describedby":l,onBlur:y(r,e?e=>{let n=t||document,r=e.relatedTarget;(r===null||!i.current?.contains(r))&&setTimeout(()=>{let t=n.activeElement;u.current||i.current?.contains(t)||f(e)})}:void 0),onMouseDown:y(o,()=>{d.current=!0}),onKeyDown:y(a,e=>{e.key===v.ESCAPE&&f(e)}),...s}),h=({id:e=c,...t}={})=>({id:e,...t}),g=({id:e=l,...t}={})=>({id:e,...t}),b=({onClick:e,...t})=>({onClick:y(e,e=>{f(e)}),...t}),{getContainerProps:x}=Te({containerRef:i,focusOnMount:n,restoreFocus:o,environment:t});return{getBackdropProps:p,getModalProps:e=>x(m(e)),getTitleProps:h,getContentProps:g,getCloseProps:b,closeModal:f}};E.default.func,E.default.func,E.default.func,E.default.any.isRequired,E.default.string,E.default.bool,E.default.bool,E.default.any;var De=`modals.modal`,Oe=p`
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
`,ke=r.div.attrs({"data-garden-id":De})`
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
      animation: ${Oe} 0.3s ease-in;
    `:``};

  ${e=>f`
    ${C(`up`,e.$isLarge?`md`:`sm`,e.theme)} {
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
`;ke.propTypes={$isLarge:E.default.bool,$isAnimated:E.default.bool};var Ae=(0,w.forwardRef)((e,t)=>{let{getContentProps:n}=j();return w.createElement(oe,{...n(e),ref:t})});Ae.displayName=`Modal.Body`;var J=(0,w.forwardRef)((e,t)=>{let{getCloseProps:n,setIsCloseButtonPresent:r}=j();(0,w.useEffect)(()=>(r(!0),()=>r(!1)));let i=m(J,e,`aria-label`,`Close modal`,e[`aria-describedby`]===void 0);return w.createElement(ie,{...n({...e,"aria-label":i}),ref:t},w.createElement(k,null))});J.displayName=`Modal.Close`;var je=r.div.attrs({"data-garden-id":`modals.footer`})`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  border-top: ${e=>e.$isLarge&&`${e.theme.borders.sm} ${i({theme:e.theme,variable:`border.default`})}`};
  padding: ${e=>e.$isLarge?`${e.theme.space.base*8}px ${e.theme.space.base*10}px`:`${e.theme.space.base*5}px ${e.theme.space.base*10}px ${e.theme.space.base*8}px`};

  ${o};
`,Me=w.forwardRef((e,t)=>{let{isLarge:n}=j();return w.createElement(je,{ref:t,$isLarge:n,...e})});Me.displayName=`Modal.Footer`;var Ne=w.forwardRef((e,t)=>w.createElement(se,{ref:t,...e}));Ne.displayName=`Modal.FooterItem`;var Pe=r(g)`
  position: absolute;
  top: ${e=>e.theme.space.md};
  ${e=>e.theme.rtl?`right`:`left`}: ${e=>`${e.theme.space.sm}`};
  width: ${e=>b(e.theme)};
  height: ${e=>b(e.theme)};
`,Y=(0,w.forwardRef)(({children:e,isDanger:t,tag:n=`div`,...r},i)=>{let{isCloseButtonPresent:a,hasHeader:o,setHasHeader:s,getTitleProps:c}=j();return(0,w.useEffect)(()=>(!o&&s&&s(!0),()=>{o&&s&&s(!1)}),[o,s]),w.createElement(ae,{...c(r),as:n,$isCloseButtonPresent:a,$isDanger:t,ref:i},!!t&&w.createElement(Pe,null),e)});Y.displayName=`Modal.Header`,Y.propTypes={isDanger:E.default.bool,tag:E.default.any};function Fe(e){return`nodeType`in e&&e.nodeType===document.DOCUMENT_NODE}function Ie(e){return`window`in e&&e.window===e?e:Fe(e)&&e.defaultView||!1}function Le(e){var t=O(e);return t&&t.defaultView||window}function Re(e,t){return Le(e).getComputedStyle(e,t)}var ze=/([A-Z])/g;function Be(e){return e.replace(ze,`-$1`).toLowerCase()}var Ve=/^ms-/;function X(e){return Be(e).replace(Ve,`-ms-`)}var He=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function Ue(e){return!!(e&&He.test(e))}function We(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(X(t))||Re(e).getPropertyValue(X(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(X(i)):Ue(i)?r+=i+`(`+a+`) `:n+=X(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var Ge=!!(typeof window<`u`&&window.document&&window.document.createElement),Z;function Ke(e){if((!Z&&Z!==0||e)&&Ge){var t=document.createElement(`div`);t.style.position=`absolute`,t.style.top=`-9999px`,t.style.width=`50px`,t.style.height=`50px`,t.style.overflow=`scroll`,document.body.appendChild(t),Z=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return Z}var qe=e=>{let t=O(e),n=Le(t),r=e&&e.tagName.toLowerCase()===`body`;if(!Ie(t)&&!r)return e.scrollHeight>e.clientHeight;let i=n.getComputedStyle(t.body),a=parseInt(i.getPropertyValue(`margin-left`),10),o=parseInt(i.getPropertyValue(`margin-right`),10);return a+t.body.clientWidth+o<n.innerWidth},Q=(0,w.forwardRef)(({backdropProps:e,children:t,onClose:n,isLarge:r,isCentered:i=!0,isAnimated:a=!0,id:o,appendToNode:s,focusOnMount:c,restoreFocus:l,...u},f)=>{let p=(0,w.useContext)(d),h=(0,w.useRef)(null),g=ee(p),[_,v]=(0,w.useState)(!1),[y,b]=(0,w.useState)(!1),{getBackdropProps:S,getModalProps:C,getTitleProps:T,getContentProps:E,getCloseProps:D}=Ee({idPrefix:o,onClose:n,modalRef:h,focusOnMount:c,restoreFocus:l,environment:g});(0,w.useEffect)(()=>{if(!g)return;let e=g.querySelector(`html`),t=g.querySelector(`body`),n,r;if(t){if(qe(t)){let e=Ke(),n=parseInt(We(t,`paddingRight`)||`0`,10);r=t.style.paddingRight,t.style.paddingRight=`${n+e}px`}return e&&(n=e.style.overflow,e.style.overflow=`hidden`),()=>{e&&(e.style.overflow=n),t.style.paddingRight=r}}},[g]);let O=(0,w.useMemo)(()=>{if(s)return s;if(g)return g.body},[s,g]),k=(0,w.useMemo)(()=>({isLarge:r,isCloseButtonPresent:_,hasHeader:y,setHasHeader:b,getTitleProps:T,getContentProps:E,getCloseProps:D,setIsCloseButtonPresent:v}),[r,y,_,T,E,D]),j=C({"aria-describedby":void 0,...y?{}:{"aria-labelledby":void 0}}),M=y?`aria-labelledby`:`aria-label`,N=y?j[`aria-labelledby`]:`Modal dialog`,re=y?j[`aria-labelledby`]:u[`aria-label`],P={[M]:m(Q,{[M]:re},M,N,h.current!==null)};return O?(0,te.createPortal)(w.createElement(A.Provider,{value:k},w.createElement(ne,{$isCentered:i,$isAnimated:a,...S(e)},w.createElement(ke,{$isCentered:i,$isAnimated:a,$isLarge:r,...j,...P,...u,ref:x([f,h])},t))),O):null});Q.displayName=`Modal`,Q.propTypes={backdropProps:E.default.object,isLarge:E.default.bool,isAnimated:E.default.bool,isCentered:E.default.bool,focusOnMount:E.default.bool,restoreFocus:E.default.bool,onClose:E.default.func,appendToNode:E.default.any};var $=Q;$.Body=Ae,$.Close=J,$.Footer=Me,$.FooterItem=Ne,$.Header=Y;var Je=(0,w.forwardRef)(({title:e,titleId:t,...n},r)=>(0,D.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,D.jsx)(`title`,{id:t,children:e}):null,(0,D.jsx)(`path`,{fill:`currentColor`,d:`M11.91 2.744a.834.834 0 0 1 1.18 1.178L7.6 9.41a.834.834 0 0 0 0 1.18l5.488 5.488.058.063a.834.834 0 0 1-1.173 1.172l-.063-.057-5.489-5.488a2.5 2.5 0 0 1 0-3.535v-.001l5.489-5.488Z`})]}));export{$ as n,T as r,Je as t};