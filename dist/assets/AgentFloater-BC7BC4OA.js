import{C as e,D as t,E as n,S as r,a as i,b as a,k as o}from"./StyledButton-BWdti6YB.js";import{a as s,n as c}from"./chevron-horizontal-fill-E9m-raVF.js";import{J as l,V as u}from"./LaunchpadMainContent-ClyGOf4U.js";import{o as d}from"./sparkle-fill-DIUHkly3.js";import{c as f}from"./joes-coffee-logo-CFtw8vs0.js";import{n as p,r as m,t as h}from"./arrow-left-stroke-Co0wniIa.js";import{n as g,t as _}from"./flora-C4Fb16p4.js";var v=[{id:`01-welcome-title`,label:`01 — Welcome · title`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!1}},{id:`02-welcome-subline`,label:`02 — Welcome · subline + spinner`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!0,showWebsite:!1}},{id:`03-welcome-form-enter`,label:`03 — Welcome · form entering`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!0}},{id:`04-welcome-form`,label:`04 — Welcome · website form`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!0}},{id:`05-setup-skeleton-loading-1`,label:`05 — Setup · opening the website`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:400}},{id:`06-setup-snapshot`,label:`06 — Setup · snapshot captured, reading pages`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:1600}},{id:`07-setup-snapshot-overlay`,label:`07 — Setup · company identified`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:3200}},{id:`08-setup-card-1-loading-2`,label:`08 — Setup · drafting knowledge (2 of 3)`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:4400}},{id:`09-setup-card-2-loading-3`,label:`09 — Setup · training the agent`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:1e4}},{id:`10-setup-cards-3`,label:`10 — Setup · writing the first ticket`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:16500}},{id:`11-review`,label:`11 — Review · profile + Test your AI agent`,stage:`onboarding`,onboarding:{step:`review`}},{id:`12-launchpad-floater`,label:`12 — Launchpad · floater`,stage:`launchpad`,launchpad:{showFloater:!0,showAgentDock:!1,showConfetti:!1}},{id:`13-launchpad-agent`,label:`13 — Launchpad · agent dock`,stage:`launchpad`,launchpad:{showFloater:!0,showAgentDock:!0,showConfetti:!1}}];function y(e=``){try{let t=new URLSearchParams(e).get(`v12Frame`);return t&&v.find(e=>e.id===t)||null}catch{return null}}var ee=``+new URL(`retail-confirm-zClBoN-a.jpg`,import.meta.url).href,b=o(t(),1),x=i(),S=[`Help me get started`,`What can you do?`,`Show me examples`],C=e.aside`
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
`,w=e.div`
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
`,T=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  color: ${({theme:e})=>_(e,`bodyFg`)};
`,E=e.div`
  display: flex;
  gap: 2px;
`,D=e.div`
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
`,O=e.svg`
  width: 20px;
  height: 20px;
  margin-bottom: 4px;
`,k=e.h2`
  margin: 0 0 8px;
  font-size: 20px;
  line-height: 28px;
  font-weight: ${({theme:e})=>e.fontWeights.regular};
  letter-spacing: -0.45px;
  color: ${({theme:e})=>_(e,`titleFg`)};
`,A=e.button`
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
`,j=e.p`
  align-self: flex-end;
  max-width: 85%;
  margin: 8px 0 0;
  padding: 8px 12px;
  border-radius: 16px 16px 4px 16px;
  background: ${({theme:e})=>_(e,`recessed`)};
  ${g.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,M=e.div`
  position: relative;
  z-index: 1;
  padding: 16px 16px 20px;
`,N=e.p`
  margin: 0 0 16px;
  ${g.sm}
  text-align: center;
  color: ${({theme:e})=>_(e,`bodyFg`)};

  strong {
    display: block;
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    color: ${({theme:e})=>_(e,`titleFg`)};
  }
`,P=e.form`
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
`,F=e.input`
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
`,I=e.button`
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
`;function L(){return(0,x.jsxs)(O,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,x.jsx)(`defs`,{children:(0,x.jsxs)(`linearGradient`,{id:`v12-copilot-spark`,x1:`-1.7`,y1:`6.5`,x2:`16`,y2:`6.2`,gradientUnits:`userSpaceOnUse`,children:[(0,x.jsx)(`stop`,{stopColor:`#DAC9FF`}),(0,x.jsx)(`stop`,{offset:`0.42`,stopColor:`#A33FE1`}),(0,x.jsx)(`stop`,{offset:`1`,stopColor:`#6743E1`})]})}),(0,x.jsx)(`path`,{fill:`url(#v12-copilot-spark)`,d:`M1 7.513a1 1 0 0 1 .69-.953l2.583-.844a3.95 3.95 0 0 0 2.465-2.457l.808-2.56A1 1 0 0 1 9.452.695l.832 2.598a3.906 3.906 0 0 0 2.448 2.453l2.569.811a1 1 0 0 1 .004 1.906l-2.572.823a3.896 3.896 0 0 0-2.449 2.454l-.82 2.565a1 1 0 0 1-1.9.014l-.866-2.567A3.971 3.971 0 0 0 4.24 9.284l-2.547-.821A1 1 0 0 1 1 7.513Z`})]})}function R({prompt:e,onClose:t}){let[n,r]=(0,b.useState)(``),[i,a]=(0,b.useState)([]),o=e?[e,...i]:i;return(0,x.jsxs)(C,{"aria-label":`Admin copilot`,children:[(0,x.jsx)(w,{"aria-hidden":`true`}),(0,x.jsxs)(T,{children:[(0,x.jsx)(s,{size:`small`,"aria-label":`New conversation`,children:(0,x.jsx)(m,{})}),(0,x.jsxs)(E,{children:[(0,x.jsx)(s,{size:`small`,"aria-label":`Open in new window`,children:(0,x.jsx)(l,{})}),(0,x.jsx)(s,{size:`small`,"aria-label":`Expand`,children:(0,x.jsx)(p,{})}),(0,x.jsx)(s,{size:`small`,"aria-label":`Close admin copilot`,onClick:t,children:(0,x.jsx)(u,{})})]})]}),(0,x.jsxs)(D,{children:[(0,x.jsx)(L,{}),(0,x.jsx)(k,{children:`How can I help?`}),S.map(e=>(0,x.jsx)(A,{type:`button`,onClick:()=>a(t=>[...t,e]),children:e},e)),o.map((e,t)=>(0,x.jsx)(j,{children:e},`${e}-${t}`))]}),(0,x.jsxs)(M,{children:[(0,x.jsxs)(N,{children:[(0,x.jsx)(`strong`,{children:`Powered by AI`}),`AI content can be inaccurate or misleading.`,(0,x.jsx)(`br`,{}),`Review it carefully.`]}),(0,x.jsxs)(P,{onSubmit:e=>{e.preventDefault();let t=n.trim();t&&(a(e=>[...e,t]),r(``))},children:[(0,x.jsx)(F,{value:n,onChange:e=>r(e.target.value),placeholder:`Ask admin copilot`,"aria-label":`Ask admin copilot`}),(0,x.jsx)(I,{type:`submit`,disabled:!n.trim(),"aria-label":`Send`,children:(0,x.jsx)(h,{})})]})]})]})}var z=a`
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
`,B=a`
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
`,V=1e3,H=e(c)`
  && {
    display: flex;
    flex-direction: column;
    width: min(544px, calc(100vw - 32px));
    height: 626px;
    max-height: calc(100vh - 48px);
    overflow: hidden;
    border-radius: ${({theme:e})=>e.borderRadii.lg};
    --agent-accent: rgba(10, 13, 14, 0.4);
    ${({$entrance:e})=>e&&r`
        animation: ${B} 0.95s cubic-bezier(0.16, 1, 0.3, 1) both;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      animation: none;
    }
  }
`,U=e(c.Header)`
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
`,te=e.h2`
  margin: 0;
  ${g.xxl}
  font-weight: 600;
  color: ${({theme:e})=>_(e,`titleFg`)};
`,W=e.p`
  margin: 0;
  ${g.md}
  color: ${({theme:e})=>_(e,`bodyFg`)};
`,G=e(c.Close)`
  && {
    top: 19px;
    right: 14px;
  }
`,K=e(c.Body)`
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
`,q=e.div`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
  padding: 16px 24px;
  overflow-y: auto;
`,J=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  gap: 8px;
  align-items: flex-start;
`,Y=e.div`
  position: relative;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: ${({$logo:e})=>e?`50%`:`8px`};
  background: ${({theme:e,$logo:t,$accent:n})=>t?n||_(e,`emphasis`):_(e,`agentBg`)};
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
    background: ${({theme:e})=>_(e,`onEmphasis`)};
    transform: translateY(-50%);
  }

  &::before {
    left: 9px;
  }

  &::after {
    right: 9px;
  }
`}
`,X=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Z=e.span`
  ${g.sm}
  font-weight: 600;
  color: ${({theme:e})=>_(e,`bodyFg`)};
`,Q=e.div`
  padding: 8px 12px;
  border-radius: 12px;
  background: ${({theme:e})=>_(e,`onEmphasis`)};
  ${g.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,ne=e.div`
  position: relative;
  z-index: 1;
  flex: 1;
`,re=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
`,ie=e(f)`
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
    animation: ${z} 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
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
`,ae=e(d)`
  && {
    border-radius: ${({theme:e})=>e.borderRadii.full};
    /* Clear the pill curve. 12px padding sits under a 20px radius and clips the first word. */
    padding-inline: 20px;
  }
`,oe=e(c.Footer)`
  && {
    justify-content: flex-end;
    flex-shrink: 0;
    margin-top: 0;
    padding: 16px 24px;
    border-top: ${({theme:e})=>`${e.borders.sm} ${_(e,`border`)}`};
  }
`,se=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  flex-shrink: 0;
  padding: 0 24px 16px;
`,ce=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,le=e.div`
  flex: 1;
  min-width: 0;
`;function ue({profile:e,onClose:t,onDone:n,entrance:r=!1}){let[i,a]=(0,b.useState)(!1),o=(0,b.useRef)(null),s=e?.suggestedQuestions||[],l=e?.agentName||`AI agent`,u=e?.agentGreeting||`Hi there. Got a question? I’m here to help.`,d=e?.brandTheme,p=!!(d?.useAssets&&d?.logo),m=d?.logo,h=d?.logoScale??1,g=d?.accent;return(0,b.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=()=>o.current?.focus({preventScroll:!0});t();let n=window.requestAnimationFrame(t),r=window.setTimeout(t,e?40:360),i=window.setTimeout(()=>a(!0),V);return()=>{window.cancelAnimationFrame(n),window.clearTimeout(r),window.clearTimeout(i)}},[]),(0,x.jsxs)(H,{isCentered:!0,isAnimated:!r,$entrance:r,focusOnMount:!1,onClose:t,"aria-labelledby":`v12-agent-modal-title`,backdropProps:{style:{backgroundColor:`rgba(23, 26, 28, 0.45)`,backdropFilter:`blur(6px)`,WebkitBackdropFilter:`blur(6px)`}},children:[(0,x.jsxs)(U,{children:[(0,x.jsx)(te,{id:`v12-agent-modal-title`,children:e?.brand?`${e.brand} AI agent`:`Ask your AI agent questions`}),(0,x.jsx)(W,{children:`Ask your AI agent a customer question.`})]}),(0,x.jsxs)(K,{children:[(0,x.jsxs)(q,{children:[(0,x.jsxs)(J,{children:[(0,x.jsx)(Y,{$logo:p,$accent:g,$logoScale:h,"aria-hidden":`true`,children:p?(0,x.jsx)(`img`,{src:m,alt:``}):null}),(0,x.jsxs)(X,{children:[(0,x.jsx)(Z,{children:l}),(0,x.jsx)(Q,{children:u})]})]}),(0,x.jsx)(ne,{"aria-hidden":`true`})]}),(0,x.jsxs)(se,{children:[i?(0,x.jsx)(re,{children:s.map((e,t)=>(0,x.jsx)(ie,{size:`small`,isBasic:!1,$delay:t*90,children:e},e))}):null,(0,x.jsxs)(ce,{children:[(0,x.jsx)(le,{children:(0,x.jsx)(ae,{ref:o,placeholder:`Ask AI agent a question`,"aria-label":`Ask AI agent a question`})}),(0,x.jsx)(f,{isPrimary:!0,children:`Send`})]})]})]}),(0,x.jsx)(oe,{children:(0,x.jsx)(c.FooterItem,{children:(0,x.jsx)(f,{isPill:!0,onClick:n||t,children:`I’m done for now`})})}),(0,x.jsx)(G,{"aria-label":`Close`})]})}var de=o(n(),1),fe=a`
  from {
    opacity: 0;
    transform: scale(0.7);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,pe=a`
  0%, 100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.28); }
  50% { box-shadow: 0 8px 28px rgba(10, 13, 14, 0.4); }
`,$=e.button`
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
  animation: ${fe} 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;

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
`,me=e.span`
  position: absolute;
  left: 2px;
  top: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.12);
`,he=e.span`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #0f1110;
  display: grid;
  place-items: center;
  animation: ${pe} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function ge(){return(0,x.jsx)(`svg`,{width:`22`,height:`18`,viewBox:`0 0 22 18`,fill:`none`,"aria-hidden":`true`,children:(0,x.jsx)(`path`,{d:`M2.5 2.75C2.5 1.78 3.28 1 4.25 1h13.5c.97 0 1.75.78 1.75 1.75v8c0 .97-.78 1.75-1.75 1.75H9.1L5.2 16.2a.6.6 0 0 1-.95-.48v-2.22H4.25C3.28 13.5 2.5 12.72 2.5 11.75v-9Z`,fill:`#ffffff`})})}function _e({onClick:e,hidden:t=!1,clearCopilot:n=!1}){return t?null:(0,de.createPortal)((0,x.jsxs)($,{type:`button`,onClick:e,$clearCopilot:n,"aria-label":`Open AI agent chat`,title:`Open AI agent`,children:[(0,x.jsx)(me,{"aria-hidden":`true`}),(0,x.jsx)(he,{"aria-hidden":`true`,children:(0,x.jsx)(ge,{})})]}),document.body)}export{y as a,ee as i,ue as n,R as r,_e as t};