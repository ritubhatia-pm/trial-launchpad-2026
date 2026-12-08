import{a as e,c as t,d as n,i as r,l as i,n as a,o,t as s}from"./jsx-runtime-DnFORT_7.js";import{g as c,m as l,n as u,p as d,s as f}from"./StyledBaseIcon-q87OpsiM.js";import{t as p}from"./getLineHeight-Kvc0vuDK.js";import{t as m}from"./useText-5uWJ4j8B.js";import{_ as h,g}from"./x-stroke.svg-CjIIcv4b.js";import{a as _,n as v,r as y}from"./index.esm-DbffOhsa.js";import{t as b}from"./createSizedIcon-BqDzfzL5.js";import{t as ee}from"./dist-Dy8atpgh.js";var x=(e,t)=>{let n=Object.keys(e),r=n.indexOf(t)+1;if(n[r]){let t=f(e[n[r]]);return`${t[0]-.02}${t[1]}`}};function te(e,t,n){let r,i,a,o=n&&n.breakpoints?n.breakpoints:l.breakpoints;if(typeof t==`string`?e===`up`?i=o[t]:e===`down`?t===`xl`?i=l.breakpoints.xs:a=x(o,t):e===`only`&&(i=o[t],a=x(o,t)):e===`between`&&(i=o[t[0]],a=x(o,t[1])),i)r=`@media (min-width: ${i})`,a&&(r=`${r} and (max-width: ${a})`);else if(a)r=`@media (max-width: ${a})`;else throw Error(`Unexpected query and breakpoint combination: '${e}', '${t}'.`);return r}var S=n(i()),ne=e=>{let[t,n]=(0,S.useState)();return(0,S.useEffect)(()=>{e&&e.document?n(e.document):n(document)},[e]),t},re=n(t()),C=n(c()),w=s();function T(e){return e&&e.ownerDocument||document}var E=(0,S.forwardRef)((e,t)=>(0,w.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,w.jsx)(`path`,{fill:`currentColor`,d:`M15.244 3.577a.834.834 0 0 1 1.179 1.178L11.178 10l5.245 5.244a.834.834 0 0 1-1.179 1.18L10 11.176l-5.244 5.245a.833.833 0 1 1-1.178-1.179L8.821 10 3.578 4.755a.832.832 0 1 1 1.178-1.178L10 8.821z`})})),ie=(0,S.createContext)(void 0),D=()=>{let e=(0,S.useContext)(ie);if(e===void 0)throw Error(`useModalContext must be used within a ModalsContext.Provider`);return e},O=`modals.backdrop`,k=a`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`,ae=e.div.attrs({"data-garden-id":O})`
  display: flex;
  position: fixed;
  inset: 0;
  align-items: ${e=>e.$isCentered&&`center`};
  justify-content: ${e=>e.$isCentered&&`center`};
  z-index: 400;
  background-color: ${({theme:e})=>u({theme:e,hue:`neutralHue`,transparency:e.opacity[1e3],light:{shade:900},dark:{shade:1200}})};
  overflow: auto;
  -webkit-overflow-scrolling: touch; /* [1] */
  font-family: ${e=>e.theme.fonts.system};
  direction: ${e=>e.theme.rtl&&`rtl`};

  ${e=>e.$isAnimated?r`
      animation: ${k} 0.15s ease-in;
    `:``};

  ${d};
`;ae.propTypes={$isCentered:C.default.bool,$isAnimated:C.default.bool};var oe=`modals.close`,A={top:2.5,side:6.5,size:10},se=e(h).attrs({"data-garden-id":oe})`
  position: absolute;
  top: ${e=>e.theme.space.base*A.top}px;
  ${e=>e.theme.rtl?`left`:`right`}: ${e=>`${e.theme.space.base*A.side}px`};

  /*
   * Sizes the close icon (20px asset) to 20px. '&& > svg' raises specificity
   * above Garden's IconButton icon-slot rule (16px), which would otherwise
   * clamp the asset.
   */
  && > svg {
    width: ${e=>b(e.theme)};
    height: ${e=>b(e.theme)};
  }

  ${d};
`,ce=e.div.attrs({"data-garden-id":`modals.header`})`
  display: block;
  position: ${e=>e.$isDanger&&`relative`};
  margin: 0;
  border-bottom: ${e=>e.theme.borders.sm};
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  ${e=>e.$isCloseButtonPresent&&`padding-${e.theme.rtl?`left`:`right`}: ${e.theme.space.base*(A.size+A.side+2)}px;`} /* [1] */
  line-height: ${e=>p(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.theme.fontWeights.semibold};

  ${({$isDanger:e,theme:t})=>r`
    border-bottom-color: ${u({theme:t,variable:`border.subtle`})};
    color: ${u({theme:t,variable:e?`foreground.danger`:`foreground.default`})};
  `};

  ${d};
`,le=e.div.attrs({"data-garden-id":`modals.body`})`
  display: block;
  margin: 0;
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  height: 100%;
  overflow: auto;
  line-height: ${e=>p(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  color-scheme: only ${e=>e.theme.colors.base};
  color: ${({theme:e})=>u({theme:e,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${d};
`,ue=e.span.attrs({"data-garden-id":`modals.footer_item`})`
  display: flex;
  margin-${e=>e.theme.rtl?`right`:`left`}: ${e=>e.theme.space.base*5}px;
  min-width: 0;

  &:first-child {
    margin-${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${d};
`,j=[`input:not([inert]):not([inert] *)`,`select:not([inert]):not([inert] *)`,`textarea:not([inert]):not([inert] *)`,`a[href]:not([inert]):not([inert] *)`,`area[href]:not([inert]):not([inert] *)`,`button:not([inert]):not([inert] *)`,`[tabindex]:not(slot):not([inert]):not([inert] *)`,`audio[controls]:not([inert]):not([inert] *)`,`video[controls]:not([inert]):not([inert] *)`,`[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)`,`details>summary:first-of-type:not([inert]):not([inert] *)`,`details:not([inert]):not([inert] *)`].join(`,`),de=typeof Element>`u`,M=de?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,N=!de&&Element.prototype.getRootNode?function(e){return e?.getRootNode?.call(e)}:function(e){return e?.ownerDocument},P=function(e,t){t===void 0&&(t=!0);var n=e?.getAttribute?.call(e,`inert`);return n===``||n===`true`||t&&e&&(typeof e.closest==`function`?e.closest(`[inert]`):P(e.parentNode))},fe=function(e){var t=e?.getAttribute?.call(e,`contenteditable`);return t===``||t===`true`},pe=function(e,t,n){if(P(e))return[];var r=Array.prototype.slice.apply(e.querySelectorAll(j));return t&&M.call(e,j)&&r.unshift(e),r=r.filter(n),r},F=function(e,t,n){for(var r=[],i=Array.from(e);i.length;){var a=i.shift();if(!P(a,!1))if(a.tagName===`SLOT`){var o=a.assignedElements(),s=F(o.length?o:a.children,!0,n);n.flatten?r.push.apply(r,s):r.push({scopeParent:a,candidates:s})}else{M.call(a,j)&&n.filter(a)&&(t||!e.includes(a))&&r.push(a);var c=a.shadowRoot||typeof n.getShadowRoot==`function`&&n.getShadowRoot(a),l=!P(c,!1)&&(!n.shadowRootFilter||n.shadowRootFilter(a));if(c&&l){var u=F(c===!0?a.children:c.children,!0,n);n.flatten?r.push.apply(r,u):r.push({scopeParent:a,candidates:u})}else i.unshift.apply(i,a.children)}}return r},me=function(e){return!isNaN(parseInt(e.getAttribute(`tabindex`),10))},I=function(e){if(!e)throw Error(`No node provided`);return e.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName)||fe(e))&&!me(e)?0:e.tabIndex},he=function(e,t){var n=I(e);return n<0&&t&&!me(e)?0:n},ge=function(e,t){return e.tabIndex===t.tabIndex?e.documentOrder-t.documentOrder:e.tabIndex-t.tabIndex},L=function(e){return e.tagName===`INPUT`},_e=function(e){return L(e)&&e.type===`hidden`},ve=function(e){return e.tagName===`DETAILS`&&Array.prototype.slice.apply(e.children).some(function(e){return e.tagName===`SUMMARY`})},ye=function(e,t){for(var n=0;n<e.length;n++)if(e[n].checked&&e[n].form===t)return e[n]},be=function(e){if(!e.name)return!0;var t=e.form||N(e),n=function(e){return t.querySelectorAll(`input[type="radio"][name="`+e+`"]`)},r;if(typeof window<`u`&&window.CSS!==void 0&&typeof window.CSS.escape==`function`)r=n(window.CSS.escape(e.name));else try{r=n(e.name)}catch(e){return console.error(`Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s`,e.message),!1}var i=ye(r,e.form);return!i||i===e},xe=function(e){return L(e)&&e.type===`radio`},Se=function(e){return xe(e)&&!be(e)},Ce=function(e){var t=e&&N(e),n=t?.host,r=!1;if(t&&t!==e){var i,a,o;for(r=!!((i=n)!=null&&(a=i.ownerDocument)!=null&&a.contains(n)||e!=null&&(o=e.ownerDocument)!=null&&o.contains(e));!r&&n;){var s,c;t=N(n),n=t?.host,r=!!((s=n)!=null&&(c=s.ownerDocument)!=null&&c.contains(n))}}return r},R=function(e){var t=e.getBoundingClientRect(),n=t.width,r=t.height;return n===0&&r===0},we=function(e,t){var n=t.displayCheck,r=t.getShadowRoot;if(n===`full-native`&&`checkVisibility`in e)return!e.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});var i=getComputedStyle(e).visibility;if(i===`hidden`||i===`collapse`)return!0;var a=M.call(e,`details>summary:first-of-type`)?e.parentElement:e;if(M.call(a,`details:not([open]) *`))return!0;if(!n||n===`full`||n===`full-native`||n===`legacy-full`){if(typeof r==`function`){for(var o=e;e;){var s=e.parentElement,c=N(e);if(s&&!s.shadowRoot&&r(s)===!0)return R(e);e=e.assignedSlot?e.assignedSlot:!s&&c!==e.ownerDocument?c.host:s}e=o}if(Ce(e))return!e.getClientRects().length;if(n!==`legacy-full`)return!0}else if(n===`non-zero-area`)return R(e);return!1},Te=function(e){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))for(var t=e.parentElement;t;){if(t.tagName===`FIELDSET`&&t.disabled){for(var n=0;n<t.children.length;n++){var r=t.children.item(n);if(r.tagName===`LEGEND`)return M.call(t,`fieldset[disabled] *`)?!0:!r.contains(e)}return!0}t=t.parentElement}return!1},Ee=function(e,t){return!(t.disabled||_e(t)||we(t,e)||ve(t)||Te(t))},z=function(e,t){return!(Se(t)||I(t)<0||!Ee(e,t))},De=function(e){var t=parseInt(e.getAttribute(`tabindex`),10);return!!(isNaN(t)||t>=0)},B=function(e){var t=[],n=[];return e.forEach(function(e,r){var i=!!e.scopeParent,a=i?e.scopeParent:e,o=he(a,i),s=i?B(e.candidates):a;o===0?i?t.push.apply(t,s):t.push(a):n.push({documentOrder:r,tabIndex:o,item:e,isScope:i,content:s})}),n.sort(ge).reduce(function(e,t){return t.isScope?e.push.apply(e,t.content):e.push(t.content),e},[]).concat(t)},Oe=function(e,t){return t||={},B(t.getShadowRoot?F([e],t.includeContainer,{filter:z.bind(null,t),flatten:!1,getShadowRoot:t.getShadowRoot,shadowRootFilter:De}):pe(e,t.includeContainer,z.bind(null,t)))};function ke(e){return e&&e.ownerDocument||document}function V(e){e===void 0&&(e=ke());try{var t=e.activeElement;return!t||!t.nodeName?null:t}catch{return e.body}}var H=({focusOnMount:e=!0,restoreFocus:t=!0,environment:n,focusElem:r,containerRef:i}={containerRef:(0,S.createRef)()})=>{let a=(0,S.useRef)(null),[o,s]=(0,S.useState)(i.current);(0,S.useEffect)(()=>{i.current!==o&&s(i.current)});let c=(0,S.useCallback)(e=>{let t=e;r?r(t):t&&t.focus()},[r]),l=()=>{if(!o)throw Error(`Accessibility Error: You must apply the ref prop to your containing element.`)},u=()=>{let e=V(n||document),t=o;return t.contains(e)?e:t},d=()=>{let e=Oe(o);return{firstItem:e[0]||u(),lastItem:e[e.length-1]||u()}};return(0,S.useEffect)(()=>{let r=n||document;return a.current=V(r),e&&c(o),()=>{let e=a.current!==r.body,n=a.current!==null;e&&n&&t&&c(a.current)}},[e,t,n,c,o]),{getContainerProps:({onKeyDown:e,...t}={})=>({onKeyDown:y(e,e=>{if(e.key!==v.TAB)return;l();let t=d();e.shiftKey&&(e.target===t.firstItem||e.target===o)&&(c(t.lastItem),e.preventDefault()),!e.shiftKey&&e.target===t.lastItem&&(c(t.firstItem),e.preventDefault())}),"data-garden-container-id":`containers.focusjail`,"data-garden-container-version":`2.0.22`,...t}),focusElement:c}},U=({children:e,render:t=e,...n})=>S.createElement(S.Fragment,null,t(H(n)));U.propTypes={children:C.default.func,render:C.default.func,focusOnMount:C.default.bool,restoreFocus:C.default.bool,environment:C.default.any,containerRef:C.default.any.isRequired,focusElem:C.default.func},U.defaultProps={focusOnMount:!0,restoreFocus:!0};var W=({closeOnBlur:e,environment:t,focusOnMount:n,idPrefix:r,modalRef:i,onClose:a,restoreFocus:o})=>{let s=_(r),c=`${s}__title`,l=`${s}__content`,u=(0,S.useRef)(!1),d=(0,S.useRef)(!1),f=e=>{a?.(e)},p=({onMouseDown:e,onMouseUp:t,...n}={})=>{let r=`containers.modal`;return{onMouseDown:y(e,()=>{u.current=!0}),onMouseUp:y(t,e=>{let t=e.target,n=r===t.getAttribute(`data-garden-container-id`);!d.current&&n&&f(e),d.current=!1,setTimeout(()=>{u.current=!1})}),"data-garden-container-id":r,"data-garden-container-version":`2.0.0`,...n}},m=({role:n=`dialog`,onBlur:r,onKeyDown:a,onMouseDown:o,...s}={})=>({role:n===null?void 0:n,tabIndex:-1,"aria-modal":!0,"aria-labelledby":c,"aria-describedby":l,onBlur:y(r,e?e=>{let n=t||document,r=e.relatedTarget;(r===null||!i.current?.contains(r))&&setTimeout(()=>{let t=n.activeElement;u.current||i.current?.contains(t)||f(e)})}:void 0),onMouseDown:y(o,()=>{d.current=!0}),onKeyDown:y(a,e=>{e.key===v.ESCAPE&&f(e)}),...s}),h=({id:e=c,...t}={})=>({id:e,...t}),g=({id:e=l,...t}={})=>({id:e,...t}),b=({onClick:e,...t})=>({onClick:y(e,e=>{f(e)}),...t}),{getContainerProps:ee}=H({containerRef:i,focusOnMount:n,restoreFocus:o,environment:t});return{getBackdropProps:p,getModalProps:e=>ee(m(e)),getTitleProps:h,getContentProps:g,getCloseProps:b,closeModal:f}},G=({children:e,render:t=e,...n})=>S.createElement(S.Fragment,null,t(W(n)));G.propTypes={children:C.default.func,render:C.default.func,onClose:C.default.func,modalRef:C.default.any.isRequired,idPrefix:C.default.string,focusOnMount:C.default.bool,restoreFocus:C.default.bool,environment:C.default.any},G.defaultProps={focusOnMount:!0,restoreFocus:!0};var Ae=`modals.modal`,je=a`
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
`,K=e.div.attrs({"data-garden-id":Ae})`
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

  ${e=>e.$isAnimated?r`
      animation: ${je} 0.3s ease-in;
    `:``};

  ${e=>r`
    ${te(`up`,e.$isLarge?`md`:`sm`,e.theme)} {
      width: ${e.$isLarge?e.theme.breakpoints.md:e.theme.breakpoints.sm};
    }
  `};

  ${({theme:e})=>{let t=`${e.space.base*5}px`,n=`${e.space.base*7}px`,i=u({variable:`shadow.large`,theme:e}),a=e.shadows.lg(t,n,i);return r`
    border-color: ${u({theme:e,variable:`border.default`})};
    box-shadow: ${a};
    background-color: ${u({theme:e,variable:`background.raised`})};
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

  ${d};
`;K.propTypes={$isLarge:C.default.bool,$isAnimated:C.default.bool};var Me=(0,S.forwardRef)((e,t)=>{let{getContentProps:n}=D();return S.createElement(le,{...n(e),ref:t})});Me.displayName=`Modal.Body`;var q=(0,S.forwardRef)((e,t)=>{let{getCloseProps:n,setIsCloseButtonPresent:r}=D();(0,S.useEffect)(()=>(r(!0),()=>r(!1)));let i=m(q,e,`aria-label`,`Close modal`,e[`aria-describedby`]===void 0);return S.createElement(se,{...n({...e,"aria-label":i}),ref:t},S.createElement(E,null))});q.displayName=`Modal.Close`;var Ne=e.div.attrs({"data-garden-id":`modals.footer`})`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  border-top: ${e=>e.$isLarge&&`${e.theme.borders.sm} ${u({theme:e.theme,variable:`border.default`})}`};
  padding: ${e=>e.$isLarge?`${e.theme.space.base*8}px ${e.theme.space.base*10}px`:`${e.theme.space.base*5}px ${e.theme.space.base*10}px ${e.theme.space.base*8}px`};

  ${d};
`,Pe=S.forwardRef((e,t)=>{let{isLarge:n}=D();return S.createElement(Ne,{ref:t,$isLarge:n,...e})});Pe.displayName=`Modal.Footer`;var Fe=S.forwardRef((e,t)=>S.createElement(ue,{ref:t,...e}));Fe.displayName=`Modal.FooterItem`;var Ie=e(g)`
  position: absolute;
  top: ${e=>e.theme.space.md};
  ${e=>e.theme.rtl?`right`:`left`}: ${e=>`${e.theme.space.sm}`};
  width: ${e=>b(e.theme)};
  height: ${e=>b(e.theme)};
`,J=(0,S.forwardRef)(({children:e,isDanger:t,tag:n=`div`,...r},i)=>{let{isCloseButtonPresent:a,hasHeader:o,setHasHeader:s,getTitleProps:c}=D();return(0,S.useEffect)(()=>(!o&&s&&s(!0),()=>{o&&s&&s(!1)}),[o,s]),S.createElement(ce,{...c(r),as:n,$isCloseButtonPresent:a,$isDanger:t,ref:i},!!t&&S.createElement(Ie,null),e)});J.displayName=`Modal.Header`,J.propTypes={isDanger:C.default.bool,tag:C.default.any};function Le(e){return`nodeType`in e&&e.nodeType===document.DOCUMENT_NODE}function Re(e){return`window`in e&&e.window===e?e:Le(e)&&e.defaultView||!1}function Y(e){var t=T(e);return t&&t.defaultView||window}function ze(e,t){return Y(e).getComputedStyle(e,t)}var Be=/([A-Z])/g;function Ve(e){return e.replace(Be,`-$1`).toLowerCase()}var He=/^ms-/;function X(e){return Ve(e).replace(He,`-ms-`)}var Ue=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function We(e){return!!(e&&Ue.test(e))}function Ge(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(X(t))||ze(e).getPropertyValue(X(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(X(i)):We(i)?r+=i+`(`+a+`) `:n+=X(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var Ke=!!(typeof window<`u`&&window.document&&window.document.createElement),Z;function qe(e){if((!Z&&Z!==0||e)&&Ke){var t=document.createElement(`div`);t.style.position=`absolute`,t.style.top=`-9999px`,t.style.width=`50px`,t.style.height=`50px`,t.style.overflow=`scroll`,document.body.appendChild(t),Z=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return Z}var Je=e=>{let t=T(e),n=Y(t),r=e&&e.tagName.toLowerCase()===`body`;if(!Re(t)&&!r)return e.scrollHeight>e.clientHeight;let i=n.getComputedStyle(t.body),a=parseInt(i.getPropertyValue(`margin-left`),10),o=parseInt(i.getPropertyValue(`margin-right`),10);return a+t.body.clientWidth+o<n.innerWidth},Q=(0,S.forwardRef)(({backdropProps:e,children:t,onClose:n,isLarge:r,isCentered:i=!0,isAnimated:a=!0,id:s,appendToNode:c,focusOnMount:l,restoreFocus:u,...d},f)=>{let p=(0,S.useContext)(o),h=(0,S.useRef)(null),g=ne(p),[_,v]=(0,S.useState)(!1),[y,b]=(0,S.useState)(!1),{getBackdropProps:x,getModalProps:te,getTitleProps:C,getContentProps:w,getCloseProps:T}=W({idPrefix:s,onClose:n,modalRef:h,focusOnMount:l,restoreFocus:u,environment:g});(0,S.useEffect)(()=>{if(!g)return;let e=g.querySelector(`html`),t=g.querySelector(`body`),n,r;if(t){if(Je(t)){let e=qe(),n=parseInt(Ge(t,`paddingRight`)||`0`,10);r=t.style.paddingRight,t.style.paddingRight=`${n+e}px`}return e&&(n=e.style.overflow,e.style.overflow=`hidden`),()=>{e&&(e.style.overflow=n),t.style.paddingRight=r}}},[g]);let E=(0,S.useMemo)(()=>{if(c)return c;if(g)return g.body},[c,g]),D=(0,S.useMemo)(()=>({isLarge:r,isCloseButtonPresent:_,hasHeader:y,setHasHeader:b,getTitleProps:C,getContentProps:w,getCloseProps:T,setIsCloseButtonPresent:v}),[r,y,_,C,w,T]),O=te({"aria-describedby":void 0,...y?{}:{"aria-labelledby":void 0}}),k=y?`aria-labelledby`:`aria-label`,oe=y?O[`aria-labelledby`]:`Modal dialog`,A=y?O[`aria-labelledby`]:d[`aria-label`],se={[k]:m(Q,{[k]:A},k,oe,h.current!==null)};return E?(0,re.createPortal)(S.createElement(ie.Provider,{value:D},S.createElement(ae,{$isCentered:i,$isAnimated:a,...x(e)},S.createElement(K,{$isCentered:i,$isAnimated:a,$isLarge:r,...O,...se,...d,ref:ee([f,h])},t))),E):null});Q.displayName=`Modal`,Q.propTypes={backdropProps:C.default.object,isLarge:C.default.bool,isAnimated:C.default.bool,isCentered:C.default.bool,focusOnMount:C.default.bool,restoreFocus:C.default.bool,onClose:C.default.func,appendToNode:C.default.any};var $=Q;$.Body=Me,$.Close=q,$.Footer=Pe,$.FooterItem=Fe,$.Header=J;export{$ as t};