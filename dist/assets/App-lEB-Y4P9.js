import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{It as t,Pt as n,Vt as r,ct as i,dt as a,gt as o,lt as s,ut as c}from"./LaunchpadMainContent-BKNojq0D.js";import{r as l}from"./V7PostTrialLaunchpad-DmbW2o7w.js";import{t as u}from"./ThemeProvider-BOfp_jXU.js";import{a as d,i as f,n as p,r as m,t as h}from"./AgentFloater-DSPZvdDB.js";var g=e(r(),1),_=o(),v=n`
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
`,y=t.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: #ffffff;
`,b=t.header`
  flex-shrink: 0;
`,x=t.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,S=t.nav`
  display: flex;
  flex-shrink: 0;
`,C=t.main`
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
`;function w({flow:e=`default`}){let t=typeof window<`u`?f(window.location.search):null,n=t?.stage===`launchpad`,[r,o]=(0,g.useState)(n?`launchpad`:`onboarding`),[w,T]=(0,g.useState)(()=>n?d(`swiftfinance.io`):null),[E,D]=(0,g.useState)(!!t?.launchpad?.showAgentDock),[O,k]=(0,g.useState)(n?!!(t?.launchpad?.showFloater??!0):!1),[A,j]=(0,g.useState)(0),[M,N]=(0,g.useState)(`admin-center`),[P,F]=(0,g.useState)(!1),I=e=>{T(e),o(`launchpad`),k(!0);let t=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;window.setTimeout(()=>D(!0),t?80:560)},L=()=>{o(`launchpad`),T(null),k(!1),D(!1)},R=()=>D(!1);return r===`onboarding`?(0,_.jsxs)(u,{children:[(0,_.jsx)(v,{}),(0,_.jsx)(m,{flow:e,onComplete:I,onSkip:L})]}):(0,_.jsxs)(u,{children:[(0,_.jsx)(v,{}),(0,_.jsxs)(y,{children:[(0,_.jsx)(b,{children:(0,_.jsx)(a,{currentProduct:M,onProductChange:e=>{N(e),j(0),F(!1)}})}),(0,_.jsxs)(x,{children:[(0,_.jsxs)(S,{"aria-label":`Admin Center`,children:[(0,_.jsx)(i,{currentProduct:M,activeNavItem:A,setActiveNavItem:j,isSubnavExpanded:P,setIsSubnavExpanded:F}),M===`knowledge`&&P&&(0,_.jsx)(s,{}),M===`ai-agents`&&P&&(0,_.jsx)(c,{})]}),(0,_.jsx)(C,{id:`launchpad-main`,tabIndex:-1,children:(0,_.jsx)(l,{topSectionReady:!0,welcomeActive:E,essentialsHeading:w?.brand?`Review setup for ${w.brand}`:`Review your setup`})})]}),O&&w?(0,_.jsx)(h,{hidden:E,onClick:()=>D(!0)}):null,E&&w?(0,_.jsx)(p,{profile:w,onClose:R,onDone:R}):null]})]})}export{w as t};