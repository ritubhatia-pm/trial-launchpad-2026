import{A as e,C as t,E as n,M as r,T as i,j as a,s as o,w as s,y as c}from"./PrototypeToolsGate-Czi97Swa.js";import{r as l}from"./index.esm-CwoagF8Z.js";import{a as u,i as d,r as f,t as p}from"./chevron-horizontal-fill-ClJtpGJY.js";import{et as m,nt as h,rt as g,tt as _}from"./LaunchpadMainContent-B4SLTjex.js";import{a as v,c as y,i as b,n as x,o as S,s as C,t as w}from"./sparkle-fill-DH0jfGIT.js";import{r as T}from"./V7PostTrialLaunchpad-MHxBgt7i.js";import{c as E}from"./joes-coffee-logo-BPhFkWRT.js";import{t as ee}from"./ThemeProvider-CYh9KJ5G.js";import{i as D}from"./forge-athletics-website-B42qp2DV.js";import{t as O}from"./check-sm-stroke-CdP3wJXa.js";import{a as k,i as A,n as j,r as te,t as M}from"./flora-8Nkig2J5.js";import{a as ne,i as re,n as N,r as ie,t as P}from"./AgentFloater-DBshzHIO.js";var ae=`forms.textarea`,F=`
  visibility: hidden;
  position: absolute;
  overflow: hidden;
  height: 0;
  top: 0;
  left: 0;
  transform: translateZ(0);
`,I=n(C).attrs({as:`textarea`,"data-garden-id":ae})`
  resize: ${e=>e.$isResizable?`vertical`:`none`};
  overflow: auto;
  ${e=>e.$isHidden&&F};

  ${c};
`,L=r(a()),R=e=>parseInt(e,10)||0,z=L.forwardRef(({isCompact:e,isBare:t,focusInset:n,isResizable:r,minRows:i,maxRows:a,style:o,validation:s,onChange:c,onSelect:u,...f},p)=>{let m=y(),h=(0,L.useRef)(),g=(0,L.useRef)(null),[_,v]=(0,L.useState)({overflow:!1,height:0}),b=f.value!==null&&f.value!==void 0,x=(i!==void 0||a!==void 0)&&!r,S=(0,L.useCallback)(()=>{if(!x)return;let e=h.current,t=window.getComputedStyle(e),n=g.current;n.style.width=t.width,n.value=e.value||e.placeholder||` `;let r=t.boxSizing,o=R(t.paddingBottom)+R(t.paddingTop),s=R(t.borderTopWidth)+R(t.borderBottomWidth),c=n.scrollHeight-o;n.value=`x`;let l=n.scrollHeight-o,u=c;i&&(u=Math.max(Number(i)*l,u)),a&&(u=Math.min(Number(a)*l,u)),u=Math.max(u,l);let d=u+(r===`border-box`?o+s:0),f=Math.abs(u-c)<=1;v(e=>d>0&&Math.abs((e.height||0)-d)>1||e.overflow!==f?{overflow:f,height:d}:e)},[a,i,h,x]),C=(0,L.useCallback)(e=>{b||S(),c&&c(e)},[S,b,c]);(0,L.useLayoutEffect)(()=>{S()});let w={};x&&(w.height=_.height,w.overflow=_.overflow?`hidden`:void 0);let T={$focusInset:n,$isBare:t,$isCompact:e,$isResizable:r,$validation:s,onChange:C,onSelect:f.readOnly?l(u,e=>{e.currentTarget.select()}):u,ref:d([h,p]),rows:i,style:{...w,...o},...f};return m&&(T=m.getInputProps(T)),L.createElement(L.Fragment,null,L.createElement(I,T),!!x&&L.createElement(I,{$isBare:t,$isCompact:e,$isHidden:!0,"aria-hidden":!0,className:f.className,readOnly:!0,ref:g,style:o,tabIndex:-1}))});z.displayName=`Textarea`;var B=o(),V=(0,L.forwardRef)(({title:e,titleId:t,...n},r)=>(0,B.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,B.jsx)(`title`,{id:t,children:e}):null,(0,B.jsx)(`path`,{fill:`currentColor`,d:`M5.5 13a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm8 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-8 .9a.6.6 0 100 1.2.6.6 0 000-1.2zm8 0a.6.6 0 100 1.2.6.6 0 000-1.2zM2.5 0a.5.5 0 01.43.245l.038.08L3.596 2H15a1 1 0 01.965 1.262l-.037.11-2 5a1 1 0 01-.807.62L13 9H6c-.053 0-.105-.004-.156-.012L5.04 11h9.46a.5.5 0 01.09.992L14.5 12H5.039a1 1 0 01-.969-1.25l.04-.121.853-2.135L2.152.999.5 1A.5.5 0 01.008.59L0 .5A.5.5 0 01.41.008L.5 0h2z`})]})),oe=r(e(),1),se=`https://swiftfinance.io`,ce=`For example: BrightBloom is a small plant shop based in Portland, Oregon. We sell indoor plants, pots, and care kits online and in our store. Popular items include the Starter Succulent Set and Ceramic Planter Duo. We’re open Tuesday–Sunday, 10am–6pm. Customers can return unused products within 30 days for store credit, an exchange, or a refund. We also offer local delivery within 10 miles.`,H=t`
  from { opacity: 0; }
  to { opacity: 1; }
`,U=t`
  from { opacity: 0; transform: translateY(12px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,le=t`
  from { opacity: 0; }
  to { opacity: 1; }
`,ue=t`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,W=t`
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
`,G=t`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,K=t`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`,de=t`
  0%, 100% { opacity: 0.85; transform: scale(1, 1); }
  50% { opacity: 1; transform: scale(1.04, 1.18); }
`,fe=t`
  0% { opacity: 0; transform: scaleY(0.9); }
  35% { opacity: 1; transform: scaleY(1.12); }
  100% { opacity: 0; transform: scaleY(1); }
`,pe=n.div`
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
`,me=n.div`
  position: absolute;
  inset: 0;
  transform: translateY(100%);
  animation: ${K} 1.6s cubic-bezier(0.45, 0.05, 0.2, 1) 0.35s forwards;

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    animation: none;
  }
`,he=n.div`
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
  animation: ${de} 4.5s ease-in-out 1.95s infinite;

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

  ${({$swell:e})=>e&&i`
      &::after {
        animation: ${fe} 2s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      animation: none;
    }
  }
`;function ge({$modal:e,$swell:t}){return(0,B.jsx)(pe,{$modal:e,"aria-hidden":`true`,children:(0,B.jsx)(me,{children:(0,B.jsx)(he,{$swell:t})})})}var _e=t`
  from {
    grid-template-rows: 0fr;
    opacity: 0;
  }
  to {
    grid-template-rows: 1fr;
    opacity: 1;
  }
`,ve=n.div`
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
  animation: ${le} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ye=n.div`
  box-sizing: border-box;
  width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 36px;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: ${({theme:e})=>M(e,`canvas`)};
  color: ${({theme:e})=>M(e,`titleFg`)};
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: ${({theme:e})=>e?.fonts?.system||`system-ui, sans-serif`};

  /* Industry confirm + personalization: top-anchored so the Zendesk mark keeps
     one position while content height changes between and within steps. */
  ${({$anchorTop:e,$modal:t})=>e&&!t&&i`
      justify-content: flex-start;
      align-items: center;
      padding: clamp(56px, 10vh, 96px) clamp(24px, 5vw, 80px);
      padding-bottom: max(40px, env(safe-area-inset-bottom));
    `}

  ${({$modal:e})=>e&&i`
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
      animation: ${ue} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,q=n.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>M(e,`titleFg`)};
  padding: 0;
  flex-shrink: 0;
  width: 52px;
  height: 52px;

  svg {
    width: 52px;
    height: 52px;
    display: block;
  }
`,be=n(u)`
  position: absolute !important;
  z-index: 3;
  top: ${({$modal:e})=>e?`12px`:`31px`};
  left: ${({$modal:e})=>e?`12px`:`23px`};
`,xe=n.div`
  position: relative;
  z-index: 1;
  width: 100%;
  box-sizing: border-box;
  /* Welcome: 480 (Figma). Personalization scales; other wide: 960. */
  max-width: ${({$modal:e,$wide:t,$welcome:n,$personalize:r})=>e?`420px`:r?`min(1120px, 100%)`:t?`960px`:`480px`};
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
`,Se=n.div`
  position: relative;
  width: 100%;
  flex: ${({$modal:e})=>e?1:`none`};
  min-height: ${({$modal:e})=>e?`400px`:`auto`};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`,Ce=n.div`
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
    animation: ${W} 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
  }

  @media (prefers-reduced-motion: reduce) {
    > :first-child {
      animation: none;
    }
  }
`,we=n.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  width: 100%;
  text-align: center;
  overflow: hidden;
`,Te=n.h1`
  margin: 0;
  width: 100%;
  ${j.h1}
  color: ${({theme:e})=>M(e,`titleFg`)};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`,J=n.span`
  display: block;
  max-width: 100%;
  overflow-wrap: anywhere;
`,Y=n.span`
  display: inline-block;
  animation: ${W} 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${({$delay:e})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ee=n.p`
  margin: 0;
  ${j.md}
  color: ${({theme:e})=>M(e,`bodyFg`)};
  white-space: nowrap;
  max-width: none;
  overflow: hidden;
  max-height: ${({$hide:e})=>e?`0`:`4.5em`};
  opacity: ${({$hide:e})=>+!e};
  transform: translateY(${({$hide:e})=>e?`-6px`:`0`});
  animation: ${G} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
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
`,De=n.div`
  flex-shrink: 0;
  animation: ${G} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Oe=n.p`
  margin: 0;
  width: 100%;
  ${j.md}
  color: ${({theme:e})=>M(e,`bodyFg`)};
  text-align: center;
  text-wrap: balance;
  opacity: ${({$show:e})=>+!!e};
  max-height: ${({$show:e})=>e?`6em`:`0`};
  overflow: hidden;
  transform: translateY(${({$show:e})=>e?`0`:`6px`});
  ${({$show:e})=>e&&i`
      animation: ${W} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.68s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
    transform: none;
    max-height: ${({$show:e})=>e?`6em`:`0`};
  }
`,ke=n.div`
  width: 100%;
  display: ${({$show:e})=>e?`flex`:`none`};
  flex-direction: column;
  align-items: stretch;
  text-align: left;
  pointer-events: ${({$show:e})=>e?`auto`:`none`};
  animation: ${({$show:e})=>e?W:`none`} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.8s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
  }
`,Ae=n.div`
  width: 100%;
  display: ${({$show:e})=>e?`flex`:`none`};
  flex-direction: column;
  align-items: center;
  gap: 12px;
  animation: ${({$show:e})=>e?W:`none`} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.96s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,je=n.div`
  display: flex;
  justify-content: center;
`;n.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: ${({$modal:e})=>e?`0`:`0 16px`};
  text-align: center;
`,n.h1`
  margin: 0;
  ${j.h1}
  color: ${({theme:e})=>M(e,`titleFg`)};
  text-wrap: balance;

  ${({$pair:e})=>e&&i`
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
`,n.p`
  margin: 8px auto 0;
  max-width: 100%;
  ${j.md}
  color: ${({theme:e})=>M(e,`bodyFg`)};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({$reserve:e})=>e?`hidden`:`visible`};
`;var Me=n.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  /* Follows the ready header, so the button lands as the checks confirm. */
  ${({$reveal:e})=>e&&i`
      display: grid;
      overflow: hidden;
      animation: ${_e} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;

      > * {
        min-height: 0;
        overflow: hidden;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    ${({$reveal:e})=>e&&i`
        grid-template-rows: 1fr;
        opacity: 1;
      `}
  }
`;n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  box-sizing: border-box;
`;var Ne=5e3,Pe=n.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  text-align: center;
  animation: ${G} 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Fe=n.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  width: 100%;
`,Ie=n.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Le=n.h1`
  margin: 0;
  ${j.lg}
  color: ${({theme:e})=>M(e,`titleFg`)};
`,Re=n.p`
  margin: 0;
  ${j.md}
  color: ${({theme:e})=>M(e,`bodyFg`)};
`,ze=n.span`
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-thickness: from-font;
`,Be=n.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 480px;
  margin: 0 auto;
  text-align: center;
  animation: ${G} 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ve=n.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 17px;
  width: 100%;
  text-align: center;
`,He=n.h1`
  margin: 0;
  ${j.h1}
  color: ${({theme:e})=>M(e,`titleFg`)};
`,Ue=n.p`
  margin: 0;
  ${j.md}
  color: ${({theme:e})=>M(e,`titleFg`)};
`,We=n(v)`
  width: 100%;
  text-align: left;
`,Ge=n(z)`
  min-height: 120px;
  resize: vertical;
`,Ke=n.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
`,qe=n.div`
  display: flex;
  flex-direction: column;
  gap: 21px;
  min-width: 0;
  max-width: 481px;
  padding-top: 48px;

  @media (max-width: 640px) {
    padding-top: 0;
  }
`,Je=n.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ye=n.h1`
  margin: 0;
  ${j.xl}
  color: ${({theme:e})=>M(e,`titleFg`)};
  text-wrap: balance;
`,Xe=n.div`
  width: 100%;
  aspect-ratio: 336 / 266;
  max-height: 266px;
  border-radius: 16px;
  overflow: hidden;
  background: ${({theme:e})=>M(e,`recessed`)};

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
`,Ze=n.p`
  margin: 0;
  ${j.md}
  color: ${({theme:e})=>M(e,`bodyFg`)};
  text-wrap: pretty;
`,Qe=n.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
`;n.div`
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
`;var X=n(f)`
  display: block;
`;function $e({size:e=16,color:t=`foreground.primary`,label:n=`Loading`,decorative:r=!1}){return(0,B.jsx)(b,{size:`${e}px`,color:t,role:r?void 0:`status`,"aria-label":r?void 0:n,"aria-hidden":r?!0:void 0})}var Z={snapshot:2e3,identity:2e3,industry:1800,about:1800,knowledge:{start:0,artifacts:[2400,3800,5200],done:6e3},agent:{start:6600,artifacts:[9600,10800],done:11400},views:{start:12e3,artifacts:[],done:14400},ticket:{start:15e3,artifacts:[],done:18e3},review:18600},et={...Z,skills:{start:12e3,artifacts:[13200,14e3,14800],done:15400},views:{start:16e3,artifacts:[],done:18400},ticket:{start:19e3,artifacts:[],done:22e3},review:22600},tt=e=>e?et:Z,Q=2**53-1,nt=t`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`,rt=t`
  0%,
  92% { opacity: 0.85; }
  100% { opacity: 0; }
`;n.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({$modal:e,$hero:t})=>t?`0`:e?`16px`:`24px`};
  border: ${({theme:e,$hero:t})=>t?`none`:`1px solid ${M(e,`border`)}`};
  border-radius: 12px;
  background: ${({theme:e})=>M(e,`surface`)};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  text-align: left;
  margin-top: ${({$flush:e})=>e?`0`:`24px`};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: ${({$hero:e})=>e?`396px`:`0`};
`,n.div`
  position: absolute;
  inset: 0;
  background: ${({theme:e})=>M(e,`surface`)};
`,n.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: ${({theme:e})=>M(e,`surface`)};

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
    background: ${({theme:e})=>`linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${M(e,`success`)} 12%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({theme:e})=>`color-mix(in srgb, ${M(e,`success`)} 40%, transparent)`};
    filter: blur(0.4px);
    opacity: ${({$scanning:e})=>e?.85:0};
    transition: opacity 0.4s ease;
    ${({$scanning:e})=>e&&i`
        /* Two slower passes, then the band stays hidden. */
        animation:
          ${nt} 2.1s ease-in-out 2 forwards,
          ${rt} 4.2s linear forwards;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      display: none;
    }
  }
`,n(D)`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 4;
  display: ${({$show:e})=>e?`inline-flex`:`none`};
  max-width: calc(100% - 24px);
  background-color: ${({theme:e})=>M(e,`titleFg`)};
  color: ${({theme:e})=>M(e,`onEmphasis`)};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.16);
  transition: none;
`;var it=n.div`
  position: relative;

  > :not([data-bone]) {
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.45s ease;
  }
`;n(X)`
  position: absolute;
  left: 0;
  ${({$fill:e})=>e?i`
          inset: 0;
          height: auto;
          border-radius: inherit;
        `:i`
          top: 50%;
          transform: translateY(-50%);
        `}
`,n(it)`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(10, 13, 14, 0.18);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(8px);
`;var at=n.span`
  position: relative;
  width: ${({$size:e=48})=>`${e}px`};
  height: ${({$size:e=48})=>`${e}px`};
  border-radius: 12px;
  overflow: hidden;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background: ${({theme:e,$accent:t})=>t||M(e,`emphasis`)};
  color: ${({theme:e})=>M(e,`onEmphasis`)};
  ${j.lg}
  font-weight: 600;

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }
`,ot=n.h2`
  margin: 16px 0 0;
  ${j.xxl}
  font-weight: 600;
  color: ${({theme:e})=>M(e,`titleFg`)};
`;n.p`
  margin: 4px 0 0;
  ${j.md}
  color: ${({theme:e})=>M(e,`labelFg`)};
`,n.div`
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

  ${ot} {
    margin-top: 10px;
  }
`;var st=t`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  30% { box-shadow: 0 12px 32px rgba(10, 13, 14, 0.1), 0 0 0 5px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 14px transparent; }
`,ct=t`
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
`,lt=t`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`,ut=t`
  0% { transform: scale(1); }
  40% { transform: scale(1.28); }
  100% { transform: scale(1); }
`,dt=t`
  0% { opacity: 0.7; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
`,ft=t`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,pt=n.div`
  --ack: ${({theme:e})=>M(e,`successBorder`)};
  --sheen: ${({theme:e})=>M(e,`successSoft`)};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  border-radius: ${({theme:e})=>e.borderRadii.xl};
  background: ${({theme:e})=>M(e,`surface`)};
  border: 1px solid ${({theme:e})=>M(e,`border`)};
  text-align: left;
  width: 100%;
  min-width: 0;
  ${({$standalone:e})=>e&&i`
      flex: 1 1 0;
      min-width: 0;
    `}
  ${({$complete:e})=>e&&i`
      animation: ${st} 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;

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
        animation: ${ct} 1.1s cubic-bezier(0.45, 0, 0.2, 1) 0.45s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`;n.span`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  animation: ${lt} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid ${({theme:e})=>M(e,`success`)};
    opacity: 0;
    animation: ${dt} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`,n.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: ${({theme:e})=>M(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({theme:e,$complete:t})=>M(e,t?`success`:`setup`)};
  }
`,n.span`
  display: contents;

  > * {
    animation: ${ft} 0.35s ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`;var mt=n.span`
  display: inline-flex;
  color: ${({theme:e})=>M(e,`success`)};
  animation: ${lt} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  ${({$confirmDelay:e})=>e!==void 0&&i`
      animation: ${ut} 0.45s cubic-bezier(0.22, 1, 0.36, 1)
        ${e}ms both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;n.h3`
  margin: 0;
  flex: 1;
  ${j.md}
  font-weight: 600;
  color: ${({theme:e})=>M(e,`titleFg`)};
`,n.span`
  ${j.sm}
  color: ${({theme:e})=>M(e,`labelFg`)};
  font-variant-numeric: tabular-nums;
`;var ht=n.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  width: 100%;
`,gt=n.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 14px;
  align-items: start;
  padding: 16px 0;
  background: transparent;
  border-bottom: 1px solid ${({theme:e})=>M(e,`borderSubtle`)};

  &:last-child {
    border-bottom: none;
  }
`,_t=n.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,vt=n.span`
  ${j.md}
  color: ${({theme:e,$state:t})=>t===`pending`?M(e,`mutedFg`):M(e,`titleFg`)};
  overflow-wrap: anywhere;
`,yt=t`
  0% { background-position: 180% center; }
  100% { background-position: -180% center; }
`,bt=n.span`
  ${j.md}
  display: inline;
  overflow-wrap: anywhere;
  /* Soft sweep: base setup purple with a slight lift, not a bright flash. */
  background-image: linear-gradient(
    90deg,
    ${({theme:e})=>M(e,`setup`)} 0%,
    ${({theme:e})=>M(e,`setup`)} 42%,
    ${({theme:e})=>`color-mix(in srgb, ${M(e,`setup`)} 72%, white)`}
      50%,
    ${({theme:e})=>M(e,`setup`)} 58%,
    ${({theme:e})=>M(e,`setup`)} 100%
  );
  background-size: 280% auto;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: ${yt} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background-image: none;
    color: ${({theme:e})=>M(e,`setup`)};
    -webkit-text-fill-color: ${({theme:e})=>M(e,`setup`)};
  }
`,xt=n.a`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: ${({theme:e})=>M(e,`link`)};
  }
`;n.span`
  ${j.sm}
  color: ${({theme:e})=>M(e,`labelFg`)};
  /* Holds its line while loading so the row doesn't grow when it finishes. */
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};
  ${({$hidden:e})=>!e&&i`
      animation: ${G} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;var St=n.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>M(e,`success`)};

  svg {
    width: 20px;
    height: 20px;
  }
`,Ct=n.span`
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({theme:e})=>M(e,`border`)};
`;n.ul`
  display: grid;
  grid-template-columns: ${({$columns:e})=>e>1?`repeat(${e}, minmax(0, 1fr))`:`minmax(0, 1fr)`};
  justify-items: start;
  gap: ${({theme:e})=>e.space.xs};
  margin: ${({theme:e})=>e.space.sm} 0 0;
  padding: 0;
  list-style: none;
`,n.li`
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
  ${({$block:e})=>e&&i`
      width: 100%;
    `}
  border: 1px solid ${({theme:e,$pending:t})=>t?`transparent`:M(e,`border`)};
  background: ${({theme:e,$pending:t})=>t?`transparent`:M(e,`surface`)};
  ${j.sm}
  color: ${({theme:e})=>M(e,`titleFg`)};
  animation: ${({$pending:e})=>e?`none`:G} 0.4s
    cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: ${({$delay:e=0})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,n.span`
  display: flex;
  flex-direction: ${({$block:e})=>e?`column`:`row`};
  gap: ${({$block:e})=>e?`2px`:`0`};
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};

  strong {
    font-weight: 600;
  }
`,n(X)`
  position: absolute;
  inset: 0;
  height: auto;
  border-radius: inherit;
`,n.span`
  color: ${({theme:e})=>M(e,`labelFg`)};
`;function wt(e,t=!1){let n=e.host||`your website`;return t?[{id:`knowledge`,waiting:`Adding ${n} as a knowledge source`,loading:`Adding ${n} as a knowledge source`,done:`Added ${n} as a knowledge source`,hostParts:{waiting:[`Adding`,`as a knowledge source`],done:[`Added`,`as a knowledge source`]},artifacts:[]},{id:`agent`,waiting:`Building an AI agent that knows your business`,loading:`Building an AI agent that knows your business`,done:`Built an AI agent that knows your business`,artifacts:[]},{id:`skills`,waiting:`Creating retail skills for your most common requests`,loading:`Creating retail skills for your most common requests`,done:`Created retail skills for your most common requests`,artifacts:(e.retailSkills||A).map(e=>e.replace(/[\u201c\u201d"]/g,``)),skillTags:!0},{id:`views`,waiting:`Giving you relevant views and custom fields`,loading:`Giving you relevant views and custom fields`,done:`Gave you relevant views and custom fields`,artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket`,loading:`Creating a sample ticket`,done:`Created a sample ticket`,artifacts:[]}]:[{id:`knowledge`,waiting:`Creating help articles from ${n}`,loading:`Creating help articles from ${n}`,done:`Created help articles from ${n}`,hostParts:{done:[`Created help articles from`,``]},artifacts:[]},{id:`agent`,waiting:`Building an AI agent that knows your business`,loading:`Building an AI agent that knows your business`,done:`Built an AI agent that knows your business`,linkHost:!1,artifacts:[]},{id:`views`,waiting:`Giving you relevant views and custom fields`,loading:`Giving you relevant views and custom fields`,done:`Gave you relevant views and custom fields`,artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket`,loading:`Creating a sample ticket`,done:`Created a sample ticket`,linkHost:!1,artifacts:[]}]}function Tt(e,t,n,r=Z){let i=r[e];if(n>=i.done)return{state:`done`,revealed:t};if(n<i.start)return{state:`pending`,revealed:0};let a=i.artifacts.filter(e=>n>=e).length;return{state:`loading`,revealed:Math.min(a,t)}}function Et(e,t){return t===`done`?e.done:t===`loading`?e.loading:e.waiting}function Dt({host:e,parts:t}){let[n,r]=t;return(0,B.jsxs)(B.Fragment,{children:[n,` `,(0,B.jsx)(xt,{href:`https://${e}`,target:`_blank`,rel:`noreferrer`,children:e}),r?` ${r}`:null]})}var Ot=[132,127,210],kt=n.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({$done:e})=>e?`8px`:`10px`};
  /* 12px in Figma; RowBody already adds 2px. */
  margin-top: 10px;
`,At=n.span`
  display: block;
  height: 24px;
  width: ${({$width:e})=>`${e}px`};
  max-width: 100%;
  border-radius: 50px;
  background: ${({theme:e})=>M(e,`skillPlaceholder`)};
`,jt=n(D)`
  animation: ${G} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Mt=n.div`
  margin-top: 0;
  width: fit-content;
  max-width: 100%;
`;function Nt({profile:e,t=Q,standalone:n=!1,complete:r=!1,retail:i=!1,onContinue:a}){let o=tt(i),s=e.host||`your website`,c=wt(e,i).map(e=>({...e,...Tt(e.id,e.artifacts.length,t,o)}));return(0,B.jsxs)(pt,{$standalone:n,$complete:r,children:[(0,B.jsx)(ht,{children:c.map((e,t)=>{let{state:n}=e,i=Et(e,n),a=e.hostParts?.[n===`done`?`done`:`waiting`]??null;return(0,B.jsxs)(gt,{$state:n,children:[(0,B.jsx)(St,{children:n===`done`?(0,B.jsx)(mt,{$confirmDelay:r?180+t*110:void 0,children:(0,B.jsx)(O,{"aria-label":`Done`})},r?`confirmed`:`done`):n===`loading`?(0,B.jsx)($e,{size:16,color:`foreground.subtle`,label:e.loading}):(0,B.jsx)(Ct,{"aria-hidden":`true`})}),(0,B.jsxs)(_t,{children:[n===`loading`?(0,B.jsx)(bt,{role:`status`,"aria-label":i,children:i}):(0,B.jsx)(vt,{$state:n,children:a?(0,B.jsx)(Dt,{host:s,parts:a}):i}),e.skillTags?(0,B.jsx)(kt,{$done:n===`done`,children:e.artifacts.map((t,n)=>n<e.revealed?(0,B.jsx)(jt,{size:`large`,hue:`green`,children:(0,B.jsx)(`span`,{children:t})},t):(0,B.jsx)(At,{"aria-hidden":`true`,$width:Ot[n]??160},t))}):null]})]},e.id)})}),r&&a?(0,B.jsx)(Mt,{children:(0,B.jsx)(Me,{$reveal:!0,children:(0,B.jsx)(E,{isPrimary:!0,onClick:a,children:`Test your AI agent`})})}):null]})}var Pt=n.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  text-align: left;
`,Ft=n.div`
  width: 100%;
  /* Retail shares the wide frame with the confirm screen. Swift’s shorter
     checklist uses one centered column, so the snapshot is not a side float. */
  max-width: 1040px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 28px;
`,It=n.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
  animation: ${H} 0.4s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Lt=n.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,Rt=n.h1`
  margin: 0;
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 8px;
  ${j.display}
  color: ${({theme:e})=>M(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin-top: 6px;
    color: ${({theme:e})=>M(e,`setup`)};
  }

  span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`,zt=n.p`
  margin: 0;
  ${j.md}
  color: ${({theme:e,$subtle:t})=>M(e,t?`labelFg`:`bodyFg`)};
`,Bt=n.div`
  display: grid;
  grid-template-columns: ${({$photoLead:e})=>e?`minmax(240px, 336px) minmax(0, 1fr)`:`minmax(0, 1fr) minmax(240px, 336px)`};
  gap: clamp(24px, 4vw, 60px);
  align-items: start;
  width: 100%;

  /* Phones only: two columns cannot fit a readable checklist. */
  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
`,Vt=n.aside`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: ${({$retail:e})=>e?`20px`:`16px`};
  min-width: 0;
  width: 100%;
  animation: ${G} 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ht=n.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Ut=n.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`,Wt=n.p`
  margin: 0;
  ${j.lg}
  color: ${({theme:e})=>M(e,`titleFg`)};
`,Gt=n.p`
  margin: 0;
  ${j.md}
  color: ${({theme:e})=>M(e,`bodyFg`)};
`,Kt=n.div`
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: ${({theme:e})=>M(e,`recessed`)};
  border: 1px solid ${({theme:e})=>M(e,`border`)};
  aspect-ratio: ${({$retail:e})=>e?`336 / 218`:`16 / 10`};
  max-height: ${({$retail:e})=>e?`218px`:`196px`};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }
`;function qt({profile:e,logoSrc:t,brandTheme:n,crawlSrc:r,t:i,retail:a=!1}){let o=i>=Math.max(Z.identity,Z.snapshot),s=a&&e.host&&e.industry?`${e.host} \u00b7 ${e.industry}`:e.host||``;return o?(0,B.jsxs)(Vt,{$retail:a,children:[(0,B.jsxs)(Ht,{children:[(0,B.jsx)(at,{$accent:n?.accent,$logoScale:n?.logoScale??1,"aria-hidden":`true`,children:t?(0,B.jsx)(`img`,{src:t,alt:``}):e.logoInitial}),(0,B.jsxs)(Ut,{children:[(0,B.jsx)(Wt,{children:e.brand}),s?(0,B.jsx)(Gt,{children:s}):null]})]}),(0,B.jsx)(Kt,{$retail:a,children:r?(0,B.jsx)(`img`,{src:r,alt:`${e.host||`Website`} homepage`}):null})]}):null}function $(e){return String(e).trim().replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]}function Jt({firstName:e,id:t}){let n=[`Welcome`,`to`,`your`],r=e?[`trial,`,e]:[`trial`],i=420,a=e=>e.map((t,n)=>{let r=i;return i+=70,(0,B.jsxs)(Y,{$delay:r,children:[t,n<e.length-1?`\xA0`:``]},`${t}-${n}`)});return(0,B.jsxs)(Te,{id:t,children:[(0,B.jsx)(J,{children:a(n)}),(0,B.jsx)(J,{children:a(r)})]})}function Yt({onComplete:e,presentation:t=`fullscreen`,flow:n=`default`,suggestedWebsiteUrl:r}){let i=n===`retail`,a=typeof window<`u`?ne(window.location.search)?.onboarding:null,o=!!a,s=r===void 0?i?te:se:r,c=t===`modal`,l=!!(s&&$(s)),[u,d]=(0,L.useState)(a?.step||`welcome`),[f,m]=(0,L.useState)(o?!!a?.showSubline:!1),[h,g]=(0,L.useState)(!o||!!a?.showWebsite),[_,y]=(0,L.useState)(()=>{let e=$(s||se);return e?`https://${e}`:``}),[C,T]=(0,L.useState)(()=>!o||!i?null:a?.step===`generating`||a?.step===`review`||null),[ee,D]=(0,L.useState)(typeof a?.buildMs==`number`?a.buildMs:0),[O,A]=(0,L.useState)(!1),j=(0,L.useRef)(0),[M,N]=(0,L.useState)(!0),ie=(0,L.useRef)(o||!!a?.showWebsite),P=(0,L.useMemo)(()=>{let e=$(_);if(e){let t=k(e);return i?{...t,isRetail:!0,industry:`Retail`}:t}return{...k(`example.com`),brand:``,userName:`there`,host:``,isRetail:i}},[_,i]),[ae,F]=(0,L.useState)(P.description),[I,R]=(0,L.useState)(typeof a?.manualDescription==`string`?a.manualDescription:``),z=P.userName===`there`?null:P.userName,V=!!C,H=tt(V),U=P.brandTheme,le=U?.useAssets?U.cover:null,ue=U?.useAssets?U.logo:null;(0,L.useEffect)(()=>{o||u===`welcome`&&(ie.current=!0,m(!1),g(!0))},[u,o]),(0,L.useEffect)(()=>{if(o||O||u!==`generating`)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){D(Q);let e=window.setTimeout(()=>d(`review`),600);return()=>window.clearTimeout(e)}let e=performance.now()-j.current;D(j.current);let t=window.setInterval(()=>{let n=performance.now()-e;D(n),n>=H.review&&(window.clearInterval(t),d(`review`))},100);return()=>window.clearInterval(t)},[u,o,O,H]),(0,L.useEffect)(()=>{if(o||u!==`checking`)return;let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=window.setTimeout(()=>{P.isRetail?d(`industry-confirm`):(j.current=0,A(!1),D(0),N(!0),d(`generating`))},e?600:Ne);return()=>window.clearTimeout(t)},[u,o,P.isRetail]);let W=(e=0)=>{j.current=e,A(!1),D(e),N(e===0),d(`generating`)},G=()=>{u===`review`?(A(!0),D(Q),d(`generating`)):u===`manual-business`?d(`welcome`):(u===`generating`||u===`industry-confirm`||u===`checking`)&&(A(!1),D(0),T(null),d(`welcome`))},K=()=>{let e=$(_);e&&(y(e),F(k(e).description),T(null),D(0),N(!0),d(`checking`))},de=()=>{R(``),d(`manual-business`)},fe=()=>{let e=I.trim();e&&(y(``),F(e),T(null),W())},pe=()=>{T(!0),W()},me=()=>{T(!1),W()},he=()=>{e?.({...P,description:ae,retailAccepted:C,flow:C?`retail`:`default`})},_e=u===`welcome`,Te=u===`manual-business`,J=u===`industry-confirm`,Y=!c&&(J||u===`generating`||u===`review`),Me=u===`review`?Q:ee,X=c?`v12-1-site`:`v12-site`,$e=c?`v12-1-manual`:`v12-manual`,Z=(0,B.jsxs)(ye,{$modal:c,$anchorTop:Y,role:c?`dialog`:void 0,"aria-modal":c?!0:void 0,"aria-labelledby":c?`v12-onboarding-title`:void 0,children:[(0,B.jsx)(ge,{$modal:c,$swell:u===`review`}),u===`welcome`?null:(0,B.jsx)(be,{$modal:c,onClick:G,"aria-label":`Back`,size:`small`,children:(0,B.jsx)(p,{})}),(0,B.jsxs)(xe,{$welcome:_e||Te,$modal:c,$personalize:Y,$wide:J,children:[u===`welcome`&&(0,B.jsx)(Se,{$modal:c,children:(0,B.jsxs)(Ce,{$modal:c,children:[(0,B.jsx)(q,{$modal:c,children:(0,B.jsx)(x,{role:`img`,"aria-label":`Zendesk`})}),(0,B.jsxs)(we,{children:[(0,B.jsx)(Jt,{id:`v12-onboarding-title`,firstName:z}),h?(0,B.jsx)(Oe,{$show:!0,children:`Just add your website and we’ll customize your Trial with an Agent, knowledge, and tickets that are personal to your business.`}):null,f&&!h?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Ee,{children:l&&P.brand?`We\u2019ll customize your trial for ${P.brand}.`:`We’ll customize your trial with an agent and knowledge.`}),(0,B.jsx)(De,{"aria-hidden":`true`,children:(0,B.jsx)(b,{size:`22px`})})]}):null]}),(0,B.jsx)(ke,{$show:h,children:(0,B.jsxs)(v,{children:[(0,B.jsx)(v.Label,{htmlFor:X,children:l?`Found this website, is this right?`:`Your website`}),(0,B.jsx)(S,{id:X,value:_,onChange:e=>y(e.target.value),placeholder:`https://swiftfinance.io`,autoFocus:h,onKeyDown:e=>{e.key===`Enter`&&$(_)&&K()}})]})}),(0,B.jsxs)(Ae,{$show:h,children:[(0,B.jsx)(E,{isPrimary:!0,isStretched:!0,disabled:!$(_),onClick:K,children:`Continue`}),(0,B.jsx)(je,{children:(0,B.jsx)(E,{isBasic:!0,onClick:de,children:`I don’t have a website`})})]})]})}),u===`manual-business`&&(0,B.jsxs)(Be,{children:[(0,B.jsx)(q,{children:(0,B.jsx)(x,{role:`img`,"aria-label":`Zendesk`})}),(0,B.jsxs)(Ve,{children:[(0,B.jsx)(He,{id:`v12-onboarding-title`,children:`Tell us about your business`}),(0,B.jsx)(Ue,{children:`We’ll use this to set up your trial and help your AI agent answer customers.`})]}),(0,B.jsxs)(We,{children:[(0,B.jsx)(v.Label,{htmlFor:$e,children:`Tell us about your business and frequently asked questions`}),(0,B.jsx)(Ge,{id:$e,value:I,onChange:e=>R(e.target.value),placeholder:ce,minRows:4,autoFocus:!0})]}),(0,B.jsxs)(Ke,{children:[(0,B.jsx)(E,{isPrimary:!0,isStretched:!0,disabled:!I.trim(),onClick:fe,children:`Next`}),(0,B.jsx)(E,{isBasic:!0,onClick:()=>d(`welcome`),children:`Cancel`})]})]}),u===`checking`&&(0,B.jsxs)(Pe,{role:`status`,"aria-live":`polite`,children:[(0,B.jsx)(q,{children:(0,B.jsx)(x,{role:`img`,"aria-label":`Zendesk`})}),(0,B.jsxs)(Fe,{children:[(0,B.jsxs)(Ie,{children:[(0,B.jsx)(b,{size:`24px`,delayMS:0}),(0,B.jsx)(Le,{id:`v12-onboarding-title`,children:`Checking your website`})]}),(0,B.jsxs)(Re,{children:[`Reading`,` `,(0,B.jsx)(ze,{children:$(_)}),` to see what your business does.`]})]})]}),u===`industry-confirm`&&(0,B.jsx)(Pt,{children:(0,B.jsxs)(Ft,{children:[(0,B.jsx)(q,{children:(0,B.jsx)(x,{role:`img`,"aria-label":`Zendesk`})}),(0,B.jsx)(It,{children:(0,B.jsxs)(Bt,{$photoLead:!0,children:[(0,B.jsx)(Xe,{children:(0,B.jsx)(`img`,{src:re,alt:``,width:336,height:266})}),(0,B.jsxs)(qe,{children:[(0,B.jsxs)(Je,{children:[(0,B.jsx)(Ye,{id:`v12-onboarding-title`,children:`Based on your website, your business is in retail. Does that sound right?`}),(0,B.jsx)(Ze,{children:`If so, Zendesk can automate returns, order tracking, and other common requests.`})]}),(0,B.jsxs)(Qe,{children:[(0,B.jsx)(E,{isPrimary:!0,onClick:pe,children:`Set up for retail`}),(0,B.jsx)(E,{isBasic:!0,onClick:me,children:`Skip customization`})]})]})]})})]})}),(u===`generating`||u===`review`)&&(0,B.jsx)(Pt,{children:(0,B.jsxs)(Ft,{children:[(0,B.jsx)(q,{children:(0,B.jsx)(x,{role:`img`,"aria-label":`Zendesk`})}),(0,B.jsxs)(It,{children:[(0,B.jsx)(Lt,{children:V?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(Rt,{id:`v12-onboarding-title`,children:[u===`review`?null:(0,B.jsx)(w,{"aria-hidden":`true`}),(0,B.jsx)(`span`,{children:u===`review`?`Your trial is ready`:P.brand?`Customizing your trial for ${P.brand}`:`Customizing your trial`})]}),(0,B.jsx)(zt,{$subtle:!0,children:u===`review`?`See how Zendesk delivers faster resolutions and better outcomes.`:`This takes about a minute. Everything comes from your website.`})]}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(Rt,{id:`v12-onboarding-title`,children:[(0,B.jsx)(w,{"aria-hidden":`true`}),(0,B.jsx)(`span`,{children:u===`review`?P.brand?`Your trial is ready for ${P.brand}`:`Your trial is ready`:`Customizing your trial`})]}),(0,B.jsx)(zt,{children:u===`review`?`See how Zendesk delivers faster resolutions and better outcomes.`:`This takes about a minute. Everything comes from your website.`})]})}),(0,B.jsxs)(Bt,{$retail:V,children:[(0,B.jsx)(Nt,{profile:P,t:Me,standalone:!0,complete:u===`review`,retail:V,onContinue:u===`review`?he:void 0}),(0,B.jsx)(qt,{profile:P,logoSrc:ue,brandTheme:U,crawlSrc:le,t:Me,retail:V})]})]})]})})]},u===`generating`||u===`review`?`build`:u)]});return c?(0,oe.createPortal)((0,B.jsx)(ve,{children:Z}),document.body):Z}var Xt=s`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({theme:e})=>M(e,`canvas`)};
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`,Zt=n.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>M(e,`canvas`)};
`,Qt=n.header`
  flex-shrink: 0;
`,$t=n.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,en=n.nav`
  display: flex;
  flex-shrink: 0;
`,tn=n.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({theme:e})=>M(e,`canvas`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  /* Shared V7 launchpad shell defaults to white; keep the page fill as bg-subtle. */
  & > article {
    background: ${({theme:e})=>M(e,`canvas`)};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,nn=[],rn=[{after:`knowledge`,task:{id:`retail-skills`,title:`Automate retail requests`,description:`Your AI agent can track orders, start returns, and answer sizing questions.`,actions:[{label:`Review retail skills`,icon:V,variant:`primary`}]}}];function an({flow:e=`default`}){let t=typeof window<`u`?ne(window.location.search):null,n=t?.stage===`launchpad`,[r,i]=(0,L.useState)(n?`launchpad`:`onboarding`),[a,o]=(0,L.useState)(()=>n?k(e===`retail`?te:`swiftfinance.io`):null),[s,c]=(0,L.useState)(!!t?.launchpad?.showAgentDock),[l,u]=(0,L.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[d,f]=(0,L.useState)(0),[p,v]=(0,L.useState)(`admin-center`),[y,b]=(0,L.useState)(!1),[x,S]=(0,L.useState)(!0),[C,w]=(0,L.useState)(!1),E=e=>{o(e),i(`launchpad`),u(!0),w(!0),c(!0)},D=()=>{c(!1),w(!1)},O=()=>c(!0);return r===`onboarding`?(0,B.jsxs)(ee,{children:[(0,B.jsx)(Xt,{}),(0,B.jsx)(Yt,{flow:e,onComplete:E})]}):(0,B.jsxs)(ee,{children:[(0,B.jsx)(Xt,{}),(0,B.jsxs)(Zt,{children:[(0,B.jsx)(Qt,{children:(0,B.jsx)(g,{currentProduct:p,onProductChange:e=>{v(e),f(0),b(!1)}})}),(0,B.jsxs)($t,{children:[(0,B.jsxs)(en,{"aria-label":`Admin Center`,children:[(0,B.jsx)(m,{currentProduct:p,activeNavItem:d,setActiveNavItem:f,isSubnavExpanded:y,setIsSubnavExpanded:b}),p===`knowledge`&&y&&(0,B.jsx)(_,{}),p===`ai-agents`&&y&&(0,B.jsx)(h,{})]}),(0,B.jsx)(tn,{id:`launchpad-main`,tabIndex:-1,children:(0,B.jsx)(T,{topSectionReady:!0,hideCopilot:!0,profile:a,initialDone:nn,extraTasks:a?.flow===`retail`?rn:null,agentViewLabel:`View AI agent`,onViewAgent:O,welcomeActive:s,essentialsHeading:a?.brand?`Review setup for ${a.brand}`:`Review your setup`})}),x?(0,B.jsx)(ie,{onClose:()=>S(!1)}):null]}),l&&a?(0,B.jsx)(P,{hidden:s,onClick:O,clearCopilot:x}):null,s&&a?(0,B.jsx)(N,{profile:a,entrance:C,onClose:D,onDone:D}):null]})]})}export{an as t};