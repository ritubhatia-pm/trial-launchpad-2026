import{C as e,D as t,E as n,S as r,_ as i,a,b as o,d as s,g as c,k as l,l as u,w as d,y as f}from"./StyledButton-BWdti6YB.js";import{i as p,r as m}from"./PrototypeToolsGate-D67Xtsp9.js";import{a as h,n as g,r as _}from"./index.esm-DUpAKMHn.js";import{r as v,s as y}from"./sparkle-fill-DIUHkly3.js";import{t as b}from"./Progress-CA7uNesW.js";import{l as x}from"./joes-coffee-logo-CFtw8vs0.js";var S=(e,t)=>{let n=Object.keys(e),r=n.indexOf(t)+1;if(n[r]){let t=s(e[n[r]]);return`${t[0]-.02}${t[1]}`}};function C(e,t,n){let r,a,o,s=n&&n.breakpoints?n.breakpoints:i.breakpoints;if(typeof t==`string`?e===`up`?a=s[t]:e===`down`?t===`xl`?a=i.breakpoints.xs:o=S(s,t):e===`only`&&(a=s[t],o=S(s,t)):e===`between`&&(a=s[t[0]],o=S(s,t[1])),a)r=`@media (min-width: ${a})`,o&&(r=`${r} and (max-width: ${o})`);else if(o)r=`@media (max-width: ${o})`;else throw Error(`Unexpected query and breakpoint combination: '${e}', '${t}'.`);return r}var w=l(t()),ee=e=>{let[t,n]=(0,w.useState)();return(0,w.useEffect)(()=>{e&&e.document?n(e.document):n(document)},[e]),t},T=l(f()),E=`loaders.skeleton`,D=o([`0%,60%{opacity:0;}100%{opacity:1;}`]),te=o([`0%{transform:translateX(-100%);}100%{transform:translateX(100%);}`]),O=o([`0%{transform:translateX(100%);}100%{transform:translateX(-100%)}`]),k=({theme:e,$isLight:t})=>{let n;return n=u(t?{theme:e,hue:`white`,transparency:e.opacity[200]}:{theme:e,transparency:e.opacity[200],light:{hue:`neutralHue`,shade:700},dark:{hue:`white`}}),n},ne=e.div.attrs({"data-garden-id":E,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledSkeleton`,componentId:`sc-1raozze-0`})([`display:inline-block;position:relative;animation:`,` 750ms linear;border-radius:`,`;background-color:`,`;width:`,`;height:`,`;overflow:hidden;line-height:`,`;&::before{position:absolute;top:0;width:1000px;height:100%;content:'';`,` `,`}`,`;`],D,e=>e.theme.borderRadii.md,k,e=>e.$width,e=>e.$height,e=>p(e.theme.fontSizes.sm,e.theme.space.base*5),({theme:e})=>e.rtl?r([`animation:`,` 1.5s ease-in-out 300ms infinite;`],O):r([`animation:`,` 1.5s ease-in-out 300ms infinite;`],te),e=>r([`background-image:linear-gradient( `,`,transparent,`,`,transparent );`],e.theme.rtl?`-45deg`:`45deg`,k),c),A=(0,w.forwardRef)(({width:e=`100%`,height:t=`100%`,isLight:n,...r},i)=>w.createElement(ne,Object.assign({ref:i,$isLight:n,$width:e,$height:t},r),`\xA0`));A.displayName=`Skeleton`,A.propTypes={width:T.default.string,height:T.default.string,isLight:T.default.bool};var re=y,ie=l(n()),j=a();function M(e){return e&&e.ownerDocument||document}function ae(e){return t=>{for(let n of e)N(n,t)}}function oe(e){return t=>{let n=[];for(let r of e){let e=N(r,t),i=typeof e==`function`;n.push(i?e:()=>N(r,null))}return()=>{for(let e of n)e()}}}function N(e,t){if(typeof e==`function`)return e(t);e&&(e.current=t)}var se=parseInt(w.version.split(`.`)[0],10)>=19?oe:ae,ce=(0,w.forwardRef)((e,t)=>(0,j.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,j.jsx)(`path`,{fill:`currentColor`,d:`M15.244 3.577a.834.834 0 0 1 1.179 1.178L11.178 10l5.245 5.244a.834.834 0 0 1-1.179 1.18L10 11.176l-5.244 5.245a.833.833 0 1 1-1.178-1.179L8.821 10 3.578 4.755a.832.832 0 1 1 1.178-1.178L10 8.821z`})})),le=b,ue=A,de=(0,w.createContext)(void 0),P=()=>{let e=(0,w.useContext)(de);if(e===void 0)throw Error(`useModalContext must be used within a ModalsContext.Provider`);return e},fe=`modals.backdrop`,pe=o`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`,me=e.div.attrs({"data-garden-id":fe})`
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
      animation: ${pe} 0.15s ease-in;
    `:``};

  ${c};
`;me.propTypes={$isCentered:T.default.bool,$isAnimated:T.default.bool};var he=`modals.close`,F={top:2.5,side:6.5,size:10},ge=e(y).attrs({"data-garden-id":he})`
  position: absolute;
  top: ${e=>e.theme.space.base*F.top}px;
  ${e=>e.theme.rtl?`left`:`right`}: ${e=>`${e.theme.space.base*F.side}px`};

  /*
   * Sizes the close icon (20px asset) to 20px. '&& > svg' raises specificity
   * above Garden's IconButton icon-slot rule (16px), which would otherwise
   * clamp the asset.
   */
  && > svg {
    width: ${e=>x(e.theme)};
    height: ${e=>x(e.theme)};
  }

  ${c};
`,_e=e.div.attrs({"data-garden-id":`modals.header`})`
  display: block;
  position: ${e=>e.$isDanger&&`relative`};
  margin: 0;
  border-bottom: ${e=>e.theme.borders.sm};
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  ${e=>e.$isCloseButtonPresent&&`padding-${e.theme.rtl?`left`:`right`}: ${e.theme.space.base*(F.size+F.side+2)}px;`} /* [1] */
  line-height: ${e=>p(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.theme.fontWeights.semibold};

  ${({$isDanger:e,theme:t})=>r`
    border-bottom-color: ${u({theme:t,variable:`border.subtle`})};
    color: ${u({theme:t,variable:e?`foreground.danger`:`foreground.default`})};
  `};

  ${c};
`,ve=e.div.attrs({"data-garden-id":`modals.body`})`
  display: block;
  margin: 0;
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  height: 100%;
  overflow: auto;
  line-height: ${e=>p(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  color-scheme: only ${e=>e.theme.colors.base};
  color: ${({theme:e})=>u({theme:e,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${c};
`,ye=e.span.attrs({"data-garden-id":`modals.footer_item`})`
  display: flex;
  margin-${e=>e.theme.rtl?`right`:`left`}: ${e=>e.theme.space.base*5}px;
  min-width: 0;

  &:first-child {
    margin-${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${c};
`,I=[`input:not([inert]):not([inert] *)`,`select:not([inert]):not([inert] *)`,`textarea:not([inert]):not([inert] *)`,`a[href]:not([inert]):not([inert] *)`,`area[href]:not([inert]):not([inert] *)`,`button:not([inert]):not([inert] *)`,`[tabindex]:not(slot):not([inert]):not([inert] *)`,`audio[controls]:not([inert]):not([inert] *)`,`video[controls]:not([inert]):not([inert] *)`,`[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)`,`details>summary:first-of-type:not([inert]):not([inert] *)`,`details:not([inert]):not([inert] *)`].join(`,`),L=typeof Element>`u`,R=L?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,z=!L&&Element.prototype.getRootNode?function(e){return e?.getRootNode?.call(e)}:function(e){return e?.ownerDocument},B=function(e,t){t===void 0&&(t=!0);var n=e?.getAttribute?.call(e,`inert`);return n===``||n===`true`||t&&e&&(typeof e.closest==`function`?e.closest(`[inert]`):B(e.parentNode))},be=function(e){var t=e?.getAttribute?.call(e,`contenteditable`);return t===``||t===`true`},xe=function(e,t,n){if(B(e))return[];var r=Array.prototype.slice.apply(e.querySelectorAll(I));return t&&R.call(e,I)&&r.unshift(e),r=r.filter(n),r},V=function(e,t,n){for(var r=[],i=Array.from(e);i.length;){var a=i.shift();if(!B(a,!1))if(a.tagName===`SLOT`){var o=a.assignedElements(),s=V(o.length?o:a.children,!0,n);n.flatten?r.push.apply(r,s):r.push({scopeParent:a,candidates:s})}else{R.call(a,I)&&n.filter(a)&&(t||!e.includes(a))&&r.push(a);var c=a.shadowRoot||typeof n.getShadowRoot==`function`&&n.getShadowRoot(a),l=!B(c,!1)&&(!n.shadowRootFilter||n.shadowRootFilter(a));if(c&&l){var u=V(c===!0?a.children:c.children,!0,n);n.flatten?r.push.apply(r,u):r.push({scopeParent:a,candidates:u})}else i.unshift.apply(i,a.children)}}return r},H=function(e){return!isNaN(parseInt(e.getAttribute(`tabindex`),10))},U=function(e){if(!e)throw Error(`No node provided`);return e.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName)||be(e))&&!H(e)?0:e.tabIndex},Se=function(e,t){var n=U(e);return n<0&&t&&!H(e)?0:n},Ce=function(e,t){return e.tabIndex===t.tabIndex?e.documentOrder-t.documentOrder:e.tabIndex-t.tabIndex},W=function(e){return e.tagName===`INPUT`},we=function(e){return W(e)&&e.type===`hidden`},Te=function(e){return e.tagName===`DETAILS`&&Array.prototype.slice.apply(e.children).some(function(e){return e.tagName===`SUMMARY`})},Ee=function(e,t){for(var n=0;n<e.length;n++)if(e[n].checked&&e[n].form===t)return e[n]},De=function(e){if(!e.name)return!0;var t=e.form||z(e),n=function(e){return t.querySelectorAll(`input[type="radio"][name="`+e+`"]`)},r;if(typeof window<`u`&&window.CSS!==void 0&&typeof window.CSS.escape==`function`)r=n(window.CSS.escape(e.name));else try{r=n(e.name)}catch(e){return console.error(`Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s`,e.message),!1}var i=Ee(r,e.form);return!i||i===e},Oe=function(e){return W(e)&&e.type===`radio`},ke=function(e){return Oe(e)&&!De(e)},Ae=function(e){var t=e&&z(e),n=t?.host,r=!1;if(t&&t!==e){var i,a,o;for(r=!!((i=n)!=null&&(a=i.ownerDocument)!=null&&a.contains(n)||e!=null&&(o=e.ownerDocument)!=null&&o.contains(e));!r&&n;){var s,c;t=z(n),n=t?.host,r=!!((s=n)!=null&&(c=s.ownerDocument)!=null&&c.contains(n))}}return r},G=function(e){var t=e.getBoundingClientRect(),n=t.width,r=t.height;return n===0&&r===0},je=function(e,t){var n=t.displayCheck,r=t.getShadowRoot;if(n===`full-native`&&`checkVisibility`in e)return!e.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});var i=getComputedStyle(e).visibility;if(i===`hidden`||i===`collapse`)return!0;var a=R.call(e,`details>summary:first-of-type`)?e.parentElement:e;if(R.call(a,`details:not([open]) *`))return!0;if(!n||n===`full`||n===`full-native`||n===`legacy-full`){if(typeof r==`function`){for(var o=e;e;){var s=e.parentElement,c=z(e);if(s&&!s.shadowRoot&&r(s)===!0)return G(e);e=e.assignedSlot?e.assignedSlot:!s&&c!==e.ownerDocument?c.host:s}e=o}if(Ae(e))return!e.getClientRects().length;if(n!==`legacy-full`)return!0}else if(n===`non-zero-area`)return G(e);return!1},Me=function(e){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))for(var t=e.parentElement;t;){if(t.tagName===`FIELDSET`&&t.disabled){for(var n=0;n<t.children.length;n++){var r=t.children.item(n);if(r.tagName===`LEGEND`)return R.call(t,`fieldset[disabled] *`)?!0:!r.contains(e)}return!0}t=t.parentElement}return!1},Ne=function(e,t){return!(t.disabled||we(t)||je(t,e)||Te(t)||Me(t))},K=function(e,t){return!(ke(t)||U(t)<0||!Ne(e,t))},Pe=function(e){var t=parseInt(e.getAttribute(`tabindex`),10);return!!(isNaN(t)||t>=0)},q=function(e){var t=[],n=[];return e.forEach(function(e,r){var i=!!e.scopeParent,a=i?e.scopeParent:e,o=Se(a,i),s=i?q(e.candidates):a;o===0?i?t.push.apply(t,s):t.push(a):n.push({documentOrder:r,tabIndex:o,item:e,isScope:i,content:s})}),n.sort(Ce).reduce(function(e,t){return t.isScope?e.push.apply(e,t.content):e.push(t.content),e},[]).concat(t)},Fe=function(e,t){return t||={},q(t.getShadowRoot?V([e],t.includeContainer,{filter:K.bind(null,t),flatten:!1,getShadowRoot:t.getShadowRoot,shadowRootFilter:Pe}):xe(e,t.includeContainer,K.bind(null,t)))};function Ie(e){return e&&e.ownerDocument||document}function Le(e){e===void 0&&(e=Ie());try{var t=e.activeElement;return!t||!t.nodeName?null:t}catch{return e.body}}var Re=({focusOnMount:e=!0,restoreFocus:t=!0,environment:n,focusElem:r,containerRef:i}={containerRef:(0,w.createRef)()})=>{let a=(0,w.useRef)(null),[o,s]=(0,w.useState)(i.current);(0,w.useEffect)(()=>{i.current!==o&&s(i.current)});let c=(0,w.useCallback)(e=>{let t=e;r?r(t):t&&t.focus()},[r]),l=()=>{if(!o)throw Error(`Accessibility Error: You must apply the ref prop to your containing element.`)},u=()=>{let e=Le(n||document),t=o;return t.contains(e)?e:t},d=()=>{let e=Fe(o);return{firstItem:e[0]||u(),lastItem:e[e.length-1]||u()}};return(0,w.useEffect)(()=>{let r=n||document;return a.current=Le(r),e&&c(o),()=>{let e=a.current!==r.body,n=a.current!==null;e&&n&&t&&c(a.current)}},[e,t,n,c,o]),{getContainerProps:({onKeyDown:e,...t}={})=>({onKeyDown:_(e,e=>{if(e.key!==g.TAB)return;l();let t=d();e.shiftKey&&(e.target===t.firstItem||e.target===o)&&(c(t.lastItem),e.preventDefault()),!e.shiftKey&&e.target===t.lastItem&&(c(t.firstItem),e.preventDefault())}),"data-garden-container-id":`containers.focusjail`,"data-garden-container-version":`2.0.22`,...t}),focusElement:c}},ze=({children:e,render:t=e,...n})=>w.createElement(w.Fragment,null,t(Re(n)));ze.propTypes={children:T.default.func,render:T.default.func,focusOnMount:T.default.bool,restoreFocus:T.default.bool,environment:T.default.any,containerRef:T.default.any.isRequired,focusElem:T.default.func},ze.defaultProps={focusOnMount:!0,restoreFocus:!0};var Be=({closeOnBlur:e,environment:t,focusOnMount:n,idPrefix:r,modalRef:i,onClose:a,restoreFocus:o})=>{let s=h(r),c=`${s}__title`,l=`${s}__content`,u=(0,w.useRef)(!1),d=(0,w.useRef)(!1),f=e=>{a?.(e)},p=({onMouseDown:e,onMouseUp:t,...n}={})=>{let r=`containers.modal`;return{onMouseDown:_(e,()=>{u.current=!0}),onMouseUp:_(t,e=>{let t=e.target,n=r===t.getAttribute(`data-garden-container-id`);!d.current&&n&&f(e),d.current=!1,setTimeout(()=>{u.current=!1})}),"data-garden-container-id":r,"data-garden-container-version":`2.0.0`,...n}},m=({role:n=`dialog`,onBlur:r,onKeyDown:a,onMouseDown:o,...s}={})=>({role:n===null?void 0:n,tabIndex:-1,"aria-modal":!0,"aria-labelledby":c,"aria-describedby":l,onBlur:_(r,e?e=>{let n=t||document,r=e.relatedTarget;(r===null||!i.current?.contains(r))&&setTimeout(()=>{let t=n.activeElement;u.current||i.current?.contains(t)||f(e)})}:void 0),onMouseDown:_(o,()=>{d.current=!0}),onKeyDown:_(a,e=>{e.key===g.ESCAPE&&f(e)}),...s}),v=({id:e=c,...t}={})=>({id:e,...t}),y=({id:e=l,...t}={})=>({id:e,...t}),b=({onClick:e,...t})=>({onClick:_(e,e=>{f(e)}),...t}),{getContainerProps:x}=Re({containerRef:i,focusOnMount:n,restoreFocus:o,environment:t});return{getBackdropProps:p,getModalProps:e=>x(m(e)),getTitleProps:v,getContentProps:y,getCloseProps:b,closeModal:f}},Ve=({children:e,render:t=e,...n})=>w.createElement(w.Fragment,null,t(Be(n)));Ve.propTypes={children:T.default.func,render:T.default.func,onClose:T.default.func,modalRef:T.default.any.isRequired,idPrefix:T.default.string,focusOnMount:T.default.bool,restoreFocus:T.default.bool,environment:T.default.any},Ve.defaultProps={focusOnMount:!0,restoreFocus:!0};var He=`modals.modal`,Ue=o`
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
`,We=e.div.attrs({"data-garden-id":He})`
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
      animation: ${Ue} 0.3s ease-in;
    `:``};

  ${e=>r`
    ${C(`up`,e.$isLarge?`md`:`sm`,e.theme)} {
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

  ${c};
`;We.propTypes={$isLarge:T.default.bool,$isAnimated:T.default.bool};var Ge=(0,w.forwardRef)((e,t)=>{let{getContentProps:n}=P();return w.createElement(ve,{...n(e),ref:t})});Ge.displayName=`Modal.Body`;var J=(0,w.forwardRef)((e,t)=>{let{getCloseProps:n,setIsCloseButtonPresent:r}=P();(0,w.useEffect)(()=>(r(!0),()=>r(!1)));let i=m(J,e,`aria-label`,`Close modal`,e[`aria-describedby`]===void 0);return w.createElement(ge,{...n({...e,"aria-label":i}),ref:t},w.createElement(ce,null))});J.displayName=`Modal.Close`;var Ke=e.div.attrs({"data-garden-id":`modals.footer`})`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  border-top: ${e=>e.$isLarge&&`${e.theme.borders.sm} ${u({theme:e.theme,variable:`border.default`})}`};
  padding: ${e=>e.$isLarge?`${e.theme.space.base*8}px ${e.theme.space.base*10}px`:`${e.theme.space.base*5}px ${e.theme.space.base*10}px ${e.theme.space.base*8}px`};

  ${c};
`,qe=w.forwardRef((e,t)=>{let{isLarge:n}=P();return w.createElement(Ke,{ref:t,$isLarge:n,...e})});qe.displayName=`Modal.Footer`;var Je=w.forwardRef((e,t)=>w.createElement(ye,{ref:t,...e}));Je.displayName=`Modal.FooterItem`;var Ye=e(v)`
  position: absolute;
  top: ${e=>e.theme.space.md};
  ${e=>e.theme.rtl?`right`:`left`}: ${e=>`${e.theme.space.sm}`};
  width: ${e=>x(e.theme)};
  height: ${e=>x(e.theme)};
`,Y=(0,w.forwardRef)(({children:e,isDanger:t,tag:n=`div`,...r},i)=>{let{isCloseButtonPresent:a,hasHeader:o,setHasHeader:s,getTitleProps:c}=P();return(0,w.useEffect)(()=>(!o&&s&&s(!0),()=>{o&&s&&s(!1)}),[o,s]),w.createElement(_e,{...c(r),as:n,$isCloseButtonPresent:a,$isDanger:t,ref:i},!!t&&w.createElement(Ye,null),e)});Y.displayName=`Modal.Header`,Y.propTypes={isDanger:T.default.bool,tag:T.default.any};function Xe(e){return`nodeType`in e&&e.nodeType===document.DOCUMENT_NODE}function Ze(e){return`window`in e&&e.window===e?e:Xe(e)&&e.defaultView||!1}function Qe(e){var t=M(e);return t&&t.defaultView||window}function $e(e,t){return Qe(e).getComputedStyle(e,t)}var et=/([A-Z])/g;function tt(e){return e.replace(et,`-$1`).toLowerCase()}var nt=/^ms-/;function X(e){return tt(e).replace(nt,`-ms-`)}var rt=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function it(e){return!!(e&&rt.test(e))}function at(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(X(t))||$e(e).getPropertyValue(X(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(X(i)):it(i)?r+=i+`(`+a+`) `:n+=X(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var ot=!!(typeof window<`u`&&window.document&&window.document.createElement),Z;function st(e){if((!Z&&Z!==0||e)&&ot){var t=document.createElement(`div`);t.style.position=`absolute`,t.style.top=`-9999px`,t.style.width=`50px`,t.style.height=`50px`,t.style.overflow=`scroll`,document.body.appendChild(t),Z=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return Z}var ct=e=>{let t=M(e),n=Qe(t),r=e&&e.tagName.toLowerCase()===`body`;if(!Ze(t)&&!r)return e.scrollHeight>e.clientHeight;let i=n.getComputedStyle(t.body),a=parseInt(i.getPropertyValue(`margin-left`),10),o=parseInt(i.getPropertyValue(`margin-right`),10);return a+t.body.clientWidth+o<n.innerWidth},Q=(0,w.forwardRef)(({backdropProps:e,children:t,onClose:n,isLarge:r,isCentered:i=!0,isAnimated:a=!0,id:o,appendToNode:s,focusOnMount:c,restoreFocus:l,...u},f)=>{let p=(0,w.useContext)(d),h=(0,w.useRef)(null),g=ee(p),[_,v]=(0,w.useState)(!1),[y,b]=(0,w.useState)(!1),{getBackdropProps:x,getModalProps:S,getTitleProps:C,getContentProps:T,getCloseProps:E}=Be({idPrefix:o,onClose:n,modalRef:h,focusOnMount:c,restoreFocus:l,environment:g});(0,w.useEffect)(()=>{if(!g)return;let e=g.querySelector(`html`),t=g.querySelector(`body`),n,r;if(t){if(ct(t)){let e=st(),n=parseInt(at(t,`paddingRight`)||`0`,10);r=t.style.paddingRight,t.style.paddingRight=`${n+e}px`}return e&&(n=e.style.overflow,e.style.overflow=`hidden`),()=>{e&&(e.style.overflow=n),t.style.paddingRight=r}}},[g]);let D=(0,w.useMemo)(()=>{if(s)return s;if(g)return g.body},[s,g]),te=(0,w.useMemo)(()=>({isLarge:r,isCloseButtonPresent:_,hasHeader:y,setHasHeader:b,getTitleProps:C,getContentProps:T,getCloseProps:E,setIsCloseButtonPresent:v}),[r,y,_,C,T,E]),O=S({"aria-describedby":void 0,...y?{}:{"aria-labelledby":void 0}}),k=y?`aria-labelledby`:`aria-label`,ne=y?O[`aria-labelledby`]:`Modal dialog`,A=y?O[`aria-labelledby`]:u[`aria-label`],re={[k]:m(Q,{[k]:A},k,ne,h.current!==null)};return D?(0,ie.createPortal)(w.createElement(de.Provider,{value:te},w.createElement(me,{$isCentered:i,$isAnimated:a,...x(e)},w.createElement(We,{$isCentered:i,$isAnimated:a,$isLarge:r,...O,...re,...u,ref:se([f,h])},t))),D):null});Q.displayName=`Modal`,Q.propTypes={backdropProps:T.default.object,isLarge:T.default.bool,isAnimated:T.default.bool,isCentered:T.default.bool,focusOnMount:T.default.bool,restoreFocus:T.default.bool,onClose:T.default.func,appendToNode:T.default.any};var $=Q;$.Body=Ge,$.Close=J,$.Footer=qe,$.FooterItem=Je,$.Header=Y;var lt=(0,w.forwardRef)(({title:e,titleId:t,...n},r)=>(0,j.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,j.jsx)(`title`,{id:t,children:e}):null,(0,j.jsx)(`path`,{fill:`currentColor`,d:`M11.91 2.744a.834.834 0 0 1 1.18 1.178L7.6 9.41a.834.834 0 0 0 0 1.18l5.488 5.488.058.063a.834.834 0 0 1-1.173 1.172l-.063-.057-5.489-5.488a2.5 2.5 0 0 1 0-3.535v-.001l5.489-5.488Z`})]}));export{re as a,le as i,$ as n,ue as r,lt as t};