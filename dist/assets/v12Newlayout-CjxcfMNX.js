import{C as e,D as t,E as n,S as r,a as i,b as a,k as o,x as s}from"./StyledButton-BWdti6YB.js";import{a as c,t as l}from"./PrototypeToolsGate-D67Xtsp9.js";import{a as u,i as d,r as f,t as p}from"./chevron-horizontal-fill-E9m-raVF.js";import{et as ee,nt as m,rt as h,tt as g}from"./LaunchpadMainContent-ClyGOf4U.js";import{a as _,i as v,n as y,o as b,t as te}from"./sparkle-fill-DIUHkly3.js";import{r as x}from"./V7PostTrialLaunchpad-BlKK8iBT.js";/* empty css             */import{c as S}from"./joes-coffee-logo-CFtw8vs0.js";import{t as C}from"./ThemeProvider-Btqi_btR.js";import{i as w}from"./forge-athletics-website-5K0b23A_.js";import"./circle-check-fill-DUwtRrg5.js";import{t as T}from"./check-sm-stroke-D7Qp5oAO.js";import{a as E,n as D,r as ne,t as O}from"./flora-C4Fb16p4.js";import{a as re,n as k,r as A,t as ie}from"./AgentFloater-BC7BC4OA.js";var j=c(),M=o(t(),1),ae=o(n(),1),N=i(),oe=`swiftfinance.io`,se=a`
  from { opacity: 0; transform: translateY(12px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,P=a`
  from { opacity: 0; }
  to { opacity: 1; }
`,F=a`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,I=a`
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
`,L=a`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,R=a`
  from {
    grid-template-rows: 0fr;
    opacity: 0;
  }
  to {
    grid-template-rows: 1fr;
    opacity: 1;
  }
`,ce=e.div`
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
  animation: ${P} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,le=e.div`
  box-sizing: border-box;
  width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 36px;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: ${({theme:e})=>O(e,`canvas`)};
  color: ${({theme:e})=>O(e,`titleFg`)};
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: ${({theme:e})=>e?.fonts?.system||`system-ui, sans-serif`};

  /* Personalization: center the stage so large screens don’t pin top-left. */
  ${({$anchorTop:e,$modal:t})=>e&&!t&&r`
      justify-content: center;
      align-items: center;
      padding: clamp(40px, 6vh, 72px) clamp(24px, 5vw, 80px);
      padding-top: max(40px, env(safe-area-inset-top));
      padding-bottom: max(40px, env(safe-area-inset-bottom));
    `}

  ${({$modal:e})=>e&&r`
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
`,z=e.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>O(e,`titleFg`)};
  padding: 0;
  flex-shrink: 0;
  width: 52px;
  height: 52px;

  svg {
    width: 52px;
    height: 52px;
    display: block;
  }
`,ue=e(d)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 5;
  margin: 0;

  &&,
  && > div,
  && > div > div {
    height: 8px;
    border-radius: 0;
  }

  && {
    background-color: ${({theme:e})=>O(e,`successSoft`)};
  }

  && > div {
    background-color: transparent;
    background-image: linear-gradient(
      90deg,
      ${({theme:e})=>O(e,`matcha`)} 0%,
      ${({theme:e})=>O(e,`successEmphasis`)} 100%
    );
    background-size: 100vw 8px;
    background-repeat: no-repeat;
    background-position: left center;
    transition: width 0.6s ease-out;
  }

  @media (prefers-reduced-motion: reduce) {
    && > div > div {
      transition: none;
    }
  }
`,de=e(u)`
  position: absolute !important;
  z-index: 3;
  top: ${({$modal:e})=>e?`12px`:`16px`};
  left: ${({$modal:e})=>e?`12px`:`24px`};
`,fe=e.div`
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
  animation: ${({$welcome:e})=>e?`none`:se} 0.45s
    cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,pe=e.div`
  position: relative;
  width: 100%;
  flex: ${({$modal:e})=>e?1:`none`};
  min-height: ${({$modal:e})=>e?`400px`:`auto`};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`,me=e.div`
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
`,he=e.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  width: 100%;
  text-align: center;
  overflow: hidden;
`,B=e.h1`
  margin: 0;
  width: 100%;
  ${D.h1}
  color: ${({theme:e})=>O(e,`titleFg`)};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`,V=e.span`
  display: block;
  max-width: 100%;
  overflow-wrap: anywhere;
`,H=e.span`
  display: inline-block;
  animation: ${I} 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${({$delay:e})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ge=e.p`
  margin: 0;
  ${D.md}
  color: ${({theme:e})=>O(e,`bodyFg`)};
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
`,_e=e.div`
  flex-shrink: 0;
  animation: ${L} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ve=e.p`
  margin: 0;
  width: 100%;
  ${D.md}
  color: ${({theme:e})=>O(e,`bodyFg`)};
  text-align: center;
  text-wrap: balance;
  opacity: ${({$show:e})=>+!!e};
  max-height: ${({$show:e})=>e?`6em`:`0`};
  overflow: hidden;
  transform: translateY(${({$show:e})=>e?`0`:`6px`});
  ${({$show:e})=>e&&r`
      animation: ${I} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.68s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
    transform: none;
    max-height: ${({$show:e})=>e?`6em`:`0`};
  }
`,ye=e.div`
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
`,be=e.p`
  margin: 0;
  width: 100%;
  ${D.md}
  color: ${({theme:e})=>O(e,`bodyFg`)};
`,xe=e.div`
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
`,Se=e.div`
  display: flex;
  justify-content: center;
`;e.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: ${({$modal:e})=>e?`0`:`0 16px`};
  text-align: center;
`,e.h1`
  margin: 0;
  ${D.h1}
  color: ${({theme:e})=>O(e,`titleFg`)};
  text-wrap: balance;

  ${({$pair:e})=>e&&r`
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
`,e.p`
  margin: 8px auto 0;
  max-width: 100%;
  ${D.md}
  color: ${({theme:e})=>O(e,`bodyFg`)};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({$reserve:e})=>e?`hidden`:`visible`};
`;var Ce=e.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  /* Follows the ready header, so the button lands as the checks confirm. */
  ${({$reveal:e})=>e&&r`
      display: grid;
      overflow: hidden;
      animation: ${R} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;

      > * {
        min-height: 0;
        overflow: hidden;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    ${({$reveal:e})=>e&&r`
        grid-template-rows: 1fr;
        opacity: 1;
      `}
  }
`;e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  box-sizing: border-box;
`;var we=e.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  text-align: left;
`,Te=e.div`
  display: grid;
  grid-template-columns: minmax(220px, 0.9fr) 1px minmax(0, 1.35fr);
  gap: 52px;
  align-items: center;
  width: 100%;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
`,Ee=e.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,De=e.p`
  margin: 0;
  ${D.md}
  color: ${({theme:e})=>O(e,`titleFg`)};
`,Oe=e.h1`
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  ${D.h1}
  color: ${({theme:e})=>O(e,`titleFg`)};
  text-wrap: balance;
`,ke=e.span`
  color: ${({theme:e})=>O(e,`retailAccent`)};
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 2px;
`,Ae=e.div`
  width: 1px;
  align-self: stretch;
  min-height: 160px;
  background: ${({theme:e})=>O(e,`border`)};

  @media (max-width: 900px) {
    width: 100%;
    height: 1px;
    min-height: 0;
  }
`,je=e.div`
  display: flex;
  align-items: center;
  gap: 32px;
  min-width: 0;

  @media (max-width: 720px) {
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
`,Me=e.div`
  flex-shrink: 0;
  width: 209px;
  height: 180px;
  border-radius: 24px;
  overflow: hidden;
  background: ${({theme:e})=>O(e,`recessed`)};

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
`,Ne=e.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  flex: 1;
`,Pe=e.h2`
  margin: 0;
  ${D.xl}
  color: ${({theme:e})=>O(e,`titleFg`)};
`,Fe=e.p`
  margin: 0;
  ${D.md}
  color: ${({theme:e})=>O(e,`bodyFg`)};
  text-wrap: balance;
`,Ie=e.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
`;e.div`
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
`;var U=e(f)`
  display: block;
`;function Le({size:e=16,color:t=`foreground.primary`,label:n=`Loading`,decorative:r=!1}){return(0,N.jsx)(v,{size:`${e}px`,color:t,role:r?void 0:`status`,"aria-label":r?void 0:n,"aria-hidden":r?!0:void 0})}var W={snapshot:2400,identity:4200,industry:7400,about:6e3,knowledge:{start:7200,artifacts:[9e3,10400,11800],done:12600},agent:{start:13200,artifacts:[16200,17400],done:18e3},views:{start:18600,artifacts:[],done:22200},ticket:{start:22800,artifacts:[],done:25800},review:26400},Re={...W,skills:{start:18600,artifacts:[19800,20600,21400],done:22e3},views:{start:22600,artifacts:[],done:26200},ticket:{start:26800,artifacts:[],done:29800},review:30400},ze=e=>e?Re:W,G=2**53-1;function Be(e){return e===`review`?1:e===`generating`||e===`industry-confirm`?2/3:1/3}var Ve=a`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`,He=a`
  0%,
  92% { opacity: 0.85; }
  100% { opacity: 0; }
`;e.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({$modal:e,$hero:t})=>t?`0`:e?`16px`:`24px`};
  border: ${({theme:e,$hero:t})=>t?`none`:`1px solid ${O(e,`border`)}`};
  border-radius: 12px;
  background: ${({theme:e})=>O(e,`surface`)};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  text-align: left;
  margin-top: ${({$flush:e})=>e?`0`:`24px`};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: ${({$hero:e})=>e?`396px`:`0`};
`,e.div`
  position: absolute;
  inset: 0;
  background: ${({theme:e})=>O(e,`surface`)};
`,e.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: ${({theme:e})=>O(e,`surface`)};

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
    background: ${({theme:e})=>`linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${O(e,`success`)} 12%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({theme:e})=>`color-mix(in srgb, ${O(e,`success`)} 40%, transparent)`};
    filter: blur(0.4px);
    opacity: ${({$scanning:e})=>e?.85:0};
    transition: opacity 0.4s ease;
    ${({$scanning:e})=>e&&r`
        /* Two slower passes, then the band stays hidden. */
        animation:
          ${Ve} 2.1s ease-in-out 2 forwards,
          ${He} 4.2s linear forwards;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      display: none;
    }
  }
`,e(w)`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 4;
  display: ${({$show:e})=>e?`inline-flex`:`none`};
  max-width: calc(100% - 24px);
  background-color: ${({theme:e})=>O(e,`titleFg`)};
  color: ${({theme:e})=>O(e,`onEmphasis`)};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.16);
  transition: none;
`;var Ue=e.div`
  position: relative;

  > :not([data-bone]) {
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.45s ease;
  }
`;e(U)`
  position: absolute;
  left: 0;
  ${({$fill:e})=>e?r`
          inset: 0;
          height: auto;
          border-radius: inherit;
        `:r`
          top: 50%;
          transform: translateY(-50%);
        `}
`,e(Ue)`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(10, 13, 14, 0.18);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(8px);
`;var K=e.span`
  position: relative;
  width: ${({$size:e=48})=>`${e}px`};
  height: ${({$size:e=48})=>`${e}px`};
  border-radius: 12px;
  overflow: hidden;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background: ${({theme:e,$accent:t})=>t||O(e,`emphasis`)};
  color: ${({theme:e})=>O(e,`onEmphasis`)};
  ${D.lg}
  font-weight: 600;

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }
`,q=e.h2`
  margin: 16px 0 0;
  ${D.xxl}
  font-weight: 600;
  color: ${({theme:e})=>O(e,`titleFg`)};
`;e.p`
  margin: 4px 0 0;
  ${D.md}
  color: ${({theme:e})=>O(e,`labelFg`)};
`,e.div`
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

  ${q} {
    margin-top: 10px;
  }
`;var J=a`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  30% { box-shadow: 0 12px 32px rgba(10, 13, 14, 0.1), 0 0 0 5px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 14px transparent; }
`,Y=a`
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
`,X=a`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`,We=a`
  0% { transform: scale(1); }
  40% { transform: scale(1.28); }
  100% { transform: scale(1); }
`,Z=a`
  0% { opacity: 0.7; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
`,Q=a`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,Ge=e.div`
  --ack: ${({theme:e})=>O(e,`successBorder`)};
  --sheen: ${({theme:e})=>O(e,`successSoft`)};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  border-radius: ${({theme:e})=>e.borderRadii.xl};
  background: ${({theme:e})=>O(e,`surface`)};
  border: 1px solid ${({theme:e})=>O(e,`border`)};
  text-align: left;
  width: 100%;
  min-width: 0;
  ${({$standalone:e})=>e&&r`
      flex: 1 1 0;
      min-width: 0;
    `}
  ${({$complete:e})=>e&&r`
      animation: ${J} 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;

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
        animation: ${Y} 1.1s cubic-bezier(0.45, 0, 0.2, 1) 0.45s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`;e.span`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  animation: ${X} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid ${({theme:e})=>O(e,`success`)};
    opacity: 0;
    animation: ${Z} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`,e.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: ${({theme:e})=>O(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({theme:e,$complete:t})=>O(e,t?`success`:`setup`)};
  }
`,e.span`
  display: contents;

  > * {
    animation: ${Q} 0.35s ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`;var Ke=e.span`
  display: inline-flex;
  color: ${({theme:e})=>O(e,`success`)};
  animation: ${X} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  ${({$confirmDelay:e})=>e!==void 0&&r`
      animation: ${We} 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${e}ms both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;e.h3`
  margin: 0;
  flex: 1;
  ${D.md}
  font-weight: 600;
  color: ${({theme:e})=>O(e,`titleFg`)};
`,e.span`
  ${D.sm}
  color: ${({theme:e})=>O(e,`labelFg`)};
  font-variant-numeric: tabular-nums;
`;var qe=e.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  width: 100%;
`,Je=e.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 14px;
  align-items: start;
  padding: 16px 0;
  background: transparent;
  border-bottom: 1px solid ${({theme:e})=>O(e,`borderSubtle`)};

  &:last-child {
    border-bottom: none;
  }
`,Ye=e.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,Xe=e.span`
  ${D.md}
  color: ${({theme:e,$state:t})=>t===`pending`?O(e,`mutedFg`):O(e,`titleFg`)};
  overflow-wrap: anywhere;
`,Ze=a`
  0% { background-position: 180% center; }
  100% { background-position: -180% center; }
`,Qe=e.span`
  ${D.md}
  display: inline;
  overflow-wrap: anywhere;
  /* Soft sweep: base setup purple with a slight lift, not a bright flash. */
  background-image: linear-gradient(
    90deg,
    ${({theme:e})=>O(e,`setup`)} 0%,
    ${({theme:e})=>O(e,`setup`)} 42%,
    ${({theme:e})=>`color-mix(in srgb, ${O(e,`setup`)} 72%, white)`} 50%,
    ${({theme:e})=>O(e,`setup`)} 58%,
    ${({theme:e})=>O(e,`setup`)} 100%
  );
  background-size: 280% auto;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: ${Ze} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background-image: none;
    color: ${({theme:e})=>O(e,`setup`)};
    -webkit-text-fill-color: ${({theme:e})=>O(e,`setup`)};
  }
`,$e=e.a`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: ${({theme:e})=>O(e,`link`)};
  }
`;e.span`
  ${D.sm}
  color: ${({theme:e})=>O(e,`labelFg`)};
  /* Holds its line while loading so the row doesn't grow when it finishes. */
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};
  ${({$hidden:e})=>!e&&r`
      animation: ${L} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;var et=e.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>O(e,`success`)};

  svg {
    width: 20px;
    height: 20px;
  }
`,tt=e.span`
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({theme:e})=>O(e,`border`)};
`;e.ul`
  display: grid;
  grid-template-columns: ${({$columns:e})=>e>1?`repeat(${e}, minmax(0, 1fr))`:`minmax(0, 1fr)`};
  justify-items: start;
  gap: ${({theme:e})=>e.space.xs};
  margin: ${({theme:e})=>e.space.sm} 0 0;
  padding: 0;
  list-style: none;
`,e.li`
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
  ${({$block:e})=>e&&r`
      width: 100%;
    `}
  border: 1px solid ${({theme:e,$pending:t})=>t?`transparent`:O(e,`border`)};
  background: ${({theme:e,$pending:t})=>t?`transparent`:O(e,`surface`)};
  ${D.sm}
  color: ${({theme:e})=>O(e,`titleFg`)};
  animation: ${({$pending:e})=>e?`none`:L} 0.4s
    cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: ${({$delay:e=0})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,e.span`
  display: flex;
  flex-direction: ${({$block:e})=>e?`column`:`row`};
  gap: ${({$block:e})=>e?`2px`:`0`};
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};

  strong {
    font-weight: 600;
  }
`,e(U)`
  position: absolute;
  inset: 0;
  height: auto;
  border-radius: inherit;
`,e.span`
  color: ${({theme:e})=>O(e,`labelFg`)};
`;function nt(e,t=!1){let n=e.host||`your website`,r=t?[{id:`skills`,waiting:`Creating starter retail skills`,loading:`Creating starter retail skills`,done:`Retail skills ready for common requests`,linkHost:!1,artifacts:[]}]:[];return[{id:`knowledge`,waiting:`Adding ${n} as a knowledge source`,loading:`Adding ${n} as a knowledge source`,done:`Added ${n} as a knowledge source`,linkHost:!0,artifacts:[]},{id:`agent`,waiting:`Building an AI agent that knows your business`,loading:`Building an AI agent that knows your business`,done:`Built an AI agent that knows your business`,linkHost:!1,artifacts:[]},...r,{id:`views`,waiting:`Giving you relevant views and custom fields`,loading:`Giving you relevant views and custom fields`,done:`Gave you relevant views and custom fields`,linkHost:!1,artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket`,loading:`Creating a sample ticket`,done:`Created a sample ticket`,linkHost:!1,artifacts:[]}]}function rt(e,t,n,r=W){let i=r[e];if(n>=i.done)return{state:`done`,revealed:t};if(n<i.start)return{state:`pending`,revealed:0};let a=i.artifacts.filter(e=>n>=e).length;return{state:`loading`,revealed:Math.min(a,t)}}function it(e,t){return t===`done`?e.done:t===`loading`?e.loading:e.waiting}function at({host:e}){return(0,N.jsxs)(N.Fragment,{children:[`Added`,` `,(0,N.jsx)($e,{href:`https://${e}`,target:`_blank`,rel:`noreferrer`,children:e}),` `,`as a knowledge source`]})}var ot=e.div`
  margin-top: 0;
  width: fit-content;
  max-width: 100%;
`;function st({profile:e,t=G,standalone:n=!1,complete:r=!1,retail:i=!1,onContinue:a}){let o=ze(i),s=e.host||`your website`,c=nt(e,i).map(e=>({...e,...rt(e.id,e.artifacts.length,t,o)}));return(0,N.jsxs)(Ge,{$standalone:n,$complete:r,children:[(0,N.jsx)(qe,{children:c.map((e,t)=>{let{state:n}=e,i=it(e,n);return(0,N.jsxs)(Je,{$state:n,children:[(0,N.jsx)(et,{children:n===`done`?(0,N.jsx)(Ke,{$confirmDelay:r?180+t*110:void 0,children:(0,N.jsx)(T,{"aria-label":`Done`})},r?`confirmed`:`done`):n===`loading`?(0,N.jsx)(Le,{size:16,color:`foreground.subtle`,label:e.loading}):(0,N.jsx)(tt,{"aria-hidden":`true`})}),(0,N.jsx)(Ye,{children:n===`loading`?(0,N.jsx)(Qe,{role:`status`,"aria-label":i,children:i}):(0,N.jsx)(Xe,{$state:n,children:n===`done`&&e.linkHost?(0,N.jsx)(at,{host:s}):i})})]},e.id)})}),r&&a?(0,N.jsx)(ot,{children:(0,N.jsx)(Ce,{$reveal:!0,children:(0,N.jsx)(S,{isPrimary:!0,onClick:a,children:`Test your AI agent`})})}):null]})}var ct=e.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 36px;
  text-align: left;
`,lt=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,ut=e.h1`
  margin: 0;
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 8px;
  ${D.display}
  color: ${({theme:e})=>O(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin-top: 6px;
    color: ${({theme:e})=>O(e,`setup`)};
  }

  span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`,dt=e.p`
  margin: 0;
  ${D.md}
  color: ${({theme:e})=>O(e,`bodyFg`)};
`,ft=e.div`
  display: grid;
  grid-template-columns: minmax(0, 659fr) minmax(260px, 333fr);
  gap: 48px;
  align-items: start;
  width: 100%;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`,pt=e.aside`
  display: flex;
  flex-direction: column;
  gap: 28px;
  min-width: 0;
  width: 100%;
`,mt=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,ht=e.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`,gt=e.p`
  margin: 0;
  ${D.lg}
  color: ${({theme:e})=>O(e,`titleFg`)};
`,_t=e.p`
  margin: 0;
  ${D.md}
  color: ${({theme:e})=>O(e,`bodyFg`)};
`,vt=e.div`
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: ${({theme:e})=>O(e,`recessed`)};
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
`;function yt({profile:e,logoSrc:t,brandTheme:n,crawlSrc:r,t:i}){let a=i>=W.identity,o=i>=W.snapshot,s=e.host||``;return(0,N.jsxs)(pt,{children:[(0,N.jsxs)(mt,{children:[(0,N.jsx)(K,{$accent:n?.accent,$logoScale:n?.logoScale??1,"aria-hidden":`true`,children:a&&t?(0,N.jsx)(`img`,{src:t,alt:``}):a?e.logoInitial:(0,N.jsx)(U,{style:{position:`absolute`,inset:0,height:`auto`,borderRadius:12}})}),(0,N.jsx)(ht,{children:a?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(gt,{children:e.brand}),s?(0,N.jsx)(_t,{children:s}):null]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(U,{style:{height:18,width:140,marginBottom:6}}),(0,N.jsx)(U,{style:{height:14,width:110}})]})})]}),(0,N.jsx)(vt,{children:o&&r?(0,N.jsx)(`img`,{src:r,alt:`${s||`Website`} homepage`}):(0,N.jsx)(U,{style:{width:`100%`,height:`100%`,borderRadius:0}})})]})}function $(e){return String(e).trim().replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]}function bt({firstName:e,id:t}){let n=[`Welcome`,`to`,`your`],r=e?[`trial,`,e]:[`trial`],i=420,a=e=>e.map((t,n)=>{let r=i;return i+=70,(0,N.jsxs)(H,{$delay:r,children:[t,n<e.length-1?`\xA0`:``]},`${t}-${n}`)});return(0,N.jsxs)(B,{id:t,children:[(0,N.jsx)(V,{children:a(n)}),(0,N.jsx)(V,{children:a(r)})]})}function xt({onComplete:e,presentation:t=`fullscreen`,flow:n=`default`,suggestedWebsiteUrl:r}){let i=n===`retail`,a=typeof window<`u`?re(window.location.search)?.onboarding:null,o=!!a,s=r===void 0?i?ne:oe:r,c=t===`modal`,l=!!(s&&$(s)),[u,d]=(0,M.useState)(a?.step||`welcome`),[f,ee]=(0,M.useState)(o?!!a?.showSubline:!1),[m,h]=(0,M.useState)(!o||!!a?.showWebsite),[g,x]=(0,M.useState)(l?$(s):oe),[C,w]=(0,M.useState)(o&&i&&a?.step===`review`?!0:null),[T,D]=(0,M.useState)(typeof a?.buildMs==`number`?a.buildMs:0),[O,k]=(0,M.useState)(!1),A=(0,M.useRef)(0),[ie,j]=(0,M.useState)(!0),se=(0,M.useRef)(o||!!a?.showWebsite),P=(0,M.useMemo)(()=>{let e=$(g);if(e){let t=E(e);return i?{...t,isRetail:!0,industry:`Retail`}:t}return{...E(`example.com`),brand:``,userName:`there`,host:``,isRetail:i}},[g,i]),[F,I]=(0,M.useState)(P.description),L=P.userName===`there`?null:P.userName,R=!!C,B=ze(R),V=P.brandTheme,H=V?.useAssets?V.cover:null,Ce=V?.useAssets?V.logo:null;(0,M.useEffect)(()=>{o||u===`welcome`&&(se.current=!0,ee(!1),h(!0))},[u,o]),(0,M.useEffect)(()=>{if(o||O||u!==`generating`)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){D(G);let e=window.setTimeout(()=>d(`review`),600);return()=>window.clearTimeout(e)}let e=performance.now()-A.current;D(A.current);let t=window.setInterval(()=>{let n=performance.now()-e;D(n),n>=B.review&&(window.clearInterval(t),d(`review`))},100);return()=>window.clearInterval(t)},[u,o,O,B]);let U=(e=0)=>{A.current=e,k(!1),D(e),j(e===0),d(`generating`)},Le=()=>{if(u===`review`){k(!0),D(G),d(`generating`);return}(u===`generating`||u===`industry-confirm`)&&(k(!1),D(0),w(null),d(`welcome`))},W=()=>{let e=$(g);if(e){if(x(e),I(E(e).description),w(null),P.isRetail){D(0),j(!0),d(`industry-confirm`);return}U()}},Re=()=>{w(!0),U()},Ve=()=>{w(!1),U()},He=()=>{e?.({...P,description:F,retailAccepted:C,flow:C?`retail`:`default`})},Ue=()=>{e?.({...P,description:F,retailAccepted:null,flow:i?`retail`:`default`,skippedSetup:!0})},K=u===`welcome`,q=u===`industry-confirm`,J=u===`generating`||u===`review`,Y=u===`review`?G:T,X=Math.round(Be(u)*100),We=u===`industry-confirm`?`Industry`:u===`generating`?`Customizing`:u===`review`?`Review`:`Website`,Z=`v12-nl-site`,Q=(0,N.jsxs)(le,{$modal:c,$anchorTop:J&&!c,role:c?`dialog`:void 0,"aria-modal":c?!0:void 0,"aria-labelledby":c?`v12-nl-onboarding-title`:void 0,children:[K?null:(0,N.jsx)(ue,{value:X,size:`small`,"aria-label":`Setup progress`,"aria-valuetext":`${We}, ${X}%`}),u===`welcome`?null:(0,N.jsx)(de,{$modal:c,onClick:Le,"aria-label":`Back`,size:`small`,children:(0,N.jsx)(p,{})}),!K&&!J&&!q?(0,N.jsx)(z,{$modal:c,children:(0,N.jsx)(y,{role:`img`,"aria-label":`Zendesk`})}):null,(0,N.jsxs)(fe,{$welcome:K,$modal:c,$personalize:!c&&J,$wide:q,children:[u===`welcome`&&(0,N.jsx)(pe,{$modal:c,children:(0,N.jsxs)(me,{$modal:c,children:[(0,N.jsx)(z,{$modal:c,children:(0,N.jsx)(y,{role:`img`,"aria-label":`Zendesk`})}),(0,N.jsxs)(he,{children:[(0,N.jsx)(bt,{id:`v12-nl-onboarding-title`,firstName:L}),m?(0,N.jsx)(ve,{$show:!0,children:`Just add your website and we’ll customize your Trial with an Agent, knowledge, and tickets that are personal to your business.`}):null,f&&!m?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(ge,{children:l&&P.brand?`We\u2019ll customize your trial for ${P.brand}.`:`We’ll customize your trial with an agent and knowledge.`}),(0,N.jsx)(_e,{"aria-hidden":`true`,children:(0,N.jsx)(v,{size:`22px`})})]}):null]}),(0,N.jsxs)(ye,{$show:m,children:[(0,N.jsxs)(_,{children:[(0,N.jsx)(_.Label,{htmlFor:Z,children:`Your website`}),(0,N.jsx)(b,{id:Z,value:g,onChange:e=>x(e.target.value),placeholder:`swiftfinance.io`,autoFocus:m,onKeyDown:e=>{e.key===`Enter`&&$(g)&&W()}})]}),l?(0,N.jsx)(be,{children:`This site came from your account details, but you can edit if needed.`}):null]}),(0,N.jsxs)(xe,{$show:m,children:[(0,N.jsx)(S,{isPrimary:!0,isStretched:!0,disabled:!$(g),onClick:W,children:`Continue`}),(0,N.jsx)(Se,{children:(0,N.jsx)(S,{isBasic:!0,onClick:Ue,children:`I don’t have a website`})})]})]})}),u===`industry-confirm`&&(0,N.jsxs)(we,{children:[(0,N.jsx)(z,{children:(0,N.jsx)(y,{role:`img`,"aria-label":`Zendesk`})}),(0,N.jsxs)(Te,{children:[(0,N.jsxs)(Ee,{children:[(0,N.jsx)(De,{children:`Based on your website`}),(0,N.jsxs)(Oe,{id:`v12-nl-onboarding-title`,children:[(0,N.jsx)(`span`,{children:`Your business`}),(0,N.jsxs)(`span`,{children:[`is in `,(0,N.jsx)(ke,{children:`retail`}),`.`]})]})]}),(0,N.jsx)(Ae,{"aria-hidden":`true`}),(0,N.jsxs)(je,{children:[(0,N.jsx)(Me,{children:(0,N.jsx)(`img`,{src:``+new URL(`retail-confirm-zClBoN-a.jpg`,import.meta.url).href,alt:``,width:209,height:180})}),(0,N.jsxs)(Ne,{children:[(0,N.jsx)(Pe,{children:`Does that sound right?`}),(0,N.jsx)(Fe,{children:`If so, Zendesk can automate returns, order tracking, and other common requests.`}),(0,N.jsxs)(Ie,{children:[(0,N.jsx)(S,{isPrimary:!0,onClick:Re,children:`Yes, set up for retail`}),(0,N.jsx)(S,{isBasic:!0,onClick:Ve,children:`No, skip retail setup`})]})]})]})]})]}),(u===`generating`||u===`review`)&&(0,N.jsxs)(ct,{children:[(0,N.jsx)(z,{children:(0,N.jsx)(y,{role:`img`,"aria-label":`Zendesk`})}),(0,N.jsxs)(lt,{children:[(0,N.jsxs)(ut,{id:`v12-nl-onboarding-title`,children:[(0,N.jsx)(te,{"aria-hidden":`true`}),(0,N.jsx)(`span`,{children:u===`review`?P.brand?`Your trial is ready for ${P.brand}`:`Your trial is ready`:`Customizing your trial`})]}),(0,N.jsx)(dt,{children:u===`review`?C?`We’ll use it next for retail skills, knowledge, and your AI agent.`:`See how Zendesk delivers faster resolutions and better outcomes.`:`This takes about a minute. Everything comes from your website.`})]}),(0,N.jsxs)(ft,{children:[(0,N.jsx)(st,{profile:P,t:Y,standalone:!0,complete:u===`review`,retail:R,onContinue:u===`review`?He:void 0}),(0,N.jsx)(yt,{profile:P,logoSrc:Ce,brandTheme:V,crawlSrc:H,t:Y})]})]})]},u===`generating`||u===`review`?`build`:u)]});return c?(0,ae.createPortal)((0,N.jsx)(ce,{children:Q}),document.body):Q}var St=s`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({theme:e})=>O(e,`canvas`)};
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`,Ct=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>O(e,`canvas`)};
`,wt=e.header`
  flex-shrink: 0;
`,Tt=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,Et=e.nav`
  display: flex;
  flex-shrink: 0;
`,Dt=e.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({theme:e})=>O(e,`canvas`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  /* Shared V7 launchpad shell defaults to white; keep the page fill as bg-subtle. */
  & > article {
    background: ${({theme:e})=>O(e,`canvas`)};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,Ot=[];function kt({flow:e=`default`}){let t=typeof window<`u`?re(window.location.search):null,n=t?.stage===`launchpad`,[r,i]=(0,M.useState)(n?`launchpad`:`onboarding`),[a,o]=(0,M.useState)(()=>n?E(e===`retail`?ne:`swiftfinance.io`):null),[s,c]=(0,M.useState)(!!t?.launchpad?.showAgentDock),[l,u]=(0,M.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[d,f]=(0,M.useState)(0),[p,_]=(0,M.useState)(`admin-center`),[v,y]=(0,M.useState)(!1),[b,te]=(0,M.useState)(!0),[S,w]=(0,M.useState)(!1),T=e=>{o(e),i(`launchpad`),u(!0),w(!0),c(!0)},D=()=>{c(!1),w(!1)},O=()=>c(!0);return r===`onboarding`?(0,N.jsxs)(C,{children:[(0,N.jsx)(St,{}),(0,N.jsx)(xt,{flow:e,onComplete:T})]}):(0,N.jsxs)(C,{children:[(0,N.jsx)(St,{}),(0,N.jsxs)(Ct,{children:[(0,N.jsx)(wt,{children:(0,N.jsx)(h,{currentProduct:p,onProductChange:e=>{_(e),f(0),y(!1)}})}),(0,N.jsxs)(Tt,{children:[(0,N.jsxs)(Et,{"aria-label":`Admin Center`,children:[(0,N.jsx)(ee,{currentProduct:p,activeNavItem:d,setActiveNavItem:f,isSubnavExpanded:v,setIsSubnavExpanded:y}),p===`knowledge`&&v&&(0,N.jsx)(g,{}),p===`ai-agents`&&v&&(0,N.jsx)(m,{})]}),(0,N.jsx)(Dt,{id:`launchpad-main`,tabIndex:-1,children:(0,N.jsx)(x,{topSectionReady:!0,hideCopilot:!0,profile:a,initialDone:Ot,agentViewLabel:`View AI agent`,onViewAgent:O,welcomeActive:s,essentialsHeading:a?.brand?`Review setup for ${a.brand}`:`Review your setup`})}),b?(0,N.jsx)(A,{onClose:()=>te(!1)}):null]}),l&&a?(0,N.jsx)(ie,{hidden:s,onClick:O,clearCopilot:b}):null,s&&a?(0,N.jsx)(k,{profile:a,entrance:S,onClose:D,onDone:D}):null]})]})}(0,j.createRoot)(document.getElementById(`root`)).render((0,N.jsxs)(M.StrictMode,{children:[(0,N.jsx)(kt,{}),(0,N.jsx)(l,{})]}));