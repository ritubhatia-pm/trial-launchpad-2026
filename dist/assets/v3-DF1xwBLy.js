import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{$ as t,At as n,Ft as r,It as i,L as a,Nt as o,Pt as s,Vt as c,Z as l,_ as u,ct as d,dt as f,g as p,gt as m,h,ht as g,i as _,jt as v,lt as y,m as b,mt as x,p as S,rt as C,t as w,u as T,ut as E,v as D,x as O,y as k,zt as A}from"./LaunchpadMainContent-BKNojq0D.js";import{t as j}from"./ThemeProvider-FAVmpcBb.js";import{t as M}from"./PrototypeNav-UGyE8lzA.js";import{t as N}from"./TrialWelcome-CoXyzmzS.js";import{a as P,i as F,n as I,o as L,r as ee,s as te,t as ne}from"./v2-launchpad-illustration-B9im1KaH.js";var re=A(),R=e(c(),1),z=m(),B=v,V={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#eae9e8`,emphasis:`#2f3130`,successFg:`#4b7d04`,blue600:`#698cd3`,blue100:`#f3f6fb`,green600:`#4b7d04`,green100:`#f0f3e3`,closedBg:`#fdfdfd`},ie=`linear-gradient(172.5deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(175, 214, 133, 0.2) 92.027%)`,ae=`linear-gradient(to right, #f4f5fc 0%, rgba(244, 245, 252, 0.65) 45%, rgba(244, 245, 252, 0.35) 72%, rgba(255, 255, 255, 0.92) 90%, #ffffff 100%)`,oe=`linear-gradient(to right, rgba(240, 243, 227, 0.55) 0%, rgba(240, 243, 227, 0.28) 45%, rgba(255, 255, 255, 0.92) 82%, #ffffff 100%)`,H=`cubic-bezier(0.16, 1, 0.3, 1)`,U=420,se=1e3,W=320,ce=507,le=6,ue=o`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,de=o`
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,fe=i.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 24px;
    gap: 32px;
  }
`,pe=i.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`,me=i.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1 1 0;
  min-width: 0;
`,he=i.nav`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${V.descFg};
`,ge=i.h1`
  margin: 0;
  max-width: 560px;
  font-size: 26px;
  line-height: 32px;
  font-weight: 400;
  letter-spacing: 0.3536px;
  color: ${V.defaultFg};
`,_e=i.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;
  padding-top: 2px;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,ve=i.div`
  width: 300px;
  max-width: 100%;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;
`,ye=i.div`
  height: 100%;
  background: ${V.successFg};
  border-radius: 6px;
  transition: width 0.4s ${H};
`,be=i(g)`
  && {
    margin: 0;
    color: ${V.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,xe=i.section`
  width: 100%;
`,Se=i.div`
  border: 1px solid ${V.cardBorder};
  border-radius: 16px;
  background: ${B.white};
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);
`,Ce=i.div`
  position: relative;
  border-bottom: 1px solid ${V.cardBorder};
  opacity: ${({$hidden:e})=>+!e};

  &:last-child {
    border-bottom: none;
  }
`,we=i.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`0fr`:`1fr`};
  transition: grid-template-rows ${U}ms ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Te=i.div`
  overflow: hidden;
  min-height: 0;
`,Ee=i.button`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 20px;
  border: none;
  background: ${({$done:e})=>e?`transparent`:V.closedBg};
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
  opacity: ${({$open:e})=>+!e};
  transition: opacity ${U}ms ${H};

  ${({$done:e})=>e&&r`
      background-image: ${ie};
    `}

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    opacity: 1;
  }
`,De=i.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${U}ms ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Oe=i.div`
  overflow: hidden;
  min-height: 0;
`,G=i.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,ke=i.div`
  display: flex;
  align-items: center;
  gap: ${({$done:e})=>e?`2px`:`8px`};
  flex-shrink: 0;
`,Ae=i.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  border-radius: 99px;
  color: ${B.grey[600]};

  svg {
    width: 16px;
    height: 16px;
    transition: transform ${U}ms ${H};
    transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});
  }
`,K=i.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
    color: ${V.successFg};
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }
`,je=i.div`
  position: relative;
  display: flex;
  align-items: stretch;
  height: ${W}px;
  max-height: ${W}px;
  background: ${({$done:e})=>e?oe:ae};
  overflow: hidden;
  transition: background ${U}ms ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Me=i.div`
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: ${le}px;
  background: ${({$done:e})=>e?V.green600:V.blue600};
  z-index: 1;
  transform-origin: left center;
  transform: scaleY(${({$open:e})=>+!!e});
  transition:
    transform ${U}ms ${H},
    background ${U}ms ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: scaleY(1);
  }
`,Ne=i.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  min-height: ${W}px;
  padding: 20px 20px 20px 40px;
  box-sizing: border-box;
`,Pe=i.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  animation: ${de} ${U}ms ${H} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Fe=i.h3`
  margin: 0;
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
  letter-spacing: -0.45px;
  color: ${V.defaultFg};
`,Ie=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  animation: ${ue} ${U}ms ${H} 80ms both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Le=i.div`
  flex: 0 0 ${ce}px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 100%;
  max-height: 100%;
  align-self: stretch;
  padding: 34px 7px;
  background: ${({$done:e})=>e?V.green100:`transparent`};
  box-sizing: border-box;
  overflow: hidden;
  opacity: ${({$open:e})=>+!!e};
  transition:
    opacity ${U}ms ${H},
    background ${U}ms ${H};

  img {
    display: block;
    max-height: 100%;
    max-width: ${({$knowledgeVisual:e})=>e?`200px`:`100%`};
    width: auto;
    height: auto;
    object-fit: contain;
    transition: transform ${U}ms ${H};
    transform: scale(${({$open:e})=>e?1:.96});
  }

  @media (max-width: 1024px) {
    flex: 0 0 42%;
    padding: 24px 12px;
  }

  @media (max-width: 768px) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    img {
      transition: none;
      transform: none;
    }
  }
`,Re=i.div`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  opacity: ${({$open:e})=>+!!e};
  transform: translateY(${({$open:e})=>e?`0`:`-4px`});
  transition:
    opacity ${U}ms ${H},
    transform ${U}ms ${H};
  pointer-events: ${({$open:e})=>e?`auto`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,q=i.div`
  display: flex;
  align-items: center;
  gap: 2px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.48);
`,ze=i.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${V.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
    color: ${B.grey[600]};
  }
`,Be=i.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${B.grey[600]};
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
    transform: rotate(180deg);
  }
`,J=i.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }
`,Ve=i(J)`
  background: ${V.emphasis};
  color: ${B.white};
`,He=i(J)`
  background: transparent;
  color: ${V.emphasis};
`,Ue=i(J)`
  background: rgba(141, 89, 177, 0.96);
  color: ${B.white};
`,We=i.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${B.white};
  cursor: pointer;
  font-family: inherit;
`,Ge=i.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,Ke=i.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: ${V.emphasis};
`,qe=i.span`
  font-size: 12px;
  line-height: 16px;
  color: ${V.eyebrowFg};
`,Y={"ai-agent":`./animation.gif`,knowledge:T,default:ne},X=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Ask your AI agent a few questions and see how it handles them.`,actions:[{label:`Ask AI agent questions`,icon:te,variant:`primary`}]},{id:`knowledge`,title:`Keep answers consistent`,description:`Build your knowledge base so AI, your team, and customers all pull from one source.`,actions:[{label:`Review knowledge`,icon:L,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,actions:[{label:`Chat with Admin copilot`,icon:t,variant:`purple`},{label:`See Agent copilot on a ticket`,iconEnd:l,variant:`basic`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:P,variant:`primary`},{label:`Share support email`,sublabel:`support@joescoffee.zendesk.com`,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Your team is in and trying it out.`,actions:[{label:`Invite team`,icon:F,variant:`primary`}]}],Z=X.length;function Je(e){if(e.variant===`purple`){let t=e.icon;return(0,z.jsxs)(Ue,{type:`button`,onClick:e.onClick,children:[t&&(0,z.jsx)(t,{"aria-hidden":`true`}),e.label]},e.label)}if(e.variant===`share-email`)return(0,z.jsxs)(We,{type:`button`,onClick:e.onClick,children:[(0,z.jsx)(I,{"aria-hidden":`true`}),(0,z.jsxs)(Ge,{children:[(0,z.jsx)(Ke,{children:e.label}),(0,z.jsx)(qe,{children:e.sublabel})]})]},e.label);let t=e.variant===`primary`?Ve:He,n=e.icon,r=e.iconEnd;return(0,z.jsxs)(t,{type:`button`,onClick:e.onClick,children:[n&&(0,z.jsx)(n,{"aria-hidden":`true`}),e.label,r&&(0,z.jsx)(r,{"aria-hidden":`true`})]},e.label)}var Q=(0,R.forwardRef)(function({task:e,open:t,done:n,hidden:r=!1,actions:i,onToggle:o,onToggleDone:s},c){let l=Y[e.id]||Y.default;return(0,z.jsxs)(Ce,{ref:c,"data-task-id":e.id,$hidden:r,children:[(0,z.jsx)(we,{$open:t,children:(0,z.jsx)(Te,{children:(0,z.jsxs)(Ee,{type:`button`,$open:t,$done:n,onClick:o,"aria-expanded":t,tabIndex:t?-1:0,children:[(0,z.jsxs)(G,{children:[(0,z.jsx)(x,{isBold:!0,style:{margin:0,color:V.defaultFg},children:e.title}),(0,z.jsx)(g,{style:{margin:0,color:V.descFg},children:e.description})]}),(0,z.jsxs)(ke,{$done:n,children:[n&&(0,z.jsx)(K,{type:`button`,onClick:e=>{e.stopPropagation(),s(e)},"aria-label":`Mark as not done`,children:(0,z.jsx)(a,{"aria-hidden":`true`})}),(0,z.jsx)(Ae,{$open:t,"aria-hidden":`true`,children:(0,z.jsx)(C,{})})]})]})})}),(0,z.jsx)(De,{$open:t,"aria-hidden":!t,children:(0,z.jsx)(Oe,{children:(0,z.jsxs)(je,{$done:n,children:[(0,z.jsx)(Me,{$open:t,$done:n,"aria-hidden":`true`}),(0,z.jsx)(Ne,{children:t&&(0,z.jsxs)(Pe,{children:[(0,z.jsxs)(G,{children:[(0,z.jsx)(Fe,{children:e.title}),(0,z.jsx)(g,{style:{margin:0,color:V.descFg},children:e.description})]}),i.length>0&&(0,z.jsx)(Ie,{children:i.map(e=>Je(e))})]},e.id)}),(0,z.jsx)(Le,{$open:t,$done:n,$knowledgeVisual:e.id===`knowledge`,children:(0,z.jsx)(`img`,{src:l,alt:``})}),(0,z.jsxs)(Re,{$open:t,children:[!n&&(0,z.jsx)(q,{children:(0,z.jsxs)(ze,{type:`button`,onClick:s,"aria-label":`Mark as done`,children:[(0,z.jsx)(ee,{"aria-hidden":`true`}),`Mark as done`]})}),n&&(0,z.jsx)(q,{children:(0,z.jsx)(K,{type:`button`,onClick:s,"aria-label":`Mark as not done`,children:(0,z.jsx)(a,{"aria-hidden":`true`})})}),(0,z.jsx)(q,{children:(0,z.jsx)(Be,{type:`button`,onClick:o,"aria-label":`Collapse`,children:(0,z.jsx)(C,{"aria-hidden":`true`})})})]})]})})})]})});function $(){let e=X[0];return(0,z.jsx)(Q,{task:e,open:!1,done:!0,actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function Ye({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,R.useRef)(e).current,a=r&&!i,[o,s]=(0,R.useState)(X[0].id),[c,l]=(0,R.useState)({}),[d,f]=(0,R.useState)(null),m=(0,R.useRef)(c),g=(0,R.useRef)(0);(0,R.useEffect)(()=>{m.current=c},[c]),(0,R.useEffect)(()=>()=>window.clearTimeout(g.current),[]);let v=(0,R.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]);(0,R.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let y=e=>{s(t=>t===e?null:e)},x=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(g.current),l(t=>({...t,[e]:!1}));return}l(t=>({...t,[e]:!0})),window.clearTimeout(g.current),g.current=window.setTimeout(()=>{let t=m.current,n=X.findIndex(t=>t.id===e),r=[...X.slice(n+1),...X.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},se)},C=X.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),w=C===Z,[T,E]=(0,R.useState)(null),[O,A]=(0,R.useState)(!1),j=(0,R.useRef)(!1);(0,R.useEffect)(()=>{w&&!j.current&&(j.current=!0,E(`nice-work`))},[w]);let M=e=>e.actions.map(t=>e.id===`ai-agent`&&t.label===`Ask AI agent questions`?{...t,onClick:()=>f(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>f(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>f(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>f(`connect-email`)}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>f(`invite-team`)}:t),N=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,z.jsx)(Q,{task:e,open:!a&&o===e.id,done:!1,actions:!a&&o===e.id?M(e):[],onToggle:()=>y(e.id),onToggleDone:t=>x(e.id,t)},e.id);if(s&&i)return(0,z.jsx)(Q,{ref:n,task:e,open:!1,done:!0,hidden:!t,actions:M(e),onToggle:()=>y(e.id),onToggleDone:t=>x(e.id,t)},e.id);let c=!a&&o===e.id,l=v(e.id);return(0,z.jsx)(Q,{task:e,open:c,done:l,actions:c?M(e):[],onToggle:()=>y(e.id),onToggleDone:t=>x(e.id,t)},e.id)};return O?(0,z.jsx)(_,{}):(0,z.jsxs)(fe,{"aria-label":`Launchpad`,children:[(0,z.jsxs)(pe,{children:[(0,z.jsxs)(me,{children:[(0,z.jsx)(he,{"aria-label":`Breadcrumb`,children:(0,z.jsx)(`span`,{"aria-current":`page`,children:`Launchpad`})}),(0,z.jsx)(ge,{children:`Unlock the full potential of Zendesk`})]}),(0,z.jsxs)(_e,{children:[(0,z.jsxs)(be,{children:[C,` of `,Z,` completed`]}),(0,z.jsx)(ve,{children:(0,z.jsx)(ye,{style:{width:`${C/Z*100}%`}})})]})]}),(0,z.jsx)(xe,{children:(0,z.jsx)(Se,{children:X.map(e=>N(e))})}),d===`articles`&&(0,z.jsx)(k,{includeCrawlerFirst:!0,onClose:()=>f(null),onResolved:()=>f(null)}),d===`add`&&(0,z.jsx)(S,{onClose:()=>f(null)}),d===`ask-agent`&&(0,z.jsx)(b,{onClose:()=>f(null)}),d===`connect-email`&&(0,z.jsx)(p,{onClose:()=>f(null)}),d===`invite-team`&&(0,z.jsx)(u,{onClose:()=>f(null)}),T===`nice-work`&&(0,z.jsx)(h,{onKeepGoing:()=>E(`plans`),onClose:()=>E(null)}),T===`plans`&&(0,z.jsx)(D,{onNotNow:()=>A(!0),onClose:()=>E(null)})]})}var Xe={...n,borderRadii:{...n.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Ze(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Qe=s`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,$e=i.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`,et=i.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`,tt=i.div`
  display: flex;
`,nt=i.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-left: 1px solid #d8dcde;
  box-shadow: 0 4px 8px rgba(10, 13, 14, 0.16);
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;
`;function rt(){let[e,t]=(0,R.useState)(0),[n,r]=(0,R.useState)(`admin-center`),[i,a]=(0,R.useState)(!1),[o,s]=(0,R.useState)(`welcome`),[c,l]=(0,R.useState)(0),[u,p]=(0,R.useState)(!1),[m,h]=(0,R.useState)(0),[g,v]=(0,R.useState)(null),[b,x]=(0,R.useState)(!0),[S,C]=(0,R.useState)(!1),T=(0,R.useRef)(null),D=(0,R.useRef)(null),k=e=>{r(e),t(0),a(!1)},A=e=>{p(!1),v(null),x(!0),C(!1),s(e),l(e=>e+1)},P=()=>{p(!1),s(`launchpad`),l(e=>e+1)},F=()=>{s(`launchpad`),p(!0)},I=()=>{p(!1)},L=()=>{h(e=>e+1),x(!1),C(!0)};(0,R.useLayoutEffect)(()=>{if(!S)return;C(!1);let e=T.current,t=D.current;if(!e||!t||Ze()){p(!1),x(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();v({source:n,target:r}),p(!1)},[S]);let ee=(0,R.useCallback)(()=>{v(null),x(!0)},[]);return(0,z.jsxs)(j,{theme:Xe,children:[(0,z.jsx)(Qe,{}),(0,z.jsxs)($e,{children:[(0,z.jsx)(f,{currentProduct:n,onProductChange:k}),(0,z.jsxs)(et,{children:[(0,z.jsxs)(tt,{children:[(0,z.jsx)(d,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,z.jsx)(y,{}),n===`ai-agents`&&i&&(0,z.jsx)(E,{})]}),(0,z.jsx)(nt,{children:(()=>{switch(o){case`welcome`:return(0,z.jsx)(N,{onComplete:F,onSkip:P},c);case`post-trial`:return(0,z.jsx)(_,{},c);default:return(0,z.jsx)(Ye,{dropInKey:m,topSectionReady:b,firstSlotRef:D,welcomeActive:u},c)}})()})]}),(0,z.jsx)(M,{current:o,onSelect:A}),u&&(0,z.jsx)(O,{onClose:I,onComplete:L,cardRef:T,doneCard:$,doneWidth:1120}),g&&(0,z.jsx)(w,{source:g.source,target:g.target,onDone:ee,children:(0,z.jsx)($,{})})]})]})}(0,re.createRoot)(document.getElementById(`root`)).render((0,z.jsx)(R.StrictMode,{children:(0,z.jsx)(rt,{})}));