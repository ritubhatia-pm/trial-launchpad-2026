import{a as e,f as t,r as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{at as a,it as ee,nt as te,rt as o,t as s}from"./LaunchpadMainContent-C5fZFDgU.js";import{i as c,n as l,o as u}from"./V7PostTrialLaunchpad-LKXd4z2V.js";import{t as d}from"./ThemeProvider-BRS6lIgd.js";import{i as f,n as p,r as m,t as h}from"./figmaTasks-otK3L4mb.js";import{t as g}from"./AdminCopilotPanel-xZKGTFKZ.js";import{t as _}from"./flora-csGJYo9D.js";import{t as v}from"./OnboardingFlow-BIXSr_jH.js";var y=t(i(),1),b=r(),x=`sample-ticket`;function S(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var C=n`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({theme:e})=>_(e,`canvas`)};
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
  background: ${({theme:e})=>_(e,`canvas`)};
`,ne=e.header`
  flex-shrink: 0;
`,re=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,ie=e.nav`
  display: flex;
  flex-shrink: 0;
`,ae=e.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({theme:e})=>_(e,`canvas`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  & > article {
    background: ${({theme:e})=>_(e,`canvas`)};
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
`;function E({highlightVariant:e=`pulse`,label:t=`V13 · Pulse`,summary:n=`Reply + Solved → checked-task drop-in → pulse on remaining essentials.`,mode:r=`flow`,backHref:i=`../`}){let _=r===`launchpad`,[E,D]=(0,y.useState)(_?`launchpad`:`onboarding`),[O,k]=(0,y.useState)(null),[A,j]=(0,y.useState)(!1),[M,N]=(0,y.useState)(_),[P,F]=(0,y.useState)(0),[I,L]=(0,y.useState)(`admin-center`),[R,z]=(0,y.useState)(!1),[B,V]=(0,y.useState)(!0),[H,U]=(0,y.useState)(0),[W,G]=(0,y.useState)(null),[K,q]=(0,y.useState)(!0),[J,Y]=(0,y.useState)(!1),X=(0,y.useRef)(null),Z=(0,y.useRef)(null),Q=(0,y.useMemo)(()=>h.find(e=>e.id===x),[]),$=(0,y.useCallback)(()=>(0,b.jsx)(l,{task:Q}),[Q]),oe=(0,y.useMemo)(()=>{let e=O?.launchpad?.ticket||O?.ticket||null;if(e)return{...e,subject:e.subject||O?.ticketSubject,agentName:e.agentName||O?.brand||`<username>`};if(O?.ticketReply)return{customer:O.ticketFrom||`Customer`,subject:O.ticketSubject,message:O.ticketBody||O.ticketSubject,draft:O.ticketReply,agentName:O.brand||`<username>`}},[O]),se=e=>{k(e),D(`launchpad`),j(!0),N(!1),q(!0),U(0),G(null)},ce=()=>{j(!1)},le=()=>{U(e=>e+1),q(!1),Y(!0)};(0,y.useLayoutEffect)(()=>{if(!J)return;Y(!1);let e=X.current,t=Z.current;if(!e||!t||S()){j(!1),q(!0),window.setTimeout(()=>N(!0),120);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();G({source:n,target:r}),j(!1)},[J]);let ue=(0,y.useCallback)(()=>{G(null),q(!0),window.setTimeout(()=>N(!0),180)},[]);return E===`onboarding`?(0,b.jsxs)(d,{children:[(0,b.jsx)(C,{}),(0,b.jsx)(v,{onComplete:se,reviewCtaLabel:`Try your sample ticket`,enablePrototypeSkip:!0}),(0,b.jsxs)(T,{children:[(0,b.jsx)(`strong`,{children:t}),(0,b.jsx)(`span`,{children:n}),(0,b.jsx)(`a`,{href:i,children:`All explorations`})]})]}):(0,b.jsxs)(d,{children:[(0,b.jsx)(C,{}),(0,b.jsxs)(w,{children:[(0,b.jsx)(ne,{children:(0,b.jsx)(a,{currentProduct:I,onProductChange:e=>{L(e),F(0),z(!1)}})}),(0,b.jsxs)(re,{children:[(0,b.jsxs)(ie,{"aria-label":`Admin Center`,children:[(0,b.jsx)(te,{currentProduct:I,activeNavItem:P,setActiveNavItem:F,isSubnavExpanded:R,setIsSubnavExpanded:z}),I===`knowledge`&&R&&(0,b.jsx)(o,{}),I===`ai-agents`&&R&&(0,b.jsx)(ee,{})]}),(0,b.jsx)(ae,{id:`launchpad-main`,tabIndex:-1,children:(0,b.jsx)(c,{dropInKey:H,topSectionReady:K,firstSlotRef:Z,dropInTaskId:x,welcomeActive:A,hideCopilot:!0,profile:O,taskList:h,useAuthoredTasks:!0,highlightTaskId:`ai-agent`,highlightVariant:M?e:null,essentialsHeading:p,essentialsSubcopy:m,initialModal:null,initialDone:_?f:null})}),B?(0,b.jsx)(g,{onClose:()=>V(!1)}):null]}),!_&&A?(0,b.jsx)(u,{onClose:ce,onComplete:le,cardRef:X,doneCard:$,ticket:oe}):null,!_&&W?(0,b.jsx)(s,{source:W.source,target:W.target,onDone:ue,children:(0,b.jsx)($,{})}):null,(0,b.jsxs)(T,{children:[(0,b.jsx)(`strong`,{children:t}),(0,b.jsx)(`span`,{children:n}),(0,b.jsx)(`a`,{href:i,children:`All explorations`})]})]})]})}export{E as t};