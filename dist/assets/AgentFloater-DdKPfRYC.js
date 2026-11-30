import{a as e,f as t,i as n,l as r,n as i,t as a,u as o}from"./jsx-runtime-CVKsFo_p.js";import{t as s}from"./Modal-AB-5FE4b.js";import{i as c}from"./circle-check-fill-DPQZepQ4.js";import{t as l}from"./Button-b6C-bo9c.js";import{n as u,t as d}from"./flora-WT2_h2h_.js";var f=t(o(),1),p=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAPoAAAD6AG1e1JrAAABwklEQVRoQ9XYv2oUURTH8e+eCAHBvY1l1gcwW4UYcCKI/2AmVbDZtRdtgj5AUIJRaxGLmDyA2TxAUmTdpNn4AJsNRjDF3iBYWMwEhMViZCyCaxBHnMj+Pt09MHfO4c4dOKd09PVb6r1n7sFDOrt7JEnMsIuikOdPn1AZq1Da2z9Ir16/JZH4z5xzbLc2Gfn0+cvCbreLmn6/T6fTpTR67nyKKOecdgEZQ5whzhBniDPEGeIMcYY4Q5whzhBniDPEGeIMcYa4kTOjZxfIaToIuFOrcaFSoeg2NApDbs/OQgr+0JNX7o6sXqvx6uWL4/VqY+3HJKMIzxYXuX/v7vF6/tFjXi+vUGgB260m1fHxgdjE5CV6/pB/7Ws/fng/EOt5z8TkFIXeAVcun4jFScJpSP5i39wFLP1ypEsry8Rx/hf9ThzHrDYaA7H1jXXyyv0JZYIg4Mr0ZXzP86axRpHq9eznMEa7vUN75x2nUsAwMsQZ4gxxhjhDnCHOEGeIM8QZ4gxxhjhDnCHOEGeIM+dO9rpKrHqxiqooDCl19w/SazduFtKg/0+u7NhqNbFsyrb1tslMGP3pmaGQJZ5NCLPksyHAdyTSf7P8LP1LAAAADnRFWHRTb2Z0d2FyZQBGaWdtYZ6xlmMAAAAASUVORK5CYII=`,m=a(),h=i`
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
`,g=i`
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
`,_=i`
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
`,v=`#6929c4`,y=1e3,b=e(s)`
  && {
    display: flex;
    flex-direction: column;
    width: min(544px, calc(100vw - 32px));
    height: 626px;
    max-height: calc(100vh - 48px);
    overflow: hidden;
    border-radius: ${({theme:e})=>e.borderRadii.lg};
    --agent-accent: ${({$accent:e})=>e||v};
    ${({$entrance:e})=>e&&n`
        animation: ${g} 0.95s cubic-bezier(0.16, 1, 0.3, 1) both;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      animation: none;
    }
  }
`,x=e(s.Header)`
  && {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    flex-shrink: 0;
    padding: 24px 56px 16px 24px;
    border-bottom: none;
    font-weight: inherit;
    background-color: ${({theme:e})=>d(e,`surface`)};
  }
`,S=e.h2`
  margin: 0;
  ${u.xxl}
  font-weight: 600;
  color: ${({theme:e})=>d(e,`titleFg`)};
`,C=e.p`
  margin: 0;
  ${u.md}
  color: ${({theme:e})=>d(e,`bodyFg`)};
`,w=e(s.Close)`
  && {
    top: 19px;
    right: 14px;
  }
`,T=e(s.Body)`
  && {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    height: auto;
    padding: 0;
    overflow: hidden;
    background: ${({theme:e})=>d(e,`chatBg`)};
  }
`,E=e.div`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
  padding: 16px 24px;
  overflow-y: auto;
`,D=e.div`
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

  ${({$entrance:e})=>e&&n`
      transform-origin: 50% 100%;
      animation: ${_} 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.18s both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,O=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  gap: 8px;
  align-items: flex-start;
`,k=e.div`
  position: relative;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  /* Brand logos stay circular; Figma 3520:27382 default uses 4px (Garden md). */
  border-radius: ${({$logo:e})=>e?`50%`:`4px`};
  background: ${({theme:e,$logo:t,$accent:n})=>t?n||d(e,`emphasis`):`transparent`};
  overflow: hidden;

  img {
    width: ${({$logo:e,$logoScale:t=1})=>e?`${t*100}%`:`100%`};
    height: ${({$logo:e,$logoScale:t=1})=>e?`${t*100}%`:`100%`};
    max-width: none;
    object-fit: cover;
    object-position: center;
    display: block;
  }
`,A=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,j=e.span`
  ${u.sm}
  font-weight: 600;
  color: ${({theme:e})=>d(e,`bodyFg`)};
`,M=e.div`
  padding: 8px 12px;
  border-radius: 12px;
  background: ${({theme:e})=>d(e,`onEmphasis`)};
  ${u.md}
  color: ${({theme:e})=>d(e,`titleFg`)};
`,N=e.div`
  position: relative;
  z-index: 1;
  flex: 1;
`,P=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
`,F=e(l)`
  && {
    /* Medium/Default: 14/20 regular, in the system face. */
    font-family: ${({theme:e})=>e.fonts.system};
    ${u.md}
    font-style: normal;
    font-weight: ${({theme:e})=>e.fontWeights.regular};
    /* Medium tracking. The theme has no letter-spacing token; -0.011em is -0.154px at 14px. */
    letter-spacing: -0.011em;
    font-feature-settings: 'liga' off, 'clig' off;
    color: ${({theme:e})=>d(e,`titleFg`)};
    background-color: ${({theme:e})=>d(e,`surface`)};
    text-align: center;
    transform-origin: center;
    opacity: 0;
    animation: ${h} 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: ${({$delay:e})=>`${e}ms`};

    &:hover,
    &:active,
    &:focus-visible {
      background-color: ${({theme:e})=>d(e,`surface`)};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      opacity: 1;
      animation: none;
    }
  }
`,I=e(c)`
  && {
    border-radius: ${({theme:e})=>e.borderRadii.full};
    /* Clear the pill curve. 12px padding sits under a 20px radius and clips the first word. */
    padding-inline: 20px;
  }
`,L=e(s.Footer)`
  && {
    justify-content: space-between;
    flex-shrink: 0;
    margin-top: 0;
    padding: 16px 24px;
    border-top: ${({theme:e})=>`${e.borders.sm} ${d(e,`border`)}`};
  }
`,R=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  flex-shrink: 0;
  padding: 0 24px 16px;
`,z=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,B=e.div`
  flex: 1;
  min-width: 0;
`;function V({profile:e,onClose:t,onDone:n,entrance:r=!1}){let[i,a]=(0,f.useState)(!1),o=(0,f.useRef)(null),c=e?.suggestedQuestions||[],u=e?.agentName||`AI agent`,d=e?.agentGreeting||`Hi there. Got a question? I’m here to help.`,h=e?.brandTheme,g=!!(h?.useAssets&&h?.logo),_=g?h.logo:p,V=h?.logoScale??1,H=h?.accent,U=H||v;return(0,f.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=()=>o.current?.focus({preventScroll:!0});t();let n=window.requestAnimationFrame(t),r=window.setTimeout(t,e?40:360),i=window.setTimeout(()=>a(!0),y);return()=>{window.cancelAnimationFrame(n),window.clearTimeout(r),window.clearTimeout(i)}},[]),(0,m.jsxs)(b,{isCentered:!0,isAnimated:!r,$entrance:r,$accent:U,focusOnMount:!1,onClose:t,"aria-labelledby":`v12-agent-modal-title`,backdropProps:{style:{backgroundColor:`rgba(23, 26, 28, 0.45)`,backdropFilter:`blur(6px)`,WebkitBackdropFilter:`blur(6px)`}},children:[(0,m.jsxs)(x,{children:[(0,m.jsx)(S,{id:`v12-agent-modal-title`,children:e?.brand?`${e.brand} AI agent`:`Ask your AI agent questions`}),(0,m.jsx)(C,{children:`Ask your AI agent a customer question.`})]}),(0,m.jsxs)(T,{children:[(0,m.jsx)(D,{$accent:U,$entrance:r,"aria-hidden":`true`}),(0,m.jsxs)(E,{children:[(0,m.jsxs)(O,{children:[(0,m.jsx)(k,{$logo:g,$accent:H,$logoScale:V,"aria-hidden":`true`,children:(0,m.jsx)(`img`,{src:_,alt:``})}),(0,m.jsxs)(A,{children:[(0,m.jsx)(j,{children:u}),(0,m.jsx)(M,{children:d})]})]}),(0,m.jsx)(N,{"aria-hidden":`true`})]}),(0,m.jsxs)(R,{children:[i?(0,m.jsx)(P,{children:c.map((e,t)=>(0,m.jsx)(F,{size:`small`,isBasic:!1,$delay:t*90,children:e},e))}):null,(0,m.jsxs)(z,{children:[(0,m.jsx)(B,{children:(0,m.jsx)(I,{ref:o,placeholder:`Ask AI agent a question`,"aria-label":`Ask AI agent a question`})}),(0,m.jsx)(l,{isPrimary:!0,children:`Send`})]})]})]}),(0,m.jsxs)(L,{children:[(0,m.jsx)(s.FooterItem,{children:(0,m.jsx)(l,{isLink:!0,children:`Customize tone and voice`})}),(0,m.jsx)(s.FooterItem,{children:(0,m.jsx)(l,{isPill:!0,onClick:n||t,children:`Done`})})]}),(0,m.jsx)(w,{"aria-label":`Close`})]})}var H=t(r(),1),U=i`
  from {
    opacity: 0;
    transform: scale(0.7);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,W=i`
  0%, 100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.28); }
  50% { box-shadow: 0 8px 28px rgba(10, 13, 14, 0.4); }
`,G=e.button`
  position: fixed;
  z-index: 1090;
  right: 24px;
  bottom: 24px;
  transition: right 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  /* Copilot is 360px plus its 8px gap. Sit at the bottom-right of the content, just left of it. */
  ${({$clearCopilot:e})=>e&&n`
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
  animation: ${U} 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;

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
`,K=e.span`
  position: absolute;
  left: 2px;
  top: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.12);
`,q=e.span`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #0f1110;
  display: grid;
  place-items: center;
  animation: ${W} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function J(){return(0,m.jsx)(`svg`,{width:`22`,height:`18`,viewBox:`0 0 22 18`,fill:`none`,"aria-hidden":`true`,children:(0,m.jsx)(`path`,{d:`M2.5 2.75C2.5 1.78 3.28 1 4.25 1h13.5c.97 0 1.75.78 1.75 1.75v8c0 .97-.78 1.75-1.75 1.75H9.1L5.2 16.2a.6.6 0 0 1-.95-.48v-2.22H4.25C3.28 13.5 2.5 12.72 2.5 11.75v-9Z`,fill:`#ffffff`})})}function Y({onClick:e,hidden:t=!1,clearCopilot:n=!1}){return t?null:(0,H.createPortal)((0,m.jsxs)(G,{type:`button`,onClick:e,$clearCopilot:n,"aria-label":`Open AI agent chat`,title:`Open AI agent`,children:[(0,m.jsx)(K,{"aria-hidden":`true`}),(0,m.jsx)(q,{"aria-hidden":`true`,children:(0,m.jsx)(J,{})})]}),document.body)}export{V as n,Y as t};