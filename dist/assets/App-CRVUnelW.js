import{a as e,f as t,r as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{a,c as ee,o as te,s as o}from"./check-circle-fill-D7KRDj5X.js";import{t as ne}from"./LaunchpadMainContent-SMD-6d6c.js";import{i as s,n as c,o as l}from"./V7PostTrialLaunchpad-iinBSdyN.js";import{t as u}from"./ThemeProvider-C2-1xYcQ.js";import{i as d,n as f,r as p,t as m}from"./figmaTasks-BVzzoaQ0.js";import{t as re}from"./AdminCopilotPanel-DgXwdijl.js";import{t as h}from"./flora-Cl-jT5Xg.js";import{t as ie}from"./OnboardingFlow-C_rPqKJc.js";var g=t(i(),1),_=r(),v=n`
  [data-show-changes='true'] [data-change-target] {
    outline: 2px dashed #9ad12a !important;
    outline-offset: 4px;
    border-radius: 10px;
  }

  [data-show-changes='true'] [data-change-target='cta-breathe'],
  [data-show-changes='true'] [data-change-target='cta-mask'] {
    outline-offset: 6px;
    border-radius: 99px !important;
  }

  [data-show-changes='true'] [data-change-target]::after {
    content: attr(data-change-label);
    position: absolute;
    z-index: 40;
    top: -10px;
    left: 10px;
    transform: translateY(-100%);
    max-width: min(220px, 70vw);
    padding: 3px 8px;
    border-radius: 6px;
    background: #1f272d;
    color: #d1f470;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: 0.01em;
    white-space: nowrap;
    pointer-events: none;
    box-shadow: 0 4px 12px rgba(10, 13, 14, 0.22);
  }

  [data-show-changes='true'] [data-change-target='cta-breathe']::after,
  [data-show-changes='true'] [data-change-target='cta-mask']::after {
    top: -6px;
    left: 50%;
    transform: translate(-50%, -100%);
  }
`,y=e.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,b=e.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-weight: 600;
  color: #fff;

  input {
    margin: 0;
    accent-color: #d1f470;
  }
`,x=e.a`
  color: #d1f470;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;function S({changes:e=[],showChanges:t,onToggle:n,backHref:r=`../`}){return e.length?(0,_.jsxs)(y,{children:[(0,_.jsxs)(b,{children:[(0,_.jsx)(`input`,{type:`checkbox`,checked:t,onChange:e=>n(e.target.checked)}),`Highlight changes`]}),(0,_.jsx)(x,{href:r,children:`Back`})]}):(0,_.jsx)(y,{children:(0,_.jsx)(x,{href:r,children:`Back`})})}var C=`sample-ticket`;function ae(){try{return new URLSearchParams(window.location.search).get(`changes`)===`1`}catch{return!1}}function oe(){try{let e=new URLSearchParams(window.location.search).get(`open`);return e&&m.some(t=>t.id===e)?e:null}catch{return null}}function se(e){try{let t=new URL(window.location.href);e?t.searchParams.set(`changes`,`1`):t.searchParams.delete(`changes`),window.history.replaceState({},``,t)}catch{}}function ce(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var w=n`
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
`,le=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>h(e,`canvas`)};
`,ue=e.header`
  flex-shrink: 0;
`,de=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,fe=e.nav`
  display: flex;
  flex-shrink: 0;
`,pe=e.main`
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
  max-width: 200px;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);
`;function E({highlightVariant:e=`pulse`,label:t=`V13 · Pulse`,summary:n=`Reply + Solved → checked-task drop-in → pulse on remaining essentials.`,mode:r=`flow`,backHref:i=`../`,changes:h=[],guidanceAppearance:y=null}){let b=r===`launchpad`,x=(0,g.useMemo)(()=>oe(),[]),[E,D]=(0,g.useState)(b?`launchpad`:`onboarding`),[O,k]=(0,g.useState)(null),[A,j]=(0,g.useState)(!1),[M,N]=(0,g.useState)(b),[P,F]=(0,g.useState)(ae),I=(0,g.useCallback)(e=>{F(e),se(e)},[]),L=(0,g.useMemo)(()=>{let e={};return h.forEach(t=>{t.target&&(e[t.target]=t.title)}),e},[h]),[R,z]=(0,g.useState)(0),[B,me]=(0,g.useState)(`admin-center`),[V,H]=(0,g.useState)(!1),[he,ge]=(0,g.useState)(!0),[_e,U]=(0,g.useState)(0),[W,G]=(0,g.useState)(null),[ve,K]=(0,g.useState)(!0),[q,J]=(0,g.useState)(!1),Y=(0,g.useRef)(null),X=(0,g.useRef)(null),Z=(0,g.useMemo)(()=>m.find(e=>e.id===C),[]),Q=(0,g.useCallback)(()=>(0,_.jsx)(c,{task:Z}),[Z]),ye=(0,g.useMemo)(()=>{let e=O?.launchpad?.ticket||O?.ticket||null;if(e)return{...e,subject:e.subject||O?.ticketSubject,agentName:e.agentName||O?.brand||`<username>`};if(O?.ticketReply)return{customer:O.ticketFrom||`Customer`,subject:O.ticketSubject,message:O.ticketBody||O.ticketSubject,draft:O.ticketReply,agentName:O.brand||`<username>`}},[O]),be=e=>{k(e),D(`launchpad`),j(!0),N(!1),K(!0),U(0),G(null)},xe=()=>{j(!1)},Se=()=>{U(e=>e+1),K(!1),J(!0)};(0,g.useLayoutEffect)(()=>{if(!q)return;J(!1);let e=Y.current,t=X.current;if(!e||!t||ce()){j(!1),K(!0),window.setTimeout(()=>N(!0),120);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();G({source:n,target:r}),j(!1)},[q]);let Ce=(0,g.useCallback)(()=>{G(null),K(!0),window.setTimeout(()=>N(!0),180)},[]),$=(0,_.jsx)(T,{children:(0,_.jsx)(S,{changes:h,showChanges:P,onToggle:I,backHref:i})});return E===`onboarding`?(0,_.jsxs)(u,{children:[(0,_.jsx)(w,{}),(0,_.jsx)(v,{}),(0,_.jsx)(ie,{onComplete:be,reviewCtaLabel:`Try your sample ticket`,enablePrototypeSkip:!0}),$]}):(0,_.jsxs)(u,{children:[(0,_.jsx)(w,{}),(0,_.jsx)(v,{}),(0,_.jsxs)(le,{"data-show-changes":P?`true`:`false`,children:[(0,_.jsx)(ue,{children:(0,_.jsx)(ee,{currentProduct:B,onProductChange:e=>{me(e),z(0),H(!1)}})}),(0,_.jsxs)(de,{children:[(0,_.jsxs)(fe,{"aria-label":`Admin Center`,children:[(0,_.jsx)(a,{currentProduct:B,activeNavItem:R,setActiveNavItem:z,isSubnavExpanded:V,setIsSubnavExpanded:H}),B===`knowledge`&&V&&(0,_.jsx)(te,{}),B===`ai-agents`&&V&&(0,_.jsx)(o,{})]}),(0,_.jsx)(pe,{id:`launchpad-main`,tabIndex:-1,children:(0,_.jsx)(s,{dropInKey:_e,topSectionReady:ve,firstSlotRef:X,dropInTaskId:C,welcomeActive:A,hideCopilot:!0,profile:O,taskList:m,useAuthoredTasks:!0,highlightTaskId:x||`ai-agent`,highlightVariant:M&&(!x||x===`ai-agent`)?e:null,guidanceAppearance:y,essentialsHeading:d(O?.brand),essentialsSubcopy:f,initialModal:null,initialDone:b?x===C?[]:p:null,initialSelectedId:x,showChanges:P,changeLabels:L})}),he?(0,_.jsx)(re,{onClose:()=>ge(!1)}):null]}),!b&&A?(0,_.jsx)(l,{onClose:xe,onComplete:Se,cardRef:Y,doneCard:Q,ticket:ye}):null,!b&&W?(0,_.jsx)(ne,{source:W.source,target:W.target,onDone:Ce,children:(0,_.jsx)(Q,{})}):null,$]})]})}export{E as t};