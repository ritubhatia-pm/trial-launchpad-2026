import{a as e,f as t,i as n,l as r,n as i,s as a,t as o,u as s}from"./jsx-runtime-CVKsFo_p.js";import{a as c,f as l,h as u,p as d,s as f}from"./StyledBaseIcon-C3jGMBjN.js";import{t as p}from"./getLineHeight-BlAB3TMh.js";import{t as m}from"./useText-o72zBTo1.js";import{_ as h,g}from"./x-stroke.svg-DpUGGxpN.js";import{a as _,n as v,r as y}from"./index.esm-DnxeEmPZ.js";import{t as b}from"./createSizedIcon-BqDzfzL5.js";import{t as x}from"./dist-JGgdiC6K.js";var S=(e,t)=>{let n=Object.keys(e),r=n.indexOf(t)+1;if(n[r]){let t=f(e[n[r]]);return`${t[0]-.02}${t[1]}`}};function ee(e,t,n){let r,i,a,o=n&&n.breakpoints?n.breakpoints:d.breakpoints;if(typeof t==`string`?e===`up`?i=o[t]:e===`down`?t===`xl`?i=d.breakpoints.xs:a=S(o,t):e===`only`&&(i=o[t],a=S(o,t)):e===`between`&&(i=o[t[0]],a=S(o,t[1])),i)r=`@media (min-width: ${i})`,a&&(r=`${r} and (max-width: ${a})`);else if(a)r=`@media (max-width: ${a})`;else throw Error(`Unexpected query and breakpoint combination: '${e}', '${t}'.`);return r}var C=t(s()),te=e=>{let[t,n]=(0,C.useState)();return(0,C.useEffect)(()=>{e&&e.document?n(e.document):n(document)},[e]),t},ne=t(r()),w=t(u()),T=o();function E(e){return e&&e.ownerDocument||document}var D=(0,C.forwardRef)((e,t)=>(0,T.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,T.jsx)(`path`,{fill:`currentColor`,d:`M15.244 3.577a.834.834 0 0 1 1.179 1.178L11.178 10l5.245 5.244a.834.834 0 0 1-1.179 1.18L10 11.176l-5.244 5.245a.833.833 0 1 1-1.178-1.179L8.821 10 3.578 4.755a.832.832 0 1 1 1.178-1.178L10 8.821z`})})),re=(0,C.createContext)(void 0),O=()=>{let e=(0,C.useContext)(re);if(e===void 0)throw Error(`useModalContext must be used within a ModalsContext.Provider`);return e},k=`modals.backdrop`,A=i`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`,ie=e.div.attrs({"data-garden-id":k})`
  display: flex;
  position: fixed;
  inset: 0;
  align-items: ${e=>e.$isCentered&&`center`};
  justify-content: ${e=>e.$isCentered&&`center`};
  z-index: 400;
  background-color: ${({theme:e})=>c({theme:e,hue:`neutralHue`,transparency:e.opacity[1e3],light:{shade:900},dark:{shade:1200}})};
  overflow: auto;
  -webkit-overflow-scrolling: touch; /* [1] */
  font-family: ${e=>e.theme.fonts.system};
  direction: ${e=>e.theme.rtl&&`rtl`};

  ${e=>e.$isAnimated?n`
      animation: ${A} 0.15s ease-in;
    `:``};

  ${l};
`;ie.propTypes={$isCentered:w.default.bool,$isAnimated:w.default.bool};var ae=`modals.close`,j={top:2.5,side:6.5,size:10},M=e(h).attrs({"data-garden-id":ae})`
  position: absolute;
  top: ${e=>e.theme.space.base*j.top}px;
  ${e=>e.theme.rtl?`left`:`right`}: ${e=>`${e.theme.space.base*j.side}px`};

  /*
   * Sizes the close icon (20px asset) to 20px. '&& > svg' raises specificity
   * above Garden's IconButton icon-slot rule (16px), which would otherwise
   * clamp the asset.
   */
  && > svg {
    width: ${e=>b(e.theme)};
    height: ${e=>b(e.theme)};
  }

  ${l};
`,oe=e.div.attrs({"data-garden-id":`modals.header`})`
  display: block;
  position: ${e=>e.$isDanger&&`relative`};
  margin: 0;
  border-bottom: ${e=>e.theme.borders.sm};
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  ${e=>e.$isCloseButtonPresent&&`padding-${e.theme.rtl?`left`:`right`}: ${e.theme.space.base*(j.size+j.side+2)}px;`} /* [1] */
  line-height: ${e=>p(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.theme.fontWeights.semibold};

  ${({$isDanger:e,theme:t})=>{let r=c({theme:t,variable:`border.subtle`}),i=c({theme:t,variable:e?`foreground.danger`:`foreground.default`});return n`
    border-bottom-color: ${r};
    color: ${i};
  `}};

  ${l};
`,se=e.div.attrs({"data-garden-id":`modals.body`})`
  display: block;
  margin: 0;
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  height: 100%;
  overflow: auto;
  line-height: ${e=>p(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  color-scheme: only ${e=>e.theme.colors.base};
  color: ${({theme:e})=>c({theme:e,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${l};
`,ce=e.span.attrs({"data-garden-id":`modals.footer_item`})`
  display: flex;
  margin-${e=>e.theme.rtl?`right`:`left`}: ${e=>e.theme.space.base*5}px;
  min-width: 0;

  &:first-child {
    margin-${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${l};
`,N=[`input:not([inert]):not([inert] *)`,`select:not([inert]):not([inert] *)`,`textarea:not([inert]):not([inert] *)`,`a[href]:not([inert]):not([inert] *)`,`area[href]:not([inert]):not([inert] *)`,`button:not([inert]):not([inert] *)`,`[tabindex]:not(slot):not([inert]):not([inert] *)`,`audio[controls]:not([inert]):not([inert] *)`,`video[controls]:not([inert]):not([inert] *)`,`[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)`,`details>summary:first-of-type:not([inert]):not([inert] *)`,`details:not([inert]):not([inert] *)`].join(`,`),le=typeof Element>`u`,P=le?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,F=!le&&Element.prototype.getRootNode?function(e){return e?.getRootNode?.call(e)}:function(e){return e?.ownerDocument},I=function(e,t){t===void 0&&(t=!0);var n=e?.getAttribute?.call(e,`inert`);return n===``||n===`true`||t&&e&&(typeof e.closest==`function`?e.closest(`[inert]`):I(e.parentNode))},ue=function(e){var t=e?.getAttribute?.call(e,`contenteditable`);return t===``||t===`true`},de=function(e,t,n){if(I(e))return[];var r=Array.prototype.slice.apply(e.querySelectorAll(N));return t&&P.call(e,N)&&r.unshift(e),r=r.filter(n),r},L=function(e,t,n){for(var r=[],i=Array.from(e);i.length;){var a=i.shift();if(!I(a,!1)){if(a.tagName===`SLOT`){var o=a.assignedElements(),s=L(o.length?o:a.children,!0,n);n.flatten?r.push.apply(r,s):r.push({scopeParent:a,candidates:s})}else{P.call(a,N)&&n.filter(a)&&(t||!e.includes(a))&&r.push(a);var c=a.shadowRoot||typeof n.getShadowRoot==`function`&&n.getShadowRoot(a),l=!I(c,!1)&&(!n.shadowRootFilter||n.shadowRootFilter(a));if(c&&l){var u=L(c===!0?a.children:c.children,!0,n);n.flatten?r.push.apply(r,u):r.push({scopeParent:a,candidates:u})}else i.unshift.apply(i,a.children)}}}return r},fe=function(e){return!isNaN(parseInt(e.getAttribute(`tabindex`),10))},R=function(e){if(!e)throw Error(`No node provided`);return e.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName)||ue(e))&&!fe(e)?0:e.tabIndex},pe=function(e,t){var n=R(e);return n<0&&t&&!fe(e)?0:n},me=function(e,t){return e.tabIndex===t.tabIndex?e.documentOrder-t.documentOrder:e.tabIndex-t.tabIndex},z=function(e){return e.tagName===`INPUT`},he=function(e){return z(e)&&e.type===`hidden`},ge=function(e){return e.tagName===`DETAILS`&&Array.prototype.slice.apply(e.children).some(function(e){return e.tagName===`SUMMARY`})},_e=function(e,t){for(var n=0;n<e.length;n++)if(e[n].checked&&e[n].form===t)return e[n]},ve=function(e){if(!e.name)return!0;var t=e.form||F(e),n=function(e){return t.querySelectorAll(`input[type="radio"][name="`+e+`"]`)},r;if(typeof window<`u`&&window.CSS!==void 0&&typeof window.CSS.escape==`function`)r=n(window.CSS.escape(e.name));else try{r=n(e.name)}catch(e){return console.error(`Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s`,e.message),!1}var i=_e(r,e.form);return!i||i===e},ye=function(e){return z(e)&&e.type===`radio`},be=function(e){return ye(e)&&!ve(e)},xe=function(e){var t=e&&F(e),n=t?.host,r=!1;if(t&&t!==e){var i,a,o;for(r=!!((i=n)!=null&&(a=i.ownerDocument)!=null&&a.contains(n)||e!=null&&(o=e.ownerDocument)!=null&&o.contains(e));!r&&n;){var s,c;t=F(n),n=t?.host,r=!!((s=n)!=null&&(c=s.ownerDocument)!=null&&c.contains(n))}}return r},B=function(e){var t=e.getBoundingClientRect(),n=t.width,r=t.height;return n===0&&r===0},Se=function(e,t){var n=t.displayCheck,r=t.getShadowRoot;if(n===`full-native`&&`checkVisibility`in e)return!e.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});var i=getComputedStyle(e).visibility;if(i===`hidden`||i===`collapse`)return!0;var a=P.call(e,`details>summary:first-of-type`)?e.parentElement:e;if(P.call(a,`details:not([open]) *`))return!0;if(!n||n===`full`||n===`full-native`||n===`legacy-full`){if(typeof r==`function`){for(var o=e;e;){var s=e.parentElement,c=F(e);if(s&&!s.shadowRoot&&r(s)===!0)return B(e);e=e.assignedSlot?e.assignedSlot:!s&&c!==e.ownerDocument?c.host:s}e=o}if(xe(e))return!e.getClientRects().length;if(n!==`legacy-full`)return!0}else if(n===`non-zero-area`)return B(e);return!1},Ce=function(e){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))for(var t=e.parentElement;t;){if(t.tagName===`FIELDSET`&&t.disabled){for(var n=0;n<t.children.length;n++){var r=t.children.item(n);if(r.tagName===`LEGEND`)return P.call(t,`fieldset[disabled] *`)?!0:!r.contains(e)}return!0}t=t.parentElement}return!1},we=function(e,t){return!(t.disabled||he(t)||Se(t,e)||ge(t)||Ce(t))},V=function(e,t){return!(be(t)||R(t)<0||!we(e,t))},Te=function(e){var t=parseInt(e.getAttribute(`tabindex`),10);return!!(isNaN(t)||t>=0)},H=function(e){var t=[],n=[];return e.forEach(function(e,r){var i=!!e.scopeParent,a=i?e.scopeParent:e,o=pe(a,i),s=i?H(e.candidates):a;o===0?i?t.push.apply(t,s):t.push(a):n.push({documentOrder:r,tabIndex:o,item:e,isScope:i,content:s})}),n.sort(me).reduce(function(e,t){return t.isScope?e.push.apply(e,t.content):e.push(t.content),e},[]).concat(t)},Ee=function(e,t){return t||={},H(t.getShadowRoot?L([e],t.includeContainer,{filter:V.bind(null,t),flatten:!1,getShadowRoot:t.getShadowRoot,shadowRootFilter:Te}):de(e,t.includeContainer,V.bind(null,t)))};function De(e){return e&&e.ownerDocument||document}function U(e){e===void 0&&(e=De());try{var t=e.activeElement;return!t||!t.nodeName?null:t}catch{return e.body}}var Oe=({focusOnMount:e=!0,restoreFocus:t=!0,environment:n,focusElem:r,containerRef:i}={containerRef:(0,C.createRef)()})=>{let a=(0,C.useRef)(null),[o,s]=(0,C.useState)(i.current);(0,C.useEffect)(()=>{i.current!==o&&s(i.current)});let c=(0,C.useCallback)(e=>{let t=e;r?r(t):t&&t.focus()},[r]),l=()=>{if(!o)throw Error(`Accessibility Error: You must apply the ref prop to your containing element.`)},u=()=>{let e=U(n||document),t=o;return t.contains(e)?e:t},d=()=>{let e=Ee(o);return{firstItem:e[0]||u(),lastItem:e[e.length-1]||u()}};return(0,C.useEffect)(()=>{let r=n||document;return a.current=U(r),e&&c(o),()=>{let e=a.current!==r.body,n=a.current!==null;e&&n&&t&&c(a.current)}},[e,t,n,c,o]),{getContainerProps:({onKeyDown:e,...t}={})=>({onKeyDown:y(e,e=>{if(e.key!==v.TAB)return;l();let t=d();e.shiftKey&&(e.target===t.firstItem||e.target===o)&&(c(t.lastItem),e.preventDefault()),!e.shiftKey&&e.target===t.lastItem&&(c(t.firstItem),e.preventDefault())}),"data-garden-container-id":`containers.focusjail`,"data-garden-container-version":`2.0.22`,...t}),focusElement:c}};w.default.func,w.default.func,w.default.bool,w.default.bool,w.default.any,w.default.any.isRequired,w.default.func;var ke=({closeOnBlur:e,environment:t,focusOnMount:n,idPrefix:r,modalRef:i,onClose:a,restoreFocus:o})=>{let s=_(r),c=`${s}__title`,l=`${s}__content`,u=(0,C.useRef)(!1),d=(0,C.useRef)(!1),f=e=>{a?.(e)},p=({onMouseDown:e,onMouseUp:t,...n}={})=>{let r=`containers.modal`;return{onMouseDown:y(e,()=>{u.current=!0}),onMouseUp:y(t,e=>{let t=e.target,n=r===t.getAttribute(`data-garden-container-id`);!d.current&&n&&f(e),d.current=!1,setTimeout(()=>{u.current=!1})}),"data-garden-container-id":r,"data-garden-container-version":`2.0.0`,...n}},m=({role:n=`dialog`,onBlur:r,onKeyDown:a,onMouseDown:o,...s}={})=>({role:n===null?void 0:n,tabIndex:-1,"aria-modal":!0,"aria-labelledby":c,"aria-describedby":l,onBlur:y(r,e?e=>{let n=t||document,r=e.relatedTarget;(r===null||!i.current?.contains(r))&&setTimeout(()=>{let t=n.activeElement;u.current||i.current?.contains(t)||f(e)})}:void 0),onMouseDown:y(o,()=>{d.current=!0}),onKeyDown:y(a,e=>{e.key===v.ESCAPE&&f(e)}),...s}),h=({id:e=c,...t}={})=>({id:e,...t}),g=({id:e=l,...t}={})=>({id:e,...t}),b=({onClick:e,...t})=>({onClick:y(e,e=>{f(e)}),...t}),{getContainerProps:x}=Oe({containerRef:i,focusOnMount:n,restoreFocus:o,environment:t});return{getBackdropProps:p,getModalProps:e=>x(m(e)),getTitleProps:h,getContentProps:g,getCloseProps:b,closeModal:f}};w.default.func,w.default.func,w.default.func,w.default.any.isRequired,w.default.string,w.default.bool,w.default.bool,w.default.any;var Ae=`modals.modal`,je=i`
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
`,W=e.div.attrs({"data-garden-id":Ae})`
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

  ${e=>e.$isAnimated?n`
      animation: ${je} 0.3s ease-in;
    `:``};

  ${e=>n`
    ${ee(`up`,e.$isLarge?`md`:`sm`,e.theme)} {
      width: ${e.$isLarge?e.theme.breakpoints.md:e.theme.breakpoints.sm};
    }
  `};

  ${({theme:e})=>{let t=`${e.space.base*5}px`,r=`${e.space.base*7}px`,i=c({variable:`shadow.large`,theme:e}),a=e.shadows.lg(t,r,i),o=c({theme:e,variable:`border.default`}),s=c({theme:e,variable:`background.raised`});return n`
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

  ${l};
`;W.propTypes={$isLarge:w.default.bool,$isAnimated:w.default.bool};var G=(0,C.forwardRef)((e,t)=>{let{getContentProps:n}=O();return C.createElement(se,{...n(e),ref:t})});G.displayName=`Modal.Body`;var K=(0,C.forwardRef)((e,t)=>{let{getCloseProps:n,setIsCloseButtonPresent:r}=O();(0,C.useEffect)(()=>(r(!0),()=>r(!1)));let i=m(K,e,`aria-label`,`Close modal`,e[`aria-describedby`]===void 0);return C.createElement(M,{...n({...e,"aria-label":i}),ref:t},C.createElement(D,null))});K.displayName=`Modal.Close`;var Me=e.div.attrs({"data-garden-id":`modals.footer`})`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  border-top: ${e=>e.$isLarge&&`${e.theme.borders.sm} ${c({theme:e.theme,variable:`border.default`})}`};
  padding: ${e=>e.$isLarge?`${e.theme.space.base*8}px ${e.theme.space.base*10}px`:`${e.theme.space.base*5}px ${e.theme.space.base*10}px ${e.theme.space.base*8}px`};

  ${l};
`,q=C.forwardRef((e,t)=>{let{isLarge:n}=O();return C.createElement(Me,{ref:t,$isLarge:n,...e})});q.displayName=`Modal.Footer`;var J=C.forwardRef((e,t)=>C.createElement(ce,{ref:t,...e}));J.displayName=`Modal.FooterItem`;var Ne=e(g)`
  position: absolute;
  top: ${e=>e.theme.space.md};
  ${e=>e.theme.rtl?`right`:`left`}: ${e=>`${e.theme.space.sm}`};
  width: ${e=>b(e.theme)};
  height: ${e=>b(e.theme)};
`,Y=(0,C.forwardRef)(({children:e,isDanger:t,tag:n=`div`,...r},i)=>{let{isCloseButtonPresent:a,hasHeader:o,setHasHeader:s,getTitleProps:c}=O();return(0,C.useEffect)(()=>(!o&&s&&s(!0),()=>{o&&s&&s(!1)}),[o,s]),C.createElement(oe,{...c(r),as:n,$isCloseButtonPresent:a,$isDanger:t,ref:i},!!t&&C.createElement(Ne,null),e)});Y.displayName=`Modal.Header`,Y.propTypes={isDanger:w.default.bool,tag:w.default.any};function Pe(e){return`nodeType`in e&&e.nodeType===document.DOCUMENT_NODE}function Fe(e){return`window`in e&&e.window===e?e:Pe(e)&&e.defaultView||!1}function Ie(e){var t=E(e);return t&&t.defaultView||window}function Le(e,t){return Ie(e).getComputedStyle(e,t)}var Re=/([A-Z])/g;function ze(e){return e.replace(Re,`-$1`).toLowerCase()}var Be=/^ms-/;function X(e){return ze(e).replace(Be,`-ms-`)}var Ve=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function He(e){return!!(e&&Ve.test(e))}function Ue(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(X(t))||Le(e).getPropertyValue(X(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(X(i)):He(i)?r+=i+`(`+a+`) `:n+=X(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var We=!!(typeof window<`u`&&window.document&&window.document.createElement),Z;function Ge(e){if((!Z&&Z!==0||e)&&We){var t=document.createElement(`div`);t.style.position=`absolute`,t.style.top=`-9999px`,t.style.width=`50px`,t.style.height=`50px`,t.style.overflow=`scroll`,document.body.appendChild(t),Z=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return Z}var Ke=e=>{let t=E(e),n=Ie(t),r=e&&e.tagName.toLowerCase()===`body`;if(!Fe(t)&&!r)return e.scrollHeight>e.clientHeight;let i=n.getComputedStyle(t.body),a=parseInt(i.getPropertyValue(`margin-left`),10),o=parseInt(i.getPropertyValue(`margin-right`),10);return a+t.body.clientWidth+o<n.innerWidth},Q=(0,C.forwardRef)(({backdropProps:e,children:t,onClose:n,isLarge:r,isCentered:i=!0,isAnimated:o=!0,id:s,appendToNode:c,focusOnMount:l,restoreFocus:u,...d},f)=>{let p=(0,C.useContext)(a),h=(0,C.useRef)(null),g=te(p),[_,v]=(0,C.useState)(!1),[y,b]=(0,C.useState)(!1),{getBackdropProps:S,getModalProps:ee,getTitleProps:w,getContentProps:T,getCloseProps:E}=ke({idPrefix:s,onClose:n,modalRef:h,focusOnMount:l,restoreFocus:u,environment:g});(0,C.useEffect)(()=>{if(!g)return;let e=g.querySelector(`html`),t=g.querySelector(`body`),n,r;if(t){if(Ke(t)){let e=Ge(),n=parseInt(Ue(t,`paddingRight`)||`0`,10);r=t.style.paddingRight,t.style.paddingRight=`${n+e}px`}return e&&(n=e.style.overflow,e.style.overflow=`hidden`),()=>{e&&(e.style.overflow=n),t.style.paddingRight=r}}},[g]);let D=(0,C.useMemo)(()=>{if(c)return c;if(g)return g.body},[c,g]),O=(0,C.useMemo)(()=>({isLarge:r,isCloseButtonPresent:_,hasHeader:y,setHasHeader:b,getTitleProps:w,getContentProps:T,getCloseProps:E,setIsCloseButtonPresent:v}),[r,y,_,w,T,E]),k=ee({"aria-describedby":void 0,...y?{}:{"aria-labelledby":void 0}}),A=y?`aria-labelledby`:`aria-label`,ae=y?k[`aria-labelledby`]:`Modal dialog`,j=y?k[`aria-labelledby`]:d[`aria-label`],M={[A]:m(Q,{[A]:j},A,ae,h.current!==null)};return D?(0,ne.createPortal)(C.createElement(re.Provider,{value:O},C.createElement(ie,{$isCentered:i,$isAnimated:o,...S(e)},C.createElement(W,{$isCentered:i,$isAnimated:o,$isLarge:r,...k,...M,...d,ref:x([f,h])},t))),D):null});Q.displayName=`Modal`,Q.propTypes={backdropProps:w.default.object,isLarge:w.default.bool,isAnimated:w.default.bool,isCentered:w.default.bool,focusOnMount:w.default.bool,restoreFocus:w.default.bool,onClose:w.default.func,appendToNode:w.default.any};var $=Q;$.Body=G,$.Close=K,$.Footer=q,$.FooterItem=J,$.Header=Y;export{$ as t};