import{a as e,f as t,r as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{at as a,it as o,nt as s,rt as c}from"./LaunchpadMainContent-hFxRLf9O.js";import{a as l,r as u}from"./V7PostTrialLaunchpad-Ba54O7t-.js";import{t as d}from"./ThemeProvider-BA43kO2N.js";import{n as f,t as p}from"./figmaTasks-CS3npCN6.js";import{t as m}from"./AdminCopilotPanel-DLZ4iz47.js";import{t as h}from"./flora-WT2_h2h_.js";import{t as g}from"./OnboardingFlow-C3oxBTxZ.js";var _=t(i(),1),v=r(),y=n`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({theme:e})=>h(e,`canvas`)};
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`,b=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>h(e,`canvas`)};
`,x=e.header`
  flex-shrink: 0;
`,S=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,C=e.nav`
  display: flex;
  flex-shrink: 0;
`,w=e.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({theme:e})=>h(e,`canvas`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  & > article {
    background: ${({theme:e})=>h(e,`canvas`)};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,T=e.div`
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
  max-width: 260px;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);

  a {
    color: #d1f470;
    text-decoration: none;
    font-weight: 600;
  }

  a:hover {
    text-decoration: underline;
  }
`;function E({highlightVariant:e=`spotlight-strong`,label:t=`V13 · Spotlight strong`,summary:n=`Stronger emphasis on unfinished essentials after sample-ticket handoff.`}){let[r,i]=(0,_.useState)(`onboarding`),[h,E]=(0,_.useState)(null),[D,O]=(0,_.useState)(!1),[k,A]=(0,_.useState)(!1),[j,M]=(0,_.useState)(0),[N,P]=(0,_.useState)(`admin-center`),[F,I]=(0,_.useState)(!1),[L,R]=(0,_.useState)(!0);return r===`onboarding`?(0,v.jsxs)(d,{children:[(0,v.jsx)(y,{}),(0,v.jsx)(g,{onComplete:e=>{E(e),i(`launchpad`),O(!0),A(!1)},reviewCtaLabel:`Try your sample ticket`}),(0,v.jsxs)(T,{children:[(0,v.jsx)(`strong`,{children:t}),(0,v.jsx)(`span`,{children:n}),(0,v.jsx)(`a`,{href:`../`,children:`All V13 variants`})]})]}):(0,v.jsxs)(d,{children:[(0,v.jsx)(y,{}),(0,v.jsxs)(b,{children:[(0,v.jsx)(x,{children:(0,v.jsx)(a,{currentProduct:N,onProductChange:e=>{P(e),M(0),I(!1)}})}),(0,v.jsxs)(S,{children:[(0,v.jsxs)(C,{"aria-label":`Admin Center`,children:[(0,v.jsx)(s,{currentProduct:N,activeNavItem:j,setActiveNavItem:M,isSubnavExpanded:F,setIsSubnavExpanded:I}),N===`knowledge`&&F&&(0,v.jsx)(c,{}),N===`ai-agents`&&F&&(0,v.jsx)(o,{})]}),(0,v.jsx)(w,{id:`launchpad-main`,tabIndex:-1,children:(0,v.jsx)(u,{topSectionReady:!0,hideCopilot:!1,profile:h,taskList:p,useAuthoredTasks:!0,initialDone:f,animateInitialDone:!0,highlightTaskId:`ai-agent`,highlightVariant:k?e:null,essentialsHeading:h?.brand?`See what your trial can do for ${h.brand}.`:`See what your trial can do.`,initialModal:null})}),L?(0,v.jsx)(m,{onClose:()=>R(!1)}):null]}),D?(0,v.jsx)(l,{onClose:()=>{O(!1),window.setTimeout(()=>A(!0),280)},ticket:(()=>{let e=h?.launchpad?.ticket||h?.ticket||null;if(e)return{...e,subject:e.subject||h?.ticketSubject,agentName:e.agentName||h?.brand||`<username>`};if(h?.ticketReply)return{customer:h.ticketFrom||`Customer`,subject:h.ticketSubject,message:h.ticketBody||h.ticketSubject,draft:h.ticketReply,agentName:h.brand||`<username>`}})()}):null,(0,v.jsxs)(T,{children:[(0,v.jsx)(`strong`,{children:t}),(0,v.jsx)(`span`,{children:n}),(0,v.jsx)(`a`,{href:`../`,children:`All V13 variants`})]})]})]})}export{E as t};