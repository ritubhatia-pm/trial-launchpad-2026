import{a as e,f as t,r as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{i as a}from"./V7PostTrialLaunchpad-D9MbPSep.js";import{a as o,c as s,n as c,o as l,s as u}from"./check-circle-fill-C_mYPkWg.js";import{K as d}from"./LaunchpadMainContent-kMdWzoay.js";import{n as f}from"./chevron-horizontal-fill-BVZpa4sV.js";import{t as p}from"./ThemeProvider-zZ9YyecT.js";import{a as m,n as h,r as g,t as _}from"./flora-BiKoXRqK.js";import{i as v,n as y,r as b,t as x}from"./AgentFloater-CVEVM7HV.js";import{n as S,r as C,t as w}from"./arrow-left-stroke-wHzt10nR.js";var T=t(i(),1),E=r(),D=[`Help me get started`,`What can you do?`,`Show me examples`],O=e.aside`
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
`,k=e.div`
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
`,A=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  color: ${({theme:e})=>_(e,`bodyFg`)};
`,j=e.div`
  display: flex;
  gap: 2px;
`,M=e.div`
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
`,N=e.svg`
  width: 20px;
  height: 20px;
  margin-bottom: 4px;
`,P=e.h2`
  margin: 0 0 8px;
  font-size: 20px;
  line-height: 28px;
  font-weight: ${({theme:e})=>e.fontWeights.regular};
  letter-spacing: -0.45px;
  color: ${({theme:e})=>_(e,`titleFg`)};
`,F=e.button`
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
`,I=e.p`
  align-self: flex-end;
  max-width: 85%;
  margin: 8px 0 0;
  padding: 8px 12px;
  border-radius: 16px 16px 4px 16px;
  background: ${({theme:e})=>_(e,`recessed`)};
  ${h.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,L=e.div`
  position: relative;
  z-index: 1;
  padding: 16px 16px 20px;
`,R=e.p`
  margin: 0 0 16px;
  ${h.sm}
  text-align: center;
  color: ${({theme:e})=>_(e,`bodyFg`)};

  strong {
    display: block;
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    color: ${({theme:e})=>_(e,`titleFg`)};
  }
`,z=e.form`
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
`,B=e.input`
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
`,V=e.button`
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
`;function H(){return(0,E.jsxs)(N,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,E.jsx)(`defs`,{children:(0,E.jsxs)(`linearGradient`,{id:`v11-copilot-spark`,x1:`-1.7`,y1:`6.5`,x2:`16`,y2:`6.2`,gradientUnits:`userSpaceOnUse`,children:[(0,E.jsx)(`stop`,{stopColor:`#DAC9FF`}),(0,E.jsx)(`stop`,{offset:`0.42`,stopColor:`#A33FE1`}),(0,E.jsx)(`stop`,{offset:`1`,stopColor:`#6743E1`})]})}),(0,E.jsx)(`path`,{fill:`url(#v11-copilot-spark)`,d:`M1 7.513a1 1 0 0 1 .69-.953l2.583-.844a3.95 3.95 0 0 0 2.465-2.457l.808-2.56A1 1 0 0 1 9.452.695l.832 2.598a3.906 3.906 0 0 0 2.448 2.453l2.569.811a1 1 0 0 1 .004 1.906l-2.572.823a3.896 3.896 0 0 0-2.449 2.454l-.82 2.565a1 1 0 0 1-1.9.014l-.866-2.567A3.971 3.971 0 0 0 4.24 9.284l-2.547-.821A1 1 0 0 1 1 7.513Z`})]})}function U({prompt:e,onClose:t}){let[n,r]=(0,T.useState)(``),[i,a]=(0,T.useState)([]),o=e?[e,...i]:i;return(0,E.jsxs)(O,{"aria-label":`Admin copilot`,children:[(0,E.jsx)(k,{"aria-hidden":`true`}),(0,E.jsxs)(A,{children:[(0,E.jsx)(f,{size:`small`,"aria-label":`New conversation`,children:(0,E.jsx)(C,{})}),(0,E.jsxs)(j,{children:[(0,E.jsx)(f,{size:`small`,"aria-label":`Open in new window`,children:(0,E.jsx)(d,{})}),(0,E.jsx)(f,{size:`small`,"aria-label":`Expand`,children:(0,E.jsx)(S,{})}),(0,E.jsx)(f,{size:`small`,"aria-label":`Close admin copilot`,onClick:t,children:(0,E.jsx)(c,{})})]})]}),(0,E.jsxs)(M,{children:[(0,E.jsx)(H,{}),(0,E.jsx)(P,{children:`How can I help?`}),D.map(e=>(0,E.jsx)(F,{type:`button`,onClick:()=>a(t=>[...t,e]),children:e},e)),o.map((e,t)=>(0,E.jsx)(I,{children:e},`${e}-${t}`))]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(`strong`,{children:`Powered by AI`}),`AI content can be inaccurate or misleading.`,(0,E.jsx)(`br`,{}),`Review it carefully.`]}),(0,E.jsxs)(z,{onSubmit:e=>{e.preventDefault();let t=n.trim();t&&(a(e=>[...e,t]),r(``))},children:[(0,E.jsx)(B,{value:n,onChange:e=>r(e.target.value),placeholder:`Ask admin copilot`,"aria-label":`Ask admin copilot`}),(0,E.jsx)(V,{type:`submit`,disabled:!n.trim(),"aria-label":`Send`,children:(0,E.jsx)(w,{})})]})]})]})}var W=n`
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
`,G=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: #ffffff;
`,K=e.header`
  flex-shrink: 0;
`,q=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,J=e.nav`
  display: flex;
  flex-shrink: 0;
`,Y=e.p`
  margin: 0 0 24px;
  max-width: 68ch;
  padding: 14px 16px;
  border-radius: 8px;
  background: ${({$accent:e})=>`color-mix(in srgb, ${e} 10%, white)`};
  ${h.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,X=e.main`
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
`,Z=[`ai-agent`,`knowledge`,`ticket`];function Q({flow:e=`default`}){let t=typeof window<`u`?v(window.location.search):null,n=t?.stage===`launchpad`,[r,i]=(0,T.useState)(n?`launchpad`:`onboarding`),[c,d]=(0,T.useState)(()=>n?m(e===`retail`?g:`swiftfinance.io`):null),[f,h]=(0,T.useState)(!!t?.launchpad?.showAgentDock),[_,S]=(0,T.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[C,w]=(0,T.useState)(0),[D,O]=(0,T.useState)(`admin-center`),[k,A]=(0,T.useState)(!1),[j,M]=(0,T.useState)(!0),[N,P]=(0,T.useState)(!1),F=e=>{d(e),i(`launchpad`),S(!0),P(!0),h(!0)},I=()=>{h(!1),P(!1)},L=()=>h(!0);return r===`onboarding`?(0,E.jsxs)(p,{children:[(0,E.jsx)(W,{}),(0,E.jsx)(b,{flow:e,onComplete:F})]}):(0,E.jsxs)(p,{children:[(0,E.jsx)(W,{}),(0,E.jsxs)(G,{children:[(0,E.jsx)(K,{children:(0,E.jsx)(s,{currentProduct:D,onProductChange:e=>{O(e),w(0),A(!1)}})}),(0,E.jsxs)(q,{children:[(0,E.jsxs)(J,{"aria-label":`Admin Center`,children:[(0,E.jsx)(o,{currentProduct:D,activeNavItem:C,setActiveNavItem:w,isSubnavExpanded:k,setIsSubnavExpanded:A}),D===`knowledge`&&k&&(0,E.jsx)(l,{}),D===`ai-agents`&&k&&(0,E.jsx)(u,{})]}),(0,E.jsx)(X,{id:`launchpad-main`,tabIndex:-1,children:(0,E.jsx)(a,{topSectionReady:!0,hideCopilot:!0,afterHeader:c?.description?(0,E.jsx)(Y,{$accent:c.brandTheme?.accent||`#4F46E5`,children:c.description}):null,profile:c,initialDone:Z,agentViewLabel:`View AI agent`,onViewAgent:L,welcomeActive:f,essentialsHeading:c?.brand?`Review setup for ${c.brand}`:`Review your setup`})}),j?(0,E.jsx)(U,{onClose:()=>M(!1)}):null]}),_&&c?(0,E.jsx)(x,{hidden:f,onClick:L,clearCopilot:j}):null,f&&c?(0,E.jsx)(y,{profile:c,entrance:N,onClose:I,onDone:I}):null]})]})}export{Q as t};