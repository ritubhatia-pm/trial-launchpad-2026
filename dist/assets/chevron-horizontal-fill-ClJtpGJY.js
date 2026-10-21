import{A as e,C as t,E as n,M as r,O as i,S as a,T as o,b as s,d as c,f as l,j as u,m as d,s as f,u as p,y as m}from"./PrototypeToolsGate-Czi97Swa.js";import{a as h,n as g,r as _}from"./index.esm-CwoagF8Z.js";import{l as v,r as y}from"./sparkle-fill-DH0jfGIT.js";import{l as b}from"./joes-coffee-logo-BPhFkWRT.js";var x=(e,t)=>{let n=Object.keys(e),r=n.indexOf(t)+1;if(n[r]){let t=d(e[n[r]]);return`${t[0]-.02}${t[1]}`}};function S(e,t,n){let r,i,a,o=n&&n.breakpoints?n.breakpoints:s.breakpoints;if(typeof t==`string`?e===`up`?i=o[t]:e===`down`?t===`xl`?i=s.breakpoints.xs:a=x(o,t):e===`only`&&(i=o[t],a=x(o,t)):e===`between`&&(i=o[t[0]],a=x(o,t[1])),i)r=`@media (min-width: ${i})`,a&&(r=`${r} and (max-width: ${a})`);else if(a)r=`@media (max-width: ${a})`;else throw Error(`Unexpected query and breakpoint combination: '${e}', '${t}'.`);return r}var C=r(u()),ee=e=>{let[t,n]=(0,C.useState)();return(0,C.useEffect)(()=>{e&&e.document?n(e.document):n(document)},[e]),t},w=r(a()),T=`loaders.skeleton`,E=t([`0%,60%{opacity:0;}100%{opacity:1;}`]),D=t([`0%{transform:translateX(-100%);}100%{transform:translateX(100%);}`]),te=t([`0%{transform:translateX(100%);}100%{transform:translateX(-100%)}`]),O=({theme:e,$isLight:t})=>{let n;return n=l(t?{theme:e,hue:`white`,transparency:e.opacity[200]}:{theme:e,transparency:e.opacity[200],light:{hue:`neutralHue`,shade:700},dark:{hue:`white`}}),n},k=n.div.attrs({"data-garden-id":T,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledSkeleton`,componentId:`sc-1raozze-0`})([`display:inline-block;position:relative;animation:`,` 750ms linear;border-radius:`,`;background-color:`,`;width:`,`;height:`,`;overflow:hidden;line-height:`,`;&::before{position:absolute;top:0;width:1000px;height:100%;content:'';`,` `,`}`,`;`],E,e=>e.theme.borderRadii.md,O,e=>e.$width,e=>e.$height,e=>c(e.theme.fontSizes.sm,e.theme.space.base*5),({theme:e})=>e.rtl?o([`animation:`,` 1.5s ease-in-out 300ms infinite;`],te):o([`animation:`,` 1.5s ease-in-out 300ms infinite;`],D),e=>o([`background-image:linear-gradient( `,`,transparent,`,`,transparent );`],e.theme.rtl?`-45deg`:`45deg`,O),m),A=(0,C.forwardRef)(({width:e=`100%`,height:t=`100%`,isLight:n,...r},i)=>C.createElement(k,Object.assign({ref:i,$isLight:n,$width:e,$height:t},r),`\xA0`));A.displayName=`Skeleton`,A.propTypes={width:w.default.string,height:w.default.string,isLight:w.default.bool};var j=v,ne=r(e()),M=f();function N(e){return e&&e.ownerDocument||document}function re(e){return t=>{for(let n of e)P(n,t)}}function ie(e){return t=>{let n=[];for(let r of e){let e=P(r,t),i=typeof e==`function`;n.push(i?e:()=>P(r,null))}return()=>{for(let e of n)e()}}}function P(e,t){if(typeof e==`function`)return e(t);e&&(e.current=t)}var ae=parseInt(C.version.split(`.`)[0],10)>=19?ie:re,oe=(0,C.forwardRef)((e,t)=>(0,M.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,M.jsx)(`path`,{fill:`currentColor`,d:`M15.244 3.577a.834.834 0 0 1 1.179 1.178L11.178 10l5.245 5.244a.834.834 0 0 1-1.179 1.18L10 11.176l-5.244 5.245a.833.833 0 1 1-1.178-1.179L8.821 10 3.578 4.755a.832.832 0 1 1 1.178-1.178L10 8.821z`})})),se=A,ce=(0,C.createContext)(void 0),F=()=>{let e=(0,C.useContext)(ce);if(e===void 0)throw Error(`useModalContext must be used within a ModalsContext.Provider`);return e},le=`modals.backdrop`,ue=t`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`,I=n.div.attrs({"data-garden-id":le})`
  display: flex;
  position: fixed;
  inset: 0;
  align-items: ${e=>e.$isCentered&&`center`};
  justify-content: ${e=>e.$isCentered&&`center`};
  z-index: 400;
  background-color: ${({theme:e})=>l({theme:e,hue:`neutralHue`,transparency:e.opacity[1e3],light:{shade:900},dark:{shade:1200}})};
  overflow: auto;
  -webkit-overflow-scrolling: touch; /* [1] */
  font-family: ${e=>e.theme.fonts.system};
  direction: ${e=>e.theme.rtl&&`rtl`};

  ${e=>e.$isAnimated?o`
      animation: ${ue} 0.15s ease-in;
    `:``};

  ${m};
`;I.propTypes={$isCentered:w.default.bool,$isAnimated:w.default.bool};var de=`modals.close`,L={top:2.5,side:6.5,size:10},fe=n(v).attrs({"data-garden-id":de})`
  position: absolute;
  top: ${e=>e.theme.space.base*L.top}px;
  ${e=>e.theme.rtl?`left`:`right`}: ${e=>`${e.theme.space.base*L.side}px`};

  /*
   * Sizes the close icon (20px asset) to 20px. '&& > svg' raises specificity
   * above Garden's IconButton icon-slot rule (16px), which would otherwise
   * clamp the asset.
   */
  && > svg {
    width: ${e=>b(e.theme)};
    height: ${e=>b(e.theme)};
  }

  ${m};
`,pe=n.div.attrs({"data-garden-id":`modals.header`})`
  display: block;
  position: ${e=>e.$isDanger&&`relative`};
  margin: 0;
  border-bottom: ${e=>e.theme.borders.sm};
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  ${e=>e.$isCloseButtonPresent&&`padding-${e.theme.rtl?`left`:`right`}: ${e.theme.space.base*(L.size+L.side+2)}px;`} /* [1] */
  line-height: ${e=>c(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.theme.fontWeights.semibold};

  ${({$isDanger:e,theme:t})=>{let n=l({theme:t,variable:`border.subtle`}),r=l({theme:t,variable:e?`foreground.danger`:`foreground.default`});return o`
    border-bottom-color: ${n};
    color: ${r};
  `}};

  ${m};
`,me=n.div.attrs({"data-garden-id":`modals.body`})`
  display: block;
  margin: 0;
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  height: 100%;
  overflow: auto;
  line-height: ${e=>c(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  color-scheme: only ${e=>e.theme.colors.base};
  color: ${({theme:e})=>l({theme:e,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${m};
`,he=n.span.attrs({"data-garden-id":`modals.footer_item`})`
  display: flex;
  margin-${e=>e.theme.rtl?`right`:`left`}: ${e=>e.theme.space.base*5}px;
  min-width: 0;

  &:first-child {
    margin-${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${m};
`,R=[`input:not([inert]):not([inert] *)`,`select:not([inert]):not([inert] *)`,`textarea:not([inert]):not([inert] *)`,`a[href]:not([inert]):not([inert] *)`,`area[href]:not([inert]):not([inert] *)`,`button:not([inert]):not([inert] *)`,`[tabindex]:not(slot):not([inert]):not([inert] *)`,`audio[controls]:not([inert]):not([inert] *)`,`video[controls]:not([inert]):not([inert] *)`,`[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)`,`details>summary:first-of-type:not([inert]):not([inert] *)`,`details:not([inert]):not([inert] *)`].join(`,`),z=typeof Element>`u`,B=z?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,V=!z&&Element.prototype.getRootNode?function(e){return e?.getRootNode?.call(e)}:function(e){return e?.ownerDocument},H=function(e,t){t===void 0&&(t=!0);var n=e?.getAttribute?.call(e,`inert`);return n===``||n===`true`||t&&e&&(typeof e.closest==`function`?e.closest(`[inert]`):H(e.parentNode))},ge=function(e){var t=e?.getAttribute?.call(e,`contenteditable`);return t===``||t===`true`},_e=function(e,t,n){if(H(e))return[];var r=Array.prototype.slice.apply(e.querySelectorAll(R));return t&&B.call(e,R)&&r.unshift(e),r=r.filter(n),r},U=function(e,t,n){for(var r=[],i=Array.from(e);i.length;){var a=i.shift();if(!H(a,!1)){if(a.tagName===`SLOT`){var o=a.assignedElements(),s=U(o.length?o:a.children,!0,n);n.flatten?r.push.apply(r,s):r.push({scopeParent:a,candidates:s})}else{B.call(a,R)&&n.filter(a)&&(t||!e.includes(a))&&r.push(a);var c=a.shadowRoot||typeof n.getShadowRoot==`function`&&n.getShadowRoot(a),l=!H(c,!1)&&(!n.shadowRootFilter||n.shadowRootFilter(a));if(c&&l){var u=U(c===!0?a.children:c.children,!0,n);n.flatten?r.push.apply(r,u):r.push({scopeParent:a,candidates:u})}else i.unshift.apply(i,a.children)}}}return r},W=function(e){return!isNaN(parseInt(e.getAttribute(`tabindex`),10))},G=function(e){if(!e)throw Error(`No node provided`);return e.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName)||ge(e))&&!W(e)?0:e.tabIndex},ve=function(e,t){var n=G(e);return n<0&&t&&!W(e)?0:n},ye=function(e,t){return e.tabIndex===t.tabIndex?e.documentOrder-t.documentOrder:e.tabIndex-t.tabIndex},K=function(e){return e.tagName===`INPUT`},be=function(e){return K(e)&&e.type===`hidden`},xe=function(e){return e.tagName===`DETAILS`&&Array.prototype.slice.apply(e.children).some(function(e){return e.tagName===`SUMMARY`})},Se=function(e,t){for(var n=0;n<e.length;n++)if(e[n].checked&&e[n].form===t)return e[n]},Ce=function(e){if(!e.name)return!0;var t=e.form||V(e),n=function(e){return t.querySelectorAll(`input[type="radio"][name="`+e+`"]`)},r;if(typeof window<`u`&&window.CSS!==void 0&&typeof window.CSS.escape==`function`)r=n(window.CSS.escape(e.name));else try{r=n(e.name)}catch(e){return console.error(`Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s`,e.message),!1}var i=Se(r,e.form);return!i||i===e},we=function(e){return K(e)&&e.type===`radio`},Te=function(e){return we(e)&&!Ce(e)},Ee=function(e){var t=e&&V(e),n=t?.host,r=!1;if(t&&t!==e){var i,a,o;for(r=!!((i=n)!=null&&(a=i.ownerDocument)!=null&&a.contains(n)||e!=null&&(o=e.ownerDocument)!=null&&o.contains(e));!r&&n;){var s,c;t=V(n),n=t?.host,r=!!((s=n)!=null&&(c=s.ownerDocument)!=null&&c.contains(n))}}return r},q=function(e){var t=e.getBoundingClientRect(),n=t.width,r=t.height;return n===0&&r===0},De=function(e,t){var n=t.displayCheck,r=t.getShadowRoot;if(n===`full-native`&&`checkVisibility`in e)return!e.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});var i=getComputedStyle(e).visibility;if(i===`hidden`||i===`collapse`)return!0;var a=B.call(e,`details>summary:first-of-type`)?e.parentElement:e;if(B.call(a,`details:not([open]) *`))return!0;if(!n||n===`full`||n===`full-native`||n===`legacy-full`){if(typeof r==`function`){for(var o=e;e;){var s=e.parentElement,c=V(e);if(s&&!s.shadowRoot&&r(s)===!0)return q(e);e=e.assignedSlot?e.assignedSlot:!s&&c!==e.ownerDocument?c.host:s}e=o}if(Ee(e))return!e.getClientRects().length;if(n!==`legacy-full`)return!0}else if(n===`non-zero-area`)return q(e);return!1},Oe=function(e){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))for(var t=e.parentElement;t;){if(t.tagName===`FIELDSET`&&t.disabled){for(var n=0;n<t.children.length;n++){var r=t.children.item(n);if(r.tagName===`LEGEND`)return B.call(t,`fieldset[disabled] *`)?!0:!r.contains(e)}return!0}t=t.parentElement}return!1},ke=function(e,t){return!(t.disabled||be(t)||De(t,e)||xe(t)||Oe(t))},Ae=function(e,t){return!(Te(t)||G(t)<0||!ke(e,t))},je=function(e){var t=parseInt(e.getAttribute(`tabindex`),10);return!!(isNaN(t)||t>=0)},Me=function(e){var t=[],n=[];return e.forEach(function(e,r){var i=!!e.scopeParent,a=i?e.scopeParent:e,o=ve(a,i),s=i?Me(e.candidates):a;o===0?i?t.push.apply(t,s):t.push(a):n.push({documentOrder:r,tabIndex:o,item:e,isScope:i,content:s})}),n.sort(ye).reduce(function(e,t){return t.isScope?e.push.apply(e,t.content):e.push(t.content),e},[]).concat(t)},Ne=function(e,t){return t||={},Me(t.getShadowRoot?U([e],t.includeContainer,{filter:Ae.bind(null,t),flatten:!1,getShadowRoot:t.getShadowRoot,shadowRootFilter:je}):_e(e,t.includeContainer,Ae.bind(null,t)))};function Pe(e){return e&&e.ownerDocument||document}function Fe(e){e===void 0&&(e=Pe());try{var t=e.activeElement;return!t||!t.nodeName?null:t}catch{return e.body}}var Ie=({focusOnMount:e=!0,restoreFocus:t=!0,environment:n,focusElem:r,containerRef:i}={containerRef:(0,C.createRef)()})=>{let a=(0,C.useRef)(null),[o,s]=(0,C.useState)(i.current);(0,C.useEffect)(()=>{i.current!==o&&s(i.current)});let c=(0,C.useCallback)(e=>{let t=e;r?r(t):t&&t.focus()},[r]),l=()=>{if(!o)throw Error(`Accessibility Error: You must apply the ref prop to your containing element.`)},u=()=>{let e=Fe(n||document),t=o;return t.contains(e)?e:t},d=()=>{let e=Ne(o);return{firstItem:e[0]||u(),lastItem:e[e.length-1]||u()}};return(0,C.useEffect)(()=>{let r=n||document;return a.current=Fe(r),e&&c(o),()=>{let e=a.current!==r.body,n=a.current!==null;e&&n&&t&&c(a.current)}},[e,t,n,c,o]),{getContainerProps:({onKeyDown:e,...t}={})=>({onKeyDown:_(e,e=>{if(e.key!==g.TAB)return;l();let t=d();e.shiftKey&&(e.target===t.firstItem||e.target===o)&&(c(t.lastItem),e.preventDefault()),!e.shiftKey&&e.target===t.lastItem&&(c(t.firstItem),e.preventDefault())}),"data-garden-container-id":`containers.focusjail`,"data-garden-container-version":`2.0.22`,...t}),focusElement:c}};w.default.func,w.default.func,w.default.bool,w.default.bool,w.default.any,w.default.any.isRequired,w.default.func;var Le=({closeOnBlur:e,environment:t,focusOnMount:n,idPrefix:r,modalRef:i,onClose:a,restoreFocus:o})=>{let s=h(r),c=`${s}__title`,l=`${s}__content`,u=(0,C.useRef)(!1),d=(0,C.useRef)(!1),f=e=>{a?.(e)},p=({onMouseDown:e,onMouseUp:t,...n}={})=>{let r=`containers.modal`;return{onMouseDown:_(e,()=>{u.current=!0}),onMouseUp:_(t,e=>{let t=e.target,n=r===t.getAttribute(`data-garden-container-id`);!d.current&&n&&f(e),d.current=!1,setTimeout(()=>{u.current=!1})}),"data-garden-container-id":r,"data-garden-container-version":`2.0.0`,...n}},m=({role:n=`dialog`,onBlur:r,onKeyDown:a,onMouseDown:o,...s}={})=>({role:n===null?void 0:n,tabIndex:-1,"aria-modal":!0,"aria-labelledby":c,"aria-describedby":l,onBlur:_(r,e?e=>{let n=t||document,r=e.relatedTarget;(r===null||!i.current?.contains(r))&&setTimeout(()=>{let t=n.activeElement;u.current||i.current?.contains(t)||f(e)})}:void 0),onMouseDown:_(o,()=>{d.current=!0}),onKeyDown:_(a,e=>{e.key===g.ESCAPE&&f(e)}),...s}),v=({id:e=c,...t}={})=>({id:e,...t}),y=({id:e=l,...t}={})=>({id:e,...t}),b=({onClick:e,...t})=>({onClick:_(e,e=>{f(e)}),...t}),{getContainerProps:x}=Ie({containerRef:i,focusOnMount:n,restoreFocus:o,environment:t});return{getBackdropProps:p,getModalProps:e=>x(m(e)),getTitleProps:v,getContentProps:y,getCloseProps:b,closeModal:f}};w.default.func,w.default.func,w.default.func,w.default.any.isRequired,w.default.string,w.default.bool,w.default.bool,w.default.any;var Re=`modals.modal`,ze=t`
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
`,Be=n.div.attrs({"data-garden-id":Re})`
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

  ${e=>e.$isAnimated?o`
      animation: ${ze} 0.3s ease-in;
    `:``};

  ${e=>o`
    ${S(`up`,e.$isLarge?`md`:`sm`,e.theme)} {
      width: ${e.$isLarge?e.theme.breakpoints.md:e.theme.breakpoints.sm};
    }
  `};

  ${({theme:e})=>{let t=`${e.space.base*5}px`,n=`${e.space.base*7}px`,r=l({variable:`shadow.large`,theme:e}),i=e.shadows.lg(t,n,r),a=l({theme:e,variable:`border.default`}),s=l({theme:e,variable:`background.raised`});return o`
    border-color: ${a};
    box-shadow: ${i};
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

  ${m};
`;Be.propTypes={$isLarge:w.default.bool,$isAnimated:w.default.bool};var Ve=(0,C.forwardRef)((e,t)=>{let{getContentProps:n}=F();return C.createElement(me,{...n(e),ref:t})});Ve.displayName=`Modal.Body`;var J=(0,C.forwardRef)((e,t)=>{let{getCloseProps:n,setIsCloseButtonPresent:r}=F();(0,C.useEffect)(()=>(r(!0),()=>r(!1)));let i=p(J,e,`aria-label`,`Close modal`,e[`aria-describedby`]===void 0);return C.createElement(fe,{...n({...e,"aria-label":i}),ref:t},C.createElement(oe,null))});J.displayName=`Modal.Close`;var He=n.div.attrs({"data-garden-id":`modals.footer`})`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  border-top: ${e=>e.$isLarge&&`${e.theme.borders.sm} ${l({theme:e.theme,variable:`border.default`})}`};
  padding: ${e=>e.$isLarge?`${e.theme.space.base*8}px ${e.theme.space.base*10}px`:`${e.theme.space.base*5}px ${e.theme.space.base*10}px ${e.theme.space.base*8}px`};

  ${m};
`,Ue=C.forwardRef((e,t)=>{let{isLarge:n}=F();return C.createElement(He,{ref:t,$isLarge:n,...e})});Ue.displayName=`Modal.Footer`;var We=C.forwardRef((e,t)=>C.createElement(he,{ref:t,...e}));We.displayName=`Modal.FooterItem`;var Ge=n(y)`
  position: absolute;
  top: ${e=>e.theme.space.md};
  ${e=>e.theme.rtl?`right`:`left`}: ${e=>`${e.theme.space.sm}`};
  width: ${e=>b(e.theme)};
  height: ${e=>b(e.theme)};
`,Y=(0,C.forwardRef)(({children:e,isDanger:t,tag:n=`div`,...r},i)=>{let{isCloseButtonPresent:a,hasHeader:o,setHasHeader:s,getTitleProps:c}=F();return(0,C.useEffect)(()=>(!o&&s&&s(!0),()=>{o&&s&&s(!1)}),[o,s]),C.createElement(pe,{...c(r),as:n,$isCloseButtonPresent:a,$isDanger:t,ref:i},!!t&&C.createElement(Ge,null),e)});Y.displayName=`Modal.Header`,Y.propTypes={isDanger:w.default.bool,tag:w.default.any};function Ke(e){return`nodeType`in e&&e.nodeType===document.DOCUMENT_NODE}function qe(e){return`window`in e&&e.window===e?e:Ke(e)&&e.defaultView||!1}function Je(e){var t=N(e);return t&&t.defaultView||window}function Ye(e,t){return Je(e).getComputedStyle(e,t)}var Xe=/([A-Z])/g;function Ze(e){return e.replace(Xe,`-$1`).toLowerCase()}var Qe=/^ms-/;function X(e){return Ze(e).replace(Qe,`-ms-`)}var $e=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function et(e){return!!(e&&$e.test(e))}function tt(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(X(t))||Ye(e).getPropertyValue(X(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(X(i)):et(i)?r+=i+`(`+a+`) `:n+=X(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var nt=!!(typeof window<`u`&&window.document&&window.document.createElement),Z;function rt(e){if((!Z&&Z!==0||e)&&nt){var t=document.createElement(`div`);t.style.position=`absolute`,t.style.top=`-9999px`,t.style.width=`50px`,t.style.height=`50px`,t.style.overflow=`scroll`,document.body.appendChild(t),Z=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return Z}var it=e=>{let t=N(e),n=Je(t),r=e&&e.tagName.toLowerCase()===`body`;if(!qe(t)&&!r)return e.scrollHeight>e.clientHeight;let i=n.getComputedStyle(t.body),a=parseInt(i.getPropertyValue(`margin-left`),10),o=parseInt(i.getPropertyValue(`margin-right`),10);return a+t.body.clientWidth+o<n.innerWidth},Q=(0,C.forwardRef)(({backdropProps:e,children:t,onClose:n,isLarge:r,isCentered:a=!0,isAnimated:o=!0,id:s,appendToNode:c,focusOnMount:l,restoreFocus:u,...d},f)=>{let m=(0,C.useContext)(i),h=(0,C.useRef)(null),g=ee(m),[_,v]=(0,C.useState)(!1),[y,b]=(0,C.useState)(!1),{getBackdropProps:x,getModalProps:S,getTitleProps:w,getContentProps:T,getCloseProps:E}=Le({idPrefix:s,onClose:n,modalRef:h,focusOnMount:l,restoreFocus:u,environment:g});(0,C.useEffect)(()=>{if(!g)return;let e=g.querySelector(`html`),t=g.querySelector(`body`),n,r;if(t){if(it(t)){let e=rt(),n=parseInt(tt(t,`paddingRight`)||`0`,10);r=t.style.paddingRight,t.style.paddingRight=`${n+e}px`}return e&&(n=e.style.overflow,e.style.overflow=`hidden`),()=>{e&&(e.style.overflow=n),t.style.paddingRight=r}}},[g]);let D=(0,C.useMemo)(()=>{if(c)return c;if(g)return g.body},[c,g]),te=(0,C.useMemo)(()=>({isLarge:r,isCloseButtonPresent:_,hasHeader:y,setHasHeader:b,getTitleProps:w,getContentProps:T,getCloseProps:E,setIsCloseButtonPresent:v}),[r,y,_,w,T,E]),O=S({"aria-describedby":void 0,...y?{}:{"aria-labelledby":void 0}}),k=y?`aria-labelledby`:`aria-label`,A=y?O[`aria-labelledby`]:`Modal dialog`,j=y?O[`aria-labelledby`]:d[`aria-label`],M={[k]:p(Q,{[k]:j},k,A,h.current!==null)};return D?(0,ne.createPortal)(C.createElement(ce.Provider,{value:te},C.createElement(I,{$isCentered:a,$isAnimated:o,...x(e)},C.createElement(Be,{$isCentered:a,$isAnimated:o,$isLarge:r,...O,...M,...d,ref:ae([f,h])},t))),D):null});Q.displayName=`Modal`,Q.propTypes={backdropProps:w.default.object,isLarge:w.default.bool,isAnimated:w.default.bool,isCentered:w.default.bool,focusOnMount:w.default.bool,restoreFocus:w.default.bool,onClose:w.default.func,appendToNode:w.default.any};var $=Q;$.Body=Ve,$.Close=J,$.Footer=Ue,$.FooterItem=We,$.Header=Y;var at=(0,C.forwardRef)(({title:e,titleId:t,...n},r)=>(0,M.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,M.jsx)(`title`,{id:t,children:e}):null,(0,M.jsx)(`path`,{fill:`currentColor`,d:`M11.91 2.744a.834.834 0 0 1 1.18 1.178L7.6 9.41a.834.834 0 0 0 0 1.18l5.488 5.488.058.063a.834.834 0 0 1-1.173 1.172l-.063-.057-5.489-5.488a2.5 2.5 0 0 1 0-3.535v-.001l5.489-5.488Z`})]}));export{j as a,ae as i,$ as n,se as r,at as t};