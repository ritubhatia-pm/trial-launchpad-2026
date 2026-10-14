import{A as e,O as t,S as n,a as r,w as i}from"./StyledButton-DxG7bmeN.js";import{Z as a,at as o,it as s,ot as c,rt as l,z as u}from"./LaunchpadMainContent-e_mEDryW.js";import{h as d}from"./chevron-horizontal-fill-eANzaGaD.js";import{r as f}from"./V7PostTrialLaunchpad-5Nx4Et2X.js";import{t as p}from"./ThemeProvider-DRZprEAa.js";import{a as m,n as h,r as g,t as _}from"./flora-DJnXUPVz.js";import{i as v,n as y,r as b,t as x}from"./AgentFloater-C_0BXvZo.js";var S=e(t()),C=r(),w=(0,S.forwardRef)(({title:e,titleId:t,...n},r)=>(0,C.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,C.jsx)(`title`,{id:t,children:e}):null,(0,C.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M1.5 9.5H1C.7 9.5.5 9.3.5 9V1C.5.7.7.5 1 .5h11c.3 0 .5.2.5.5v3.5m-9-1h6m-3 6h6m-6 3h6M4 6.5h11c.3 0 .5.2.5.5v8c0 .3-.2.5-.5.5H4c-.3 0-.5-.2-.5-.5V7c0-.3.2-.5.5-.5z`})]})),T=(0,S.forwardRef)(({title:e,titleId:t,...n},r)=>(0,C.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,C.jsx)(`title`,{id:t,children:e}):null,(0,C.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M4.5.5H1C.72.5.5.72.5 1v3.5m15 0V1c0-.28-.22-.5-.5-.5h-3.5m-11 11V15c0 .28.22.5.5.5h3.5m11-4V15c0 .28-.22.5-.5.5h-3.5m-7-11L1 1m10.5 3.5L15 1M4.5 11.5L1 15m10.5-3.5L15 15`})]})),E=(0,S.forwardRef)(({title:e,titleId:t,...n},r)=>(0,C.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,C.jsx)(`title`,{id:t,children:e}):null,(0,C.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M1 8.5h14.5m-10-5L.9 8.1c-.2.2-.2.5 0 .7l4.6 4.6`})]})),D=[`Help me get started`,`What can you do?`,`Show me examples`],O=i.aside`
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
`,k=i.div`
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
`,A=i.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  color: ${({theme:e})=>_(e,`bodyFg`)};
`,j=i.div`
  display: flex;
  gap: 2px;
`,M=i.div`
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
`,N=i.svg`
  width: 20px;
  height: 20px;
  margin-bottom: 4px;
`,P=i.h2`
  margin: 0 0 8px;
  font-size: 20px;
  line-height: 28px;
  font-weight: ${({theme:e})=>e.fontWeights.regular};
  letter-spacing: -0.45px;
  color: ${({theme:e})=>_(e,`titleFg`)};
`,F=i.button`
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
`,I=i.p`
  align-self: flex-end;
  max-width: 85%;
  margin: 8px 0 0;
  padding: 8px 12px;
  border-radius: 16px 16px 4px 16px;
  background: ${({theme:e})=>_(e,`recessed`)};
  ${h.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,L=i.div`
  position: relative;
  z-index: 1;
  padding: 16px 16px 20px;
`,R=i.p`
  margin: 0 0 16px;
  ${h.sm}
  text-align: center;
  color: ${({theme:e})=>_(e,`bodyFg`)};

  strong {
    display: block;
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    color: ${({theme:e})=>_(e,`titleFg`)};
  }
`,z=i.form`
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
`,B=i.input`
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
`,V=i.button`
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
`;function H(){return(0,C.jsxs)(N,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,C.jsx)(`defs`,{children:(0,C.jsxs)(`linearGradient`,{id:`v11-copilot-spark`,x1:`-1.7`,y1:`6.5`,x2:`16`,y2:`6.2`,gradientUnits:`userSpaceOnUse`,children:[(0,C.jsx)(`stop`,{stopColor:`#DAC9FF`}),(0,C.jsx)(`stop`,{offset:`0.42`,stopColor:`#A33FE1`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#6743E1`})]})}),(0,C.jsx)(`path`,{fill:`url(#v11-copilot-spark)`,d:`M1 7.513a1 1 0 0 1 .69-.953l2.583-.844a3.95 3.95 0 0 0 2.465-2.457l.808-2.56A1 1 0 0 1 9.452.695l.832 2.598a3.906 3.906 0 0 0 2.448 2.453l2.569.811a1 1 0 0 1 .004 1.906l-2.572.823a3.896 3.896 0 0 0-2.449 2.454l-.82 2.565a1 1 0 0 1-1.9.014l-.866-2.567A3.971 3.971 0 0 0 4.24 9.284l-2.547-.821A1 1 0 0 1 1 7.513Z`})]})}function U({prompt:e,onClose:t}){let[n,r]=(0,S.useState)(``),[i,o]=(0,S.useState)([]),s=e?[e,...i]:i;return(0,C.jsxs)(O,{"aria-label":`Admin copilot`,children:[(0,C.jsx)(k,{"aria-hidden":`true`}),(0,C.jsxs)(A,{children:[(0,C.jsx)(d,{size:`small`,"aria-label":`New conversation`,children:(0,C.jsx)(w,{})}),(0,C.jsxs)(j,{children:[(0,C.jsx)(d,{size:`small`,"aria-label":`Open in new window`,children:(0,C.jsx)(a,{})}),(0,C.jsx)(d,{size:`small`,"aria-label":`Expand`,children:(0,C.jsx)(T,{})}),(0,C.jsx)(d,{size:`small`,"aria-label":`Close admin copilot`,onClick:t,children:(0,C.jsx)(u,{})})]})]}),(0,C.jsxs)(M,{children:[(0,C.jsx)(H,{}),(0,C.jsx)(P,{children:`How can I help?`}),D.map(e=>(0,C.jsx)(F,{type:`button`,onClick:()=>o(t=>[...t,e]),children:e},e)),s.map((e,t)=>(0,C.jsx)(I,{children:e},`${e}-${t}`))]}),(0,C.jsxs)(L,{children:[(0,C.jsxs)(R,{children:[(0,C.jsx)(`strong`,{children:`Powered by AI`}),`AI content can be inaccurate or misleading.`,(0,C.jsx)(`br`,{}),`Review it carefully.`]}),(0,C.jsxs)(z,{onSubmit:e=>{e.preventDefault();let t=n.trim();t&&(o(e=>[...e,t]),r(``))},children:[(0,C.jsx)(B,{value:n,onChange:e=>r(e.target.value),placeholder:`Ask admin copilot`,"aria-label":`Ask admin copilot`}),(0,C.jsx)(V,{type:`submit`,disabled:!n.trim(),"aria-label":`Send`,children:(0,C.jsx)(E,{})})]})]})]})}var W=n`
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
`,G=i.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: #ffffff;
`,K=i.header`
  flex-shrink: 0;
`,q=i.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,J=i.nav`
  display: flex;
  flex-shrink: 0;
`,Y=i.p`
  margin: 0 0 24px;
  max-width: 68ch;
  padding: 14px 16px;
  border-radius: 8px;
  background: ${({$accent:e})=>`color-mix(in srgb, ${e} 10%, white)`};
  ${h.md}
  color: ${({theme:e})=>_(e,`titleFg`)};
`,X=i.main`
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
`,Z=[`ai-agent`,`knowledge`,`copilot`,`ticket`];function Q({flow:e=`default`}){let t=typeof window<`u`?v(window.location.search):null,n=t?.stage===`launchpad`,[r,i]=(0,S.useState)(n?`launchpad`:`onboarding`),[a,u]=(0,S.useState)(()=>n?m(e===`retail`?g:`swiftfinance.io`):null),[d,h]=(0,S.useState)(!!t?.launchpad?.showAgentDock),[_,w]=(0,S.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[T,E]=(0,S.useState)(0),[D,O]=(0,S.useState)(`admin-center`),[k,A]=(0,S.useState)(!1),[j,M]=(0,S.useState)(!0),[N,P]=(0,S.useState)(!1),F=e=>{u(e),i(`launchpad`),w(!0),P(!0),h(!0)},I=()=>{h(!1),P(!1)},L=()=>h(!0);return r===`onboarding`?(0,C.jsxs)(p,{children:[(0,C.jsx)(W,{}),(0,C.jsx)(b,{flow:e,onComplete:F})]}):(0,C.jsxs)(p,{children:[(0,C.jsx)(W,{}),(0,C.jsxs)(G,{children:[(0,C.jsx)(K,{children:(0,C.jsx)(c,{currentProduct:D,onProductChange:e=>{O(e),E(0),A(!1)}})}),(0,C.jsxs)(q,{children:[(0,C.jsxs)(J,{"aria-label":`Admin Center`,children:[(0,C.jsx)(l,{currentProduct:D,activeNavItem:T,setActiveNavItem:E,isSubnavExpanded:k,setIsSubnavExpanded:A}),D===`knowledge`&&k&&(0,C.jsx)(s,{}),D===`ai-agents`&&k&&(0,C.jsx)(o,{})]}),(0,C.jsx)(X,{id:`launchpad-main`,tabIndex:-1,children:(0,C.jsx)(f,{topSectionReady:!0,hideCopilot:!0,afterHeader:a?.description?(0,C.jsx)(Y,{$accent:a.brandTheme?.accent||`#4F46E5`,children:a.description}):null,profile:a,initialDone:Z,agentViewLabel:`View AI agent`,onViewAgent:L,welcomeActive:d,essentialsHeading:a?.brand?`Review setup for ${a.brand}`:`Review your setup`})}),j?(0,C.jsx)(U,{onClose:()=>M(!1)}):null]}),_&&a?(0,C.jsx)(x,{hidden:d,onClick:L,clearCopilot:j}):null,d&&a?(0,C.jsx)(y,{profile:a,entrance:N,onClose:I,onDone:I}):null]})]})}export{Q as t};