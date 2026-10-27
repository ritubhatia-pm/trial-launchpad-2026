import{D as e,E as t,O as n,S as r,b as i,h as a,n as o,x as s,y as c}from"./PrototypeToolsGate-D5sd0Nqk.js";import{r as l}from"./index.esm-C-B6B9TS.js";import{i as u,r as d,t as f}from"./chevron-horizontal-fill-BA3jB9IA.js";import{et as p,nt as m,rt as h,tt as g}from"./LaunchpadMainContent-Glb-C7CB.js";import{a as _,c as v,l as y,n as b,o as x,r as S,s as C,t as w}from"./circle-check-fill-h-izj65G.js";import{t as T}from"./Skeleton-B0pCxjs_.js";import{r as E}from"./V7PostTrialLaunchpad-Dc8727bR.js";import{t as D}from"./Button-_BdpLKhO.js";import{t as O}from"./ThemeProvider-CwnREAKC.js";import{t as k}from"./Tag-CDP_4eNt.js";import{a as ee,i as A,n as j,o as M,r as te,t as N}from"./flora-D0MVwNYh.js";import{a as ne,i as re,n as P,r as ie,t as F}from"./AgentFloater-C1MNuxTT.js";import{n as ae,r as oe,t as se}from"./BrandSidePreview-B9bv2kCC.js";var ce=`forms.textarea`,I=`
  visibility: hidden;
  position: absolute;
  overflow: hidden;
  height: 0;
  top: 0;
  left: 0;
  transform: translateZ(0);
`,L=r(v).attrs({as:`textarea`,"data-garden-id":ce})`
  resize: ${e=>e.$isResizable?`vertical`:`none`};
  overflow: auto;
  ${e=>e.$isHidden&&I};

  ${a};
`,R=n(e()),z=e=>parseInt(e,10)||0,B=R.forwardRef(({isCompact:e,isBare:t,focusInset:n,isResizable:r,minRows:i,maxRows:a,style:o,validation:s,onChange:c,onSelect:u,...f},p)=>{let m=y(),h=(0,R.useRef)(),g=(0,R.useRef)(null),[_,v]=(0,R.useState)({overflow:!1,height:0}),b=f.value!==null&&f.value!==void 0,x=(i!==void 0||a!==void 0)&&!r,S=(0,R.useCallback)(()=>{if(!x)return;let e=h.current,t=window.getComputedStyle(e),n=g.current;n.style.width=t.width,n.value=e.value||e.placeholder||` `;let r=t.boxSizing,o=z(t.paddingBottom)+z(t.paddingTop),s=z(t.borderTopWidth)+z(t.borderBottomWidth),c=n.scrollHeight-o;n.value=`x`;let l=n.scrollHeight-o,u=c;i&&(u=Math.max(Number(i)*l,u)),a&&(u=Math.min(Number(a)*l,u)),u=Math.max(u,l);let d=u+(r===`border-box`?o+s:0),f=Math.abs(u-c)<=1;v(e=>d>0&&Math.abs((e.height||0)-d)>1||e.overflow!==f?{overflow:f,height:d}:e)},[a,i,h,x]),C=(0,R.useCallback)(e=>{b||S(),c&&c(e)},[S,b,c]);(0,R.useLayoutEffect)(()=>{S()});let w={};x&&(w.height=_.height,w.overflow=_.overflow?`hidden`:void 0);let T={$focusInset:n,$isBare:t,$isCompact:e,$isResizable:r,$validation:s,onChange:C,onSelect:f.readOnly?l(u,e=>{e.currentTarget.select()}):u,ref:d([h,p]),rows:i,style:{...w,...o},...f};return m&&(T=m.getInputProps(T)),R.createElement(R.Fragment,null,R.createElement(L,T),!!x&&R.createElement(L,{$isBare:t,$isCompact:e,$isHidden:!0,"aria-hidden":!0,className:f.className,readOnly:!0,ref:g,style:o,tabIndex:-1}))});B.displayName=`Textarea`;var V=o(),H=(0,R.forwardRef)(({title:e,titleId:t,...n},r)=>(0,V.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,V.jsx)(`title`,{id:t,children:e}):null,(0,V.jsx)(`path`,{fill:`currentColor`,d:`M5.5 13a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm8 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-8 .9a.6.6 0 100 1.2.6.6 0 000-1.2zm8 0a.6.6 0 100 1.2.6.6 0 000-1.2zM2.5 0a.5.5 0 01.43.245l.038.08L3.596 2H15a1 1 0 01.965 1.262l-.037.11-2 5a1 1 0 01-.807.62L13 9H6c-.053 0-.105-.004-.156-.012L5.04 11h9.46a.5.5 0 01.09.992L14.5 12H5.039a1 1 0 01-.969-1.25l.04-.121.853-2.135L2.152.999.5 1A.5.5 0 01.008.59L0 .5A.5.5 0 01.41.008L.5 0h2z`})]})),le=n(t(),1),ue=`https://swiftfinance.io`,de=`For example: BrightBloom is a small plant shop based in Portland, Oregon. We sell indoor plants, pots, and care kits online and in our store. Popular items include the Starter Succulent Set and Ceramic Planter Duo. We’re open Tuesday–Sunday, 10am–6pm.`,fe=c`
  from { opacity: 0; }
  to { opacity: 1; }
`,U=c`
  from { opacity: 0; transform: translateY(12px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,W=c`
  from { opacity: 0; }
  to { opacity: 1; }
`,G=c`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,K=c`
  0% {
    opacity: 0;
    transform: translateY(16px);
  }
  55% {
    opacity: 1;
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`,q=c`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,pe=c`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`,J=c`
  0%, 100% { opacity: 0.85; transform: scale(1, 1); }
  50% { opacity: 1; transform: scale(1.04, 1.18); }
`,me=c`
  0% { opacity: 0; transform: scaleY(0.9); }
  35% { opacity: 1; transform: scaleY(1.12); }
  100% { opacity: 0; transform: scaleY(1); }
`,he=r.div`
  position: ${({$modal:e})=>e?`absolute`:`fixed`};
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  width: 100%;
  height: ${({$modal:e})=>e?`42%`:`46vh`};
  min-height: ${({$modal:e})=>e?`0`:`240px`};
  max-height: ${({$modal:e})=>e?`none`:`460px`};
  overflow: hidden;
  pointer-events: none;
  user-select: none;
`,ge=r.div`
  position: absolute;
  inset: 0;
  transform: translateY(100%);
  animation: ${pe} 1.6s cubic-bezier(0.45, 0.05, 0.2, 1) 0.35s forwards;

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    animation: none;
  }
`,_e=r.div`
  width: 100%;
  height: 100%;
  transform-origin: 50% 100%;
  background: linear-gradient(
    to top,
    rgba(168, 214, 112, 0.95) 0%,
    rgba(198, 232, 161, 0.62) 28%,
    rgba(232, 245, 214, 0.28) 58%,
    rgba(244, 245, 245, 0) 100%
  );
  animation: ${J} 4.5s ease-in-out 1.95s infinite;

  &::after {
    content: "";
    position: absolute;
    inset: -30% 0 0;
    background: radial-gradient(
      ellipse 70% 100% at 50% 100%,
      rgba(168, 214, 112, 0.9) 0%,
      rgba(198, 232, 161, 0) 72%
    );
    transform-origin: 50% 100%;
    opacity: 0;
  }

  ${({$swell:e})=>e&&s`
      &::after {
        animation: ${me} 2s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      animation: none;
    }
  }
`;function ve({$modal:e,$swell:t}){return(0,V.jsx)(he,{$modal:e,"aria-hidden":`true`,children:(0,V.jsx)(ge,{children:(0,V.jsx)(_e,{$swell:t})})})}var ye=c`
  from {
    grid-template-rows: 0fr;
    opacity: 0;
  }
  to {
    grid-template-rows: 1fr;
    opacity: 1;
  }
`,be=r.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 16px;
  padding-bottom: max(16px, env(safe-area-inset-bottom, 0px));
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  overflow: hidden;
  animation: ${W} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,xe=r.div`
  box-sizing: border-box;
  width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 36px;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: ${({theme:e})=>N(e,`canvas`)};
  color: ${({theme:e})=>N(e,`titleFg`)};
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: ${({theme:e})=>e?.fonts?.system||`system-ui, sans-serif`};

  /* Industry confirm + personalization: top-anchored so the Zendesk mark keeps
     one position while content height changes between and within steps. */
  ${({$anchorTop:e,$modal:t})=>e&&!t&&s`
      justify-content: flex-start;
      align-items: center;
      padding: clamp(56px, 10vh, 96px) clamp(24px, 5vw, 80px);
      padding-bottom: max(40px, env(safe-area-inset-bottom));
    `}

  ${({$modal:e})=>e&&s`
      /* Stretch to content; never scroll. */
      min-height: 0;
      height: auto;
      justify-content: flex-start;
      width: min(480px, calc(100vw - 32px));
      max-height: calc(100dvh - 32px);
      margin: 0;
      padding: 16px 18px 18px;
      border-radius: 16px;
      box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
      overflow: hidden;
      animation: ${G} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,Y=r.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>N(e,`titleFg`)};
  padding: 0;
  flex-shrink: 0;
  width: 52px;
  height: 52px;

  svg {
    width: 52px;
    height: 52px;
    display: block;
  }
`,Se=r(u)`
  position: absolute !important;
  z-index: 3;
  top: ${({$modal:e})=>e?`12px`:`31px`};
  left: ${({$modal:e})=>e?`12px`:`23px`};
`,Ce=r.div`
  position: relative;
  z-index: 1;
  width: 100%;
  box-sizing: border-box;
  /* Welcome: 640 so longer first names (e.g. Christopher) fit line 2. */
  max-width: ${({$modal:e,$wide:t,$welcome:n,$personalize:r})=>e?`420px`:r?`min(1120px, 100%)`:t?`960px`:n?`640px`:`480px`};
  display: flex;
  flex-direction: column;
  align-items: ${({$personalize:e})=>e?`stretch`:`center`};
  gap: ${({$personalize:e})=>e?`36px`:`16px`};
  margin-top: ${({$welcome:e,$modal:t,$personalize:n})=>e||t||n?`0`:`clamp(8px, 3vh, 24px)`};
  margin-inline: auto;
  /* Fullscreen: hug content so the page can vertically center the UI. */
  flex: ${({$welcome:e,$modal:t})=>e&&t?1:`none`};
  min-height: ${({$welcome:e,$modal:t})=>e&&t?`400px`:`auto`};
  animation: ${({$welcome:e,$personalize:t})=>e||t?`none`:U}
    0.45s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,we=r.div`
  position: relative;
  width: 100%;
  flex: ${({$modal:e})=>e?1:`none`};
  min-height: ${({$modal:e})=>e?`400px`:`auto`};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`,Te=r.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 0;
  gap: 20px;

  > :first-child {
    animation: ${K} 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
  }

  @media (prefers-reduced-motion: reduce) {
    > :first-child {
      animation: none;
    }
  }
`,Ee=r.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  width: 100%;
  text-align: center;
`,De=r.h1`
  margin: 0;
  width: 100%;
  ${j.h1}
  color: ${({theme:e})=>N(e,`titleFg`)};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`,Oe=r.span`
  display: block;
  max-width: 100%;
  overflow-wrap: break-word;
`,ke=r.span`
  display: inline-block;
  animation: ${K} 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${({$delay:e})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ae=r.p`
  margin: 0;
  ${j.md}
  color: ${({theme:e})=>N(e,`bodyFg`)};
  white-space: nowrap;
  max-width: none;
  overflow: hidden;
  max-height: ${({$hide:e})=>e?`0`:`4.5em`};
  opacity: ${({$hide:e})=>+!e};
  transform: translateY(${({$hide:e})=>e?`-6px`:`0`});
  animation: ${q} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  transition:
    opacity 0.45s ease,
    max-height 0.55s ease,
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);

  @media (max-width: 420px) {
    white-space: normal;
    text-wrap: balance;
    max-width: 32ch;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,je=r.div`
  flex-shrink: 0;
  animation: ${q} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Me=r.p`
  margin: 0;
  width: 100%;
  ${j.md}
  color: ${({theme:e})=>N(e,`bodyFg`)};
  text-align: center;
  text-wrap: balance;
  opacity: ${({$show:e})=>+!!e};
  max-height: ${({$show:e})=>e?`6em`:`0`};
  overflow: hidden;
  transform: translateY(${({$show:e})=>e?`0`:`6px`});
  ${({$show:e})=>e&&s`
      animation: ${K} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.68s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
    transform: none;
    max-height: ${({$show:e})=>e?`6em`:`0`};
  }
`,Ne=r.div`
  width: 100%;
  display: ${({$show:e})=>e?`flex`:`none`};
  flex-direction: column;
  align-items: stretch;
  text-align: left;
  pointer-events: ${({$show:e})=>e?`auto`:`none`};
  animation: ${({$show:e})=>e?K:`none`} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.8s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
  }
`,Pe=r.div`
  width: 100%;
  display: ${({$show:e})=>e?`flex`:`none`};
  flex-direction: column;
  align-items: center;
  gap: 12px;
  animation: ${({$show:e})=>e?K:`none`} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.96s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Fe=r.div`
  display: flex;
  justify-content: center;
`;r.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: ${({$modal:e})=>e?`0`:`0 16px`};
  text-align: center;
`,r.h1`
  margin: 0;
  ${j.h1}
  color: ${({theme:e})=>N(e,`titleFg`)};
  text-wrap: balance;

  ${({$pair:e})=>e&&s`
      display: flex;
      flex-direction: column;
      align-items: center;
      align-self: center;
      width: max-content;
      max-width: calc(100vw - 48px);
      text-wrap: wrap;

      span {
        white-space: nowrap;
      }

      @media (max-width: 860px) {
        width: 100%;

        span {
          white-space: normal;
        }
      }
    `}
`,r.p`
  margin: 8px auto 0;
  max-width: 100%;
  ${j.md}
  color: ${({theme:e})=>N(e,`bodyFg`)};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({$reserve:e})=>e?`hidden`:`visible`};
`,r.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  /* Follows the ready header, so the button lands as the checks confirm. */
  ${({$reveal:e})=>e&&s`
      display: grid;
      overflow: hidden;
      animation: ${ye} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;

      > * {
        min-height: 0;
        overflow: hidden;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    ${({$reveal:e})=>e&&s`
        grid-template-rows: 1fr;
        opacity: 1;
      `}
  }
`,r.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  box-sizing: border-box;
`;var Ie=5e3,Le=r.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  text-align: center;
  animation: ${q} 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Re=r.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  width: 100%;
`,ze=r.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Be=r.h1`
  margin: 0;
  ${j.lg}
  color: ${({theme:e})=>N(e,`titleFg`)};
`,Ve=r.p`
  margin: 0;
  ${j.md}
  color: ${({theme:e})=>N(e,`bodyFg`)};
`,He=r.span`
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-thickness: from-font;
`,Ue=r.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 480px;
  margin: 0 auto;
  text-align: center;
  animation: ${q} 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,We=r.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 17px;
  width: 100%;
  text-align: center;
`,Ge=r.h1`
  margin: 0;
  ${j.h1}
  color: ${({theme:e})=>N(e,`titleFg`)};
`,Ke=r.p`
  margin: 0;
  ${j.md}
  color: ${({theme:e})=>N(e,`titleFg`)};
`,qe=r(x)`
  width: 100%;
  text-align: left;
`,Je=r(B)`
  min-height: 120px;
  resize: vertical;
`,Ye=r.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
`,Xe=r.div`
  display: flex;
  flex-direction: column;
  gap: 21px;
  min-width: 0;
  max-width: 481px;
  padding-top: 48px;

  @media (max-width: 640px) {
    padding-top: 0;
  }
`,Ze=r.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Qe=r.h1`
  margin: 0;
  ${j.xl}
  color: ${({theme:e})=>N(e,`titleFg`)};
  text-wrap: balance;
`,$e=r.div`
  width: 100%;
  aspect-ratio: 336 / 266;
  max-height: 266px;
  border-radius: 16px;
  overflow: hidden;
  background: ${({theme:e})=>N(e,`recessed`)};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,et=r.p`
  margin: 0;
  ${j.md}
  color: ${({theme:e})=>N(e,`bodyFg`)};
  text-wrap: pretty;
`,tt=r.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
`;r.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  align-items: stretch;
  text-align: left;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;var X=r(T)`
  display: block;
`;function nt({size:e=16,color:t=`foreground.primary`,label:n=`Loading`,decorative:r=!1}){return(0,V.jsx)(_,{size:`${e}px`,color:t,role:r?void 0:`status`,"aria-label":r?void 0:n,"aria-hidden":r?!0:void 0})}var Z={brand:{wash:5500,logo:8200,identity:10500,blurb:13800,tags:16200},brandDesc:{wash:0,logo:0,identity:2200,blurb:5500,tags:7800},snapshot:8200,identity:10500,industry:1800,about:1800,crawl:{start:0,artifacts:[2e3,4500,7500],done:9200},agent:{start:9800,artifacts:[],done:16e3},knowledge:{start:16500,artifacts:[19e3,22500,26e3],done:27500},ticket:{start:28200,artifacts:[],done:32e3},review:33e3},rt={...Z,knowledge:{start:0,artifacts:[3e3,5500,8e3],done:1e4},agent:{start:10800,artifacts:[],done:17e3},skills:{start:18e3,artifacts:[2e4,22e3,24e3],done:25500},views:{start:26500,artifacts:[],done:29500},ticket:{start:30500,artifacts:[],done:34e3},review:35e3};function it(e,t=Z,n=!1){let r=n&&t.brandDesc||t.brand;if(!r){let n=e>=Math.max(t.identity??0,t.snapshot??0);return{wash:n,logo:n,identity:n,blurb:n,tags:n}}return{wash:e>=r.wash,logo:e>=r.logo,identity:e>=r.identity,blurb:e>=r.blurb,tags:e>=r.tags}}var at=e=>e?rt:Z,Q=2**53-1,ot=c`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`,st=c`
  0%,
  92% { opacity: 0.85; }
  100% { opacity: 0; }
`;r.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({$modal:e,$hero:t})=>t?`0`:e?`16px`:`24px`};
  border: ${({theme:e,$hero:t})=>t?`none`:`1px solid ${N(e,`border`)}`};
  border-radius: 12px;
  background: ${({theme:e})=>N(e,`surface`)};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  text-align: left;
  margin-top: ${({$flush:e})=>e?`0`:`24px`};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: ${({$hero:e})=>e?`396px`:`0`};
`,r.div`
  position: absolute;
  inset: 0;
  background: ${({theme:e})=>N(e,`surface`)};
`,r.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: ${({theme:e})=>N(e,`surface`)};

  img {
    position: absolute;
    inset: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: left top;
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.6s ease;
  }

  /* Scan band while the crawler reads the page. */
  &::after {
    z-index: 2;
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 32%;
    background: ${({theme:e})=>`linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${N(e,`success`)} 12%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({theme:e})=>`color-mix(in srgb, ${N(e,`success`)} 40%, transparent)`};
    filter: blur(0.4px);
    opacity: ${({$scanning:e})=>e?.85:0};
    transition: opacity 0.4s ease;
    ${({$scanning:e})=>e&&s`
        /* Two slower passes, then the band stays hidden. */
        animation:
          ${ot} 2.1s ease-in-out 2 forwards,
          ${st} 4.2s linear forwards;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      display: none;
    }
  }
`,r(k)`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 4;
  display: ${({$show:e})=>e?`inline-flex`:`none`};
  max-width: calc(100% - 24px);
  background-color: ${({theme:e})=>N(e,`titleFg`)};
  color: ${({theme:e})=>N(e,`onEmphasis`)};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.16);
  transition: none;
`;var ct=r.div`
  position: relative;

  > :not([data-bone]) {
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.45s ease;
  }
`;r(X)`
  position: absolute;
  left: 0;
  ${({$fill:e})=>e?s`
          inset: 0;
          height: auto;
          border-radius: inherit;
        `:s`
          top: 50%;
          transform: translateY(-50%);
        `}
`,r(ct)`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(10, 13, 14, 0.18);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(8px);
`;var lt=r.h2`
  margin: 16px 0 0;
  ${j.xxl}
  font-weight: 600;
  color: ${({theme:e})=>N(e,`titleFg`)};
`;r.p`
  margin: 4px 0 0;
  ${j.md}
  color: ${({theme:e})=>N(e,`labelFg`)};
`,r.div`
  position: absolute;
  z-index: 3;
  right: 12px;
  bottom: 12px;
  left: 12px;
  padding: 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.16);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);

  ${lt} {
    margin-top: 10px;
  }
`;var ut=c`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  30% { box-shadow: 0 12px 32px rgba(10, 13, 14, 0.1), 0 0 0 5px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 14px transparent; }
`,dt=c`
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
`,ft=c`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`,pt=c`
  0% { transform: scale(1); }
  40% { transform: scale(1.28); }
  100% { transform: scale(1); }
`,mt=c`
  0% { opacity: 0.7; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
`,ht=c`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,gt=r.div`
  --ack: ${({theme:e})=>N(e,`successBorder`)};
  --sheen: ${({theme:e})=>N(e,`successSoft`)};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 8px 0 0;
  border-radius: 16px;
  background: ${({theme:e})=>N(e,`surface`)};
  border: 1px solid ${({theme:e})=>N(e,`border`)};
  text-align: left;
  width: 100%;
  min-width: 0;
  ${({$standalone:e})=>e&&s`
      flex: 0 0 auto;
      min-width: 0;
      height: 100%;
      grid-column: 1;
      grid-row: 1;
      box-sizing: border-box;

      @media (max-width: 640px) {
        grid-column: auto;
        grid-row: auto;
        height: auto;
      }
    `}
  ${({$complete:e})=>e&&s`
      animation: ${ut} 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;

      &::after {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(
          100deg,
          transparent 25%,
          var(--sheen) 50%,
          transparent 75%
        );
        opacity: 0.7;
        mix-blend-mode: multiply;
        transform: translateX(-100%);
        animation: ${dt} 1.1s cubic-bezier(0.45, 0, 0.2, 1) 0.45s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`;r.span`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  animation: ${ft} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid ${({theme:e})=>N(e,`success`)};
    opacity: 0;
    animation: ${mt} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`,r.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: ${({theme:e})=>N(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({theme:e,$complete:t})=>N(e,t?`success`:`setup`)};
  }
`,r.span`
  display: contents;

  > * {
    animation: ${ht} 0.35s ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`;var _t=r.span`
  display: inline-flex;
  color: ${({theme:e})=>N(e,`success`)};
  animation: ${ft} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  ${({$confirmDelay:e})=>e!==void 0&&s`
      animation: ${pt} 0.45s cubic-bezier(0.22, 1, 0.36, 1)
        ${e}ms both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;r.h3`
  margin: 0;
  flex: 1;
  ${j.md}
  font-weight: 600;
  color: ${({theme:e})=>N(e,`titleFg`)};
`,r.span`
  ${j.sm}
  color: ${({theme:e})=>N(e,`labelFg`)};
  font-variant-numeric: tabular-nums;
`;var vt=r.ul`
  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0;
  padding: 8px 16px 8px;
  list-style: none;
  width: 100%;
`,yt=r.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 16px;
  align-items: ${({$stacked:e})=>e?`start`:`center`};
  padding: 16px 8px;
  background: transparent;
  border-bottom: 1px solid ${({theme:e})=>N(e,`borderSubtle`)};

  &:last-child {
    border-bottom: none;
  }
`,bt=r.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: ${({$stacked:e})=>e?`1px`:`0`};
`,xt=r.span`
  ${j.md}
  font-weight: ${({$state:e})=>e===`done`?600:400};
  color: ${({theme:e,$state:t})=>t===`pending`?N(e,`mutedFg`):N(e,`titleFg`)};
  overflow-wrap: anywhere;
`,St=c`
  0% { background-position: 180% center; }
  100% { background-position: -180% center; }
`,Ct=r.span`
  ${j.md}
  display: inline;
  overflow-wrap: anywhere;
  /* Soft sweep: base setup purple with a slight lift, not a bright flash. */
  background-image: linear-gradient(
    90deg,
    ${({theme:e})=>N(e,`setup`)} 0%,
    ${({theme:e})=>N(e,`setup`)} 42%,
    ${({theme:e})=>`color-mix(in srgb, ${N(e,`setup`)} 72%, white)`}
      50%,
    ${({theme:e})=>N(e,`setup`)} 58%,
    ${({theme:e})=>N(e,`setup`)} 100%
  );
  background-size: 280% auto;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: ${St} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background-image: none;
    color: ${({theme:e})=>N(e,`setup`)};
    -webkit-text-fill-color: ${({theme:e})=>N(e,`setup`)};
  }
`,wt=r.a`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: ${({theme:e})=>N(e,`link`)};
  }
`;r.span`
  ${j.sm}
  color: ${({theme:e})=>N(e,`labelFg`)};
  /* Holds its line while loading so the row doesn't grow when it finishes. */
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};
  ${({$hidden:e})=>!e&&s`
      animation: ${q} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;var Tt=r.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>N(e,`success`)};

  svg {
    width: 20px;
    height: 20px;
  }
`,Et=r.span`
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({theme:e})=>N(e,`mutedFg`)};
`,Dt=r.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,Ot=r.li`
  display: flex;
  align-items: center;
  min-height: 20px;
  ${j.sm}
  line-height: 20px;
`,kt=r.a`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${({theme:e})=>N(e,`link`)};
  text-decoration-line: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;

  &:hover {
    text-decoration-thickness: 2px;
  }
`,At=r(X)`
  height: 14px;
  width: ${({$width:e=`68%`})=>e};
  max-width: 100%;
  border-radius: 4px;
`,jt=r.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Mt=r.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  background: #eae9e8;
  ${j.sm}
  font-weight: 600;
  line-height: 16px;
  color: ${({theme:e})=>N(e,`titleFg`)};

  span:first-child {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Nt=r.span`
  flex-shrink: 0;
  font-weight: 400;
  color: ${({theme:e})=>N(e,`labelFg`)};
`,Pt=r(X)`
  height: 24px;
  width: ${({$width:e})=>`${e}px`};
  max-width: 100%;
  border-radius: 999px;
`,Ft=[`58%`,`78%`,`64%`];function It(e){return Math.min(260,Math.max(128,Math.round(String(e).length*7.2+52)))}r.ul`
  display: grid;
  grid-template-columns: ${({$columns:e})=>e>1?`repeat(${e}, minmax(0, 1fr))`:`minmax(0, 1fr)`};
  justify-items: start;
  gap: ${({theme:e})=>e.space.xs};
  margin: ${({theme:e})=>e.space.sm} 0 0;
  padding: 0;
  list-style: none;
`,r.li`
  position: relative;
  max-width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-height: ${({$block:e})=>e?`auto`:`32px`};
  padding: ${({$block:e})=>e?`8px 12px`:`6px 12px`};
  border-radius: ${({$block:e})=>e?`8px`:`99px`};
  text-align: left;
  ${({$block:e})=>e&&s`
      width: 100%;
    `}
  border: 1px solid ${({theme:e,$pending:t})=>t?`transparent`:N(e,`border`)};
  background: ${({theme:e,$pending:t})=>t?`transparent`:N(e,`surface`)};
  ${j.sm}
  color: ${({theme:e})=>N(e,`titleFg`)};
  animation: ${({$pending:e})=>e?`none`:q} 0.4s
    cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: ${({$delay:e=0})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,r.span`
  display: flex;
  flex-direction: ${({$block:e})=>e?`column`:`row`};
  gap: ${({$block:e})=>e?`2px`:`0`};
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};

  strong {
    font-weight: 600;
  }
`,r(X)`
  position: absolute;
  inset: 0;
  height: auto;
  border-radius: inherit;
`,r.span`
  color: ${({theme:e})=>N(e,`labelFg`)};
`;function Lt(e,t=!1){let n=e.host||`your website`;if(t)return[{id:`knowledge`,waiting:`Adding ${n} as a knowledge source`,loading:`Adding ${n} as a knowledge source`,done:`Added ${n} as a knowledge source`,hostParts:{waiting:[`Adding`,`as a knowledge source`],done:[`Added`,`as a knowledge source`]},artifacts:[]},{id:`agent`,waiting:`Building an AI agent that knows your business`,loading:`Building an AI agent that knows your business`,done:`Built an AI agent that knows your business`,artifacts:[]},{id:`skills`,waiting:`Creating retail skills for your most common requests`,loading:`Creating retail skills for your most common requests`,done:`Created retail skills for your most common requests`,artifacts:(e.retailSkills||A).map(e=>e.replace(/[\u201c\u201d"]/g,``)),skillTags:!0},{id:`views`,waiting:`Giving you relevant views and custom fields`,loading:`Giving you relevant views and custom fields`,done:`Gave you relevant views and custom fields`,artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket`,loading:`Creating a sample ticket`,done:`Created a sample ticket`,artifacts:[]}];let r=e.fromDescription?{waiting:`Learning about your business.`,loading:`Learning about your business.`,done:`Learned about your business.`}:{waiting:`Reading pages from ${n}\u2026`,loading:`Reading pages from ${n}\u2026`,done:`Read pages from ${n}.`},i=e.fromDescription?[]:(e.pages||[]).slice(0,3).map(e=>{let t=String(e);return{text:t.replace(/^https?:\/\//,``).replace(/\/$/,``),href:/^https?:\/\//i.test(t)?t:`https://${t}`}});return[{id:`crawl`,...r,artifacts:[],details:i},{id:`agent`,waiting:`Building an AI agent that knows your business.`,loading:`Building an AI agent that knows your business…`,done:`Built an AI agent that knows your business.`,artifacts:[]},{id:`knowledge`,waiting:`Writing articles for a knowledge base.`,loading:`Writing articles for a knowledge base…`,done:`Wrote articles for a knowledge base.`,details:(e.articles||[]).slice(0,3).map(e=>({text:e.title,meta:/draft/i.test(e.sub||``)?`Draft`:e.sub||`Draft`})),artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket.`,loading:`Creating a sample ticket…`,done:`Created a sample ticket.`,artifacts:[]}]}function Rt(e,t,n,r=Z){let i=r[e];if(n>=i.done)return{state:`done`,revealed:t};if(n<i.start)return{state:`pending`,revealed:0};let a=i.artifacts.filter(e=>n>=e).length;return{state:`loading`,revealed:Math.min(a,t)}}function zt(e,t){return t===`done`?e.done:t===`loading`?e.loading:e.waiting}function Bt({host:e,parts:t}){let[n,r]=t;return(0,V.jsxs)(V.Fragment,{children:[n,` `,(0,V.jsx)(wt,{href:`https://${e}`,target:`_blank`,rel:`noreferrer`,children:e}),r?` ${r}`:null]})}var Vt=[132,127,210],Ht=r.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({$done:e})=>e?`8px`:`10px`};
  /* 12px in Figma; RowBody already adds 2px. */
  margin-top: 10px;
`,Ut=r.span`
  display: block;
  height: 24px;
  width: ${({$width:e})=>`${e}px`};
  max-width: 100%;
  border-radius: 50px;
  background: ${({theme:e})=>N(e,`skillPlaceholder`)};
`,Wt=r(k)`
  animation: ${q} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Gt=r.div`
  display: flex;
  justify-content: flex-end;
`,Kt=r.div`
  display: contents;
`;function qt({profile:e,t=Q,standalone:n=!1,complete:r=!1,retail:i=!1}){let a=at(i),o=e.host||`your website`,s=Lt(e,i).map(e=>({...e,...Rt(e.id,e.details?.length||e.artifacts.length,t,a)}));return(0,V.jsx)(gt,{$standalone:n,$complete:r,children:(0,V.jsx)(vt,{children:s.map((e,t)=>{let{state:n}=e,i=zt(e,n),a=e.hostParts?.[n===`done`?`done`:`waiting`]??null,s=!!e.details?.length,c=s||e.skillTags;return(0,V.jsxs)(yt,{$state:n,$stacked:c,children:[(0,V.jsx)(Tt,{children:n===`done`?(0,V.jsx)(_t,{$confirmDelay:r?180+t*110:void 0,children:(0,V.jsx)(w,{"aria-label":`Done`})},r?`confirmed`:`done`):n===`loading`?(0,V.jsx)(nt,{size:20,color:`foreground.subtle`,label:e.loading}):(0,V.jsx)(Et,{"aria-hidden":`true`})}),(0,V.jsxs)(bt,{$stacked:c,children:[n===`loading`?(0,V.jsx)(Ct,{role:`status`,"aria-label":i,children:i}):(0,V.jsx)(xt,{$state:n,children:a?(0,V.jsx)(Bt,{host:o,parts:a}):i}),e.skillTags?(0,V.jsx)(Ht,{$done:n===`done`,children:e.artifacts.map((t,n)=>n<e.revealed?(0,V.jsx)(Wt,{size:`large`,hue:`green`,children:(0,V.jsx)(`span`,{children:t})},t):(0,V.jsx)(Ut,{"aria-hidden":`true`,$width:Vt[n]??160},t))}):null,s?e.details.some(e=>e.meta)?(0,V.jsx)(jt,{children:e.details.map((t,r)=>n!==`pending`&&r<e.revealed?(0,V.jsxs)(Mt,{children:[(0,V.jsx)(`span`,{children:t.text}),t.meta?(0,V.jsx)(Nt,{children:t.meta}):null]},t.text):(0,V.jsx)(Pt,{"aria-hidden":`true`,$width:It(t.text)},t.text))}):(0,V.jsx)(Dt,{children:e.details.map((t,r)=>(0,V.jsx)(Ot,{children:n!==`pending`&&r<e.revealed?(0,V.jsx)(kt,{href:t.href,target:`_blank`,rel:`noreferrer`,children:t.text}):(0,V.jsx)(At,{"aria-hidden":`true`,$width:Ft[r]??`68%`})},t.text))}):null]})]},e.id)})})})}var Jt=r.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  text-align: left;
`,Yt=r.div`
  width: 100%;
  /* Retail shares the wide frame with the confirm screen. Swift’s shorter
     checklist uses one centered column, so the snapshot is not a side float. */
  max-width: 1040px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 28px;
`,Xt=r.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
  animation: ${fe} 0.4s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Zt=r.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`,Qt=r.h1`
  margin: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  ${j.xl}
  color: ${({theme:e})=>N(e,`titleFg`)};

  svg {
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    color: ${({theme:e,$done:t})=>t?N(e,`success`):N(e,`setup`)};
  }

  span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`,$t=r.p`
  margin: 0;
  /* Clears the 30px heading mark and its 8px gap, so the line starts with the title. */
  padding-left: 38px;
  ${j.md}
  color: ${({theme:e,$subtle:t})=>N(e,t?`labelFg`:`bodyFg`)};
`,en=r.div`
  display: grid;
  grid-template-columns: ${({$photoLead:e,$wide:t})=>e?`minmax(240px, 336px) minmax(0, 1fr)`:t?`minmax(0, 510px) 335px`:`minmax(0, 510px) 319px`};
  column-gap: ${({$photoLead:e})=>e?`clamp(24px, 4vw, 60px)`:`40px`};
  row-gap: 16px;
  align-items: stretch;
  justify-content: start;
  width: 100%;

  > * {
    min-width: 0;
  }

  /* Checklist card and brand card share row 1; CTA (if any) is row 2. */
  > ${gt} {
    grid-column: 1;
    grid-row: 1;
    height: 100%;
  }

  > aside {
    grid-column: 2;
    grid-row: 1;
    height: 100%;
  }

  > ${Gt} {
    grid-column: 1;
    grid-row: 2;
    height: auto;
    justify-self: end;
  }

  /* Phones only: two columns cannot fit a readable checklist. */
  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;

    > ${gt},
    > aside,
    > ${Gt} {
      height: auto;
      grid-column: auto;
      grid-row: auto;
      justify-self: stretch;
    }
  }
`;function $(e){return String(e).trim().replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]}function tn({firstName:e,id:t}){let n=[`Welcome`,`to`,`your`,`trial,`],r=e?[e]:[],i=420,a=e=>e.map((t,n)=>{let r=i;return i+=70,(0,V.jsxs)(ke,{$delay:r,children:[t,n<e.length-1?`\xA0`:``]},`${t}-${n}`)});return(0,V.jsxs)(De,{id:t,children:[(0,V.jsx)(Oe,{children:a(n)}),r.length?(0,V.jsx)(Oe,{children:a(r)}):null]})}function nn({onComplete:e,presentation:t=`fullscreen`,flow:n=`default`,suggestedWebsiteUrl:r}){let i=n===`retail`,a=typeof window<`u`?ne(window.location.search)?.onboarding:null,o=!!a,s=ae(typeof window<`u`?window.location.search:``,a?.sidePreview),c=r===void 0?i?te:ue:r,l=t===`modal`,u=!!(c&&$(c)),[d,p]=(0,R.useState)(a?.step||`welcome`),[m,h]=(0,R.useState)(o?!!a?.showSubline:!1),[g,v]=(0,R.useState)(!o||!!a?.showWebsite),[y,T]=(0,R.useState)(()=>{if(a?.fromDescription)return``;let e=$(c||ue);return e?`https://${e}`:``}),[E,O]=(0,R.useState)(()=>!o||!i?null:a?.step===`generating`||a?.step===`review`||null),[k,A]=(0,R.useState)(typeof a?.buildMs==`number`?a.buildMs:0),[j,N]=(0,R.useState)(!1),P=(0,R.useRef)(0),[ie,F]=(0,R.useState)(!0),ce=(0,R.useRef)(o||!!a?.showWebsite),[I,L]=(0,R.useState)(typeof a?.businessDescription==`string`?a.businessDescription:``),z=(0,R.useMemo)(()=>{let e=$(y);if(e){let t=M(e);return i?{...t,isRetail:!0,industry:`Retail`}:t}return I.trim()?ee(I):{...M(`example.com`),brand:``,userName:`there`,host:``,isRetail:i,fromDescription:!1}},[y,i,I]),[B,H]=(0,R.useState)(typeof a?.manualDescription==`string`?a.manualDescription:``),fe=z.userName===`there`?null:z.userName,U=!!E,W=at(U),G=z.brandTheme;G?.useAssets&&G.cover;let K=G?.useAssets?G.logo:null;(0,R.useEffect)(()=>{o||d===`welcome`&&(ce.current=!0,h(!1),v(!0))},[d,o]),(0,R.useEffect)(()=>{if(o||j||d!==`generating`)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){A(Q);let e=window.setTimeout(()=>p(`review`),600);return()=>window.clearTimeout(e)}let e=performance.now()-P.current;A(P.current);let t=window.setInterval(()=>{let n=performance.now()-e;A(n),n>=W.review&&(window.clearInterval(t),p(`review`))},100);return()=>window.clearInterval(t)},[d,o,j,W]),(0,R.useEffect)(()=>{if(o||d!==`checking`)return;let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=window.setTimeout(()=>{z.isRetail?p(`industry-confirm`):(P.current=0,N(!1),A(0),F(!0),p(`generating`))},e?600:Ie);return()=>window.clearTimeout(t)},[d,o,z.isRetail]);let q=(e=0)=>{P.current=e,N(!1),A(e),F(e===0),p(`generating`)},pe=()=>{d===`review`?(N(!0),A(Q),p(`generating`)):d===`manual-business`?p(`welcome`):(d===`generating`||d===`industry-confirm`||d===`checking`)&&(N(!1),A(0),O(null),p(`welcome`))},J=()=>{let e=$(y);if(!e)return;let t=M(e);T(e),L(t.description),O(null),A(0),F(!0),P.current=0,N(!1),p(t.isRetail||i?`industry-confirm`:`generating`)},me=()=>{H(``),p(`manual-business`)},he=()=>{let e=B.trim();e&&(T(``),L(e),O(null),q())},ge=()=>{O(!0),q()},_e=()=>{O(!1),q()},ye=()=>{e?.({...z,description:I,retailAccepted:E,flow:E?`retail`:`default`})},De=d===`welcome`,Oe=d===`manual-business`,ke=d===`industry-confirm`,X=!l&&(ke||d===`generating`||d===`review`),nt=d===`review`?Q:k,Z=l?`v12-1-site`:`v12-site`,rt=l?`v12-1-manual`:`v12-manual`,ot=(0,V.jsxs)(xe,{$modal:l,$anchorTop:X,role:l?`dialog`:void 0,"aria-modal":l?!0:void 0,"aria-labelledby":l?`v12-onboarding-title`:void 0,children:[(0,V.jsx)(ve,{$modal:l,$swell:d===`review`}),d===`welcome`?null:(0,V.jsx)(Se,{$modal:l,onClick:pe,"aria-label":`Back`,size:`small`,children:(0,V.jsx)(f,{})}),(0,V.jsxs)(Ce,{$welcome:De||Oe,$modal:l,$personalize:X,$wide:ke,children:[d===`welcome`&&(0,V.jsx)(we,{$modal:l,children:(0,V.jsxs)(Te,{$modal:l,children:[(0,V.jsx)(Y,{$modal:l,children:(0,V.jsx)(S,{role:`img`,"aria-label":`Zendesk`})}),(0,V.jsxs)(Ee,{children:[(0,V.jsx)(tn,{id:`v12-onboarding-title`,firstName:fe}),g?(0,V.jsx)(Me,{$show:!0,children:`Just add your website to automatically customize your trial with an AI agent, knowledge articles, and sample tickets for businesses like yours.`}):null,m&&!g?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Ae,{children:u&&z.brand?`We\u2019ll customize your trial for ${z.brand}.`:`We’ll customize your trial with an agent and knowledge.`}),(0,V.jsx)(je,{"aria-hidden":`true`,children:(0,V.jsx)(_,{size:`22px`})})]}):null]}),(0,V.jsx)(Ne,{$show:g,children:(0,V.jsxs)(x,{children:[(0,V.jsx)(x.Label,{htmlFor:Z,children:u?`Enter your website`:`Your website`}),(0,V.jsx)(C,{id:Z,value:y,onChange:e=>T(e.target.value),placeholder:`https://swiftfinance.io`,autoFocus:g,onKeyDown:e=>{e.key===`Enter`&&$(y)&&J()}})]})}),(0,V.jsxs)(Pe,{$show:g,children:[(0,V.jsx)(D,{isPrimary:!0,isStretched:!0,disabled:!$(y),onClick:J,children:`Continue`}),(0,V.jsx)(Fe,{children:(0,V.jsx)(D,{isBasic:!0,onClick:me,children:`Continue without a website`})})]})]})}),d===`manual-business`&&(0,V.jsxs)(Ue,{children:[(0,V.jsx)(Y,{children:(0,V.jsx)(S,{role:`img`,"aria-label":`Zendesk`})}),(0,V.jsxs)(We,{children:[(0,V.jsx)(Ge,{id:`v12-onboarding-title`,children:`Tell us about your business`}),(0,V.jsx)(Ke,{children:`We’ll use this to set up your trial and help your AI agent answer customers.`})]}),(0,V.jsxs)(qe,{children:[(0,V.jsx)(x.Label,{htmlFor:rt,children:`Enter 3-5 sentences about what your business does.`}),(0,V.jsx)(Je,{id:rt,value:B,onChange:e=>H(e.target.value),placeholder:de,minRows:4,autoFocus:!0})]}),(0,V.jsxs)(Ye,{children:[(0,V.jsx)(D,{isPrimary:!0,isStretched:!0,disabled:!B.trim(),onClick:he,children:`Next`}),(0,V.jsx)(D,{isBasic:!0,onClick:()=>p(`welcome`),children:`Go back`})]})]}),d===`checking`&&(0,V.jsxs)(Le,{role:`status`,"aria-live":`polite`,children:[(0,V.jsx)(Y,{children:(0,V.jsx)(S,{role:`img`,"aria-label":`Zendesk`})}),(0,V.jsxs)(Re,{children:[(0,V.jsxs)(ze,{children:[(0,V.jsx)(_,{size:`24px`,delayMS:0}),(0,V.jsx)(Be,{id:`v12-onboarding-title`,children:`Checking your website`})]}),(0,V.jsxs)(Ve,{children:[`Reading`,` `,(0,V.jsx)(He,{children:$(y)}),` to see what your business does.`]})]})]}),d===`industry-confirm`&&(0,V.jsx)(Jt,{children:(0,V.jsxs)(Yt,{children:[(0,V.jsx)(Y,{children:(0,V.jsx)(S,{role:`img`,"aria-label":`Zendesk`})}),(0,V.jsx)(Xt,{children:(0,V.jsxs)(en,{$photoLead:!0,children:[(0,V.jsx)($e,{children:(0,V.jsx)(`img`,{src:re,alt:``,width:336,height:266})}),(0,V.jsxs)(Xe,{children:[(0,V.jsxs)(Ze,{children:[(0,V.jsx)(Qe,{id:`v12-onboarding-title`,children:`Based on your website, your business is in retail. Does that sound right?`}),(0,V.jsx)(et,{children:`If so, Zendesk can automate returns, order tracking, and other common requests.`})]}),(0,V.jsxs)(tt,{children:[(0,V.jsx)(D,{isPrimary:!0,onClick:ge,children:`Set up for retail`}),(0,V.jsx)(D,{isBasic:!0,onClick:_e,children:`Skip customization`})]})]})]})})]})}),(d===`generating`||d===`review`)&&(0,V.jsx)(Jt,{children:(0,V.jsxs)(Yt,{children:[(0,V.jsx)(Y,{children:(0,V.jsx)(S,{role:`img`,"aria-label":`Zendesk`})}),(0,V.jsxs)(Xt,{children:[(0,V.jsx)(Zt,{children:U?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(Qt,{id:`v12-onboarding-title`,$done:d===`review`,children:[d===`review`?(0,V.jsx)(w,{"aria-hidden":`true`}):(0,V.jsx)(b,{"aria-hidden":`true`}),(0,V.jsx)(`span`,{children:d===`review`?`Your trial is ready`:z.brand?`Customizing your trial for ${z.brand}`:`Customizing your trial`})]}),(0,V.jsx)($t,{$subtle:!0,children:d===`review`?`See how Zendesk delivers faster resolutions and better outcomes.`:`It’ll take a minute to get content from your website.`})]}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(Qt,{id:`v12-onboarding-title`,$done:d===`review`,children:[d===`review`?(0,V.jsx)(w,{"aria-hidden":`true`}):(0,V.jsx)(b,{"aria-hidden":`true`}),(0,V.jsx)(`span`,{children:d===`review`?`Your trial is ready`:`Customizing your trial`})]}),(0,V.jsx)($t,{children:d===`review`?`See how Zendesk delivers faster resolutions and better outcomes.`:z.fromDescription?`This takes about a minute. Everything is based on your description.`:`It’ll take a minute to get content from your website.`})]})}),(0,V.jsxs)(en,{$retail:U,$wide:!!z.fromDescription,children:[(0,V.jsxs)(Kt,{children:[(0,V.jsx)(qt,{profile:z,t:nt,standalone:!0,complete:d===`review`,retail:U}),d===`review`?(0,V.jsx)(Gt,{children:(0,V.jsx)(D,{isPrimary:!0,onClick:ye,children:`Test your AI agent`})}):null]}),(0,V.jsx)(se,{profile:z,logoSrc:K,faviconSrc:K,brandTheme:G,retail:U,variant:oe(s,z),reveal:it(nt,W,!!z.fromDescription)})]})]})]})})]},d===`generating`||d===`review`?`build`:d)]});return l?(0,le.createPortal)((0,V.jsx)(be,{children:ot}),document.body):ot}var rn=i`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({theme:e})=>N(e,`canvas`)};
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`,an=r.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>N(e,`canvas`)};
`,on=r.header`
  flex-shrink: 0;
`,sn=r.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,cn=r.nav`
  display: flex;
  flex-shrink: 0;
`,ln=r.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({theme:e})=>N(e,`canvas`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  /* Shared V7 launchpad shell defaults to white; keep the page fill as bg-subtle. */
  & > article {
    background: ${({theme:e})=>N(e,`canvas`)};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,un=[],dn=[{after:`knowledge`,task:{id:`retail-skills`,title:`Automate retail requests`,description:`Your AI agent can track orders, start returns, and answer sizing questions.`,actions:[{label:`Review retail skills`,icon:H,variant:`primary`}]}}];function fn({flow:e=`default`}){let t=typeof window<`u`?ne(window.location.search):null,n=t?.stage===`launchpad`,[r,i]=(0,R.useState)(n?`launchpad`:`onboarding`),[a,o]=(0,R.useState)(()=>n?M(e===`retail`?te:`swiftfinance.io`):null),[s,c]=(0,R.useState)(!!t?.launchpad?.showAgentDock),[l,u]=(0,R.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[d,f]=(0,R.useState)(0),[_,v]=(0,R.useState)(`admin-center`),[y,b]=(0,R.useState)(!1),[x,S]=(0,R.useState)(!0),[C,w]=(0,R.useState)(!1),T=e=>{o(e),i(`launchpad`),u(!0),w(!0),c(!0)},D=()=>{c(!1),w(!1)},k=()=>c(!0);return r===`onboarding`?(0,V.jsxs)(O,{children:[(0,V.jsx)(rn,{}),(0,V.jsx)(nn,{flow:e,onComplete:T})]}):(0,V.jsxs)(O,{children:[(0,V.jsx)(rn,{}),(0,V.jsxs)(an,{children:[(0,V.jsx)(on,{children:(0,V.jsx)(h,{currentProduct:_,onProductChange:e=>{v(e),f(0),b(!1)}})}),(0,V.jsxs)(sn,{children:[(0,V.jsxs)(cn,{"aria-label":`Admin Center`,children:[(0,V.jsx)(p,{currentProduct:_,activeNavItem:d,setActiveNavItem:f,isSubnavExpanded:y,setIsSubnavExpanded:b}),_===`knowledge`&&y&&(0,V.jsx)(g,{}),_===`ai-agents`&&y&&(0,V.jsx)(m,{})]}),(0,V.jsx)(ln,{id:`launchpad-main`,tabIndex:-1,children:(0,V.jsx)(E,{topSectionReady:!0,hideCopilot:!0,profile:a,initialDone:un,extraTasks:a?.flow===`retail`?dn:null,agentViewLabel:`View AI agent`,onViewAgent:k,welcomeActive:s,essentialsHeading:a?.brand?`See what your trial can do for ${a.brand}.`:`See what your trial can do.`})}),x?(0,V.jsx)(ie,{onClose:()=>S(!1)}):null]}),l&&a?(0,V.jsx)(F,{hidden:s,onClick:k,clearCopilot:x}):null,s&&a?(0,V.jsx)(P,{profile:a,entrance:C,onClose:D,onDone:D}):null]})]})}export{fn as t};