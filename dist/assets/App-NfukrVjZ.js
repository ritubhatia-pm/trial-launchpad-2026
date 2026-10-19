import{C as e,D as t,E as n,S as r,a as i,b as a,k as o,x as s}from"./StyledButton-BWdti6YB.js";import{a as c,i as l,r as u,t as ee}from"./chevron-horizontal-fill-E9m-raVF.js";import{et as d,nt as te,rt as f,tt as p}from"./LaunchpadMainContent-ClyGOf4U.js";import{a as m,i as h,n as g,o as _,t as v}from"./sparkle-fill-DIUHkly3.js";import{r as ne}from"./V7PostTrialLaunchpad-BlKK8iBT.js";import{c as y}from"./joes-coffee-logo-CFtw8vs0.js";import{t as b}from"./ThemeProvider-Btqi_btR.js";import{i as x}from"./forge-athletics-website-5K0b23A_.js";import{t as S}from"./check-sm-stroke-D7Qp5oAO.js";import{a as C,i as w,n as T,r as re,t as E}from"./flora-C4Fb16p4.js";import{a as ie,n as D,r as O,t as k}from"./AgentFloater-BC7BC4OA.js";var A=o(t()),j=i(),M=(0,A.forwardRef)(({title:e,titleId:t,...n},r)=>(0,j.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,j.jsx)(`title`,{id:t,children:e}):null,(0,j.jsx)(`path`,{fill:`currentColor`,d:`M5.5 13a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm8 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-8 .9a.6.6 0 100 1.2.6.6 0 000-1.2zm8 0a.6.6 0 100 1.2.6.6 0 000-1.2zM2.5 0a.5.5 0 01.43.245l.038.08L3.596 2H15a1 1 0 01.965 1.262l-.037.11-2 5a1 1 0 01-.807.62L13 9H6c-.053 0-.105-.004-.156-.012L5.04 11h9.46a.5.5 0 01.09.992L14.5 12H5.039a1 1 0 01-.969-1.25l.04-.121.853-2.135L2.152.999.5 1A.5.5 0 01.008.59L0 .5A.5.5 0 01.41.008L.5 0h2z`})]})),ae=o(n(),1),oe=`swiftfinance.io`,N=a`
  from { opacity: 0; }
  to { opacity: 1; }
`,se=a`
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
  background: ${({theme:e})=>E(e,`canvas`)};
  color: ${({theme:e})=>E(e,`titleFg`)};
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: ${({theme:e})=>e?.fonts?.system||`system-ui, sans-serif`};

  /* Industry confirm + personalization: top-anchored so the Zendesk mark keeps
     one position while content height changes between and within steps. */
  ${({$anchorTop:e,$modal:t})=>e&&!t&&r`
      justify-content: flex-start;
      align-items: center;
      padding: clamp(56px, 10vh, 96px) clamp(24px, 5vw, 80px);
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
  color: ${({theme:e})=>E(e,`titleFg`)};
  padding: 0;
  flex-shrink: 0;
  width: 52px;
  height: 52px;

  svg {
    width: 52px;
    height: 52px;
    display: block;
  }
`,ue=e(l)`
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
    background-color: ${({theme:e})=>E(e,`successSoft`)};
  }

  /* The indicator is the direct child. Its gradient is viewport-wide, so the
     visible fill starts as web Matcha and reaches Flora success as it fills. */
  && > div {
    background-color: transparent;
    background-image: linear-gradient(
      90deg,
      ${({theme:e})=>E(e,`matcha`)} 0%,
      ${({theme:e})=>E(e,`successEmphasis`)} 100%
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
`,de=e(c)`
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
  margin-top: ${({$welcome:e,$modal:t,$personalize:n})=>e||t||n?`0`:`clamp(8px, 3vh, 24px)`};
  margin-inline: auto;
  /* Fullscreen: hug content so the page can vertically center the UI. */
  flex: ${({$welcome:e,$modal:t})=>e&&t?1:`none`};
  min-height: ${({$welcome:e,$modal:t})=>e&&t?`400px`:`auto`};
  animation: ${({$welcome:e,$personalize:t})=>e||t?`none`:se}
    0.45s cubic-bezier(0.16, 1, 0.3, 1) both;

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
  ${T.h1}
  color: ${({theme:e})=>E(e,`titleFg`)};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`,V=e.span`
  display: block;
  max-width: 100%;
  overflow-wrap: anywhere;
`,ge=e.span`
  display: inline-block;
  animation: ${I} 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${({$delay:e})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_e=e.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e})=>E(e,`bodyFg`)};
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
`,ve=e.div`
  flex-shrink: 0;
  animation: ${L} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ye=e.p`
  margin: 0;
  width: 100%;
  ${T.md}
  color: ${({theme:e})=>E(e,`bodyFg`)};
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
`,be=e.div`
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
`,xe=e.p`
  margin: 0;
  width: 100%;
  ${T.md}
  color: ${({theme:e})=>E(e,`bodyFg`)};
`,Se=e.div`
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
`,Ce=e.div`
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
  ${T.h1}
  color: ${({theme:e})=>E(e,`titleFg`)};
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
  ${T.md}
  color: ${({theme:e})=>E(e,`bodyFg`)};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({$reserve:e})=>e?`hidden`:`visible`};
`;var we=e.div`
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
`;var Te=2200,Ee=e.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
  animation: ${L} 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,De=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Oe=e.h1`
  margin: 0;
  ${T.lg}
  color: ${({theme:e})=>E(e,`titleFg`)};
`,ke=e.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e})=>E(e,`bodyFg`)};
`,Ae=e.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  max-width: 560px;
`,je=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Me=e.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e})=>E(e,`labelFg`)};
`,Ne=e.h1`
  margin: 0;
  ${T.h1}
  color: ${({theme:e})=>E(e,`titleFg`)};
  text-wrap: balance;
`,Pe=e.span`
  color: ${({theme:e})=>E(e,`retailAccent`)};
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 2px;
`,Fe=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 32px;
  padding-top: 32px;
  border-top: 1px solid ${({theme:e})=>E(e,`borderSubtle`)};
`,Ie=e.div`
  width: 100%;
  aspect-ratio: 336 / 218;
  max-height: 218px;
  border-radius: 12px;
  overflow: hidden;
  background: ${({theme:e})=>E(e,`recessed`)};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  @media (max-width: 900px) {
    display: none;
  }
`,Le=e.h2`
  margin: 0;
  ${T.xl}
  color: ${({theme:e})=>E(e,`titleFg`)};
`,Re=e.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e})=>E(e,`bodyFg`)};
  text-wrap: pretty;
`,ze=e.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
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
`;var H=e(u)`
  display: block;
`;function Be({size:e=16,color:t=`foreground.primary`,label:n=`Loading`,decorative:r=!1}){return(0,j.jsx)(h,{size:`${e}px`,color:t,role:r?void 0:`status`,"aria-label":r?void 0:n,"aria-hidden":r?!0:void 0})}var U={snapshot:1200,identity:1200,industry:1800,about:1800,knowledge:{start:0,artifacts:[2400,3800,5200],done:6e3},agent:{start:6600,artifacts:[9600,10800],done:11400},views:{start:12e3,artifacts:[],done:14400},ticket:{start:15e3,artifacts:[],done:18e3},review:18600},Ve={...U,skills:{start:12e3,artifacts:[13200,14e3,14800],done:15400},views:{start:16e3,artifacts:[],done:18400},ticket:{start:19e3,artifacts:[],done:22e3},review:22600},He=e=>e?Ve:U,W=2**53-1;function Ue(e){return e===`review`?1:e===`generating`||e===`industry-confirm`?2/3:1/3}var We=a`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`,Ge=a`
  0%,
  92% { opacity: 0.85; }
  100% { opacity: 0; }
`;e.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({$modal:e,$hero:t})=>t?`0`:e?`16px`:`24px`};
  border: ${({theme:e,$hero:t})=>t?`none`:`1px solid ${E(e,`border`)}`};
  border-radius: 12px;
  background: ${({theme:e})=>E(e,`surface`)};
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
  background: ${({theme:e})=>E(e,`surface`)};
`,e.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: ${({theme:e})=>E(e,`surface`)};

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
    background: ${({theme:e})=>`linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${E(e,`success`)} 12%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({theme:e})=>`color-mix(in srgb, ${E(e,`success`)} 40%, transparent)`};
    filter: blur(0.4px);
    opacity: ${({$scanning:e})=>e?.85:0};
    transition: opacity 0.4s ease;
    ${({$scanning:e})=>e&&r`
        /* Two slower passes, then the band stays hidden. */
        animation:
          ${We} 2.1s ease-in-out 2 forwards,
          ${Ge} 4.2s linear forwards;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      display: none;
    }
  }
`,e(x)`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 4;
  display: ${({$show:e})=>e?`inline-flex`:`none`};
  max-width: calc(100% - 24px);
  background-color: ${({theme:e})=>E(e,`titleFg`)};
  color: ${({theme:e})=>E(e,`onEmphasis`)};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.16);
  transition: none;
`;var Ke=e.div`
  position: relative;

  > :not([data-bone]) {
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.45s ease;
  }
`;e(H)`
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
`,e(Ke)`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(10, 13, 14, 0.18);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(8px);
`;var G=e.span`
  position: relative;
  width: ${({$size:e=48})=>`${e}px`};
  height: ${({$size:e=48})=>`${e}px`};
  border-radius: 12px;
  overflow: hidden;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background: ${({theme:e,$accent:t})=>t||E(e,`emphasis`)};
  color: ${({theme:e})=>E(e,`onEmphasis`)};
  ${T.lg}
  font-weight: 600;

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }
`,K=e.h2`
  margin: 16px 0 0;
  ${T.xxl}
  font-weight: 600;
  color: ${({theme:e})=>E(e,`titleFg`)};
`;e.p`
  margin: 4px 0 0;
  ${T.md}
  color: ${({theme:e})=>E(e,`labelFg`)};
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

  ${K} {
    margin-top: 10px;
  }
`;var q=a`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  30% { box-shadow: 0 12px 32px rgba(10, 13, 14, 0.1), 0 0 0 5px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 14px transparent; }
`,J=a`
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
`,Y=a`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`,X=a`
  0% { transform: scale(1); }
  40% { transform: scale(1.28); }
  100% { transform: scale(1); }
`,qe=a`
  0% { opacity: 0.7; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
`,Z=a`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,Q=e.div`
  --ack: ${({theme:e})=>E(e,`successBorder`)};
  --sheen: ${({theme:e})=>E(e,`successSoft`)};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  border-radius: ${({theme:e})=>e.borderRadii.xl};
  background: ${({theme:e})=>E(e,`surface`)};
  border: 1px solid ${({theme:e})=>E(e,`border`)};
  text-align: left;
  width: 100%;
  min-width: 0;
  ${({$standalone:e})=>e&&r`
      flex: 1 1 0;
      min-width: 0;
    `}
  ${({$complete:e})=>e&&r`
      animation: ${q} 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;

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
        animation: ${J} 1.1s cubic-bezier(0.45, 0, 0.2, 1) 0.45s both;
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
  animation: ${Y} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid ${({theme:e})=>E(e,`success`)};
    opacity: 0;
    animation: ${qe} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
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
  color: ${({theme:e})=>E(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({theme:e,$complete:t})=>E(e,t?`success`:`setup`)};
  }
`,e.span`
  display: contents;

  > * {
    animation: ${Z} 0.35s ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`;var Je=e.span`
  display: inline-flex;
  color: ${({theme:e})=>E(e,`success`)};
  animation: ${Y} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  ${({$confirmDelay:e})=>e!==void 0&&r`
      animation: ${X} 0.45s cubic-bezier(0.22, 1, 0.36, 1)
        ${e}ms both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;e.h3`
  margin: 0;
  flex: 1;
  ${T.md}
  font-weight: 600;
  color: ${({theme:e})=>E(e,`titleFg`)};
`,e.span`
  ${T.sm}
  color: ${({theme:e})=>E(e,`labelFg`)};
  font-variant-numeric: tabular-nums;
`;var Ye=e.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  width: 100%;
`,Xe=e.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 14px;
  align-items: start;
  padding: 16px 0;
  background: transparent;
  border-bottom: 1px solid ${({theme:e})=>E(e,`borderSubtle`)};

  &:last-child {
    border-bottom: none;
  }
`,Ze=e.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,Qe=e.span`
  ${T.md}
  color: ${({theme:e,$state:t})=>t===`pending`?E(e,`mutedFg`):E(e,`titleFg`)};
  overflow-wrap: anywhere;
`,$e=a`
  0% { background-position: 180% center; }
  100% { background-position: -180% center; }
`,et=e.span`
  ${T.md}
  display: inline;
  overflow-wrap: anywhere;
  /* Soft sweep: base setup purple with a slight lift, not a bright flash. */
  background-image: linear-gradient(
    90deg,
    ${({theme:e})=>E(e,`setup`)} 0%,
    ${({theme:e})=>E(e,`setup`)} 42%,
    ${({theme:e})=>`color-mix(in srgb, ${E(e,`setup`)} 72%, white)`}
      50%,
    ${({theme:e})=>E(e,`setup`)} 58%,
    ${({theme:e})=>E(e,`setup`)} 100%
  );
  background-size: 280% auto;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: ${$e} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background-image: none;
    color: ${({theme:e})=>E(e,`setup`)};
    -webkit-text-fill-color: ${({theme:e})=>E(e,`setup`)};
  }
`,tt=e.a`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: ${({theme:e})=>E(e,`link`)};
  }
`;e.span`
  ${T.sm}
  color: ${({theme:e})=>E(e,`labelFg`)};
  /* Holds its line while loading so the row doesn't grow when it finishes. */
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};
  ${({$hidden:e})=>!e&&r`
      animation: ${L} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;var nt=e.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>E(e,`success`)};

  svg {
    width: 20px;
    height: 20px;
  }
`,rt=e.span`
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({theme:e})=>E(e,`border`)};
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
  border: 1px solid ${({theme:e,$pending:t})=>t?`transparent`:E(e,`border`)};
  background: ${({theme:e,$pending:t})=>t?`transparent`:E(e,`surface`)};
  ${T.sm}
  color: ${({theme:e})=>E(e,`titleFg`)};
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
`,e(H)`
  position: absolute;
  inset: 0;
  height: auto;
  border-radius: inherit;
`,e.span`
  color: ${({theme:e})=>E(e,`labelFg`)};
`;function it(e,t=!1){let n=e.host||`your website`;return t?[{id:`knowledge`,waiting:`Adding ${n} as a knowledge source`,loading:`Adding ${n} as a knowledge source`,done:`Added ${n} as a knowledge source`,hostParts:{waiting:[`Adding`,`as a knowledge source`],done:[`Added`,`as a knowledge source`]},artifacts:[]},{id:`agent`,waiting:`Building an AI agent that knows your business`,loading:`Building an AI agent that knows your business`,done:`Built an AI agent that knows your business`,artifacts:[]},{id:`skills`,waiting:`Creating retail skills for your most common requests`,loading:`Creating retail skills for your most common requests`,done:`Created retail skills for your most common requests`,artifacts:(e.retailSkills||w).map(e=>e.replace(/[\u201c\u201d"]/g,``)),skillTags:!0},{id:`views`,waiting:`Giving you relevant views and custom fields`,loading:`Giving you relevant views and custom fields`,done:`Gave you relevant views and custom fields`,artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket`,loading:`Creating a sample ticket`,done:`Created a sample ticket`,artifacts:[]}]:[{id:`knowledge`,waiting:`Creating help articles from ${n}`,loading:`Creating help articles from ${n}`,done:`Created help articles from ${n}`,hostParts:{done:[`Created help articles from`,``]},artifacts:[]},{id:`agent`,waiting:`Building an AI agent that knows your business`,loading:`Building an AI agent that knows your business`,done:`Built an AI agent that knows your business`,linkHost:!1,artifacts:[]},{id:`views`,waiting:`Giving you relevant views and custom fields`,loading:`Giving you relevant views and custom fields`,done:`Gave you relevant views and custom fields`,artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket`,loading:`Creating a sample ticket`,done:`Created a sample ticket`,linkHost:!1,artifacts:[]}]}function at(e,t,n,r=U){let i=r[e];if(n>=i.done)return{state:`done`,revealed:t};if(n<i.start)return{state:`pending`,revealed:0};let a=i.artifacts.filter(e=>n>=e).length;return{state:`loading`,revealed:Math.min(a,t)}}function ot(e,t){return t===`done`?e.done:t===`loading`?e.loading:e.waiting}function st({host:e,parts:t}){let[n,r]=t;return(0,j.jsxs)(j.Fragment,{children:[n,` `,(0,j.jsx)(tt,{href:`https://${e}`,target:`_blank`,rel:`noreferrer`,children:e}),r?` ${r}`:null]})}var ct=[132,127,210],lt=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({$done:e})=>e?`8px`:`10px`};
  /* 12px in Figma; RowBody already adds 2px. */
  margin-top: 10px;
`,ut=e.span`
  display: block;
  height: 24px;
  width: ${({$width:e})=>`${e}px`};
  max-width: 100%;
  border-radius: 50px;
  background: ${({theme:e})=>E(e,`skillPlaceholder`)};
`,dt=e(x)`
  animation: ${L} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ft=e.div`
  margin-top: 0;
  width: fit-content;
  max-width: 100%;
`;function pt({profile:e,t=W,standalone:n=!1,complete:r=!1,retail:i=!1,onContinue:a}){let o=He(i),s=e.host||`your website`,c=it(e,i).map(e=>({...e,...at(e.id,e.artifacts.length,t,o)}));return(0,j.jsxs)(Q,{$standalone:n,$complete:r,children:[(0,j.jsx)(Ye,{children:c.map((e,t)=>{let{state:n}=e,i=ot(e,n),a=e.hostParts?.[n===`done`?`done`:`waiting`]??null;return(0,j.jsxs)(Xe,{$state:n,children:[(0,j.jsx)(nt,{children:n===`done`?(0,j.jsx)(Je,{$confirmDelay:r?180+t*110:void 0,children:(0,j.jsx)(S,{"aria-label":`Done`})},r?`confirmed`:`done`):n===`loading`?(0,j.jsx)(Be,{size:16,color:`foreground.subtle`,label:e.loading}):(0,j.jsx)(rt,{"aria-hidden":`true`})}),(0,j.jsxs)(Ze,{children:[n===`loading`?(0,j.jsx)(et,{role:`status`,"aria-label":i,children:i}):(0,j.jsx)(Qe,{$state:n,children:a?(0,j.jsx)(st,{host:s,parts:a}):i}),e.skillTags?(0,j.jsx)(lt,{$done:n===`done`,children:e.artifacts.map((t,n)=>n<e.revealed?(0,j.jsx)(dt,{size:`large`,hue:`green`,children:(0,j.jsx)(`span`,{children:t})},t):(0,j.jsx)(ut,{"aria-hidden":`true`,$width:ct[n]??160},t))}):null]})]},e.id)})}),r&&a?(0,j.jsx)(ft,{children:(0,j.jsx)(we,{$reveal:!0,children:(0,j.jsx)(y,{isPrimary:!0,onClick:a,children:`Test your AI agent`})})}):null]})}var mt=e.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  text-align: left;
`,ht=e.div`
  width: 100%;
  /* Retail shares the wide frame with the confirm screen. Swift’s shorter
     checklist uses one centered column, so the snapshot is not a side float. */
  max-width: 1040px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 28px;
`,gt=e.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
  animation: ${N} 0.4s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_t=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,vt=e.h1`
  margin: 0;
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 8px;
  ${T.display}
  color: ${({theme:e})=>E(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin-top: 6px;
    color: ${({theme:e})=>E(e,`setup`)};
  }

  span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`,yt=e.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e,$subtle:t})=>E(e,t?`labelFg`:`bodyFg`)};
`,bt=e.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(240px, 336px);
  gap: clamp(24px, 4vw, 60px);
  align-items: start;
  width: 100%;

  /* Phones only: two columns cannot fit a readable checklist. */
  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
`,xt=e.aside`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: ${({$retail:e})=>e?`20px`:`16px`};
  min-width: 0;
  width: 100%;
  animation: ${L} 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,St=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Ct=e.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`,wt=e.p`
  margin: 0;
  ${T.lg}
  color: ${({theme:e})=>E(e,`titleFg`)};
`,Tt=e.p`
  margin: 0;
  ${T.md}
  color: ${({theme:e})=>E(e,`bodyFg`)};
`,Et=e.div`
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: ${({theme:e})=>E(e,`recessed`)};
  border: 1px solid ${({theme:e})=>E(e,`border`)};
  aspect-ratio: ${({$retail:e})=>e?`336 / 218`:`16 / 10`};
  max-height: ${({$retail:e})=>e?`218px`:`196px`};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }
`;function Dt({profile:e,logoSrc:t,brandTheme:n,crawlSrc:r,t:i,retail:a=!1}){let o=i>=Math.max(U.identity,U.snapshot),s=a&&e.host&&e.industry?`${e.host} \u00b7 ${e.industry}`:e.host||``;return o?(0,j.jsxs)(xt,{$retail:a,children:[(0,j.jsxs)(St,{children:[(0,j.jsx)(G,{$accent:n?.accent,$logoScale:n?.logoScale??1,"aria-hidden":`true`,children:t?(0,j.jsx)(`img`,{src:t,alt:``}):e.logoInitial}),(0,j.jsxs)(Ct,{children:[(0,j.jsx)(wt,{children:e.brand}),s?(0,j.jsx)(Tt,{children:s}):null]})]}),(0,j.jsx)(Et,{$retail:a,children:r?(0,j.jsx)(`img`,{src:r,alt:`${e.host||`Website`} homepage`}):null})]}):null}function $(e){return String(e).trim().replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]}function Ot({firstName:e,id:t}){let n=[`Welcome`,`to`,`your`],r=e?[`trial,`,e]:[`trial`],i=420,a=e=>e.map((t,n)=>{let r=i;return i+=70,(0,j.jsxs)(ge,{$delay:r,children:[t,n<e.length-1?`\xA0`:``]},`${t}-${n}`)});return(0,j.jsxs)(B,{id:t,children:[(0,j.jsx)(V,{children:a(n)}),(0,j.jsx)(V,{children:a(r)})]})}function kt({onComplete:e,presentation:t=`fullscreen`,flow:n=`default`,suggestedWebsiteUrl:r}){let i=n===`retail`,a=typeof window<`u`?ie(window.location.search)?.onboarding:null,o=!!a,s=r===void 0?i?re:oe:r,c=t===`modal`,l=!!(s&&$(s)),[u,d]=(0,A.useState)(a?.step||`welcome`),[te,f]=(0,A.useState)(o?!!a?.showSubline:!1),[p,ne]=(0,A.useState)(!o||!!a?.showWebsite),[b,x]=(0,A.useState)(l?$(s):oe),[S,w]=(0,A.useState)(o&&i&&a?.step===`review`?!0:null),[T,E]=(0,A.useState)(typeof a?.buildMs==`number`?a.buildMs:0),[D,O]=(0,A.useState)(!1),k=(0,A.useRef)(0),[M,N]=(0,A.useState)(!0),se=(0,A.useRef)(o||!!a?.showWebsite),P=(0,A.useMemo)(()=>{let e=$(b);if(e){let t=C(e);return i?{...t,isRetail:!0,industry:`Retail`}:t}return{...C(`example.com`),brand:``,userName:`there`,host:``,isRetail:i}},[b,i]),[F,I]=(0,A.useState)(P.description),L=P.userName===`there`?null:P.userName,R=!!S,B=He(R),V=P.brandTheme,ge=V?.useAssets?V.cover:null,we=V?.useAssets?V.logo:null;(0,A.useEffect)(()=>{o||u===`welcome`&&(se.current=!0,f(!1),ne(!0))},[u,o]),(0,A.useEffect)(()=>{if(o||D||u!==`generating`)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){E(W);let e=window.setTimeout(()=>d(`review`),600);return()=>window.clearTimeout(e)}let e=performance.now()-k.current;E(k.current);let t=window.setInterval(()=>{let n=performance.now()-e;E(n),n>=B.review&&(window.clearInterval(t),d(`review`))},100);return()=>window.clearInterval(t)},[u,o,D,B]),(0,A.useEffect)(()=>{if(o||u!==`checking`)return;let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=window.setTimeout(()=>{if(P.isRetail){d(`industry-confirm`);return}k.current=0,O(!1),E(0),N(!0),d(`generating`)},e?600:Te);return()=>window.clearTimeout(t)},[u,o,P.isRetail]);let H=(e=0)=>{k.current=e,O(!1),E(e),N(e===0),d(`generating`)},Be=()=>{if(u===`review`){O(!0),E(W),d(`generating`);return}(u===`generating`||u===`industry-confirm`||u===`checking`)&&(O(!1),E(0),w(null),d(`welcome`))},U=()=>{let e=$(b);e&&(x(e),I(C(e).description),w(null),E(0),N(!0),d(`checking`))},Ve=()=>{w(!0),H()},We=()=>{w(!1),H()},Ge=()=>{e?.({...P,description:F,retailAccepted:S,flow:S?`retail`:`default`})},Ke=()=>{e?.({...P,description:F,retailAccepted:null,flow:i?`retail`:`default`,skippedSetup:!0})},G=u===`welcome`,K=u===`industry-confirm`,q=u===`generating`||u===`review`,J=!c&&(K||q),Y=u===`review`?W:T,X=Math.round(Ue(u)*100),qe=u===`industry-confirm`?`Industry`:u===`generating`?`Customizing`:u===`review`?`Review`:`Website`,Z=c?`v12-1-site`:`v12-site`,Q=(0,j.jsxs)(le,{$modal:c,$anchorTop:J,role:c?`dialog`:void 0,"aria-modal":c?!0:void 0,"aria-labelledby":c?`v12-onboarding-title`:void 0,children:[G?null:(0,j.jsx)(ue,{value:X,size:`small`,"aria-label":`Setup progress`,"aria-valuetext":`${qe}, ${X}%`}),u===`welcome`?null:(0,j.jsx)(de,{$modal:c,onClick:Be,"aria-label":`Back`,size:`small`,children:(0,j.jsx)(ee,{})}),!G&&!q&&!K?(0,j.jsx)(z,{$modal:c,children:(0,j.jsx)(g,{role:`img`,"aria-label":`Zendesk`})}):null,(0,j.jsxs)(fe,{$welcome:G,$modal:c,$personalize:J,$wide:K,children:[u===`welcome`&&(0,j.jsx)(pe,{$modal:c,children:(0,j.jsxs)(me,{$modal:c,children:[(0,j.jsx)(z,{$modal:c,children:(0,j.jsx)(g,{role:`img`,"aria-label":`Zendesk`})}),(0,j.jsxs)(he,{children:[(0,j.jsx)(Ot,{id:`v12-onboarding-title`,firstName:L}),p?(0,j.jsx)(ye,{$show:!0,children:`Just add your website and we’ll customize your Trial with an Agent, knowledge, and tickets that are personal to your business.`}):null,te&&!p?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(_e,{children:l&&P.brand?`We\u2019ll customize your trial for ${P.brand}.`:`We’ll customize your trial with an agent and knowledge.`}),(0,j.jsx)(ve,{"aria-hidden":`true`,children:(0,j.jsx)(h,{size:`22px`})})]}):null]}),(0,j.jsxs)(be,{$show:p,children:[(0,j.jsxs)(m,{children:[(0,j.jsx)(m.Label,{htmlFor:Z,children:`Your website`}),(0,j.jsx)(_,{id:Z,value:b,onChange:e=>x(e.target.value),placeholder:`swiftfinance.io`,autoFocus:p,onKeyDown:e=>{e.key===`Enter`&&$(b)&&U()}})]}),l?(0,j.jsx)(xe,{children:`We found this website from your sign-up details, but you can edit it.`}):null]}),(0,j.jsxs)(Se,{$show:p,children:[(0,j.jsx)(y,{isPrimary:!0,isStretched:!0,disabled:!$(b),onClick:U,children:`Continue`}),(0,j.jsx)(Ce,{children:(0,j.jsx)(y,{isBasic:!0,onClick:Ke,children:`I don’t have a website`})})]})]})}),u===`checking`&&(0,j.jsxs)(Ee,{role:`status`,"aria-live":`polite`,children:[(0,j.jsxs)(De,{children:[(0,j.jsx)(h,{size:`22px`,delayMS:0}),(0,j.jsx)(Oe,{id:`v12-onboarding-title`,children:`Checking your website`})]}),(0,j.jsxs)(ke,{children:[`Reading `,$(b),` to see what your business does.`]})]}),u===`industry-confirm`&&(0,j.jsx)(mt,{children:(0,j.jsxs)(ht,{children:[(0,j.jsx)(z,{children:(0,j.jsx)(g,{role:`img`,"aria-label":`Zendesk`})}),(0,j.jsx)(gt,{children:(0,j.jsxs)(bt,{$retail:!0,children:[(0,j.jsxs)(Ae,{children:[(0,j.jsxs)(je,{children:[(0,j.jsx)(Me,{children:`Based on your website`}),(0,j.jsxs)(Ne,{id:`v12-onboarding-title`,children:[`Your business is in `,(0,j.jsx)(Pe,{children:`retail`}),`.`]})]}),(0,j.jsxs)(Fe,{children:[(0,j.jsx)(Le,{children:`Does that sound right?`}),(0,j.jsx)(Re,{children:`If so, Zendesk can automate returns, order tracking, and other common requests.`}),(0,j.jsxs)(ze,{children:[(0,j.jsx)(y,{isPrimary:!0,onClick:Ve,children:`Yes, set up for retail`}),(0,j.jsx)(y,{isBasic:!0,onClick:We,children:`No, skip retail setup`})]})]})]}),(0,j.jsx)(Ie,{children:(0,j.jsx)(`img`,{src:``+new URL(`retail-confirm-zClBoN-a.jpg`,import.meta.url).href,alt:``,width:336,height:218})})]})})]})}),(u===`generating`||u===`review`)&&(0,j.jsx)(mt,{children:(0,j.jsxs)(ht,{children:[(0,j.jsx)(z,{children:(0,j.jsx)(g,{role:`img`,"aria-label":`Zendesk`})}),(0,j.jsxs)(gt,{children:[(0,j.jsx)(_t,{children:R?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(vt,{id:`v12-onboarding-title`,children:[u===`review`?null:(0,j.jsx)(v,{"aria-hidden":`true`}),(0,j.jsx)(`span`,{children:u===`review`?`Your trial is ready`:P.brand?`Customizing your trial for ${P.brand}`:`Customizing your trial`})]}),(0,j.jsx)(yt,{$subtle:!0,children:u===`review`?`See how Zendesk delivers faster resolutions and better outcomes.`:`This takes about a minute. Everything comes from your website.`})]}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(vt,{id:`v12-onboarding-title`,children:[(0,j.jsx)(v,{"aria-hidden":`true`}),(0,j.jsx)(`span`,{children:u===`review`?P.brand?`Your trial is ready for ${P.brand}`:`Your trial is ready`:`Customizing your trial`})]}),(0,j.jsx)(yt,{children:u===`review`?`See how Zendesk delivers faster resolutions and better outcomes.`:`This takes about a minute. Everything comes from your website.`})]})}),(0,j.jsxs)(bt,{$retail:R,children:[(0,j.jsx)(pt,{profile:P,t:Y,standalone:!0,complete:u===`review`,retail:R,onContinue:u===`review`?Ge:void 0}),(0,j.jsx)(Dt,{profile:P,logoSrc:we,brandTheme:V,crawlSrc:ge,t:Y,retail:R})]})]})]})})]},u===`generating`||u===`review`?`build`:u)]});return c?(0,ae.createPortal)((0,j.jsx)(ce,{children:Q}),document.body):Q}var At=s`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({theme:e})=>E(e,`canvas`)};
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`,jt=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>E(e,`canvas`)};
`,Mt=e.header`
  flex-shrink: 0;
`,Nt=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,Pt=e.nav`
  display: flex;
  flex-shrink: 0;
`,Ft=e.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({theme:e})=>E(e,`canvas`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  /* Shared V7 launchpad shell defaults to white; keep the page fill as bg-subtle. */
  & > article {
    background: ${({theme:e})=>E(e,`canvas`)};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,It=[],Lt=[{after:`knowledge`,task:{id:`retail-skills`,title:`Automate retail requests`,description:`Your AI agent can track orders, start returns, and answer sizing questions.`,actions:[{label:`Review retail skills`,icon:M,variant:`primary`}]}}];function Rt({flow:e=`default`}){let t=typeof window<`u`?ie(window.location.search):null,n=t?.stage===`launchpad`,[r,i]=(0,A.useState)(n?`launchpad`:`onboarding`),[a,o]=(0,A.useState)(()=>n?C(e===`retail`?re:`swiftfinance.io`):null),[s,c]=(0,A.useState)(!!t?.launchpad?.showAgentDock),[l,u]=(0,A.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[ee,m]=(0,A.useState)(0),[h,g]=(0,A.useState)(`admin-center`),[_,v]=(0,A.useState)(!1),[y,x]=(0,A.useState)(!0),[S,w]=(0,A.useState)(!1),T=e=>{o(e),i(`launchpad`),u(!0),w(!0),c(!0)},E=()=>{c(!1),w(!1)},M=()=>c(!0);return r===`onboarding`?(0,j.jsxs)(b,{children:[(0,j.jsx)(At,{}),(0,j.jsx)(kt,{flow:e,onComplete:T})]}):(0,j.jsxs)(b,{children:[(0,j.jsx)(At,{}),(0,j.jsxs)(jt,{children:[(0,j.jsx)(Mt,{children:(0,j.jsx)(f,{currentProduct:h,onProductChange:e=>{g(e),m(0),v(!1)}})}),(0,j.jsxs)(Nt,{children:[(0,j.jsxs)(Pt,{"aria-label":`Admin Center`,children:[(0,j.jsx)(d,{currentProduct:h,activeNavItem:ee,setActiveNavItem:m,isSubnavExpanded:_,setIsSubnavExpanded:v}),h===`knowledge`&&_&&(0,j.jsx)(p,{}),h===`ai-agents`&&_&&(0,j.jsx)(te,{})]}),(0,j.jsx)(Ft,{id:`launchpad-main`,tabIndex:-1,children:(0,j.jsx)(ne,{topSectionReady:!0,hideCopilot:!0,profile:a,initialDone:It,extraTasks:a?.flow===`retail`?Lt:null,agentViewLabel:`View AI agent`,onViewAgent:M,welcomeActive:s,essentialsHeading:a?.brand?`Review setup for ${a.brand}`:`Review your setup`})}),y?(0,j.jsx)(O,{onClose:()=>x(!1)}):null]}),l&&a?(0,j.jsx)(k,{hidden:s,onClick:M,clearCopilot:y}):null,s&&a?(0,j.jsx)(D,{profile:a,entrance:S,onClose:E,onDone:E}):null]})]})}export{Rt as t};