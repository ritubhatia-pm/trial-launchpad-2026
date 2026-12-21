import{a as e,d as t,l as n,r,t as i}from"./jsx-runtime-DnFORT_7.js";import{i as a}from"./V7PostTrialLaunchpad-BKVj7lAm.js";import{a as o,c as s,n as c,o as l,s as u}from"./check-circle-fill-CsjAEf_8.js";import{K as d}from"./LaunchpadMainContent-Cx9jVE3n.js";import{n as f}from"./chevron-horizontal-fill-BRlT19_P.js";import{t as p}from"./ThemeProvider-D3NLa2xQ.js";import{a as m,n as h,r as g,t as _}from"./flora-BhZ6yagZ.js";import{a as v,i as y,n as b,r as x,t as S}from"./AgentFloater-GYHzlmvM.js";import{n as C,r as w,t as T}from"./arrow-left-stroke-ChHQhafN.js";var E=t(n(),1),D=i(),O=[`Help me get started`,`What can you do?`,`Show me examples`],k=e.aside`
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
`,A=e.div`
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
`,j=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  color: ${({theme:e})=>_(e,`bodyFg`)};
`,M=e.div`
  display: flex;
  gap: 2px;
`,N=e.div`
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: ${({$thread:e})=>e?`flex-start`:`center`};
  gap: 8px;
  min-height: 0;
  padding: 0 24px 16px;
  overflow-y: auto;
`,P=e.div`
  align-self: flex-start;
  max-width: 92%;
  margin: 0;
  padding: 8px 12px;
  border-radius: 4px 16px 16px 16px;
  background: ${({theme:e})=>_(e,`surface`)};
  box-shadow: inset 0 0 0 1px ${({theme:e})=>_(e,`border`)};
  ${h.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,F=e.ol`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
`,I=e.svg`
  width: 20px;
  height: 20px;
  margin-bottom: 4px;
`,L=e.h2`
  margin: 0 0 8px;
  font-size: 20px;
  line-height: 28px;
  font-weight: ${({theme:e})=>e.fontWeights.regular};
  letter-spacing: -0.45px;
  color: ${({theme:e})=>_(e,`titleFg`)};
`,R=e.button`
  align-self: flex-start;
  margin: 0;
  padding: 8px 12px;
  border: 0;
  border-radius: ${({theme:e})=>e.borderRadii.full};
  background: ${({theme:e})=>_(e,`recessed`)};
  ${h.md}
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
`,z=e.p`
  align-self: flex-end;
  max-width: 85%;
  margin: 8px 0 0;
  padding: 8px 12px;
  border-radius: 16px 16px 4px 16px;
  background: ${({theme:e})=>_(e,`recessed`)};
  ${h.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,B=e.div`
  position: relative;
  z-index: 1;
  padding: 16px 16px 20px;
`,V=e.p`
  margin: 0 0 16px;
  ${h.sm}
  text-align: center;
  color: ${({theme:e})=>_(e,`bodyFg`)};

  strong {
    display: block;
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    color: ${({theme:e})=>_(e,`titleFg`)};
  }
`,H=e.form`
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
`,U=e.input`
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  ${h.md}
  font-family: inherit;
  color: ${({theme:e})=>_(e,`titleFg`)};

  &::placeholder {
    color: ${({theme:e})=>_(e,`bodyFg`)};
  }
`,W=e.button`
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
`;function G(){return(0,D.jsxs)(I,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,D.jsx)(`defs`,{children:(0,D.jsxs)(`linearGradient`,{id:`v11-copilot-spark`,x1:`-1.7`,y1:`6.5`,x2:`16`,y2:`6.2`,gradientUnits:`userSpaceOnUse`,children:[(0,D.jsx)(`stop`,{stopColor:`#DAC9FF`}),(0,D.jsx)(`stop`,{offset:`0.42`,stopColor:`#A33FE1`}),(0,D.jsx)(`stop`,{offset:`1`,stopColor:`#6743E1`})]})}),(0,D.jsx)(`path`,{fill:`url(#v11-copilot-spark)`,d:`M1 7.513a1 1 0 0 1 .69-.953l2.583-.844a3.95 3.95 0 0 0 2.465-2.457l.808-2.56A1 1 0 0 1 9.452.695l.832 2.598a3.906 3.906 0 0 0 2.448 2.453l2.569.811a1 1 0 0 1 .004 1.906l-2.572.823a3.896 3.896 0 0 0-2.449 2.454l-.82 2.565a1 1 0 0 1-1.9.014l-.866-2.567A3.971 3.971 0 0 0 4.24 9.284l-2.547-.821A1 1 0 0 1 1 7.513Z`})]})}function K({prompt:e,goalId:t,onClose:n}){let r=y(t),[i,a]=(0,E.useState)(``),[o,s]=(0,E.useState)([]),[l,u]=(0,E.useState)(null),p=e?[e,...o]:o,m=e=>{e.preventDefault();let t=i.trim();t&&(s(e=>[...e,t]),a(``))},h=e=>{u(e),s(t=>t[t.length-1]===e?t:[...t,e])};return(0,D.jsxs)(k,{"aria-label":`Admin copilot`,children:[(0,D.jsx)(A,{"aria-hidden":`true`}),(0,D.jsxs)(j,{children:[(0,D.jsx)(f,{size:`small`,"aria-label":`New conversation`,children:(0,D.jsx)(w,{})}),(0,D.jsxs)(M,{children:[(0,D.jsx)(f,{size:`small`,"aria-label":`Open in new window`,children:(0,D.jsx)(d,{})}),(0,D.jsx)(f,{size:`small`,"aria-label":`Expand`,children:(0,D.jsx)(C,{})}),(0,D.jsx)(f,{size:`small`,"aria-label":`Close admin copilot`,onClick:n,children:(0,D.jsx)(c,{})})]})]}),(0,D.jsxs)(N,{$thread:!!r,children:[r?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(P,{children:[(0,D.jsx)(`strong`,{children:r.readyTitle}),(0,D.jsx)(`br`,{}),r.readyBody]}),(0,D.jsxs)(P,{children:[`Because you chose `,r.label.toLowerCase(),`, these are the next steps, in that order. Pick one and I’ll stay with you on it.`]}),(0,D.jsx)(F,{children:r.steps.map((e,t)=>(0,D.jsx)(`li`,{children:(0,D.jsxs)(R,{type:`button`,onClick:()=>h(e),"aria-pressed":l===e,children:[t+1,`. `,e]})},e))}),l?(0,D.jsxs)(P,{children:[`Let’s start there. `,l,` It’s first in line because it supports `,r.label.toLowerCase(),`.`]}):null]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(G,{}),(0,D.jsx)(L,{children:`How can I help?`}),O.map(e=>(0,D.jsx)(R,{type:`button`,onClick:()=>s(t=>[...t,e]),children:e},e))]}),p.map((e,t)=>(0,D.jsx)(z,{children:e},`${e}-${t}`))]}),(0,D.jsxs)(B,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(`strong`,{children:`Powered by AI`}),`AI content can be inaccurate or misleading.`,(0,D.jsx)(`br`,{}),`Review it carefully.`]}),(0,D.jsxs)(H,{onSubmit:m,children:[(0,D.jsx)(U,{value:i,onChange:e=>a(e.target.value),placeholder:`Ask admin copilot`,"aria-label":`Ask admin copilot`}),(0,D.jsx)(W,{type:`submit`,disabled:!i.trim(),"aria-label":`Send`,children:(0,D.jsx)(T,{})})]})]})]})}var q=r`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`,J=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: #ffffff;
`,Y=e.header`
  flex-shrink: 0;
`,X=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,Z=e.nav`
  display: flex;
  flex-shrink: 0;
`,Q=e.p`
  margin: 0 0 24px;
  max-width: 68ch;
  padding: 14px 16px;
  border-radius: 8px;
  background: ${({$accent:e})=>`color-mix(in srgb, ${e} 10%, white)`};
  ${h.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,$=e.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: #ffffff;
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,ee=[`ai-agent`,`knowledge`,`ticket`];function te({flow:e=`default`}){let t=typeof window<`u`?v(window.location.search):null,n=t?.stage===`launchpad`,[r,i]=(0,E.useState)(n?`launchpad`:`onboarding`),[c,d]=(0,E.useState)(()=>n?m(e===`retail`?g:`swiftfinance.io`):null),[f,h]=(0,E.useState)(!!t?.launchpad?.showAgentDock),[_,y]=(0,E.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[C,w]=(0,E.useState)(0),[T,O]=(0,E.useState)(`admin-center`),[k,A]=(0,E.useState)(!1),[j,M]=(0,E.useState)(!0),[N,P]=(0,E.useState)(!1),F=e=>{d(e),i(`launchpad`),y(!0),P(!0),h(!0)},I=()=>{h(!1),P(!1)},L=()=>h(!0);return r===`onboarding`?(0,D.jsxs)(p,{children:[(0,D.jsx)(q,{}),(0,D.jsx)(x,{flow:e,onComplete:F})]}):(0,D.jsxs)(p,{children:[(0,D.jsx)(q,{}),(0,D.jsxs)(J,{children:[(0,D.jsx)(Y,{children:(0,D.jsx)(s,{currentProduct:T,onProductChange:e=>{O(e),w(0),A(!1)}})}),(0,D.jsxs)(X,{children:[(0,D.jsxs)(Z,{"aria-label":`Admin Center`,children:[(0,D.jsx)(o,{currentProduct:T,activeNavItem:C,setActiveNavItem:w,isSubnavExpanded:k,setIsSubnavExpanded:A}),T===`knowledge`&&k&&(0,D.jsx)(l,{}),T===`ai-agents`&&k&&(0,D.jsx)(u,{})]}),(0,D.jsx)($,{id:`launchpad-main`,tabIndex:-1,children:(0,D.jsx)(a,{topSectionReady:!0,hideCopilot:!0,afterHeader:c?.description?(0,D.jsx)(Q,{$accent:c.brandTheme?.accent||`#4F46E5`,children:c.description}):null,profile:c,initialDone:ee,agentViewLabel:`View AI agent`,onViewAgent:L,welcomeActive:f,essentialsHeading:c?.brand?`Review setup for ${c.brand}`:`Review your setup`})}),j?(0,D.jsx)(K,{goalId:c?.goalId,onClose:()=>M(!1)}):null]}),_&&c?(0,D.jsx)(S,{hidden:f,onClick:L,clearCopilot:j}):null,f&&c?(0,D.jsx)(b,{profile:c,entrance:N,onClose:I,onDone:I}):null]})]})}export{te as t};