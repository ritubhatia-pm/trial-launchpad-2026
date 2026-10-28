import{D as e,E as t,O as n,S as r,T as i,b as a,n as o,t as s,x as c,y as l}from"./PrototypeToolsGate-DCQQruGL.js";import{r as u,t as d}from"./chevron-horizontal-fill-BmmwSlIh.js";import{et as f,nt as ee,rt as p,tt as m}from"./LaunchpadMainContent-CuQjMwfS.js";import{a as h,i as g,n as te}from"./circle-check-fill-BonFdhor.js";import{t as _}from"./Skeleton-Bdzvk1Xi.js";import{r as v}from"./V7PostTrialLaunchpad-DFtdEghm.js";/* empty css             */import{t as y}from"./Button-Ch_Tg7RX.js";import{n as b,t as x}from"./logo-zendesk-fill-DGo_lIW1.js";import{t as S}from"./ThemeProvider-CQc3pG8F.js";import{t as C}from"./Tag-shF47PcQ.js";import{i as w,t as ne}from"./domainProfile-yNrTOMzo.js";import{a as re,i as T,n as E,r as ie,t as D}from"./AgentFloater-NI7UHGiP.js";import{n as O,t as k}from"./flora-DvXE1ZQ2.js";import{t as A}from"./check-sm-stroke-DeWT0aQB.js";var ae=i(),j=n(e(),1),oe=n(t(),1),M=o(),se=`swiftfinance.io`,N=l`
  from { opacity: 0; transform: translateY(12px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,ce=l`
  from { opacity: 0; }
  to { opacity: 1; }
`,P=l`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,F=l`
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
`,I=l`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,L=l`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`,R=l`
  0%, 100% { opacity: 0.85; transform: scale(1, 1); }
  50% { opacity: 1; transform: scale(1.04, 1.18); }
`,z=l`
  0% { opacity: 0; transform: scaleY(0.9); }
  35% { opacity: 1; transform: scaleY(1.12); }
  100% { opacity: 0; transform: scaleY(1); }
`,B=r.div`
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
`,V=r.div`
  position: absolute;
  inset: 0;
  transform: translateY(100%);
  animation: ${L} 1.6s cubic-bezier(0.45, 0.05, 0.2, 1) 0.35s forwards;

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    animation: none;
  }
`,le=r.div`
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
  animation: ${R} 4.5s ease-in-out 1.95s infinite;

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

  ${({$swell:e})=>e&&c`
      &::after {
        animation: ${z} 2s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      animation: none;
    }
  }
`;function ue({$modal:e,$swell:t}){return(0,M.jsx)(B,{$modal:e,"aria-hidden":`true`,children:(0,M.jsx)(V,{children:(0,M.jsx)(le,{$swell:t})})})}var H=l`
  from {
    grid-template-rows: 0fr;
    opacity: 0;
  }
  to {
    grid-template-rows: 1fr;
    opacity: 1;
  }
`,de=r.div`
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
  animation: ${ce} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fe=r.div`
  box-sizing: border-box;
  width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 36px;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: ${({theme:e})=>k(e,`canvas`)};
  color: ${({theme:e})=>k(e,`titleFg`)};
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: ${({theme:e})=>e?.fonts?.system||`system-ui, sans-serif`};

  /* Personalization: center the stage so large screens don’t pin top-left. */
  ${({$anchorTop:e,$modal:t})=>e&&!t&&c`
      justify-content: center;
      align-items: center;
      padding: clamp(40px, 6vh, 72px) clamp(24px, 5vw, 80px);
      padding-top: max(40px, env(safe-area-inset-top));
      padding-bottom: max(40px, env(safe-area-inset-bottom));
    `}

  ${({$modal:e})=>e&&c`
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
      animation: ${P} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,U=r.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>k(e,`titleFg`)};
  padding: 0;
  flex-shrink: 0;
  width: 52px;
  height: 52px;

  svg {
    width: 52px;
    height: 52px;
    display: block;
  }
`,pe=r(u)`
  position: absolute !important;
  z-index: 3;
  top: ${({$modal:e})=>e?`12px`:`16px`};
  left: ${({$modal:e})=>e?`12px`:`24px`};
`,me=r.div`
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
  animation: ${({$welcome:e})=>e?`none`:N} 0.45s
    cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,he=r.div`
  position: relative;
  width: 100%;
  flex: ${({$modal:e})=>e?1:`none`};
  min-height: ${({$modal:e})=>e?`400px`:`auto`};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`,ge=r.div`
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
    animation: ${F} 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
  }

  @media (prefers-reduced-motion: reduce) {
    > :first-child {
      animation: none;
    }
  }
`,_e=r.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  width: 100%;
  text-align: center;
  overflow: hidden;
`,ve=r.h1`
  margin: 0;
  width: 100%;
  ${O.h1}
  color: ${({theme:e})=>k(e,`titleFg`)};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`,W=r.span`
  display: block;
  max-width: 100%;
  overflow-wrap: anywhere;
`,ye=r.span`
  display: inline-block;
  animation: ${F} 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${({$delay:e})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,be=r.p`
  margin: 0;
  ${O.md}
  color: ${({theme:e})=>k(e,`bodyFg`)};
  white-space: nowrap;
  max-width: none;
  overflow: hidden;
  max-height: ${({$hide:e})=>e?`0`:`4.5em`};
  opacity: ${({$hide:e})=>+!e};
  transform: translateY(${({$hide:e})=>e?`-6px`:`0`});
  animation: ${I} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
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
`,xe=r.div`
  flex-shrink: 0;
  animation: ${I} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Se=r.p`
  margin: 0;
  width: 100%;
  ${O.md}
  color: ${({theme:e})=>k(e,`bodyFg`)};
  text-align: center;
  text-wrap: balance;
  opacity: ${({$show:e})=>+!!e};
  max-height: ${({$show:e})=>e?`6em`:`0`};
  overflow: hidden;
  transform: translateY(${({$show:e})=>e?`0`:`6px`});
  ${({$show:e})=>e&&c`
      animation: ${F} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.68s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
    transform: none;
    max-height: ${({$show:e})=>e?`6em`:`0`};
  }
`,Ce=r.div`
  width: 100%;
  display: ${({$show:e})=>e?`flex`:`none`};
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  text-align: left;
  pointer-events: ${({$show:e})=>e?`auto`:`none`};
  animation: ${({$show:e})=>e?F:`none`} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.8s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
  }
`,we=r.p`
  margin: 0;
  width: 100%;
  ${O.md}
  color: ${({theme:e})=>k(e,`bodyFg`)};
`,Te=r.div`
  width: 100%;
  display: ${({$show:e})=>e?`flex`:`none`};
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: ${({$show:e})=>e?F:`none`} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.96s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ee=r.div`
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
  ${O.h1}
  color: ${({theme:e})=>k(e,`titleFg`)};
  text-wrap: balance;

  ${({$pair:e})=>e&&c`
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
  ${O.md}
  color: ${({theme:e})=>k(e,`bodyFg`)};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({$reserve:e})=>e?`hidden`:`visible`};
`;var De=r.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  /* Follows the ready header, so the button lands as the checks confirm. */
  ${({$reveal:e})=>e&&c`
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
    ${({$reveal:e})=>e&&c`
        grid-template-rows: 1fr;
        opacity: 1;
      `}
  }
`;r.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  box-sizing: border-box;
`;var Oe=r.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  text-align: left;
`,ke=r.div`
  display: grid;
  grid-template-columns: minmax(220px, 0.9fr) 1px minmax(0, 1.35fr);
  gap: 52px;
  align-items: center;
  width: 100%;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
`,Ae=r.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,je=r.p`
  margin: 0;
  ${O.md}
  color: ${({theme:e})=>k(e,`titleFg`)};
`,Me=r.h1`
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  ${O.h1}
  color: ${({theme:e})=>k(e,`titleFg`)};
  text-wrap: balance;
`,Ne=r.span`
  color: ${({theme:e})=>k(e,`retailAccent`)};
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 2px;
`,Pe=r.div`
  width: 1px;
  align-self: stretch;
  min-height: 160px;
  background: ${({theme:e})=>k(e,`border`)};

  @media (max-width: 900px) {
    width: 100%;
    height: 1px;
    min-height: 0;
  }
`,Fe=r.div`
  display: flex;
  align-items: center;
  gap: 32px;
  min-width: 0;

  @media (max-width: 720px) {
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
`,Ie=r.div`
  flex-shrink: 0;
  width: 209px;
  height: 180px;
  border-radius: 24px;
  overflow: hidden;
  background: ${({theme:e})=>k(e,`recessed`)};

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
`,Le=r.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  flex: 1;
`,Re=r.h2`
  margin: 0;
  ${O.xl}
  color: ${({theme:e})=>k(e,`titleFg`)};
`,ze=r.p`
  margin: 0;
  ${O.md}
  color: ${({theme:e})=>k(e,`bodyFg`)};
  text-wrap: balance;
`,Be=r.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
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
`;var G=r(_)`
  display: block;
`;function Ve({size:e=16,color:t=`foreground.primary`,label:n=`Loading`,decorative:r=!1}){return(0,M.jsx)(g,{size:`${e}px`,color:t,role:r?void 0:`status`,"aria-label":r?void 0:n,"aria-hidden":r?!0:void 0})}var K={snapshot:2400,identity:4200,industry:7400,about:6e3,knowledge:{start:7200,artifacts:[9e3,10400,11800],done:12600},agent:{start:13200,artifacts:[16200,17400],done:18e3},views:{start:18600,artifacts:[],done:22200},ticket:{start:22800,artifacts:[],done:25800},review:26400},q={...K,skills:{start:18600,artifacts:[19800,20600,21400],done:22e3},views:{start:22600,artifacts:[],done:26200},ticket:{start:26800,artifacts:[],done:29800},review:30400},He=e=>e?q:K,J=2**53-1,Y=l`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`,X=l`
  0%,
  92% { opacity: 0.85; }
  100% { opacity: 0; }
`;r.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({$modal:e,$hero:t})=>t?`0`:e?`16px`:`24px`};
  border: ${({theme:e,$hero:t})=>t?`none`:`1px solid ${k(e,`border`)}`};
  border-radius: 12px;
  background: ${({theme:e})=>k(e,`surface`)};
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
  background: ${({theme:e})=>k(e,`surface`)};
`,r.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: ${({theme:e})=>k(e,`surface`)};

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
    background: ${({theme:e})=>`linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${k(e,`success`)} 12%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({theme:e})=>`color-mix(in srgb, ${k(e,`success`)} 40%, transparent)`};
    filter: blur(0.4px);
    opacity: ${({$scanning:e})=>e?.85:0};
    transition: opacity 0.4s ease;
    ${({$scanning:e})=>e&&c`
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
`,r(C)`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 4;
  display: ${({$show:e})=>e?`inline-flex`:`none`};
  max-width: calc(100% - 24px);
  background-color: ${({theme:e})=>k(e,`titleFg`)};
  color: ${({theme:e})=>k(e,`onEmphasis`)};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.16);
  transition: none;
`;var Z=r.div`
  position: relative;

  > :not([data-bone]) {
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.45s ease;
  }
`;r(G)`
  position: absolute;
  left: 0;
  ${({$fill:e})=>e?c`
          inset: 0;
          height: auto;
          border-radius: inherit;
        `:c`
          top: 50%;
          transform: translateY(-50%);
        `}
`,r(Z)`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(10, 13, 14, 0.18);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(8px);
`;var Q=r.span`
  position: relative;
  width: ${({$size:e=48})=>`${e}px`};
  height: ${({$size:e=48})=>`${e}px`};
  border-radius: 12px;
  overflow: hidden;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background: ${({theme:e,$accent:t})=>t||k(e,`emphasis`)};
  color: ${({theme:e})=>k(e,`onEmphasis`)};
  ${O.lg}
  font-weight: 600;

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }
`,Ue=r.h2`
  margin: 16px 0 0;
  ${O.xxl}
  font-weight: 600;
  color: ${({theme:e})=>k(e,`titleFg`)};
`;r.p`
  margin: 4px 0 0;
  ${O.md}
  color: ${({theme:e})=>k(e,`labelFg`)};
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

  ${Ue} {
    margin-top: 10px;
  }
`;var We=l`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  30% { box-shadow: 0 12px 32px rgba(10, 13, 14, 0.1), 0 0 0 5px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 14px transparent; }
`,Ge=l`
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
`,Ke=l`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`,qe=l`
  0% { transform: scale(1); }
  40% { transform: scale(1.28); }
  100% { transform: scale(1); }
`,Je=l`
  0% { opacity: 0.7; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
`,Ye=l`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,Xe=r.div`
  --ack: ${({theme:e})=>k(e,`successBorder`)};
  --sheen: ${({theme:e})=>k(e,`successSoft`)};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  border-radius: ${({theme:e})=>e.borderRadii.xl};
  background: ${({theme:e})=>k(e,`surface`)};
  border: 1px solid ${({theme:e})=>k(e,`border`)};
  text-align: left;
  width: 100%;
  min-width: 0;
  ${({$standalone:e})=>e&&c`
      flex: 1 1 0;
      min-width: 0;
    `}
  ${({$complete:e})=>e&&c`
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
`;r.span`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  animation: ${Ke} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid ${({theme:e})=>k(e,`success`)};
    opacity: 0;
    animation: ${Je} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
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
  color: ${({theme:e})=>k(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({theme:e,$complete:t})=>k(e,t?`success`:`setup`)};
  }
`,r.span`
  display: contents;

  > * {
    animation: ${Ye} 0.35s ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`;var Ze=r.span`
  display: inline-flex;
  color: ${({theme:e})=>k(e,`success`)};
  animation: ${Ke} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  ${({$confirmDelay:e})=>e!==void 0&&c`
      animation: ${qe} 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${e}ms both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;r.h3`
  margin: 0;
  flex: 1;
  ${O.md}
  font-weight: 600;
  color: ${({theme:e})=>k(e,`titleFg`)};
`,r.span`
  ${O.sm}
  color: ${({theme:e})=>k(e,`labelFg`)};
  font-variant-numeric: tabular-nums;
`;var Qe=r.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  width: 100%;
`,$e=r.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 14px;
  align-items: start;
  padding: 16px 0;
  background: transparent;
  border-bottom: 1px solid ${({theme:e})=>k(e,`borderSubtle`)};

  &:last-child {
    border-bottom: none;
  }
`,et=r.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,tt=r.span`
  ${O.md}
  color: ${({theme:e,$state:t})=>t===`pending`?k(e,`mutedFg`):k(e,`titleFg`)};
  overflow-wrap: anywhere;
`,nt=l`
  0% { background-position: 180% center; }
  100% { background-position: -180% center; }
`,rt=r.span`
  ${O.md}
  display: inline;
  overflow-wrap: anywhere;
  /* Soft sweep: base setup purple with a slight lift, not a bright flash. */
  background-image: linear-gradient(
    90deg,
    ${({theme:e})=>k(e,`setup`)} 0%,
    ${({theme:e})=>k(e,`setup`)} 42%,
    ${({theme:e})=>`color-mix(in srgb, ${k(e,`setup`)} 72%, white)`} 50%,
    ${({theme:e})=>k(e,`setup`)} 58%,
    ${({theme:e})=>k(e,`setup`)} 100%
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
    color: ${({theme:e})=>k(e,`setup`)};
    -webkit-text-fill-color: ${({theme:e})=>k(e,`setup`)};
  }
`,it=r.a`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: ${({theme:e})=>k(e,`link`)};
  }
`;r.span`
  ${O.sm}
  color: ${({theme:e})=>k(e,`labelFg`)};
  /* Holds its line while loading so the row doesn't grow when it finishes. */
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};
  ${({$hidden:e})=>!e&&c`
      animation: ${I} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;var at=r.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>k(e,`success`)};

  svg {
    width: 20px;
    height: 20px;
  }
`,ot=r.span`
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({theme:e})=>k(e,`border`)};
`;r.ul`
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
  ${({$block:e})=>e&&c`
      width: 100%;
    `}
  border: 1px solid ${({theme:e,$pending:t})=>t?`transparent`:k(e,`border`)};
  background: ${({theme:e,$pending:t})=>t?`transparent`:k(e,`surface`)};
  ${O.sm}
  color: ${({theme:e})=>k(e,`titleFg`)};
  animation: ${({$pending:e})=>e?`none`:I} 0.4s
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
`,r(G)`
  position: absolute;
  inset: 0;
  height: auto;
  border-radius: inherit;
`,r.span`
  color: ${({theme:e})=>k(e,`labelFg`)};
`;function st(e,t=!1){let n=e.host||`your website`,r=t?[{id:`skills`,waiting:`Creating starter retail skills`,loading:`Creating starter retail skills`,done:`Retail skills ready for common requests`,linkHost:!1,artifacts:[]}]:[];return[{id:`knowledge`,waiting:`Adding ${n} as a knowledge source`,loading:`Adding ${n} as a knowledge source`,done:`Added ${n} as a knowledge source`,linkHost:!0,artifacts:[]},{id:`agent`,waiting:`Building an AI agent that knows your business`,loading:`Building an AI agent that knows your business`,done:`Built an AI agent that knows your business`,linkHost:!1,artifacts:[]},...r,{id:`views`,waiting:`Giving you relevant views and custom fields`,loading:`Giving you relevant views and custom fields`,done:`Gave you relevant views and custom fields`,linkHost:!1,artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket`,loading:`Creating a sample ticket`,done:`Created a sample ticket`,linkHost:!1,artifacts:[]}]}function ct(e,t,n,r=K){let i=r[e];if(n>=i.done)return{state:`done`,revealed:t};if(n<i.start)return{state:`pending`,revealed:0};let a=i.artifacts.filter(e=>n>=e).length;return{state:`loading`,revealed:Math.min(a,t)}}function lt(e,t){return t===`done`?e.done:t===`loading`?e.loading:e.waiting}function ut({host:e}){return(0,M.jsxs)(M.Fragment,{children:[`Added`,` `,(0,M.jsx)(it,{href:`https://${e}`,target:`_blank`,rel:`noreferrer`,children:e}),` `,`as a knowledge source`]})}var dt=r.div`
  margin-top: 0;
  width: fit-content;
  max-width: 100%;
`;function ft({profile:e,t=J,standalone:n=!1,complete:r=!1,retail:i=!1,onContinue:a}){let o=He(i),s=e.host||`your website`,c=st(e,i).map(e=>({...e,...ct(e.id,e.artifacts.length,t,o)}));return(0,M.jsxs)(Xe,{$standalone:n,$complete:r,children:[(0,M.jsx)(Qe,{children:c.map((e,t)=>{let{state:n}=e,i=lt(e,n);return(0,M.jsxs)($e,{$state:n,children:[(0,M.jsx)(at,{children:n===`done`?(0,M.jsx)(Ze,{$confirmDelay:r?180+t*110:void 0,children:(0,M.jsx)(A,{"aria-label":`Done`})},r?`confirmed`:`done`):n===`loading`?(0,M.jsx)(Ve,{size:16,color:`foreground.subtle`,label:e.loading}):(0,M.jsx)(ot,{"aria-hidden":`true`})}),(0,M.jsx)(et,{children:n===`loading`?(0,M.jsx)(rt,{role:`status`,"aria-label":i,children:i}):(0,M.jsx)(tt,{$state:n,children:n===`done`&&e.linkHost?(0,M.jsx)(ut,{host:s}):i})})]},e.id)})}),r&&a?(0,M.jsx)(dt,{children:(0,M.jsx)(De,{$reveal:!0,children:(0,M.jsx)(y,{isPrimary:!0,onClick:a,children:`Test your AI agent`})})}):null]})}var pt=r.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 36px;
  text-align: left;
`,mt=r.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,ht=r.h1`
  margin: 0;
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 8px;
  ${O.display}
  color: ${({theme:e})=>k(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin-top: 6px;
    color: ${({theme:e})=>k(e,`setup`)};
  }

  span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`,gt=r.p`
  margin: 0;
  ${O.md}
  color: ${({theme:e})=>k(e,`bodyFg`)};
`,_t=r.div`
  display: grid;
  grid-template-columns: minmax(0, 659fr) minmax(260px, 333fr);
  gap: 48px;
  align-items: start;
  width: 100%;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`,vt=r.aside`
  display: flex;
  flex-direction: column;
  gap: 28px;
  min-width: 0;
  width: 100%;
`,yt=r.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,bt=r.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`,xt=r.p`
  margin: 0;
  ${O.lg}
  color: ${({theme:e})=>k(e,`titleFg`)};
`,St=r.p`
  margin: 0;
  ${O.md}
  color: ${({theme:e})=>k(e,`bodyFg`)};
`,Ct=r.div`
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: ${({theme:e})=>k(e,`recessed`)};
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
`;function wt({profile:e,logoSrc:t,brandTheme:n,crawlSrc:r,t:i}){let a=i>=K.identity,o=i>=K.snapshot,s=e.host||``;return(0,M.jsxs)(vt,{children:[(0,M.jsxs)(yt,{children:[(0,M.jsx)(Q,{$accent:n?.accent,$logoScale:n?.logoScale??1,"aria-hidden":`true`,children:a&&t?(0,M.jsx)(`img`,{src:t,alt:``}):a?e.logoInitial:(0,M.jsx)(G,{style:{position:`absolute`,inset:0,height:`auto`,borderRadius:12}})}),(0,M.jsx)(bt,{children:a?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(xt,{children:e.brand}),s?(0,M.jsx)(St,{children:s}):null]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(G,{style:{height:18,width:140,marginBottom:6}}),(0,M.jsx)(G,{style:{height:14,width:110}})]})})]}),(0,M.jsx)(Ct,{children:o&&r?(0,M.jsx)(`img`,{src:r,alt:`${s||`Website`} homepage`}):(0,M.jsx)(G,{style:{width:`100%`,height:`100%`,borderRadius:0}})})]})}function $(e){return String(e).trim().replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]}function Tt({firstName:e,id:t}){let n=[`Welcome`,`to`,`your`],r=e?[`trial,`,e]:[`trial`],i=420,a=e=>e.map((t,n)=>{let r=i;return i+=70,(0,M.jsxs)(ye,{$delay:r,children:[t,n<e.length-1?`\xA0`:``]},`${t}-${n}`)});return(0,M.jsxs)(ve,{id:t,children:[(0,M.jsx)(W,{children:a(n)}),(0,M.jsx)(W,{children:a(r)})]})}function Et({onComplete:e,presentation:t=`fullscreen`,flow:n=`default`,suggestedWebsiteUrl:r}){let i=n===`retail`,a=typeof window<`u`?re(window.location.search)?.onboarding:null,o=!!a,s=r===void 0?i?ne:se:r,c=t===`modal`,l=!!(s&&$(s)),[u,f]=(0,j.useState)(a?.step||`welcome`),[ee,p]=(0,j.useState)(o?!!a?.showSubline:!1),[m,_]=(0,j.useState)(!o||!!a?.showWebsite),[v,S]=(0,j.useState)(l?$(s):se),[C,E]=(0,j.useState)(o&&i&&a?.step===`review`?!0:null),[ie,D]=(0,j.useState)(typeof a?.buildMs==`number`?a.buildMs:0),[O,k]=(0,j.useState)(!1),A=(0,j.useRef)(0),[ae,N]=(0,j.useState)(!0),ce=(0,j.useRef)(o||!!a?.showWebsite),P=(0,j.useMemo)(()=>{let e=$(v);if(e){let t=w(e);return i?{...t,isRetail:!0,industry:`Retail`}:t}return{...w(`example.com`),brand:``,userName:`there`,host:``,isRetail:i}},[v,i]),[F,I]=(0,j.useState)(P.description),L=P.userName===`there`?null:P.userName,R=!!C,z=He(R),B=P.brandTheme,V=B?.useAssets?B.cover:null,le=B?.useAssets?B.logo:null;(0,j.useEffect)(()=>{o||u===`welcome`&&(ce.current=!0,p(!1),_(!0))},[u,o]),(0,j.useEffect)(()=>{if(o||O||u!==`generating`)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){D(J);let e=window.setTimeout(()=>f(`review`),600);return()=>window.clearTimeout(e)}let e=performance.now()-A.current;D(A.current);let t=window.setInterval(()=>{let n=performance.now()-e;D(n),n>=z.review&&(window.clearInterval(t),f(`review`))},100);return()=>window.clearInterval(t)},[u,o,O,z]);let H=(e=0)=>{A.current=e,k(!1),D(e),N(e===0),f(`generating`)},ve=()=>{u===`review`?(k(!0),D(J),f(`generating`)):(u===`generating`||u===`industry-confirm`)&&(k(!1),D(0),E(null),f(`welcome`))},W=()=>{let e=$(v);e&&(S(e),I(w(e).description),E(null),P.isRetail?(D(0),N(!0),f(`industry-confirm`)):H())},ye=()=>{E(!0),H()},De=()=>{E(!1),H()},G=()=>{e?.({...P,description:F,retailAccepted:C,flow:C?`retail`:`default`})},Ve=()=>{e?.({...P,description:F,retailAccepted:null,flow:i?`retail`:`default`,skippedSetup:!0})},K=u===`welcome`,q=u===`industry-confirm`,Y=u===`generating`||u===`review`,X=u===`review`?J:ie,Z=`v12-nl-site`,Q=(0,M.jsxs)(fe,{$modal:c,$anchorTop:Y&&!c,role:c?`dialog`:void 0,"aria-modal":c?!0:void 0,"aria-labelledby":c?`v12-nl-onboarding-title`:void 0,children:[(0,M.jsx)(ue,{$modal:c,$swell:u===`review`}),u===`welcome`?null:(0,M.jsx)(pe,{$modal:c,onClick:ve,"aria-label":`Back`,size:`small`,children:(0,M.jsx)(d,{})}),!K&&!Y&&!q?(0,M.jsx)(U,{$modal:c,children:(0,M.jsx)(x,{role:`img`,"aria-label":`Zendesk`})}):null,(0,M.jsxs)(me,{$welcome:K,$modal:c,$personalize:!c&&Y,$wide:q,children:[u===`welcome`&&(0,M.jsx)(he,{$modal:c,children:(0,M.jsxs)(ge,{$modal:c,children:[(0,M.jsx)(U,{$modal:c,children:(0,M.jsx)(x,{role:`img`,"aria-label":`Zendesk`})}),(0,M.jsxs)(_e,{children:[(0,M.jsx)(Tt,{id:`v12-nl-onboarding-title`,firstName:L}),m?(0,M.jsx)(Se,{$show:!0,children:`Just add your website and we’ll customize your Trial with an Agent, knowledge, and tickets that are personal to your business.`}):null,ee&&!m?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(be,{children:l&&P.brand?`We\u2019ll customize your trial for ${P.brand}.`:`We’ll customize your trial with an agent and knowledge.`}),(0,M.jsx)(xe,{"aria-hidden":`true`,children:(0,M.jsx)(g,{size:`22px`})})]}):null]}),(0,M.jsxs)(Ce,{$show:m,children:[(0,M.jsxs)(b,{children:[(0,M.jsx)(b.Label,{htmlFor:Z,children:`Your website`}),(0,M.jsx)(h,{id:Z,value:v,onChange:e=>S(e.target.value),placeholder:`swiftfinance.io`,autoFocus:m,onKeyDown:e=>{e.key===`Enter`&&$(v)&&W()}})]}),l?(0,M.jsx)(we,{children:`This site came from your account details, but you can edit if needed.`}):null]}),(0,M.jsxs)(Te,{$show:m,children:[(0,M.jsx)(y,{isPrimary:!0,isStretched:!0,disabled:!$(v),onClick:W,children:`Continue`}),(0,M.jsx)(Ee,{children:(0,M.jsx)(y,{isBasic:!0,onClick:Ve,children:`I don’t have a website`})})]})]})}),u===`industry-confirm`&&(0,M.jsxs)(Oe,{children:[(0,M.jsx)(U,{children:(0,M.jsx)(x,{role:`img`,"aria-label":`Zendesk`})}),(0,M.jsxs)(ke,{children:[(0,M.jsxs)(Ae,{children:[(0,M.jsx)(je,{children:`Based on your website`}),(0,M.jsxs)(Me,{id:`v12-nl-onboarding-title`,children:[(0,M.jsx)(`span`,{children:`Your business`}),(0,M.jsxs)(`span`,{children:[`is in `,(0,M.jsx)(Ne,{children:`retail`}),`.`]})]})]}),(0,M.jsx)(Pe,{"aria-hidden":`true`}),(0,M.jsxs)(Fe,{children:[(0,M.jsx)(Ie,{children:(0,M.jsx)(`img`,{src:T,alt:``,width:209,height:180})}),(0,M.jsxs)(Le,{children:[(0,M.jsx)(Re,{children:`Does that sound right?`}),(0,M.jsx)(ze,{children:`If so, Zendesk can automate returns, order tracking, and other common requests.`}),(0,M.jsxs)(Be,{children:[(0,M.jsx)(y,{isPrimary:!0,onClick:ye,children:`Yes, set up for retail`}),(0,M.jsx)(y,{isBasic:!0,onClick:De,children:`No, skip retail setup`})]})]})]})]})]}),(u===`generating`||u===`review`)&&(0,M.jsxs)(pt,{children:[(0,M.jsx)(U,{children:(0,M.jsx)(x,{role:`img`,"aria-label":`Zendesk`})}),(0,M.jsxs)(mt,{children:[(0,M.jsxs)(ht,{id:`v12-nl-onboarding-title`,children:[(0,M.jsx)(te,{"aria-hidden":`true`}),(0,M.jsx)(`span`,{children:u===`review`?P.brand?`Your trial is ready for ${P.brand}`:`Your trial is ready`:`Customizing your trial`})]}),(0,M.jsx)(gt,{children:u===`review`?C?`We’ll use it next for retail skills, knowledge, and your AI agent.`:`See how Zendesk delivers faster resolutions and better outcomes.`:`This takes about a minute. Everything comes from your website.`})]}),(0,M.jsxs)(_t,{children:[(0,M.jsx)(ft,{profile:P,t:X,standalone:!0,complete:u===`review`,retail:R,onContinue:u===`review`?G:void 0}),(0,M.jsx)(wt,{profile:P,logoSrc:le,brandTheme:B,crawlSrc:V,t:X})]})]})]},u===`generating`||u===`review`?`build`:u)]});return c?(0,oe.createPortal)((0,M.jsx)(de,{children:Q}),document.body):Q}var Dt=a`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({theme:e})=>k(e,`canvas`)};
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`,Ot=r.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>k(e,`canvas`)};
`,kt=r.header`
  flex-shrink: 0;
`,At=r.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,jt=r.nav`
  display: flex;
  flex-shrink: 0;
`,Mt=r.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({theme:e})=>k(e,`canvas`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  /* Shared V7 launchpad shell defaults to white; keep the page fill as bg-subtle. */
  & > article {
    background: ${({theme:e})=>k(e,`canvas`)};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,Nt=[];function Pt({flow:e=`default`}){let t=typeof window<`u`?re(window.location.search):null,n=t?.stage===`launchpad`,[r,i]=(0,j.useState)(n?`launchpad`:`onboarding`),[a,o]=(0,j.useState)(()=>n?w(e===`retail`?ne:`swiftfinance.io`):null),[s,c]=(0,j.useState)(!!t?.launchpad?.showAgentDock),[l,u]=(0,j.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[d,h]=(0,j.useState)(0),[g,te]=(0,j.useState)(`admin-center`),[_,y]=(0,j.useState)(!1),[b,x]=(0,j.useState)(!0),[C,T]=(0,j.useState)(!1),O=e=>{o(e),i(`launchpad`),u(!0),T(!0),c(!0)},k=()=>{c(!1),T(!1)},A=()=>c(!0);return r===`onboarding`?(0,M.jsxs)(S,{children:[(0,M.jsx)(Dt,{}),(0,M.jsx)(Et,{flow:e,onComplete:O})]}):(0,M.jsxs)(S,{children:[(0,M.jsx)(Dt,{}),(0,M.jsxs)(Ot,{children:[(0,M.jsx)(kt,{children:(0,M.jsx)(p,{currentProduct:g,onProductChange:e=>{te(e),h(0),y(!1)}})}),(0,M.jsxs)(At,{children:[(0,M.jsxs)(jt,{"aria-label":`Admin Center`,children:[(0,M.jsx)(f,{currentProduct:g,activeNavItem:d,setActiveNavItem:h,isSubnavExpanded:_,setIsSubnavExpanded:y}),g===`knowledge`&&_&&(0,M.jsx)(m,{}),g===`ai-agents`&&_&&(0,M.jsx)(ee,{})]}),(0,M.jsx)(Mt,{id:`launchpad-main`,tabIndex:-1,children:(0,M.jsx)(v,{topSectionReady:!0,hideCopilot:!0,profile:a,initialDone:Nt,agentViewLabel:`View AI agent`,onViewAgent:A,welcomeActive:s,essentialsHeading:a?.brand?`See what your trial can do for ${a.brand}.`:`See what your trial can do.`})}),b?(0,M.jsx)(ie,{onClose:()=>x(!1)}):null]}),l&&a?(0,M.jsx)(D,{hidden:s,onClick:A,clearCopilot:b}):null,s&&a?(0,M.jsx)(E,{profile:a,entrance:C,onClose:k,onDone:k}):null]})]})}(0,ae.createRoot)(document.getElementById(`root`)).render((0,M.jsxs)(j.StrictMode,{children:[(0,M.jsx)(Pt,{}),(0,M.jsx)(s,{})]}));