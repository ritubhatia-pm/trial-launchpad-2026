import{a as e,f as t,i as n,l as r,n as i,s as a,u as o}from"./jsx-runtime-CVKsFo_p.js";import{g as s,h as c,n as l,s as u,v as d}from"./StyledBaseIcon-B3qd-eeu.js";import{t as f}from"./getLineHeight-CYNya9Zq.js";import{c as p,d as m,l as h,u as g}from"./V7PostTrialLaunchpad-D9MbPSep.js";import{t as _}from"./useText-o72zBTo1.js";import{_ as v,g as y}from"./x-stroke.svg-BSe80IDH.js";import{s as b}from"./theme-DHezNoeW.js";import{t as x}from"./dist-JGgdiC6K.js";var S=(e,t)=>{let n=Object.keys(e),r=n.indexOf(t)+1;if(n[r]){let t=u(e[n[r]]);return`${t[0]-.02}${t[1]}`}};function C(e,t,n){let r,i,a,o=n&&n.breakpoints?n.breakpoints:s.breakpoints;if(typeof t==`string`?e===`up`?i=o[t]:e===`down`?t===`xl`?i=s.breakpoints.xs:a=S(o,t):e===`only`&&(i=o[t],a=S(o,t)):e===`between`&&(i=o[t[0]],a=S(o,t[1])),i)r=`@media (min-width: ${i})`,a&&(r=`${r} and (max-width: ${a})`);else if(a)r=`@media (max-width: ${a})`;else throw Error(`Unexpected query and breakpoint combination: '${e}', '${t}'.`);return r}var w=t(o()),ee=t(r()),T=t(d());function E(e){return e&&e.ownerDocument||document}var D=(0,w.createContext)(void 0),O=()=>{let e=(0,w.useContext)(D);if(e===void 0)throw Error(`useModalContext must be used within a ModalsContext.Provider`);return e},k=`modals.backdrop`,A=i`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`,j=e.div.attrs({"data-garden-id":k})`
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

  ${e=>e.$isAnimated?n`
      animation: ${A} 0.15s ease-in;
    `:``};

  ${c};
`;j.propTypes={$isCentered:T.default.bool,$isAnimated:T.default.bool};var M=`modals.close`,N={top:2.5,side:6.5,size:10},P=e(v).attrs({"data-garden-id":M})`
  position: absolute;
  top: ${e=>e.theme.space.base*N.top}px;
  ${e=>e.theme.rtl?`left`:`right`}: ${e=>`${e.theme.space.base*N.side}px`};

  /*
   * Sizes the close icon (20px asset) to 20px. '&& > svg' raises specificity
   * above Garden's IconButton icon-slot rule (16px), which would otherwise
   * clamp the asset.
   */
  && > svg {
    width: ${e=>b(e.theme)};
    height: ${e=>b(e.theme)};
  }

  ${c};
`,F=e.div.attrs({"data-garden-id":`modals.header`})`
  display: block;
  position: ${e=>e.$isDanger&&`relative`};
  margin: 0;
  border-bottom: ${e=>e.theme.borders.sm};
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  ${e=>e.$isCloseButtonPresent&&`padding-${e.theme.rtl?`left`:`right`}: ${e.theme.space.base*(N.size+N.side+2)}px;`} /* [1] */
  line-height: ${e=>f(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.theme.fontWeights.semibold};

  ${({$isDanger:e,theme:t})=>{let r=l({theme:t,variable:`border.subtle`}),i=l({theme:t,variable:e?`foreground.danger`:`foreground.default`});return n`
    border-bottom-color: ${r};
    color: ${i};
  `}};

  ${c};
`,I=e.div.attrs({"data-garden-id":`modals.body`})`
  display: block;
  margin: 0;
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  height: 100%;
  overflow: auto;
  line-height: ${e=>f(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  color-scheme: only ${e=>e.theme.colors.base};
  color: ${({theme:e})=>l({theme:e,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${c};
`,L=`modals.modal`,R=i`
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
`,z=e.div.attrs({"data-garden-id":L})`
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
      animation: ${R} 0.3s ease-in;
    `:``};

  ${e=>n`
    ${C(`up`,e.$isLarge?`md`:`sm`,e.theme)} {
      width: ${e.$isLarge?e.theme.breakpoints.md:e.theme.breakpoints.sm};
    }
  `};

  ${({theme:e})=>{let t=`${e.space.base*5}px`,r=`${e.space.base*7}px`,i=l({variable:`shadow.large`,theme:e}),a=e.shadows.lg(t,r,i),o=l({theme:e,variable:`border.default`}),s=l({theme:e,variable:`background.raised`});return n`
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

  ${c};
`;z.propTypes={$isLarge:T.default.bool,$isAnimated:T.default.bool};var B=(0,w.forwardRef)((e,t)=>{let{getContentProps:n}=O();return w.createElement(I,{...n(e),ref:t})});B.displayName=`Modal.Body`;var V=(0,w.forwardRef)((e,t)=>{let{getCloseProps:n,setIsCloseButtonPresent:r}=O();(0,w.useEffect)(()=>(r(!0),()=>r(!1)));let i=_(V,e,`aria-label`,`Close modal`,e[`aria-describedby`]===void 0);return w.createElement(P,{...n({...e,"aria-label":i}),ref:t},w.createElement(g,null))});V.displayName=`Modal.Close`;var H=e.div.attrs({"data-garden-id":`modals.footer`})`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  border-top: ${e=>e.$isLarge&&`${e.theme.borders.sm} ${l({theme:e.theme,variable:`border.default`})}`};
  padding: ${e=>e.$isLarge?`${e.theme.space.base*8}px ${e.theme.space.base*10}px`:`${e.theme.space.base*5}px ${e.theme.space.base*10}px ${e.theme.space.base*8}px`};

  ${c};
`,U=w.forwardRef((e,t)=>{let{isLarge:n}=O();return w.createElement(H,{ref:t,$isLarge:n,...e})});U.displayName=`Modal.Footer`;var W=w.forwardRef((e,t)=>w.createElement(h,{ref:t,...e}));W.displayName=`Modal.FooterItem`;var G=e(y)`
  position: absolute;
  top: ${e=>e.theme.space.md};
  ${e=>e.theme.rtl?`right`:`left`}: ${e=>`${e.theme.space.sm}`};
  width: ${e=>b(e.theme)};
  height: ${e=>b(e.theme)};
`,K=(0,w.forwardRef)(({children:e,isDanger:t,tag:n=`div`,...r},i)=>{let{isCloseButtonPresent:a,hasHeader:o,setHasHeader:s,getTitleProps:c}=O();return(0,w.useEffect)(()=>(!o&&s&&s(!0),()=>{o&&s&&s(!1)}),[o,s]),w.createElement(F,{...c(r),as:n,$isCloseButtonPresent:a,$isDanger:t,ref:i},!!t&&w.createElement(G,null),e)});K.displayName=`Modal.Header`,K.propTypes={isDanger:T.default.bool,tag:T.default.any};function q(e){return`nodeType`in e&&e.nodeType===document.DOCUMENT_NODE}function J(e){return`window`in e&&e.window===e?e:q(e)&&e.defaultView||!1}function Y(e){var t=E(e);return t&&t.defaultView||window}function te(e,t){return Y(e).getComputedStyle(e,t)}var ne=/([A-Z])/g;function re(e){return e.replace(ne,`-$1`).toLowerCase()}var ie=/^ms-/;function X(e){return re(e).replace(ie,`-ms-`)}var ae=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function oe(e){return!!(e&&ae.test(e))}function se(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(X(t))||te(e).getPropertyValue(X(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(X(i)):oe(i)?r+=i+`(`+a+`) `:n+=X(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var ce=!!(typeof window<`u`&&window.document&&window.document.createElement),Z;function le(e){if((!Z&&Z!==0||e)&&ce){var t=document.createElement(`div`);t.style.position=`absolute`,t.style.top=`-9999px`,t.style.width=`50px`,t.style.height=`50px`,t.style.overflow=`scroll`,document.body.appendChild(t),Z=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return Z}var ue=e=>{let t=E(e),n=Y(t),r=e&&e.tagName.toLowerCase()===`body`;if(!J(t)&&!r)return e.scrollHeight>e.clientHeight;let i=n.getComputedStyle(t.body),a=parseInt(i.getPropertyValue(`margin-left`),10),o=parseInt(i.getPropertyValue(`margin-right`),10);return a+t.body.clientWidth+o<n.innerWidth},Q=(0,w.forwardRef)(({backdropProps:e,children:t,onClose:n,isLarge:r,isCentered:i=!0,isAnimated:o=!0,id:s,appendToNode:c,focusOnMount:l,restoreFocus:u,...d},f)=>{let h=(0,w.useContext)(a),g=(0,w.useRef)(null),v=m(h),[y,b]=(0,w.useState)(!1),[S,C]=(0,w.useState)(!1),{getBackdropProps:T,getModalProps:E,getTitleProps:O,getContentProps:k,getCloseProps:A}=p({idPrefix:s,onClose:n,modalRef:g,focusOnMount:l,restoreFocus:u,environment:v});(0,w.useEffect)(()=>{if(!v)return;let e=v.querySelector(`html`),t=v.querySelector(`body`),n,r;if(t){if(ue(t)){let e=le(),n=parseInt(se(t,`paddingRight`)||`0`,10);r=t.style.paddingRight,t.style.paddingRight=`${n+e}px`}return e&&(n=e.style.overflow,e.style.overflow=`hidden`),()=>{e&&(e.style.overflow=n),t.style.paddingRight=r}}},[v]);let M=(0,w.useMemo)(()=>{if(c)return c;if(v)return v.body},[c,v]),N=(0,w.useMemo)(()=>({isLarge:r,isCloseButtonPresent:y,hasHeader:S,setHasHeader:C,getTitleProps:O,getContentProps:k,getCloseProps:A,setIsCloseButtonPresent:b}),[r,S,y,O,k,A]),P=E({"aria-describedby":void 0,...S?{}:{"aria-labelledby":void 0}}),F=S?`aria-labelledby`:`aria-label`,I=S?P[`aria-labelledby`]:`Modal dialog`,L=S?P[`aria-labelledby`]:d[`aria-label`],R={[F]:_(Q,{[F]:L},F,I,g.current!==null)};return M?(0,ee.createPortal)(w.createElement(D.Provider,{value:N},w.createElement(j,{$isCentered:i,$isAnimated:o,...T(e)},w.createElement(z,{$isCentered:i,$isAnimated:o,$isLarge:r,...P,...R,...d,ref:x([f,g])},t))),M):null});Q.displayName=`Modal`,Q.propTypes={backdropProps:T.default.object,isLarge:T.default.bool,isAnimated:T.default.bool,isCentered:T.default.bool,focusOnMount:T.default.bool,restoreFocus:T.default.bool,onClose:T.default.func,appendToNode:T.default.any};var $=Q;$.Body=B,$.Close=V,$.Footer=U,$.FooterItem=W,$.Header=K;export{$ as t};