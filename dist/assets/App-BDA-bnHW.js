import{a as e,f as t,r as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{at as a,it as o,nt as s,rt as c,t as l}from"./LaunchpadMainContent-hFxRLf9O.js";import{i as u,n as d,o as f}from"./V7PostTrialLaunchpad-BACQ6QYZ.js";import{t as p}from"./ThemeProvider-BA43kO2N.js";import{t as m}from"./figmaTasks-CS3npCN6.js";import{t as h}from"./AdminCopilotPanel-DLZ4iz47.js";import{t as g}from"./flora-WT2_h2h_.js";import{t as _}from"./OnboardingFlow-BrM1FwEI.js";var v=t(i(),1),y=r(),b=`sample-ticket`;function x(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var S=n`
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
`,C=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>g(e,`canvas`)};
`,w=e.header`
  flex-shrink: 0;
`,T=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,E=e.nav`
  display: flex;
  flex-shrink: 0;
`,D=e.main`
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

  & > article {
    background: ${({theme:e})=>g(e,`canvas`)};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,O=e.div`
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
`;function k({highlightVariant:e=`pulse`,label:t=`V13 · Pulse`,summary:n=`Reply + Solved → checked-task drop-in → pulse on remaining essentials.`}){let[r,i]=(0,v.useState)(`onboarding`),[g,k]=(0,v.useState)(null),[A,j]=(0,v.useState)(!1),[M,N]=(0,v.useState)(!1),[P,F]=(0,v.useState)(0),[I,L]=(0,v.useState)(`admin-center`),[R,z]=(0,v.useState)(!1),[B,V]=(0,v.useState)(!0),[H,U]=(0,v.useState)(0),[W,G]=(0,v.useState)(null),[K,q]=(0,v.useState)(!0),[J,Y]=(0,v.useState)(!1),X=(0,v.useRef)(null),Z=(0,v.useRef)(null),Q=(0,v.useMemo)(()=>m.find(e=>e.id===b),[]),$=(0,v.useCallback)(()=>(0,y.jsx)(d,{task:Q}),[Q]),ee=(0,v.useMemo)(()=>{let e=g?.launchpad?.ticket||g?.ticket||null;if(e)return{...e,subject:e.subject||g?.ticketSubject,agentName:e.agentName||g?.brand||`<username>`};if(g?.ticketReply)return{customer:g.ticketFrom||`Customer`,subject:g.ticketSubject,message:g.ticketBody||g.ticketSubject,draft:g.ticketReply,agentName:g.brand||`<username>`}},[g]),te=e=>{k(e),i(`launchpad`),j(!0),N(!1),q(!0),U(0),G(null)},ne=()=>{j(!1)},re=()=>{U(e=>e+1),q(!1),Y(!0)};(0,v.useLayoutEffect)(()=>{if(!J)return;Y(!1);let e=X.current,t=Z.current;if(!e||!t||x()){j(!1),q(!0),window.setTimeout(()=>N(!0),120);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();G({source:n,target:r}),j(!1)},[J]);let ie=(0,v.useCallback)(()=>{G(null),q(!0),window.setTimeout(()=>N(!0),180)},[]);return r===`onboarding`?(0,y.jsxs)(p,{children:[(0,y.jsx)(S,{}),(0,y.jsx)(_,{onComplete:te,reviewCtaLabel:`Try your sample ticket`,enablePrototypeSkip:!0}),(0,y.jsxs)(O,{children:[(0,y.jsx)(`strong`,{children:t}),(0,y.jsx)(`span`,{children:n}),(0,y.jsx)(`a`,{href:`../`,children:`All V13 variants`})]})]}):(0,y.jsxs)(p,{children:[(0,y.jsx)(S,{}),(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:(0,y.jsx)(a,{currentProduct:I,onProductChange:e=>{L(e),F(0),z(!1)}})}),(0,y.jsxs)(T,{children:[(0,y.jsxs)(E,{"aria-label":`Admin Center`,children:[(0,y.jsx)(s,{currentProduct:I,activeNavItem:P,setActiveNavItem:F,isSubnavExpanded:R,setIsSubnavExpanded:z}),I===`knowledge`&&R&&(0,y.jsx)(c,{}),I===`ai-agents`&&R&&(0,y.jsx)(o,{})]}),(0,y.jsx)(D,{id:`launchpad-main`,tabIndex:-1,children:(0,y.jsx)(u,{dropInKey:H,topSectionReady:K,firstSlotRef:Z,dropInTaskId:b,welcomeActive:A,hideCopilot:!0,profile:g,taskList:m,useAuthoredTasks:!0,highlightTaskId:`ai-agent`,highlightVariant:M?e:null,essentialsHeading:g?.brand?`See what your trial can do for ${g.brand}.`:`See what your trial can do.`,initialModal:null})}),B?(0,y.jsx)(h,{onClose:()=>V(!1)}):null]}),A?(0,y.jsx)(f,{onClose:ne,onComplete:re,cardRef:X,doneCard:$,ticket:ee}):null,W?(0,y.jsx)(l,{source:W.source,target:W.target,onDone:ie,children:(0,y.jsx)($,{})}):null,(0,y.jsxs)(O,{children:[(0,y.jsx)(`strong`,{children:t}),(0,y.jsx)(`span`,{children:n}),(0,y.jsx)(`a`,{href:`../`,children:`All V13 variants`})]})]})]})}export{k as t};