import{a as e,f as t,r as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{at as a,it as o,nt as s,rt as c}from"./LaunchpadMainContent-C5fZFDgU.js";import{i as l}from"./V7PostTrialLaunchpad-DZLz7M03.js";import{t as u}from"./ThemeProvider-BRS6lIgd.js";import{i as d,r as f,t as p}from"./domainProfile-CbvmKlcs.js";import{r as m,t as h}from"./AdminCopilotPanel-xZKGTFKZ.js";import{t as g}from"./flora-csGJYo9D.js";import{t as _}from"./OnboardingFlow-BIXSr_jH.js";import{n as v,t as y}from"./AgentFloater-iBAGxGiQ.js";var b=t(i()),x=r(),S=(0,b.forwardRef)(({title:e,titleId:t,...n},r)=>(0,x.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,x.jsx)(`title`,{id:t,children:e}):null,(0,x.jsx)(`path`,{fill:`currentColor`,d:`M5.5 13a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm8 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-8 .9a.6.6 0 100 1.2.6.6 0 000-1.2zm8 0a.6.6 0 100 1.2.6.6 0 000-1.2zM2.5 0a.5.5 0 01.43.245l.038.08L3.596 2H15a1 1 0 01.965 1.262l-.037.11-2 5a1 1 0 01-.807.62L13 9H6c-.053 0-.105-.004-.156-.012L5.04 11h9.46a.5.5 0 01.09.992L14.5 12H5.039a1 1 0 01-.969-1.25l.04-.121.853-2.135L2.152.999.5 1A.5.5 0 01.008.59L0 .5A.5.5 0 01.41.008L.5 0h2z`})]})),C=n`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({theme:e})=>g(e,`canvas`)};
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`,w=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>g(e,`canvas`)};
`,T=e.header`
  flex-shrink: 0;
`,E=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,D=e.nav`
  display: flex;
  flex-shrink: 0;
`,O=e.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({theme:e})=>g(e,`canvas`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  /* Shared V7 launchpad shell defaults to white; keep the page fill as bg-subtle. */
  & > article {
    background: ${({theme:e})=>g(e,`canvas`)};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,k=[],A=[{after:`knowledge`,task:{id:`retail-skills`,title:`Automate retail requests`,description:`Your AI agent can track orders, start returns, and answer sizing questions.`,actions:[{label:`Review retail skills`,icon:S,variant:`primary`}]}}];function j({flow:e=`default`}){let t=typeof window<`u`?m(window.location.search):null,n=t?.stage===`launchpad`,[r,i]=(0,b.useState)(n?`launchpad`:`onboarding`),[g,S]=(0,b.useState)(()=>n?t?.launchpad?.fromDescription?f(t.launchpad.businessDescription||`Clayfolk is a small pottery brand based in Denver, Colorado, making colorful planters and home goods by hand.`):d(e===`retail`?p:`swiftfinance.io`):null),[j,M]=(0,b.useState)(!!t?.launchpad?.showAgentDock),[N,P]=(0,b.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[F,I]=(0,b.useState)(0),[L,R]=(0,b.useState)(`admin-center`),[z,B]=(0,b.useState)(!1),[V,H]=(0,b.useState)(!0),[U,W]=(0,b.useState)(!1),G=e=>{S(e),i(`launchpad`),P(!0),W(!0),M(!0)},K=()=>{M(!1),W(!1)},q=()=>M(!0);return r===`onboarding`?(0,x.jsxs)(u,{children:[(0,x.jsx)(C,{}),(0,x.jsx)(_,{flow:e,onComplete:G})]}):(0,x.jsxs)(u,{children:[(0,x.jsx)(C,{}),(0,x.jsxs)(w,{children:[(0,x.jsx)(T,{children:(0,x.jsx)(a,{currentProduct:L,onProductChange:e=>{R(e),I(0),B(!1)}})}),(0,x.jsxs)(E,{children:[(0,x.jsxs)(D,{"aria-label":`Admin Center`,children:[(0,x.jsx)(s,{currentProduct:L,activeNavItem:F,setActiveNavItem:I,isSubnavExpanded:z,setIsSubnavExpanded:B}),L===`knowledge`&&z&&(0,x.jsx)(c,{}),L===`ai-agents`&&z&&(0,x.jsx)(o,{})]}),(0,x.jsx)(O,{id:`launchpad-main`,tabIndex:-1,children:(0,x.jsx)(l,{topSectionReady:!0,hideCopilot:!0,profile:g,initialDone:k,extraTasks:g?.flow===`retail`?A:null,agentViewLabel:`View AI agent`,onViewAgent:q,welcomeActive:j,essentialsHeading:g?.brand?`See what your trial can do for ${g.brand}.`:`See what your trial can do.`})}),V?(0,x.jsx)(h,{onClose:()=>H(!1)}):null]}),N&&g?(0,x.jsx)(y,{hidden:j,onClick:q,clearCopilot:V}):null,j&&g?(0,x.jsx)(v,{profile:g,entrance:U,onClose:K,onDone:K}):null]})]})}export{j as t};