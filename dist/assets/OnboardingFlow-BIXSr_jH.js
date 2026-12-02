import{a as e,f as t,i as n,l as r,n as i,t as a,u as o}from"./jsx-runtime-CVKsFo_p.js";import{i as s,n as c,r as ee,t as l}from"./circle-check-fill-DVFps-E2.js";import{t as u}from"./Skeleton-DfQ_lm8g.js";import{t as d}from"./Button-BAh-k1QB.js";import{n as f,t as te}from"./chevron-horizontal-fill-BJnNRbLR.js";import{n as p,t as m}from"./logo-zendesk-fill-DnxdpNv8.js";import{c as ne,i as re,s as ie,t as h}from"./businessDescription-7FfKfYcC.js";import{t as g}from"./Tag-BVwOhNlM.js";import{i as _,n as v,r as ae,t as oe}from"./domainProfile-CbvmKlcs.js";import{n as se,r as ce}from"./AdminCopilotPanel-xZKGTFKZ.js";import{n as y,t as b}from"./flora-csGJYo9D.js";import{n as le,r as ue,t as de}from"./BrandSidePreview-BhNZ57LK.js";var x=t(o(),1),fe=t(r(),1),S=a(),C=`https://swiftfinance.io`,pe=`For example: BrightBloom is a small plant shop based in Portland, Oregon. We sell indoor plants, pots, and care kits online and in our store. Popular items include the Starter Succulent Set and Ceramic Planter Duo. We’re open Tuesday–Sunday, 10am–6pm.`,w=i`
  from { opacity: 0; }
  to { opacity: 1; }
`,me=i`
  from { opacity: 0; transform: translateY(12px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,he=i`
  from { opacity: 0; }
  to { opacity: 1; }
`,T=i`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,E=i`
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
`,D=i`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,O=i`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`,k=i`
  0%, 100% { opacity: 0.85; transform: scale(1, 1); }
  50% { opacity: 1; transform: scale(1.04, 1.18); }
`,A=i`
  0% { opacity: 0; transform: scaleY(0.9); }
  35% { opacity: 1; transform: scaleY(1.12); }
  100% { opacity: 0; transform: scaleY(1); }
`,ge=e.div`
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
`,j=e.div`
  position: absolute;
  inset: 0;
  transform: translateY(100%);
  animation: ${O} 1.6s cubic-bezier(0.45, 0.05, 0.2, 1) 0.35s forwards;

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    animation: none;
  }
`,_e=e.div`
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
  animation: ${k} 4.5s ease-in-out 1.95s infinite;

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

  ${({$swell:e})=>e&&n`
      &::after {
        animation: ${A} 2s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      animation: none;
    }
  }
`;function ve({$modal:e,$swell:t}){return(0,S.jsx)(ge,{$modal:e,"aria-hidden":`true`,children:(0,S.jsx)(j,{children:(0,S.jsx)(_e,{$swell:t})})})}var M=i`
  from {
    grid-template-rows: 0fr;
    opacity: 0;
  }
  to {
    grid-template-rows: 1fr;
    opacity: 1;
  }
`,ye=e.div`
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
  animation: ${he} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,be=e.div`
  box-sizing: border-box;
  width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 36px;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: ${({theme:e})=>b(e,`canvas`)};
  color: ${({theme:e})=>b(e,`titleFg`)};
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: ${({theme:e})=>e?.fonts?.system||`system-ui, sans-serif`};

  /* Industry confirm + personalization: top-anchored so the Zendesk mark keeps
     one position while content height changes between and within steps. */
  ${({$anchorTop:e,$modal:t})=>e&&!t&&n`
      justify-content: flex-start;
      align-items: center;
      padding: clamp(56px, 10vh, 96px) clamp(24px, 5vw, 80px);
      padding-bottom: max(40px, env(safe-area-inset-bottom));
    `}

  ${({$modal:e})=>e&&n`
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
      animation: ${T} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,N=e.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>b(e,`titleFg`)};
  padding: 0;
  flex-shrink: 0;
  width: 52px;
  height: 52px;

  svg {
    width: 52px;
    height: 52px;
    display: block;
  }
`,xe=e(f)`
  position: absolute !important;
  z-index: 3;
  top: ${({$modal:e})=>e?`12px`:`31px`};
  left: ${({$modal:e})=>e?`12px`:`23px`};
`,Se=e.div`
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
  animation: ${({$welcome:e,$personalize:t})=>e||t?`none`:me}
    0.45s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ce=e.div`
  position: relative;
  width: 100%;
  flex: ${({$modal:e})=>e?1:`none`};
  min-height: ${({$modal:e})=>e?`400px`:`auto`};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`,we=e.div`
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
    animation: ${E} 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
  }

  @media (prefers-reduced-motion: reduce) {
    > :first-child {
      animation: none;
    }
  }
`,Te=e.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  width: 100%;
  text-align: center;
`,P=e.h1`
  margin: 0;
  width: 100%;
  ${y.h1}
  color: ${({theme:e})=>b(e,`titleFg`)};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`,Ee=e.span`
  display: block;
  max-width: 100%;
  overflow-wrap: break-word;
`,F=e.span`
  display: inline-block;
  animation: ${E} 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${({$delay:e})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,De=e.p`
  margin: 0;
  ${y.md}
  color: ${({theme:e})=>b(e,`bodyFg`)};
  white-space: nowrap;
  max-width: none;
  overflow: hidden;
  max-height: ${({$hide:e})=>e?`0`:`4.5em`};
  opacity: ${({$hide:e})=>+!e};
  transform: translateY(${({$hide:e})=>e?`-6px`:`0`});
  animation: ${D} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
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
`,Oe=e.div`
  flex-shrink: 0;
  animation: ${D} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ke=e.p`
  margin: 0;
  width: 100%;
  ${y.md}
  color: ${({theme:e})=>b(e,`bodyFg`)};
  text-align: center;
  text-wrap: balance;
  opacity: ${({$show:e})=>+!!e};
  max-height: ${({$show:e})=>e?`6em`:`0`};
  overflow: hidden;
  transform: translateY(${({$show:e})=>e?`0`:`6px`});
  ${({$show:e})=>e&&n`
      animation: ${E} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.68s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
    transform: none;
    max-height: ${({$show:e})=>e?`6em`:`0`};
  }
`,Ae=e.div`
  width: 100%;
  display: ${({$show:e})=>e?`flex`:`none`};
  flex-direction: column;
  align-items: stretch;
  text-align: left;
  pointer-events: ${({$show:e})=>e?`auto`:`none`};
  animation: ${({$show:e})=>e?E:`none`} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.8s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({$show:e})=>+!!e};
  }
`,je=e.div`
  width: 100%;
  display: ${({$show:e})=>e?`flex`:`none`};
  flex-direction: column;
  align-items: center;
  gap: 12px;
  animation: ${({$show:e})=>e?E:`none`} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.96s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Me=e.div`
  display: flex;
  justify-content: center;
`,Ne=e.button`
  position: fixed;
  left: 16px;
  bottom: 16px;
  z-index: 1600;
  margin: 0;
  padding: 10px 14px;
  border: none;
  border-radius: 10px;
  background: rgba(47, 49, 48, 0.92);
  color: #fff;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.35;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);

  &:hover {
    background: rgba(47, 49, 48, 1);
  }

  &:focus-visible {
    outline: 2px solid #d1f470;
    outline-offset: 2px;
  }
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
  ${y.h1}
  color: ${({theme:e})=>b(e,`titleFg`)};
  text-wrap: balance;

  ${({$pair:e})=>e&&n`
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
  ${y.md}
  color: ${({theme:e})=>b(e,`bodyFg`)};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({$reserve:e})=>e?`hidden`:`visible`};
`,e.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  /* Follows the ready header, so the button lands as the checks confirm. */
  ${({$reveal:e})=>e&&n`
      display: grid;
      overflow: hidden;
      animation: ${M} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;

      > * {
        min-height: 0;
        overflow: hidden;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    ${({$reveal:e})=>e&&n`
        grid-template-rows: 1fr;
        opacity: 1;
      `}
  }
`,e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  box-sizing: border-box;
`;var Pe=5e3,Fe=e.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  text-align: center;
  animation: ${D} 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ie=e.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  width: 100%;
`,Le=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Re=e.h1`
  margin: 0;
  ${y.lg}
  color: ${({theme:e})=>b(e,`titleFg`)};
`,ze=e.p`
  margin: 0;
  ${y.md}
  color: ${({theme:e})=>b(e,`bodyFg`)};
`,Be=e.span`
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-thickness: from-font;
`,Ve=e.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 480px;
  margin: 0 auto;
  text-align: center;
  animation: ${D} 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,He=e.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 17px;
  width: 100%;
  text-align: center;
`,Ue=e.h1`
  margin: 0;
  ${y.h1}
  color: ${({theme:e})=>b(e,`titleFg`)};
`,We=e.p`
  margin: 0;
  ${y.md}
  color: ${({theme:e})=>b(e,`titleFg`)};
`,Ge=e(p)`
  width: 100%;
  text-align: left;
`,Ke=e(ne)`
  min-height: 120px;
  resize: vertical;
`,qe=e.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
`,Je=e.div`
  display: flex;
  flex-direction: column;
  gap: 21px;
  min-width: 0;
  max-width: 481px;
  padding-top: 48px;

  @media (max-width: 640px) {
    padding-top: 0;
  }
`,Ye=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Xe=e.h1`
  margin: 0;
  ${y.xl}
  color: ${({theme:e})=>b(e,`titleFg`)};
  text-wrap: balance;
`,Ze=e.div`
  width: 100%;
  aspect-ratio: 336 / 266;
  max-height: 266px;
  border-radius: 16px;
  overflow: hidden;
  background: ${({theme:e})=>b(e,`recessed`)};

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
`,Qe=e.p`
  margin: 0;
  ${y.md}
  color: ${({theme:e})=>b(e,`bodyFg`)};
  text-wrap: pretty;
`,$e=e.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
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
`;var I=e(u)`
  display: block;
`;function L({size:e=16,color:t=`foreground.primary`,label:n=`Loading`,decorative:r=!1}){return(0,S.jsx)(ee,{size:`${e}px`,color:t,role:r?void 0:`status`,"aria-label":r?void 0:n,"aria-hidden":r?!0:void 0})}var R={brand:{wash:5500,logo:8200,identity:10500,blurb:13800,tags:16200},brandDesc:{wash:0,logo:0,identity:2200,blurb:5500,tags:7800},snapshot:8200,identity:10500,industry:1800,about:1800,crawl:{start:0,artifacts:[2e3,4500,7500],done:9200},agent:{start:9800,artifacts:[],done:16e3},knowledge:{start:16500,artifacts:[19e3,22500,26e3],done:27500},ticket:{start:28200,artifacts:[],done:32e3},review:33e3},z={...R,knowledge:{start:0,artifacts:[3e3,5500,8e3],done:1e4},agent:{start:10800,artifacts:[],done:17e3},skills:{start:18e3,artifacts:[2e4,22e3,24e3],done:25500},views:{start:26500,artifacts:[],done:29500},ticket:{start:30500,artifacts:[],done:34e3},review:35e3};function et(e,t=R,n=!1){let r=n&&t.brandDesc||t.brand;if(!r){let n=e>=Math.max(t.identity??0,t.snapshot??0);return{wash:n,logo:n,identity:n,blurb:n,tags:n}}return{wash:e>=r.wash,logo:e>=r.logo,identity:e>=r.identity,blurb:e>=r.blurb,tags:e>=r.tags}}var tt=e=>e?z:R,B=2**53-1,V=i`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`,H=i`
  0%,
  92% { opacity: 0.85; }
  100% { opacity: 0; }
`;e.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({$modal:e,$hero:t})=>t?`0`:e?`16px`:`24px`};
  border: ${({theme:e,$hero:t})=>t?`none`:`1px solid ${b(e,`border`)}`};
  border-radius: 12px;
  background: ${({theme:e})=>b(e,`surface`)};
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
  background: ${({theme:e})=>b(e,`surface`)};
`,e.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: ${({theme:e})=>b(e,`surface`)};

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
    background: ${({theme:e})=>`linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${b(e,`success`)} 12%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({theme:e})=>`color-mix(in srgb, ${b(e,`success`)} 40%, transparent)`};
    filter: blur(0.4px);
    opacity: ${({$scanning:e})=>e?.85:0};
    transition: opacity 0.4s ease;
    ${({$scanning:e})=>e&&n`
        /* Two slower passes, then the band stays hidden. */
        animation:
          ${V} 2.1s ease-in-out 2 forwards,
          ${H} 4.2s linear forwards;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      display: none;
    }
  }
`,e(g)`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 4;
  display: ${({$show:e})=>e?`inline-flex`:`none`};
  max-width: calc(100% - 24px);
  background-color: ${({theme:e})=>b(e,`titleFg`)};
  color: ${({theme:e})=>b(e,`onEmphasis`)};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.16);
  transition: none;
`;var U=e.div`
  position: relative;

  > :not([data-bone]) {
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.45s ease;
  }
`;e(I)`
  position: absolute;
  left: 0;
  ${({$fill:e})=>e?n`
          inset: 0;
          height: auto;
          border-radius: inherit;
        `:n`
          top: 50%;
          transform: translateY(-50%);
        `}
`,e(U)`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(10, 13, 14, 0.18);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(8px);
`;var W=e.h2`
  margin: 16px 0 0;
  ${y.xxl}
  font-weight: 600;
  color: ${({theme:e})=>b(e,`titleFg`)};
`;e.p`
  margin: 4px 0 0;
  ${y.md}
  color: ${({theme:e})=>b(e,`labelFg`)};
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

  ${W} {
    margin-top: 10px;
  }
`;var nt=i`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  30% { box-shadow: 0 12px 32px rgba(10, 13, 14, 0.1), 0 0 0 5px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 14px transparent; }
`,G=i`
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
`,K=i`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`,q=i`
  0% { transform: scale(1); }
  40% { transform: scale(1.28); }
  100% { transform: scale(1); }
`,J=i`
  0% { opacity: 0.7; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
`,Y=i`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,X=e.div`
  --ack: ${({theme:e})=>b(e,`successBorder`)};
  --sheen: ${({theme:e})=>b(e,`successSoft`)};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 8px 0 0;
  border-radius: 16px;
  background: ${({theme:e})=>b(e,`surface`)};
  border: 1px solid ${({theme:e})=>b(e,`border`)};
  text-align: left;
  width: 100%;
  min-width: 0;
  ${({$standalone:e})=>e&&n`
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
  ${({$complete:e})=>e&&n`
      animation: ${nt} 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;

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
        animation: ${G} 1.1s cubic-bezier(0.45, 0, 0.2, 1) 0.45s both;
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
  animation: ${K} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid ${({theme:e})=>b(e,`success`)};
    opacity: 0;
    animation: ${J} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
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
  color: ${({theme:e})=>b(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({theme:e,$complete:t})=>b(e,t?`success`:`setup`)};
  }
`,e.span`
  display: contents;

  > * {
    animation: ${Y} 0.35s ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`;var rt=e.span`
  display: inline-flex;
  color: ${({theme:e})=>b(e,`success`)};
  animation: ${K} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  ${({$confirmDelay:e})=>e!==void 0&&n`
      animation: ${q} 0.45s cubic-bezier(0.22, 1, 0.36, 1)
        ${e}ms both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;e.h3`
  margin: 0;
  flex: 1;
  ${y.md}
  font-weight: 600;
  color: ${({theme:e})=>b(e,`titleFg`)};
`,e.span`
  ${y.sm}
  color: ${({theme:e})=>b(e,`labelFg`)};
  font-variant-numeric: tabular-nums;
`;var Z=e.ul`
  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0;
  padding: 8px 16px 8px;
  list-style: none;
  width: 100%;
`,it=e.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 16px;
  align-items: ${({$stacked:e})=>e?`start`:`center`};
  padding: 16px 8px;
  background: transparent;
  border-bottom: 1px solid ${({theme:e})=>b(e,`borderSubtle`)};

  &:last-child {
    border-bottom: none;
  }
`,at=e.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: ${({$stacked:e})=>e?`1px`:`0`};
`,ot=e.span`
  ${y.md}
  font-weight: ${({$state:e})=>e===`done`?600:400};
  color: ${({theme:e,$state:t})=>t===`pending`?b(e,`mutedFg`):b(e,`titleFg`)};
  overflow-wrap: anywhere;
`,st=i`
  0% { background-position: 180% center; }
  100% { background-position: -180% center; }
`,ct=e.span`
  ${y.md}
  display: inline;
  overflow-wrap: anywhere;
  /* Soft sweep: base setup purple with a slight lift, not a bright flash. */
  background-image: linear-gradient(
    90deg,
    ${({theme:e})=>b(e,`setup`)} 0%,
    ${({theme:e})=>b(e,`setup`)} 42%,
    ${({theme:e})=>`color-mix(in srgb, ${b(e,`setup`)} 72%, white)`}
      50%,
    ${({theme:e})=>b(e,`setup`)} 58%,
    ${({theme:e})=>b(e,`setup`)} 100%
  );
  background-size: 280% auto;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: ${st} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background-image: none;
    color: ${({theme:e})=>b(e,`setup`)};
    -webkit-text-fill-color: ${({theme:e})=>b(e,`setup`)};
  }
`,lt=e.a`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: ${({theme:e})=>b(e,`link`)};
  }
`;e.span`
  ${y.sm}
  color: ${({theme:e})=>b(e,`labelFg`)};
  /* Holds its line while loading so the row doesn't grow when it finishes. */
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};
  ${({$hidden:e})=>!e&&n`
      animation: ${D} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;var ut=e.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>b(e,`success`)};

  svg {
    width: 20px;
    height: 20px;
  }
`,Q=e.span`
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({theme:e})=>b(e,`mutedFg`)};
`,dt=e.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,ft=e.li`
  display: flex;
  align-items: center;
  min-height: 20px;
  ${y.sm}
  line-height: 20px;
`,pt=e.a`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${({theme:e})=>b(e,`link`)};
  text-decoration-line: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;

  &:hover {
    text-decoration-thickness: 2px;
  }
`,mt=e(I)`
  height: 14px;
  width: ${({$width:e=`68%`})=>e};
  max-width: 100%;
  border-radius: 4px;
`,ht=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  max-width: 100%;
`,gt=e.div`
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
`,_t=e.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: ${({$more:e})=>e?`0 0 auto`:`0 1 auto`};
  min-width: ${({$more:e})=>e?`auto`:`0`};
  height: 24px;
  padding: ${({$more:e})=>e?`0`:`0 10px`};
  border-radius: 999px;
  background: ${({$more:e})=>e?`transparent`:`#eae9e8`};
  ${y.sm}
  font-weight: ${({$more:e})=>e?400:600};
  line-height: 16px;
  color: ${({theme:e,$more:t})=>t?b(e,`labelFg`):b(e,`titleFg`)};
  white-space: nowrap;

  span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,vt=e(I)`
  flex: 0 1 auto;
  min-width: 48px;
  height: 24px;
  width: ${({$width:e})=>`${e}px`};
  max-width: 200px;
  border-radius: 999px;
`,yt=[`58%`,`78%`,`64%`];function bt(e){return Math.min(260,Math.max(128,Math.round(String(e).length*7.2+52)))}e.ul`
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
  ${({$block:e})=>e&&n`
      width: 100%;
    `}
  border: 1px solid ${({theme:e,$pending:t})=>t?`transparent`:b(e,`border`)};
  background: ${({theme:e,$pending:t})=>t?`transparent`:b(e,`surface`)};
  ${y.sm}
  color: ${({theme:e})=>b(e,`titleFg`)};
  animation: ${({$pending:e})=>e?`none`:D} 0.4s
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
`,e(I)`
  position: absolute;
  inset: 0;
  height: auto;
  border-radius: inherit;
`,e.span`
  color: ${({theme:e})=>b(e,`labelFg`)};
`;function xt(e,t=!1){let n=e.host||`your website`;if(t)return[{id:`knowledge`,waiting:`Adding ${n} as a knowledge source`,loading:`Adding ${n} as a knowledge source`,done:`Added ${n} as a knowledge source`,hostParts:{waiting:[`Adding`,`as a knowledge source`],done:[`Added`,`as a knowledge source`]},artifacts:[]},{id:`agent`,waiting:`Building an AI agent that knows your business`,loading:`Building an AI agent that knows your business`,done:`Built an AI agent that knows your business`,artifacts:[]},{id:`skills`,waiting:`Creating retail skills for your most common requests`,loading:`Creating retail skills for your most common requests`,done:`Created retail skills for your most common requests`,artifacts:(e.retailSkills||v).map(e=>e.replace(/[\u201c\u201d"]/g,``)),skillTags:!0},{id:`views`,waiting:`Giving you relevant views and custom fields`,loading:`Giving you relevant views and custom fields`,done:`Gave you relevant views and custom fields`,artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket`,loading:`Creating a sample ticket`,done:`Created a sample ticket`,artifacts:[]}];let r=e.fromDescription?{waiting:`Summarizing your description`,loading:`Summarizing your description…`,done:`Summarized your description`}:{waiting:`Reading pages from ${n}\u2026`,loading:`Reading pages from ${n}\u2026`,done:`Read pages from ${n}`},i=e.fromDescription?[]:(e.pages||[]).slice(0,3).map(e=>{let t=String(e);return{text:t.replace(/^https?:\/\//,``).replace(/\/$/,``),href:/^https?:\/\//i.test(t)?t:`https://${t}`}});return[{id:`crawl`,...r,artifacts:[],details:i},{id:`agent`,waiting:`Building an AI agent that knows your business`,loading:`Building an AI agent that knows your business…`,done:`Built an AI agent that knows your business`,artifacts:[]},{id:`knowledge`,waiting:`Writing knowledge base articles`,loading:`Writing knowledge base articles…`,done:`Wrote knowledge base articles`,asChips:!0,details:(e.articles||[]).slice(0,3).map(e=>({text:e.title})),moreLabel:`and more`,artifacts:[]},{id:`ticket`,waiting:`Creating a sample ticket`,loading:`Creating a sample ticket…`,done:`Created a sample ticket`,artifacts:[]}]}function St(e,t,n,r=R){let i=r[e];if(n>=i.done)return{state:`done`,revealed:t};if(n<i.start)return{state:`pending`,revealed:0};let a=i.artifacts.filter(e=>n>=e).length;return{state:`loading`,revealed:Math.min(a,t)}}function Ct(e,t){return t===`done`?e.done:t===`loading`?e.loading:e.waiting}function wt({host:e,parts:t}){let[n,r]=t;return(0,S.jsxs)(S.Fragment,{children:[n,` `,(0,S.jsx)(lt,{href:`https://${e}`,target:`_blank`,rel:`noreferrer`,children:e}),r?` ${r}`:null]})}var Tt=[132,127,210],Et=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({$done:e})=>e?`8px`:`10px`};
  /* 12px in Figma; RowBody already adds 2px. */
  margin-top: 10px;
`,Dt=e.span`
  display: block;
  height: 24px;
  width: ${({$width:e})=>`${e}px`};
  max-width: 100%;
  border-radius: 50px;
  background: ${({theme:e})=>b(e,`skillPlaceholder`)};
`,Ot=e(g)`
  animation: ${D} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,kt=e.div`
  display: flex;
  justify-content: flex-end;
`,At=e.div`
  display: contents;
`;function jt({profile:e,t=B,standalone:n=!1,complete:r=!1,retail:i=!1}){let a=tt(i),o=e.host||`your website`,s=xt(e,i).map(e=>({...e,...St(e.id,e.details?.length||e.artifacts.length,t,a)}));return(0,S.jsx)(X,{$standalone:n,$complete:r,children:(0,S.jsx)(Z,{children:s.map((e,t)=>{let{state:n}=e,i=Ct(e,n),a=e.hostParts?.[n===`done`?`done`:`waiting`]??null,s=!!e.details?.length,c=s||e.skillTags;return(0,S.jsxs)(it,{$state:n,$stacked:c,children:[(0,S.jsx)(ut,{children:n===`done`?(0,S.jsx)(rt,{$confirmDelay:r?180+t*110:void 0,children:(0,S.jsx)(l,{"aria-label":`Done`})},r?`confirmed`:`done`):n===`loading`?(0,S.jsx)(L,{size:20,color:`foreground.subtle`,label:e.loading}):(0,S.jsx)(Q,{"aria-hidden":`true`})}),(0,S.jsxs)(at,{$stacked:c,children:[n===`loading`?(0,S.jsx)(ct,{role:`status`,"aria-label":i,children:i}):(0,S.jsx)(ot,{$state:n,children:a?(0,S.jsx)(wt,{host:o,parts:a}):i}),e.skillTags?(0,S.jsx)(Et,{$done:n===`done`,children:e.artifacts.map((t,n)=>n<e.revealed?(0,S.jsx)(Ot,{size:`large`,hue:`green`,children:(0,S.jsx)(`span`,{children:t})},t):(0,S.jsx)(Dt,{"aria-hidden":`true`,$width:Tt[n]??160},t))}):null,s?e.asChips?(0,S.jsxs)(ht,{children:[(0,S.jsx)(gt,{children:e.details.slice(0,2).map((t,r)=>n!==`pending`&&r<e.revealed?(0,S.jsx)(_t,{title:t.text,children:(0,S.jsx)(`span`,{children:t.text})},t.text):(0,S.jsx)(vt,{"aria-hidden":`true`,$width:bt(t.text)},t.text))}),(0,S.jsxs)(gt,{children:[e.details.slice(2,3).map((t,r)=>{let i=r+2;return n!==`pending`&&i<e.revealed?(0,S.jsx)(_t,{title:t.text,children:(0,S.jsx)(`span`,{children:t.text})},t.text):(0,S.jsx)(vt,{"aria-hidden":`true`,$width:bt(t.text)},t.text)}),e.moreLabel&&(n===`done`||e.revealed>=e.details.length)?(0,S.jsx)(_t,{$more:!0,title:e.moreLabel,children:(0,S.jsx)(`span`,{children:e.moreLabel})}):null]})]}):(0,S.jsx)(dt,{children:e.details.map((t,r)=>(0,S.jsx)(ft,{children:n!==`pending`&&r<e.revealed?(0,S.jsx)(pt,{href:t.href,target:`_blank`,rel:`noreferrer`,children:t.text}):(0,S.jsx)(mt,{"aria-hidden":`true`,$width:yt[r]??`68%`})},t.text))}):null]})]},e.id)})})})}var Mt=e.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  text-align: left;
`,Nt=e.div`
  width: 100%;
  /* Retail shares the wide frame with the confirm screen. Swift’s shorter
     checklist uses one centered column, so the snapshot is not a side float. */
  max-width: 1040px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 28px;
`,Pt=e.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
  animation: ${w} 0.4s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ft=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`,It=e.h1`
  margin: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  ${y.xl}
  color: ${({theme:e})=>b(e,`titleFg`)};

  svg {
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    color: ${({theme:e,$done:t})=>t?b(e,`success`):b(e,`setup`)};
  }

  span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`,Lt=e.p`
  margin: 0;
  /* Clears the 30px heading mark and its 8px gap, so the line starts with the title. */
  padding-left: 38px;
  ${y.md}
  color: ${({theme:e,$subtle:t})=>b(e,t?`labelFg`:`bodyFg`)};
`,Rt=e.div`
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
  > ${X} {
    grid-column: 1;
    grid-row: 1;
    height: 100%;
  }

  > aside {
    grid-column: 2;
    grid-row: 1;
    height: 100%;
  }

  > ${kt} {
    grid-column: 1;
    grid-row: 2;
    height: auto;
    justify-self: end;
  }

  /* Phones only: two columns cannot fit a readable checklist. */
  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;

    > ${X},
    > aside,
    > ${kt} {
      height: auto;
      grid-column: auto;
      grid-row: auto;
      justify-self: stretch;
    }
  }
`;function $(e){return String(e).trim().replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]}function zt({firstName:e,id:t}){let n=[`Welcome`,`to`,`your`,`trial,`],r=e?[e]:[],i=420,a=e=>e.map((t,n)=>{let r=i;return i+=70,(0,S.jsxs)(F,{$delay:r,children:[t,n<e.length-1?`\xA0`:``]},`${t}-${n}`)});return(0,S.jsxs)(P,{id:t,children:[(0,S.jsx)(Ee,{children:a(n)}),r.length?(0,S.jsx)(Ee,{children:a(r)}):null]})}function Bt({onComplete:e,presentation:t=`fullscreen`,flow:n=`default`,suggestedWebsiteUrl:r,reviewCtaLabel:i=`Test your AI agent`,enablePrototypeSkip:a=!1}){let o=n===`retail`,u=typeof window<`u`?ce(window.location.search)?.onboarding:null,f=!!u,ne=le(typeof window<`u`?window.location.search:``,u?.sidePreview),g=r===void 0?o?oe:C:r,v=t===`modal`,y=!!(g&&$(g)),[b,w]=(0,x.useState)(u?.step||`welcome`),[me,he]=(0,x.useState)(f?!!u?.showSubline:!1),[T,E]=(0,x.useState)(!f||!!u?.showWebsite),[D,O]=(0,x.useState)(()=>{if(u?.fromDescription)return``;let e=$(g||C);return e?`https://${e}`:``}),[k,A]=(0,x.useState)(()=>!f||!o?null:u?.step===`generating`||u?.step===`review`||null),[ge,j]=(0,x.useState)(typeof u?.buildMs==`number`?u.buildMs:0),[_e,M]=(0,x.useState)(!1),P=(0,x.useRef)(0),[Ee,F]=(0,x.useState)(!0),I=(0,x.useRef)(f||!!u?.showWebsite),[L,R]=(0,x.useState)(typeof u?.businessDescription==`string`?u.businessDescription:``),z=(0,x.useMemo)(()=>{let e=$(D);if(e){let t=_(e);return o?{...t,isRetail:!0,industry:`Retail`}:t}return L.trim()?ae(L):{..._(`example.com`),brand:``,userName:`there`,host:``,isRetail:o,fromDescription:!1}},[D,o,L]),[V,H]=(0,x.useState)(typeof u?.manualDescription==`string`?u.manualDescription:``),[U,W]=(0,x.useState)(()=>u?.descriptionError||null),nt=z.userName===`there`?null:z.userName,G=!!k,K=tt(G),q=z.brandTheme;q?.useAssets&&q.cover;let J=q?.useAssets?q.logo:null;(0,x.useEffect)(()=>{f||b===`welcome`&&(I.current=!0,he(!1),E(!0))},[b,f]),(0,x.useEffect)(()=>{if(f||_e||b!==`generating`)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){j(B);let e=window.setTimeout(()=>w(`review`),600);return()=>window.clearTimeout(e)}let e=performance.now()-P.current;j(P.current);let t=window.setInterval(()=>{let n=performance.now()-e;j(n),n>=K.review&&(window.clearInterval(t),w(`review`))},100);return()=>window.clearInterval(t)},[b,f,_e,K]),(0,x.useEffect)(()=>{if(f||b!==`checking`)return;let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=window.setTimeout(()=>{z.isRetail?w(`industry-confirm`):(P.current=0,M(!1),j(0),F(!0),w(`generating`))},e?600:Pe);return()=>window.clearTimeout(t)},[b,f,z.isRetail]);let Y=(e=0)=>{P.current=e,M(!1),j(e),F(e===0),w(`generating`)},X=()=>{let e=$(D);if(!e&&!L.trim()&&(e=$(C),e)){O(`https://${e}`);let t=_(e);R(t.description)}z.isRetail&&k==null&&A(!0),M(!0),j(B),F(!1),w(`review`)},rt=()=>{b===`review`?(M(!0),j(B),w(`generating`)):b===`manual-business`?w(`welcome`):(b===`generating`||b===`industry-confirm`||b===`checking`)&&(M(!1),j(0),A(null),w(`welcome`))},Z=()=>{let e=$(D);if(!e)return;let t=_(e);O(e),R(t.description),A(null),j(0),F(!0),P.current=0,M(!1),w(t.isRetail||o?`industry-confirm`:`generating`)},it=()=>{H(``),W(null),w(`manual-business`)},at=()=>{let e=V.trim();if(!e)return;let t=re(e);if(!t.ok){W(t.reason);return}W(null),O(``),R(e),A(null);let n=ie(e);if(n.ok)Y();else{w(`generating`),j(0),F(!0);let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;window.setTimeout(()=>{M(!1),j(0),w(`manual-business`),W(n.reason)},e?400:1400)}},ot=()=>{A(!0),Y()},st=()=>{A(!1),Y()},ct=()=>{e?.({...z,description:L,retailAccepted:k,flow:k?`retail`:`default`})},lt=b===`welcome`,ut=b===`manual-business`,Q=b===`industry-confirm`,dt=!v&&(Q||b===`generating`||b===`review`),ft=b===`review`?B:ge,pt=v?`v12-1-site`:`v12-site`,mt=v?`v12-1-manual`:`v12-manual`,ht=(0,S.jsxs)(be,{$modal:v,$anchorTop:dt,role:v?`dialog`:void 0,"aria-modal":v?!0:void 0,"aria-labelledby":v?`v12-onboarding-title`:void 0,children:[(0,S.jsx)(ve,{$modal:v,$swell:b===`review`}),a&&b!==`review`?(0,S.jsx)(Ne,{type:`button`,onClick:X,children:`Skip to personalization complete`}):null,b===`welcome`?null:(0,S.jsx)(xe,{$modal:v,onClick:rt,"aria-label":`Back`,size:`small`,children:(0,S.jsx)(te,{})}),(0,S.jsxs)(Se,{$welcome:lt||ut,$modal:v,$personalize:dt,$wide:Q,children:[b===`welcome`&&(0,S.jsx)(Ce,{$modal:v,children:(0,S.jsxs)(we,{$modal:v,children:[(0,S.jsx)(N,{$modal:v,children:(0,S.jsx)(m,{role:`img`,"aria-label":`Zendesk`})}),(0,S.jsxs)(Te,{children:[(0,S.jsx)(zt,{id:`v12-onboarding-title`,firstName:nt}),T?(0,S.jsx)(ke,{$show:!0,children:`Just add your website to automatically customize your trial with an AI agent, knowledge articles, and sample tickets for businesses like yours.`}):null,me&&!T?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(De,{children:y&&z.brand?`We\u2019ll customize your trial for ${z.brand}.`:`We’ll customize your trial with an agent and knowledge.`}),(0,S.jsx)(Oe,{"aria-hidden":`true`,children:(0,S.jsx)(ee,{size:`22px`})})]}):null]}),(0,S.jsx)(Ae,{$show:T,children:(0,S.jsxs)(p,{children:[(0,S.jsx)(p.Label,{htmlFor:pt,children:y?`Enter your website`:`Your website`}),(0,S.jsx)(s,{id:pt,value:D,onChange:e=>O(e.target.value),placeholder:`https://swiftfinance.io`,autoFocus:T,onKeyDown:e=>{e.key===`Enter`&&$(D)&&Z()}})]})}),(0,S.jsxs)(je,{$show:T,children:[(0,S.jsx)(d,{isPrimary:!0,isStretched:!0,disabled:!$(D),onClick:Z,children:`Continue`}),(0,S.jsx)(Me,{children:(0,S.jsx)(d,{isBasic:!0,onClick:it,children:`Continue without a website`})})]})]})}),b===`manual-business`&&(0,S.jsxs)(Ve,{children:[(0,S.jsx)(N,{children:(0,S.jsx)(m,{role:`img`,"aria-label":`Zendesk`})}),(0,S.jsxs)(He,{children:[(0,S.jsx)(Ue,{id:`v12-onboarding-title`,children:U?(h[U]||h.insufficient).title:`Tell us about your business`}),(0,S.jsx)(We,{children:`We’ll use this to set up your trial and help your AI agent answer customers.`})]}),(0,S.jsxs)(Ge,{children:[(0,S.jsx)(p.Label,{htmlFor:mt,children:`Enter 3-5 sentences about what your business does.`}),(0,S.jsx)(Ke,{id:mt,value:V,validation:U?`error`:void 0,onChange:e=>{H(e.target.value),U&&W(null)},placeholder:pe,minRows:4,autoFocus:!0}),U?(0,S.jsx)(p.Message,{validation:`error`,role:`alert`,children:(h[U]||h.insufficient).message}):null]}),(0,S.jsxs)(qe,{children:[(0,S.jsx)(d,{isPrimary:!0,isStretched:!0,disabled:!V.trim(),onClick:at,children:U?`Try again`:`Next`}),(0,S.jsx)(d,{isBasic:!0,onClick:()=>w(`welcome`),children:`Go back`})]})]}),b===`checking`&&(0,S.jsxs)(Fe,{role:`status`,"aria-live":`polite`,children:[(0,S.jsx)(N,{children:(0,S.jsx)(m,{role:`img`,"aria-label":`Zendesk`})}),(0,S.jsxs)(Ie,{children:[(0,S.jsxs)(Le,{children:[(0,S.jsx)(ee,{size:`24px`,delayMS:0}),(0,S.jsx)(Re,{id:`v12-onboarding-title`,children:`Checking your website`})]}),(0,S.jsxs)(ze,{children:[`Reading`,` `,(0,S.jsx)(Be,{children:$(D)}),` to see what your business does.`]})]})]}),b===`industry-confirm`&&(0,S.jsx)(Mt,{children:(0,S.jsxs)(Nt,{children:[(0,S.jsx)(N,{children:(0,S.jsx)(m,{role:`img`,"aria-label":`Zendesk`})}),(0,S.jsx)(Pt,{children:(0,S.jsxs)(Rt,{$photoLead:!0,children:[(0,S.jsx)(Ze,{children:(0,S.jsx)(`img`,{src:se,alt:``,width:336,height:266})}),(0,S.jsxs)(Je,{children:[(0,S.jsxs)(Ye,{children:[(0,S.jsx)(Xe,{id:`v12-onboarding-title`,children:`Based on your website, your business is in retail. Does that sound right?`}),(0,S.jsx)(Qe,{children:`If so, Zendesk can automate returns, order tracking, and other common requests.`})]}),(0,S.jsxs)($e,{children:[(0,S.jsx)(d,{isPrimary:!0,onClick:ot,children:`Set up for retail`}),(0,S.jsx)(d,{isBasic:!0,onClick:st,children:`Skip customization`})]})]})]})})]})}),(b===`generating`||b===`review`)&&(0,S.jsx)(Mt,{children:(0,S.jsxs)(Nt,{children:[(0,S.jsx)(N,{children:(0,S.jsx)(m,{role:`img`,"aria-label":`Zendesk`})}),(0,S.jsxs)(Pt,{children:[(0,S.jsx)(Ft,{children:G?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(It,{id:`v12-onboarding-title`,$done:b===`review`,children:[b===`review`?(0,S.jsx)(l,{"aria-hidden":`true`}):(0,S.jsx)(c,{"aria-hidden":`true`}),(0,S.jsx)(`span`,{children:b===`review`?`Your trial is ready`:z.brand?`Customizing your trial for ${z.brand}`:`Customizing your trial`})]}),(0,S.jsx)(Lt,{$subtle:!0,children:b===`review`?`See how Zendesk delivers faster resolutions and better outcomes.`:`It’ll take a minute to get content from your website.`})]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(It,{id:`v12-onboarding-title`,$done:b===`review`,children:[b===`review`?(0,S.jsx)(l,{"aria-hidden":`true`}):(0,S.jsx)(c,{"aria-hidden":`true`}),(0,S.jsx)(`span`,{children:b===`review`?`Your trial is ready`:`Customizing your trial`})]}),(0,S.jsx)(Lt,{children:b===`review`?`See how Zendesk delivers faster resolutions and better outcomes.`:z.fromDescription?`This takes about a minute. Everything is based on your description.`:`It’ll take a minute to get content from your website.`})]})}),(0,S.jsxs)(Rt,{$retail:G,$wide:!!z.fromDescription,children:[(0,S.jsxs)(At,{children:[(0,S.jsx)(jt,{profile:z,t:ft,standalone:!0,complete:b===`review`,retail:G}),b===`review`?(0,S.jsx)(kt,{children:(0,S.jsx)(d,{isPrimary:!0,onClick:ct,children:i})}):null]}),(0,S.jsx)(de,{profile:z,logoSrc:J,faviconSrc:J,brandTheme:q,retail:G,variant:ue(ne,z),reveal:et(ft,K,!!z.fromDescription)})]})]})]})})]},b===`generating`||b===`review`?`build`:b)]});return v?(0,fe.createPortal)((0,S.jsx)(ye,{children:ht}),document.body):ht}export{Bt as t};