import{a as e,c as t,d as n,i as r,l as i,n as a,t as o}from"./jsx-runtime-DnFORT_7.js";import{t as s}from"./Modal-COe_sM9L.js";import{i as c,n as l,r as u,t as d}from"./circle-check-fill-DSxjNI15.js";import{t as f}from"./Skeleton-Du-Pkl01.js";import{n as p,t as m}from"./logo-zendesk-fill-CtHQhL69.js";import{t as h}from"./Button-rE7GCG4j.js";import{n as g,t as ee}from"./chevron-horizontal-fill-CTmS7BTs.js";import{a as te,i as _,n as v,r as ne,t as y}from"./gear-fill-B_Ng6a2S.js";import{t as b}from"./Tag-7kSDB71R.js";import{a as x,i as S,n as C,r as re,t as w}from"./flora-CDh_A5F9.js";var T=n(i(),1),ie=n(t(),1),E=[{id:`01-welcome-title`,label:`01 — Welcome · title`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!1}},{id:`02-welcome-subline`,label:`02 — Welcome · subline + spinner`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!0,showWebsite:!1}},{id:`03-welcome-form-enter`,label:`03 — Welcome · form entering`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!0}},{id:`04-welcome-form`,label:`04 — Welcome · website form`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!0}},{id:`05-setup-skeleton-loading-1`,label:`05 — Setup · opening the website`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:800}},{id:`06-setup-snapshot`,label:`06 — Setup · snapshot captured, reading pages`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:3200}},{id:`07-setup-snapshot-overlay`,label:`07 — Setup · company identified`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:5e3}},{id:`08-setup-card-1-loading-2`,label:`08 — Setup · drafting knowledge (2 of 3)`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:10800}},{id:`09-setup-card-2-loading-3`,label:`09 — Setup · training the agent`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:16600}},{id:`10-setup-cards-3`,label:`10 — Setup · writing the first ticket`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:2e4}},{id:`11-review`,label:`11 — Review · profile + Test your AI agent`,stage:`onboarding`,onboarding:{step:`review`}},{id:`12-launchpad-floater`,label:`12 — Launchpad · floater`,stage:`launchpad`,launchpad:{showFloater:!0,showAgentDock:!1,showConfetti:!1}},{id:`13-launchpad-agent`,label:`13 — Launchpad · agent dock`,stage:`launchpad`,launchpad:{showFloater:!0,showAgentDock:!0,showConfetti:!1}}];function ae(e=``){try{let t=new URLSearchParams(e).get(`v11Frame`);return t&&E.find(e=>e.id===t)||null}catch{return null}}var D=o(),oe=`swiftfinance.io`,O=a`
  from { opacity: 0; transform: translateY(12px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,k=a`
  from { opacity: 0; }
  to { opacity: 1; }
`,A=a`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,j=a`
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
`,M=a`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,se=a`
  from {
    grid-template-rows: 0fr;
    margin-top: 0;
    opacity: 0;
  }
  to {
    grid-template-rows: 1fr;
    margin-top: 24px;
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
  animation: ${k} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,le=e.div`
  min-height: 100dvh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 36px;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: ${({theme:e})=>w(e,`canvas`)};
  color: ${({theme:e})=>w(e,`titleFg`)};
  position: relative;
  overflow: hidden;
  font-family: ${({theme:e})=>e?.fonts?.system||`system-ui, sans-serif`};

  /* The setup card grows as rows complete; pin it so the title doesn't drift. */
  ${({$anchorTop:e,$modal:t})=>e&&!t&&r`
      justify-content: flex-start;
      padding-top: clamp(32px, 6vh, 72px);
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
      animation: ${A} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,N=a`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`,P=a`
  0%, 100% { opacity: 0.85; transform: scale(1, 1); }
  50% { opacity: 1; transform: scale(1.04, 1.18); }
`,ue=a`
  0% { opacity: 0; transform: scaleY(0.9); }
  35% { opacity: 1; transform: scaleY(1.12); }
  100% { opacity: 0; transform: scaleY(1); }
`,de=e.div`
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
`,F=e.div`
  position: absolute;
  inset: 0;
  transform: translateY(100%);
  animation: ${N} 1.6s cubic-bezier(0.45, 0.05, 0.2, 1) 0.35s forwards;

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    animation: none;
  }
`,I=e.div`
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
  animation: ${P} 4.5s ease-in-out 1.95s infinite;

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

  ${({$swell:e})=>e&&r`
      &::after {
        animation: ${ue} 2s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      animation: none;
    }
  }
`;function fe({$modal:e,$swell:t}){return(0,D.jsx)(de,{$modal:e,"aria-hidden":`true`,children:(0,D.jsx)(F,{children:(0,D.jsx)(I,{$swell:t})})})}var L=e.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: ${({theme:e})=>w(e,`titleFg`)};
  padding: 0 0 16px;
  flex-shrink: 0;

  svg {
    width: 32px;
    height: 32px;
  }
`,pe=e(te)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 5;
  margin: 0;

  &&,
  && > div,
  && > div > div {
    height: 4px;
    border-radius: 0;
  }

  && > div > div {
    transition: width 0.6s ease-out;
  }

  @media (prefers-reduced-motion: reduce) {
    && > div > div {
      transition: none;
    }
  }
`,me=e(g)`
  position: absolute !important;
  z-index: 3;
  top: ${({$modal:e})=>e?`12px`:`16px`};
  left: ${({$modal:e})=>e?`12px`:`24px`};
`,he=e.div`
  position: relative;
  z-index: 1;
  width: 100%;
  /* Welcome: 640px so longer first names don’t wrap the title. Setup/review: 960. */
  max-width: ${({$modal:e,$wide:t,$welcome:n})=>e?`420px`:t?`960px`:n?`640px`:`480px`};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-top: ${({$welcome:e,$modal:t})=>e||t?`0`:`clamp(8px, 3vh, 24px)`};
  /* Fullscreen: hug content so the page can vertically center the UI. */
  flex: ${({$welcome:e,$modal:t})=>e&&t?1:`none`};
  min-height: ${({$welcome:e,$modal:t})=>e&&t?`400px`:`auto`};
  animation: ${({$welcome:e})=>e?`none`:O} 0.45s
    cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ge=e.div`
  position: relative;
  width: 100%;
  flex: ${({$modal:e})=>e?1:`none`};
  min-height: ${({$modal:e})=>e?`400px`:`auto`};
  display: flex;
  flex-direction: column;
  justify-content: center;
`,_e=e.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-sizing: border-box;
  padding: ${({$modal:e})=>e?`0`:`0 16px`};
  width: 100%;
  margin: 0 auto;
  gap: 0;

  > :first-child {
    animation: ${j} 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
  }

  @media (prefers-reduced-motion: reduce) {
    > :first-child {
      animation: none;
    }
  }
`,ve=e.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`,R=e.h1`
  margin: 0;
  ${C.h1}
  color: ${({theme:e})=>w(e,`titleFg`)};
  text-wrap: balance;

  @media (max-width: 380px) {
    text-wrap: balance;
  }
`,z=e.span`
  display: inline-block;
  animation: ${j} 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${({$delay:e})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ye=e.p`
  margin: 16px 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({theme:e})=>w(e,`bodyFg`)};
  white-space: nowrap;
  max-width: none;
  overflow: hidden;
  max-height: ${({$hide:e})=>e?`0`:`4.5em`};
  opacity: ${({$hide:e})=>+!e};
  transform: translateY(${({$hide:e})=>e?`-6px`:`0`});
  animation: ${M} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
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
`,be=e.div`
  margin-top: 18px;
  flex-shrink: 0;
  animation: ${M} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,xe=e.p`
  margin: ${({$show:e})=>e?`8px 0 0`:`0`};
  max-width: 100%;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({theme:e})=>w(e,`bodyFg`)};
  text-align: center;
  text-wrap: balance;
  opacity: ${({$show:e})=>+!!e};
  max-height: ${({$show:e})=>e?`6em`:`0`};
  overflow: hidden;
  transform: translateY(${({$show:e})=>e?`0`:`6px`});
  ${({$show:e})=>e&&r`
      animation: ${j} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.68s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
    transform: none;
    max-height: ${({$show:e})=>e?`6em`:`0`};
  }
`,Se=e.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  /* Section break: title cluster → field (Flora 8×3) */
  margin-top: ${({$show:e})=>e?`24px`:`0`};
  pointer-events: ${({$show:e})=>e?`auto`:`none`};

  > * {
    opacity: 0;
    transform: translateY(12px);
  }

  ${({$show:e})=>e&&r`
      > * {
        animation: ${j} 0.75s cubic-bezier(0.16, 1, 0.3, 1) both;
      }

      > *:nth-child(1) {
        animation-delay: 0.8s;
      }
      > *:nth-child(2) {
        animation-delay: 0.96s;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    > * {
      opacity: ${({$show:e})=>+!!e};
      transform: none;
      animation: none !important;
    }
  }
`,Ce=e.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin-top: ${({theme:e})=>e.space.sm};
`,B=e.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: ${({$modal:e})=>e?`0`:`0 16px`};
  text-align: center;
`,we=e.h1`
  margin: 0;
  ${C.h1}
  color: ${({theme:e})=>w(e,`titleFg`)};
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
`,Te=e.p`
  margin: 8px auto 0;
  max-width: 100%;
  ${C.md}
  color: ${({theme:e})=>w(e,`bodyFg`)};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({$reserve:e})=>e?`hidden`:`visible`};
`,Ee=e.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  /* Follows the ready header, so the button lands as the checks confirm. */
  ${({$reveal:e})=>e&&r`
      display: grid;
      overflow: hidden;
      animation: ${se} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;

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
`,De=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  box-sizing: border-box;
`,Oe=e.div`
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
`,V=e(f)`
  display: block;
`;function H({size:e=16,color:t=`foreground.primary`,label:n=`Loading`,decorative:r=!1}){return(0,D.jsx)(u,{size:`${e}px`,color:t,role:r?void 0:`status`,"aria-label":r?void 0:n,"aria-hidden":r?!0:void 0})}var U={snapshot:2400,identity:4200,industry:7400,about:6e3,knowledge:{start:7200,artifacts:[9e3,10400,11800],done:12600},agent:{start:13200,artifacts:[16200,17400],done:18e3},ticket:{start:18600,artifacts:[],done:22200},views:{start:22800,artifacts:[],done:25800},review:26400},W={...U,skills:{start:18600,artifacts:[19800,20600,21400],done:22e3},ticket:{start:22600,artifacts:[],done:26200},views:{start:26800,artifacts:[],done:29800},review:30400},ke=e=>e?W:U,G=2**53-1;function Ae(e){return e===`review`?1:e===`generating`||e===`industry-confirm`?2/3:1/3}var je=a`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`,Me=a`
  0%,
  92% { opacity: 0.85; }
  100% { opacity: 0; }
`,Ne=e.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({$modal:e,$hero:t})=>t?`0`:e?`16px`:`24px`};
  border: ${({theme:e,$hero:t})=>t?`none`:`1px solid ${w(e,`border`)}`};
  border-radius: 12px;
  background: ${({theme:e})=>w(e,`surface`)};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  text-align: left;
  margin-top: ${({$flush:e})=>e?`0`:`24px`};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: ${({$hero:e})=>e?`396px`:`0`};
`,Pe=e.div`
  position: absolute;
  inset: 0;
  background: ${({theme:e})=>w(e,`surface`)};
`,K=e.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: ${({theme:e})=>w(e,`surface`)};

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
    background: ${({theme:e})=>`linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${w(e,`success`)} 12%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({theme:e})=>`color-mix(in srgb, ${w(e,`success`)} 40%, transparent)`};
    filter: blur(0.4px);
    opacity: ${({$scanning:e})=>e?.85:0};
    transition: opacity 0.4s ease;
    ${({$scanning:e})=>e&&r`
        /* Two slower passes, then the band stays hidden. */
        animation:
          ${je} 2.1s ease-in-out 2 forwards,
          ${Me} 4.2s linear forwards;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      display: none;
    }
  }
`,Fe=e(b)`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 4;
  display: ${({$show:e})=>e?`inline-flex`:`none`};
  max-width: calc(100% - 24px);
  background-color: ${({theme:e})=>w(e,`titleFg`)};
  color: ${({theme:e})=>w(e,`onEmphasis`)};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.16);
  transition: none;
`,q=e.div`
  position: relative;

  > :not([data-bone]) {
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.45s ease;
  }
`,J=e(V)`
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
`,Y=e(q)`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(10, 13, 14, 0.18);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(8px);
`,Ie=e.span`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({theme:e,$accent:t})=>t||w(e,`emphasis`)};
  color: ${({theme:e})=>w(e,`onEmphasis`)};
  box-shadow: 0 4px 12px rgba(10, 13, 14, 0.12);
  ${C.xxl}
  font-weight: 600;

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }
`,X=e.h2`
  margin: 16px 0 0;
  ${C.xxl}
  font-weight: 600;
  color: ${({theme:e})=>w(e,`titleFg`)};
`,Z=e.p`
  margin: 4px 0 0;
  ${C.md}
  color: ${({theme:e})=>w(e,`labelFg`)};
`,Le=e.div`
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

  ${X} {
    margin-top: 10px;
  }
`;function Q({profile:e,logoSrc:t,brandTheme:n,crawlSrc:r,t:i=G,snapshot:a=!0,timeline:o=U,allowScan:s=!0}){let c=[e.host,e.industry].filter(Boolean).join(` · `),l=e.host||`your website`,u=i>=U.snapshot,d=i>=U.identity,f=i>=o.review,p=u?f?null:`Reading your website to personalize your trial`:`Opening ${l}`,m=(0,D.jsx)(Ie,{$accent:n?.accent,$logoScale:n?.logoScale??1,"aria-hidden":`true`,children:t?(0,D.jsx)(`img`,{src:t,alt:``}):e.logoInitial}),h=(0,D.jsxs)(D.Fragment,{children:[a?(0,D.jsxs)(Y,{$ready:d,children:[m,d?null:(0,D.jsx)(J,{"data-bone":!0,$fill:!0,"aria-hidden":`true`})]}):m,(0,D.jsxs)(q,{$ready:d,children:[(0,D.jsx)(X,{children:e.brand}),d?null:(0,D.jsx)(J,{"data-bone":!0,"aria-hidden":`true`,style:{height:16,width:`48%`,marginTop:8}})]}),c?(0,D.jsxs)(q,{$ready:d,children:[(0,D.jsx)(Z,{children:c}),d?null:(0,D.jsx)(J,{"data-bone":!0,"aria-hidden":`true`,style:{height:10,width:`70%`,marginTop:2}})]}):null]});return a?(0,D.jsxs)(Pe,{children:[(0,D.jsxs)(K,{$ready:u,$scanning:s&&u&&!f,children:[!u||!r?(0,D.jsx)(V,{style:{position:`absolute`,inset:0,height:`auto`,borderRadius:0}}):null,r?(0,D.jsx)(`img`,{src:r,alt:`${l} homepage`}):null,(0,D.jsx)(Fe,{size:`medium`,$show:!!p,"aria-live":`polite`,children:p})]}),(0,D.jsx)(Le,{children:h})]}):h}var Re=a`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  30% { box-shadow: 0 12px 32px rgba(10, 13, 14, 0.1), 0 0 0 5px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 14px transparent; }
`,ze=a`
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
`,Be=a`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`,Ve=a`
  0% { transform: scale(1); }
  40% { transform: scale(1.28); }
  100% { transform: scale(1); }
`,He=a`
  0% { opacity: 0.7; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
`,Ue=a`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,We=e.div`
  --ack: ${({theme:e})=>w(e,`successBorder`)};
  --sheen: ${({theme:e})=>w(e,`successSoft`)};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: ${({$standalone:e})=>e?`0`:`24px`};
  padding: 16px;
  border-radius: 12px;
  background: ${({theme:e,$standalone:t})=>t?w(e,`surface`):w(e,`recessed`)};
  border: 1px solid ${({theme:e,$standalone:t})=>t?w(e,`border`):`transparent`};
  box-shadow: ${({$standalone:e})=>e?`0 8px 24px rgba(10, 13, 14, 0.06)`:`none`};
  text-align: left;
  ${({$standalone:e})=>e&&r`
      height: 100%;
      display: flex;
      flex-direction: column;
    `}
  ${({$complete:e})=>e&&r`
      animation: ${Re} 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;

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
        animation: ${ze} 1.1s cubic-bezier(0.45, 0, 0.2, 1) 0.45s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`,Ge=e.span`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  animation: ${Be} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid ${({theme:e})=>w(e,`success`)};
    opacity: 0;
    animation: ${He} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`,Ke=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: ${({theme:e})=>w(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({theme:e,$complete:t})=>w(e,t?`success`:`setup`)};
  }
`,qe=e.span`
  display: contents;

  > * {
    animation: ${Ue} 0.35s ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`,Je=e.span`
  display: inline-flex;
  animation: ${Be} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  ${({$confirmDelay:e})=>e!==void 0&&r`
      animation: ${Ve} 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${e}ms both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ye=e.h3`
  margin: 0;
  flex: 1;
  ${C.md}
  font-weight: 600;
  color: ${({theme:e})=>w(e,`titleFg`)};
`,Xe=e.span`
  ${C.sm}
  color: ${({theme:e})=>w(e,`labelFg`)};
  font-variant-numeric: tabular-nums;
`,Ze=e.ul`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,Qe=e.li`
  display: grid;
  flex: 1;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 12px;
  /* Content stays centered in the stretched row; the check sits on the title line. */
  align-content: center;
  align-items: start;
  padding: ${({theme:e})=>`${e.space.base*4}px`};
  border-radius: ${({theme:e})=>e.borderRadii.md};
  background: ${({theme:e,$standalone:t})=>t?w(e,`recessed`):w(e,`surface`)};
  opacity: ${({$state:e})=>e===`pending`?.55:1};
  transition: opacity 0.4s ease;
`,$e=e.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,et=e.span`
  ${C.md}
  font-weight: 600;
  color: ${({theme:e})=>w(e,`titleFg`)};
  /* One line in every state, so rows never change height mid-sequence. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,tt=e.span`
  ${C.sm}
  color: ${({theme:e})=>w(e,`labelFg`)};
  /* Holds its line while loading so the row doesn't grow when it finishes. */
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};
  ${({$hidden:e})=>!e&&r`
      animation: ${M} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,nt=e.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>w(e,`success`)};

  svg {
    width: 20px;
    height: 20px;
  }
`,rt=e.span`
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({theme:e})=>w(e,`border`)};
`,it=e.ul`
  display: grid;
  grid-template-columns: ${({$columns:e})=>e>1?`repeat(${e}, minmax(0, 1fr))`:`minmax(0, 1fr)`};
  justify-items: start;
  gap: ${({theme:e})=>e.space.xs};
  margin: ${({theme:e})=>e.space.sm} 0 0;
  padding: 0;
  list-style: none;
`,at=e.li`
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
  border: 1px solid ${({theme:e,$pending:t})=>t?`transparent`:w(e,`border`)};
  background: ${({theme:e,$pending:t})=>t?`transparent`:w(e,`surface`)};
  ${C.sm}
  color: ${({theme:e})=>w(e,`titleFg`)};
  animation: ${({$pending:e})=>e?`none`:M} 0.4s
    cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: ${({$delay:e=0})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ot=e.span`
  display: flex;
  flex-direction: ${({$block:e})=>e?`column`:`row`};
  gap: ${({$block:e})=>e?`2px`:`0`};
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};

  strong {
    font-weight: 600;
  }
`,st=e(V)`
  position: absolute;
  inset: 0;
  height: auto;
  border-radius: inherit;
`,ct=e.span`
  color: ${({theme:e})=>w(e,`labelFg`)};
`;function lt(e,t=!1){let n=e.brand||`your business`,r=e.host||`your website`,i=e.agentName||`Your AI agent`,a=t?[{id:`skills`,title:`Retail skills`,waiting:`Automates your most common retail requests`,loading:`Creating starter retail skills…`,done:`Retail skills to automate 35% of your contacts`,artifacts:S.map(e=>({text:e.replace(/[\u201c\u201d"]/g,``)}))}]:[];return[{id:`knowledge`,Icon:ne,title:`Knowledge base`,waiting:`Starts after we read ${r}`,loading:`Adding ${r} to your knowledge base\u2026`,done:`${r} added as a knowledge source`,artifacts:[]},{id:`agent`,Icon:_,title:`AI agent`,waiting:`Learns from your knowledge base`,loading:`Training ${i}\u2026`,done:`${i} is ready to answer`,artifacts:[]},...a,{id:`ticket`,Icon:v,title:`First ticket`,waiting:`Uses what your agent knows about ${n}`,loading:`Writing a sample ${n} ticket\u2026`,done:`A sample ticket from a ${n} customer`,artifacts:[]},{id:`views`,Icon:y,title:`Views & Custom fields`,waiting:`Set up after your first ticket`,loading:`Setting up views and Custom fields for ${n}\u2026`,done:`Views and Custom fields configured for ${n}`,artifacts:[]}]}function ut(e,t,n,r=U){let i=r[e];if(n>=i.done)return{state:`done`,revealed:t};if(n<i.start)return{state:`pending`,revealed:0};let a=i.artifacts.filter(e=>n>=e).length;return{state:`loading`,revealed:Math.min(a,t)}}function dt({profile:e,t=G,standalone:n=!1,complete:r=!1,retail:i=!1}){let a=ke(i),o=lt(e,i).map(e=>({...e,...ut(e.id,e.artifacts.length,t,a)})),s=o.filter(e=>e.state===`done`).length;return(0,D.jsxs)(We,{$standalone:n,$complete:r,children:[(0,D.jsxs)(Ke,{$complete:r,children:[r?(0,D.jsxs)(qe,{children:[(0,D.jsx)(Ge,{children:(0,D.jsx)(d,{"aria-hidden":`true`})}),(0,D.jsx)(Ye,{children:`Your trial is ready`})]},`ready`):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(l,{"aria-hidden":`true`}),(0,D.jsx)(Ye,{children:e.brand?`Personalizing trial for ${e.brand}`:`Personalizing your trial`})]}),(0,D.jsxs)(Xe,{"aria-live":`polite`,children:[s,` of `,o.length]})]}),(0,D.jsx)(Ze,{children:o.map((e,t)=>{let{state:i,revealed:a}=e;return(0,D.jsxs)(Qe,{$state:i,$standalone:n,children:[(0,D.jsx)(nt,{children:i===`done`?(0,D.jsx)(Je,{$confirmDelay:r?180+t*110:void 0,children:(0,D.jsx)(d,{"aria-label":`Done`})},r?`confirmed`:`done`):i===`loading`?(0,D.jsx)(H,{size:16,label:e.loading}):(0,D.jsx)(rt,{"aria-hidden":`true`})}),(0,D.jsxs)($e,{children:[(0,D.jsx)(et,{children:i===`done`?e.done:i===`loading`?e.loading:e.waiting}),e.note?(0,D.jsx)(tt,{$hidden:i!==`done`,"aria-hidden":i!==`done`||void 0,children:e.note}):null,e.artifacts.length?(0,D.jsx)(it,{$columns:e.artifacts.some(e=>e.block)||e.artifacts.length!==2?1:2,children:e.artifacts.map((e,t)=>{let n=t<a;return(0,D.jsxs)(at,{$block:e.block,$pending:!n,title:n?e.text:void 0,"aria-hidden":!n||void 0,children:[(0,D.jsxs)(ot,{$block:e.block,$hidden:!n,children:[e.block?(0,D.jsx)(`strong`,{children:e.text}):e.text,e.meta?(0,D.jsx)(ct,{children:e.block?e.meta:(0,D.jsxs)(D.Fragment,{children:[` · `,e.meta]})}):null]}),n?null:(0,D.jsx)(st,{"aria-hidden":`true`})]},e.text)})}):null]})]},e.id)})})]})}function $(e){return String(e).trim().replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]}function ft({firstName:e,id:t}){let n=(e?`Welcome to your trial, ${e}`:`Welcome to your trial`).split(` `);return(0,D.jsx)(R,{id:t,children:n.map((e,t)=>(0,D.jsxs)(z,{$delay:420+t*70,children:[e,t<n.length-1?`\xA0`:``]},`${e}-${t}`))})}function pt({onComplete:e,presentation:t=`fullscreen`,flow:n=`default`,suggestedWebsiteUrl:r}){let i=n===`retail`,a=typeof window<`u`?ae(window.location.search)?.onboarding:null,o=!!a,s=r===void 0?i?re:oe:r,l=t===`modal`,d=!!(s&&$(s)),[f,g]=(0,T.useState)(a?.step||`welcome`),[te,_]=(0,T.useState)(o?!!a?.showSubline:!1),[v,ne]=(0,T.useState)(!o||!!a?.showWebsite),[y,b]=(0,T.useState)(d?$(s):oe),[S,C]=(0,T.useState)(o&&i&&a?.step===`review`?!0:null),[w,E]=(0,T.useState)(typeof a?.buildMs==`number`?a.buildMs:0),[O,k]=(0,T.useState)(!1),A=(0,T.useRef)(0),[j,M]=(0,T.useState)(!0),se=(0,T.useRef)(o||!!a?.showWebsite),N=(0,T.useMemo)(()=>{let e=$(y);if(e){let t=x(e);return i?{...t,isRetail:!0,industry:`Retail`}:t}return{...x(`example.com`),brand:``,userName:`there`,host:``,isRetail:i}},[y,i]),[P,ue]=(0,T.useState)(N.description),de=N.userName===`there`?null:N.userName,F=!!S,I=ke(F),R=N.brandTheme,z=R?.useAssets?R.cover:null,V=R?.useAssets?R.logo:null;(0,T.useEffect)(()=>{o||f===`welcome`&&(se.current=!0,_(!1),ne(!0))},[f,o]),(0,T.useEffect)(()=>{if(o||O||f!==`generating`)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){E(G);let e=window.setTimeout(()=>g(`review`),600);return()=>window.clearTimeout(e)}let e=performance.now()-A.current;E(A.current);let t=window.setInterval(()=>{let n=performance.now()-e;E(n),n>=I.review&&(window.clearInterval(t),g(`review`))},100);return()=>window.clearInterval(t)},[f,o,O,I]);let H=(e=0)=>{A.current=e,k(!1),E(e),M(e===0),g(`generating`)},U=()=>{if(f===`review`){k(!0),E(G),g(`generating`);return}(f===`generating`||f===`industry-confirm`)&&(k(!1),E(0),C(null),g(`welcome`))},W=()=>{let e=$(y);if(e){if(b(e),ue(x(e).description),C(null),N.isRetail){E(0),M(!0),g(`industry-confirm`);return}H()}},je=()=>{C(!0),H()},Me=()=>{C(!1),H()},Pe=()=>{e?.({...N,description:P,retailAccepted:S,flow:S?`retail`:`default`})},K=f===`welcome`,Fe=f===`industry-confirm`,q=f===`generating`||f===`review`,J=f===`review`?G:w,Y=Math.round(Ae(f)*100),Ie=f===`industry-confirm`?`Industry`:f===`generating`?`Customizing`:f===`review`?`Review`:`Website`,X=l?`v11-1-site`:`v11-site`,Z=(0,D.jsxs)(le,{$modal:l,$anchorTop:q&&!l,role:l?`dialog`:void 0,"aria-modal":l?!0:void 0,"aria-labelledby":l?`v11-onboarding-title`:void 0,children:[(0,D.jsx)(fe,{$modal:l,$swell:f===`review`}),(0,D.jsx)(pe,{value:Y,size:`small`,"aria-label":`Setup progress`,"aria-valuetext":`${Ie}, ${Y}%`}),f===`welcome`?null:(0,D.jsx)(me,{$modal:l,onClick:U,"aria-label":`Back`,size:`small`,children:(0,D.jsx)(ee,{})}),K?null:(0,D.jsx)(L,{$modal:l,children:(0,D.jsx)(m,{role:`img`,"aria-label":`Zendesk`})}),(0,D.jsxs)(he,{$welcome:K||Fe,$modal:l,$wide:!l&&q,children:[f===`welcome`&&(0,D.jsx)(ge,{$modal:l,children:(0,D.jsxs)(_e,{$modal:l,children:[(0,D.jsx)(L,{$modal:l,children:(0,D.jsx)(m,{role:`img`,"aria-label":`Zendesk`})}),(0,D.jsxs)(ve,{children:[(0,D.jsx)(ft,{id:`v11-onboarding-title`,firstName:de}),(0,D.jsx)(xe,{$modal:l,$show:v,children:`Just add your website and we’ll customize your Trial with an Agent, knowledge, and tickets that are personal to your business.`})]}),te&&!v&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(ye,{children:d&&N.brand?`We\u2019ll customize your trial for ${N.brand}.`:`We’ll customize your trial with an agent and knowledge.`}),(0,D.jsx)(be,{"aria-hidden":`true`,children:(0,D.jsx)(u,{size:`22px`})})]}),(0,D.jsxs)(Se,{$modal:l,$show:v,children:[(0,D.jsxs)(p,{children:[(0,D.jsx)(p.Label,{hidden:!0,htmlFor:X,children:`Website`}),(0,D.jsx)(c,{id:X,value:y,onChange:e=>b(e.target.value),placeholder:`www.example.com`,autoFocus:v,onKeyDown:e=>{e.key===`Enter`&&$(y)&&W()}}),d?(0,D.jsx)(p.Hint,{children:`This site came from your account details, but you can edit if needed.`}):null]}),(0,D.jsx)(Ce,{$modal:l,children:(0,D.jsx)(Ee,{$modal:l,children:(0,D.jsx)(h,{isPrimary:!0,isStretched:!0,disabled:!$(y),onClick:W,children:`Continue`})})})]})]})}),f===`industry-confirm`&&(0,D.jsxs)(B,{$modal:l,children:[(0,D.jsxs)(we,{id:`v11-onboarding-title`,$modal:l,$pair:!0,children:[(0,D.jsx)(`span`,{children:`Based on your website, your business is in retail.`}),(0,D.jsx)(`span`,{children:`Does this look right?`})]}),(0,D.jsx)(Te,{$modal:l,children:`We’ll set you up with best-practice workflows for businesses in your industry.`}),(0,D.jsxs)(De,{$modal:l,children:[(0,D.jsx)(h,{isLink:!0,onClick:Me,children:`No, skip retail setup`}),(0,D.jsx)(h,{isPrimary:!0,onClick:je,children:`Yes, that’s correct`})]})]}),(f===`generating`||f===`review`)&&(0,D.jsxs)(B,{$modal:l,children:[(0,D.jsx)(we,{id:`v11-onboarding-title`,$modal:l,children:f===`generating`?N.brand?`Customizing your trial for ${N.brand}`:`Customizing your trial`:N.brand?`Here\u2019s what we know about ${N.brand}`:`Here’s what we know about you`}),f===`review`||!l?(0,D.jsx)(Te,{$modal:l,$reserve:f!==`review`,"aria-hidden":f!==`review`||void 0,children:S?`We’ll use it next for retail skills, knowledge, and your AI agent.`:`We’ll use it next for knowledge, tickets, and your AI agent.`}):null,l?(0,D.jsxs)(Ne,{$modal:l,children:[(0,D.jsx)(Q,{profile:{...N,description:P},logoSrc:V,brandTheme:R,t:J,snapshot:!1,timeline:I,allowScan:j}),(0,D.jsx)(dt,{profile:N,t:J,complete:f===`review`,retail:F})]}):(0,D.jsxs)(Oe,{$stretch:!0,children:[(0,D.jsx)(Ne,{$modal:l,$flush:!0,$hero:!0,children:(0,D.jsx)(Q,{profile:{...N,description:P},logoSrc:V,brandTheme:R,crawlSrc:z,t:J,timeline:I,allowScan:j})}),(0,D.jsx)(dt,{profile:N,t:J,standalone:!0,complete:f===`review`,retail:F})]}),f===`review`?(0,D.jsx)(Ee,{$modal:l,$reveal:!0,style:{width:`min(100%, 448px)`,margin:`24px auto 0`},children:(0,D.jsx)(h,{isPrimary:!0,isStretched:!0,onClick:Pe,children:`Test your AI agent`})}):null]})]},f===`generating`||f===`review`?`build`:f)]});return l?(0,ie.createPortal)((0,D.jsx)(ce,{children:Z}),document.body):Z}var mt=a`
  0% {
    opacity: 0;
    transform: scale(0.86);
  }
  65% {
    opacity: 1;
    transform: scale(1.06);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`,ht=a`
  0% {
    opacity: 0.2;
    transform: translateY(72px) scale(0.84);
    filter: blur(14px);
    box-shadow:
      0 40px 96px rgba(10, 13, 14, 0.3),
      0 0 0 0 color-mix(in srgb, var(--agent-accent) 0%, transparent);
  }
  58% {
    opacity: 1;
    transform: translateY(-7px) scale(1.018);
    filter: blur(0);
    box-shadow:
      0 32px 80px rgba(10, 13, 14, 0.26),
      0 0 0 14px color-mix(in srgb, var(--agent-accent) 18%, transparent);
  }
  76% {
    transform: translateY(2px) scale(0.996);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
    box-shadow:
      0 24px 64px rgba(10, 13, 14, 0.22),
      0 0 0 28px transparent;
  }
`,gt=a`
  0% {
    opacity: 0;
    transform: scale(0.72, 0.32);
  }
  62% {
    opacity: 1;
    transform: scale(1.08, 1.14);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`,_t=1e3,vt=e(s)`
  && {
    display: flex;
    flex-direction: column;
    width: min(544px, calc(100vw - 32px));
    height: 626px;
    max-height: calc(100vh - 48px);
    overflow: hidden;
    border-radius: ${({theme:e})=>e.borderRadii.lg};
    --agent-accent: ${({$accent:e})=>e||`#6929c4`};
    ${({$entrance:e})=>e&&r`
        animation: ${ht} 0.95s cubic-bezier(0.16, 1, 0.3, 1) both;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      animation: none;
    }
  }
`,yt=e(s.Header)`
  && {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    flex-shrink: 0;
    padding: 24px 56px 16px 24px;
    border-bottom: none;
    font-weight: inherit;
    background-color: ${({theme:e})=>w(e,`surface`)};
  }
`,bt=e.h2`
  margin: 0;
  ${C.xxl}
  font-weight: 600;
  color: ${({theme:e})=>w(e,`titleFg`)};
`,xt=e.p`
  margin: 0;
  ${C.md}
  color: ${({theme:e})=>w(e,`bodyFg`)};
`,St=e(s.Close)`
  && {
    top: 19px;
    right: 14px;
  }
`,Ct=e(s.Body)`
  && {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    height: auto;
    padding: 0;
    overflow: hidden;
    background: ${({theme:e})=>w(e,`chatBg`)};
  }
`,wt=e.div`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
  padding: 16px 24px;
  overflow-y: auto;
`,Tt=e.div`
  position: absolute;
  left: -12%;
  right: -12%;
  bottom: -14%;
  z-index: 0;
  height: 76%;
  pointer-events: none;
  background: radial-gradient(
    ellipse 76% 100% at 50% 100%,
    color-mix(in srgb, ${({$accent:e})=>e} 64%, transparent) 0%,
    color-mix(in srgb, ${({$accent:e})=>e} 38%, transparent) 36%,
    color-mix(in srgb, ${({$accent:e})=>e} 16%, transparent) 62%,
    transparent 90%
  );
  filter: blur(18px);

  ${({$entrance:e})=>e&&r`
      transform-origin: 50% 100%;
      animation: ${gt} 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.18s both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,Et=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  gap: 8px;
  align-items: flex-start;
`,Dt=e.div`
  position: relative;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: ${({$logo:e})=>e?`50%`:`8px`};
  background: ${({theme:e,$logo:t,$accent:n})=>t?n||w(e,`emphasis`):w(e,`agentBg`)};
  overflow: ${({$logo:e})=>e?`hidden`:`visible`};

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    object-position: center;
    display: block;
  }

  ${({$logo:e})=>e?``:`
  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${({theme:e})=>w(e,`onEmphasis`)};
    transform: translateY(-50%);
  }

  &::before {
    left: 9px;
  }

  &::after {
    right: 9px;
  }
`}
`,Ot=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,kt=e.span`
  ${C.sm}
  font-weight: 600;
  color: ${({theme:e})=>w(e,`bodyFg`)};
`,At=e.div`
  padding: 8px 12px;
  border-radius: 12px;
  background: ${({theme:e})=>w(e,`onEmphasis`)};
  ${C.md}
  color: ${({theme:e})=>w(e,`titleFg`)};
`,jt=e.div`
  position: relative;
  z-index: 1;
  flex: 1;
`,Mt=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
`,Nt=e(h)`
  && {
    /* Medium/Default: 14/20 regular, in the system face. Italic is the suggestion voice. */
    font-family: ${({theme:e})=>e.fonts.system};
    ${C.md}
    font-style: italic;
    font-weight: ${({theme:e})=>e.fontWeights.regular};
    /* Medium tracking. The theme has no letter-spacing token; -0.011em is -0.154px at 14px. */
    letter-spacing: -0.011em;
    font-feature-settings: 'liga' off, 'clig' off;
    color: ${({theme:e})=>w(e,`titleFg`)};
    background-color: ${({theme:e})=>w(e,`surface`)};
    text-align: center;
    transform-origin: center;
    opacity: 0;
    animation: ${mt} 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: ${({$delay:e})=>`${e}ms`};

    &:hover,
    &:active,
    &:focus-visible {
      background-color: ${({theme:e})=>w(e,`surface`)};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      opacity: 1;
      animation: none;
    }
  }
`,Pt=e(c)`
  && {
    border-radius: ${({theme:e})=>e.borderRadii.full};
    /* Clear the pill curve. 12px padding sits under a 20px radius and clips the first word. */
    padding-inline: 20px;
  }
`,Ft=e(s.Footer)`
  && {
    justify-content: space-between;
    flex-shrink: 0;
    margin-top: 0;
    padding: 16px 24px;
    border-top: ${({theme:e})=>`${e.borders.sm} ${w(e,`border`)}`};
  }
`,It=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  flex-shrink: 0;
  padding: 0 24px 16px;
`,Lt=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Rt=e.div`
  flex: 1;
  min-width: 0;
`;function zt({profile:e,onClose:t,onDone:n,entrance:r=!1}){let[i,a]=(0,T.useState)(!1),o=(0,T.useRef)(null),c=e?.suggestedQuestions||[],l=e?.agentName||`AI agent`,u=e?.agentGreeting||`Hi there. Got a question? I’m here to help.`,d=e?.brandTheme,f=!!(d?.useAssets&&d?.logo),p=d?.logo,m=d?.logoScale??1,g=d?.accent;return(0,T.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=()=>o.current?.focus({preventScroll:!0});t();let n=window.requestAnimationFrame(t),r=window.setTimeout(t,e?40:360),i=window.setTimeout(()=>a(!0),_t);return()=>{window.cancelAnimationFrame(n),window.clearTimeout(r),window.clearTimeout(i)}},[]),(0,D.jsxs)(vt,{isCentered:!0,isAnimated:!r,$entrance:r,$accent:g,focusOnMount:!1,onClose:t,"aria-labelledby":`v11-agent-modal-title`,backdropProps:{style:{backgroundColor:`rgba(23, 26, 28, 0.45)`,backdropFilter:`blur(6px)`,WebkitBackdropFilter:`blur(6px)`}},children:[(0,D.jsxs)(yt,{children:[(0,D.jsx)(bt,{id:`v11-agent-modal-title`,children:e?.brand?`${e.brand} Assistant`:`Ask your AI agent questions`}),(0,D.jsx)(xt,{children:`We gave it starting info from your website. Ask it a question!`})]}),(0,D.jsxs)(Ct,{children:[g?(0,D.jsx)(Tt,{$accent:g,$entrance:r,"aria-hidden":`true`}):null,(0,D.jsxs)(wt,{children:[(0,D.jsxs)(Et,{children:[(0,D.jsx)(Dt,{$logo:f,$accent:g,$logoScale:m,"aria-hidden":`true`,children:f?(0,D.jsx)(`img`,{src:p,alt:``}):null}),(0,D.jsxs)(Ot,{children:[(0,D.jsx)(kt,{children:l}),(0,D.jsx)(At,{children:u})]})]}),(0,D.jsx)(jt,{"aria-hidden":`true`})]}),(0,D.jsxs)(It,{children:[i?(0,D.jsx)(Mt,{children:c.map((e,t)=>(0,D.jsx)(Nt,{size:`small`,isBasic:!1,$delay:t*90,children:e},e))}):null,(0,D.jsxs)(Lt,{children:[(0,D.jsx)(Rt,{children:(0,D.jsx)(Pt,{ref:o,placeholder:`Ask AI agent a question`,"aria-label":`Ask AI agent a question`})}),(0,D.jsx)(h,{isPrimary:!0,children:`Send`})]})]})]}),(0,D.jsxs)(Ft,{children:[(0,D.jsx)(s.FooterItem,{children:(0,D.jsx)(h,{isLink:!0,children:`Customize tone and voice`})}),(0,D.jsx)(s.FooterItem,{children:(0,D.jsx)(h,{isPill:!0,onClick:n||t,children:`I’m done for now`})})]}),(0,D.jsx)(St,{"aria-label":`Close`})]})}var Bt=a`
  from {
    opacity: 0;
    transform: scale(0.7);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Vt=a`
  0%, 100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.28); }
  50% { box-shadow: 0 8px 28px rgba(10, 13, 14, 0.4); }
`,Ht=e.button`
  position: fixed;
  z-index: 1090;
  right: 24px;
  bottom: 24px;
  transition: right 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  /* Copilot is 360px plus its 8px gap. Sit at the bottom-right of the content, just left of it. */
  ${({$clearCopilot:e})=>e&&r`
      @media (min-width: 1101px) {
        right: 384px;
      }
    `}
  width: 60px;
  height: 60px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  appearance: none;
  animation: ${Bt} 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 520px) {
    right: 16px;
    bottom: max(16px, env(safe-area-inset-bottom));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  &:focus-visible {
    outline: 3px solid rgba(31, 115, 183, 0.45);
    outline-offset: 4px;
    border-radius: 50%;
  }
`,Ut=e.span`
  position: absolute;
  left: 2px;
  top: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.12);
`,Wt=e.span`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #0f1110;
  display: grid;
  place-items: center;
  animation: ${Vt} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Gt(){return(0,D.jsx)(`svg`,{width:`22`,height:`18`,viewBox:`0 0 22 18`,fill:`none`,"aria-hidden":`true`,children:(0,D.jsx)(`path`,{d:`M2.5 2.75C2.5 1.78 3.28 1 4.25 1h13.5c.97 0 1.75.78 1.75 1.75v8c0 .97-.78 1.75-1.75 1.75H9.1L5.2 16.2a.6.6 0 0 1-.95-.48v-2.22H4.25C3.28 13.5 2.5 12.72 2.5 11.75v-9Z`,fill:`#ffffff`})})}function Kt({onClick:e,hidden:t=!1,clearCopilot:n=!1}){return t?null:(0,ie.createPortal)((0,D.jsxs)(Ht,{type:`button`,onClick:e,$clearCopilot:n,"aria-label":`Open AI agent chat`,title:`Open AI agent`,children:[(0,D.jsx)(Ut,{"aria-hidden":`true`}),(0,D.jsx)(Wt,{"aria-hidden":`true`,children:(0,D.jsx)(Gt,{})})]}),document.body)}export{ae as i,zt as n,pt as r,Kt as t};