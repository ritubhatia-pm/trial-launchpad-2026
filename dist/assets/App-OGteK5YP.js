import{a as e,f as t,r as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{at as a,it as o,nt as s,rt as ee,t as c}from"./LaunchpadMainContent-C5fZFDgU.js";import{i as l,n as u,o as d}from"./V7PostTrialLaunchpad-CNMmjWIv.js";import{t as f}from"./ThemeProvider-BRS6lIgd.js";import{i as p,n as te,r as ne,t as m}from"./figmaTasks-otK3L4mb.js";import{t as h}from"./AdminCopilotPanel-xZKGTFKZ.js";import{t as g}from"./flora-csGJYo9D.js";import{t as re}from"./OnboardingFlow-BIXSr_jH.js";var _=t(i(),1),v=r(),y=n`
  [data-show-changes='true'] [data-change-target] {
    outline: 2px dashed #9ad12a !important;
    outline-offset: 4px;
    border-radius: 10px;
  }

  [data-show-changes='true'] [data-change-target='cta-breathe'] {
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

  [data-show-changes='true'] [data-change-target='cta-breathe']::after {
    top: -6px;
    left: 50%;
    transform: translate(-50%, -100%);
  }
`,b=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
`,x=e.label`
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
`,S=e.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,C=e.li`
  color: rgba(255, 255, 255, 0.88);
  font-size: 11px;
  line-height: 1.35;

  strong {
    color: #d1f470;
    font-weight: 700;
  }
`;function w({changes:e=[],showChanges:t,onToggle:n}){return e.length?(0,v.jsxs)(b,{children:[(0,v.jsxs)(x,{children:[(0,v.jsx)(`input`,{type:`checkbox`,checked:t,onChange:e=>n(e.target.checked)}),`Highlight changes`]}),t?(0,v.jsx)(S,{children:e.map(e=>(0,v.jsxs)(C,{children:[(0,v.jsx)(`strong`,{children:e.title}),` — `,e.detail]},e.id))}):null]}):null}var T=`sample-ticket`;function ie(){try{return new URLSearchParams(window.location.search).get(`changes`)===`1`}catch{return!1}}function ae(e){try{let t=new URL(window.location.href);e?t.searchParams.set(`changes`,`1`):t.searchParams.delete(`changes`),window.history.replaceState({},``,t)}catch{}}function oe(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var E=n`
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
`,se=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>g(e,`canvas`)};
`,ce=e.header`
  flex-shrink: 0;
`,le=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,ue=e.nav`
  display: flex;
  flex-shrink: 0;
`,de=e.main`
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
`,D=e.div`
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
  max-width: 300px;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);

  a {
    color: #d1f470;
    text-decoration: none;
    font-weight: 600;
  }

  a:hover {
    text-decoration: underline;
  }
`;function O({highlightVariant:e=`pulse`,label:t=`V13 · Pulse`,summary:n=`Reply + Solved → checked-task drop-in → pulse on remaining essentials.`,mode:r=`flow`,backHref:i=`../`,changes:g=[]}){let b=r===`launchpad`,[x,S]=(0,_.useState)(b?`launchpad`:`onboarding`),[C,O]=(0,_.useState)(null),[k,A]=(0,_.useState)(!1),[j,M]=(0,_.useState)(b),[N,P]=(0,_.useState)(ie),F=(0,_.useCallback)(e=>{P(e),ae(e)},[]),I=(0,_.useMemo)(()=>{let e={};return g.forEach(t=>{t.target&&(e[t.target]=t.title)}),e},[g]),[L,R]=(0,_.useState)(0),[z,B]=(0,_.useState)(`admin-center`),[V,H]=(0,_.useState)(!1),[fe,pe]=(0,_.useState)(!0),[me,U]=(0,_.useState)(0),[W,G]=(0,_.useState)(null),[he,K]=(0,_.useState)(!0),[q,J]=(0,_.useState)(!1),Y=(0,_.useRef)(null),X=(0,_.useRef)(null),Z=(0,_.useMemo)(()=>m.find(e=>e.id===T),[]),Q=(0,_.useCallback)(()=>(0,v.jsx)(u,{task:Z}),[Z]),ge=(0,_.useMemo)(()=>{let e=C?.launchpad?.ticket||C?.ticket||null;if(e)return{...e,subject:e.subject||C?.ticketSubject,agentName:e.agentName||C?.brand||`<username>`};if(C?.ticketReply)return{customer:C.ticketFrom||`Customer`,subject:C.ticketSubject,message:C.ticketBody||C.ticketSubject,draft:C.ticketReply,agentName:C.brand||`<username>`}},[C]),_e=e=>{O(e),S(`launchpad`),A(!0),M(!1),K(!0),U(0),G(null)},ve=()=>{A(!1)},ye=()=>{U(e=>e+1),K(!1),J(!0)};(0,_.useLayoutEffect)(()=>{if(!q)return;J(!1);let e=Y.current,t=X.current;if(!e||!t||oe()){A(!1),K(!0),window.setTimeout(()=>M(!0),120);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();G({source:n,target:r}),A(!1)},[q]);let be=(0,_.useCallback)(()=>{G(null),K(!0),window.setTimeout(()=>M(!0),180)},[]),$=(0,v.jsxs)(D,{children:[(0,v.jsx)(`strong`,{children:t}),(0,v.jsx)(`span`,{children:n}),(0,v.jsx)(`a`,{href:i,children:`All explorations`}),(0,v.jsx)(w,{changes:g,showChanges:N,onToggle:F})]});return x===`onboarding`?(0,v.jsxs)(f,{children:[(0,v.jsx)(E,{}),(0,v.jsx)(y,{}),(0,v.jsx)(re,{onComplete:_e,reviewCtaLabel:`Try your sample ticket`,enablePrototypeSkip:!0}),$]}):(0,v.jsxs)(f,{children:[(0,v.jsx)(E,{}),(0,v.jsx)(y,{}),(0,v.jsxs)(se,{"data-show-changes":N?`true`:`false`,children:[(0,v.jsx)(ce,{children:(0,v.jsx)(a,{currentProduct:z,onProductChange:e=>{B(e),R(0),H(!1)}})}),(0,v.jsxs)(le,{children:[(0,v.jsxs)(ue,{"aria-label":`Admin Center`,children:[(0,v.jsx)(s,{currentProduct:z,activeNavItem:L,setActiveNavItem:R,isSubnavExpanded:V,setIsSubnavExpanded:H}),z===`knowledge`&&V&&(0,v.jsx)(ee,{}),z===`ai-agents`&&V&&(0,v.jsx)(o,{})]}),(0,v.jsx)(de,{id:`launchpad-main`,tabIndex:-1,children:(0,v.jsx)(l,{dropInKey:me,topSectionReady:he,firstSlotRef:X,dropInTaskId:T,welcomeActive:k,hideCopilot:!0,profile:C,taskList:m,useAuthoredTasks:!0,highlightTaskId:`ai-agent`,highlightVariant:j?e:null,essentialsHeading:te,essentialsSubcopy:ne,initialModal:null,initialDone:b?p:null,showChanges:N,changeLabels:I})}),fe?(0,v.jsx)(h,{onClose:()=>pe(!1)}):null]}),!b&&k?(0,v.jsx)(d,{onClose:ve,onComplete:ye,cardRef:Y,doneCard:Q,ticket:ge}):null,!b&&W?(0,v.jsx)(c,{source:W.source,target:W.target,onDone:be,children:(0,v.jsx)(Q,{})}):null,$]})]})}export{O as t};