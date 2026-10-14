import{A as e,C as t,O as n,S as r,a as i,v as a,w as o,x as s,y as c}from"./StyledButton-DxG7bmeN.js";import{i as l,t as u}from"./PrototypeToolsGate-TZPBTsuD.js";import{t as d}from"./ThemeProvider-xYsijWip.js";import{$ as f,L as p,Z as m,_ as h,at as g,g as _,h as v,i as y,it as b,lt as x,m as S,nt as C,ot as w,p as T,rt as E,t as D,u as O,ut as k,v as A,x as j,y as M}from"./LaunchpadMainContent-BggdCSsD.js";import{t as N}from"./TrialWelcome-C6Oo99Ss.js";import{o as ee}from"./prototypeCatalog-DzbCuSpF.js";import{a as P,i as F,n as I,o as te,r as ne,s as re,t as ie}from"./v2-launchpad-illustration-BCBFY068.js";var ae=l(),L=e(n(),1),R=i(),z=c,B={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#eae9e8`,emphasis:`#2f3130`,successFg:`#4b7d04`,blue600:`#698cd3`,blue100:`#f3f6fb`,green600:`#4b7d04`,green100:`#f0f3e3`,closedBg:`#fdfdfd`},oe=`linear-gradient(172.5deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(175, 214, 133, 0.2) 92.027%)`,se=`linear-gradient(to right, #f4f5fc 0%, rgba(244, 245, 252, 0.65) 45%, rgba(244, 245, 252, 0.35) 72%, rgba(255, 255, 255, 0.92) 90%, #ffffff 100%)`,ce=`linear-gradient(to right, rgba(240, 243, 227, 0.55) 0%, rgba(240, 243, 227, 0.28) 45%, rgba(255, 255, 255, 0.92) 82%, #ffffff 100%)`,V=`cubic-bezier(0.16, 1, 0.3, 1)`,H=420,le=1e3,U=320,ue=507,de=6,fe=s`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,pe=s`
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,me=o.div`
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
`,he=o.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`,ge=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1 1 0;
  min-width: 0;
`,_e=o.nav`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.descFg};
`,ve=o.h1`
  margin: 0;
  max-width: 560px;
  font-size: 26px;
  line-height: 32px;
  font-weight: 400;
  letter-spacing: 0.3536px;
  color: ${B.defaultFg};
`,ye=o.div`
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
`,be=o.div`
  width: 300px;
  max-width: 100%;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;
`,xe=o.div`
  height: 100%;
  background: ${B.successFg};
  border-radius: 6px;
  transition: width 0.4s ${V};
`,Se=o(k)`
  && {
    margin: 0;
    color: ${B.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,Ce=o.section`
  width: 100%;
`,we=o.div`
  border: 1px solid ${B.cardBorder};
  border-radius: 16px;
  background: ${z.white};
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);
`,Te=o.div`
  position: relative;
  border-bottom: 1px solid ${B.cardBorder};
  opacity: ${({$hidden:e})=>+!e};

  &:last-child {
    border-bottom: none;
  }
`,Ee=o.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`0fr`:`1fr`};
  transition: grid-template-rows ${H}ms ${V};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,De=o.div`
  overflow: hidden;
  min-height: 0;
`,Oe=o.button`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 20px;
  border: none;
  background: ${({$done:e})=>e?`transparent`:B.closedBg};
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
  opacity: ${({$open:e})=>+!e};
  transition: opacity ${H}ms ${V};

  ${({$done:e})=>e&&t`
      background-image: ${oe};
    `}

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    opacity: 1;
  }
`,ke=o.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${H}ms ${V};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ae=o.div`
  overflow: hidden;
  min-height: 0;
`,W=o.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,je=o.div`
  display: flex;
  align-items: center;
  gap: ${({$done:e})=>e?`2px`:`8px`};
  flex-shrink: 0;
`,Me=o.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  border-radius: 99px;
  color: ${z.grey[600]};

  svg {
    width: 16px;
    height: 16px;
    transition: transform ${H}ms ${V};
    transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});
  }
`,G=o.button`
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
    color: ${B.successFg};
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }
`,Ne=o.div`
  position: relative;
  display: flex;
  align-items: stretch;
  height: ${U}px;
  max-height: ${U}px;
  background: ${({$done:e})=>e?ce:se};
  overflow: hidden;
  transition: background ${H}ms ${V};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Pe=o.div`
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: ${de}px;
  background: ${({$done:e})=>e?B.green600:B.blue600};
  z-index: 1;
  transform-origin: left center;
  transform: scaleY(${({$open:e})=>+!!e});
  transition:
    transform ${H}ms ${V},
    background ${H}ms ${V};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: scaleY(1);
  }
`,K=o.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  min-height: ${U}px;
  padding: 20px 20px 20px 40px;
  box-sizing: border-box;
`,Fe=o.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  animation: ${pe} ${H}ms ${V} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ie=o.h3`
  margin: 0;
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
  letter-spacing: -0.45px;
  color: ${B.defaultFg};
`,Le=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  animation: ${fe} ${H}ms ${V} 80ms both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Re=o.div`
  flex: 0 0 ${ue}px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 100%;
  max-height: 100%;
  align-self: stretch;
  padding: 34px 7px;
  background: ${({$done:e})=>e?B.green100:`transparent`};
  box-sizing: border-box;
  overflow: hidden;
  opacity: ${({$open:e})=>+!!e};
  transition:
    opacity ${H}ms ${V},
    background ${H}ms ${V};

  img {
    display: block;
    max-height: 100%;
    max-width: ${({$knowledgeVisual:e})=>e?`200px`:`100%`};
    width: auto;
    height: auto;
    object-fit: contain;
    transition: transform ${H}ms ${V};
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
`,ze=o.div`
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
    opacity ${H}ms ${V},
    transform ${H}ms ${V};
  pointer-events: ${({$open:e})=>e?`auto`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,q=o.div`
  display: flex;
  align-items: center;
  gap: 2px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.48);
`,Be=o.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${B.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
    color: ${z.grey[600]};
  }
`,Ve=o.button`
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
  color: ${z.grey[600]};
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
    transform: rotate(180deg);
  }
`,J=o.button`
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
`,He=o(J)`
  background: ${B.emphasis};
  color: ${z.white};
`,Ue=o(J)`
  background: transparent;
  color: ${B.emphasis};
`,We=o(J)`
  background: rgba(141, 89, 177, 0.96);
  color: ${z.white};
`,Ge=o.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${z.white};
  cursor: pointer;
  font-family: inherit;
`,Ke=o.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,qe=o.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: ${B.emphasis};
`,Je=o.span`
  font-size: 12px;
  line-height: 16px;
  color: ${B.eyebrowFg};
`,Y={"ai-agent":`./animation.gif`,knowledge:O,default:ie},X=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Ask your AI agent a few questions and see how it handles them.`,actions:[{label:`Ask AI agent questions`,icon:re,variant:`primary`}]},{id:`knowledge`,title:`Keep answers consistent`,description:`Build your knowledge base so AI, your team, and customers all pull from one source.`,actions:[{label:`Review knowledge`,icon:te,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,actions:[{label:`Chat with Admin copilot`,icon:f,variant:`purple`},{label:`See Agent copilot on a ticket`,iconEnd:m,variant:`basic`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:P,variant:`primary`},{label:`Share support email`,sublabel:`support@joescoffee.zendesk.com`,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Your team is in and trying it out.`,actions:[{label:`Invite team`,icon:F,variant:`primary`}]}],Z=X.length;function Ye(e){if(e.variant===`purple`){let t=e.icon;return(0,R.jsxs)(We,{type:`button`,onClick:e.onClick,children:[t&&(0,R.jsx)(t,{"aria-hidden":`true`}),e.label]},e.label)}if(e.variant===`share-email`)return(0,R.jsxs)(Ge,{type:`button`,onClick:e.onClick,children:[(0,R.jsx)(I,{"aria-hidden":`true`}),(0,R.jsxs)(Ke,{children:[(0,R.jsx)(qe,{children:e.label}),(0,R.jsx)(Je,{children:e.sublabel})]})]},e.label);let t=e.variant===`primary`?He:Ue,n=e.icon,r=e.iconEnd;return(0,R.jsxs)(t,{type:`button`,onClick:e.onClick,children:[n&&(0,R.jsx)(n,{"aria-hidden":`true`}),e.label,r&&(0,R.jsx)(r,{"aria-hidden":`true`})]},e.label)}var Q=(0,L.forwardRef)(function({task:e,open:t,done:n,hidden:r=!1,actions:i,onToggle:a,onToggleDone:o},s){let c=Y[e.id]||Y.default;return(0,R.jsxs)(Te,{ref:s,"data-task-id":e.id,$hidden:r,children:[(0,R.jsx)(Ee,{$open:t,children:(0,R.jsx)(De,{children:(0,R.jsxs)(Oe,{type:`button`,$open:t,$done:n,onClick:a,"aria-expanded":t,tabIndex:t?-1:0,children:[(0,R.jsxs)(W,{children:[(0,R.jsx)(x,{isBold:!0,style:{margin:0,color:B.defaultFg},children:e.title}),(0,R.jsx)(k,{style:{margin:0,color:B.descFg},children:e.description})]}),(0,R.jsxs)(je,{$done:n,children:[n&&(0,R.jsx)(G,{type:`button`,onClick:e=>{e.stopPropagation(),o(e)},"aria-label":`Mark as not done`,children:(0,R.jsx)(p,{"aria-hidden":`true`})}),(0,R.jsx)(Me,{$open:t,"aria-hidden":`true`,children:(0,R.jsx)(C,{})})]})]})})}),(0,R.jsx)(ke,{$open:t,"aria-hidden":!t,children:(0,R.jsx)(Ae,{children:(0,R.jsxs)(Ne,{$done:n,children:[(0,R.jsx)(Pe,{$open:t,$done:n,"aria-hidden":`true`}),(0,R.jsx)(K,{children:t&&(0,R.jsxs)(Fe,{children:[(0,R.jsxs)(W,{children:[(0,R.jsx)(Ie,{children:e.title}),(0,R.jsx)(k,{style:{margin:0,color:B.descFg},children:e.description})]}),i.length>0&&(0,R.jsx)(Le,{children:i.map(e=>Ye(e))})]},e.id)}),(0,R.jsx)(Re,{$open:t,$done:n,$knowledgeVisual:e.id===`knowledge`,children:(0,R.jsx)(`img`,{src:c,alt:``})}),(0,R.jsxs)(ze,{$open:t,children:[!n&&(0,R.jsx)(q,{children:(0,R.jsxs)(Be,{type:`button`,onClick:o,"aria-label":`Mark as done`,children:[(0,R.jsx)(ne,{"aria-hidden":`true`}),`Mark as done`]})}),n&&(0,R.jsx)(q,{children:(0,R.jsx)(G,{type:`button`,onClick:o,"aria-label":`Mark as not done`,children:(0,R.jsx)(p,{"aria-hidden":`true`})})}),(0,R.jsx)(q,{children:(0,R.jsx)(Ve,{type:`button`,onClick:a,"aria-label":`Collapse`,children:(0,R.jsx)(C,{"aria-hidden":`true`})})})]})]})})})]})});function $(){let e=X[0];return(0,R.jsx)(Q,{task:e,open:!1,done:!0,actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function Xe({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,L.useRef)(e).current,a=r&&!i,[o,s]=(0,L.useState)(X[0].id),[c,l]=(0,L.useState)({}),[u,d]=(0,L.useState)(null),f=(0,L.useRef)(c),p=(0,L.useRef)(0);(0,L.useEffect)(()=>{f.current=c},[c]),(0,L.useEffect)(()=>()=>window.clearTimeout(p.current),[]);let m=(0,L.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]);(0,L.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let g=e=>{s(t=>t===e?null:e)},b=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(p.current),l(t=>({...t,[e]:!1}));return}l(t=>({...t,[e]:!0})),window.clearTimeout(p.current),p.current=window.setTimeout(()=>{let t=f.current,n=X.findIndex(t=>t.id===e),r=[...X.slice(n+1),...X.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},le)},x=X.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),C=x===Z,[w,E]=(0,L.useState)(null),[D,O]=(0,L.useState)(!1),k=(0,L.useRef)(!1);(0,L.useEffect)(()=>{C&&!k.current&&(k.current=!0,E(`nice-work`))},[C]);let j=e=>e.actions.map(t=>e.id===`ai-agent`&&t.label===`Ask AI agent questions`?{...t,onClick:()=>d(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>d(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>d(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>d(`connect-email`)}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>d(`invite-team`)}:t),N=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,R.jsx)(Q,{task:e,open:!a&&o===e.id,done:!1,actions:!a&&o===e.id?j(e):[],onToggle:()=>g(e.id),onToggleDone:t=>b(e.id,t)},e.id);if(s&&i)return(0,R.jsx)(Q,{ref:n,task:e,open:!1,done:!0,hidden:!t,actions:j(e),onToggle:()=>g(e.id),onToggleDone:t=>b(e.id,t)},e.id);let c=!a&&o===e.id,l=m(e.id);return(0,R.jsx)(Q,{task:e,open:c,done:l,actions:c?j(e):[],onToggle:()=>g(e.id),onToggleDone:t=>b(e.id,t)},e.id)};return D?(0,R.jsx)(y,{}):(0,R.jsxs)(me,{"aria-label":`Launchpad`,children:[(0,R.jsxs)(he,{children:[(0,R.jsxs)(ge,{children:[(0,R.jsx)(_e,{"aria-label":`Breadcrumb`,children:(0,R.jsx)(`span`,{"aria-current":`page`,children:`Launchpad`})}),(0,R.jsx)(ve,{children:`Unlock the full potential of Zendesk`})]}),(0,R.jsxs)(ye,{children:[(0,R.jsxs)(Se,{children:[x,` of `,Z,` completed`]}),(0,R.jsx)(be,{children:(0,R.jsx)(xe,{style:{width:`${x/Z*100}%`}})})]})]}),(0,R.jsx)(Ce,{children:(0,R.jsx)(we,{children:X.map(e=>N(e))})}),u===`articles`&&(0,R.jsx)(M,{includeCrawlerFirst:!0,onClose:()=>d(null),onResolved:()=>d(null)}),u===`add`&&(0,R.jsx)(T,{onClose:()=>d(null)}),u===`ask-agent`&&(0,R.jsx)(S,{onClose:()=>d(null)}),u===`connect-email`&&(0,R.jsx)(_,{onClose:()=>d(null)}),u===`invite-team`&&(0,R.jsx)(h,{onClose:()=>d(null)}),w===`nice-work`&&(0,R.jsx)(v,{onKeepGoing:()=>E(`plans`),onClose:()=>E(null)}),w===`plans`&&(0,R.jsx)(A,{onNotNow:()=>O(!0),onClose:()=>E(null)})]})}var Ze={...a,borderRadii:{...a.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Qe(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var $e=r`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,et=o.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`,tt=o.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`,nt=o.div`
  display: flex;
`,rt=o.main`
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
`;function it(){let[e,t]=(0,L.useState)(0),[n,r]=(0,L.useState)(`admin-center`),[i,a]=(0,L.useState)(!1),[o,s]=ee(`welcome`),[c,l]=(0,L.useState)(0),[u,f]=(0,L.useState)(!1),[p,m]=(0,L.useState)(0),[h,_]=(0,L.useState)(null),[v,x]=(0,L.useState)(!0),[S,C]=(0,L.useState)(!1),T=(0,L.useRef)(null),O=(0,L.useRef)(null),k=e=>{r(e),t(0),a(!1)},A=()=>{f(!1),s(`launchpad`),l(e=>e+1)},M=()=>{s(`launchpad`),f(!0)},P=()=>{f(!1)},F=()=>{m(e=>e+1),x(!1),C(!0)};(0,L.useLayoutEffect)(()=>{if(!S)return;C(!1);let e=T.current,t=O.current;if(!e||!t||Qe()){f(!1),x(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();_({source:n,target:r}),f(!1)},[S]);let I=(0,L.useCallback)(()=>{_(null),x(!0)},[]);return(0,R.jsxs)(d,{theme:Ze,children:[(0,R.jsx)($e,{}),(0,R.jsxs)(et,{children:[(0,R.jsx)(w,{currentProduct:n,onProductChange:k}),(0,R.jsxs)(tt,{children:[(0,R.jsxs)(nt,{children:[(0,R.jsx)(E,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,R.jsx)(b,{}),n===`ai-agents`&&i&&(0,R.jsx)(g,{})]}),(0,R.jsx)(rt,{children:(()=>{switch(o){case`welcome`:return(0,R.jsx)(N,{onComplete:M,onSkip:A},c);case`post-trial`:return(0,R.jsx)(y,{},c);default:return(0,R.jsx)(Xe,{dropInKey:p,topSectionReady:v,firstSlotRef:O,welcomeActive:u},c)}})()})]}),u&&(0,R.jsx)(j,{onClose:P,onComplete:F,cardRef:T,doneCard:$,doneWidth:1120}),h&&(0,R.jsx)(D,{source:h.source,target:h.target,onDone:I,children:(0,R.jsx)($,{})})]})]})}(0,ae.createRoot)(document.getElementById(`root`)).render((0,R.jsxs)(L.StrictMode,{children:[(0,R.jsx)(it,{}),(0,R.jsx)(u,{})]}));