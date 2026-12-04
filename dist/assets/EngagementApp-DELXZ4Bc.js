import{a as e,f as t,r as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{p as a}from"./StyledBaseIcon-C3jGMBjN.js";import{t as o}from"./ThemeProvider-BIdks3qc.js";import{at as s,it as c,nt as l,rt as u}from"./LaunchpadMainContent-C5fZFDgU.js";import{i as d}from"./V7PostTrialLaunchpad-WAN1r7Az.js";import{r as f,t as p}from"./figmaTasks-B_KWVqT7.js";var m=t(i(),1),h=r(),g={...a,borderRadii:{...a.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}},_=n`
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
`,v=e.a`
  position: absolute;
  left: 12px;
  top: 12px;
  z-index: 2000;
  padding: 10px 14px;
  border-radius: 8px;
  background: #2f3130;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;

  &:not(:focus) {
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    width: 1px;
    overflow: hidden;
    white-space: nowrap;
  }
`,y=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
  padding-left: env(safe-area-inset-left, 0px);
  padding-right: env(safe-area-inset-right, 0px);
`,b=e.header`
  flex-shrink: 0;
  max-width: 100%;
`,x=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`,S=e.nav`
  display: flex;
  flex-shrink: 0;
`,C=e.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0;
  margin-top: 4px;
  isolation: isolate;
  background: #ffffff;
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  flex: 1;
  align-self: stretch;
  min-height: 0;
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;
  padding-bottom: calc(24px + env(safe-area-inset-bottom, 0px));

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,w=e.div`
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1500;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(47, 49, 48, 0.92);
  color: #fff;
  font-size: 12px;
  line-height: 1.35;
  max-width: 240px;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);

  a {
    color: #d1f470;
    text-decoration: none;
    font-weight: 600;
  }

  a:hover {
    text-decoration: underline;
  }
`;function T({variant:e,label:t,summary:n}){let[r,i]=(0,m.useState)(0),[a,T]=(0,m.useState)(`admin-center`),[E,D]=(0,m.useState)(!1);return(0,h.jsxs)(o,{theme:g,children:[(0,h.jsx)(_,{}),(0,h.jsxs)(y,{children:[(0,h.jsx)(v,{href:`#launchpad-main`,children:`Skip to launchpad`}),(0,h.jsx)(b,{children:(0,h.jsx)(s,{currentProduct:a,onProductChange:e=>{T(e),i(0),D(!1)}})}),(0,h.jsxs)(x,{children:[(0,h.jsxs)(S,{"aria-label":`Admin Center`,children:[(0,h.jsx)(l,{currentProduct:a,activeNavItem:r,setActiveNavItem:i,isSubnavExpanded:E,setIsSubnavExpanded:D}),a===`knowledge`&&E&&(0,h.jsx)(u,{}),a===`ai-agents`&&E&&(0,h.jsx)(c,{})]}),(0,h.jsx)(C,{id:`launchpad-main`,tabIndex:-1,children:(0,h.jsx)(d,{hideCopilot:!1,taskList:p,useAuthoredTasks:!0,initialDone:f,animateInitialDone:!0,highlightTaskId:`ai-agent`,highlightVariant:e})})]}),(0,h.jsxs)(w,{children:[(0,h.jsx)(`strong`,{children:t}),(0,h.jsx)(`span`,{children:n}),(0,h.jsx)(`a`,{href:`../`,children:`All variants`})]})]})]})}export{T as t};