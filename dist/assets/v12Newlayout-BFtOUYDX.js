import{A as e,C as t,E as n,M as r,T as i,j as a,k as o,s,t as c,w as l}from"./PrototypeToolsGate-Czi97Swa.js";import{a as u,r as d,t as f}from"./chevron-horizontal-fill-ClJtpGJY.js";import{et as ee,nt as te,rt as p,tt as ne}from"./LaunchpadMainContent-B4SLTjex.js";import{a as m,i as h,n as g,o as _,t as v}from"./sparkle-fill-DH0jfGIT.js";import{r as y}from"./V7PostTrialLaunchpad-MHxBgt7i.js";/* empty css             */import{c as b}from"./joes-coffee-logo-BPhFkWRT.js";import{t as x}from"./ThemeProvider-CYh9KJ5G.js";import{i as S}from"./forge-athletics-website-B42qp2DV.js";import"./circle-check-fill-UsBJVPT5.js";import{t as C}from"./check-sm-stroke-CdP3wJXa.js";import{a as w,n as T,r as E,t as D}from"./flora-CT6SWmju.js";import{a as re,i as O,n as k,r as A,t as j}from"./AgentFloater-UEKkmYCO.js";var ie=o(),M=r(a(),1),ae=r(e(),1),N=s(),oe=`swiftfinance.io`,P=t`
  from { opacity: 0; transform: translateY(12px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,se=t`
  from { opacity: 0; }
  to { opacity: 1; }
`,F=t`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,I=t`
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
`,L=t`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,R=t`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`,z=t`
  0%, 100% { opacity: 0.85; transform: scale(1, 1); }
  50% { opacity: 1; transform: scale(1.04, 1.18); }
`,B=t`
  0% { opacity: 0; transform: scaleY(0.9); }
  35% { opacity: 1; transform: scaleY(1.12); }
  100% { opacity: 0; transform: scaleY(1); }
`,V=n.div`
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
`,ce=n.div`
  position: absolute;
  inset: 0;
  transform: translateY(100%);
  animation: ${R} 1.6s cubic-bezier(0.45, 0.05, 0.2, 1) 0.35s forwards;

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    animation: none;
  }
`,le=n.div`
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
  animation: ${z} 4.5s ease-in-out 1.95s infinite;

  &::after {
    content: '';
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
        animation: ${B} 2s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      animation: none;
    }
  }
`;function ue({$modal:e,$swell:t}){return(0,N.jsx)(V,{$modal:e,"aria-hidden":`true`,children:(0,N.jsx)(ce,{children:(0,N.jsx)(le,{$swell:t})})})}var H=t`
  from {
    grid-template-rows: 0fr;
    opacity: 0;
  }
  to {
    grid-template-rows: 1fr;
    opacity: 1;
  }
`,de=n.div`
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
  animation: ${se} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fe=n.div`
  box-sizing: border-box;
  width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 36px;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: ${({theme:e})=>D(e,`canvas`)};
  color: ${({theme:e})=>D(e,`titleFg`)};
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: ${({theme:e})=>e?.fonts?.system||`system-ui, sans-serif`};

  /* Personalization: center the stage so large screens don’t pin top-left. */
  ${({$anchorTop:e,$modal:t})=>e&&!t&&i`
      justify-content: center;
      align-items: center;
      padding: clamp(40px, 6vh, 72px) clamp(24px, 5vw, 80px);
      padding-top: max(40px, env(safe-area-inset-top));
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
      animation: ${F} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,U=n.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>D(e,`titleFg`)};
  padding: 0;
  flex-shrink: 0;
  width: 52px;
  height: 52px;

  svg {
    width: 52px;
    height: 52px;
    display: block;
  }
`,pe=n(u)`
  position: absolute !important;
  z-index: 3;
  top: ${({$modal:e})=>e?`12px`:`16px`};
  left: ${({$modal:e})=>e?`12px`:`24px`};
`,me=n.div`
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
  margin-top: ${({$welcome:e,$modal:t})=>e||t?`0`:`clamp(8px, 3vh, 24px)`};
  margin-inline: auto;
  /* Fullscreen: hug content so the page can vertically center the UI. */
  flex: ${({$welcome:e,$modal:t})=>e&&t?1:`none`};
  min-height: ${({$welcome:e,$modal:t})=>e&&t?`400px`:`auto`};
  animation: ${({$welcome:e})=>e?`none`:P} 0.45s
    cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,he=n.div`
  position: relative;
  width: 100%;
  flex: ${({$modal:e})=>e?1:`none`};
  min-height: ${({$modal:e})=>e?`400px`:`auto`};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`,ge=n.div`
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
    animation: ${I} 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
  }

  @media (prefers-reduced-motion: reduce) {
    > :first-child {
      animation: none;
    }
  }
`,_e=n.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  width: 100%;
  text-align: center;
  overflow: hidden;
`,ve=n.h1`
  margin: 0;
  width: 100%;
  ${T.h1}
  color: ${({theme:e})=>D(e,`titleFg`)};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`,W=n.span`
  display: block;
  max-width: 100%;
  overflow-wrap: anywhere;
`,ye=n.span`
  display: inline-block;
  animation: ${I} 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${({$delay:e})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,be=n.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e})=>D(e,`bodyFg`)};
  white-space: nowrap;
  max-width: none;
  overflow: hidden;
  max-height: ${({$hide:e})=>e?`0`:`4.5em`};
  opacity: ${({$hide:e})=>+!e};
  transform: translateY(${({$hide:e})=>e?`-6px`:`0`});
  animation: ${L} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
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
`,xe=n.div`
  flex-shrink: 0;
  animation: ${L} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Se=n.p`
  margin: 0;
  width: 100%;
  ${T.md}
  color: ${({theme:e})=>D(e,`bodyFg`)};
  text-align: center;
  text-wrap: balance;
  opacity: ${({$show:e})=>+!!e};
  max-height: ${({$show:e})=>e?`6em`:`0`};
  overflow: hidden;
  transform: translateY(${({$show:e})=>e?`0`:`6px`});
  ${({$show:e})=>e&&i`
      animation: ${I} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.68s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
    transform: none;
    max-height: ${({$show:e})=>e?`6em`:`0`};
  }
`,Ce=n.div`
  width: 100%;
  display: ${({$show:e})=>e?`flex`:`none`};
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  text-align: left;
  pointer-events: ${({$show:e})=>e?`auto`:`none`};
  animation: ${({$show:e})=>e?I:`none`} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.8s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
  }
`,we=n.p`
  margin: 0;
  width: 100%;
  ${T.md}
  color: ${({theme:e})=>D(e,`bodyFg`)};
`,Te=n.div`
  width: 100%;
  display: ${({$show:e})=>e?`flex`:`none`};
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: ${({$show:e})=>e?I:`none`} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.96s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ee=n.div`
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
  ${T.h1}
  color: ${({theme:e})=>D(e,`titleFg`)};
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
  ${T.md}
  color: ${({theme:e})=>D(e,`bodyFg`)};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({$reserve:e})=>e?`hidden`:`visible`};
`;var De=n.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  /* Follows the ready header, so the button lands as the checks confirm. */
  ${({$reveal:e})=>e&&i`
      display: grid;
      overflow: hidden;
      animation: ${H} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;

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
`;var Oe=n.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  text-align: left;
`,ke=n.div`
  display: grid;
  grid-template-columns: minmax(220px, 0.9fr) 1px minmax(0, 1.35fr);
  gap: 52px;
  align-items: center;
  width: 100%;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
`,Ae=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,je=n.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e})=>D(e,`titleFg`)};
`,Me=n.h1`
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  ${T.h1}
  color: ${({theme:e})=>D(e,`titleFg`)};
  text-wrap: balance;
`,Ne=n.span`
  color: ${({theme:e})=>D(e,`retailAccent`)};
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 2px;
`,Pe=n.div`
  width: 1px;
  align-self: stretch;
  min-height: 160px;
  background: ${({theme:e})=>D(e,`border`)};

  @media (max-width: 900px) {
    width: 100%;
    height: 1px;
    min-height: 0;
  }
`,Fe=n.div`
  display: flex;
  align-items: center;
  gap: 32px;
  min-width: 0;

  @media (max-width: 720px) {
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
`,Ie=n.div`
  flex-shrink: 0;
  width: 209px;
  height: 180px;
  border-radius: 24px;
  overflow: hidden;
  background: ${({theme:e})=>D(e,`recessed`)};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  @media (max-width: 720px) {
    width: 100%;
    max-width: 280px;
    height: 180px;
  }
`,Le=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  flex: 1;
`,Re=n.h2`
  margin: 0;
  ${T.xl}
  color: ${({theme:e})=>D(e,`titleFg`)};
`,ze=n.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e})=>D(e,`bodyFg`)};
  text-wrap: balance;
`,Be=n.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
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
`;var G=n(d)`
  display: block;
`;function Ve({size:e=16,color:t=`foreground.primary`,label:n=`Loading`,decorative:r=!1}){return(0,N.jsx)(h,{size:`${e}px`,color:t,role:r?void 0:`status`,"aria-label":r?void 0:n,"aria-hidden":r?!0:void 0})}var K={snapshot:2400,identity:4200,industry:7400,about:6e3,knowledge:{start:7200,artifacts:[9e3,10400,11800],done:12600},agent:{start:13200,artifacts:[16200,17400],done:18e3},views:{start:18600,artifacts:[],done:22200},ticket:{start:22800,artifacts:[],done:25800},review:26400},q={...K,skills:{start:18600,artifacts:[19800,20600,21400],done:22e3},views:{start:22600,artifacts:[],done:26200},ticket:{start:26800,artifacts:[],done:29800},review:30400},He=e=>e?q:K,J=2**53-1,Y=t`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`,X=t`
  0%,
  92% { opacity: 0.85; }
  100% { opacity: 0; }
`;n.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({$modal:e,$hero:t})=>t?`0`:e?`16px`:`24px`};
  border: ${({theme:e,$hero:t})=>t?`none`:`1px solid ${D(e,`border`)}`};
  border-radius: 12px;
  background: ${({theme:e})=>D(e,`surface`)};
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
  background: ${({theme:e})=>D(e,`surface`)};
`,n.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: ${({theme:e})=>D(e,`surface`)};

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
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 32%;
    background: ${({theme:e})=>`linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${D(e,`success`)} 12%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({theme:e})=>`color-mix(in srgb, ${D(e,`success`)} 40%, transparent)`};
    filter: blur(0.4px);
    opacity: ${({$scanning:e})=>e?.85:0};
    transition: opacity 0.4s ease;
    ${({$scanning:e})=>e&&i`
        /* Two slower passes, then the band stays hidden. */
        animation:
          ${Y} 2.1s ease-in-out 2 forwards,
          ${X} 4.2s linear forwards;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      display: none;
    }
  }
`,n(S)`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 4;
  display: ${({$show:e})=>e?`inline-flex`:`none`};
  max-width: calc(100% - 24px);
  background-color: ${({theme:e})=>D(e,`titleFg`)};
  color: ${({theme:e})=>D(e,`onEmphasis`)};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.16);
  transition: none;
`;var Z=n.div`
  position: relative;

  > :not([data-bone]) {
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.45s ease;
  }
`;n(G)`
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
`,n(Z)`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(10, 13, 14, 0.18);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(8px);
`;var Q=n.span`
  position: relative;
  width: ${({$size:e=48})=>`${e}px`};
  height: ${({$size:e=48})=>`${e}px`};
  border-radius: 12px;
  overflow: hidden;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background: ${({theme:e,$accent:t})=>t||D(e,`emphasis`)};
  color: ${({theme:e})=>D(e,`onEmphasis`)};
  ${T.lg}
  font-weight: 600;

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }
`,Ue=n.h2`
  margin: 16px 0 0;
  ${T.xxl}
  font-weight: 600;
  color: ${({theme:e})=>D(e,`titleFg`)};
`;n.p`
  margin: 4px 0 0;
  ${T.md}
  color: ${({theme:e})=>D(e,`labelFg`)};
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

  ${Ue} {
    margin-top: 10px;
  }
`;var We=t`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  30% { box-shadow: 0 12px 32px rgba(10, 13, 14, 0.1), 0 0 0 5px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 14px transparent; }
`,Ge=t`
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
`,Ke=t`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`,qe=t`
  0% { transform: scale(1); }
  40% { transform: scale(1.28); }
  100% { transform: scale(1); }
`,Je=t`
  0% { opacity: 0.7; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
`,Ye=t`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,Xe=n.div`
  --ack: ${({theme:e})=>D(e,`successBorder`)};
  --sheen: ${({theme:e})=>D(e,`successSoft`)};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  border-radius: ${({theme:e})=>e.borderRadii.xl};
  background: ${({theme:e})=>D(e,`surface`)};
  border: 1px solid ${({theme:e})=>D(e,`border`)};
  text-align: left;
  width: 100%;
  min-width: 0;
  ${({$standalone:e})=>e&&i`
      flex: 1 1 0;
      min-width: 0;
    `}
  ${({$complete:e})=>e&&i`
      animation: ${We} 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;

      &::after {
        content: '';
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
        animation: ${Ge} 1.1s cubic-bezier(0.45, 0, 0.2, 1) 0.45s both;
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
  animation: ${Ke} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid ${({theme:e})=>D(e,`success`)};
    opacity: 0;
    animation: ${Je} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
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
  color: ${({theme:e})=>D(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({theme:e,$complete:t})=>D(e,t?`success`:`setup`)};
  }
`,n.span`
  display: contents;

  > * {
    animation: ${Ye} 0.35s ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`;var Ze=n.span`
  display: inline-flex;
  color: ${({theme:e})=>D(e,`success`)};
  animation: ${Ke} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  ${({$confirmDelay:e})=>e!==void 0&&i`
      animation: ${qe} 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${e}ms both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;n.h3`
  margin: 0;
  flex: 1;
  ${T.md}
  font-weight: 600;
  color: ${({theme:e})=>D(e,`titleFg`)};
`,n.span`
  ${T.sm}
  color: ${({theme:e})=>D(e,`labelFg`)};
  font-variant-numeric: tabular-nums;
`;var Qe=n.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  width: 100%;
`,$e=n.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 14px;
  align-items: start;
  padding: 16px 0;
  background: transparent;
  border-bottom: 1px solid ${({theme:e})=>D(e,`borderSubtle`)};

  &:last-child {
    border-bottom: none;
  }
`,et=n.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,tt=n.span`
  ${T.md}
  color: ${({theme:e,$state:t})=>t===`pending`?D(e,`mutedFg`):D(e,`titleFg`)};
  overflow-wrap: anywhere;
`,nt=t`
  0% { background-position: 180% center; }
  100% { background-position: -180% center; }
`,rt=n.span`
  ${T.md}
  display: inline;
  overflow-wrap: anywhere;
  /* Soft sweep: base setup purple with a slight lift, not a bright flash. */
  background-image: linear-gradient(
    90deg,
    ${({theme:e})=>D(e,`setup`)} 0%,
    ${({theme:e})=>D(e,`setup`)} 42%,
    ${({theme:e})=>`color-mix(in srgb, ${D(e,`setup`)} 72%, white)`} 50%,
    ${({theme:e})=>D(e,`setup`)} 58%,
    ${({theme:e})=>D(e,`setup`)} 100%
  );
  background-size: 280% auto;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: ${nt} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background-image: none;
    color: ${({theme:e})=>D(e,`setup`)};
    -webkit-text-fill-color: ${({theme:e})=>D(e,`setup`)};
  }
`,it=n.a`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: ${({theme:e})=>D(e,`link`)};
  }
`;n.span`
  ${T.sm}
  color: ${({theme:e})=>D(e,`labelFg`)};
  /* Holds its line while loading so the row doesn't grow when it finishes. */
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};
  ${({$hidden:e})=>!e&&i`
      animation: ${L} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;var at=n.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>D(e,`success`)};

  svg {
    width: 20px;
    height: 20px;
  }
`,ot=n.span`
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({theme:e})=>D(e,`border`)};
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
  border: 1px solid ${({theme:e,$pending:t})=>t?`transparent`:D(e,`border`)};
  background: ${({theme:e,$pending:t})=>t?`transparent`:D(e,`surface`)};
  ${T.sm}
  color: ${({theme:e})=>D(e,`titleFg`)};
  animation: ${({$pending:e})=>e?`none`:L} 0.4s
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
`,n(G)`
  position: absolute;
  inset: 0;
  height: auto;
  border-radius: inherit;
`,n.span`
  color: ${({theme:e})=>D(e,`labelFg`)};
`;function st(e,t=!1){let n=e.host||`your website`,r=t?[{id:`skills`,waiting:`Creating starter retail skills`,loading:`Creating starter retail skills`,done:`Retail skills ready for common requests`,linkHost:!1,artifacts:[]}]:[];return[{id:`knowledge`,waiting:`Adding ${n} as a knowledge source`,loading:`Adding ${n} as a knowledge source`,done:`Added ${n} as a knowledge source`,linkHost:!0,artifacts:[]},{id:`agent`,waiting:`Building an AI agent that knows your business`,loading:`Building an AI agent that knows your business`,done:`Built an AI agent that knows your business`,linkHost:!1,artifacts:[]},...r,{id:`views`,waiting:`Giving you relevant views and custom fields`,loading:`Giving you relevant views and custom fields`,done:`Gave you relevant views and custom fields`,linkHost:!1,artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket`,loading:`Creating a sample ticket`,done:`Created a sample ticket`,linkHost:!1,artifacts:[]}]}function ct(e,t,n,r=K){let i=r[e];if(n>=i.done)return{state:`done`,revealed:t};if(n<i.start)return{state:`pending`,revealed:0};let a=i.artifacts.filter(e=>n>=e).length;return{state:`loading`,revealed:Math.min(a,t)}}function lt(e,t){return t===`done`?e.done:t===`loading`?e.loading:e.waiting}function ut({host:e}){return(0,N.jsxs)(N.Fragment,{children:[`Added`,` `,(0,N.jsx)(it,{href:`https://${e}`,target:`_blank`,rel:`noreferrer`,children:e}),` `,`as a knowledge source`]})}var dt=n.div`
  margin-top: 0;
  width: fit-content;
  max-width: 100%;
`;function ft({profile:e,t=J,standalone:n=!1,complete:r=!1,retail:i=!1,onContinue:a}){let o=He(i),s=e.host||`your website`,c=st(e,i).map(e=>({...e,...ct(e.id,e.artifacts.length,t,o)}));return(0,N.jsxs)(Xe,{$standalone:n,$complete:r,children:[(0,N.jsx)(Qe,{children:c.map((e,t)=>{let{state:n}=e,i=lt(e,n);return(0,N.jsxs)($e,{$state:n,children:[(0,N.jsx)(at,{children:n===`done`?(0,N.jsx)(Ze,{$confirmDelay:r?180+t*110:void 0,children:(0,N.jsx)(C,{"aria-label":`Done`})},r?`confirmed`:`done`):n===`loading`?(0,N.jsx)(Ve,{size:16,color:`foreground.subtle`,label:e.loading}):(0,N.jsx)(ot,{"aria-hidden":`true`})}),(0,N.jsx)(et,{children:n===`loading`?(0,N.jsx)(rt,{role:`status`,"aria-label":i,children:i}):(0,N.jsx)(tt,{$state:n,children:n===`done`&&e.linkHost?(0,N.jsx)(ut,{host:s}):i})})]},e.id)})}),r&&a?(0,N.jsx)(dt,{children:(0,N.jsx)(De,{$reveal:!0,children:(0,N.jsx)(b,{isPrimary:!0,onClick:a,children:`Test your AI agent`})})}):null]})}var pt=n.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 36px;
  text-align: left;
`,mt=n.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,ht=n.h1`
  margin: 0;
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 8px;
  ${T.display}
  color: ${({theme:e})=>D(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin-top: 6px;
    color: ${({theme:e})=>D(e,`setup`)};
  }

  span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`,gt=n.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e})=>D(e,`bodyFg`)};
`,_t=n.div`
  display: grid;
  grid-template-columns: minmax(0, 659fr) minmax(260px, 333fr);
  gap: 48px;
  align-items: start;
  width: 100%;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`,vt=n.aside`
  display: flex;
  flex-direction: column;
  gap: 28px;
  min-width: 0;
  width: 100%;
`,yt=n.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,bt=n.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`,xt=n.p`
  margin: 0;
  ${T.lg}
  color: ${({theme:e})=>D(e,`titleFg`)};
`,St=n.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e})=>D(e,`bodyFg`)};
`,Ct=n.div`
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: ${({theme:e})=>D(e,`recessed`)};
  /* Figma intro animation: 309 × ~235 visible in 333 × 336 stage. */
  aspect-ratio: 309 / 235;
  max-height: min(280px, 36vh);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }
`;function wt({profile:e,logoSrc:t,brandTheme:n,crawlSrc:r,t:i}){let a=i>=K.identity,o=i>=K.snapshot,s=e.host||``;return(0,N.jsxs)(vt,{children:[(0,N.jsxs)(yt,{children:[(0,N.jsx)(Q,{$accent:n?.accent,$logoScale:n?.logoScale??1,"aria-hidden":`true`,children:a&&t?(0,N.jsx)(`img`,{src:t,alt:``}):a?e.logoInitial:(0,N.jsx)(G,{style:{position:`absolute`,inset:0,height:`auto`,borderRadius:12}})}),(0,N.jsx)(bt,{children:a?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(xt,{children:e.brand}),s?(0,N.jsx)(St,{children:s}):null]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(G,{style:{height:18,width:140,marginBottom:6}}),(0,N.jsx)(G,{style:{height:14,width:110}})]})})]}),(0,N.jsx)(Ct,{children:o&&r?(0,N.jsx)(`img`,{src:r,alt:`${s||`Website`} homepage`}):(0,N.jsx)(G,{style:{width:`100%`,height:`100%`,borderRadius:0}})})]})}function $(e){return String(e).trim().replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]}function Tt({firstName:e,id:t}){let n=[`Welcome`,`to`,`your`],r=e?[`trial,`,e]:[`trial`],i=420,a=e=>e.map((t,n)=>{let r=i;return i+=70,(0,N.jsxs)(ye,{$delay:r,children:[t,n<e.length-1?`\xA0`:``]},`${t}-${n}`)});return(0,N.jsxs)(ve,{id:t,children:[(0,N.jsx)(W,{children:a(n)}),(0,N.jsx)(W,{children:a(r)})]})}function Et({onComplete:e,presentation:t=`fullscreen`,flow:n=`default`,suggestedWebsiteUrl:r}){let i=n===`retail`,a=typeof window<`u`?re(window.location.search)?.onboarding:null,o=!!a,s=r===void 0?i?E:oe:r,c=t===`modal`,l=!!(s&&$(s)),[u,d]=(0,M.useState)(a?.step||`welcome`),[ee,te]=(0,M.useState)(o?!!a?.showSubline:!1),[p,ne]=(0,M.useState)(!o||!!a?.showWebsite),[y,x]=(0,M.useState)(l?$(s):oe),[S,C]=(0,M.useState)(o&&i&&a?.step===`review`?!0:null),[T,D]=(0,M.useState)(typeof a?.buildMs==`number`?a.buildMs:0),[k,A]=(0,M.useState)(!1),j=(0,M.useRef)(0),[ie,P]=(0,M.useState)(!0),se=(0,M.useRef)(o||!!a?.showWebsite),F=(0,M.useMemo)(()=>{let e=$(y);if(e){let t=w(e);return i?{...t,isRetail:!0,industry:`Retail`}:t}return{...w(`example.com`),brand:``,userName:`there`,host:``,isRetail:i}},[y,i]),[I,L]=(0,M.useState)(F.description),R=F.userName===`there`?null:F.userName,z=!!S,B=He(z),V=F.brandTheme,ce=V?.useAssets?V.cover:null,le=V?.useAssets?V.logo:null;(0,M.useEffect)(()=>{o||u===`welcome`&&(se.current=!0,te(!1),ne(!0))},[u,o]),(0,M.useEffect)(()=>{if(o||k||u!==`generating`)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){D(J);let e=window.setTimeout(()=>d(`review`),600);return()=>window.clearTimeout(e)}let e=performance.now()-j.current;D(j.current);let t=window.setInterval(()=>{let n=performance.now()-e;D(n),n>=B.review&&(window.clearInterval(t),d(`review`))},100);return()=>window.clearInterval(t)},[u,o,k,B]);let H=(e=0)=>{j.current=e,A(!1),D(e),P(e===0),d(`generating`)},ve=()=>{u===`review`?(A(!0),D(J),d(`generating`)):(u===`generating`||u===`industry-confirm`)&&(A(!1),D(0),C(null),d(`welcome`))},W=()=>{let e=$(y);e&&(x(e),L(w(e).description),C(null),F.isRetail?(D(0),P(!0),d(`industry-confirm`)):H())},ye=()=>{C(!0),H()},De=()=>{C(!1),H()},G=()=>{e?.({...F,description:I,retailAccepted:S,flow:S?`retail`:`default`})},Ve=()=>{e?.({...F,description:I,retailAccepted:null,flow:i?`retail`:`default`,skippedSetup:!0})},K=u===`welcome`,q=u===`industry-confirm`,Y=u===`generating`||u===`review`,X=u===`review`?J:T,Z=`v12-nl-site`,Q=(0,N.jsxs)(fe,{$modal:c,$anchorTop:Y&&!c,role:c?`dialog`:void 0,"aria-modal":c?!0:void 0,"aria-labelledby":c?`v12-nl-onboarding-title`:void 0,children:[(0,N.jsx)(ue,{$modal:c,$swell:u===`review`}),u===`welcome`?null:(0,N.jsx)(pe,{$modal:c,onClick:ve,"aria-label":`Back`,size:`small`,children:(0,N.jsx)(f,{})}),!K&&!Y&&!q?(0,N.jsx)(U,{$modal:c,children:(0,N.jsx)(g,{role:`img`,"aria-label":`Zendesk`})}):null,(0,N.jsxs)(me,{$welcome:K,$modal:c,$personalize:!c&&Y,$wide:q,children:[u===`welcome`&&(0,N.jsx)(he,{$modal:c,children:(0,N.jsxs)(ge,{$modal:c,children:[(0,N.jsx)(U,{$modal:c,children:(0,N.jsx)(g,{role:`img`,"aria-label":`Zendesk`})}),(0,N.jsxs)(_e,{children:[(0,N.jsx)(Tt,{id:`v12-nl-onboarding-title`,firstName:R}),p?(0,N.jsx)(Se,{$show:!0,children:`Just add your website and we’ll customize your Trial with an Agent, knowledge, and tickets that are personal to your business.`}):null,ee&&!p?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(be,{children:l&&F.brand?`We\u2019ll customize your trial for ${F.brand}.`:`We’ll customize your trial with an agent and knowledge.`}),(0,N.jsx)(xe,{"aria-hidden":`true`,children:(0,N.jsx)(h,{size:`22px`})})]}):null]}),(0,N.jsxs)(Ce,{$show:p,children:[(0,N.jsxs)(m,{children:[(0,N.jsx)(m.Label,{htmlFor:Z,children:`Your website`}),(0,N.jsx)(_,{id:Z,value:y,onChange:e=>x(e.target.value),placeholder:`swiftfinance.io`,autoFocus:p,onKeyDown:e=>{e.key===`Enter`&&$(y)&&W()}})]}),l?(0,N.jsx)(we,{children:`This site came from your account details, but you can edit if needed.`}):null]}),(0,N.jsxs)(Te,{$show:p,children:[(0,N.jsx)(b,{isPrimary:!0,isStretched:!0,disabled:!$(y),onClick:W,children:`Continue`}),(0,N.jsx)(Ee,{children:(0,N.jsx)(b,{isBasic:!0,onClick:Ve,children:`I don’t have a website`})})]})]})}),u===`industry-confirm`&&(0,N.jsxs)(Oe,{children:[(0,N.jsx)(U,{children:(0,N.jsx)(g,{role:`img`,"aria-label":`Zendesk`})}),(0,N.jsxs)(ke,{children:[(0,N.jsxs)(Ae,{children:[(0,N.jsx)(je,{children:`Based on your website`}),(0,N.jsxs)(Me,{id:`v12-nl-onboarding-title`,children:[(0,N.jsx)(`span`,{children:`Your business`}),(0,N.jsxs)(`span`,{children:[`is in `,(0,N.jsx)(Ne,{children:`retail`}),`.`]})]})]}),(0,N.jsx)(Pe,{"aria-hidden":`true`}),(0,N.jsxs)(Fe,{children:[(0,N.jsx)(Ie,{children:(0,N.jsx)(`img`,{src:O,alt:``,width:209,height:180})}),(0,N.jsxs)(Le,{children:[(0,N.jsx)(Re,{children:`Does that sound right?`}),(0,N.jsx)(ze,{children:`If so, Zendesk can automate returns, order tracking, and other common requests.`}),(0,N.jsxs)(Be,{children:[(0,N.jsx)(b,{isPrimary:!0,onClick:ye,children:`Yes, set up for retail`}),(0,N.jsx)(b,{isBasic:!0,onClick:De,children:`No, skip retail setup`})]})]})]})]})]}),(u===`generating`||u===`review`)&&(0,N.jsxs)(pt,{children:[(0,N.jsx)(U,{children:(0,N.jsx)(g,{role:`img`,"aria-label":`Zendesk`})}),(0,N.jsxs)(mt,{children:[(0,N.jsxs)(ht,{id:`v12-nl-onboarding-title`,children:[(0,N.jsx)(v,{"aria-hidden":`true`}),(0,N.jsx)(`span`,{children:u===`review`?F.brand?`Your trial is ready for ${F.brand}`:`Your trial is ready`:`Customizing your trial`})]}),(0,N.jsx)(gt,{children:u===`review`?S?`We’ll use it next for retail skills, knowledge, and your AI agent.`:`See how Zendesk delivers faster resolutions and better outcomes.`:`This takes about a minute. Everything comes from your website.`})]}),(0,N.jsxs)(_t,{children:[(0,N.jsx)(ft,{profile:F,t:X,standalone:!0,complete:u===`review`,retail:z,onContinue:u===`review`?G:void 0}),(0,N.jsx)(wt,{profile:F,logoSrc:le,brandTheme:V,crawlSrc:ce,t:X})]})]})]},u===`generating`||u===`review`?`build`:u)]});return c?(0,ae.createPortal)((0,N.jsx)(de,{children:Q}),document.body):Q}var Dt=l`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({theme:e})=>D(e,`canvas`)};
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`,Ot=n.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>D(e,`canvas`)};
`,kt=n.header`
  flex-shrink: 0;
`,At=n.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,jt=n.nav`
  display: flex;
  flex-shrink: 0;
`,Mt=n.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({theme:e})=>D(e,`canvas`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  /* Shared V7 launchpad shell defaults to white; keep the page fill as bg-subtle. */
  & > article {
    background: ${({theme:e})=>D(e,`canvas`)};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,Nt=[];function Pt({flow:e=`default`}){let t=typeof window<`u`?re(window.location.search):null,n=t?.stage===`launchpad`,[r,i]=(0,M.useState)(n?`launchpad`:`onboarding`),[a,o]=(0,M.useState)(()=>n?w(e===`retail`?E:`swiftfinance.io`):null),[s,c]=(0,M.useState)(!!t?.launchpad?.showAgentDock),[l,u]=(0,M.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[d,f]=(0,M.useState)(0),[m,h]=(0,M.useState)(`admin-center`),[g,_]=(0,M.useState)(!1),[v,b]=(0,M.useState)(!0),[S,C]=(0,M.useState)(!1),T=e=>{o(e),i(`launchpad`),u(!0),C(!0),c(!0)},D=()=>{c(!1),C(!1)},O=()=>c(!0);return r===`onboarding`?(0,N.jsxs)(x,{children:[(0,N.jsx)(Dt,{}),(0,N.jsx)(Et,{flow:e,onComplete:T})]}):(0,N.jsxs)(x,{children:[(0,N.jsx)(Dt,{}),(0,N.jsxs)(Ot,{children:[(0,N.jsx)(kt,{children:(0,N.jsx)(p,{currentProduct:m,onProductChange:e=>{h(e),f(0),_(!1)}})}),(0,N.jsxs)(At,{children:[(0,N.jsxs)(jt,{"aria-label":`Admin Center`,children:[(0,N.jsx)(ee,{currentProduct:m,activeNavItem:d,setActiveNavItem:f,isSubnavExpanded:g,setIsSubnavExpanded:_}),m===`knowledge`&&g&&(0,N.jsx)(ne,{}),m===`ai-agents`&&g&&(0,N.jsx)(te,{})]}),(0,N.jsx)(Mt,{id:`launchpad-main`,tabIndex:-1,children:(0,N.jsx)(y,{topSectionReady:!0,hideCopilot:!0,profile:a,initialDone:Nt,agentViewLabel:`View AI agent`,onViewAgent:O,welcomeActive:s,essentialsHeading:a?.brand?`Review setup for ${a.brand}`:`Review your setup`})}),v?(0,N.jsx)(A,{onClose:()=>b(!1)}):null]}),l&&a?(0,N.jsx)(j,{hidden:s,onClick:O,clearCopilot:v}):null,s&&a?(0,N.jsx)(k,{profile:a,entrance:S,onClose:D,onDone:D}):null]})]})}(0,ie.createRoot)(document.getElementById(`root`)).render((0,N.jsxs)(M.StrictMode,{children:[(0,N.jsx)(Pt,{}),(0,N.jsx)(c,{})]}));