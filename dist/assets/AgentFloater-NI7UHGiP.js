import{D as e,E as t,O as n,S as r,n as i,x as a,y as o}from"./PrototypeToolsGate-DCQQruGL.js";import{n as s,r as c}from"./chevron-horizontal-fill-BmmwSlIh.js";import{J as l,V as u}from"./LaunchpadMainContent-CuQjMwfS.js";import{a as d}from"./circle-check-fill-BonFdhor.js";import{t as f}from"./Button-Ch_Tg7RX.js";import{n as p,r as m,t as h}from"./arrow-left-stroke-Cy9Y5_zg.js";import{n as g,t as _}from"./flora-DvXE1ZQ2.js";var ee=[{id:`01-welcome-title`,label:`01 — Welcome · title`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!1}},{id:`02-welcome-subline`,label:`02 — Welcome · subline + spinner`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!0,showWebsite:!1}},{id:`03-welcome-form-enter`,label:`03 — Welcome · form entering`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!0}},{id:`04-welcome-form`,label:`04 — Welcome · website form`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!0}},{id:`04a-manual-business`,label:`04a — No website · tell us about your business`,stage:`onboarding`,onboarding:{step:`manual-business`}},{id:`04b-checking`,label:`04b — Checking your website`,stage:`onboarding`,onboarding:{step:`checking`}},{id:`04c-industry-confirm`,label:`04c — Retail industry confirm`,stage:`onboarding`,onboarding:{step:`industry-confirm`}},{id:`05-setup-skeleton-loading-1`,label:`05 — Setup · opening the website`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:800}},{id:`06-setup-snapshot`,label:`06 — Setup · brand color + pages`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:6e3,sidePreview:`wash-tags`}},{id:`07-setup-snapshot-overlay`,label:`07 — Setup · company identified`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:11e3,sidePreview:`wash-tags`}},{id:`08-setup-card-1-loading-2`,label:`08 — Setup · brand blurb + tags`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:16500,sidePreview:`wash-tags`}},{id:`09-setup-card-2-loading-3`,label:`09 — Setup · drafting knowledge`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:2e4}},{id:`09b-retail-skills-loading`,label:`09b — Retail · installing skills`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:21e3}},{id:`09c-retail-skills-ready`,label:`09c — Retail · skills installed`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:26e3}},{id:`10-setup-cards-3`,label:`10 — Setup · writing the first ticket`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:29500}},{id:`10b-retail-ticket`,label:`10b — Retail · writing the first ticket`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:32e3}},{id:`05d-desc-skeleton`,label:`05d — No website · loading`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:600,fromDescription:!0,businessDescription:`Clayfolk is a small pottery brand based in Denver, Colorado, making colorful planters and home goods by hand.`}},{id:`06d-desc-card`,label:`06d — No website · card revealed`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:8500,fromDescription:!0,businessDescription:`Clayfolk is a small pottery brand based in Denver, Colorado, making colorful planters and home goods by hand.`}},{id:`09d-desc-progress`,label:`09d — No website · learned, building the agent`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:12e3,fromDescription:!0,businessDescription:`Clayfolk is a small pottery brand based in Denver, Colorado, making colorful planters and home goods by hand.`}},{id:`11-review`,label:`11 — Review · profile + Test your AI agent`,stage:`onboarding`,onboarding:{step:`review`}},{id:`12-launchpad-floater`,label:`12 — Launchpad · floater`,stage:`launchpad`,launchpad:{showFloater:!0,showAgentDock:!1,showConfetti:!1}},{id:`13-launchpad-agent`,label:`13 — Launchpad · agent dock`,stage:`launchpad`,launchpad:{showFloater:!0,showAgentDock:!0,showConfetti:!1}},{id:`13d-launchpad-agent-nowebsite`,label:`13d — Launchpad · agent dock (no website)`,stage:`launchpad`,launchpad:{showFloater:!0,showAgentDock:!0,showConfetti:!1,fromDescription:!0,businessDescription:`Clayfolk is a small pottery brand based in Denver, Colorado, making colorful planters and home goods by hand.`}}];function v(e=``){try{let t=new URLSearchParams(e).get(`v12Frame`);return t&&ee.find(e=>e.id===t)||null}catch{return null}}var y=new URL(`retail-confirm-zClBoN-a.jpg`,import.meta.url).href,b=n(e(),1),x=i(),S=[`Help me get started`,`What can you do?`,`Show me examples`],C=r.aside`
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 360px;
  margin: 4px 0 0 8px;
  border-radius: 8px 0 0 0;
  background: ${({theme:e})=>_(e,`surface`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  overflow: hidden;

  @media (max-width: 1100px) {
    display: none;
  }
`,w=r.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 45%;
  pointer-events: none;
  background: radial-gradient(
    ellipse 90% 70% at 70% 100%,
    color-mix(in srgb, ${({theme:e})=>_(e,`setup`)} 14%, transparent) 0%,
    transparent 70%
  );
`,T=r.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  color: ${({theme:e})=>_(e,`bodyFg`)};
`,E=r.div`
  display: flex;
  gap: 2px;
`,D=r.div`
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  min-height: 0;
  padding: 0 24px;
  overflow-y: auto;
`,O=r.svg`
  width: 20px;
  height: 20px;
  margin-bottom: 4px;
`,k=r.h2`
  margin: 0 0 8px;
  font-size: 20px;
  line-height: 28px;
  font-weight: ${({theme:e})=>e.fontWeights.regular};
  letter-spacing: -0.45px;
  color: ${({theme:e})=>_(e,`titleFg`)};
`,A=r.button`
  align-self: flex-start;
  margin: 0;
  padding: 8px 12px;
  border: 0;
  border-radius: ${({theme:e})=>e.borderRadii.full};
  background: ${({theme:e})=>_(e,`recessed`)};
  ${g.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
  cursor: pointer;

  &:hover {
    background: ${({theme:e})=>_(e,`canvas`)};
    box-shadow: inset 0 0 0 1px ${({theme:e})=>_(e,`border`)};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>_(e,`link`)};
    outline-offset: 2px;
  }
`,j=r.p`
  align-self: flex-end;
  max-width: 85%;
  margin: 8px 0 0;
  padding: 8px 12px;
  border-radius: 16px 16px 4px 16px;
  background: ${({theme:e})=>_(e,`recessed`)};
  ${g.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,M=r.div`
  position: relative;
  z-index: 1;
  padding: 16px 16px 20px;
`,N=r.p`
  margin: 0 0 16px;
  ${g.sm}
  text-align: center;
  color: ${({theme:e})=>_(e,`bodyFg`)};

  strong {
    display: block;
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    color: ${({theme:e})=>_(e,`titleFg`)};
  }
`,P=r.form`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 6px 6px 16px;
  border: 1px solid ${({theme:e})=>_(e,`border`)};
  border-radius: ${({theme:e})=>e.borderRadii.full};
  background: ${({theme:e})=>_(e,`surface`)};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.06);

  &:focus-within {
    border-color: ${({theme:e})=>_(e,`link`)};
  }
`,F=r.input`
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  ${g.md}
  font-family: inherit;
  color: ${({theme:e})=>_(e,`titleFg`)};

  &::placeholder {
    color: ${({theme:e})=>_(e,`bodyFg`)};
  }
`,I=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: ${({theme:e,disabled:t})=>t?_(e,`border`):_(e,`emphasis`)};
  color: ${({theme:e})=>_(e,`onEmphasis`)};
  cursor: ${({disabled:e})=>e?`default`:`pointer`};

  svg {
    width: 16px;
    height: 16px;
    transform: rotate(180deg);
  }
`;function L(){return(0,x.jsxs)(O,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,x.jsx)(`defs`,{children:(0,x.jsxs)(`linearGradient`,{id:`v12-copilot-spark`,x1:`-1.7`,y1:`6.5`,x2:`16`,y2:`6.2`,gradientUnits:`userSpaceOnUse`,children:[(0,x.jsx)(`stop`,{stopColor:`#DAC9FF`}),(0,x.jsx)(`stop`,{offset:`0.42`,stopColor:`#A33FE1`}),(0,x.jsx)(`stop`,{offset:`1`,stopColor:`#6743E1`})]})}),(0,x.jsx)(`path`,{fill:`url(#v12-copilot-spark)`,d:`M1 7.513a1 1 0 0 1 .69-.953l2.583-.844a3.95 3.95 0 0 0 2.465-2.457l.808-2.56A1 1 0 0 1 9.452.695l.832 2.598a3.906 3.906 0 0 0 2.448 2.453l2.569.811a1 1 0 0 1 .004 1.906l-2.572.823a3.896 3.896 0 0 0-2.449 2.454l-.82 2.565a1 1 0 0 1-1.9.014l-.866-2.567A3.971 3.971 0 0 0 4.24 9.284l-2.547-.821A1 1 0 0 1 1 7.513Z`})]})}function R({prompt:e,onClose:t}){let[n,r]=(0,b.useState)(``),[i,a]=(0,b.useState)([]),o=e?[e,...i]:i;return(0,x.jsxs)(C,{"aria-label":`Admin copilot`,children:[(0,x.jsx)(w,{"aria-hidden":`true`}),(0,x.jsxs)(T,{children:[(0,x.jsx)(c,{size:`small`,"aria-label":`New conversation`,children:(0,x.jsx)(m,{})}),(0,x.jsxs)(E,{children:[(0,x.jsx)(c,{size:`small`,"aria-label":`Open in new window`,children:(0,x.jsx)(l,{})}),(0,x.jsx)(c,{size:`small`,"aria-label":`Expand`,children:(0,x.jsx)(p,{})}),(0,x.jsx)(c,{size:`small`,"aria-label":`Close admin copilot`,onClick:t,children:(0,x.jsx)(u,{})})]})]}),(0,x.jsxs)(D,{children:[(0,x.jsx)(L,{}),(0,x.jsx)(k,{children:`How can I help?`}),S.map(e=>(0,x.jsx)(A,{type:`button`,onClick:()=>a(t=>[...t,e]),children:e},e)),o.map((e,t)=>(0,x.jsx)(j,{children:e},`${e}-${t}`))]}),(0,x.jsxs)(M,{children:[(0,x.jsxs)(N,{children:[(0,x.jsx)(`strong`,{children:`Powered by AI`}),`AI content can be inaccurate or misleading.`,(0,x.jsx)(`br`,{}),`Review it carefully.`]}),(0,x.jsxs)(P,{onSubmit:e=>{e.preventDefault();let t=n.trim();t&&(a(e=>[...e,t]),r(``))},children:[(0,x.jsx)(F,{value:n,onChange:e=>r(e.target.value),placeholder:`Ask admin copilot`,"aria-label":`Ask admin copilot`}),(0,x.jsx)(I,{type:`submit`,disabled:!n.trim(),"aria-label":`Send`,children:(0,x.jsx)(h,{})})]})]})]})}var z=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAPoAAAD6AG1e1JrAAABwklEQVRoQ9XYv2oUURTH8e+eCAHBvY1l1gcwW4UYcCKI/2AmVbDZtRdtgj5AUIJRaxGLmDyA2TxAUmTdpNn4AJsNRjDF3iBYWMwEhMViZCyCaxBHnMj+Pt09MHfO4c4dOKd09PVb6r1n7sFDOrt7JEnMsIuikOdPn1AZq1Da2z9Ir16/JZH4z5xzbLc2Gfn0+cvCbreLmn6/T6fTpTR67nyKKOecdgEZQ5whzhBniDPEGeIMcYY4Q5whzhBniDPEGeIMcYa4kTOjZxfIaToIuFOrcaFSoeg2NApDbs/OQgr+0JNX7o6sXqvx6uWL4/VqY+3HJKMIzxYXuX/v7vF6/tFjXi+vUGgB260m1fHxgdjE5CV6/pB/7Ws/fng/EOt5z8TkFIXeAVcun4jFScJpSP5i39wFLP1ypEsry8Rx/hf9ThzHrDYaA7H1jXXyyv0JZYIg4Mr0ZXzP86axRpHq9eznMEa7vUN75x2nUsAwMsQZ4gxxhjhDnCHOEGeIM8QZ4gxxhjhDnCHOEGeIM+dO9rpKrHqxiqooDCl19w/SazduFtKg/0+u7NhqNbFsyrb1tslMGP3pmaGQJZ5NCLPksyHAdyTSf7P8LP1LAAAADnRFWHRTb2Z0d2FyZQBGaWdtYZ6xlmMAAAAASUVORK5CYII=`,B=o`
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
`,V=o`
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
`,H=o`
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
`,U=`#6929c4`,W=1e3,te=r(s)`
  && {
    display: flex;
    flex-direction: column;
    width: min(544px, calc(100vw - 32px));
    height: 626px;
    max-height: calc(100vh - 48px);
    overflow: hidden;
    border-radius: ${({theme:e})=>e.borderRadii.lg};
    --agent-accent: ${({$accent:e})=>e||U};
    ${({$entrance:e})=>e&&a`
        animation: ${V} 0.95s cubic-bezier(0.16, 1, 0.3, 1) both;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      animation: none;
    }
  }
`,G=r(s.Header)`
  && {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    flex-shrink: 0;
    padding: 24px 56px 16px 24px;
    border-bottom: none;
    font-weight: inherit;
    background-color: ${({theme:e})=>_(e,`surface`)};
  }
`,K=r.h2`
  margin: 0;
  ${g.xxl}
  font-weight: 600;
  color: ${({theme:e})=>_(e,`titleFg`)};
`,q=r.p`
  margin: 0;
  ${g.md}
  color: ${({theme:e})=>_(e,`bodyFg`)};
`,J=r(s.Close)`
  && {
    top: 19px;
    right: 14px;
  }
`,Y=r(s.Body)`
  && {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    height: auto;
    padding: 0;
    overflow: hidden;
    background: ${({theme:e})=>_(e,`chatBg`)};
  }
`,X=r.div`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
  padding: 16px 24px;
  overflow-y: auto;
`,Z=r.div`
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

  ${({$entrance:e})=>e&&a`
      transform-origin: 50% 100%;
      animation: ${H} 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.18s both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,Q=r.div`
  position: relative;
  z-index: 1;
  display: flex;
  gap: 8px;
  align-items: flex-start;
`,ne=r.div`
  position: relative;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  /* Brand logos stay circular; Figma 3520:27382 default uses 4px (Garden md). */
  border-radius: ${({$logo:e})=>e?`50%`:`4px`};
  background: ${({theme:e,$logo:t,$accent:n})=>t?n||_(e,`emphasis`):`transparent`};
  overflow: hidden;

  img {
    width: ${({$logo:e,$logoScale:t=1})=>e?`${t*100}%`:`100%`};
    height: ${({$logo:e,$logoScale:t=1})=>e?`${t*100}%`:`100%`};
    max-width: none;
    object-fit: cover;
    object-position: center;
    display: block;
  }
`,re=r.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ie=r.span`
  ${g.sm}
  font-weight: 600;
  color: ${({theme:e})=>_(e,`bodyFg`)};
`,ae=r.div`
  padding: 8px 12px;
  border-radius: 12px;
  background: ${({theme:e})=>_(e,`onEmphasis`)};
  ${g.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,oe=r.div`
  position: relative;
  z-index: 1;
  flex: 1;
`,se=r.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
`,ce=r(f)`
  && {
    /* Medium/Default: 14/20 regular, in the system face. */
    font-family: ${({theme:e})=>e.fonts.system};
    ${g.md}
    font-style: normal;
    font-weight: ${({theme:e})=>e.fontWeights.regular};
    /* Medium tracking. The theme has no letter-spacing token; -0.011em is -0.154px at 14px. */
    letter-spacing: -0.011em;
    font-feature-settings: 'liga' off, 'clig' off;
    color: ${({theme:e})=>_(e,`titleFg`)};
    background-color: ${({theme:e})=>_(e,`surface`)};
    text-align: center;
    transform-origin: center;
    opacity: 0;
    animation: ${B} 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: ${({$delay:e})=>`${e}ms`};

    &:hover,
    &:active,
    &:focus-visible {
      background-color: ${({theme:e})=>_(e,`surface`)};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      opacity: 1;
      animation: none;
    }
  }
`,le=r(d)`
  && {
    border-radius: ${({theme:e})=>e.borderRadii.full};
    /* Clear the pill curve. 12px padding sits under a 20px radius and clips the first word. */
    padding-inline: 20px;
  }
`,ue=r(s.Footer)`
  && {
    justify-content: space-between;
    flex-shrink: 0;
    margin-top: 0;
    padding: 16px 24px;
    border-top: ${({theme:e})=>`${e.borders.sm} ${_(e,`border`)}`};
  }
`,de=r.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  flex-shrink: 0;
  padding: 0 24px 16px;
`,fe=r.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,pe=r.div`
  flex: 1;
  min-width: 0;
`;function $({profile:e,onClose:t,onDone:n,entrance:r=!1}){let[i,a]=(0,b.useState)(!1),o=(0,b.useRef)(null),c=e?.suggestedQuestions||[],l=e?.agentName||`AI agent`,u=e?.agentGreeting||`Hi there. Got a question? I’m here to help.`,d=e?.brandTheme,p=!!(d?.useAssets&&d?.logo),m=p?d.logo:z,h=d?.logoScale??1,g=d?.accent,_=g||U;return(0,b.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=()=>o.current?.focus({preventScroll:!0});t();let n=window.requestAnimationFrame(t),r=window.setTimeout(t,e?40:360),i=window.setTimeout(()=>a(!0),W);return()=>{window.cancelAnimationFrame(n),window.clearTimeout(r),window.clearTimeout(i)}},[]),(0,x.jsxs)(te,{isCentered:!0,isAnimated:!r,$entrance:r,$accent:_,focusOnMount:!1,onClose:t,"aria-labelledby":`v12-agent-modal-title`,backdropProps:{style:{backgroundColor:`rgba(23, 26, 28, 0.45)`,backdropFilter:`blur(6px)`,WebkitBackdropFilter:`blur(6px)`}},children:[(0,x.jsxs)(G,{children:[(0,x.jsx)(K,{id:`v12-agent-modal-title`,children:e?.brand?`${e.brand} AI agent`:`Ask your AI agent questions`}),(0,x.jsx)(q,{children:`Ask your AI agent a customer question.`})]}),(0,x.jsxs)(Y,{children:[(0,x.jsx)(Z,{$accent:_,$entrance:r,"aria-hidden":`true`}),(0,x.jsxs)(X,{children:[(0,x.jsxs)(Q,{children:[(0,x.jsx)(ne,{$logo:p,$accent:g,$logoScale:h,"aria-hidden":`true`,children:(0,x.jsx)(`img`,{src:m,alt:``})}),(0,x.jsxs)(re,{children:[(0,x.jsx)(ie,{children:l}),(0,x.jsx)(ae,{children:u})]})]}),(0,x.jsx)(oe,{"aria-hidden":`true`})]}),(0,x.jsxs)(de,{children:[i?(0,x.jsx)(se,{children:c.map((e,t)=>(0,x.jsx)(ce,{size:`small`,isBasic:!1,$delay:t*90,children:e},e))}):null,(0,x.jsxs)(fe,{children:[(0,x.jsx)(pe,{children:(0,x.jsx)(le,{ref:o,placeholder:`Ask AI agent a question`,"aria-label":`Ask AI agent a question`})}),(0,x.jsx)(f,{isPrimary:!0,children:`Send`})]})]})]}),(0,x.jsxs)(ue,{children:[(0,x.jsx)(s.FooterItem,{children:(0,x.jsx)(f,{isLink:!0,children:`Customize tone and voice`})}),(0,x.jsx)(s.FooterItem,{children:(0,x.jsx)(f,{isPill:!0,onClick:n||t,children:`Done`})})]}),(0,x.jsx)(J,{"aria-label":`Close`})]})}var me=n(t(),1),he=o`
  from {
    opacity: 0;
    transform: scale(0.7);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,ge=o`
  0%, 100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.28); }
  50% { box-shadow: 0 8px 28px rgba(10, 13, 14, 0.4); }
`,_e=r.button`
  position: fixed;
  z-index: 1090;
  right: 24px;
  bottom: 24px;
  transition: right 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  /* Copilot is 360px plus its 8px gap. Sit at the bottom-right of the content, just left of it. */
  ${({$clearCopilot:e})=>e&&a`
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
  animation: ${he} 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;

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
`,ve=r.span`
  position: absolute;
  left: 2px;
  top: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.12);
`,ye=r.span`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #0f1110;
  display: grid;
  place-items: center;
  animation: ${ge} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function be(){return(0,x.jsx)(`svg`,{width:`22`,height:`18`,viewBox:`0 0 22 18`,fill:`none`,"aria-hidden":`true`,children:(0,x.jsx)(`path`,{d:`M2.5 2.75C2.5 1.78 3.28 1 4.25 1h13.5c.97 0 1.75.78 1.75 1.75v8c0 .97-.78 1.75-1.75 1.75H9.1L5.2 16.2a.6.6 0 0 1-.95-.48v-2.22H4.25C3.28 13.5 2.5 12.72 2.5 11.75v-9Z`,fill:`#ffffff`})})}function xe({onClick:e,hidden:t=!1,clearCopilot:n=!1}){return t?null:(0,me.createPortal)((0,x.jsxs)(_e,{type:`button`,onClick:e,$clearCopilot:n,"aria-label":`Open AI agent chat`,title:`Open AI agent`,children:[(0,x.jsx)(ve,{"aria-hidden":`true`}),(0,x.jsx)(ye,{"aria-hidden":`true`,children:(0,x.jsx)(be,{})})]}),document.body)}export{v as a,y as i,$ as n,R as r,xe as t};